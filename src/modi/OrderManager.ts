import { Observable, Observer } from "./interfaces.js";
import { Order, OrderStatus } from "./types.ts";

/**
 * Clase que gestiona los pedidos y actúa como sujeto observable,
 * notificando a los observadores suscritos sobre cualquier cambio de estado.
 * * @implements {Observable}
 */
export class OrderManager implements Observable {
  #_orders: Order[] = [];
  #_observers: Observer[] = [];

  /**
   * Crea una nueva instancia de OrderManager.
   * * @param orders - Array inicial de pedidos.
   */
  constructor(orders: Order[]) {
    this.#_orders = orders;
  }

  /**
   * Añade un nuevo pedido al gestor.
   * * @param order - El objeto del pedido que se desea añadir.
   * @throws {string} Lanza un error si ya existe un pedido con el mismo identificador.
   */
  addOrder(order: Order): void {
    if (this.#_orders.some((o) => o.id == order.id)) {
      throw `El pedido con id ${order.id} ya existe`;
    }
    this.#_orders.push(order);
  }

  /**
   * Busca y recupera un pedido específico utilizando su identificador.
   * * @param id - El identificador único del pedido.
   * @returns El pedido correspondiente si se encuentra, o `undefined` si no existe.
   */
  getOrder(id: string): Order | undefined {
    return this.#_orders.find((order) => order.id === id);
  }

  /**
   * Suscribe un nuevo observador para que comience a recibir notificaciones.
   * * @param observer - El observador que se va a añadir a la lista de suscripciones.
   */
  subscribe(observer: Observer): void {
    if (!this.#_observers.includes(observer)) {
      this.#_observers.push(observer);
    }
  }

  /**
   * Cancela la suscripción de un observador, eliminándolo de la lista de notificaciones.
   * * @param observer - El observador que se desea eliminar.
   */
  desubscribe(observer: Observer): void {
    this.#_observers = this.#_observers.filter((obs) => obs !== observer);
  }

  /**
   * Notifica a todos los observadores suscritos enviándoles un mensaje.
   * * @param message - El mensaje de actualización que se transmitirá a los observadores.
   */
  notify(message: string): void {
    for (const observer of this.#_observers) {
      observer.update(message);
    }
  }

  /**
   * Cambia el estado de un pedido existente y notifica a los observadores sobre el cambio.
   * Si el nuevo estado es igual al actual, la operación se omite .
   * * @param id - El identificador único del pedido a modificar.
   * @param newStatus - El nuevo estado que se le asignará al pedido.
   * @throws {string} Lanza un error si no se encuentra ningún pedido con el identificador proporcionado.
   */
  changeOrderStatus(id: string, newStatus: OrderStatus): void {
    const order = this.getOrder(id);

    if (!order) {
      throw `El pedido con id ${id} no existe.`;
    } else if (order.status === newStatus) {
      return;
    }

    order.status = newStatus;
    this.notify(`El pedido con id: ${id} ha cambiado su estado a ${newStatus}`);
  }
}
