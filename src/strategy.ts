/**
 * ============================================================================
 * TIPO DE PATRÓN: Comportamiento (Behavioral Pattern)
 * PATRÓN: Strategy (Estrategia)
 * * EXPLICACIÓN:
 * El patrón Strategy te permite definir una familia de algoritmos, encapsular 
 * cada uno de ellos en una clase separada y hacer que sus objetos sean 
 * intercambiables. 
 * * En lugar de tener un solo objeto con múltiples condicionales gigantes 
 * (muchos 'if' o 'switch') para elegir cómo hacer algo, delegas esa tarea 
 * a un objeto "Estrategia" que pasas dinámicamente. El objeto principal 
 * (Contexto) no sabe cómo se ejecuta el algoritmo, solo sabe ejecutarlo.
 * * CASO DE USO TÍPICO:
 * Múltiples formas de hacer una misma tarea. Por ejemplo: 
 * - Un GPS que calcula la ruta (EstrategiaA: Caminando, EstrategiaB: En Coche).
 * - Algoritmos de ordenación (EstrategiaA: BubbleSort, EstrategiaB: QuickSort).
 * - Métodos de pago en un carrito de compras (Paypal, Tarjeta, Criptomonedas).
 * ============================================================================
 */

// 1. Interfaz común para todas las estrategias de algoritmos
export interface EstrategiaDePago {
  procesarPago(monto: number): boolean;
}

// 2. Estrategias concretas encapsuladas en sus propias clases
export class PagoConTarjeta implements EstrategiaDePago {
  procesarPago(monto: number): boolean {
    console.log(`Validando fondos de la tarjeta y cobrando $${monto}... ¡Aprobado!`);
    return true;
  }
}

export class PagoConPayPal implements EstrategiaDePago {
  private email: string;

  constructor(email: string) {
    this.email = email;
  }

  procesarPago(monto: number): boolean {
    console.log(`Redirigiendo a PayPal para la cuenta ${this.email} y cobrando $${monto}... ¡Pagado!`);
    return true;
  }
}

export class PagoConCripto implements EstrategiaDePago {
  procesarPago(monto: number): boolean {
    console.log(`Verificando la blockchain y transfiriendo el equivalente a $${monto} en BTC... ¡Confirmado!`);
    return true;
  }
}

// 3. El Contexto: La clase principal que usa la estrategia intercambiable
export class CarritoDeCompras {
  private montoTotal: number;
  // El contexto guarda una referencia a la estrategia, no a una implementación concreta
  private estrategiaPago: EstrategiaDePago;

  constructor(montoTotal: number, estrategiaInicial: EstrategiaDePago) {
    this.montoTotal = montoTotal;
    this.estrategiaPago = estrategiaInicial;
  }

  // Permite cambiar la estrategia en tiempo de ejecución (dinámicamente)
  cambiarEstrategiaDePago(nuevaEstrategia: EstrategiaDePago): void {
    console.log("\n[!] El cliente ha cambiado el método de pago.");
    this.estrategiaPago = nuevaEstrategia;
  }

  realizarCheckout(): void {
    console.log(`\nIniciando checkout por un total de $${this.montoTotal}`);
    // Delegamos el trabajo pesado al objeto estrategia
    this.estrategiaPago.procesarPago(this.montoTotal);
  }
}

// --- PRUEBA DEL CÓDIGO CLIENTE ---
const totalCarrito = 150;

// El usuario empieza queriendo pagar con tarjeta
const estrategiaTarjeta = new PagoConTarjeta();
const carrito = new CarritoDeCompras(totalCarrito, estrategiaTarjeta);
carrito.realizarCheckout();

// Oh, la tarjeta falló, el usuario decide cambiar a PayPal
const estrategiaPayPal = new PagoConPayPal("usuario@correo.com");
carrito.cambiarEstrategiaDePago(estrategiaPayPal);
carrito.realizarCheckout();

// O decide pagar con Criptomonedas de repente
const estrategiaCripto = new PagoConCripto();
carrito.cambiarEstrategiaDePago(estrategiaCripto);
carrito.realizarCheckout();