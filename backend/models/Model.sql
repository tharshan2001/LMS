-- ============================================
-- 1. Student Groups Table
-- ============================================
DROP TABLE IF EXISTS student_groups;
CREATE TABLE student_groups (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    year INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO student_groups (name, year) VALUES
('2025AL', 2025),
('2026AL', 2026),
('2027AL', 2027),
('Grade11', 2025),
('Grade10', 2025);

-- ============================================
-- 2. Users Table
-- ============================================
DROP TABLE IF EXISTS users;
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    st_code VARCHAR(20) UNIQUE NOT NULL, 
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    district VARCHAR(100),
    contact_number VARCHAR(20),
    nic VARCHAR(12) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    verified TINYINT(1) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    email_token VARCHAR(255),
    email_token_expires DATETIME,
    otp_hash VARCHAR(255),
    otp_expires DATETIME,
    current_jwt VARCHAR(500)
);

-- Trigger to auto-generate st_code
DROP TRIGGER IF EXISTS before_user_insert;
DELIMITER $$
CREATE TRIGGER before_user_insert
BEFORE INSERT ON users
FOR EACH ROW
BEGIN
    DECLARE prefix VARCHAR(10);
    DECLARE next_number INT;
    DECLARE reg_year CHAR(4);

    SET reg_year = DATE_FORMAT(NEW.created_at, '%Y');
    SET prefix = CONCAT('IT', RIGHT(reg_year, 2));

    SET next_number = IFNULL(
        (SELECT CAST(SUBSTRING(st_code, LENGTH(prefix)+1) AS UNSIGNED)
         FROM users
         WHERE st_code LIKE CONCAT(prefix, '%')
         ORDER BY id DESC
         LIMIT 1), 0
    ) + 1;

    SET NEW.st_code = CONCAT(prefix, LPAD(next_number, 4, '0'));
END$$
DELIMITER ;

-- ============================================
-- 3. Courses Table
-- ============================================
DROP TABLE IF EXISTS courses;
CREATE TABLE courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    student_group_id INT NOT NULL,
    price DECIMAL(10,2) DEFAULT 0,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_group_id) REFERENCES student_groups(id)
);

INSERT INTO courses (name, student_group_id) VALUES
('Revision', 1),
('Paper Class', 1),
('Revision', 2),
('Theory', 2),
('Paper Class', 2),
('Revision', 3),
('Theory', 3),
('Theory', 4),
('Revision', 4),
('Theory', 5);

-- ============================================
-- 4. Enrollments Table
-- ============================================
DROP TABLE IF EXISTS enrollments;
CREATE TABLE enrollments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    course_id INT NOT NULL,
    status ENUM('pending','paid','active') DEFAULT 'pending',
    payment_receipt VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

-- ============================================
-- 5. Zoom Sessions Table
-- ============================================
DROP TABLE IF EXISTS zoom_sessions;
CREATE TABLE zoom_sessions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    schedule DATETIME NOT NULL,
    zoom_link VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

-- ============================================
-- 6. Recordings Table
-- ============================================
DROP TABLE IF EXISTS recordings;
CREATE TABLE recordings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    link VARCHAR(500) NOT NULL,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

-- ============================================
-- 7. Course Content Table
-- ============================================
DROP TABLE IF EXISTS course_contents;
CREATE TABLE course_contents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    content_type ENUM('lesson','note','announcement','video','document','link','other') DEFAULT 'lesson',
    content_text TEXT,
    zoom_session_id INT,
    recording_id INT,
    posted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    FOREIGN KEY (zoom_session_id) REFERENCES zoom_sessions(id) ON DELETE SET NULL,
    FOREIGN KEY (recording_id) REFERENCES recordings(id) ON DELETE SET NULL
);

-- ============================================
-- Sample Zoom Sessions
-- ============================================
INSERT INTO zoom_sessions (course_id, schedule, zoom_link) VALUES
(1, '2025-10-05 10:00:00', 'https://zoom.us/j/1234567890'),
(1, '2025-10-06 14:00:00', 'https://zoom.us/j/0987654321');

-- ============================================
-- Sample Recordings
-- ============================================
INSERT INTO recordings (course_id, title, link) VALUES
(1, 'Quadratic Equations Video', 'https://example.com/quadratic-video'),
(2, 'Trigonometry Video', 'https://example.com/trigonometry-video');

-- ============================================
-- Sample Course Contents
-- ============================================
INSERT INTO course_contents (course_id, title, content_type, content_text, zoom_session_id, recording_id) VALUES
(1, 'Algebra Basics', 'lesson', 'Introduction to Algebra covering variables and expressions', 1, NULL),
(1, 'Quadratic Equations Video', 'video', 'Step by step solving quadratics', NULL, 1),
(1, 'Exam Announcement', 'announcement', 'Next revision session on 2025-10-05 at 10:00 AM', 2, NULL),
(2, 'Trigonometry Notes', 'note', 'Sine, Cosine, and Tangent explained', NULL, NULL),
(2, 'Trigonometry Video', 'video', 'Complete Trigonometry lecture', NULL, 2);

-- ============================================
-- Example Query: Full Course Feed
-- ============================================
SELECT 
    cc.id AS content_id,
    cc.title AS content_title,
    cc.content_type,
    cc.content_text,
    zs.zoom_link,
    zs.schedule AS zoom_schedule,
    r.link AS recording_link,
    r.uploaded_at AS recording_uploaded_at
FROM course_contents cc
LEFT JOIN zoom_sessions zs ON cc.zoom_session_id = zs.id
LEFT JOIN recordings r ON cc.recording_id = r.id
WHERE cc.course_id = 1
ORDER BY cc.posted_at;
