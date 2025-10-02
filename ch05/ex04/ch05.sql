-- MySQL 접속 후
CREATE DATABASE company CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- CREATE USER 'kim'@'localhost' IDENTIFIED BY '1234';
-- GRANT ALL PRIVILEGES ON company.* TO 'kim'@'localhost';
-- FLUSH PRIVILEGES;

show databases;

USE company;

-- Users 테이블
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Posts 테이블
CREATE TABLE posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(300),
  body TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

select * from users;

select * from posts;

-- 샘플 데이터
INSERT INTO users (name, email) VALUES ('kim','kim@ibkbank.com'),('lee','lee@ibkbank.com');

INSERT INTO posts (user_id, title, body) VALUES
(1,'테스트글','테스트 내용'),
(1,'두 번째 더미 데이터','두 번째 더미 데이터 내용'),
(2,'세 번째 더미 데이터','세 번째 더미 데이터 내용'),
(2,'네 번째 더미 데이터','네 번째 더미 데이터 내용'),
(1,'다섯 번째 글','다섯 번째 더미 데이터 내용');

commit;