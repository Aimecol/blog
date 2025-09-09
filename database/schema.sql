-- =====================================================
-- Blog System Database Schema
-- MySQL 8.0+ Compatible
-- Normalized, Scalable, and Professional Design
-- =====================================================

-- Set SQL mode and character set
SET SQL_MODE = 'NO_ZERO_DATE,NO_ZERO_IN_DATE,ERROR_FOR_DIVISION_BY_ZERO';
SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create database
CREATE DATABASE IF NOT EXISTS blog_system 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE blog_system;

-- =====================================================
-- USER MANAGEMENT TABLES
-- =====================================================

-- Users table - Core user information
CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    uuid CHAR(36) NOT NULL UNIQUE DEFAULT (UUID()),
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    email_verified_at TIMESTAMP NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    display_name VARCHAR(150) NULL,
    bio TEXT NULL,
    avatar_url VARCHAR(500) NULL,
    website_url VARCHAR(500) NULL,
    location VARCHAR(100) NULL,
    date_of_birth DATE NULL,
    phone VARCHAR(20) NULL,
    timezone VARCHAR(50) DEFAULT 'UTC',
    language VARCHAR(10) DEFAULT 'en',
    status ENUM('active', 'inactive', 'suspended', 'pending') DEFAULT 'pending',
    last_login_at TIMESTAMP NULL,
    last_activity_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    
    INDEX idx_username (username),
    INDEX idx_email (email),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at),
    INDEX idx_last_activity (last_activity_at)
);

-- Roles table - User roles and permissions
CREATE TABLE roles (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    display_name VARCHAR(100) NOT NULL,
    description TEXT NULL,
    level INT UNSIGNED NOT NULL DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_name (name),
    INDEX idx_level (level)
);

-- User roles junction table
CREATE TABLE user_roles (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    role_id INT UNSIGNED NOT NULL,
    assigned_by BIGINT UNSIGNED NULL,
    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NULL,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
    FOREIGN KEY (assigned_by) REFERENCES users(id) ON DELETE SET NULL,
    
    UNIQUE KEY unique_user_role (user_id, role_id),
    INDEX idx_user_id (user_id),
    INDEX idx_role_id (role_id)
);

-- Permissions table
CREATE TABLE permissions (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    display_name VARCHAR(150) NOT NULL,
    description TEXT NULL,
    resource VARCHAR(50) NOT NULL,
    action VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_resource_action (resource, action)
);

-- Role permissions junction table
CREATE TABLE role_permissions (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    role_id INT UNSIGNED NOT NULL,
    permission_id INT UNSIGNED NOT NULL,
    
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
    FOREIGN KEY (permission_id) REFERENCES permissions(id) ON DELETE CASCADE,
    
    UNIQUE KEY unique_role_permission (role_id, permission_id)
);

-- User sessions for authentication
CREATE TABLE user_sessions (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    session_token VARCHAR(255) NOT NULL UNIQUE,
    refresh_token VARCHAR(255) NULL UNIQUE,
    ip_address VARCHAR(45) NULL,
    user_agent TEXT NULL,
    device_info JSON NULL,
    expires_at TIMESTAMP NOT NULL,
    last_activity_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    
    INDEX idx_user_id (user_id),
    INDEX idx_session_token (session_token),
    INDEX idx_expires_at (expires_at)
);

-- Password reset tokens
CREATE TABLE password_reset_tokens (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    token VARCHAR(255) NOT NULL UNIQUE,
    expires_at TIMESTAMP NOT NULL,
    used_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    
    INDEX idx_token (token),
    INDEX idx_expires_at (expires_at)
);

-- =====================================================
-- CONTENT MANAGEMENT TABLES
-- =====================================================

