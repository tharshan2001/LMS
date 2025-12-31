// backend/controllers/userController.js
import pool from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { sendEmail } from "../utils/emailHandler.js";

const JWT_SECRET = process.env.JWT_SECRET;

// ======================
// Generate JWT token
// ======================
const generateToken = (user) => {
  return jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
    expiresIn: "5h",
  });
};

// ======================
// Generate st_code
// ======================
const generateStCode = async () => {
  const year = new Date().getFullYear();
  const prefix = "IT" + year.toString().slice(-2);

  const [rows] = await pool.query(
    "SELECT st_code FROM users WHERE st_code LIKE ? ORDER BY id DESC LIMIT 1",
    [`${prefix}%`]
  );

  let nextNumber = 1;
  if (rows.length > 0) {
    const lastCode = rows[0].st_code;
    nextNumber = parseInt(lastCode.slice(prefix.length)) + 1;
  }

  return prefix + nextNumber.toString().padStart(4, "0");
};

// ======================
// Get all users (protected)
// ======================
export const getUsers = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM users");
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Database error" });
  }
};

// ======================
// Admin: Add user manually
// ======================
export const addUser = async (req, res) => {
  const { first_name, last_name, email, district, contact_number, nic, password } = req.body;

  if (!first_name || !last_name || !email || !district || !contact_number || !nic || !password) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    const st_code = await generateStCode();
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    const [result] = await pool.query(
      "INSERT INTO users (st_code, first_name, last_name, email, district, contact_number, nic, password_hash) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [st_code, first_name, last_name, email, district, contact_number, nic, password_hash]
    );

    const [newUserRows] = await pool.query("SELECT * FROM users WHERE id = ?", [result.insertId]);
    res.status(201).json(newUserRows[0]);
  } catch (error) {
    console.error(error);
    if (error.code === "ER_DUP_ENTRY") {
      let field = "field";
      if (error.sqlMessage.includes("email")) field = "email";
      else if (error.sqlMessage.includes("nic")) field = "NIC";
      else if (error.sqlMessage.includes("st_code")) field = "st_code";
      return res.status(400).json({ message: `Duplicate ${field}, please use another` });
    }
    res.status(500).json({ message: "Unexpected database error" });
  }
};

// ======================
// Register / public user
// ======================
export const registerUser = async (req, res) => {
  const { first_name, last_name, email, district, contact_number, nic, password } = req.body;

  if (!first_name || !last_name || !email || !district || !contact_number || !nic || !password) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    const st_code = await generateStCode();
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    const [result] = await pool.query(
      "INSERT INTO users (st_code, first_name, last_name, email, district, contact_number, nic, password_hash) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [st_code, first_name, last_name, email, district, contact_number, nic, password_hash]
    );

    const [newUserRows] = await pool.query("SELECT * FROM users WHERE id = ?", [result.insertId]);
    res.status(201).json({ message: "User registered successfully", user: newUserRows[0] });
  } catch (error) {
    console.error(error);
    if (error.code === "ER_DUP_ENTRY") {
      let field = "field";
      if (error.sqlMessage.includes("email")) field = "email";
      else if (error.sqlMessage.includes("nic")) field = "NIC";
      else if (error.sqlMessage.includes("st_code")) field = "st_code";
      return res.status(400).json({ message: `Duplicate ${field}, please use another` });
    }
    res.status(500).json({ message: "Unexpected database error" });
  }
};

// ======================
// Login user
// ======================
export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  const existingToken = req.cookies.token || "";

  if (!email || !password) 
    return res.status(400).json({ message: "Email and password are required" });

  try {
    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
    if (rows.length === 0) 
      return res.status(401).json({ message: "Invalid credentials" });

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) 
      return res.status(401).json({ message: "Invalid credentials" });

    if (user.current_jwt) {
      try {
        jwt.verify(user.current_jwt, JWT_SECRET);
        if (existingToken && existingToken === user.current_jwt) {
          return res.json({ message: "Already logged in" });
        }
        return res.status(403).json({ message: "User already logged in from another device/browser" });
      } catch (err) {
        if (err.name !== "TokenExpiredError") {
          return res.status(403).json({ message: "Invalid session" });
        }
      }
    }

    const token = generateToken(user);
    await pool.query("UPDATE users SET current_jwt = ? WHERE id = ?", [token, user.id]);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({ message: "Login successful" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Login failed" });
  }
};

