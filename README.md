CareerTrack – Job \& Internship Application Tracker



CareerTrack is a MERN stack web application that helps students and job seekers organize, manage, and track their job and internship applications in one place.



Features



\- User registration and login.

\- Secure password hashing and JWT-based authentication.

\- Add new job and internship applications.

\- Edit and delete existing applications.

\- Track application statuses:

&#x20; - Applied

&#x20; - Shortlisted

&#x20; - Interview

&#x20; - Selected

&#x20; - Rejected

\- Search applications by company name or job role.

\- Filter applications by status.

\- Dashboard with application statistics.

\- Store application data in MongoDB.

\- Responsive and user-friendly interface.

\- Browser password manager autofill support.



Technology Stack



Frontend



\- React.js

\- Vite

\- JavaScript

\- CSS

\- Axios

\- React Router



Backend



\- Node.js

\- Express.js

\- MongoDB

\- Mongoose

\- JWT Authentication

\- bcryptjs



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



1\. Clone the repository



git clone CareerTrack – Job \& Internship Application Tracker



CareerTrack is a MERN stack web application that helps students and job seekers organize, manage, and track their job and internship applications in one place.



Features



\- User registration and login.



\- Secure password hashing and JWT-based authentication.



\- Add new job and internship applications.



\- Edit and delete existing applications.



\- Track application statuses:



\- Applied



\- Shortlisted



\- Interview



\- Selected



\- Rejected



\- Search applications by company name or job role.



\- Filter applications by status.



\- Dashboard with application statistics.



\- Store application data in MongoDB.



\- Responsive and user-friendly interface.



\- Browser password manager autofill support.



Technology Stack



Frontend



\- React.js



\- Vite



\- JavaScript



\- CSS



\- Axios



\- React Router



Backend



\- Node.js



\- Express.js



\- MongoDB



\- Mongoose



\- JWT Authentication



\- bcryptjs



Project Structure



CareerTrack/



│



├── client/



│ ├── src/



│ │ ├── components/



│ │ ├── pages/



│ │ └── App.css



│ └── package.json



│



├── server/



│ ├── config/



│ ├── controllers/



│ ├── middleware/



│ ├── models/



│ ├── routes/



│ ├── server.js



│ └── package.json



│



├── .gitignore



└── README.md



Installation and Setup



1\. Clone the repository



git clone CareerTrack – Job \& Internship Application Tracker



CareerTrack is a MERN stack web application that helps students and job seekers organize, manage, and track their job and internship applications in one place.



Features



\- User registration and login.



\- Secure password hashing and JWT-based authentication.



\- Add new job and internship applications.



\- Edit and delete existing applications.



\- Track application statuses:



\- Applied



\- Shortlisted



\- Interview



\- Selected



\- Rejected



\- Search applications by company name or job role.



\- Filter applications by status.



\- Dashboard with application statistics.



\- Store application data in MongoDB.



\- Responsive and user-friendly interface.



\- Browser password manager autofill support.



Technology Stack



Frontend



\- React.js



\- Vite



\- JavaScript



\- CSS



\- Axios



\- React Router



Backend



\- Node.js



\- Express.js



\- MongoDB



\- Mongoose



\- JWT Authentication



\- bcryptjs



Project Structure



CareerTrack/



│



├── client/



│ ├── src/



│ │ ├── components/



│ │ ├── pages/



│ │ └── App.css



│ └── package.json



│



├── server/



│ ├── config/



│ ├── controllers/



│ ├── middleware/



│ ├── models/



│ ├── routes/



│ ├── server.js



│ └── package.json



│



├── .gitignore



└── README.md



Installation and Setup



1\. Clone the repository



git clone https://github.com/poojithabaddi24-png/CareerTrack.git

cd CareerTrack



cd CareerTrack



2\. Install frontend dependencies



cd client



npm install



3\. Install backend dependencies



Open another terminal:



cd server



npm install



4\. Configure environment variables



Create a ".env" file inside the "server" folder.



Add the following variables:



PORT=5000



MONGO\_URI=your\_mongodb\_connection\_string



JWT\_SECRET=your\_secret\_key



Use your own credentials. Never upload the ".env" file to GitHub.



5\. Run the backend



cd server



npm run dev



6\. Run the frontend



In another terminal:



cd client



npm run dev



Open the local URL displayed by Vite, usually:



"http://localhost:5173/"



Application Workflow



1\. Register a new account or log in.



2\. Access the CareerTrack dashboard.



3\. Add job or internship application details.



4\. Update application information and status.



5\. Search and filter applications.



6\. Monitor application progress through dashboard statistics.



Database



MongoDB stores user accounts and application records.



Each application is associated with its respective authenticated user.



Code0 AI Development Assistance



Code0, an AI-powered development assistant, was used during the development of CareerTrack to review code quality, identify potential issues, and provide improvement recommendations.



