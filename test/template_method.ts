import { describe, it, expect, vi } from 'vitest';
// Importamos desde la carpeta src
import { Te, Cafe } from '../src/template_method';

describe('Patrón Template Method', () => {

  it('debería preparar un Té siguiendo el orden exacto de la receta', () => {
    // Espiamos la consola para capturar el orden de los mensajes
    const consoleSpy = vi.spyOn(console, 'log');
    
    const miTe = new Te();
    miTe.prepararReceta(); // Llamamos al método plantilla

    // Verificamos que se ejecutaron exactamente 4 pasos
    expect(consoleSpy).toHaveBeenCalledTimes(4);

    // Verificamos EL ORDEN EXACTO en el que se llamó a los métodos
    // Paso 1 y 3: Vienen de la clase base (pasos comunes)
    // Paso 2 y 4: Vienen de la subclase Te (pasos específicos)
    expect(consoleSpy).toHaveBeenNthCalledWith(1, '-> Hirviendo el agua en el fuego...');
    expect(consoleSpy).toHaveBeenNthCalledWith(2, '-> Infusionando las hojas de té en el agua...');
    expect(consoleSpy).toHaveBeenNthCalledWith(3, '-> Sirviendo la bebida caliente en la taza...');
    expect(consoleSpy).toHaveBeenNthCalledWith(4, '-> Agregando un poco de limón...');

    consoleSpy.mockRestore();
  });

  it('debería preparar un Café siguiendo el orden exacto de la receta', () => {
    const consoleSpy = vi.spyOn(console, 'log');
    
    const miCafe = new Cafe();
    miCafe.prepararReceta();

    expect(consoleSpy).toHaveBeenCalledTimes(4);

    // Verificamos el flujo para el café
    expect(consoleSpy).toHaveBeenNthCalledWith(1, '-> Hirviendo el agua en el fuego...');
    expect(consoleSpy).toHaveBeenNthCalledWith(2, '-> Filtrando el café molido...');
    expect(consoleSpy).toHaveBeenNthCalledWith(3, '-> Sirviendo la bebida caliente en la taza...');
    expect(consoleSpy).toHaveBeenNthCalledWith(4, '-> Agregando azúcar y un chorrito de leche...');

    consoleSpy.mockRestore();
  });

});