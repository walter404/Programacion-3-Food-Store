# 🍕 Food Store

Aplicación web frontend desarrollada como trabajo práctico/parcial para la materia **Programación III** de la Tecnicatura Universitaria en Programación (UTN).

## 📋 Descripción

Food Store es una tienda de comidas online que implementa un sistema completo de autenticación con roles, catálogo de productos, búsqueda y filtrado, y carrito de compras con persistencia en `localStorage`.

### Funcionalidades principales

- **Registro de usuarios** con email y contraseña
- **Login** con validación real contra `localStorage`
- **Roles**: `admin` y `client` con rutas protegidas
- **Catálogo de productos** con renderizado dinámico
- **Búsqueda** de productos por nombre en tiempo real
- **Filtrado** por categoría desde el menú lateral
- **Carrito de compras** con persistencia: agregar, modificar cantidad, eliminar y calcular total

---

## 🛠 Tecnologías utilizadas

- HTML5
- CSS3
- TypeScript
- Vite (bundler y servidor de desarrollo)
- localStorage (persistencia de datos)

---

## 🚀 Instrucciones para ejecutar

### 1. Clonar el repositorio

```bash
git clone https://github.com/walter404/Programacion-3-Food-Store.git
cd Programacion-3-Food-Store
```

### 2. Instalar dependencias

Se recomienda usar **pnpm**:

```bash
pnpm install
```

> Si no tenés pnpm instalado: `npm install -g pnpm`  
> También podés usar npm: `npm install`

### 3. Levantar el servidor de desarrollo

```bash
pnpm dev
```

El servidor estará disponible en: **http://localhost:5173**

---

## 🧭 Navegación

| Ruta | Descripción |
|------|-------------|
| `/src/pages/auth/registro/registro.html` | Registro de nuevo usuario |
| `/src/pages/auth/login/login.html` | Inicio de sesión |
| `/src/pages/store/home/home.html` | Catálogo de productos (requiere login) |
| `/src/pages/store/cart/cart.html` | Carrito de compras |
| `/src/pages/admin/home/home.html` | Panel de administración (solo admin) |

---

## 👤 Crear un usuario administrador

Al registrarse, todos los usuarios reciben el rol `client` automáticamente.  
Para crear un usuario `admin`, abrí la consola del navegador (F12) y ejecutá:

```javascript
const users = JSON.parse(localStorage.getItem("users") || "[]");
users.push({ email: "admin@test.com", password: "admin123", role: "admin", loggedIn: false });
localStorage.setItem("users", JSON.stringify(users));
```

Luego iniciá sesión con `admin@test.com` / `admin123`.

---

## 📦 Build para producción

```bash
pnpm build
```

Los archivos compilados se generan en la carpeta `dist/`.
