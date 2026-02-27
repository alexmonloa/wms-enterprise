Enterprise Warehouse Management System (WMS)

A full-stack Warehouse Management System built with a modern tech stack. This project demonstrates complex relational database management, robust backend API design, and a highly responsive, component-based frontend.

Frontend (generated with help of AI):Next.js (App Router), React, TypeScript, Tailwind CSS, shadcn/ui, SWR.
Backend: Java 21, Spring Boot 3.x, Spring Data JPA, Hibernate, RESTful APIs.
Database: PostgreSQL (with Triggers, Views, and Stored Procedures).

Key Features
1. Real-time Dashboard: Displays total products, active orders, low stock alerts, and revenue with auto-refresh (SWR polling).
2. Inventory Management: Tracks product stock across multiple physical warehouses. Server-side search and filtering by SKU or product name.
3. Order Processing: Advanced transactional order processing utilizing PostgreSQL Stored Procedures (`process_order`) to prevent race conditions and ensure data consistency during checkout.
4. Dynamic Categorization: UI automatically adapts styling based on product categories returned from the backend.

Screenshots
1. Dashboard & Inventory View
2. Order Placement Form
3. Search & Filtering

How to run locally

1. Database Setup
1. Ensure PostgreSQL is running on port '5432'.
2. Create a database named 'WMS_Enterprise'.
3. Execute the SQL scripts located in the '/database' folder in this order:
   - Creating tables.sql
   - Indexes.sql
   - Stored function.sql
   - Triggers.sql
   - View.sql
   - Inserting.sql (for mock data)

2. Backend Setup
```bash
cd backend
./mvnw spring-boot:run
The API will be available at http://localhost:8081

3. Frontend Setup
cd frontend
npm install
npm run dev
The web app will be available at http://localhost:3000