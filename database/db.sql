-- database/backup.sql
CREATE DATABASE IF NOT EXISTS entity_db;

USE entity_db;

CREATE TABLE entities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE,
  course VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO entities (name, email, course)
VALUES 
("Alice Johnson", "alice@example.com", "Computer Science"),
("Bob Smith", "bob@example.com", "Mathematics");
