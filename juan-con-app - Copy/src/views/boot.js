// src/views/boot.js
import { navegar } from '../main.js';

export function renderBoot() {
  const container = document.createElement('div');
  container.className = 'boot-sequence';
  
  // Estilos CRT y Terminal Hacker
  const style = document.createElement('style');
  style.innerHTML = `
    .boot-sequence {
      background-color: #050505;
      color: #39ff14;
      font-family: 'Courier New', Courier, monospace;
      height: 100vh;
      width: 100vw;
      padding: 50px;
      box-sizing: border-box;
      overflow: hidden;
      position: relative;
      display: flex;
      flex-direction: column;
      cursor: none; /* Oculta el mouse para más inmersión */
    }
    
    /* Efecto de monitor CRT (Scanlines) */
    .boot-sequence::after {
      content: " ";
      display: block;
      position: absolute;
      top: 0; left: 0; bottom: 0; right: 0;
      background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), 
                  linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
      z-index: 2;
      background-size: 100% 4px, 3px 100%;
      pointer-events: none;
    }

    .term-line {
      font-size: 1.2rem;
      margin-bottom: 12px;
      text-shadow: 0 0 5px rgba(57, 255, 20, 0.7);
      min-height: 1.5rem;
      font-weight: bold;
    }

    .cursor {
      display: inline-block;
      width: 12px;
      height: 1.2rem;
      background-color: #39ff14;
      animation: blink 1s step-end infinite;
      vertical-align: bottom;
      margin-left: 2px;
    }
    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
    
    .logo-container {
      display: none;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      flex-grow: 1;
      text-align: center;
    }
    
    /* CAIN ASCII Art */
    .cain-ascii {
      white-space: pre;
      font-weight: bold;
      font-size: 6px; /* Más pequeño para que quepa este mega diseño */
      line-height: 6px;
      margin-bottom: 20px;
      color: #39ff14;
      text-shadow: 0 0 5px rgba(57, 255, 20, 0.5);
    }
    @media (min-width: 768px) {
      .cain-ascii { 
        font-size: 9px; /* Tamaño seguro para escritorio */
        line-height: 9px; 
      }
    }
    
    .cain-motto {
      font-size: 1.2rem;
      letter-spacing: 6px;
      margin-bottom: 50px;
      text-shadow: 0 0 8px #39ff14;
    }
    
    .loading-text {
      font-size: 1.5rem;
      font-weight: bold;
    }
  `;
  container.appendChild(style);

  // Contenedores de texto
  const terminalDiv = document.createElement('div');
  terminalDiv.id = 'terminal-text';
  container.appendChild(terminalDiv);

  const logoDiv = document.createElement('div');
  logoDiv.className = 'logo-container';
  
  // Arte ASCII Maestro de CAIN
  logoDiv.innerHTML = `
    <div class="cain-ascii">
                                                                                                                         
                                                                                                                         
                                                                                                                         
                                                        ::::;.                                                           
                                                     .;:.    :;;;.                                                       
                                                    :+:;;   .=.  ;; .,;;:;;:                                             
                                                   =+--,+    X+::;-;=+,    ,--:                                          
                                                  :=:.,-,  ,-::+-::;;-.       ,--,                                       
                                                   +;,  ,;=,=:;;          :,.    :+                                      
                                            ,;;;;-x, .::,=+; =.,-;;::::;;X+;:     :-                                     
                                           ;::;: :+    .=  =  +      -.   .--      +.                                    
                                          :-      =, :;:   :- +. ::::=.    :=:=;;. .=                                    
                                         ,=:;=++.  x-.      X =::.   .=   ;: x.  +. +                                    
                                        -:.8+. ,+  +        -+:       +   +. =:  .X:;;                                   
                                       :;  8- :;-. +        --        =   .+  :==+;:=x                                   
                                       :x+=8X:,  ,=.       -:         =    .=        =-                                  
                                       .+;;,;;+:;:        =.         ;:     .x        ,+.                                
                                        +=::-;.          +.        ,-:       X        .:x:                               
                                       :;  :=           ;;       .-;    ;;;;;0+.     ,;  =                               
                                      ;-  ::X           ;:    .:;;    ;-    ;;.8;      :-=                               
                                     ;;  :8 x.         ,x,:;;;x.    .=.   :-:-:;=;::   .+                                
                                    ,-  ;x;  +      ,;;x+, ;,;,    ;;   ;;.-,   ;;     =                                 
                                    + :-.x   -,   ,-::;+.  +-;  .-=. .--,,+.          -.                                 
                                    X-, =,   -, :-::-,,+  :x,::::= :-;.,,+.          ,-                                  
                                   :=,;;    =:,-,.-,  =. ,8::.  .X-;,,:, X=.         x                                   
                                  .x.,     =.-; ;;   .= .=,   :-=;::;:,  +.:;;-.   ,-.                                   
                                  =.      =.=. -,    =.;;.:::;;,::;;:..  .-;,    :;,                                     
                                 ,=     ,;,=  -:   .X-=-;:,:,:::;;. ..         .-,                                       
                                 =;,::;=-,:. ,::;;;-....  ;,     .;--;.       -;                                         
                                 .,..   .,,:;;X.,-;,    .:..:,,.            ;-.                                          
                                              =:          ;;             .;:.                                            
                                               +:        ,:.---      .:;;:+                                              
                                                ==, ;;;--. ;; ;- .::;:.   x                                              
                                                -  :;;;;, :-   ;;         +                                              
                                                =  :;;;  ,=     ;:       ,=                                              
                                                =   ::  ,=       -:      ::                                              
                                                =   ,  ,=         -:     -,                                              
                                                =     ,+           =,    ;:                                              
                                                =    .=             +,    x.                                             
                                                =   .+               =,   ,;                                             
                                     .:-=-;.,.  :  .x.;;        .:::::x:  ,::::.    :::::.                               
                                   :8@8:.,;S@+     +.+@@+       .;X@@#;x. ,-S@@#=   :=#8:.                               
                                  +@@8     .0x    =.-8#@@-        -@@#  +   +SS@@8,   0;                                 
                                 ,@@@-      .,   =,;0.-@@@;       -@@#  .=  X8 =#@@x. 0;                                 
                                 :@@@=          =,,#+--0@@#.      -@@#   .+.=8  .X@@S;0;                                 
                                  8@@0      .= -: 0;....X@@8      -@@#    .==8    ;S@@@;                                 
                                   +S@S=:,;+8:;-:8S,.  .:#@@X,   .x@@#:.  .;S#-.   .X@@;                                 
                                     :-=+=-, ;+;====-,,-======;,;=======,,;=xX;;     :-.                                 
                                             ;=;;;;;;;;;;;;;;;;;;;;;;;;;;;;;-=                                           
                                              +,                            =,                                           
                                          .:   =.                          -:  ,;=                                       
                                          :;.+, +, ,                  .  .=x,++ :.                                       
                                                :X:+=,;,:,.:.   ,.,;. -=;x- ,                                            
                                                  =. .: ,,.;.:  ::,:.   -,                                               
                                                   +.                  -:                                                
                                                   .+.                -:                                                 
                                                     +.              ;:                                                  
                                                     .=.            -;                                                   
                                                      .+.          -:                                                    
                                                        =.        -:                                                     
                                                        .+.      -:                                                      
                                                          =.    ;:                                                       
                                                           +.  -:                                                        
                                                           .+.-:                                                         
                                                             -:                                                          
    </div>
    <div class="loading-text" id="loading-percent">1%</div>
  `;
  container.appendChild(logoDiv);

  // --- LÓGICA DE LA ANIMACIÓN HACKER ---
  const delay = (ms) => new Promise(res => setTimeout(res, ms));

  // Función para simular tecleo
  const typeText = async (text, speed = 25, isPassword = false) => {
    const line = document.createElement('div');
    line.className = 'term-line';
    terminalDiv.appendChild(line);
    
    // El cursor parpadeante que sigue al texto
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    
    for (let i = 0; i < text.length; i++) {
      line.textContent = isPassword ? line.textContent + '*' : line.textContent + text.charAt(i);
      line.appendChild(cursor); // Mueve el cursor al final
      await delay(speed + (Math.random() * 30)); // Ritmo de tecleo humano
    }
    
    // Quitar cursor al terminar la línea
    if (line.contains(cursor)) {
      line.removeChild(cursor);
    }
    return line;
  };

  // La secuencia exacta de tu imagen
  const runBootSequence = async () => {
    await delay(800);
    await typeText("C:/USERS/ADMINSYSTEM>");
    await delay(500);
    
    await typeText("/CHECKING CLEARANCE>_");
    await delay(900);
    
    await typeText("/CLEARANCE APPROVED. WELCOME [USER: JUAN]");
    await delay(700);
    
    await typeText(">ENTER PASSWORD");
    await delay(400);
    
    // Contraseña escribiéndose lentamente
    const passContainer = document.createElement('div');
    passContainer.className = 'term-line';
    passContainer.textContent = ">_ ";
    terminalDiv.appendChild(passContainer);
    await delay(500);
    await typeText("CASTLENETWORK", 80, true); 
    
    await delay(600);
    const accepted = await typeText("> PASSWORD ACCEPTED");
    
    // Pequeño parpadeo de éxito
    accepted.style.color = "#ffffff";
    await delay(150);
    accepted.style.color = "#39ff14";

    await delay(1200);
    
    // Limpiar consola y mostrar el logo
    terminalDiv.style.display = 'none';
    logoDiv.style.display = 'flex';

    // Animar el porcentaje de 1% a 100%
    const percentDiv = container.querySelector('#loading-percent');
    let progress = 1;
    while (progress < 100) {
      progress += Math.floor(Math.random() * 8) + 1; // Saltos aleatorios
      if (progress > 100) progress = 100;
      percentDiv.textContent = progress + "%";
      await delay(Math.random() * 150 + 30); // Se traba un poco como cargando de verdad
    }
    
    await delay(600);
    
    // Termina la secuencia: Navegar al menú (Escritorio OS)
    navegar('menu');
  };

  // Iniciar la magia
  setTimeout(runBootSequence, 200);

  return container;
}