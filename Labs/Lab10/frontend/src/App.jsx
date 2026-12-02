import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { login, logout } from "./redux/authSlice";
import {
    addTask,
    toggleTask,
    deleteTask,
    clearTasks
} from "./redux/taskSlice";
import "./App.css";

const API_URL = "http://localhost:5001/api";

function App() {
    const dispatch = useDispatch();

    const { user, token, isAuthenticated } = useSelector(
        (state) => state.auth
    );

    const tasks = useSelector((state) => state.tasks.tasks);

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [taskTitle, setTaskTitle] = useState("");
    const [error, setError] = useState("");
    const [profileMessage, setProfileMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const completedTasks = tasks.filter(
        (task) => task.completed
    ).length;

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await axios.post(
                `${API_URL}/login`,
                { username, password }
            );

            dispatch(login(response.data));
            setPassword("");
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to connect to server"
            );
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        dispatch(logout());
        dispatch(clearTasks());
        setProfileMessage("");
        setError("");
        setTaskTitle("");
        setUsername("");
        setPassword("");
    };

    const handleAddTask = (e) => {
        e.preventDefault();

        if (!taskTitle.trim()) return;

        dispatch(addTask(taskTitle.trim()));
        setTaskTitle("");
    };

    const verifyToken = async () => {
        try {
            const response = await axios.get(
                `${API_URL}/profile`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setProfileMessage(response.data.message);
        } catch (err) {
            setProfileMessage(
                err.response?.data?.message || "Verification failed"
            );
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="login-page">
                <div className="login-card">
                    <div className="eyebrow">COMP3123 · LAB 10</div>
                    <h1>Secure Task Manager</h1>
                    <p>Sign in to manage your tasks.</p>

                    <form onSubmit={handleLogin}>
                        <label>Username</label>
                        <input
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter username"
                            required
                        />

                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password"
                            required
                        />

                        {error && <div className="error">{error}</div>}

                        <button type="submit" disabled={loading}>
                            {loading ? "Signing in..." : "Sign In"}
                        </button>
                    </form>

                    <div className="demo-credentials">
                        <strong>Demo credentials</strong>
                        <p>Username: student</p>
                        <p>Password: demo123</p>
                    </div>

                    <div className="tech-label">
                        React · Redux Toolkit · JWT · Express
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <div>
                    <div className="eyebrow">COMP3123 · LAB 10</div>
                    <h1>Secure Task Manager</h1>
                    <p>Welcome, {user.username}</p>
                </div>

                <button className="logout-button" onClick={handleLogout}>
                    Logout
                </button>
            </header>

            <section className="stats">
                <div className="stat-card">
                    <span>Total Tasks</span>
                    <strong>{tasks.length}</strong>
                </div>

                <div className="stat-card">
                    <span>Completed</span>
                    <strong>{completedTasks}</strong>
                </div>

                <div className="stat-card">
                    <span>Pending</span>
                    <strong>{tasks.length - completedTasks}</strong>
                </div>
            </section>

            <section className="panel">
                <h2>My Tasks</h2>

                <form className="task-form" onSubmit={handleAddTask}>
                    <input
                        value={taskTitle}
                        onChange={(e) => setTaskTitle(e.target.value)}
                        placeholder="Enter a new task"
                    />
                    <button type="submit">Add Task</button>
                </form>

                {tasks.length === 0 && (
                    <p className="empty-state">No tasks yet. Add your first task!</p>
                )}

                {tasks.map((task) => (
                    <div className="task-row" key={task.id}>
                        <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => dispatch(toggleTask(task.id))}
                        />

                        <span className={task.completed ? "completed" : ""}>
                            {task.title}
                        </span>

                        <button
                            className="delete-button"
                            onClick={() => dispatch(deleteTask(task.id))}
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </section>

            <section className="panel">
                <h2>JWT Authentication</h2>
                <p className="authenticated">● Authenticated</p>
                <p>Your JWT is stored in the Redux authentication state.</p>

                <button onClick={verifyToken}>
                    Verify JWT
                </button>

                {profileMessage && (
                    <div className="verification-result">
                        {profileMessage}
                    </div>
                )}
            </section>

            <section className="panel">
                <h2>Live Redux State</h2>
                <pre>
                    {JSON.stringify(
                        {
                            auth: {
                                user,
                                isAuthenticated,
                                token: token ? "[Hidden]" : null
                            },
                            tasks
                        },
                        null,
                        2
                    )}
                </pre>
            </section>

            <footer>
                Built with React, Redux Toolkit, Express and JWT
            </footer>
        </div>
    );
}

export default App;
