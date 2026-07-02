// src/utils/i18n.js
import es from '../locales/es.json';
import en from '../locales/en.json';

// Diccionario central que contiene ambos idiomas
const diccionarios = {
  es: es,
  en: en
};

// Leemos si el usuario ya había elegido un idioma antes (por defecto Español)
let idiomaActual = localStorage.getItem('juancon_idioma') || 'es';

export function cambiarIdioma(nuevoIdioma) {
  if (diccionarios[nuevoIdioma]) {
    idiomaActual = nuevoIdioma;
    localStorage.setItem('juancon_idioma', nuevoIdioma);
    // Recargamos la página para que se apliquen los nuevos textos
    window.location.reload(); 
  }
}

export function obtenerIdiomaActual() {
  return idiomaActual;
}

/**
 * Función mágica de traducción.
 * Recibe una "ruta" (ej. "sidebar.btn_nuevo") y devuelve el texto en el idioma actual.
 */
export function t(ruta) {
  const claves = ruta.split('.');
  let resultado = diccionarios[idiomaActual];

  for (const clave of claves) {
    if (resultado[clave] === undefined) {
      console.warn(`Falta traducción para: ${ruta}`);
      return ruta; // Si no encuentra la traducción, muestra la ruta para que te des cuenta
    }
    resultado = resultado[clave];
  }

  return resultado;
}