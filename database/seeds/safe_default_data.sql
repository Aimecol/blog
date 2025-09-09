-- =====================================================
-- Safe Default Data Seeds for Blog System (Trigger-Safe)
-- Description: Insert default data without trigger conflicts
-- =====================================================

USE blog_system;

-- Temporarily disable triggers and foreign key checks
SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO';
SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0;

-- =====================================================
-- ROLES AND PERMISSIONS SETUP
-- =====================================================

-- Insert role permissions (Super Admin gets all permissions)
INSERT IGNORE INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r
CROSS JOIN permissions p
WHERE r.name = 'super_admin';

-- Admin permissions (all except user management)
INSERT IGNORE INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r
CROSS JOIN permissions p
WHERE r.name = 'admin'
AND p.name IN (
    'posts.view', 'posts.create', 'posts.edit', 'posts.publish', 'posts.delete',
    'comments.view', 'comments.moderate', 'comments.delete',
    'categories.manage', 'media.upload', 'media.manage', 'settings.manage'
);

-- Editor permissions
INSERT IGNORE INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r
CROSS JOIN permissions p
WHERE r.name = 'editor'
AND p.name IN (
    'posts.view', 'posts.create', 'posts.edit', 'posts.publish',
    'comments.view', 'comments.moderate',
    'categories.manage', 'media.upload', 'media.manage'
);

-- Author permissions
INSERT IGNORE INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r
CROSS JOIN permissions p
WHERE r.name = 'author'
AND p.name IN (
    'posts.view', 'posts.create', 'posts.edit_own', 'posts.publish',
    'comments.view', 'media.upload'
);

-- Contributor permissions
INSERT IGNORE INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r
CROSS JOIN permissions p
WHERE r.name = 'contributor'
AND p.name IN ('posts.view', 'posts.create', 'posts.edit_own', 'media.upload');

-- Subscriber permissions
INSERT IGNORE INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r
CROSS JOIN permissions p
WHERE r.name = 'subscriber'
AND p.name IN ('posts.view', 'comments.view');

-- =====================================================
-- DEFAULT ADMIN USER (Change password in production!)
-- =====================================================

-- Insert default admin user (password: 'admin123' - CHANGE THIS!)
INSERT IGNORE INTO users (
    username, 
    email, 
    password_hash, 
    first_name, 
    last_name, 
    display_name,
    status,
    email_verified_at
) VALUES (
    'admin',
    'admin@example.com',
    '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/RK.PJ/..2', -- bcrypt hash of 'admin123'
    'System',
    'Administrator',
    'Admin',
    'active',
    NOW()
);

-- Assign super_admin role to default admin
INSERT IGNORE INTO user_roles (user_id, role_id)
SELECT u.id, r.id
FROM users u
CROSS JOIN roles r
WHERE u.username = 'admin' AND r.name = 'super_admin';

-- =====================================================
-- SAMPLE TAGS (with manual usage count)
-- =====================================================

INSERT IGNORE INTO tags (name, slug, description, color, usage_count) VALUES
('JavaScript', 'javascript', 'JavaScript programming language', '#F7DF1E', 0),
('React', 'react', 'React.js framework', '#61DAFB', 0),
('Node.js', 'nodejs', 'Node.js runtime environment', '#339933', 0),
('Tutorial', 'tutorial', 'Step-by-step tutorials', '#FF6B6B', 0),
('Tips', 'tips', 'Quick tips and tricks', '#4ECDC4', 0),
('News', 'news', 'Latest news and updates', '#45B7D1', 0),
('Review', 'review', 'Product and service reviews', '#96CEB4', 0),
('Guide', 'guide', 'Comprehensive guides', '#FFEAA7', 0),
('Opinion', 'opinion', 'Personal opinions and thoughts', '#DDA0DD', 0),
('Interview', 'interview', 'Interviews and conversations', '#98D8C8', 0);

-- =====================================================
-- SAMPLE POSTS
-- =====================================================

