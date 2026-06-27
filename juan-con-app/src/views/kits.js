// src/views/kits.js
import { navegar } from '../main.js';

export function renderKits() {
  const container = document.createElement('div');
  container.className = 'kits-view';

  // Inyectamos el HTML de las expansiones adaptado a Bootstrap
  container.innerHTML = `
    <button id="btn-volver" class="back-btn" style="margin: 15px;">⬅ Regresar al menú</button>

    <div class="container mt-5 p-4 mb-5" style="max-width: 1200px; background-color: rgba(40, 40, 40, 0.9); border-radius: 15px; border: 3px solid #7a7a7a; box-shadow: 0 0 20px rgba(120, 120, 120, 0.5); filter: grayscale(20%);">
      
      <header class="text-center mb-5 p-4" style="background: rgba(60, 60, 60, 0.8); border-radius: 10px; border: 2px dashed #9e9e9e;">
        <h1 style="color: #a0a0a0; font-family: 'Times New Roman', serif; font-size: 2.8rem; letter-spacing: 2px; text-shadow: 3px 3px 0 #5a5a5a, 5px 5px 0 #000;">KIT DE EXPANSIONES</h1>
        <p class="subtitle" style="color: #c0c0c0; font-family: 'Permanent Marker', cursive; font-size: 1.2rem;">Toda la información sobre mejoras, posesiones y equipamiento del sistema CAIN</p>
      </header>
      
      <!-- CONFORT / CARRERA -->
      <section class="mb-5 p-4" style="background: rgba(50, 50, 50, 0.85); border-radius: 10px; border: 2px solid #8a8a8a;">
        <div style="background: linear-gradient(to right, #6a6a6a, #8a8a8a); color: #d0d0d0; font-family: 'Times New Roman', serif; font-size: 1.5rem; padding: 15px 20px; margin: -25px -25px 20px -25px; border-radius: 8px 8px 0 0; border-bottom: 2px solid #7a7a7a; text-shadow: 2px 2px 0 #000;">
          CONFORT / CARRERA
        </div>
        <p style="color: #c0c0c0; font-family: 'Permanent Marker', cursive; margin-bottom: 20px;">Asignaciones personales según la doctrina CASTLE c9880.</p>
        
        <div class="row g-4" style="font-family: 'Permanent Marker', cursive;">
          <!-- Item 1 -->
          <div class="col-md-6">
            <div class="p-3 h-100 kits-item" style="background: rgba(70, 70, 70, 0.7); border: 1px solid #7a7a7a; border-radius: 8px; transition: transform 0.3s;">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <span style="font-size: 1.3rem; color: #b0b0b0; font-weight: bold; text-shadow: 1px 1px 0 #000;">Expansión de Alojamiento</span>
                <span style="background: rgba(100, 100, 100, 0.7); border-radius: 5px; padding: 5px 12px; font-weight: bold; color: #e0e0e0;">8 objetos</span>
              </div>
              <p style="color: #c0c0c0; font-style: italic; font-size: 1rem;">Cocina, elección de dos piezas funcionales. Ventanas</p>
              <div style="color: #b8b8b8; font-style: italic; border-left: 3px solid #7a7a7a; padding-left: 15px; margin-top: 10px;">Obtén los beneficios de descansar una vez sin pasar la hora durante una misión.</div>
            </div>
          </div>
          <!-- Item 2 -->
          <div class="col-md-6">
            <div class="p-3 h-100 kits-item" style="background: rgba(70, 70, 70, 0.7); border: 1px solid #7a7a7a; border-radius: 8px; transition: transform 0.3s;">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <span style="font-size: 1.3rem; color: #b0b0b0; font-weight: bold; text-shadow: 1px 1px 0 #000;">Habitación Privada</span>
                <span style="background: rgba(100, 100, 100, 0.7); border-radius: 5px; padding: 5px 12px; font-weight: bold; color: #e0e0e0;">8 objetos</span>
              </div>
              <p style="color: #c0c0c0; font-style: italic; font-size: 1rem;">Habitación disponible solo para exorcistas CAT 3+.</p>
              <div style="color: #b8b8b8; font-style: italic; border-left: 3px solid #7a7a7a; padding-left: 15px; margin-top: 10px;">+1 estrés máximo.</div>
            </div>
          </div>
          <!-- Item 3 -->
          <div class="col-md-6">
            <div class="p-3 h-100 kits-item" style="background: rgba(70, 70, 70, 0.7); border: 1px solid #7a7a7a; border-radius: 8px; transition: transform 0.3s;">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <span style="font-size: 1.3rem; color: #b0b0b0; font-weight: bold; text-shadow: 1px 1px 0 #000;">Derechos de Visita</span>
                <span style="background: rgba(100, 100, 100, 0.7); border-radius: 5px; padding: 5px 12px; font-weight: bold; color: #e0e0e0;">12 objetos</span>
              </div>
              <p style="color: #c0c0c0; font-style: italic; font-size: 1rem;">Derechos de permiso expandidos para visitar familia potencial o relaciones, bajo observación.</p>
              <div style="color: #b8b8b8; font-style: italic; border-left: 3px solid #7a7a7a; padding-left: 15px; margin-top: 10px;">+1 lesión máxima</div>
            </div>
          </div>
          <!-- Item 4 -->
          <div class="col-md-6">
            <div class="p-3 h-100 kits-item" style="background: rgba(70, 70, 70, 0.7); border: 1px solid #7a7a7a; border-radius: 8px; transition: transform 0.3s;">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <span style="font-size: 1.3rem; color: #b0b0b0; font-weight: bold; text-shadow: 1px 1px 0 #000;">Licencia por Ausencia</span>
                <span style="background: rgba(100, 100, 100, 0.7); border-radius: 5px; padding: 5px 12px; font-weight: bold; color: #e0e0e0;">15 objetos</span>
              </div>
              <p style="color: #c0c0c0; font-style: italic; font-size: 1rem;">Se te permite una semana libre al año con algunos permisos de viaje.</p>
              <div style="color: #b8b8b8; font-style: italic; border-left: 3px solid #7a7a7a; padding-left: 15px; margin-top: 10px;">Obtienes +1 estrés máximo, +1 KP, y +1 límite de desbordamiento de energía.</div>
            </div>
          </div>
          <!-- Nota general -->
          <div class="col-12 mt-4">
            <div style="background: rgba(130, 130, 130, 0.7); border-radius: 8px; padding: 15px; border: 2px solid #7a7a7a; font-style: italic; color: #e0e0e0; text-align: center;">
              <strong>La disponibilidad puede afectar las elecciones.</strong>
            </div>
          </div>
        </div>
      </section>

      <!-- POSESIONES (Ejemplo de tabla responsiva) -->
      <section class="mb-5 p-4" style="background: rgba(50, 50, 50, 0.85); border-radius: 10px; border: 2px solid #8a8a8a;">
        <div style="background: linear-gradient(to right, #6a6a6a, #8a8a8a); color: #d0d0d0; font-family: 'Times New Roman', serif; font-size: 1.5rem; padding: 15px 20px; margin: -25px -25px 20px -25px; border-radius: 8px 8px 0 0; border-bottom: 2px solid #7a7a7a; text-shadow: 2px 2px 0 #000;">
          POSESIONES
        </div>
        <p style="color: #c0c0c0; font-family: 'Permanent Marker', cursive; margin-bottom: 20px;">Permisos sancionados o no asociados para posesiones personales.</p>
        
        <div class="table-responsive" style="font-family: 'Permanent Marker', cursive;">
          <table class="table table-dark table-bordered table-hover align-middle" style="background: rgba(60, 60, 60, 0.7); border-color: #7a7a7a;">
            <thead style="background: rgba(100, 100, 100, 0.7); color: #d0d0d0;">
              <tr>
                <th>Código</th>
                <th>NOMBRE</th>
                <th>COSTO</th>
                <th>DESCRIPCIÓN</th>
              </tr>
            </thead>
            <tbody style="color: #e0e0e0; font-size: 0.95rem;">
              <tr>
                <td class="text-center">N</td>
                <td>TELÉFONO CELULAR</td>
                <td class="text-center">1</td>
                <td>Teléfono personal. Paga 3 objetos en su lugar por uno con más opciones y navegación por internet disponible.</td>
              </tr>
              <tr>
                <td class="text-center">N</td>
                <td>TARJETA DE EFECTIVO</td>
                <td class="text-center">1</td>
                <td>Tarjeta que funciona con la mayoría de las monedas con asignaciones pre financiadas. Nunca suficiente para comprar nada importante.</td>
              </tr>
              <tr>
                <td class="text-center">K</td>
                <td>KIT DE LIMPIEZA MENTAL</td>
                <td class="text-center">4</td>
                <td>Oficial. Lista oficial de exorcistas realizando tareas clericales o de investigación para personal senior de CAN.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

    </div>
  `;

  // --- Lógica del botón de regreso ---
  container.querySelector('#btn-volver').addEventListener('click', () => {
    navegar('menu');
  });

  return container;
}