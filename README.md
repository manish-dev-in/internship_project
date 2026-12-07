
# Student Record Management System

A web-based Student Record Management System built using Next.js, JavaScript, Tailwind CSS, MongoDB Atlas, and Mongoose.

This application helps manage student records through a dashboard where users can add, view, update, delete, search, and filter student information.

## Features

- Dashboard with total student statistics
- Add new student records
- View all registered students
- View individual student details
- Update existing student information
- Delete student records
- Search students by name, roll number, and email
- Filter students by course
- Filter students by semester
- Pagination with 10 students per page
- Form validation
- Unique roll number and email validation
- Responsive user interface
- MongoDB Atlas database integration
- Automatic createdAt and updatedAt timestamps

## Technologies Used

| Technology | Purpose |
|---|---|
| Next.js | Frontend and backend framework |
| JavaScript | Application programming |
| React | User interface |
| Tailwind CSS | Styling and responsive design |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| Node.js | JavaScript runtime |

## Student Information

The application stores the following information:

- Full Name
- Roll Number
- Email Address
- Phone Number
- Course
- Semester
- Gender
- Address
- Created At
- Updated At

## Validation Rules

- Name, roll number, and email are required.
- Roll number must be unique.
- Email must be valid and unique.
- Phone number must be a valid 10-digit Indian mobile number if provided.
- Course must be BCA, BSc, BTech, or MCA.
- Semester must be between 1 and 8.
- Gender must be Male, Female, or Other.

## Project Structure

```text
student-management-system/
│
├── app/
│   ├── api/
│   │   ├── students/
│   │   │   ├── route.js
│   │   │   └── [id]/
│   │   │       └── route.js
│   │   └── test-db/
│   │       └── route.js
│   │
│   ├── students/
│   │   ├── page.js
│   │   ├── new/
│   │   │   └── page.js
│   │   └── [id]/
│   │       ├── page.js
│   │       └── edit/
│   │           └── page.js
│   │
│   ├── globals.css
│   ├── layout.js
│   └── page.js
│
├── lib/
│   └── mongodb.js
│
├── models/
│   └── Student.js
│
├── public/
├── .env.local
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/manish-dev-in/internship_project
```

### 2. Open the project folder

```bash
cd student-management-system
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure MongoDB

Create a `.env.local` file in the root directory.

Add your MongoDB Atlas connection string:

```env
MONGODB_URI="your_mongodb_connection_string"
```

Replace the value with your actual MongoDB Atlas connection string.

### 5. Start the development server

```bash
npm run dev
```

Open the following URL in your browser:

http://localhost:3000

## API Documentation

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Get all students |
| POST | /api/students | Add a new student |
| GET | /api/students/[id] | Get student by ID |
| PUT | /api/students/[id] | Update student |
| DELETE | /api/students/[id] | Delete student |
| GET | /api/test-db | Test database connection |

## Database

The project uses MongoDB Atlas as its cloud database and Mongoose for schema definition, validation, and database operations.

Student records are stored in the `students` collection.

## User Interface

The application includes:

- Dashboard
- Students List
- Add Student Form
- Student Details
- Edit Student Form

## Security Note

Keep your MongoDB connection string private.

Never upload `.env.local` or database credentials to GitHub.

## Project Purpose

This project was developed as a college group project to demonstrate CRUD operations, database connectivity, API development, form validation, and responsive web application development using Next.js and MongoDB.


## Project Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Students List
![Students List](screenshots/students-list.png)

### Add Student
![Add Student](screenshots/add-student.png)

### Student Details
![Student Details](screenshots/student-details.png)

### Edit Student
![Edit Student](screenshots/edit-student.png)