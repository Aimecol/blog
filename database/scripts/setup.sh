#!/bin/bash

# =====================================================
# Blog System Database Setup Script
# Description: Automated database setup and configuration
# Usage: ./setup.sh [environment]
# =====================================================

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Default environment
ENVIRONMENT=${1:-development}

echo -e "${BLUE}===========================================${NC}"
echo -e "${BLUE}Blog System Database Setup${NC}"
echo -e "${BLUE}Environment: ${ENVIRONMENT}${NC}"
echo -e "${BLUE}===========================================${NC}"

# Check if MySQL is installed and running
if ! command -v mysql &> /dev/null; then
    echo -e "${RED}Error: MySQL is not installed or not in PATH${NC}"
    exit 1
fi

# Check if MySQL service is running
if ! mysqladmin ping -h localhost --silent; then
    echo -e "${RED}Error: MySQL service is not running${NC}"
    exit 1
fi

echo -e "${GREEN}✓ MySQL is installed and running${NC}"

# Load environment variables
if [ -f "../config/.env" ]; then
    source ../config/.env
    echo -e "${GREEN}✓ Environment variables loaded${NC}"
else
    echo -e "${YELLOW}Warning: .env file not found, using defaults${NC}"
    DB_HOST=${DB_HOST:-localhost}
    DB_PORT=${DB_PORT:-3306}
    DB_NAME=${DB_NAME:-blog_system}
    DB_USER=${DB_USER:-root}
fi

# Prompt for MySQL root password if not provided
if [ -z "$MYSQL_ROOT_PASSWORD" ]; then
    echo -e "${YELLOW}Enter MySQL root password:${NC}"
    read -s MYSQL_ROOT_PASSWORD
fi

# Test MySQL connection
echo -e "${BLUE}Testing MySQL connection...${NC}"
if ! mysql -h "$DB_HOST" -P "$DB_PORT" -u root -p"$MYSQL_ROOT_PASSWORD" -e "SELECT 1;" &> /dev/null; then
    echo -e "${RED}Error: Cannot connect to MySQL${NC}"
    exit 1
fi
echo -e "${GREEN}✓ MySQL connection successful${NC}"

# Create database
echo -e "${BLUE}Creating database...${NC}"
mysql -h "$DB_HOST" -P "$DB_PORT" -u root -p"$MYSQL_ROOT_PASSWORD" -e "CREATE DATABASE IF NOT EXISTS $DB_NAME CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
echo -e "${GREEN}✓ Database '$DB_NAME' created${NC}"

# Create database user (if not root)
if [ "$DB_USER" != "root" ]; then
    echo -e "${BLUE}Creating database user...${NC}"
    mysql -h "$DB_HOST" -P "$DB_PORT" -u root -p"$MYSQL_ROOT_PASSWORD" -e "
        CREATE USER IF NOT EXISTS '$DB_USER'@'%' IDENTIFIED BY '$DB_PASSWORD';
        GRANT ALL PRIVILEGES ON $DB_NAME.* TO '$DB_USER'@'%';
        FLUSH PRIVILEGES;
    "
    echo -e "${GREEN}✓ Database user '$DB_USER' created${NC}"
fi

# Run schema creation
echo -e "${BLUE}Creating database schema...${NC}"
mysql -h "$DB_HOST" -P "$DB_PORT" -u root -p"$MYSQL_ROOT_PASSWORD" "$DB_NAME" < ../schema.sql
echo -e "${GREEN}✓ Database schema created${NC}"

# Run migrations
echo -e "${BLUE}Running migrations...${NC}"
for migration in ../migrations/*.sql; do
    if [ -f "$migration" ]; then
        echo -e "${BLUE}Running $(basename "$migration")...${NC}"
        mysql -h "$DB_HOST" -P "$DB_PORT" -u root -p"$MYSQL_ROOT_PASSWORD" "$DB_NAME" < "$migration"
        echo -e "${GREEN}✓ $(basename "$migration") completed${NC}"
    fi
done

# Seed default data (only for development)
if [ "$ENVIRONMENT" = "development" ]; then
    echo -e "${BLUE}Seeding default data...${NC}"
    mysql -h "$DB_HOST" -P "$DB_PORT" -u root -p"$MYSQL_ROOT_PASSWORD" "$DB_NAME" < ../seeds/default_data.sql
    echo -e "${GREEN}✓ Default data seeded${NC}"
fi

# Verify installation
echo -e "${BLUE}Verifying installation...${NC}"
TABLE_COUNT=$(mysql -h "$DB_HOST" -P "$DB_PORT" -u root -p"$MYSQL_ROOT_PASSWORD" "$DB_NAME" -e "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = '$DB_NAME';" -s -N)

if [ "$TABLE_COUNT" -gt 0 ]; then
    echo -e "${GREEN}✓ Installation verified: $TABLE_COUNT tables created${NC}"
else
    echo -e "${RED}Error: No tables found in database${NC}"
    exit 1
fi

# Display summary
echo -e "${BLUE}===========================================${NC}"
echo -e "${GREEN}Database setup completed successfully!${NC}"
echo -e "${BLUE}===========================================${NC}"
echo -e "Database: ${GREEN}$DB_NAME${NC}"
echo -e "Host: ${GREEN}$DB_HOST:$DB_PORT${NC}"
echo -e "User: ${GREEN}$DB_USER${NC}"
echo -e "Tables created: ${GREEN}$TABLE_COUNT${NC}"
echo -e "${BLUE}===========================================${NC}"

if [ "$ENVIRONMENT" = "development" ]; then
    echo -e "${YELLOW}Development environment detected:${NC}"
    echo -e "Default admin user: ${GREEN}admin${NC}"
    echo -e "Default admin email: ${GREEN}admin@example.com${NC}"
    echo -e "Default admin password: ${RED}admin123${NC}"
    echo -e "${RED}⚠️  CHANGE THE DEFAULT PASSWORD BEFORE PRODUCTION!${NC}"
fi

echo -e "${GREEN}Setup complete! You can now start your application.${NC}"
