import type { IUser } from "../../../types/IUser";
import { getUsers, saveUsers } from "../../../utils/localStorage";
import { navigate } from "../../../utils/navigate";

const form = document.getElementById("formRegistro") as HTMLFormElement;
const inputEmail = document.getElementById("email") as HTMLInputElement;
const inputPassword = document.getElementById("password") as HTMLInputElement;
const mensaje = document.getElementById("mensaje") as HTMLParagraphElement;

form.addEventListener("submit", (e: SubmitEvent) => {
  e.preventDefault();

  const email: string = inputEmail.value.trim();
  const password: string = inputPassword.value.trim();

  // Validar que los campos no estén vacíos
  if (!email || !password) {
    mensaje.textContent = "Por favor completá todos los campos.";
    return;
  }

  // Obtener usuarios existentes del localStorage
  const users: IUser[] = getUsers();

  // Verificar que no exista ya ese email (evitar duplicados)
  const yaExiste = users.find((u: IUser) => u.email === email);
  if (yaExiste) {
    mensaje.textContent = "Ya existe una cuenta con ese email.";
    return;
  }

  // Crear el nuevo usuario (rol siempre "client" al registrarse)
  const nuevoUsuario: IUser = {
    email,
    password,
    role: "client",
    loggedIn: false,
  };

  // Guardar en el array de users
  users.push(nuevoUsuario);
  saveUsers(users);

  alert("¡Registro exitoso! Ahora podés iniciar sesión.");
  navigate("../login/login.html");
});
