#!/bin/bash

# =====================================================
# Blog System Database Maintenance Script
# Description: Database optimization and maintenance tasks
# Usage: ./maintenance.sh [optimize|analyze|repair|cleanup]
# =====================================================

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Default action
ACTION=${1:-optimize}

# Load environment variables
if [ -f "../config/.env" ]; then
    source ../config/.env
else
    echo -e "${RED}Error: .env file not found${NC}"
    exit 1
fi

# Set defaults if not provided
DB_HOST=${DB_HOST:-localhost}
DB_PORT=${DB_PORT:-3306}
DB_NAME=${DB_NAME:-blog_system}
DB_USER=${DB_USER:-root}

echo -e "${BLUE}===========================================${NC}"
echo -e "${BLUE}Blog System Database Maintenance${NC}"
echo -e "${BLUE}Action: ${ACTION}${NC}"
echo -e "${BLUE}===========================================${NC}"

# Prompt for password if not provided
if [ -z "$DB_PASSWORD" ]; then
    echo -e "${YELLOW}Enter database password for user '$DB_USER':${NC}"
    read -s DB_PASSWORD
fi

# Test database connection
echo -e "${BLUE}Testing database connection...${NC}"
if ! mysql -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" -e "SELECT 1;" &> /dev/null; then
    echo -e "${RED}Error: Cannot connect to database${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Database connection successful${NC}"

# Function to get table list
get_tables() {
    mysql -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" -e "SHOW TABLES;" -s -N
}

# Function to optimize tables
optimize_tables() {
    echo -e "${BLUE}Optimizing database tables...${NC}"
    local tables=$(get_tables)
    local count=0
    
    for table in $tables; do
        echo -e "${BLUE}Optimizing table: $table${NC}"
        mysql -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" -e "OPTIMIZE TABLE $table;" > /dev/null
        ((count++))
    done
    
    echo -e "${GREEN}✓ Optimized $count tables${NC}"
}

# Function to analyze tables
analyze_tables() {
    echo -e "${BLUE}Analyzing database tables...${NC}"
    local tables=$(get_tables)
    local count=0
    
    for table in $tables; do
        echo -e "${BLUE}Analyzing table: $table${NC}"
        mysql -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" -e "ANALYZE TABLE $table;" > /dev/null
        ((count++))
    done
    
    echo -e "${GREEN}✓ Analyzed $count tables${NC}"
}

# Function to repair tables
repair_tables() {
    echo -e "${BLUE}Repairing database tables...${NC}"
    local tables=$(get_tables)
    local count=0
    
    for table in $tables; do
        echo -e "${BLUE}Repairing table: $table${NC}"
        mysql -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" -e "REPAIR TABLE $table;" > /dev/null
        ((count++))
    done
    
    echo -e "${GREEN}✓ Repaired $count tables${NC}"
}

