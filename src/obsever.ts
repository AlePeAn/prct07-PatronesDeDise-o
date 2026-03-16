/**
 * ============================================================================
 * TIPO DE PATRÓN: Comportamiento (Behavioral Pattern)
 * PATRÓN: Observer (Observador / Publicador-Suscriptor)
 * * EXPLICACIÓN:
 * Los patrones de comportamiento se centran en cómo los objetos se comunican 
 * entre sí y cómo se reparten las responsabilidades. El patrón Observer 
 * establece una relación de "uno a muchos" entre objetos. 
 * * Cuando el objeto principal (el Observable o Sujeto) cambia de estado, 
 * notifica automáticamente a todos los objetos que dependen de él 
 * (los Observadores o Suscriptores) llamando a uno de sus métodos.
 * * CASO DE USO TÍPICO:
 * Es el pilar fundamental de la programación reactiva y el manejo de eventos 
 * en interfaces de usuario (UI). Por ejemplo, un botón (Observable) notifica 
 * a varios *listeners* (Observadores) cuando el usuario hace clic. También 
 * es el modelo clásico de un canal de YouTube o un boletín de noticias (Newsletter).
 * ============================================================================
 */

// 1. Interfaz para los Suscriptores (Observadores)
export interface Suscriptor {
  actualizar(mensaje: string): void;
}

// 2. Interfaz para el Publicador (Observable)
export interface CanalObservable {
  suscribir(suscriptor: Suscriptor): void;
  desuscribir(suscriptor: Suscriptor): void;
  notificar(mensaje: string): void;
}

// 3. Implementación concreta del Publicador
export class CanalDeYouTube implements CanalObservable {
  private nombre: string;
  private suscriptores: Suscriptor[] = [];

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  suscribir(suscriptor: Suscriptor): void {
    this.suscriptores.push(suscriptor);
    console.log(`[Canal ${this.nombre}] Un nuevo usuario se ha suscrito.`);
  }

  desuscribir(suscriptor: Suscriptor): void {
    const index = this.suscriptores.indexOf(suscriptor);
    if (index > -1) {
      this.suscriptores.splice(index, 1);
      console.log(`[Canal ${this.nombre}] Un usuario se ha desuscrito.`);
    }
  }

  notificar(mensaje: string): void {
    console.log(`\n[Canal ${this.nombre}] Publicando nuevo video: "${mensaje}". Notificando a ${this.suscriptores.length} suscriptores...`);
    // Iteramos sobre todos los observadores y ejecutamos su método de actualización
    for (const suscriptor of this.suscriptores) {
      suscriptor.actualizar(mensaje);
    }
  }

  // Método de negocio que dispara la notificación
  subirVideo(titulo: string): void {
    this.notificar(titulo);
  }
}

// 4. Implementación concreta de los Suscriptores
export class Usuario implements Suscriptor {
  private nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  // Este método es llamado mágicamente por el Observable
  actualizar(mensaje: string): void {
    console.log(`-> ¡Hola ${this.nombre}! Hay un nuevo video para ti: "${mensaje}"`);
  }
}

// --- PRUEBA DEL CÓDIGO CLIENTE ---
const canalTech = new CanalDeYouTube("TechCode");

const user1 = new Usuario("Ana");
const user2 = new Usuario("Carlos");
const user3 = new Usuario("Elena");

canalTech.suscribir(user1);
canalTech.suscribir