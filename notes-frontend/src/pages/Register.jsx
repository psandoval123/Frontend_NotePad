import { useState } from "react";
import { registerRequest } from "../api/auth";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await registerRequest(form.username, form.password);
    navigate("/login");
  };

  return (
    <div className="max-w-sm mx-auto mt-10">
      <h2 className="text-xl font-bold mb-4">Crear cuenta</h2>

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

        <button className="bg-green-600 text-white py-2">Registrarse</button>
      </form>
    </div>
  );
}