-- Insert sample posts
INSERT IGNORE INTO posts (
    title,
    slug,
    excerpt,
    content,
    author_id,
    category_id,
    status,
    visibility,
    is_featured,
    published_at,
    reading_time,
    word_count,
    seo_title,
    seo_description
) VALUES
(
    'Welcome to Our Blog',
    'welcome-to-our-blog',
    'Welcome to our new blog! This is the first post to get you started.',
    '# Welcome to Our Blog\n\nWelcome to our brand new blog! We''re excited to share our thoughts, tutorials, and insights with you.\n\n## What to Expect\n\n- Regular tutorials on web development\n- Industry news and updates\n- Tips and tricks for developers\n- Product reviews and recommendations\n\nStay tuned for more content!',
    (SELECT id FROM users WHERE username = 'admin'),
    (SELECT id FROM categories WHERE slug = 'technology'),
    'published',
    'public',
    TRUE,
    DATE_SUB(NOW(), INTERVAL 1 DAY),
    2,
    150,
    'Welcome to Our Blog - Get Started Here',
    'Welcome to our new blog featuring web development tutorials, industry news, and developer tips.'
),
(
    'Getting Started with React.js',
    'getting-started-with-react-js',
    'Learn the basics of React.js and build your first component.',
    '# Getting Started with React.js\n\nReact.js is a popular JavaScript library for building user interfaces. In this tutorial, we''ll cover the basics.\n\n## Installation\n\n```bash\nnpx create-react-app my-app\ncd my-app\nnpm start\n```\n\n## Your First Component\n\n```jsx\nfunction Welcome(props) {\n  return <h1>Hello, {props.name}!</h1>;\n}\n```\n\nThis is just the beginning of your React journey!',
    (SELECT id FROM users WHERE username = 'admin'),
    (SELECT id FROM categories WHERE slug = 'technology'),
    'published',
    'public',
    FALSE,
    DATE_SUB(NOW(), INTERVAL 2 HOUR),
    5,
    300,
    'Getting Started with React.js - Complete Beginner Guide',
    'Learn React.js from scratch with this comprehensive beginner tutorial. Build your first component and understand the basics.'
),
(
    '10 Productivity Tips for Developers',
    '10-productivity-tips-for-developers',
    'Boost your productivity with these essential tips for developers.',
    '# 10 Productivity Tips for Developers\n\nAs developers, we''re always looking for ways to be more productive. Here are 10 tips that can help:\n\n1. **Use a good code editor** - Invest in a powerful IDE\n2. **Learn keyboard shortcuts** - Speed up your workflow\n3. **Automate repetitive tasks** - Write scripts for common operations\n4. **Take regular breaks** - Prevent burnout and maintain focus\n5. **Keep learning** - Stay updated with new technologies\n\n...and 5 more tips in the full article!',
    (SELECT id FROM users WHERE username = 'admin'),
    (SELECT id FROM categories WHERE slug = 'lifestyle'),
    'published',
    'public',
    FALSE,
    DATE_SUB(NOW(), INTERVAL 1 WEEK),
    7,
    500,
    '10 Essential Productivity Tips Every Developer Should Know',
    'Discover 10 proven productivity tips that will help developers work more efficiently and effectively.'
);

-- =====================================================
-- ASSOCIATE TAGS WITH POSTS (Manual approach)
-- =====================================================

-- Get post and tag IDs for associations
SET @welcome_post_id = (SELECT id FROM posts WHERE slug = 'welcome-to-our-blog');
SET @react_post_id = (SELECT id FROM posts WHERE slug = 'getting-started-with-react-js');
SET @tips_post_id = (SELECT id FROM posts WHERE slug = '10-productivity-tips-for-developers');

SET @news_tag_id = (SELECT id FROM tags WHERE slug = 'news');
SET @javascript_tag_id = (SELECT id FROM tags WHERE slug = 'javascript');
SET @react_tag_id = (SELECT id FROM tags WHERE slug = 'react');
SET @tutorial_tag_id = (SELECT id FROM tags WHERE slug = 'tutorial');
SET @tips_tag_id = (SELECT id FROM tags WHERE slug = 'tips');
SET @guide_tag_id = (SELECT id FROM tags WHERE slug = 'guide');

-- Insert post-tag associations
INSERT IGNORE INTO post_tags (post_id, tag_id) VALUES
(@welcome_post_id, @news_tag_id),
(@react_post_id, @javascript_tag_id),
(@react_post_id, @react_tag_id),
(@react_post_id, @tutorial_tag_id),
(@tips_post_id, @tips_tag_id),
(@tips_post_id, @guide_tag_id);

-- Update tag usage counts manually
UPDATE tags SET usage_count = 1 WHERE slug IN ('news', 'tips', 'guide');
UPDATE tags SET usage_count = 1 WHERE slug IN ('javascript', 'react', 'tutorial');

-- =====================================================
-- NOTIFICATION TEMPLATES
-- =====================================================

INSERT IGNORE INTO notification_templates (name, type, subject, content, variables) VALUES
('welcome_email', 'email', 'Welcome to {{site_name}}!', 
 'Hi {{user_name}},\n\nWelcome to {{site_name}}! We''re excited to have you as part of our community.\n\nBest regards,\nThe {{site_name}} Team',
 '["site_name", "user_name"]'),
('comment_reply', 'email', 'Someone replied to your comment',
 'Hi {{user_name}},\n\n{{replier_name}} replied to your comment on "{{post_title}}".\n\nView the reply: {{post_url}}\n\nBest regards,\nThe {{site_name}} Team',
 '["user_name", "replier_name", "post_title", "post_url", "site_name"]'),
('new_post_published', 'email', 'New post: {{post_title}}',
 'Hi {{user_name}},\n\nA new post has been published: "{{post_title}}"\n\n{{post_excerpt}}\n\nRead more: {{post_url}}\n\nBest regards,\nThe {{site_name}} Team',
 '["user_name", "post_title", "post_excerpt", "post_url", "site_name"]');

-- Restore settings
SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS;
SET SQL_MODE=@OLD_SQL_MODE;

SELECT 'Safe default data seeding completed successfully!' as status;