-- Categories table - Hierarchical categories
CREATE TABLE categories (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    uuid CHAR(36) NOT NULL UNIQUE DEFAULT (UUID()),
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(120) NOT NULL UNIQUE,
    description TEXT NULL,
    parent_id INT UNSIGNED NULL,
    sort_order INT DEFAULT 0,
    color VARCHAR(7) NULL, -- Hex color code
    icon VARCHAR(50) NULL,
    is_active BOOLEAN DEFAULT TRUE,
    seo_title VARCHAR(200) NULL,
    seo_description VARCHAR(300) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (parent_id) REFERENCES categories(id) ON DELETE SET NULL,
    
    INDEX idx_slug (slug),
    INDEX idx_parent_id (parent_id),
    INDEX idx_sort_order (sort_order),
    INDEX idx_is_active (is_active)
);

-- Tags table
CREATE TABLE tags (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    uuid CHAR(36) NOT NULL UNIQUE DEFAULT (UUID()),
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(120) NOT NULL UNIQUE,
    description TEXT NULL,
    color VARCHAR(7) NULL,
    usage_count INT UNSIGNED DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_name (name),
    INDEX idx_slug (slug),
    INDEX idx_usage_count (usage_count),
    INDEX idx_is_active (is_active)
);

-- Posts table - Main content table
CREATE TABLE posts (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    uuid CHAR(36) NOT NULL UNIQUE DEFAULT (UUID()),
    title VARCHAR(300) NOT NULL,
    slug VARCHAR(350) NOT NULL,
    excerpt TEXT NULL,
    content LONGTEXT NOT NULL,
    content_type ENUM('markdown', 'html', 'rich_text') DEFAULT 'markdown',
    author_id BIGINT UNSIGNED NOT NULL,
    category_id INT UNSIGNED NULL,
    featured_image_id BIGINT UNSIGNED NULL,
    status ENUM('draft', 'pending', 'published', 'archived', 'trashed') DEFAULT 'draft',
    visibility ENUM('public', 'private', 'password_protected', 'members_only') DEFAULT 'public',
    password VARCHAR(255) NULL,
    is_featured BOOLEAN DEFAULT FALSE,
    is_sticky BOOLEAN DEFAULT FALSE,
    allow_comments BOOLEAN DEFAULT TRUE,
    published_at TIMESTAMP NULL,
    scheduled_at TIMESTAMP NULL,
    view_count BIGINT UNSIGNED DEFAULT 0,
    like_count INT UNSIGNED DEFAULT 0,
    comment_count INT UNSIGNED DEFAULT 0,
    share_count INT UNSIGNED DEFAULT 0,
    reading_time INT UNSIGNED NULL, -- in minutes
    word_count INT UNSIGNED NULL,
    seo_title VARCHAR(200) NULL,
    seo_description VARCHAR(300) NULL,
    seo_keywords VARCHAR(500) NULL,
    meta_data JSON NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE RESTRICT,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
    
    UNIQUE KEY unique_slug_status (slug, status),
    INDEX idx_author_id (author_id),
    INDEX idx_category_id (category_id),
    INDEX idx_status (status),
    INDEX idx_visibility (visibility),
    INDEX idx_published_at (published_at),
    INDEX idx_is_featured (is_featured),
    INDEX idx_view_count (view_count),
    INDEX idx_created_at (created_at),
    FULLTEXT idx_search (title, excerpt, content)
);

-- Post tags junction table
CREATE TABLE post_tags (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    post_id BIGINT UNSIGNED NOT NULL,
    tag_id INT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
    FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE,

    UNIQUE KEY unique_post_tag (post_id, tag_id),
    INDEX idx_post_id (post_id),
    INDEX idx_tag_id (tag_id)
);

-- Post revisions for version control
CREATE TABLE post_revisions (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    post_id BIGINT UNSIGNED NOT NULL,
    title VARCHAR(300) NOT NULL,
    content LONGTEXT NOT NULL,
    excerpt TEXT NULL,
    revision_number INT UNSIGNED NOT NULL,
    changed_by BIGINT UNSIGNED NOT NULL,
    change_summary VARCHAR(500) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
    FOREIGN KEY (changed_by) REFERENCES users(id) ON DELETE RESTRICT,

    UNIQUE KEY unique_post_revision (post_id, revision_number),
    INDEX idx_post_id (post_id),
    INDEX idx_created_at (created_at)
);

