CareerTrack – Job & Internship Application Tracker

CareerTrack is a MERN stack web application that helps students and job seekers organize, manage, and track their job and internship applications in one place.

Features

- User registration and login.
- Secure password hashing and JWT-based authentication.
- Add new job and internship applications.
- Edit and delete existing applications.
- Track application statuses:
  - Applied
  - Shortlisted
  - Interview
  - Selected
  - Rejected
- Search applications by company name or job role.
- Filter applications by status.
- Dashboard with application statistics.
- Store application data in MongoDB.
- Responsive and user-friendly interface.
- Browser password manager autofill support.

Technology Stack

Frontend

- React.js
- Vite
- JavaScript
- CSS
- Axios
- React Router

Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

Project Structure

CareerTrack/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.css
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md

Installation and Setup

1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL
cd CareerTrack

2. Install frontend dependencies

cd client
npm install

3. Install backend dependencies

Open another terminal:

cd server
npm install

4. Configure environment variables

Create a ".env" file inside the "server" folder.

Add the following variables:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

Use your own credentials. Never upload the ".env" file to GitHub.

5. Run the backend

cd server
npm run dev

6. Run the frontend

In another terminal:

cd client
npm run dev

Open the local URL displayed by Vite, usually:

"http://localhost:5173/"

Application Workflow

1. Register a new account or log in.
2. Access the CareerTrack dashboard.
3. Add job or internship application details.
4. Update application information and status.
5. Search and filter applications.
6. Monitor application progress through dashboard statistics.

Database

MongoDB stores user accounts and application records.

Each application is associated with its respective authenticated user.

Code0 AI Development Assistance

Code0 was used during development to review the application and support code-quality improvements.

The development process included reviewing suggestions, checking relevant implementation details, and independently testing application functionality.

Specific Code0 activities and their outcomes will be documented here based on the actual tasks performed.

Future Improvements

- Email notifications for application deadlines.
- Resume management.
- Advanced analytics and reports.
- Deployment to a cloud platform.

Author

B. Poojitha

CareerTrack – MERN Stack Project

## Screenshots

### Login Page
![Login Page](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Applications
![Applications](screenshots/applications.png)