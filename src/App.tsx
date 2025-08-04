import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./modules/auth/pages/Login";



export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rota de login */}
        <Route path="/auth/login" element={<Login />} />
        {/* Qualquer outra URL manda para /auth/login */}
        <Route path="*" element={<Navigate to="/auth/login" />} />
      </Routes>
    </BrowserRouter>
  );
}