-- =====================================================
-- MEDIA MANAGEMENT TABLES
-- =====================================================

-- Media files table
CREATE TABLE media_files (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    uuid CHAR(36) NOT NULL UNIQUE DEFAULT (UUID()),
    filename VARCHAR(255) NOT NULL,
    original_filename VARCHAR(255) NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    file_url VARCHAR(500) NOT NULL,
    file_size BIGINT UNSIGNED NOT NULL,
    mime_type VARCHAR(100) NOT NULL,
    file_type ENUM('image', 'video', 'audio', 'document', 'other') NOT NULL,
    width INT UNSIGNED NULL,
    height INT UNSIGNED NULL,
    duration INT UNSIGNED NULL, -- for video/audio in seconds
    alt_text VARCHAR(300) NULL,
    caption TEXT NULL,
    description TEXT NULL,
    uploaded_by BIGINT UNSIGNED NOT NULL,
    storage_provider ENUM('local', 'aws_s3', 'cloudinary', 'azure', 'gcp') DEFAULT 'local',
    is_public BOOLEAN DEFAULT TRUE,
    download_count INT UNSIGNED DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,

    FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE RESTRICT,

    INDEX idx_filename (filename),
    INDEX idx_file_type (file_type),
    INDEX idx_mime_type (mime_type),
    INDEX idx_uploaded_by (uploaded_by),
    INDEX idx_created_at (created_at)
);

-- Media variants (thumbnails, different sizes)
CREATE TABLE media_variants (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    media_file_id BIGINT UNSIGNED NOT NULL,
    variant_name VARCHAR(50) NOT NULL, -- thumbnail, small, medium, large, etc.
    file_path VARCHAR(500) NOT NULL,
    file_url VARCHAR(500) NOT NULL,
    file_size BIGINT UNSIGNED NOT NULL,
    width INT UNSIGNED NULL,
    height INT UNSIGNED NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (media_file_id) REFERENCES media_files(id) ON DELETE CASCADE,

    UNIQUE KEY unique_media_variant (media_file_id, variant_name),
    INDEX idx_media_file_id (media_file_id)
);

-- =====================================================
-- COMMENT SYSTEM TABLES
-- =====================================================

-- Comments table - Hierarchical comments
CREATE TABLE comments (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    uuid CHAR(36) NOT NULL UNIQUE DEFAULT (UUID()),
    post_id BIGINT UNSIGNED NOT NULL,
    parent_id BIGINT UNSIGNED NULL,
    author_id BIGINT UNSIGNED NULL, -- NULL for guest comments
    author_name VARCHAR(100) NULL, -- for guest comments
    author_email VARCHAR(255) NULL, -- for guest comments
    author_website VARCHAR(500) NULL, -- for guest comments
    author_ip VARCHAR(45) NULL,
    content TEXT NOT NULL,
    status ENUM('pending', 'approved', 'spam', 'trash') DEFAULT 'pending',
    like_count INT UNSIGNED DEFAULT 0,
    dislike_count INT UNSIGNED DEFAULT 0,
    is_pinned BOOLEAN DEFAULT FALSE,
    user_agent TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,

    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
    FOREIGN KEY (parent_id) REFERENCES comments(id) ON DELETE CASCADE,
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE SET NULL,

    INDEX idx_post_id (post_id),
    INDEX idx_parent_id (parent_id),
    INDEX idx_author_id (author_id),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at),
    FULLTEXT idx_content_search (content)
);

