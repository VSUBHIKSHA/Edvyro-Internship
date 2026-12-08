# InternshipHub Pro – Secure Internship Application Platform

## Project Overview

InternshipHub Pro is a responsive internship listing and application platform developed using HTML, CSS, JavaScript, Node.js, Express.js and SQLite.

The project provides RESTful APIs for internship management, displays internship opportunities, and allows users to submit applications through a validated application form.

SQLite provides persistent data storage for applications, while JSON seed data is used for internship listings.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- SQLite
- better-sqlite3
- Helmet
- express-rate-limit

## Features

### Internship Board
- Display internship opportunities
- Search internships
- Filter by domain and work mode
- Sort internship listings
- View internship details
- Bookmark internships

### Application Management
- Apply for internships using an application form
- Client-side and server-side validation
- Validate name, email and phone number
- Validate HTTPS resume URLs
- Prevent duplicate applications
- Store application details in SQLite

### REST API
- Create internship records
- Retrieve all internship records
- Retrieve internship details by ID
- Update internship records
- Delete internship records
- Retrieve internship board data
- Submit internship applications

### Security
- Helmet security headers
- API rate limiting
- Request body size limit
- Parameterized SQL queries
- Input validation
- Duplicate application prevention

## Project Structure

```text
Edvyro_Internship/
├── data/
│   └── internships.json
├── database/
│   └── db.js
├── routers/
│   ├── internships.js
│   ├── board.js
│   └── applications.js
├── index.html
├── style.css
├── script.js
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation and Setup

1. Install Node.js.
2. Clone the repository:

```bash
git clone https://github.com/VSUBHIKSHA/Edvyro-Internship.git
```

3. Open the project folder in VS Code.
4. Install dependencies:

```bash
npm install
```

5. Start the server:

```bash
node server.js
```

6. Open the application:

```text
http://localhost:3000
```

## API Endpoints

### Internship CRUD API

Base URL: `/api/internships`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Get all internships |
| GET | `/:id` | Get internship by ID |
| POST | `/` | Create internship |
| PUT | `/:id` | Update internship |
| DELETE | `/:id` | Delete internship |

### Internship Board API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/board/internships` | Retrieve internship listings |

### Application API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/applications` | Submit an internship application |

## Database

SQLite is used for persistent data storage.

The database contains:

### Internships Table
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

### Applications Table
- ID
- Internship ID
- Applicant Name
- Email
- Phone
- Resume URL
- Created At

A unique constraint on internship ID and email prevents duplicate applications for the same internship.

## Security Implementation

- Helmet adds security-related HTTP headers.
- Express Rate Limit restricts API requests to 100 requests per 15 minutes.
- Express JSON middleware limits request body size to 10 KB.
- Prepared SQL statements help prevent SQL injection.
- Server-side validation checks application details before storing them.
- Sensitive applicant details are not included in error messages.

## Testing

The following operations have been tested:

- Internship API operations
- Internship board data retrieval
- Application form submission
- Application data storage in SQLite
- Duplicate application prevention
- Application field validation
- Database persistence

## GitHub Repository

https://github.com/VSUBHIKSHA/Edvyro-Internship

## Conclusion

InternshipHub Pro demonstrates full-stack application development using Node.js, Express.js and SQLite. It integrates REST APIs, persistent data storage, internship search and filtering, application management and essential security features.

## Health Check

The application provides a health check endpoint to monitor server availability.

Endpoint: GET /api/health

Response:
{
  "success": true,
  "message": "InternshipHub Pro is running"
}

## Logging

The application logs incoming HTTP requests with timestamps, request methods, and URLs for monitoring and debugging.