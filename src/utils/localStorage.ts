import type { IUser } from "../types/IUser";
import type { CartItem } from "../types/product";

//Sesión
export const saveUser = (user: IUser): void => {
  localStorage.setItem("userData", JSON.stringify(user));
};
export const getUSer = (): string | null => {
  return localStorage.getItem("userData");
};
export const removeUser = (): void => {
  localStorage.removeItem("userData");
};

//Array de usuarios registrados
export const getUsers = (): IUser[] => {
  const data = localStorage.getItem("users");
  if (!data) return [];
  return JSON.parse(data) as IUser[];
};
export const saveUsers = (users: IUser[]): void => {
  localStorage.setItem("users", JSON.stringify(users));
};

//Carrito
export const getCart = (): CartItem[] => {
  const data = localStorage.getItem("cart");
  if (!data) return [];
  return JSON.parse(data) as CartItem[];
};
export const saveCart = (cart: CartItem[]): void => {
  localStorage.setItem("cart", JSON.stringify(cart));
};
export const clearCart = (): void => {
  localStorage.removeItem("cart");
};