-- Comment likes/dislikes
CREATE TABLE comment_reactions (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    comment_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED NULL,
    user_ip VARCHAR(45) NULL,
    reaction_type ENUM('like', 'dislike') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (comment_id) REFERENCES comments(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,

    UNIQUE KEY unique_user_comment_reaction (comment_id, user_id, user_ip),
    INDEX idx_comment_id (comment_id),
    INDEX idx_user_id (user_id)
);

-- =====================================================
-- ENGAGEMENT & ANALYTICS TABLES
-- =====================================================

-- Post views tracking
CREATE TABLE post_views (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    post_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED NULL,
    session_id VARCHAR(255) NULL,
    ip_address VARCHAR(45) NULL,
    user_agent TEXT NULL,
    referrer VARCHAR(500) NULL,
    country VARCHAR(2) NULL,
    city VARCHAR(100) NULL,
    device_type ENUM('desktop', 'mobile', 'tablet') NULL,
    viewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,

    INDEX idx_post_id (post_id),
    INDEX idx_user_id (user_id),
    INDEX idx_viewed_at (viewed_at),
    INDEX idx_ip_address (ip_address)
);

-- Post likes/reactions
CREATE TABLE post_reactions (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    post_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED NULL,
    user_ip VARCHAR(45) NULL,
    reaction_type ENUM('like', 'love', 'laugh', 'angry', 'sad') DEFAULT 'like',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,

    UNIQUE KEY unique_user_post_reaction (post_id, user_id, user_ip),
    INDEX idx_post_id (post_id),
    INDEX idx_user_id (user_id),
    INDEX idx_reaction_type (reaction_type)
);

-- Post shares tracking
CREATE TABLE post_shares (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    post_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED NULL,
    platform ENUM('facebook', 'twitter', 'linkedin', 'reddit', 'email', 'copy_link', 'other') NOT NULL,
    ip_address VARCHAR(45) NULL,
    user_agent TEXT NULL,
    shared_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,

    INDEX idx_post_id (post_id),
    INDEX idx_user_id (user_id),
    INDEX idx_platform (platform),
    INDEX idx_shared_at (shared_at)
);

-- =====================================================
-- SUBSCRIPTION & NEWSLETTER TABLES
-- =====================================================

-- Newsletter subscribers
CREATE TABLE newsletter_subscribers (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    uuid CHAR(36) NOT NULL UNIQUE DEFAULT (UUID()),
    email VARCHAR(255) NOT NULL UNIQUE,
    first_name VARCHAR(100) NULL,
    last_name VARCHAR(100) NULL,
    status ENUM('active', 'unsubscribed', 'bounced', 'complained') DEFAULT 'active',
    subscription_source VARCHAR(100) NULL, -- website, api, import, etc.
    preferences JSON NULL, -- frequency, categories, etc.
    subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    unsubscribed_at TIMESTAMP NULL,
    confirmed_at TIMESTAMP NULL,
    last_email_sent_at TIMESTAMP NULL,

    INDEX idx_email (email),
    INDEX idx_status (status),
    INDEX idx_subscribed_at (subscribed_at)
);

-- Email campaigns
CREATE TABLE email_campaigns (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    uuid CHAR(36) NOT NULL UNIQUE DEFAULT (UUID()),
    name VARCHAR(200) NOT NULL,
    subject VARCHAR(300) NOT NULL,
    content LONGTEXT NOT NULL,
    template_id INT UNSIGNED NULL,
    sender_name VARCHAR(100) NOT NULL,
    sender_email VARCHAR(255) NOT NULL,
    status ENUM('draft', 'scheduled', 'sending', 'sent', 'paused', 'cancelled') DEFAULT 'draft',
    scheduled_at TIMESTAMP NULL,
    sent_at TIMESTAMP NULL,
    recipient_count INT UNSIGNED DEFAULT 0,
    delivered_count INT UNSIGNED DEFAULT 0,
    opened_count INT UNSIGNED DEFAULT 0,
    clicked_count INT UNSIGNED DEFAULT 0,
    bounced_count INT UNSIGNED DEFAULT 0,
    unsubscribed_count INT UNSIGNED DEFAULT 0,
    created_by BIGINT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE RESTRICT,

    INDEX idx_status (status),
    INDEX idx_scheduled_at (scheduled_at),
    INDEX idx_created_by (created_by)
);

-- =====================================================
-- NOTIFICATION SYSTEM TABLES
-- =====================================================

-- Notification templates
CREATE TABLE notification_templates (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    type ENUM('email', 'push', 'sms', 'in_app') NOT NULL,
    subject VARCHAR(300) NULL,
    content LONGTEXT NOT NULL,
    variables JSON NULL, -- available template variables
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    INDEX idx_name (name),
    INDEX idx_type (type)
);

-- User notifications
CREATE TABLE notifications (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    uuid CHAR(36) NOT NULL UNIQUE DEFAULT (UUID()),
    user_id BIGINT UNSIGNED NOT NULL,
    type VARCHAR(50) NOT NULL, -- comment_reply, post_published, etc.
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    data JSON NULL, -- additional notification data
    read_at TIMESTAMP NULL,
    action_url VARCHAR(500) NULL,
    priority ENUM('low', 'normal', 'high', 'urgent') DEFAULT 'normal',
    expires_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,

    INDEX idx_user_id (user_id),
    INDEX idx_type (type),
    INDEX idx_read_at (read_at),
    INDEX idx_created_at (created_at),
    INDEX idx_priority (priority)
);

-- User notification preferences
CREATE TABLE user_notification_preferences (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    notification_type VARCHAR(50) NOT NULL,
    email_enabled BOOLEAN DEFAULT TRUE,
    push_enabled BOOLEAN DEFAULT TRUE,
    sms_enabled BOOLEAN DEFAULT FALSE,
    in_app_enabled BOOLEAN DEFAULT TRUE,
    frequency ENUM('immediate', 'daily', 'weekly', 'never') DEFAULT 'immediate',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,

    UNIQUE KEY unique_user_notification_type (user_id, notification_type),
    INDEX idx_user_id (user_id)
);

-- =====================================================
-- SYSTEM CONFIGURATION TABLES
-- =====================================================

-- System settings
CREATE TABLE system_settings (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) NOT NULL UNIQUE,
    setting_value LONGTEXT NULL,
    setting_type ENUM('string', 'integer', 'boolean', 'json', 'text') DEFAULT 'string',
    category VARCHAR(50) NOT NULL DEFAULT 'general',
    description TEXT NULL,
    is_public BOOLEAN DEFAULT FALSE, -- can be accessed by frontend
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    INDEX idx_setting_key (setting_key),
    INDEX idx_category (category),
    INDEX idx_is_public (is_public)
);

