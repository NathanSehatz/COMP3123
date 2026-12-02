# COMP3123 Lab 10 - Secure Task Manager

## Overview

For this self directed lab, I created a small task management application using React, Redux Toolkit, Express and JSON Web Tokens (JWT). The goal of this application is to demonstrate how Redux manages application state and how JWT can be used for authentication.

## Features

- User login and logout
- JWT authentication and protected API endpoint
- Add, complete and delete tasks
- Automatically updated task statistics
- Live Redux state display
- Invalid login error handling

## Redux Concepts

Redux is a state management library that allows an application to manage shared data in a centralized location.

| Concept | Implementation |
|---|---|
| State | Stores user information, authentication status and tasks. |
| Store | Holds the application's centralized Redux state. |
| Reducer | Updates the state when an action is dispatched. |
| Action | Describes an operation such as adding or deleting a task. |
| Dispatch | Sends actions to the Redux store. |
| Subscribe | Listens for store updates and logs changes to the browser console. |

The application uses Redux Toolkit to create separate slices for authentication and task management. React components use useSelector to access state and useDispatch to dispatch actions.

## JWT Authentication

JWT is a standard for securely transmitting claims between parties using signed tokens.

A signed JWT consists of three parts:

- Header: Contains the token type and signing algorithm.
- Payload: Contains claims such as user information and expiration time.
- Signature: Allows the server to verify the token's integrity.

When a user logs in successfully, the Express backend generates a signed JWT that expires after one hour. The frontend stores the token in Redux and sends it through the Authorization header when accessing the protected profile endpoint.

The server verifies the token before granting access.

## Technologies Used

- React
- Redux Toolkit
- React Redux
- Node.js
- Express
- Axios
- JSON Web Token
- Vite

## Installation and Setup

### Backend

Open a terminal in the backend folder:

```bash
npm install
```

Create a .env file containing:

```env
PORT=5001
JWT_SECRET=your_generated_secret
```

Generate a secret using:

```bash
openssl rand -hex 32
```

Replace your_generated_secret with the generated value.

Start the backend:

```bash
node server.js
```

### Frontend

Open another terminal in the frontend folder:

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Demo Credentials

- Username: student
- Password: demo123

## Limitations

This application is intended for educational purposes. It uses a hardcoded demo account instead of a database. Tasks and authentication state are stored in memory and cleared when the user logs out or refreshes the page.

## Conclusion

This lab helped me understand how Redux manages shared application state and how JWT authentication works between a frontend and backend. Combining both concepts in one application provided a practical demonstration of state management and authenticated API requests.

## References

- Redux: https://redux.js.org/
- Redux Toolkit: https://redux-toolkit.js.org/
- React Redux: https://react-redux.js.org/
- JWT Introduction: https://www.jwt.io/introduction
- Express: https://expressjs.com/

## Screenshots

### Login Page
![Login Page](screenshots/01_Login_Page.png)

### Invalid Credentials
![Invalid Credentials](screenshots/02_Invalid_Credentials.png)

### Adding Tasks
![Adding Tasks](screenshots/03_Add_Tasks.png)

### Completing Tasks
![Completing Tasks](screenshots/04_Complete_Tasks.png)

### JWT Verification
![JWT Verification](screenshots/05_JWT_Verification.png)

### Live Redux State
![Live Redux State](screenshots/06_Live_Redux_State.png)