// ======================
// Logout user
// ======================
export const logoutUser = async (req, res) => {
  try {
    const userId = req.user.id;
    await pool.query("UPDATE users SET current_jwt = NULL WHERE id = ?", [userId]);

    res.cookie("token", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Lax",
      expires: new Date(0),
    });

    res.json({ message: "Logged out successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Logout failed" });
  }
};

// ======================
// Send Email Verification
// ======================
export const sendEmailVerification = async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: "Email is required" });

  try {
    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
    if (rows.length === 0) return res.status(404).json({ message: "User not found" });

    const user = rows[0];
    if (user.verified) return res.status(400).json({ message: "Email already verified" });

    const token = crypto.randomBytes(32).toString("hex");
    const expires = new Date(Date.now() + 60 * 60 * 1000);

    await pool.query(
      "UPDATE users SET email_token = ?, email_token_expires = ? WHERE id = ?",
      [token, expires, user.id]
    );

    const verificationLink = `${process.env.DOMAIN}:${process.env.PORT}/api/users/verify-email?token=${token}`;

    const emailHtml = `
      <h3>Email Verification</h3>
      <p>Hello ${user.first_name} ${user.last_name},</p>
      <p>Please click the link below to verify your email:</p>
      <a href="${verificationLink}">Verify Email</a>
      <p>This link expires in 1 hour.</p>
    `;

    await sendEmail({ to: email, subject: "Verify Your Email", html: emailHtml });
    res.json({ message: "Verification email sent" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ======================
// Verify the Email
// ======================
export const verifyEmail = async (req, res) => {
  const { token } = req.query;
  if (!token) return res.status(400).send("<h3>Token is required</h3>");

  try {
    const [rows] = await pool.query(
      "SELECT * FROM users WHERE email_token = ? AND email_token_expires > NOW()",
      [token]
    );
    if (rows.length === 0) return res.status(400).send("<h3>Invalid or expired token</h3>");

    const user = rows[0];
    await pool.query(
      "UPDATE users SET verified = 1, email_token = NULL, email_token_expires = NULL WHERE id = ?",
      [user.id]
    );

    res.send(`<h3>Email verified successfully for ${user.email}</h3>`);
  } catch (error) {
    console.error(error);
    res.status(500).send("<h3>Internal server error</h3>");
  }
};

// ======================
// Get User Profile (protected)
// ======================
export const getUserProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const [userRows] = await pool.query(
      `SELECT 
         id,
         st_code,
         first_name,
         last_name,
         email,
         district,
         contact_number,
         nic,
         verified,
         created_at AS joined_at
       FROM users
       WHERE id = ?`,
      [userId]
    );

    if (userRows.length === 0) return res.status(404).json({ message: "User not found" });
    const user = userRows[0];

    const [enrollments] = await pool.query(
      `SELECT 
         c.id AS course_id,
         c.name AS course_name,
         e.status AS enrollment_status,
         e.payment_receipt,
         e.created_at AS enrolled_at
       FROM enrollments e
       JOIN courses c ON e.course_id = c.id
       WHERE e.user_id = ?`,
      [userId]
    );

    const profile = {
      personal_info: {
        first_name: user.first_name,
        last_name: user.last_name,
        full_name: `${user.first_name} ${user.last_name}`,
        email: user.email,
        nic: user.nic,
        district: user.district,
        contact_number: user.contact_number,
        st_code: user.st_code,
      },
      academic_info: {
        joined_at: user.joined_at,
        courses: enrollments.map(e => ({
          id: e.course_id,
          name: e.course_name,
          status: e.enrollment_status,
          payment_receipt: e.payment_receipt,
          enrolled_at: e.enrolled_at
        }))
      },
      account_info: {
        verified: user.verified
      }
    };

    res.json(profile);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
