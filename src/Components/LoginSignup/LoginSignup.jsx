import React, { useState } from "react";
import "./LoginSignup.css";
import user_icon from "../Assets/person.png";
import email_icon from "../Assets/email.png";
import password_icon from "../Assets/password.png";

export const LoginSignup = () => {
    const [action, setAction] = useState("Sign Up");

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = () => {
        if (action === "Sign Up") {
            console.log("Signing Up:", formData);
        } else {
            console.log("Logging In:", formData);
        }
    };

    return (
        <div className="container">
            <div className="header">
                <div className="text">{action}</div>
                <div className="underline"></div>

                <div className="inputs">
                    {action === "Sign Up" && (
                        <div className="input">
                            <img src={user_icon} alt="" />
                            <input
                                type="text"
                                name="name"
                                placeholder="Enter your Name"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>
                    )}

                    <div className="input">
                        <img src={email_icon} alt="" />
                        <input
                            type="email"
                            name="email"
                            placeholder="E-mail Id"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="input">
                        <img src={password_icon} alt="" />
                        <input
                            type="password"
                            name="password"
                            placeholder="Enter Password"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {action === "Login" && (
                    <div className="forgot-password">
                        Forgot Password? <span>Click Here!</span>
                    </div>
                )}

                <div className="submit-container">
                    <div
                        className={
                            action === "Login" ? "submit gray" : "submit"
                        }
                        onClick={() => setAction("Sign Up")}
                    >
                        Sign Up
                    </div>

                    <div
                        className={
                            action === "Sign Up" ? "submit gray" : "submit"
                        }
                        onClick={() => setAction("Login")}
                    >
                        Login
                    </div>
                </div>

                <div className="submit-button" onClick={handleSubmit}>
                    {action}
                </div>
            </div>
        </div>
    );
};

export default LoginSignup;