-- Activity logs for audit trail
CREATE TABLE activity_logs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NULL,
    action VARCHAR(100) NOT NULL,
    resource_type VARCHAR(50) NOT NULL, -- post, user, comment, etc.
    resource_id BIGINT UNSIGNED NULL,
    description TEXT NULL,
    properties JSON NULL, -- old/new values, additional data
    ip_address VARCHAR(45) NULL,
    user_agent TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,

    INDEX idx_user_id (user_id),
    INDEX idx_action (action),
    INDEX idx_resource (resource_type, resource_id),
    INDEX idx_created_at (created_at)
);

-- SEO and meta data
CREATE TABLE seo_data (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    resource_type ENUM('post', 'category', 'tag', 'page') NOT NULL,
    resource_id BIGINT UNSIGNED NOT NULL,
    meta_title VARCHAR(200) NULL,
    meta_description VARCHAR(300) NULL,
    meta_keywords VARCHAR(500) NULL,
    og_title VARCHAR(200) NULL,
    og_description VARCHAR(300) NULL,
    og_image VARCHAR(500) NULL,
    twitter_title VARCHAR(200) NULL,
    twitter_description VARCHAR(300) NULL,
    twitter_image VARCHAR(500) NULL,
    canonical_url VARCHAR(500) NULL,
    robots_index BOOLEAN DEFAULT TRUE,
    robots_follow BOOLEAN DEFAULT TRUE,
    schema_markup JSON NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    UNIQUE KEY unique_resource (resource_type, resource_id),
    INDEX idx_resource (resource_type, resource_id)
);

