import { DatabaseConnection } from '../src/singleton';
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('DatabaseConnection (Patrón Singleton)', () => {
  let db1: DatabaseConnection;
  let db2: DatabaseConnection;

  beforeEach(() => {
    db1 = DatabaseConnection.getInstance();
    db2 = DatabaseConnection.getInstance();
  });

  it('debería estar definido', () => {
    expect(db1).toBeDefined();
  });

  it('debería retornar siempre la misma referencia en memoria', () => {
    expect(db1).toBe(db2);
  });

  it('debería ejecutar el método query usando la instancia única', () => {
    // 2. Usamos 'vi.spyOn' en lugar de 'jest.spyOn'
    const consoleSpy = vi.spyOn(console, 'log');
    
    db1.query('SELECT * FROM clientes');
    
    expect(consoleSpy).toHaveBeenCalledWith('Ejecutando consulta en la BD: SELECT * FROM clientes');
    
    consoleSpy.mockRestore();
  });
});