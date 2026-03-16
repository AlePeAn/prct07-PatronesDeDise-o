import { describe, it, expect, beforeEach, vi } from 'vitest';
import { 
  LogisticaTerrestre, 
  LogisticaMaritima, 
  Camion, 
  Barco, 
  Logistica 
} from '../src/factory';

describe('Logistica (Patrón Factory Method)', () => {

  describe('Logistica Terrestre', () => {
    let logisticaTierra: Logistica;

    beforeEach(() => {
      logisticaTierra = new LogisticaTerrestre();
    });

    it('debería fabricar un producto de tipo Camion', () => {
      const transporte = logisticaTierra.crearTransporte();
      expect(transporte).toBeInstanceOf(Camion);
    });

    it('debería orquestar la entrega terrestre correctamente', () => {
      // Usamos 'vi.spyOn'
      const consoleSpy = vi.spyOn(console, 'log');
      
      logisticaTierra.planificarEntrega();
      
      expect(consoleSpy).toHaveBeenCalledWith('Logística: Planificando la entrega...');
      expect(consoleSpy).toHaveBeenCalledWith('Entrega terrestre: Llevando la mercancía en un camión por carretera.');
      
      consoleSpy.mockRestore();
    });
  });

  describe('Logistica Maritima', () => {
    let logisticaMar: Logistica;

    beforeEach(() => {
      logisticaMar = new LogisticaMaritima();
    });

    it('debería fabricar un producto de tipo Barco', () => {
      const transporte = logisticaMar.crearTransporte();
      expect(transporte).toBeInstanceOf(Barco);
    });

    it('debería orquestar la entrega marítima correctamente', () => {
      // Usamos 'vi.spyOn'
      const consoleSpy = vi.spyOn(console, 'log');
      
      logisticaMar.planificarEntrega();
      
      expect(consoleSpy).toHaveBeenCalledWith('Logística: Planificando la entrega...');
      expect(consoleSpy).toHaveBeenCalledWith('Entrega marítima: Llevando la mercancía en un barco de carga por mar.');
      
      consoleSpy.mockRestore();
    });
  });

});