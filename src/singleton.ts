/**
 * ============================================================================
 * TIPO DE PATRÓN: Creacional (Creational Pattern)
 * PATRÓN: Singleton
 * * EXPLICACIÓN:
 * Los patrones creacionales se encargan de resolver problemas relacionados con
 * la creación e instanciación de objetos. En este caso concreto, el patrón
 * Singleton se asegura de que una clase tenga UNA ÚNICA INSTANCIA en todo
 * el ciclo de vida de la aplicación.
 * * En lugar de permitir que el código cliente cree múltiples copias de un 
 * objeto (usando la palabra reservada 'new'), el Singleton oculta el 
 * constructor y proporciona un método estático global (generalmente llamado 
 * 'getInstance'). Este método comprueba si la instancia ya existe: si no 
 * existe, la crea; si ya existe, devuelve la que se creó previamente.
 * * CASO DE USO TÍPICO:
 * Es ideal para recursos compartidos a los que se necesita acceso global y 
 * coordinado, como la conexión a una base de datos, un gestor de archivos, 
 * un registro de logs (logger) o la configuración global de la aplicación.
 * ============================================================================
 */
export class DatabaseConnection {
  // Atributo estático y privado que almacenará la única instancia de la clase.
  private static instance: DatabaseConnection;

  /**
   * El constructor DEBE ser privado para evitar que otras partes del código
   * puedan usar "new DatabaseConnection()".
   */
  private constructor() {
    console.log("Inicializando la conexión a la base de datos por primera vez...");
  }

  /**
   * Método estático que actúa como el único punto de acceso global a la instancia.
   */
  public static getInstance(): DatabaseConnection {
    if (!DatabaseConnection.instance) {
      // Si la instancia no existe, la creamos.
      DatabaseConnection.instance = new DatabaseConnection();
    }
    // Si ya existe, simplemente la devolvemos.
    return DatabaseConnection.instance;
  }

  // Métodos de negocio de la clase
  public query(sql: string) {
    console.log(`Ejecutando consulta en la BD: ${sql}`);
  }
}

// --- PRUEBA DEL CÓDIGO CLIENTE ---
console.log("Solicitando primera instancia:");
const db1 = DatabaseConnection.getInstance(); // Imprime: "Inicializando la conexión..."

console.log("\nSolicitando segunda instancia:");
const db2 = DatabaseConnection.getInstance(); // No imprime el mensaje del constructor

console.log("\n¿Son db1 y db2 el mismo objeto exacto en memoria?");
console.log(db1 === db2); // true