# Backend - Authentication Service

## Technologies
- Spring Boot 3.2.0
- MySQL
- JPA/Hibernate
- Lombok
- Maven

## Prerequisites
- Java 17 or higher
- MySQL Server
- Maven

## Database Setup
1. Install MySQL Server
2. Create database (will be auto-created by application)
3. Update database credentials in `src/main/resources/application.properties`

## Build and Run
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

## API Endpoints

### Register
POST /api/auth/register
```json
{
  "username": "testuser",
  "password": "password123",
  "email": "test@example.com"
}
```

### Login
POST /api/auth/login
```json
{
  "username": "testuser",
  "password": "password123"
}
```

## Default Configuration
- Server Port: 8080
- Database: auth_db
- Username: root
- Password: root
