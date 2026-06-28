import { navegar } from '../main.js';
import { setPersonajeActivo, limpiarPersonajeActivo } from '../store.js';

export function renderMenu() {
  const container = document.createElement('div');
  container.className = 'container text-center mt-5 pt-4';
  container.style.maxWidth = '1200px';

  container.innerHTML = `
    <div class="container text-center mt-5 pt-4">
      <h1 class="mb-4 text-white fw-bold" style="font-family: 'Bebas Neue', sans-serif; font-size: 3.5rem;">Menú JUAN-CON</h1>
      <p class="text-light mb-5">¿Qué quieres ver?</p>

      <!-- CONTENEDOR FLEX (Esto centra todo automáticamente) -->
      <div class="d-flex flex-wrap justify-content-center" style="gap: 25px; max-width: 1000px; margin: 0 auto;">
        
        <!-- Personaje -->
        <div class="card p-0 text-white cain-menu-card" id="btn-personaje" style="width: 250px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; border-radius: 12px; overflow: hidden;">
          <div style="height: 140px; background: rgba(0,0,0,0.2);">
            <img src="https://i.pinimg.com/564x/4b/3c/6e/4b3c6ea6d934278e63a863ed0377c08d.jpg" class="w-100 h-100" style="object-fit: cover; object-position: top;" alt="Personaje">
          </div>
          <div class="card-body p-3">
            <h5 class="card-title fw-bold" style="color: #ec407a; font-size: 1.1rem;">Personaje</h5>
            <p class="card-text text-light" style="font-size: 0.85rem; opacity: 0.8;">Editar hoja de personaje, habilidades y equipo.</p>
            <button class="btn w-100 mt-2 fw-bold" style="background: linear-gradient(90deg,#880e4f,#ec407a); color: white; border-radius: 20px; font-size: 0.9rem;">Abrir Personaje</button>
          </div>
        </div>

        <!-- Kit Expansión -->
        <div class="card p-0 text-white cain-menu-card" id="btn-expansion" style="width: 250px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; border-radius: 12px; overflow: hidden;">
          <div style="height: 140px; background: rgba(0,0,0,0.2);">
            <img src="https://i.pinimg.com/564x/6c/a0/0b/6ca00b659c25251ed31281fc7e8a97c2.jpg" class="w-100 h-100" style="object-fit: cover; object-position: top;" alt="Expansión">
          </div>
          <div class="card-body p-3">
            <h5 class="card-title fw-bold" style="color: #ec407a; font-size: 1.1rem;">Kit Expansión</h5>
            <p class="card-text text-light" style="font-size: 0.85rem; opacity: 0.8;">Ver kits, posesiones y suministros.</p>
            <button class="btn w-100 mt-2 fw-bold" style="background: linear-gradient(90deg,#880e4f,#ec407a); color: white; border-radius: 20px; font-size: 0.9rem;">Abrir Expansión</button>
          </div>
        </div>

        <!-- Categorías -->
        <div class="card p-0 text-white cain-menu-card" id="btn-categorias" style="width: 250px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; border-radius: 12px; overflow: hidden;">
          <div style="height: 140px; background: rgba(0,0,0,0.2);">
            <img src="https://i.pinimg.com/564x/d1/1d/15/d11d152a559ed5a452fc700ab25112fa.jpg" class="w-100 h-100" style="object-fit: cover; object-position: center;" alt="Categorías">
          </div>
          <div class="card-body p-3">
            <h5 class="card-title fw-bold" style="color: #ec407a; font-size: 1.1rem;">Categorías</h5>
            <p class="card-text text-light" style="font-size: 0.85rem; opacity: 0.8;">Información sobre categorías del sistema.</p>
            <button class="btn w-100 mt-2 fw-bold" style="background: linear-gradient(90deg,#880e4f,#ec407a); color: white; border-radius: 20px; font-size: 0.9rem;">Abrir Categorías</button>
          </div>
        </div>

        <!-- Red de Suministros -->
        <div class="card p-0 text-white cain-menu-card" id="btn-tienda" style="width: 250px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; border-radius: 12px; overflow: hidden;">
          <div style="height: 140px; background: rgba(0,0,0,0.2);">
            <!-- Imagen corregida -->
            <img src="https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?q=80&w=600&auto=format&fit=crop" class="w-100 h-100" style="object-fit: cover;" alt="Tienda">
          </div>
          <div class="card-body p-3">
            <h5 class="card-title fw-bold" style="color: #ec407a; font-size: 1.1rem;">Red de Suministros</h5>
            <p class="card-text text-light" style="font-size: 0.85rem; opacity: 0.8;">Gasta SCRIP o KP para adquirir equipo.</p>
            <button class="btn w-100 mt-2 fw-bold" style="background: linear-gradient(90deg,#880e4f,#ec407a); color: white; border-radius: 20px; font-size: 0.9rem;">Abrir Tienda</button>
          </div>
        </div>

        <!-- Bound Weapons -->
        <div class="card p-0 text-white cain-menu-card" id="btn-bound" style="width: 250px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; border-radius: 12px; overflow: hidden;">
          <div style="height: 140px; background: rgba(0,0,0,0.2);">
            <!-- Imagen corregida -->
            <img src="https://images.unsplash.com/photo-1583344604921-26ecbc4d2f09?q=80&w=600&auto=format&fit=crop" class="w-100 h-100" style="object-fit: cover;" alt="Bound Weapons">
          </div>
          <div class="card-body p-3">
            <h5 class="card-title fw-bold" style="color: #bc82ff; font-size: 1.1rem;">Bound Weapons</h5>
            <p class="card-text text-light" style="font-size: 0.85rem; opacity: 0.8;">Enhancement Board: Grace-Binding.</p>
            <button class="btn w-100 mt-2 fw-bold" style="background: linear-gradient(90deg,#5c27b0,#bc82ff); color: white; border-radius: 20px; font-size: 0.9rem;">Abrir Arsenal</button>
          </div>
        </div>

          <!-- Cursed Items -->
        <div class="card p-0 text-white cain-menu-card" id="btn-cursed" style="width: 250px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); cursor: pointer; border-radius: 12px; overflow: hidden;">
          <div style="height: 140px; background: rgba(0,0,0,0.2);">
            <img src="https://images.unsplash.com/photo-1603991276066-8799a41031b2?q=80&w=600&auto=format&fit=crop" class="w-100 h-100" style="object-fit: cover; object-position: center;" alt="Cursed Items">
          </div>
          <div class="card-body p-3">
            <h5 class="card-title fw-bold" style="color: #ff4444; font-size: 1.1rem;">Cursed Items</h5>
            <p class="card-text text-light" style="font-size: 0.85rem; opacity: 0.8;">Arsenal de ítems malditos de los pecados ejecutados.</p>
            <button class="btn w-100 mt-2 fw-bold" style="background: linear-gradient(90deg,#aa0000,#ff4444); color: white; border-radius: 20px; font-size: 0.9rem;">Abrir Cursed Items</button>
          </div>
        </div>

      </div>
    </div>
  


    <!-- SECCIÓN DE BASE DE DATOS (PERSONAJES GUARDADOS) -->
    <div class="mt-5 p-4 mx-auto" style="max-width: 800px; background: rgba(0,0,0,0.4); border-radius: 12px; border: 1px solid rgba(255,255,255,0.1);">
      <h3 class="mb-3" style="color: #ffd1f0; font-family: 'Anton', sans-serif;">Personajes Guardados</h3>
      <button id="btn-nuevo-personaje" class="btn btn-outline-light mb-3">Crear Nuevo Personaje</button>
      <div id="lista-personajes" class="list-group">
        <p class="text-white-50">Cargando base de datos...</p>
      </div>
    </div>
  `;

  // --- LÓGICA DEL MENÚ ---
  container.querySelector('#btn-personaje').addEventListener('click', () => {
    limpiarPersonajeActivo();
    navegar('personaje');
  });
  
  container.querySelector('#btn-nuevo-personaje').addEventListener('click', () => {
    limpiarPersonajeActivo();
    navegar('personaje');
  });
  container.querySelector('#btn-cursed').addEventListener('click', () => navegar('cursedItems'));
  container.querySelector('#btn-expansion').addEventListener('click', () => navegar('expansion'));
  container.querySelector('#btn-categorias').addEventListener('click', () => navegar('categorias'));
  container.querySelector('#btn-tienda').addEventListener('click', () => navegar('tienda'));
  container.querySelector('#btn-bound').addEventListener('click', () => navegar('boundWeapons'));

  // Efecto visual al pasar el ratón por las tarjetas
  const cards = container.querySelectorAll('.cain-menu-card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-6px)';
      card.style.boxShadow = '0 8px 24px rgba(236, 64, 122, 0.3)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
      card.style.boxShadow = 'none';
    });
  });

  // --- CARGA DE PERSONAJES DESDE SQLITE ---
  if (window.pywebview) {
    window.pywebview.api.obtener_personajes().then(respuesta => {
      const listaDiv = container.querySelector('#lista-personajes');
      listaDiv.innerHTML = ''; 

      if (respuesta.status === 'success' && respuesta.data.length > 0) {
        respuesta.data.forEach(pj => {
          const btn = document.createElement('button');
          btn.className = 'list-group-item list-group-item-action text-white mb-2 rounded';
          btn.style.background = 'rgba(156, 39, 176, 0.2)';
          btn.style.borderColor = '#ec407a';
          btn.innerHTML = `<h5 class="mb-1 fw-bold">${pj.nombre || 'Sin nombre'}</h5><small>${pj.faccion || 'Sin facción'}</small>`;
          
          btn.addEventListener('click', () => {
            window.pywebview.api.cargar_personaje(pj.id).then(resCompleta => {
              if(resCompleta.status === 'success') {
                setPersonajeActivo(pj.id, resCompleta.data);
                navegar('personaje');
              } else {
                alert("Error al cargar los datos del personaje.");
              }
            });
          });
          listaDiv.appendChild(btn);
        });
      } else {
        listaDiv.innerHTML = '<p class="text-white-50">No hay personajes guardados aún.</p>';
      }
    });
  } else {
    // Mensaje por si lo abres en el navegador web estándar
    container.querySelector('#lista-personajes').innerHTML = '<p class="text-white-50">Base de datos offline. Ejecuta la app nativa (main.py) para ver tus personajes.</p>';
  }

  return container;
}