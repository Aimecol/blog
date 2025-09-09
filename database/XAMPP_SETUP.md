# Setting Up Blog System Database in XAMPP

## Prerequisites
- XAMPP installed and running
- Apache and MySQL services started in XAMPP Control Panel

## Step-by-Step Setup

### 1. Start XAMPP Services
1. Open XAMPP Control Panel
2. Start **Apache** service
3. Start **MySQL** service
4. Verify both services show "Running" status

### 2. Access phpMyAdmin
1. Open your web browser
2. Navigate to: `http://localhost/phpmyadmin`
3. You should see the phpMyAdmin interface

### 3. Create Database (Method 1 - GUI)
1. In phpMyAdmin, click on "Databases" tab
2. Enter database name: `blog_system`
3. Select collation: `utf8mb4_unicode_ci`
4. Click "Create"

### 4. Import Database Schema (Method 1 - GUI)
1. Click on the `blog_system` database in the left sidebar
2. Click on "Import" tab
3. Click "Choose File" and select `database/schema.sql`
4. Scroll down and click "Go"
5. Wait for the import to complete

### 5. Import Default Data (Method 1 - GUI)
1. Still in the `blog_system` database
2. Click "Import" tab again
3. Click "Choose File" and select `database/seeds/default_data.sql`
4. Click "Go"
5. Wait for the import to complete

### 6. Alternative Method - SQL Command Line
If you prefer using SQL commands:

1. Click on "SQL" tab in phpMyAdmin
2. Copy and paste the entire content from `database/schema.sql`
3. Click "Go"
4. After schema creation, copy and paste content from `database/seeds/default_data.sql`
5. Click "Go"

### 7. Verify Installation
1. In phpMyAdmin, click on `blog_system` database
2. You should see 25+ tables created
3. Click on `users` table and browse data - you should see the admin user
4. Click on `posts` table - you should see sample posts

### 8. Database Connection Settings
Update your application's database configuration:

```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=blog_system
DB_USER=root
DB_PASSWORD=
```

**Note**: XAMPP's default MySQL user is `root` with no password.

## Troubleshooting

### Common Issues

#### 1. "Table already exists" Error
- Drop the database and recreate it
- Or use "DROP DATABASE IF EXISTS blog_system;" before running schema

#### 2. Import File Too Large
- Increase `upload_max_filesize` in php.ini
- Or split the SQL file into smaller parts

#### 3. MySQL Service Won't Start
- Check if port 3306 is already in use
- Change MySQL port in XAMPP config if needed

#### 4. Character Set Issues
- Ensure database collation is set to `utf8mb4_unicode_ci`
- Check that files are saved in UTF-8 encoding

### Verification Queries
Run these in phpMyAdmin SQL tab to verify setup:

```sql
-- Check database exists
SHOW DATABASES LIKE 'blog_system';

-- Check tables count
SELECT COUNT(*) as table_count 
FROM information_schema.tables 
WHERE table_schema = 'blog_system';

-- Check admin user exists
SELECT username, email, status 
FROM blog_system.users 
WHERE username = 'admin';

-- Check sample posts
SELECT title, status, published_at 
FROM blog_system.posts 
WHERE status = 'published';

-- Check roles and permissions
SELECT r.name as role_name, COUNT(rp.permission_id) as permission_count
FROM blog_system.roles r
LEFT JOIN blog_system.role_permissions rp ON r.id = rp.role_id
GROUP BY r.id, r.name;
```

## Next Steps

### 1. Change Default Password
```sql
-- Update admin password (use proper hash in production)
UPDATE blog_system.users 
SET password_hash = '$2b$12$NEW_HASH_HERE' 
WHERE username = 'admin';
```

### 2. Configure Application
- Update your backend configuration to use the database
- Test database connection from your application
- Verify all CRUD operations work correctly

### 3. Optional: Create Additional Users
```sql
-- Create a test user
INSERT INTO blog_system.users (
    username, email, password_hash, first_name, last_name, 
    display_name, status, email_verified_at
) VALUES (
    'testuser', 'test@example.com', '$2b$12$HASH_HERE',
    'Test', 'User', 'Test User', 'active', NOW()
);
```

## Security Notes for Production

1. **Change default passwords**
2. **Create dedicated database user** (not root)
3. **Enable SSL/TLS** for database connections
4. **Regular backups** using the provided backup script
5. **Monitor database performance** and optimize as needed

## Success Indicators

✅ XAMPP services running  
✅ Database `blog_system` created  
✅ 25+ tables imported successfully  
✅ Default admin user exists  
✅ Sample data loaded  
✅ Application can connect to database  

Your blog system database is now ready for development!
