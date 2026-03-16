import { Observer } from "./interfaces.js";

/**
 * Observador encargado de enviar notificaciones por correo electrónico.
 * Reacciona a los mensajes emitidos por el sujeto observable al que está suscrito.
 * @implements {Observer}
 */
export class EmailNotifier implements Observer {
  update(message: string): void {
    console.log(`Te ha llegado un correo: ${message}`);
  }
}

/**
 * Observador encargado de gestionar o registrar las actualizaciones del inventario.
 * Reacciona a los cambios notificados por el sujeto observable.
 * @implements {Observer}
 */
export class InventoryUpdater implements Observer {
  update(message: string): void {
    console.log(`Cambio en el inventario realizado: ${message}`);
  }
}
