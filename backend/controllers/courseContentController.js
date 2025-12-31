import pool from "../config/db.js";

// =====================
// Add new course content
// =====================
export const addCourseContent = async (req, res) => {
  const { course_id, title, content_type, content_text, zoom_session_id, recording_id } = req.body;
  try {
    const [result] = await pool.query(
      `
      INSERT INTO course_contents
      (course_id, title, content_type, content_text, zoom_session_id, recording_id)
      VALUES (?, ?, ?, ?, ?, ?)
      `,
      [course_id, title, content_type, content_text, zoom_session_id || null, recording_id || null]
    );
    res.json({ id: result.insertId, message: "Course content created" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// =====================
// Update existing course content
// =====================
export const updateCourseContent = async (req, res) => {
  const { id } = req.params;
  const { title, content_type, content_text, zoom_session_id, recording_id } = req.body;
  try {
    const [result] = await pool.query(
      `
      UPDATE course_contents
      SET title = ?, content_type = ?, content_text = ?, zoom_session_id = ?, recording_id = ?
      WHERE id = ?
      `,
      [title, content_type, content_text, zoom_session_id || null, recording_id || null, id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Course content not found" });
    }
    res.json({ message: "Course content updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// =====================
// Delete course content
// =====================
export const deleteCourseContent = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.query(
      `DELETE FROM course_contents WHERE id = ?`,
      [id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Course content not found" });
    }
    res.json({ message: "Course content deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// =====================
// Get all contents for a course
// =====================
export const getCourseContents = async (req, res) => {
  const { courseId } = req.params;
  try {
    const [rows] = await pool.query(
      `
      SELECT 
        cc.id AS content_id,
        cc.title,
        cc.content_type,
        cc.content_text,
        COALESCE(zs.zoom_link, '-') AS zoom_link,
        COALESCE(DATE_FORMAT(zs.schedule, '%Y-%m-%d %H:%i'), '-') AS zoom_schedule,
        COALESCE(r.link, '-') AS recording_link,
        COALESCE(DATE_FORMAT(r.uploaded_at, '%Y-%m-%d %H:%i'), '-') AS recording_uploaded
      FROM course_contents cc
      LEFT JOIN zoom_sessions zs ON cc.zoom_session_id = zs.id
      LEFT JOIN recordings r ON cc.recording_id = r.id
      WHERE cc.course_id = ?
      ORDER BY cc.posted_at
      `,
      [courseId]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
