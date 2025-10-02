import React from "react";
import LoginForm from "../services/LoginForm.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";
import { useLocation, useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/home";

  const onSuccess = ({ token }) => {
    login({ token });
    navigate(from, { replace: true });
  };

  return (
    <div style={{ maxWidth: 420 }}>
      <h2>로그인</h2>
      <LoginForm onSuccess={onSuccess} />
    </div>
  );
}
