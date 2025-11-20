import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { loginRequest } from "../api/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginRequest(form.username, form.password);
      login(res.data.access_token);
      navigate("/notes");
    } catch {
      alert("Credenciales inválidas");
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-10">
      <h2 className="text-xl font-bold mb-4">Iniciar sesión</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          className="border p-2"
          placeholder="Usuario"
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
        <input
          className="border p-2"
          type="password"
          placeholder="Contraseña"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button className="bg-blue-600 text-white py-2">Entrar</button>
      </form>
    </div>
  );
}
