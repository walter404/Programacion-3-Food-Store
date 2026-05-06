import type { Product, CartItem } from "../../../types/product";
import type { ICategory } from "../../../types/categoria";
import { PRODUCTS, getCategories } from "../../../data/data";
import { getCart, saveCart } from "../../../utils/localStorage";

// Estado 
let categoriaActiva: number | null = null;
let busqueda: string = "";

// DOM
const productsList = document.getElementById("productsList") as HTMLDivElement;
const categoriasList = document.getElementById("categoriasList") as HTMLDivElement;
const searchInput = document.getElementById("searchInput") as HTMLInputElement;
const cartCount = document.getElementById("cartCount") as HTMLSpanElement;
const btnIrCarrito = document.getElementById("btnIrCarrito") as HTMLButtonElement;
const toast = document.getElementById("toast") as HTMLDivElement;

//Carrito
const agregarAlCarrito = (product: Product): void => {
  const cart: CartItem[] = getCart();
  const existente = cart.find((item) => item.product.id === product.id);

  if (existente) {
    existente.cantidad += 1;
  } else {
    cart.push({ product, cantidad: 1 });
  }

  saveCart(cart);
  actualizarContadorCarrito();
  mostrarToast();
};

const actualizarContadorCarrito = (): void => {
  const cart: CartItem[] = getCart();
  const total = cart.reduce((acc, item) => acc + item.cantidad, 0);
  cartCount.textContent = String(total);
};

const mostrarToast = (): void => {
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2000);
};

//Render productos
const renderProductos = (): void => {
  let productos: Product[] = PRODUCTS;

  // Filtrar por categoría
  if (categoriaActiva !== null) {
    productos = productos.filter((p) =>
      p.categorias.some((c) => c.id === categoriaActiva)
    );
  }

  // Filtrar por búsqueda
  if (busqueda.trim() !== "") {
    productos = productos.filter((p) =>
      p.nombre.toLowerCase().includes(busqueda.toLowerCase())
    );
  }

  if (productos.length === 0) {
    productsList.innerHTML = `<p class="no-results">No se encontraron productos.</p>`;
    return;
  }

  productsList.innerHTML = productos
    .map((p: Product) => {
      const categoria = p.categorias[0]?.nombre ?? "";
      return `
        <div class="product-card">
          <span class="tag">${categoria}</span>
          <img src="${p.imagen}" alt="${p.nombre}" />
          <h3>${p.nombre}</h3>
          <p>${p.descripcion}</p>
          <span class="precio">$${p.precio.toLocaleString("es-AR")}</span>
          ${!p.disponible ? `<span class="no-stock">Sin stock</span>` : ""}
          <button
            class="btn-agregar"
            data-id="${p.id}"
            ${!p.disponible ? "disabled" : ""}
          >
            Agregar al carrito
          </button>
        </div>
      `;
    })
    .join("");

  // Eventos de los botones
  document.querySelectorAll(".btn-agregar").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number((btn as HTMLButtonElement).dataset.id);
      const producto = PRODUCTS.find((p) => p.id === id);
      if (producto) agregarAlCarrito(producto);
    });
  });
};

//Render categorías
const renderCategorias = (): void => {
  const categorias: ICategory[] = getCategories();

  const btnTodas = document.createElement("button");
  btnTodas.className = "category-btn active";
  btnTodas.textContent = "Todas";
  btnTodas.addEventListener("click", () => {
    categoriaActiva = null;
    actualizarBotonesCategorias(null);
    renderProductos();
  });
  categoriasList.appendChild(btnTodas);

  categorias.forEach((cat: ICategory) => {
    const btn = document.createElement("button");
    btn.className = "category-btn";
    btn.textContent = cat.nombre;
    btn.dataset.id = String(cat.id);
    btn.addEventListener("click", () => {
      categoriaActiva = cat.id;
      actualizarBotonesCategorias(cat.id);
      renderProductos();
    });
    categoriasList.appendChild(btn);
  });
};

const actualizarBotonesCategorias = (idActivo: number | null): void => {
  document.querySelectorAll(".category-btn").forEach((btn) => {
    const b = btn as HTMLButtonElement;
    const btnId = b.dataset.id ? Number(b.dataset.id) : null;
    b.classList.toggle("active", btnId === idActivo);
  });
};

//Búsqueda
searchInput.addEventListener("input", () => {
  busqueda = searchInput.value;
  renderProductos();
});

//Ir al carrito
btnIrCarrito.addEventListener("click", () => {
  window.location.href = "../cart/cart.html";
});

//Init
renderCategorias();
renderProductos();
actualizarContadorCarrito();
