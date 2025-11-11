import React from "react";
import LoginForm from "./Component/LoginForm";

export default function App() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "sans-serif", background: "linear-gradient(135deg, #355C7D 0%, #6C5B7B 100%)" }}>
      <LoginForm />
    </div>
  );
}
