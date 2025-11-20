import api from "./axios";

// Login: enviar como form-data (x-www-form-urlencoded)
export const loginRequest = (username, password) => {
  const params = new URLSearchParams();
  params.append("username", username);
  params.append("password", password);

  return api.post("/auth/login", params, {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });
};

// Register: enviar JSON normal
export const registerRequest = (username, password) =>
  api.post("/auth/register", { username, password });
