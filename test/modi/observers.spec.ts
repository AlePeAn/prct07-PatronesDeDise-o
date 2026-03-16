import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { EmailNotifier, InventoryUpdater } from "../../src/modi/observers.js";
import { Order } from "../../src/modi/types.js";

let consoleSpy: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  consoleSpy = vi.spyOn(console, "log");
});

afterEach(() => {
  consoleSpy.mockRestore();
});

describe("Módulo Observers", () => {
  describe("EmailNotifier", () => {
    it("debería imprimir el mensaje correcto por consola al actualizarse", () => {
      const emailNotifier = new EmailNotifier();

      emailNotifier.update("Prueba");

      expect(consoleSpy).toHaveBeenCalledWith(
        `Te ha llegado un correo: Prueba`,
      );
    });
  });

  describe("InventoryUpdater", () => {
    it("debería imprimir el mensaje correcto por consola al actualizarse", () => {
      const inventoryUpdater = new InventoryUpdater();

      inventoryUpdater.update("Prueba");

      expect(consoleSpy).toHaveBeenCalledWith(
        `Cambio en el inventario realizado: Prueba`,
      );
    });
  });
});
