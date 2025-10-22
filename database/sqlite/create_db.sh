#!/bin/bash
echo "🔧 Creating SQLite Database..."

# Remove existing database for fresh start
rm -f wallboard.db

# Create database and tables
sqlite3 wallboard.db < init.sql
sqlite3 wallboard.db < sample_data.sql

echo "✅ SQLite database created successfully!"
echo "📊 Database location: $(pwd)/wallboard.db"

# Verify data
echo "🔍 Verification:"
sqlite3 wallboard.db "SELECT role, COUNT(*) as count FROM agents GROUP BY role;"
sqlite3 wallboard.db "SELECT team_name, supervisor_code FROM teams;"