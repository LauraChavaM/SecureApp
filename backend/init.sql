CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL,
  password VARCHAR(100) NOT NULL,
  is_admin BOOLEAN DEFAULT FALSE
);

INSERT INTO users (username, password, is_admin) VALUES
('admin', '$2b$10$IWLhle49Mhg93un5c/n64.qiBQz3Plwh.ql/iq17W5MXHA8WD3huK', TRUE),
('juan', '$2b$10$BTCZb/Oz9z0aLTl/sabnkOxbZn/iKnezil/UflciutNi5TeGolLjG', FALSE);