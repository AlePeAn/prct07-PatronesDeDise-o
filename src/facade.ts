/**
 * ============================================================================
 * TIPO DE PATRÓN: Estructural (Structural Pattern)
 * PATRÓN: Facade (Fachada)
 * * EXPLICACIÓN:
 * Como patrón estructural, Facade simplifica la forma en la que interactuamos 
 * con un sistema compuesto por muchas partes. Proporciona una INTERFAZ ÚNICA, 
 * simplificada y de alto nivel para acceder a un subsistema complejo de clases, 
 * librerías o frameworks.
 * * En lugar de obligar al código cliente a instanciar decenas de objetos, 
 * conocer sus dependencias y ejecutar sus métodos en un orden súper específico, 
 * la Fachada oculta todo ese "espagueti" y expone métodos muy directos.
 * * CASO DE USO TÍPICO:
 * Ideal para interactuar con librerías complejas (como conversión de video/audio, 
 * procesamiento de imágenes, o el proceso de inicialización del hardware). 
 * Por ejemplo, al encender un ordenador (Fachada) con un solo botón, internamente 
 * se inicializa la CPU, se lee la RAM, se carga el disco duro, etc.
 * ============================================================================
 */

// --- EL SUBSISTEMA COMPLEJO ---
// Imagina que estas clases son de una librería de domótica muy compleja

export class Luces {
  encender() { console.log("- Luces: Encendidas y atenuadas al 30%"); }
  apagar() { console.log("- Luces: Apagadas"); }
}

export class Television {
  encender() { console.log("- TV: Encendida"); }
  ponerNetflix() { console.log("- TV: Abriendo la app de Netflix"); }
  apagar() { console.log("- TV: Apagada"); }
}

export class SonidoEnvolvente {
  encender() { console.log("- Audio: Sistema 5.1 encendido"); }
  ajustarVolumen(nivel: number) { console.log(`- Audio: Volumen al ${nivel}`); }
  apagar() { console.log("- Audio: Sistema apagado"); }
}

export class MaquinaPalomitas {
  encender() { console.log("- Palomitas: Máquina encendida"); }
  hacerPalomitas() { console.log("- Palomitas: Haciendo palomitas... ¡pop, pop!"); }
  apagar() { console.log("- Palomitas: Máquina apagada"); }
}

// --- LA FACHADA ---
// Oculta la complejidad de interactuar con todas esas clases a la vez.
export class CineEnCasaFacade {
  private luces = new Luces();
  private tv = new Television();
  private audio = new SonidoEnvolvente();
  private palomitas = new MaquinaPalomitas();

  // Método simplificado para el cliente
  verPelicula(): void {
    console.log("\n🎬 Preparando el cine en casa para ver una película...");
    this.palomitas.encender();
    this.palomitas.hacerPalomitas();
    this.luces.encender();
    this.tv.encender();
    this.tv.ponerNetflix();
    this.audio.encender();
    this.audio.ajustarVolumen(20);
    console.log("🍿 ¡Todo listo! Disfruta la película.");
  }

  // Método simplificado para apagar todo
  terminarPelicula(): void {
    console.log("\n🛑 Terminando la película y apagando el sistema...");
    this.palomitas.apagar();
    this.luces.apagar();
    this.tv.apagar();
    this.audio.apagar();
  }
}

// --- PRUEBA DEL CÓDIGO CLIENTE ---
// El cliente NO necesita conocer cómo funcionan las luces, la TV o el audio.
// Solo interactúa con la fachada.
const miCine = new CineEnCasaFacade();

miCine.verPelicula();
// Después de un par de horas...
miCine.terminarPelicula();