const {
  generateRegistrationOptions,
  verifyRegistrationResponse,
  generateAuthenticationOptions,
  verifyAuthenticationResponse,
} = require('@simplewebauthn/server');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');

const rpName = process.env.RP_NAME;
const rpID = process.env.RP_ID;
const origin = process.env.ORIGIN;

// Store challenges temporarily (in production, use Redis)
const challenges = new Map();

// 1. REGISTRATION - Generate Options
exports.generateRegistrationOptions = async (req, res) => {
  try {
    const { username, displayName } = req.body;

    if (!username || !displayName) {
      return res.status(400).json({ error: 'Username and display name required' });
    }

    // Check if user already exists
    const userCheck = await pool.query(
      'SELECT user_id FROM users WHERE username = $1',
      [username]
    );

    if (userCheck.rows.length > 0) {
      return res.status(400).json({ error: 'Username already taken' });
    }

    // Generate registration options
    const options = await generateRegistrationOptions({
      rpName,
      rpID,
      userID: username,
      userName: username,
      userDisplayName: displayName,
      attestationType: 'none',
      authenticatorSelection: {
        residentKey: 'preferred',
        userVerification: 'preferred',
      },
    });

    // Store challenge temporarily
    challenges.set(username, options.challenge);

    res.json(options);
  } catch (err) {
    console.error('Registration options error:', err);
    res.status(500).json({ error: 'Failed to generate registration options' });
  }
};

// 2. REGISTRATION - Verify Response
exports.verifyRegistration = async (req, res) => {
  try {
    const { username, credential, displayName, age, bloodType, address } = req.body;

    const expectedChallenge = challenges.get(username);
    if (!expectedChallenge) {
      return res.status(400).json({ error: 'Challenge not found or expired' });
    }

    // Verify the registration response
    const verification = await verifyRegistrationResponse({
      response: credential,
      expectedChallenge,
      expectedOrigin: origin,
      expectedRPID: rpID,
    });

    if (!verification.verified) {
      challenges.delete(username);
      return res.status(400).json({ error: 'Registration verification failed' });
    }

    const { credentialID, credentialPublicKey, counter } = verification.registrationInfo;

    // Start transaction
    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      // Insert user
      const userResult = await client.query(
        'INSERT INTO users (username, display_name, age, blood_type, address) VALUES ($1, $2, $3, $4, $5) RETURNING user_id',
        [username, displayName, age || null, bloodType || null, address || null]
      );

      const userId = userResult.rows[0].user_id;

      // Insert credential
      await client.query(
        'INSERT INTO credentials (credential_id, user_id, public_key, counter) VALUES ($1, $2, $3, $4)',
        [
          Buffer.from(credentialID).toString('base64'),
          userId,
          Buffer.from(credentialPublicKey).toString('base64'),
          counter,
        ]
      );

      await client.query('COMMIT');
      challenges.delete(username);

      res.json({ success: true, message: 'Registration successful' });
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  } catch (err) {
    console.error('Registration verification error:', err);
    res.status(500).json({ error: 'Registration failed' });
  }
};

// 3. AUTHENTICATION - Generate Options
exports.generateAuthenticationOptions = async (req, res) => {
  try {
    const { username } = req.body;

    if (!username) {
      return res.status(400).json({ error: 'Username required' });
    }

    // Get user and their credentials
    const userResult = await pool.query(
      'SELECT u.user_id, c.credential_id FROM users u JOIN credentials c ON u.user_id = c.user_id WHERE u.username = $1',
      [username]
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const allowCredentials = userResult.rows.map((row) => ({
      id: Buffer.from(row.credential_id, 'base64'),
      type: 'public-key',
    }));

    const options = await generateAuthenticationOptions({
      rpID,
      allowCredentials,
      userVerification: 'preferred',
    });

    challenges.set(username, options.challenge);

    res.json(options);
  } catch (err) {
    console.error('Authentication options error:', err);
    res.status(500).json({ error: 'Failed to generate authentication options' });
  }
};

// 4. AUTHENTICATION - Verify Response
exports.verifyAuthentication = async (req, res) => {
  try {
    const { username, credential } = req.body;

    const expectedChallenge = challenges.get(username);
    if (!expectedChallenge) {
      return res.status(400).json({ error: 'Challenge not found or expired' });
    }

    // Get user and credential data
    const credResult = await pool.query(
      `SELECT u.user_id, u.username, u.display_name, c.credential_id, c.public_key, c.counter 
       FROM users u 
       JOIN credentials c ON u.user_id = c.user_id 
       WHERE u.username = $1`,
      [username]
    );

    if (credResult.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const dbCredential = credResult.rows[0];
    const authenticator = {
      credentialID: Buffer.from(dbCredential.credential_id, 'base64'),
      credentialPublicKey: Buffer.from(dbCredential.public_key, 'base64'),
      counter: parseInt(dbCredential.counter),
    };

    // Verify authentication
    const verification = await verifyAuthenticationResponse({
      response: credential,
      expectedChallenge,
      expectedOrigin: origin,
      expectedRPID: rpID,
      authenticator,
    });

    if (!verification.verified) {
      challenges.delete(username);
      return res.status(401).json({ error: 'Authentication failed' });
    }

    // Update counter
    await pool.query('UPDATE credentials SET counter = $1 WHERE credential_id = $2', [
      verification.authenticationInfo.newCounter,
      dbCredential.credential_id,
    ]);

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: dbCredential.user_id,
        username: dbCredential.username,
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    challenges.delete(username);

    res.json({
      success: true,
      token,
      user: {
        userId: dbCredential.user_id,
        username: dbCredential.username,
        displayName: dbCredential.display_name,
      },
    });
  } catch (err) {
    console.error('Authentication verification error:', err);
    res.status(500).json({ error: 'Authentication failed' });
  }
};