-- =====================================================
-- TRIGGERS FOR AUTOMATIC UPDATES
-- =====================================================

-- Update tag usage count when post_tags are added/removed
DELIMITER $$

CREATE TRIGGER tr_post_tags_insert
AFTER INSERT ON post_tags
FOR EACH ROW
BEGIN
    UPDATE tags SET usage_count = usage_count + 1 WHERE id = NEW.tag_id;
END$$

CREATE TRIGGER tr_post_tags_delete
AFTER DELETE ON post_tags
FOR EACH ROW
BEGIN
    UPDATE tags SET usage_count = usage_count - 1 WHERE id = OLD.tag_id;
END$$

-- Update post comment count when comments are added/removed/approved
CREATE TRIGGER tr_comments_insert
AFTER INSERT ON comments
FOR EACH ROW
BEGIN
    IF NEW.status = 'approved' THEN
        UPDATE posts SET comment_count = comment_count + 1 WHERE id = NEW.post_id;
    END IF;
END$$

CREATE TRIGGER tr_comments_update
AFTER UPDATE ON comments
FOR EACH ROW
BEGIN
    IF OLD.status != 'approved' AND NEW.status = 'approved' THEN
        UPDATE posts SET comment_count = comment_count + 1 WHERE id = NEW.post_id;
    ELSEIF OLD.status = 'approved' AND NEW.status != 'approved' THEN
        UPDATE posts SET comment_count = comment_count - 1 WHERE id = NEW.post_id;
    END IF;
END$$

CREATE TRIGGER tr_comments_delete
AFTER DELETE ON comments
FOR EACH ROW
BEGIN
    IF OLD.status = 'approved' THEN
        UPDATE posts SET comment_count = comment_count - 1 WHERE id = OLD.post_id;
    END IF;
END$$

-- Update post like count when reactions are added/removed
CREATE TRIGGER tr_post_reactions_insert
AFTER INSERT ON post_reactions
FOR EACH ROW
BEGIN
    UPDATE posts SET like_count = like_count + 1 WHERE id = NEW.post_id;
END$$

CREATE TRIGGER tr_post_reactions_delete
AFTER DELETE ON post_reactions
FOR EACH ROW
BEGIN
    UPDATE posts SET like_count = like_count - 1 WHERE id = OLD.post_id;
END$$

DELIMITER ;

-- =====================================================
-- VIEWS FOR COMMON QUERIES
-- =====================================================

-- Published posts with author and category info
CREATE VIEW v_published_posts AS
SELECT
    p.id,
    p.uuid,
    p.title,
    p.slug,
    p.excerpt,
    p.content,
    p.featured_image_id,
    p.is_featured,
    p.is_sticky,
    p.published_at,
    p.view_count,
    p.like_count,
    p.comment_count,
    p.reading_time,
    p.created_at,
    p.updated_at,
    u.id as author_id,
    u.username as author_username,
    u.display_name as author_display_name,
    u.avatar_url as author_avatar,
    c.id as category_id,
    c.name as category_name,
    c.slug as category_slug,
    c.color as category_color
FROM posts p
LEFT JOIN users u ON p.author_id = u.id
LEFT JOIN categories c ON p.category_id = c.id
WHERE p.status = 'published'
    AND p.visibility = 'public'
    AND p.published_at <= NOW()
    AND p.deleted_at IS NULL;

-- User statistics view
CREATE VIEW v_user_stats AS
SELECT
    u.id,
    u.username,
    u.display_name,
    COUNT(DISTINCT p.id) as total_posts,
    COUNT(DISTINCT CASE WHEN p.status = 'published' THEN p.id END) as published_posts,
    COUNT(DISTINCT c.id) as total_comments,
    COALESCE(SUM(p.view_count), 0) as total_views,
    COALESCE(SUM(p.like_count), 0) as total_likes
FROM users u
LEFT JOIN posts p ON u.id = p.author_id AND p.deleted_at IS NULL
LEFT JOIN comments c ON u.id = c.author_id AND c.status = 'approved'
GROUP BY u.id, u.username, u.display_name;

