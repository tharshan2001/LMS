import pool from "../config/db.js";

// ======================
// Get all courses
// ======================
export const getCourses = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT c.id, c.name, c.price, c.description, c.created_at, 
              sg.name AS student_group_name, sg.year AS student_group_year, sg.group_code
       FROM courses c
       JOIN student_groups sg ON c.student_group_id = sg.id
       ORDER BY c.name`
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch courses" });
  }
};

// ======================
// Get a single course by ID
// ======================
export const getCourseById = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.query(
      `SELECT c.id, c.name, c.price, c.description, c.created_at, 
              sg.name AS student_group_name, sg.year AS student_group_year, sg.group_code
       FROM courses c
       JOIN student_groups sg ON c.student_group_id = sg.id
       WHERE c.id = ?`,
      [id]
    );
    if (rows.length === 0) return res.status(404).json({ message: "Course not found" });
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch course" });
  }
};

// ======================
// Add a new course
// ======================
export const addCourse = async (req, res) => {
  const { name, student_group_id, price, description } = req.body;

  if (!name || !student_group_id) 
    return res.status(400).json({ message: "Name and student_group_id are required" });

  try {
    const [result] = await pool.query(
      "INSERT INTO courses (name, student_group_id, price, description) VALUES (?, ?, ?, ?)",
      [name, student_group_id, price || 0, description || null]
    );
    const [newCourse] = await pool.query(
      `SELECT c.id, c.name, c.price, c.description, c.created_at, 
              sg.name AS student_group_name, sg.year AS student_group_year, sg.group_code
       FROM courses c
       JOIN student_groups sg ON c.student_group_id = sg.id
       WHERE c.id = ?`,
      [result.insertId]
    );
    res.status(201).json(newCourse[0]);
  } catch (error) {
    console.error(error);
    if (error.code === "ER_NO_REFERENCED_ROW_2") {
      return res.status(400).json({ message: "Invalid student_group_id" });
    }
    res.status(500).json({ message: "Failed to add course" });
  }
};

// ======================
// Update a course
// ======================
export const updateCourse = async (req, res) => {
  const { id } = req.params;
  const { name, student_group_id, price, description } = req.body;

  try {
    const [result] = await pool.query(
      "UPDATE courses SET name = ?, student_group_id = ?, price = ?, description = ? WHERE id = ?",
      [name, student_group_id, price || 0, description || null, id]
    );

    if (result.affectedRows === 0) return res.status(404).json({ message: "Course not found" });

    const [updatedCourse] = await pool.query(
      `SELECT c.id, c.name, c.price, c.description, c.created_at, 
              sg.name AS student_group_name, sg.year AS student_group_year, sg.group_code
       FROM courses c
       JOIN student_groups sg ON c.student_group_id = sg.id
       WHERE c.id = ?`,
      [id]
    );
    res.json(updatedCourse[0]);
  } catch (error) {
    console.error(error);
    if (error.code === "ER_NO_REFERENCED_ROW_2") {
      return res.status(400).json({ message: "Invalid student_group_id" });
    }
    res.status(500).json({ message: "Failed to update course" });
  }
};

// ======================
// Delete a course
// ======================
export const deleteCourse = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await pool.query("DELETE FROM courses WHERE id = ?", [id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: "Course not found" });
    res.json({ message: "Course deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete course" });
  }
};

// ======================
// Get courses by student group code with group name, year, and code
// ======================
export const getCoursesByGroupCode = async (req, res) => {
  const { group_code } = req.params;

  if (!group_code) {
    return res.status(400).json({ message: "group_code is required" });
  }

  try {
    const [rows] = await pool.query(
      `SELECT 
         c.id, 
         c.name, 
         c.price, 
         c.description, 
         c.created_at,
         sg.name AS student_group_name,
         sg.year AS student_group_year,
         sg.group_code
       FROM courses c
       JOIN student_groups sg ON c.student_group_id = sg.id
       WHERE sg.group_code = ?
       ORDER BY c.name`,
      [group_code]
    );

    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch courses by group code" });
  }
};
