import { describe, it, expect, vi, beforeEach } from 'vitest';
// Importamos desde la carpeta src
import { 
  CarritoDeCompras, 
  PagoConTarjeta, 
  PagoConPayPal, 
  PagoConCripto 
} from '../src/strategy';

describe('Patrón Strategy', () => {
  const montoPrueba = 150;

  it('debería procesar el pago usando la estrategia inicial (Tarjeta)', () => {
    const estrategiaTarjeta = new PagoConTarjeta();
    
    // Espiamos el método de la estrategia específica
    const spyProcesar = vi.spyOn(estrategiaTarjeta, 'procesarPago');
    
    const carrito = new CarritoDeCompras(montoPrueba, estrategiaTarjeta);
    carrito.realizarCheckout();

    // Verificamos que el carrito delegó el trabajo a la tarjeta
    expect(spyProcesar).toHaveBeenCalledWith(montoPrueba);
  });

  it('debería permitir cambiar la estrategia de pago dinámicamente', () => {
    const estrategiaTarjeta = new PagoConTarjeta();
    const carrito = new CarritoDeCompras(montoPrueba, estrategiaTarjeta);

    // Preparamos la nueva estrategia
    const estrategiaPayPal = new PagoConPayPal('usuario@correo.com');
    const spyPayPal = vi.spyOn(estrategiaPayPal, 'procesarPago');
    const spyTarjeta = vi.spyOn(estrategiaTarjeta, 'procesarPago');

    // Cambiamos la estrategia al vuelo
    carrito.cambiarEstrategiaDePago(estrategiaPayPal);
    
    // Hacemos el checkout
    carrito.realizarCheckout();

    // Verificamos que se usó PayPal y NO la Tarjeta
    expect(spyPayPal).toHaveBeenCalledWith(montoPrueba);
    expect(spyTarjeta).not.toHaveBeenCalled();
  });

  it('debería procesar pagos con Criptomonedas correctamente', () => {
    const consoleSpy = vi.spyOn(console, 'log');
    
    const estrategiaCripto = new PagoConCripto();
    const carrito = new CarritoDeCompras(montoPrueba, estrategiaCripto);
    
    carrito.realizarCheckout();

    // Verificamos la salida por consola para confirmar el flujo interno
    expect(consoleSpy).toHaveBeenCalledWith(`Verificando la blockchain y transfiriendo el equivalente a $${montoPrueba} en BTC... ¡Confirmado!`);
    
    consoleSpy.mockRestore();
  });
});