import { checkAuhtUser, logout } from "../../../utils/auth";

// Proteger la ruta al cargar la página
checkAuhtUser(
  "/src/pages/auth/login/login.html",
  "/src/pages/admin/home/home.html",
  "client"
);

const buttonLogout = document.getElementById("logoutButton") as HTMLButtonElement;
buttonLogout?.addEventListener("click", () => {
  logout();
});
