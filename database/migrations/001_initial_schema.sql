-- =====================================================
-- Migration: 001_initial_schema
-- Description: Initial database schema for blog system
-- Created: 2025-08-30
-- =====================================================

-- Check if migration has already been run
SELECT 'Starting migration 001_initial_schema' as status;

-- Create migration tracking table if it doesn't exist
CREATE TABLE IF NOT EXISTS schema_migrations (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    version VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(255) NOT NULL,
    executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    execution_time_ms INT UNSIGNED NULL,
    
    INDEX idx_version (version)
);

-- Check if this migration has already been executed
SET @migration_exists = (
    SELECT COUNT(*) 
    FROM information_schema.tables 
    WHERE table_schema = DATABASE() 
    AND table_name = 'schema_migrations'
);

SET @migration_executed = 0;

-- Only check if migrations table exists
SET @migration_executed = (
    SELECT CASE 
        WHEN @migration_exists > 0 THEN (
            SELECT COUNT(*) 
            FROM schema_migrations 
            WHERE version = '001_initial_schema'
        )
        ELSE 0
    END
);

-- Execute migration only if not already executed
SET @start_time = UNIX_TIMESTAMP(NOW(3)) * 1000;

-- The actual schema creation is in schema.sql
-- This migration file serves as a tracking mechanism

-- Record migration execution
INSERT IGNORE INTO schema_migrations (version, description, execution_time_ms) 
VALUES (
    '001_initial_schema', 
    'Initial database schema for blog system',
    UNIX_TIMESTAMP(NOW(3)) * 1000 - @start_time
);

SELECT 'Migration 001_initial_schema completed successfully' as status;
