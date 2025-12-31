import pool from "../config/db.js";

// ======================
// Get all student groups
// ======================
export const getStudentGroups = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, name, year, group_code, created_at FROM student_groups ORDER BY year, name"
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch student groups" });
  }
};

// ======================
// Get a single group by ID
// ======================
export const getStudentGroupById = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.query(
      "SELECT id, name, year, group_code, created_at FROM student_groups WHERE id = ?",
      [id]
    );
    if (rows.length === 0) return res.status(404).json({ message: "Group not found" });
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch student group" });
  }
};

// ======================
// Add a new student group
// ======================
export const addStudentGroup = async (req, res) => {
  const { name, year } = req.body;

  if (!name || !year) return res.status(400).json({ message: "Name and year are required" });

  try {
    const [result] = await pool.query(
      "INSERT INTO student_groups (name, year, group_code) VALUES (?, ?, ?)",
      [name, year, `${name}-${year}`]
    );

    const [newGroup] = await pool.query(
      "SELECT id, name, year, group_code, created_at FROM student_groups WHERE id = ?",
      [result.insertId]
    );

    res.status(201).json(newGroup[0]);
  } catch (error) {
    console.error(error);
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(400).json({ message: "Group name or group_code already exists" });
    }
    res.status(500).json({ message: "Failed to add student group" });
  }
};

// ======================
// Update a student group
// ======================
export const updateStudentGroup = async (req, res) => {
  const { id } = req.params;
  const { name, year } = req.body;

  try {
    const [result] = await pool.query(
      "UPDATE student_groups SET name = ?, year = ?, group_code = ? WHERE id = ?",
      [name, year, `${name}-${year}`, id]
    );

    if (result.affectedRows === 0) return res.status(404).json({ message: "Group not found" });

    const [updatedGroup] = await pool.query(
      "SELECT id, name, year, group_code, created_at FROM student_groups WHERE id = ?",
      [id]
    );

    res.json(updatedGroup[0]);
  } catch (error) {
    console.error(error);
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(400).json({ message: "Group name or group_code already exists" });
    }
    res.status(500).json({ message: "Failed to update student group" });
  }
};

// ======================
// Delete a student group
// ======================
export const deleteStudentGroup = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await pool.query("DELETE FROM student_groups WHERE id = ?", [id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: "Group not found" });
    res.json({ message: "Student group deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete student group" });
  }
};
