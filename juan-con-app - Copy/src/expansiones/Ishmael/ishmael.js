// src/expansiones/ishmael.js
import { obtenerIdiomaActual } from '../../utils/i18n.js';

import imgBounty from '../../assets/bounty.png';
import imgIconoIshmael from '../../assets/ishmael.png';

const l = obtenerIdiomaActual();

export const ishmaelPack = {
  nombre: "Ishmael Protocol",
  version: "1.2.2",
  autor: "Sib_Phi", 
  url: "https://sib-phi.itch.io/ishmael-protocol", 
  imagen: imgBounty,
  contenido: {

    // 1. Pega aquí los objetos de Agendas de Ishmael
    agendas: {
      /* "NOMBRE_AGENDA": { ... } */
    },

    // 2. Pega aquí los objetos de Blasfemias de Ishmael
    blasfemiasData: {
      /* "NOMBRE_BLASFEMIA": { ... } */
    },

    // 3. Pega aquí los objetos de Kits de Ishmael (si los tiene)
    expansionKits: {
      /* "ISH_KIT": { ... } */
    },

    // 4. Pega aquí los Quirks de Ishmael (si modifica blasfemias base)
    quirksData: {
      /* "TENSION": [ { ... } ] */
    },

    // 5. Pega aquí los ítems de Tienda (si agrega consumibles o estética)
    tiendaItems: {
      /* 
      "OCCULT": { 
        items: { "NUEVO_ITEM": { ... } } 
      }
      */
    }
  }
};