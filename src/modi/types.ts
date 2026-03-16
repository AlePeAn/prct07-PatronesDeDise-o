/**
 * Tipo que representa el estado en el que se encuentra el pedido
 */
export type OrderStatus = "pending" | "confirmed" | "shipped" | "delivered";

/**
 * Tipo que repesenta los componentes que tiene un pedido
 */
export type Order = {
  id: string;
  status: OrderStatus;
  items: string[];
};