-- =====================================================
-- INITIAL DATA SETUP
-- =====================================================

-- Insert default roles
INSERT INTO roles (name, display_name, description, level) VALUES
('super_admin', 'Super Administrator', 'Full system access', 100),
('admin', 'Administrator', 'Site administration access', 90),
('editor', 'Editor', 'Can edit and publish all posts', 70),
('author', 'Author', 'Can create and edit own posts', 50),
('contributor', 'Contributor', 'Can create posts for review', 30),
('subscriber', 'Subscriber', 'Can comment and subscribe', 10);

-- Insert default permissions
INSERT INTO permissions (name, display_name, resource, action) VALUES
-- User management
('users.view', 'View Users', 'users', 'view'),
('users.create', 'Create Users', 'users', 'create'),
('users.edit', 'Edit Users', 'users', 'edit'),
('users.delete', 'Delete Users', 'users', 'delete'),
-- Post management
('posts.view', 'View Posts', 'posts', 'view'),
('posts.create', 'Create Posts', 'posts', 'create'),
('posts.edit', 'Edit Posts', 'posts', 'edit'),
('posts.edit_own', 'Edit Own Posts', 'posts', 'edit_own'),
('posts.publish', 'Publish Posts', 'posts', 'publish'),
('posts.delete', 'Delete Posts', 'posts', 'delete'),
-- Comment management
('comments.view', 'View Comments', 'comments', 'view'),
('comments.moderate', 'Moderate Comments', 'comments', 'moderate'),
('comments.delete', 'Delete Comments', 'comments', 'delete'),
-- Category management
('categories.manage', 'Manage Categories', 'categories', 'manage'),
-- Media management
('media.upload', 'Upload Media', 'media', 'upload'),
('media.manage', 'Manage Media', 'media', 'manage'),
-- System settings
('settings.manage', 'Manage Settings', 'settings', 'manage');

-- Insert default categories
INSERT INTO categories (name, slug, description, sort_order) VALUES
('Technology', 'technology', 'Posts about technology and programming', 1),
('Lifestyle', 'lifestyle', 'Lifestyle and personal development posts', 2),
('Business', 'business', 'Business and entrepreneurship content', 3),
('Travel', 'travel', 'Travel experiences and guides', 4),
('Food', 'food', 'Food recipes and restaurant reviews', 5);

-- Insert default system settings
INSERT INTO system_settings (setting_key, setting_value, setting_type, category, description, is_public) VALUES
('site_name', 'My Blog', 'string', 'general', 'Website name', TRUE),
('site_description', 'A professional blog system', 'string', 'general', 'Website description', TRUE),
('posts_per_page', '10', 'integer', 'content', 'Number of posts per page', TRUE),
('allow_comments', 'true', 'boolean', 'content', 'Allow comments on posts', TRUE),
('comment_moderation', 'true', 'boolean', 'content', 'Require comment approval', FALSE),
('user_registration', 'true', 'boolean', 'users', 'Allow user registration', TRUE),
('email_verification', 'true', 'boolean', 'users', 'Require email verification', FALSE),
('maintenance_mode', 'false', 'boolean', 'system', 'Enable maintenance mode', FALSE);

-- =====================================================
-- PERFORMANCE OPTIMIZATION INDEXES
-- =====================================================

-- Additional composite indexes for common queries
CREATE INDEX idx_posts_status_published_featured ON posts(status, published_at DESC, is_featured DESC);
CREATE INDEX idx_posts_author_status ON posts(author_id, status, published_at DESC);
CREATE INDEX idx_posts_category_status ON posts(category_id, status, published_at DESC);
CREATE INDEX idx_comments_post_status ON comments(post_id, status, created_at DESC);
CREATE INDEX idx_post_views_date ON post_views(post_id, viewed_at);
CREATE INDEX idx_notifications_user_read ON notifications(user_id, read_at, created_at DESC);
