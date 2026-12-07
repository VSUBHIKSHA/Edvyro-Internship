# InternshipHub Pro – REST API & Persistent Data

## Project Overview
InternshipHub Pro is a responsive internship listing platform developed using HTML, CSS, JavaScript, Node.js, Express.js and SQLite.

This project implements RESTful APIs to create, retrieve, update and delete internship records. SQLite is used for persistent data storage.

## Technologies Used
- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- SQLite
- better-sqlite3

## Features
- Create new internship records
- Retrieve all internships
- Retrieve internship details by ID
- Update existing internship records
- Delete internship records
- Input validation
- Pagination support
- Persistent SQLite database storage

## Project Structure
```text
Edvyro_Internship/
├── database/
│   ├── db.js
│   └── internships.db
├── routers/
│   └── internships.js
├── node_modules/
├── index.html
├── style.css
├── script.js
├── server.js
├── package.json
└── README.md
```

## Installation and Setup

1. Install Node.js.
2. Open the project folder in VS Code.
3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
node server.js
```

5. Open the application:

```text
http://localhost:3000
```

## API Endpoints

Base URL: `http://localhost:3000/api/internships`

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Get all internships |
| GET | /:id | Get internship by ID |
| POST | / | Create internship |
| PUT | /:id | Update internship |
| DELETE | /:id | Delete internship |

## Database
SQLite database is used to store internship information permanently.

Fields include:
- ID
- Title
- Company
- Domain
- Location
- Mode
- Duration
- Stipend
- Skills
- Description
- Created At

## Testing
The following operations were tested successfully:
- GET all internships
- GET internship by ID
- POST new internship
- PUT update internship
- DELETE internship
- Empty input validation
- Database persistence after server restart

## Conclusion
InternshipHub Pro demonstrates REST API development using Node.js and Express.js with SQLite persistent database integration.