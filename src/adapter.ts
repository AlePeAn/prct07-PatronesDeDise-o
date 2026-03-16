/**
 * ============================================================================
 * TIPO DE PATRÓN: Estructural (Structural Pattern)
 * PATRÓN: Adapter (Adaptador / Wrapper)
 * * EXPLICACIÓN:
 * Los patrones estructurales se centran en cómo ensamblar objetos y clases 
 * en estructuras más grandes. El patrón Adapter soluciona el problema de la 
 * INCOMPATIBILIDAD de interfaces. Actúa como un intermediario o "traductor" 
 * que permite que dos clases con interfaces incompatibles puedan trabajar juntas.
 * * El Adaptador envuelve (wraps) a uno de los objetos para ocultar la 
 * complejidad de la conversión o traducción detrás de escena.
 * * CASO DE USO TÍPICO:
 * Es extremadamente útil cuando necesitas integrar tu código con una librería 
 * de terceros, una API externa, o un sistema *legacy* (código antiguo) que no 
 * puedes modificar. Por ejemplo, si tu aplicación gráfica dibuja usando 
 * coordenadas (x, y) pero una nueva librería de dibujo que quieres usar espera 
 * recibir ángulos y radios (coordenadas polares), usarías un Adaptador.
 * ============================================================================
 */

// 1. La interfaz que nuestro código cliente entiende y espera usar (Target)
interface ProcesadorDePagos {
  pagar(cantidad: number): void;
}

// 2. Una clase de nuestro sistema que ya cumple con esta interfaz
export class ProcesadorPaypal implements ProcesadorDePagos {
  pagar(cantidad: number): void {
    console.log(`Procesando pago de $${cantidad} a través de PayPal estándar.`);
  }
}

// 3. El servicio externo / legacy que queremos usar, pero su interfaz es DIFERENTE (Adaptee)
// Fíjate que en lugar de 'pagar', usa 'realizarTransferencia' y espera la cantidad en céntimos.
export class StripeApiAntigua {
  realizarTransferencia(centimos: number, divisa: string): void {
    console.log(`Stripe Legacy: Transferencia realizada de ${centimos} céntimos de ${divisa}.`);
  }
}

// 4. EL ADAPTADOR: Implementa la interfaz que el cliente espera, pero usa internamente el servicio externo.
export class StripeAdapter implements ProcesadorDePagos {
  private apiStripe: StripeApiAntigua;

  constructor(apiStripe: StripeApiAntigua) {
    this.apiStripe = apiStripe;
  }

  // Traducimos la llamada del cliente a lo que la API de Stripe entiende
  pagar(cantidad: number): void {
    const centimos = cantidad * 100;
    this.apiStripe.realizarTransferencia(centimos, "USD");
  }
}

// --- PRUEBA DEL CÓDIGO CLIENTE ---
function procesarCompra(procesador: ProcesadorDePagos, total: number) {
  procesador.pagar(total);
}

console.log("Usando el sistema que ya teníamos:");
const paypal = new ProcesadorPaypal();
procesarCompra(paypal, 50);

console.log("\nUsando la API antigua adaptada a nuestro sistema:");
// Instanciamos el servicio incompatible
const apiAntigua = new StripeApiAntigua();
// Lo envolvemos en el adaptador
const adaptadorStripe = new StripeAdapter(apiAntigua);
// ¡El cliente lo usa sin saber que por debajo es diferente!
procesarCompra(adaptadorStripe, 50);