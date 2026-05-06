import type { IUser } from "../../../types/IUser";
import { getUsers, saveUser } from "../../../utils/localStorage";
import { navigate } from "../../../utils/navigate";

const form = document.getElementById("form") as HTMLFormElement;
const inputEmail = document.getElementById("email") as HTMLInputElement;
const inputPassword = document.getElementById("password") as HTMLInputElement;
const mensaje = document.getElementById("mensaje") as HTMLParagraphElement;

form.addEventListener("submit", (e: SubmitEvent) => {
  e.preventDefault();

  const email: string = inputEmail.value.trim();
  const password: string = inputPassword.value.trim();

  // Buscar el usuario en el array guardado en localStorage
  const users: IUser[] = getUsers();
  const usuarioEncontrado: IUser | undefined = users.find(
    (u: IUser) => u.email === email && u.password === password
  );

  if (!usuarioEncontrado) {
    mensaje.textContent = "Email o contraseña incorrectos.";
    return;
  }

  // Guardar sesión activa con loggedIn: true
  const usuarioLogueado: IUser = { ...usuarioEncontrado, loggedIn: true };
  saveUser(usuarioLogueado);

  // Redirigir según el rol
  if (usuarioLogueado.role === "admin") {
    navigate("/src/pages/admin/home/home.html");
  } else {
    navigate("/src/pages/store/home/home.html");
  }
});
