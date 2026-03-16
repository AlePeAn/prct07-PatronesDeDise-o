import { describe, it, expect, vi, beforeEach } from 'vitest';
// Importamos desde la carpeta src
import { CanalDeYouTube, Usuario } from '../src/obsever';

describe('Patrón Observer', () => {
  let canalTech: CanalDeYouTube;
  let user1: Usuario;
  let user2: Usuario;

  beforeEach(() => {
    // Preparamos un entorno limpio antes de cada prueba
    canalTech = new CanalDeYouTube('TechCode');
    user1 = new Usuario('Ana');
    user2 = new Usuario('Carlos');
  });

  it('debería notificar a todos los suscriptores cuando se sube un video', () => {
    // Espiamos el método 'actualizar' de ambos usuarios
    const spyUser1 = vi.spyOn(user1, 'actualizar');
    const spyUser2 = vi.spyOn(user2, 'actualizar');

    canalTech.suscribir(user1);
    canalTech.suscribir(user2);

    canalTech.subirVideo('Aprende Vitest');

    // Verificamos que el canal llamó al método actualizar de ambos
    expect(spyUser1).toHaveBeenCalledWith('Aprende Vitest');
    expect(spyUser2).toHaveBeenCalledWith('Aprende Vitest');
  });

  it('NO debería notificar a un usuario si se ha desuscrito', () => {
    const spyUser1 = vi.spyOn(user1, 'actualizar');
    const spyUser2 = vi.spyOn(user2, 'actualizar');

    canalTech.suscribir(user1);
    canalTech.suscribir(user2);
    
    // Carlos se desuscribe antes de que se suba el video
    canalTech.desuscribir(user2);

    canalTech.subirVideo('Patrones Avanzados');

    // Ana sí recibe la notificación
    expect(spyUser1).toHaveBeenCalledWith('Patrones Avanzados');
    
    // Carlos NO la recibe
    expect(spyUser2).not.toHaveBeenCalled();
  });
});