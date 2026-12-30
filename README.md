# MT-2 Web Development Work (`mt2-test`)

This repository contains MT-2 lab work, including `test.js` and the **Student Management REST API** built with **Node.js**, **Express**, and **MongoDB (Mongoose)**.

## Repository Structure
```text
mt2-test/
├── test.js                     # MT-2 test script
└── student-management-api/     # Express + MongoDB Student CRUD API
    ├── models/
    │   └── Student.js          # Mongoose schema and Student model
    ├── routes/
    │   └── studentRoutes.js    # Express CRUD routes
    ├── .gitignore              # Excludes node_modules and environment files
    ├── package.json            # Dependencies (express, mongoose)
    ├── README.md               # API documentation
    └── server.js               # Express app and MongoDB connection
```

## Running the Student Management API
1. Navigate to the project folder and install dependencies:
   ```bash
   cd student-management-api
   npm install
   ```
2. Make sure MongoDB is running locally at `mongodb://localhost:27017/studentDB`.
3. Start the server:
   ```bash
   node server.js
   ```

## Student API Endpoints (`http://localhost:3000`)

| Method | Endpoint | Description | Sample Request Body |
| :--- | :--- | :--- | :--- |
| `POST` | `/students` | Add a new student | `{"name": "Ananya", "age": 21, "course": "BCA"}` |
| `GET` | `/students` | Retrieve all students | None |
| `PUT` | `/students/:id` | Update a student by ID | `{"age": 22}` |
| `DELETE` | `/students/:id` | Delete a student by ID | None |
git