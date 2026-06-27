// src/store.js
export const state = {
  personajeActivoId: null,
  personajeData: null
};

export function setPersonajeActivo(id, data) {
  state.personajeActivoId = id;
  state.personajeData = data;
}

export function limpiarPersonajeActivo() {
  state.personajeActivoId = null;
  state.personajeData = null;
}