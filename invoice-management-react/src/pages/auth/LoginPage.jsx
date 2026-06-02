import { useState } from 'react';
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { baseUrl } from '../../api/API';
import { toast } from 'react-toastify'
import './LoginPage.css';

const LoginPage = () => {
    const [inputs, setInputs] = useState({});

    const loginAPI = baseUrl + 'login';

    const navigate = useNavigate();

    const handleChange = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setInputs(values => ({ ...values, [name]: value }))
    }

    const handleSubmit = (event) => {
        event.preventDefault();

        const email = (inputs.email || "").trim();
        const password = inputs.password || "";

        axios.post(loginAPI, {
            "email": email,
            "password": password
        }).then((response) => {
            const data = response.data;
            const token = data.token;
            if (!token) {
                toast.error(data.message || 'Login failed');
                return;
            }
            localStorage.clear();
            localStorage.setItem('user-token', token);
            localStorage.setItem('role', data.user.role);
            setTimeout(() => {
                navigate('/');
            }, 500);
        }).catch((error) => {
            const apiMessage = error.response?.data?.message;
            const validationErrors = error.response?.data?.errors;

            if (apiMessage) {
                toast.error(apiMessage);
                return;
            }

            if (validationErrors) {
                const firstError = Object.values(validationErrors).flat()[0];
                toast.error(firstError || 'Login failed');
                return;
            }

            if (!error.response) {
                toast.error('Cannot reach backend API. Start the backend server and restart the frontend.');
                return;
            }

            toast.error('Login failed. Please try again.');
        });
    }

    return (
        <div className="login-page">
            <section className="login-page__panel">
                <form
                    className="login-page__card login-page__form"
                    id="loginForm"
                    onSubmit={handleSubmit}
                    method="POST"
                >
                    <p className="login-page__eyebrow">Secure Access</p>
                    <h1 className="login-page__title">Invoice Management</h1>
                    <p className="login-page__subtitle">
                        Sign in to review invoices, monitor payments, and keep vendor activity moving without delays.
                    </p>
                    <div className="form-floating mb-3">
                        <input
                            type="text"
                            className="form-control"
                            id="email"
                            name='email'
                            placeholder="Email"
                            value={inputs.email || ""}
                            onChange={handleChange}
                            required
                        />
                        <label htmlFor="email">Email</label>
                    </div>
                    <div className="form-floating mb-4">
                        <input
                            type="password"
                            className="form-control"
                            id="password"
                            name="password"
                            placeholder="Password"
                            value={inputs.password || ""}
                            onChange={handleChange}
                            required
                        />
                        <label htmlFor="password">Password</label>
                    </div>
                    <button className="w-100 btn btn-lg login-page__button" type="submit">
                        Log In
                    </button>
                </form>
            </section>
            <section className="login-page__hero">
                <div className="login-page__hero-content">
                    <h2 className="login-page__hero-title">Track every invoice with clarity.</h2>
                    <p className="login-page__hero-text">
                        A focused workspace for admin teams, supervisors, invoice clerks, and payment clerks to manage billing activity with confidence.
                    </p>
                </div>
            </section>
        </div>
    );
}

export default LoginPage;
