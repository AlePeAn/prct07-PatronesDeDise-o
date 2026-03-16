import { describe, it, expect, beforeEach, vi } from "vitest";
import { OrderManager } from "../../src/modi/OrderManager.js";
import { Observer } from "../../src/modi/interfaces.js";
import { Order } from "../../src/modi/types.js";

class MockObserver implements Observer {
  update = vi.fn();
}

describe("Módulo OrderManager (", () => {
  let consoleSpy: ReturnType<typeof vi.spyOn>;
  let manager: OrderManager;
  let mockObserver1: MockObserver;
  let mockObserver2: MockObserver;

  beforeEach(() => {
    manager = new OrderManager([]);
    mockObserver1 = new MockObserver();
    mockObserver2 = new MockObserver();
  });

  describe("Gestión de Pedidos", () => {
    it("debería añadir un pedido correctamente y poder recuperarlo", () => {
      const order: Order = { id: "1", status: "pending", items: ["Ratón"] };

      manager.addOrder(order);

      expect(manager.getOrder("1")).toEqual(order);
    });

    it("debería devolver undefined si se busca un pedido que no existe", () => {
      expect(manager.getOrder("999")).toBeUndefined();
    });

    it("debería lanzar un error si se intenta añadir un pedido con un id ya existente", () => {
      const order: Order = { id: "1", status: "pending", items: ["Ratón"] };

      manager.addOrder(order);

      expect(() => manager.addOrder(order)).toThrowError(
        "El pedido con id 1 ya existe",
      );
    });

    it("debería dar un error si se intenta cambiar de estado a un pedido que no existe", () => {
      
      expect(() => manager.changeOrderStatus("999", "pending")).toThrowError(
        "El pedido con id 999 no existe",
      );
    });
  });

  describe("Gestión de Suscriptores y Notificaciones", () => {
    it("debería notificar a los suscriptores cuando el estado cambia a uno nuevo", () => {

      manager.subscribe(mockObserver1);
      manager.subscribe(mockObserver2);

      manager.addOrder({ id: "2", status: "pending", items: ["Monitor"] });

      manager.changeOrderStatus("2", "confirmed");

      expect(mockObserver1.update).toHaveBeenCalledTimes(1);
      expect(mockObserver2.update).toHaveBeenCalledTimes(1);

      expect(manager.getOrder("2")?.status).toBe("confirmed");
    });

    it("No debería notificar si el estado asignado es idéntico al actual", () => {
      manager.subscribe(mockObserver1);
      manager.addOrder({ id: "3", status: "pending", items: ["Cable"] });

      manager.changeOrderStatus("3", "pending");
      
      expect(mockObserver1.update).not.toHaveBeenCalled();
    });

    it("No debería notificar a un observador si se ha desuscrito", () => {
      manager.subscribe(mockObserver1);
      manager.subscribe(mockObserver2);

      manager.addOrder({ id: "4", status: "pending", items: ["Webcam"] });

      manager.desubscribe(mockObserver1);

      manager.changeOrderStatus("4", "shipped");
      expect(mockObserver1.update).not.toHaveBeenCalled();
      expect(mockObserver2.update).toHaveBeenCalledTimes(1);
    });
  });
});
