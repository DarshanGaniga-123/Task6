# Enterprise Banking Management Portal – Task 6

A beginner-friendly full-stack capstone starter project with a React frontend and Spring Boot REST API.

## Technology
- Java 17, Spring Boot 3.3.5
- Spring Security 6, JWT (JJWT)
- Spring Data JPA, H2 in-memory database
- Springdoc OpenAPI / Swagger UI
- React 18, Vite, JavaScript, CSS

## Features
- User registration and login with JWT
- BCrypt password hashing
- Protected account and transaction APIs
- View account balance and transaction history
- Deposit and withdrawal demo actions
- Global exception handling using `@RestControllerAdvice`
- Swagger UI and OpenAPI documentation
- Responsive React dashboard

> Educational demo only. This is not production banking software. Do not use real customer data or real money. The H2 database is in-memory and resets when the backend restarts.

## Project structure
```text
enterprise-banking-capstone-task6/
├── backend/
│   ├── pom.xml
│   └── src/
└── frontend/
    ├── package.json
    └── src/
```

## Requirements
- JDK 17 or later
- Apache Maven 3.8+
- Node.js 18+ and npm
- VS Code (recommended)
- Postman (optional)

## 1. Run the backend
Open a terminal in the `backend` folder:

```powershell
mvn clean test
mvn spring-boot:run
```

Backend URL: `http://localhost:8080`

Swagger UI: `http://localhost:8080/swagger-ui.html`

H2 console: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:bankdb`
- Username: `sa`
- Password: (leave blank)

The demo JWT secret is configured in `application.properties`. Change it to a long random secret before any deployment.

## 2. Run the frontend
Open a second terminal in the `frontend` folder:

```powershell
npm install
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5173`.

## 3. Try the application
1. Register a new user from the frontend.
2. Log in using the same email and password.
3. The frontend stores the returned demo JWT in browser local storage and sends it as `Authorization: Bearer <token>`.
4. View the account balance and transaction history.
5. Try a deposit or withdrawal.

Every new registration receives a demo account with an opening balance of ₹10,000. Deposits and withdrawals update the in-memory account balance.

## Main API endpoints
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a user |
| POST | `/api/auth/login` | Public | Login and receive JWT |
| GET | `/api/accounts/me` | JWT | Get current user's account |
| GET | `/api/transactions` | JWT | List current user's transactions |
| POST | `/api/transactions/deposit` | JWT | Deposit demo funds |
| POST | `/api/transactions/withdraw` | JWT | Withdraw demo funds |

All request/response details are available in Swagger UI.

## Architecture
- React provides the responsive user interface.
- The frontend calls backend REST endpoints through `src/api.js`.
- Spring Security validates JWT tokens using a request filter.
- Controllers delegate business operations to service classes.
- Spring Data JPA stores users, accounts and transactions in H2.
- `GlobalExceptionHandler` converts common errors into consistent JSON responses.

## Video walkthrough checklist
1. Show the login/register screen.
2. Register and log in.
3. Show the dashboard and account balance.
4. Make a deposit and a withdrawal.
5. Show transaction history.
6. Open Swagger UI and show the documented endpoints.
7. Briefly explain the frontend → REST API → service → database architecture.

## GitHub submission
Create a public repository named `Task6` (or the exact name required by your internship). Extract this project, open the project root in VS Code, and push the complete folder.

```powershell
git init
git add .
git commit -m "Complete Enterprise Java Full Stack Capstone Task 6"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/Task6.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. Run the backend tests and both applications locally before recording the demo.
