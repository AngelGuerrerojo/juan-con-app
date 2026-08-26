// src/expansiones/harpocrates.js
export const harpocratesPack = {
  id: "HARPOCRATES",
  nombre: "Expansión Harpocrates",
  version: "2.5",
  contenido: {
    // Solo agregas lo nuevo. El modLoader se encargará de inyectarlo.
    quirksData: {
      "TENSION": [
        {
          titulo: "ALMA DE GRANITO (HARPOCRATES)",
          reemplaza: "Iron Soul",
          descripcion: "Descripción del nuevo quirk..."
        }
      ]
    },
    blasfemiasData: {
      "NUEVA_BLASFEMIA_MUTANTE": {
         descripcionBase: "Una blasfemia exclusiva de esta expansión...",
         pasiva: "...",
         habilidades: ["Hab 1...", "Hab 2..."]
      }
    }
  }
};