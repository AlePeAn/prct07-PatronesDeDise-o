/**
 * ============================================================================
 * TIPO DE PATRÓN: Creacional (Creational Pattern)
 * PATRÓN: Factory Method (Método Fábrica)
 * * EXPLICACIÓN:
 * Como patrón creacional, el Factory Method se centra en cómo se instancian
 * los objetos, pero en este caso, resuelve el problema de crear objetos sin
 * especificar la clase exacta del objeto que se va a crear.
 * * Define una interfaz (o clase abstracta) base con un "método fábrica". 
 * La clase base delega la responsabilidad de instanciar los objetos a sus 
 * subclases. Es decir, las subclases sobrescriben el método fábrica para 
 * alterar el tipo de producto o variante que se va a devolver.
 * * CASO DE USO TÍPICO:
 * Cuando una clase (el Creador) no puede anticipar el tipo exacto de objetos
 * (los Productos) que debe crear, o cuando quieres que los usuarios de tu
 * librería o framework puedan extender sus componentes internos fácilmente.
 * Un ejemplo clásico es la logística: una empresa de transportes sabe que
 * debe "entregar", pero el medio exacto (camión, barco, avión) lo decide
 * el tipo de creador específico.
 * ============================================================================
 */

// 1. Interfaz común para todos los "Productos" que vamos a crear
interface Transporte {
  entregar(): void;
}

// 2. Productos concretos que implementan la interfaz común
export class Camion implements Transporte {
  entregar(): void { 
    console.log("Entrega terrestre: Llevando la mercancía en un camión por carretera."); 
  }
}

export class Barco implements Transporte {
  entregar(): void { 
    console.log("Entrega marítima: Llevando la mercancía en un barco de carga por mar."); 
  }
}

// 3. Clase Creadora abstracta (La lógica principal que usa el Factory Method)
export abstract class Logistica {
  /**
   * Este es el "Factory Method". Lo dejamos abstracto para obligar
   * a las subclases a implementarlo y decidir qué transporte crear.
   */
 public abstract crearTransporte(): Transporte;

  /**
   * El creador no solo fabrica, suele tener lógica de negocio
   * que depende de los productos que el factory method devuelve.
   */
  public planificarEntrega(): void {
    console.log("Logística: Planificando la entrega...");
    // Llamamos al factory method para obtener un transporte concreto (sin saber si es barco o camión)
    const transporte = this.crearTransporte();
    // Usamos el transporte
    transporte.entregar();
  }
}

// 4. Creadores concretos (Subclases que sobrescriben el Factory Method)
export class LogisticaTerrestre extends Logistica {
  public crearTransporte(): Transporte { 
    return new Camion(); 
  }
}

export class LogisticaMaritima extends Logistica {
  public crearTransporte(): Transporte { 
    return new Barco(); 
  }
}

// --- PRUEBA DEL CÓDIGO CLIENTE ---
console.log("Cliente solicitando logística terrestre:");
const logisticaTierra: Logistica = new LogisticaTerrestre();
logisticaTierra.planificarEntrega(); 

console.log("\nCliente solicitando logística marítima:");
const logisticaMar: Logistica = new LogisticaMaritima();
logisticaMar.planificarEntrega();