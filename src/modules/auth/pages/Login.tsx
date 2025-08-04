// src/modules/auth/pages/Login.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();
  const { signIn } = useAuth();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setLoading(true);
    try {
      await signIn(email, senha);
      navigate("/dashboard");
    } catch {
      setErro("E-mail ou senha inválidos.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-container">
      <h1 className="login-title">Samsara CRM</h1>

      {erro && <div className="error-message">{erro}</div>}

      <form onSubmit={handleSubmit} className="login-form">
        <div className="form-group">
          <label htmlFor="email" className="form-label"></label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            placeholder="E-mail"
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="senha" className="form-label"></label>
          <input
            id="senha"
            type="password"
            value={senha}
            onChange={e => setSenha(e.target.value)}
            required
            placeholder="password"
            className="form-input"
          />
        </div>

        <button type="submit" disabled={loading} className="login-button">
          {loading ? "Entrando..." : "Entrar"}
        </button>
      </form>
      

      <div className="forgot-link">
        <a href="#">Esqueci minha senha</a>
      </div>

      <div className="login-footer">
        © {new Date().getFullYear()} Samsara. Todos os direitos reservados.
      </div>
    </div>
  );
}
