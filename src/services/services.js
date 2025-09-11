const API_URL = "http://localhost:3001";

// --- USUARIOS ---
export async function registrarUsuario(usuario) {
  const res = await fetch(`${API_URL}/usuarios`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(usuario),
  });
  return res.json();
}

export async function loginUsuario(nombre, password) {
  const res = await fetch(`${API_URL}/usuarios?nombre=${nombre}&password=${password}`);
  const data = await res.json();
  if (data.length === 0) throw new Error("Usuario o contraseña incorrectos");
  return data[0];
}

// --- TAREAS ---
export async function getTasks(userId) {
  const res = await fetch(`${API_URL}/tasks?userId=${userId}`);
  return res.json();
}

export async function addTask(task, userId) {
  const res = await fetch(`${API_URL}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...task, userId }),
  });
  return res.json();
}

export async function deleteTask(id) {
  await fetch(`${API_URL}/tasks/${id}`, { method: "DELETE" });
}

export async function toggleTask(id, completada) {
  const res = await fetch(`${API_URL}/tasks/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completada: !completada }),
  });
  return res.json();
}

export async function editTask(id, newText) {
  const res = await fetch(`${API_URL}/tasks/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ texto: newText }),
  });
  return res.json();
}

