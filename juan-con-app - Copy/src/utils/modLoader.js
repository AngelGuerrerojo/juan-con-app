// src/utils/modLoader.js

// Importaremos el catálogo de expansiones (crearemos estos archivos después)
// import { harpocratesPack } from '../expansiones/harpocrates.js';
// import { lebaPack } from '../expansiones/leba.js';

export const catalogoExpansiones = {
  // HARPOCRATES: harpocratesPack,
  // LEBA: lebaPack
  // Aquí iremos conectando los archivos conforme los vayas creando
};

/**
 * Fusión Profunda (Deep Merge): Combina el contenido de la expansión con el juego base
 * sin destruir los datos originales.
 */
function fusionarProfundo(target, source) {
  for (const key in source) {
    // Si la propiedad es un Array (Ej. Quirks de "TENSION"), juntamos ambos arrays
    if (Array.isArray(source[key])) {
      if (!target[key]) target[key] = [];
      target[key] = [...target[key], ...source[key]];
    } 
    // Si es un Objeto anidado (Ej. "blasfemias" > "NUEVA_BLASFEMIA"), llamamos a la función de nuevo (Recursividad)
    else if (typeof source[key] === 'object' && source[key] !== null) {
      if (!target[key]) target[key] = {};
      fusionarProfundo(target[key], source[key]);
    } 
    // Si es un valor simple (texto, número), simplemente lo asignamos
    else {
      target[key] = source[key];
    }
  }
  return target;
}

/**
 * Compilador Maestro: Recibe los datos Vanilla y un array con los IDs de las expansiones activas
 * Retorna un super-objeto con todo el contenido fusionado y listo para usarse en la app.
 */
export function compilarDatos(datosVanilla, expansionesActivas = []) {
  // 1. Clonamos profundamente la base Vanilla para NO contaminar la versión original
  const datosFinales = JSON.parse(JSON.stringify(datosVanilla));

  // 2. Iteramos sobre las expansiones que el usuario encendió en el menú
  expansionesActivas.forEach(idMod => {
    const pack = catalogoExpansiones[idMod];
    
    // Si la expansión existe y tiene contenido, la fusionamos con los datosFinales
    if (pack && pack.contenido) {
      fusionarProfundo(datosFinales, pack.contenido);
    }
  });

  return datosFinales;
}