# Function to cleanup old data
cleanup_old_data() {
    echo -e "${BLUE}Cleaning up old data...${NC}"
    
    # Clean up old sessions (older than 30 days)
    echo -e "${BLUE}Cleaning up old user sessions...${NC}"
    DELETED_SESSIONS=$(mysql -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" -e "DELETE FROM user_sessions WHERE expires_at < DATE_SUB(NOW(), INTERVAL 30 DAY);" -s -N | grep "Query OK" | awk '{print $3}' || echo "0")
    echo -e "${GREEN}✓ Deleted $DELETED_SESSIONS old sessions${NC}"
    
    # Clean up old password reset tokens (older than 1 day)
    echo -e "${BLUE}Cleaning up expired password reset tokens...${NC}"
    DELETED_TOKENS=$(mysql -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" -e "DELETE FROM password_reset_tokens WHERE expires_at < NOW();" -s -N | grep "Query OK" | awk '{print $3}' || echo "0")
    echo -e "${GREEN}✓ Deleted $DELETED_TOKENS expired tokens${NC}"
    
    # Clean up old activity logs (older than 90 days)
    echo -e "${BLUE}Cleaning up old activity logs...${NC}"
    DELETED_LOGS=$(mysql -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" -e "DELETE FROM activity_logs WHERE created_at < DATE_SUB(NOW(), INTERVAL 90 DAY);" -s -N | grep "Query OK" | awk '{print $3}' || echo "0")
    echo -e "${GREEN}✓ Deleted $DELETED_LOGS old activity logs${NC}"
    
    # Clean up old post views (older than 1 year, keep aggregated data)
    echo -e "${BLUE}Cleaning up old post views...${NC}"
    DELETED_VIEWS=$(mysql -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" -e "DELETE FROM post_views WHERE viewed_at < DATE_SUB(NOW(), INTERVAL 1 YEAR);" -s -N | grep "Query OK" | awk '{print $3}' || echo "0")
    echo -e "${GREEN}✓ Deleted $DELETED_VIEWS old post views${NC}"
    
    # Clean up soft-deleted posts (older than 30 days)
    echo -e "${BLUE}Cleaning up soft-deleted posts...${NC}"
    DELETED_POSTS=$(mysql -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" -e "DELETE FROM posts WHERE deleted_at IS NOT NULL AND deleted_at < DATE_SUB(NOW(), INTERVAL 30 DAY);" -s -N | grep "Query OK" | awk '{print $3}' || echo "0")
    echo -e "${GREEN}✓ Permanently deleted $DELETED_POSTS soft-deleted posts${NC}"
    
    echo -e "${GREEN}✓ Cleanup completed${NC}"
}

# Function to show database statistics
show_statistics() {
    echo -e "${BLUE}Database Statistics:${NC}"
    echo -e "${BLUE}===================${NC}"
    
    # Table sizes
    echo -e "${YELLOW}Table Sizes:${NC}"
    mysql -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" -e "
        SELECT 
            table_name as 'Table',
            ROUND(((data_length + index_length) / 1024 / 1024), 2) as 'Size (MB)',
            table_rows as 'Rows'
        FROM information_schema.tables 
        WHERE table_schema = '$DB_NAME'
        ORDER BY (data_length + index_length) DESC;
    "
    
    # Content statistics
    echo -e "${YELLOW}Content Statistics:${NC}"
    mysql -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" -e "
        SELECT 'Total Users' as Metric, COUNT(*) as Count FROM users
        UNION ALL
        SELECT 'Published Posts', COUNT(*) FROM posts WHERE status = 'published'
        UNION ALL
        SELECT 'Total Comments', COUNT(*) FROM comments WHERE status = 'approved'
        UNION ALL
        SELECT 'Categories', COUNT(*) FROM categories
        UNION ALL
        SELECT 'Tags', COUNT(*) FROM tags
        UNION ALL
        SELECT 'Media Files', COUNT(*) FROM media_files;
    "
}

# Execute action
case $ACTION in
    "optimize")
        optimize_tables
        show_statistics
        ;;
    "analyze")
        analyze_tables
        show_statistics
        ;;
    "repair")
        repair_tables
        ;;
    "cleanup")
        cleanup_old_data
        optimize_tables
        show_statistics
        ;;
    "stats")
        show_statistics
        ;;
    *)
        echo -e "${RED}Error: Invalid action. Use 'optimize', 'analyze', 'repair', 'cleanup', or 'stats'${NC}"
        exit 1
        ;;
esac

# Display summary
echo -e "${BLUE}===========================================${NC}"
echo -e "${GREEN}Database maintenance completed!${NC}"
echo -e "${BLUE}===========================================${NC}"
echo -e "Database: ${GREEN}$DB_NAME${NC}"
echo -e "Action: ${GREEN}$ACTION${NC}"
echo -e "Host: ${GREEN}$DB_HOST:$DB_PORT${NC}"
echo -e "${BLUE}===========================================${NC}"

echo -e "${GREEN}Maintenance process completed!${NC}"
