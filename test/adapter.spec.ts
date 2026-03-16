import { describe, it, expect, vi } from 'vitest';
import { ProcesadorPaypal, StripeApiAntigua, StripeAdapter } from '../src/adapter';

describe('Patrón Adapter', () => {

  it('ProcesadorPaypal debería funcionar directamente sin adaptador', () => {
    const consoleSpy = vi.spyOn(console, 'log');
    const paypal = new ProcesadorPaypal();
    
    paypal.pagar(50);
    
    expect(consoleSpy).toHaveBeenCalledWith('Procesando pago de $50 a través de PayPal estándar.');
    
    consoleSpy.mockRestore();
  });

  it('StripeAdapter debería traducir la llamada correctamente para la API antigua', () => {
    const apiAntigua = new StripeApiAntigua();
    
    // Espiamos directamente el método de la API antigua para verificar que el adaptador le pasa los datos traducidos
    const spyTransferencia = vi.spyOn(apiAntigua, 'realizarTransferencia');
    
    const adaptador = new StripeAdapter(apiAntigua);
    
    // El cliente llama al método unificado con 50 dólares
    adaptador.pagar(50);
    
    // Comprobamos que el adaptador hizo su magia: 50 * 100 = 5000 céntimos, y le añadió "USD"
    expect(spyTransferencia).toHaveBeenCalledWith(5000, 'USD');
    
    // Opcional: también podemos verificar el log interno de la API antigua
    // expect(consoleSpy).toHaveBeenCalledWith('Stripe Legacy: Transferencia realizada de 5000 céntimos de USD.');
  });

});