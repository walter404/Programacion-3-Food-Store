import { checkAuhtUser } from "./utils/auth";

// Obtener la ruta actual
const currentPath: string = window.location.pathname;

// Si está en zona admin, verificar que sea admin
if (currentPath.includes("/admin/")) {
    checkAuhtUser(
    "/src/pages/auth/login/login.html",
    "/src/pages/client/home/home.html",
    "admin",
    );
}

// Si está en zona client, verificar que sea client
if (currentPath.includes("/client/")) {
    checkAuhtUser(
    "/src/pages/auth/login/login.html",
    "/src/pages/admin/home/home.html",
    "client",
    );
}
