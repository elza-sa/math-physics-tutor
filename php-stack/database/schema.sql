CREATE DATABASE IF NOT EXISTS math_physics_tutor;
USE math_physics_tutor;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(180) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('student', 'teacher', 'admin') DEFAULT 'student',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS subjects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT
);

CREATE TABLE IF NOT EXISTS topics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    subject_id INT NOT NULL,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS exercises (
    id INT AUTO_INCREMENT PRIMARY KEY,
    topic_id INT NOT NULL,
    question_text TEXT NOT NULL,
    correct_answer VARCHAR(255) NOT NULL,
    difficulty ENUM('easy', 'medium', 'hard') DEFAULT 'medium',
    FOREIGN KEY (topic_id) REFERENCES topics(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS progress (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    topic_id INT NOT NULL,
    score DECIMAL(5,2) DEFAULT 0.00,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uq_user_topic (user_id, topic_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (topic_id) REFERENCES topics(id) ON DELETE CASCADE
);

INSERT INTO subjects (name, description) VALUES
('Mathematics', 'Core algebra, geometry, and statistics exercises.'),
('Physics', 'Mechanics, waves, and motion practice questions.');

INSERT INTO topics (subject_id, name, description) VALUES
(1, 'Algebra', 'Linear equations and expressions.'),
(1, 'Statistics', 'Data interpretation and calculations.'),
(2, 'Mechanics', 'Motion, force, and vectors.'),
(2, 'Waves', 'Oscillation and wave concepts.');

INSERT INTO exercises (topic_id, question_text, correct_answer, difficulty) VALUES
(1, 'Solve: 2x + 5 = 15', '5', 'easy'),
(1, 'Simplify: 3(x + 2) = ?', '3x + 6', 'medium'),
(2, 'Average of 4, 6, 8, 10 is?', '7', 'easy'),
(3, 'If force is 20 N and mass is 5 kg, acceleration is?', '4', 'medium'),
(4, 'Wave speed formula is?', 'frequency * wavelength', 'medium');
