# Class Management System (Java + React)

Full-stack app with Spring Boot (H2 in-memory DB) and a Vite + React frontend with a clean, modern UI.

## Quick Start

### Backend
```bash
cd backend
mvn spring-boot:run
```
Backend runs at `http://localhost:8080` and exposes:
- `/api/students` (CRUD)
- `/api/subjects` (CRUD)
- `/api/teachers` (CRUD)
- `/api/enrollments` (list, POST with `studentId`, `subjectId`, `teacherId` to enroll)

H2 Console: `http://localhost:8080/h2` (JDBC URL: `jdbc:h2:mem:cmsdb`)

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`

---

## Build for GitHub
This project is structured for VSCode. Push the entire `class-management-system` folder to GitHub.
