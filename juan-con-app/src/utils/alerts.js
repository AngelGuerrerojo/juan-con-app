// src/utils/alerts.js

export function mostrarAlerta(titulo, mensaje, tipo = 'normal') {
  // Crear el fondo oscuro con desenfoque
  const overlay = document.createElement('div');
  overlay.style.position = 'fixed';
  overlay.style.top = '0';
  overlay.style.left = '0';
  overlay.style.width = '100%';
  overlay.style.height = '100%';
  overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
  overlay.style.backdropFilter = 'blur(5px)';
  overlay.style.display = 'flex';
  overlay.style.justifyContent = 'center';
  overlay.style.alignItems = 'center';
  overlay.style.zIndex = '9999';
  overlay.style.opacity = '0';
  overlay.style.transition = 'opacity 0.3s ease';

  // Configurar colores según el tipo de alerta (error o éxito)
  const colorBorde = tipo === 'error' ? '#ff1744' : '#ec407a';
  const colorTitulo = tipo === 'error' ? '#ff8a80' : '#f8bbd0';

  // Crear la caja del modal
  const modal = document.createElement('div');
  modal.style.background = 'linear-gradient(to bottom, #4a148c, #120024)';
  modal.style.border = `2px solid ${colorBorde}`;
  modal.style.borderRadius = '15px';
  modal.style.padding = '0';
  modal.style.width = '90%';
  modal.style.maxWidth = '450px';
  modal.style.boxShadow = `0 0 30px rgba(${tipo === 'error' ? '255, 23, 68' : '236, 64, 122'}, 0.5)`;
  modal.style.transform = 'translateY(-50px) scale(0.9)';
  modal.style.transition = 'all 0.3s ease';
  modal.style.overflow = 'hidden';
  modal.style.textAlign = 'center';

  // Cabecera del modal
  const header = document.createElement('div');
  header.style.background = `linear-gradient(to right, #9c27b0, ${tipo === 'error' ? '#d50000' : '#6a1b9a'})`;
  header.style.padding = '15px 20px';
  header.style.borderBottom = `2px solid ${colorBorde}`;
  
  const title = document.createElement('h3');
  title.textContent = titulo;
  title.style.color = colorTitulo;
  title.style.margin = '0';
  title.style.fontFamily = "'Anton', sans-serif";
  title.style.letterSpacing = '1px';
  title.style.textShadow = '2px 2px 0 #000';
  header.appendChild(title);

  // Cuerpo del modal
  const body = document.createElement('div');
  body.style.padding = '25px 20px';
  body.style.color = '#fff';
  body.style.fontFamily = "'Montserrat', sans-serif";
  body.style.fontSize = '1.1rem';
  body.textContent = mensaje;

  // Pie y botón
  const footer = document.createElement('div');
  footer.style.padding = '15px 20px';
  footer.style.borderTop = '1px solid #9c27b0';
  
  const btn = document.createElement('button');
  btn.textContent = 'ENTENDIDO';
  btn.style.background = `linear-gradient(to bottom, ${colorBorde}, #9c27b0)`;
  btn.style.border = `2px solid ${colorTitulo}`;
  btn.style.color = colorTitulo;
  btn.style.fontFamily = "'Bebas Neue', sans-serif";
  btn.style.fontSize = '1.2rem';
  btn.style.letterSpacing = '1px';
  btn.style.padding = '8px 25px';
  btn.style.borderRadius = '20px';
  btn.style.cursor = 'pointer';
  btn.style.textShadow = '1px 1px 0 #000';
  
  // Efectos hover del botón
  btn.addEventListener('mouseenter', () => {
    btn.style.transform = 'scale(1.05)';
    btn.style.boxShadow = `0 0 15px ${colorTitulo}`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'scale(1)';
    btn.style.boxShadow = 'none';
  });

  // Lógica para cerrar con animación
  const cerrarModal = () => {
    overlay.style.opacity = '0';
    modal.style.transform = 'translateY(-50px) scale(0.9)';
    setTimeout(() => {
      if (document.body.contains(overlay)) {
        document.body.removeChild(overlay);
      }
    }, 300);
  };
  
  btn.addEventListener('click', cerrarModal);

  // Ensamblar
  footer.appendChild(btn);
  modal.appendChild(header);
  modal.appendChild(body);
  modal.appendChild(footer);
  overlay.appendChild(modal);
  
  document.body.appendChild(overlay);

  // Activar la animación de entrada
  requestAnimationFrame(() => {
    overlay.style.opacity = '1';
    modal.style.transform = 'translateY(0) scale(1)';
  });
}