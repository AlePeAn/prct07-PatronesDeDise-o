import { Order } from "./types.ts";

/**
 * Interfaz Observer con la función "Update" que deben implementar
 * las subclases.
 */
export interface Observer {
  /**
   * Función actualización que deben implementar las subclases de forma personalizada.
   * @param message - Mensaje de actualización que se transmitirá a los observadores
   */
  update(message: string): void;
}

/**
 * Interfaz Sujeto Observable que contiene las funciones que deben implementar las subclases
 */
export interface Observable {
  /**
   * Función de suscripción al gestor
   * @param subscriber Observer que se va a suscribir al gestor de pedidos
   */
  subscribe(subscriber: Observer): void;

  /**
   * Funcíon de desuscripción al gestor
   * @param subscriber Observer que se va a desuscribir al gestor
   */

  desubscribe(subscriber: Observer): void;

  /**
   * Función de notificación al Sujeto Observable
   * @param message Mensaje que se va a trasmitir a través del canal específico del sujeto
   */

  notify(message: string): void;
}
