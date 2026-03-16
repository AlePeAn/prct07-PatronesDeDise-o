/**
 * ============================================================================
 * TIPO DE PATRÓN: Comportamiento (Behavioral Pattern)
 * PATRÓN: Template Method (Método Plantilla)
 * * EXPLICACIÓN:
 * El patrón Template Method define el esqueleto de un algoritmo en una clase 
 * base (superclase) y delega la implementación de ciertos pasos específicos 
 * a sus subclases. 
 * * El método "plantilla" en sí dicta el orden de ejecución (el algoritmo), 
 * garantizando que la estructura general no se rompa ni se modifique, mientras 
 * que las subclases solo tienen permiso para reescribir los detalles que cambian.
 * * CASO DE USO TÍPICO:
 * Cuando tienes varias clases que ejecutan una serie de pasos casi idénticos, 
 * pero difieren en uno o dos pasos concretos. Por ejemplo: extraer datos 
 * de diferentes tipos de archivos (abrir archivo, extraer datos [esto cambia 
 * según si es PDF o CSV], procesar, cerrar archivo) o, como veremos ahora, 
 * preparar diferentes bebidas calientes.
 * ============================================================================
 */

// 1. La Superclase Abstracta que contiene la "plantilla"
export abstract class BebidaCaliente {
  
  /**
   * ESTE ES EL TEMPLATE METHOD (El algoritmo base).
   * Dicta exactamente en qué orden se deben ejecutar los pasos.
   * En lenguajes como Java se usaría la palabra reservada 'final' para 
   * evitar que las subclases lo sobrescriban, pero en TypeScript 
   * dependemos de la convención de no tocarlo.
   */
  public prepararReceta(): void {
    this.hervirAgua();
    this.preparar();
    this.servirEnTaza();
    this.agregarCondimentos();
  }

  // --- PASOS COMUNES ---
  // Estos pasos son exactamente iguales para todas las bebidas, 
  // así que los implementamos aquí mismo y los hacemos privados.
  private hervirAgua(): void {
    console.log("-> Hirviendo el agua en el fuego...");
  }

  private servirEnTaza(): void {
    console.log("-> Sirviendo la bebida caliente en la taza...");
  }

  // --- PASOS VARIABLES (Hooks/Ganchos) ---
  // Estos pasos cambian dependiendo de la bebida. Al ser abstractos,
  // OBLIGAMOS a las subclases a que definan cómo se hacen.
  protected abstract preparar(): void;
  protected abstract agregarCondimentos(): void;
}

// 2. Subclase Concreta A
export class Te extends BebidaCaliente {
  protected preparar(): void {
    console.log("-> Infusionando las hojas de té en el agua...");
  }

  protected agregarCondimentos(): void {
    console.log("-> Agregando un poco de limón...");
  }
}

// 3. Subclase Concreta B
export class Cafe extends BebidaCaliente {
  protected preparar(): void {
    console.log("-> Filtrando el café molido...");
  }

  protected agregarCondimentos(): void {
    console.log("-> Agregando azúcar y un chorrito de leche...");
  }
}

// --- PRUEBA DEL CÓDIGO CLIENTE ---
// El cliente no necesita saber cómo se hace cada paso, 
// solo llama al método plantilla general.

console.log("☕ Preparando un Té:");
const miTe = new Te();
miTe.prepararReceta(); 

console.log("\n☕ Preparando un Café:");
const miCafe = new Cafe();
miCafe.prepararReceta();