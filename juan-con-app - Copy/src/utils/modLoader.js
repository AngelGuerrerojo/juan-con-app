// src/utils/modLoader.js
import { lebaPack } from '../expansiones/Leba/leba.js';
import { ishmaelPack } from '../expansiones/Ishmael/ishmael.js';
import { harpocratesPack } from '../expansiones/Harpocrates/harpocrates.js';

export const catalogoExpansiones = {
  "LEBA_MARKET": lebaPack,
  "ISHMAEL_PROTOCOL": ishmaelPack,
  "HARPOCRATES_PATH": harpocratesPack
};

function fusionarProfundo(target, source) {
  for (const key in source) {
    if (Array.isArray(source[key])) {
      if (!target[key]) target[key] = [];
      target[key] = [...target[key], ...source[key]];
    } else if (typeof source[key] === 'object' && source[key] !== null) {
      if (!target[key]) target[key] = {};
      fusionarProfundo(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

export function compilarDatos(datosVanilla, expansionesActivas = []) {
  const datosFinales = JSON.parse(JSON.stringify(datosVanilla));

  expansionesActivas.forEach(idMod => {
    const pack = catalogoExpansiones[idMod];
    if (pack && pack.contenido) {
      
      // AUTO-ETIQUETADO INTELIGENTE
      for (const categoria in pack.contenido) {
        if (categoria === 'tiendaItems') {
          for (const seccion in pack.contenido[categoria]) {
            if (pack.contenido[categoria][seccion].items) {
              for (const key in pack.contenido[categoria][seccion].items) {
                pack.contenido[categoria][seccion].items[key].modOrigen = pack.nombre;
              }
            }
          }
        } else {
          for (const key in pack.contenido[categoria]) {
            if (typeof pack.contenido[categoria][key] === 'object' && !Array.isArray(pack.contenido[categoria][key])) {
              pack.contenido[categoria][key].modOrigen = pack.nombre;
            }
          }
        }
      }
      
      fusionarProfundo(datosFinales, pack.contenido);
    }
  });

  return datosFinales;
}