The following activities were performed:



1\. Full Project Review: Reviewed the MERN architecture, project structure, API organization, and overall implementation.



2\. Authentication and Security Review: Analyzed user registration, login, password hashing, JWT authentication, input validation, and security practices.



3\. Application Management Review: Examined CRUD operations, user authorization, MongoDB data handling, API validation, and error handling.



4\. Frontend Review: Evaluated React components, form validation, dashboard search and filters, API error handling, loading states, and usability.



Development approach: Code0 provided analysis and recommendations without directly modifying project files. Suggested improvements were reviewed independently, and implementation decisions and testing were handled separately.



Outcome: Identified potential security vulnerabilities, validation gaps, scalability improvements, and frontend usability enhancements.



!\[Login Page](Screenshots/login.png)



!\[Dashboard](Screenshots/dashboard.png)



!\[Application



cd CareerTrack



2\. Install frontend dependencies



cd client



npm install



3\. Install backend dependencies



Open another terminal:



cd server



npm install



4\. Configure environment variables



Create a ".env" file inside the "server" folder.



Add the following variables:



PORT=5000



MONGO\_URI=your\_mongodb\_connection\_string



JWT\_SECRET=your\_secret\_key



Use your own credentials. Never upload the ".env" file to GitHub.



5\. Run the backend



cd server



npm run dev



6\. Run the frontend



In another terminal:



cd client



npm run dev



Open the local URL displayed by Vite, usually:



"http://localhost:5173/"



Application Workflow



1\. Register a new account or log in.



2\. Access the CareerTrack dashboard.



3\. Add job or internship application details.



4\. Update application information and status.



5\. Search and filter applications.



6\. Monitor application progress through dashboard statistics.



Database



MongoDB stores user accounts and application records.



Each application is associated with its respective authenticated user.



Code0 AI Development Assistance



Code0, an AI-powered development assistant, was used during the development of CareerTrack to review code quality, identify potential issues, and provide improvement recommendations.



The following activities were performed:



1\. Full Project Review: Reviewed the MERN architecture, project structure, API organization, and overall implementation.



2\. Authentication and Security Review: Analyzed user registration, login, password hashing, JWT authentication, input validation, and security practices.



3\. Application Management Review: Examined CRUD operations, user authorization, MongoDB data handling, API validation, and error handling.



4\. Frontend Review: Evaluated React components, form validation, dashboard search and filters, API error handling, loading states, and usability.



Development approach: Code0 provided analysis and recommendations without directly modifying project files. Suggested improvements were reviewed independently, and implementation decisions and testing were handled separately.



Outcome: Identified potential security vulnerabilities, validation gaps, scalability improvements, and frontend usability enhancements.



!\[Login Page](Screenshots/login.png)



!\[Dashboard](Screenshots/dashboard.png)



!\[Application

cd CareerTrack



2\. Install frontend dependencies



cd client

npm install



3\. Install backend dependencies



Open another terminal:



cd server

npm install



4\. Configure environment variables



Create a ".env" file inside the "server" folder.



Add the following variables:



PORT=5000

MONGO\_URI=your\_mongodb\_connection\_string

JWT\_SECRET=your\_secret\_key



Use your own credentials. Never upload the ".env" file to GitHub.



5\. Run the backend



cd server

npm run dev



6\. Run the frontend



In another terminal:



cd client

npm run dev



Open the local URL displayed by Vite, usually:



"http://localhost:5173/"



Application Workflow



1\. Register a new account or log in.

2\. Access the CareerTrack dashboard.

3\. Add job or internship application details.

4\. Update application information and status.

5\. Search and filter applications.

6\. Monitor application progress through dashboard statistics.



Database



MongoDB stores user accounts and application records.



Each application is associated with its respective authenticated user.

Code0 AI Development Assistance



Code0, an AI-powered development assistant, was used during the development of CareerTrack to review code quality, identify potential issues, and provide improvement recommendations.



The following activities were performed:



1\. Full Project Review: Reviewed the MERN architecture, project structure, API organization, and overall implementation.

2\. Authentication and Security Review: Analyzed user registration, login, password hashing, JWT authentication, input validation, and security practices.

3\. Application Management Review: Examined CRUD operations, user authorization, MongoDB data handling, API validation, and error handling.

4\. Frontend Review: Evaluated React components, form validation, dashboard search and filters, API error handling, loading states, and usability.



Development approach: Code0 provided analysis and recommendations without directly modifying project files. Suggested improvements were reviewed independently, and implementation decisions and testing were handled separately.



Outcome: Identified potential security vulnerabilities, validation gaps, scalability improvements, and frontend usability enhancements.



!\[Login Page](Screenshots/login.png)



!\[Dashboard](Screenshots/dashboard.png)



!\[Applications](Screenshots/applications.png)

