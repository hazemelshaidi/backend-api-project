User Management REST API

A RESTful Backend API built with Node.js, Express.js, and MySQL to manage user accounts and perform basic authentication operations.

Features

* User Sign Up: Register new users with first name, last name, email, and password.
* User Sign In: Authenticate users using email and password.
* Update User: Update user first name and last name using their ID.
* Delete User: Delete a user from the database using their ID.
* Check Email: Prevent registration using an already existing email.
* Database Integration: Connect to MySQL using MySQL2.

Technologies Used

* Node.js
* Express.js 5
* MySQL
* MySQL2
* JavaScript (ES Modules)
* REST API

API Endpoints

Method	Endpoint	Description
GET	/home	Welcome message
POST	/signup	Register a new user
POST	/signin	User login
PATCH	/update/:id	Update user information
DELETE	/delete/:id	Delete a user

Installation & Setup

1. Clone the repository

git clone YOUR_REPOSITORY_URL

2. Navigate to the project folder

cd Project

3. Install dependencies

npm install

4. Configure the database

* Make sure MySQL is installed and running.
* Create a database and a users table.
* Configure your database connection in db.js.

5. Start the server

npm run dev

The server will run on:

http://localhost:3000

Example Request

Sign Up

POST /signup

{
  "fisrt_name": "Hazem",
  "last_name": "Elshahidi",
  "email": "hazem@example.com",
  "password": "your_password"
}

Project Structure

Project/
├── main.js
├── db.js
├── package.json
├── package-lock.json
└── .gitignore

Author

Hazem Elshahidi

Backend Development | Node.js | Express.js

⸻

This project is part of my Backend Development learning journey, focused on building RESTful APIs and working with relational databases.