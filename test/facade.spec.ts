import { describe, it, expect, vi, beforeEach } from 'vitest';
import { CineEnCasaFacade } from '../src/facade';

describe('Patrón Facade', () => {
  let fachada: CineEnCasaFacade;

  beforeEach(() => {
    // Instanciamos la fachada limpia antes de cada prueba
    fachada = new CineEnCasaFacade();
  });

  it('debería encender y preparar todos los subsistemas al llamar a verPelicula()', () => {
    const consoleSpy = vi.spyOn(console, 'log');
    
    fachada.verPelicula();
    
    // Verificamos que se imprimieron algunos de los mensajes clave en orden
    expect(consoleSpy).toHaveBeenCalledWith('\n🎬 Preparando el cine en casa para ver una película...');
    expect(consoleSpy).toHaveBeenCalledWith('- Palomitas: Haciendo palomitas... ¡pop, pop!');
    expect(consoleSpy).toHaveBeenCalledWith('- Luces: Encendidas y atenuadas al 30%');
    expect(consoleSpy).toHaveBeenCalledWith('🍿 ¡Todo listo! Disfruta la película.');
    
    consoleSpy.mockRestore();
  });

  it('debería apagar todos los subsistemas al llamar a terminarPelicula()', () => {
    const consoleSpy = vi.spyOn(console, 'log');
    
    fachada.terminarPelicula();
    
    // Verificamos que la fachada delega correctamente el apagado
    expect(consoleSpy).toHaveBeenCalledWith('\n🛑 Terminando la película y apagando el sistema...');
    expect(consoleSpy).toHaveBeenCalledWith('- Palomitas: Máquina apagada');
    expect(consoleSpy).toHaveBeenCalledWith('- TV: Apagada');
    
    consoleSpy.mockRestore();
  });

});