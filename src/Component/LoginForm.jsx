import React, { useState } from "react";

const DEMO_EMAIL = "rafiahmedraz220@gmail.com";
const DEMO_PASS = "12345678";

const validateEmail = (email) =>
    !email
        ? "Email is required."
        : !/\S+@\S+\.\S+/.test(email)
            ? "Email format is invalid."
            : "";

const validatePassword = (pass) =>
    !pass
        ? "Password is required."
        : pass.length < 6
            ? "Password must be at least 6 characters."
            : "";

export default function LoginForm() {
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");
    const [error, setError] = useState({});
    const [showPassword, setShowPassword] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();
        const errors = {};
        errors.email = validateEmail(email);
        errors.pass = validatePassword(pass);

        if (!errors.email && !errors.pass) {

            if (email === DEMO_EMAIL && pass === DEMO_PASS) {

                window.location.href = "https://www.youtube.com/@Fraixer01";
                return;
            }
            errors.form = "Incorrect email or password.";
        }

        setError(errors);
    }

    return (
        <form onSubmit={handleSubmit} style={{ background: "#fff", borderRadius: 10, padding: 32, boxShadow: "0 4px 18px #0002", width: "100%", maxWidth: 370 }}>
            <h2 style={{ marginBottom: 18 }}>Login</h2>
            <div style={{ marginBottom: 16 }}>
                <label htmlFor="login-email" style={{ fontWeight: 500 }}>Email</label>
                <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError({}); }}
                    autoComplete="username"
                    style={{
                        width: "100%",
                        padding: "10px 14px",
                        marginTop: 4,
                        borderRadius: 5,
                        border: error.email ? "1.5px solid #ff3838" : "1px solid #aaa"
                    }}
                />
                {error.email && <div style={{ color: "#ff3838", fontSize: 14, marginTop: 5 }}>{error.email}</div>}
            </div>
            <div style={{ marginBottom: 16 }}>
                <label htmlFor="login-pass" style={{ fontWeight: 500 }}>Password</label>
                <div style={{ position: "relative" }}>
                    <input
                        id="login-pass"
                        type={showPassword ? "text" : "password"}
                        value={pass}
                        onChange={(e) => { setPass(e.target.value); setError({}); }}
                        autoComplete="current-password"
                        style={{
                            width: "100%",
                            padding: "10px 14px",
                            marginTop: 4,
                            borderRadius: 5,
                            border: error.pass ? "1.5px solid #ff3838" : "1px solid #aaa"
                        }}
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword((show) => !show)}
                        style={{
                            position: "absolute",
                            right: 10,
                            top: 10,
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            fontWeight: 600,
                            color: "#355C7D"
                        }}>
                        {showPassword ? "Hide" : "Show"}
                    </button>
                </div>
                {error.pass && <div style={{ color: "#ff3838", fontSize: 14, marginTop: 5 }}>{error.pass}</div>}
            </div>
            {error.form && (
                <div style={{ color: "#ff3838", fontSize: 15, marginBottom: 12 }}>{error.form}</div>
            )}
            <button
                type="submit"
                style={{
                    background: "#355C7D",
                    color: "#fff",
                    padding: "12px 0",
                    borderRadius: 6,
                    border: "none",
                    width: "100%",
                    fontWeight: 600,
                    marginTop: 10,
                    fontSize: 17,
                    letterSpacing: 1
                }}>
                Login
            </button>
        </form>
    );
}
