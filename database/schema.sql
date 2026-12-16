CREATE DATABASE IF NOT EXISTS data_doctor
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE data_doctor;

CREATE TABLE IF NOT EXISTS datasets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  dataset_id CHAR(36) NOT NULL UNIQUE,
  filename VARCHAR(255) NOT NULL,
  storage_path VARCHAR(500) NOT NULL,
  row_count BIGINT NOT NULL DEFAULT 0,
  column_count INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_datasets_created_at (created_at)
);

CREATE TABLE IF NOT EXISTS cleaning_runs (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  dataset_id CHAR(36) NOT NULL,
  options_json JSON NOT NULL,
  summary_json JSON NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_cleaning_runs_dataset (dataset_id),
  CONSTRAINT fk_cleaning_runs_dataset FOREIGN KEY (dataset_id)
    REFERENCES datasets(dataset_id) ON DELETE CASCADE
);
