import type { CartItem } from "../../../types/product";
import { getCart, saveCart, clearCart } from "../../../utils/localStorage";

// DOM
const cartContainer = document.getElementById(
  "cartContainer",
) as HTMLDivElement;
const cartFooter = document.getElementById("cartFooter") as HTMLDivElement;
const totalValor = document.getElementById("totalValor") as HTMLSpanElement;
const btnVolver = document.getElementById("btnVolver") as HTMLButtonElement;
const btnVaciar = document.getElementById("btnVaciar") as HTMLButtonElement;

// Calcular total
const calcularTotal = (cart: CartItem[]): number => {
  return cart.reduce(
    (acc, item) => acc + item.product.precio * item.cantidad,
    0,
  );
};

// Render carrito
const renderCart = (): void => {
  const cart: CartItem[] = getCart();

  if (cart.length === 0) {
    cartContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. <a href="../home/home.html">Ver catálogo</a></p>`;
    cartFooter.style.display = "none";
    return;
  }

  cartFooter.style.display = "flex";

  const tabla = document.createElement("table");
  tabla.className = "cart-table";
  tabla.innerHTML = `
    <thead>
      <tr>
        <th>Producto</th>
        <th>Precio unit.</th>
        <th>Cantidad</th>
        <th>Subtotal</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      ${cart
        .map(
          (item: CartItem) => `
        <tr>
          <td>${item.product.nombre}</td>
          <td>$${item.product.precio.toLocaleString("es-AR")}</td>
          <td>
            <div class="qty-controls">
              <button class="qty-btn btn-restar" data-id="${item.product.id}">−</button>
              <span>${item.cantidad}</span>
              <button class="qty-btn btn-sumar" data-id="${item.product.id}">+</button>
            </div>
          </td>
          <td class="subtotal">$${(item.product.precio * item.cantidad).toLocaleString("es-AR")}</td>
          <td>
            <button class="btn-eliminar" data-id="${item.product.id}" title="Eliminar">✕</button>
          </td>
        </tr>
      `,
        )
        .join("")}
    </tbody>
  `;
  cartContainer.innerHTML = "";
  cartContainer.appendChild(tabla);

  // Total
  const total = calcularTotal(cart);
  totalValor.textContent = `$${total.toLocaleString("es-AR")}`;

  // Eventos sumar
  document.querySelectorAll(".btn-sumar").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number((btn as HTMLButtonElement).dataset.id);
      const cart2 = getCart();
      const item = cart2.find((i) => i.product.id === id);
      if (item) item.cantidad += 1;
      saveCart(cart2);
      renderCart();
    });
  });

  // Eventos restar
  document.querySelectorAll(".btn-restar").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number((btn as HTMLButtonElement).dataset.id);
      const cart2 = getCart();
      const idx = cart2.findIndex((i) => i.product.id === id);
      if (idx !== -1) {
        cart2[idx].cantidad -= 1;
        if (cart2[idx].cantidad <= 0) cart2.splice(idx, 1);
      }
      saveCart(cart2);
      renderCart();
    });
  });

  // Eventos eliminar
  document.querySelectorAll(".btn-eliminar").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number((btn as HTMLButtonElement).dataset.id);
      const cart2 = getCart().filter((i) => i.product.id !== id);
      saveCart(cart2);
      renderCart();
    });
  });
};

// Vaciar carrito
btnVaciar.addEventListener("click", () => {
  if (confirm("¿Vaciar el carrito?")) {
    clearCart();
    renderCart();
  }
});

// Volver al catálogo
btnVolver.addEventListener("click", () => {
  window.location.href = "../home/home.html";
});

//Init
renderCart();
