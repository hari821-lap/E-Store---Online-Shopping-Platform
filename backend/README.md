# ECommerce Backend API

Spring Boot REST API for the ECommerce application.

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- MySQL 8.0+

## Setup Instructions

### 1. Database Setup

Create a MySQL database for the application:

```sql
CREATE DATABASE ecommerce_db;
```

Update database credentials in `src/main/resources/application.properties` if needed:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/ecommerce_db
spring.datasource.username=root
spring.datasource.password=root
```

### 2. Build the Project

```bash
cd backend
mvn clean install
```

### 3. Run the Application

```bash
mvn spring-boot:run
```

The API will be available at `http://localhost:8080`

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID
- `GET /api/products/search?name=productName` - Search products by name
- `POST /api/products` - Create a new product
- `PUT /api/products/{id}` - Update a product
- `DELETE /api/products/{id}` - Delete a product

## CORS Configuration

CORS is enabled for:
- `http://localhost:5173` (Vite default)
- `http://localhost:3000` (Alternative dev server)

## Integration with React Frontend

In your React app, use the following base URL for API calls:

```javascript
const API_BASE_URL = 'http://localhost:8080/api';

// Example fetch
fetch(`${API_BASE_URL}/products`)
  .then(res => res.json())
  .then(data => console.log(data));
```

## Project Structure

```
backend/
├── src/
│   ├── main/
│   │   ├── java/com/ecommerce/api/
│   │   │   ├── ECommerceApplication.java
│   │   │   ├── controller/
│   │   │   ├── model/
│   │   │   └── repository/
│   │   └── resources/
│   │       └── application.properties
│   └── test/
├── pom.xml
└── README.md
```
