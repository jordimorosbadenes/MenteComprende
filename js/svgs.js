/**
 * MenteComprende - Biblioteca de SVGs
 * 
 * Para añadir un nuevo SVG:
 * 1. Añadir una entrada al objeto SVG_LIBRARY con el id como clave
 * 2. El SVG debe usar viewBox para ser escalable
 * 3. Usar colores brillantes y formas claras para que sean fácilmente reconocibles
 * 4. Referenciar el id en data.js (draggableId o targetId)
 */

const SVG_LIBRARY = {

  // ============================================
  // ACTIVIDAD: ÓRDENES SENCILLAS
  // ============================================

  // --- Camiseta (draggable) ---
  camiseta: `
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <!-- Cuerda de tender -->
      <line x1="0" y1="12" x2="120" y2="12" stroke="#8B6914" stroke-width="3"/>
      <!-- Pinzas -->
      <polygon points="38,6 42,6 44,18 36,18" fill="#D2691E"/>
      <polygon points="76,6 80,6 82,18 74,18" fill="#D2691E"/>
      <!-- Camiseta -->
      <path d="M30,18 L18,38 L34,44 L34,100 L86,100 L86,44 L102,38 L90,18 L74,28 L68,22 L52,22 L46,28 Z"
            fill="#FF6B6B" stroke="#D94444" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Cuello -->
      <path d="M52,22 Q60,30 68,22" fill="none" stroke="#D94444" stroke-width="2"/>
    </svg>
  `,

  // --- Armario (target) ---
  armario: `
    <svg viewBox="0 0 160 180" xmlns="http://www.w3.org/2000/svg">
      <!-- Cuerpo del armario -->
      <rect x="15" y="8" width="130" height="160" rx="4" fill="#C8A26A" stroke="#8B6914" stroke-width="3"/>
      <!-- Interior -->
      <rect x="22" y="14" width="116" height="148" rx="2" fill="#F5DEB3"/>
      <!-- Estante -->
      <rect x="22" y="70" width="116" height="5" fill="#D2B48C" stroke="#8B6914" stroke-width="1"/>
      <!-- Barra para perchas -->
      <line x1="35" y1="35" x2="125" y2="35" stroke="#8B6914" stroke-width="4" stroke-linecap="round"/>
      <!-- Percha -->
      <path d="M80,35 L80,42 M68,42 L80,42 L92,42" fill="none" stroke="#888" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Puerta izquierda (abierta) -->
      <path d="M22,14 L6,20 L6,156 L22,162" fill="#D2B48C" stroke="#8B6914" stroke-width="2"/>
      <!-- Puerta derecha (abierta) -->
      <path d="M138,14 L154,20 L154,156 L138,162" fill="#D2B48C" stroke="#8B6914" stroke-width="2"/>
      <!-- Tiradores -->
      <circle cx="10" cy="88" r="4" fill="#FFD700" stroke="#DAA520" stroke-width="1.5"/>
      <circle cx="150" cy="88" r="4" fill="#FFD700" stroke="#DAA520" stroke-width="1.5"/>
      <!-- Patas -->
      <rect x="18" y="168" width="12" height="8" rx="2" fill="#8B6914"/>
      <rect x="130" y="168" width="12" height="8" rx="2" fill="#8B6914"/>
    </svg>
  `,

  // --- Vaso (draggable) ---
  vaso: `
    <svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
      <!-- Vaso -->
      <path d="M25,15 L30,105 L70,105 L75,15 Z" fill="#B3E5FC" stroke="#0288D1" stroke-width="2.5" opacity="0.85"/>
      <!-- Borde superior -->
      <ellipse cx="50" cy="15" rx="25" ry="5" fill="#E1F5FE" stroke="#0288D1" stroke-width="2"/>
      <!-- Agua -->
      <path d="M30,45 L33,95 L67,95 L70,45 Z" fill="#4FC3F7" opacity="0.5"/>
      <!-- Reflejo -->
      <path d="M35,25 L35,75" stroke="white" stroke-width="3" opacity="0.5" stroke-linecap="round"/>
    </svg>
  `,

  // --- Mesa (target) ---
  mesa: `
    <svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">
      <!-- Superficie de la mesa -->
      <rect x="10" y="40" width="160" height="14" rx="3" fill="#C8A26A" stroke="#8B6914" stroke-width="2.5"/>
      <!-- Borde frontal -->
      <rect x="10" y="50" width="160" height="6" rx="2" fill="#B8925A" stroke="#8B6914" stroke-width="1"/>
      <!-- Pata izquierda delantera -->
      <rect x="20" y="56" width="10" height="75" rx="2" fill="#C8A26A" stroke="#8B6914" stroke-width="2"/>
      <!-- Pata derecha delantera -->
      <rect x="150" y="56" width="10" height="75" rx="2" fill="#C8A26A" stroke="#8B6914" stroke-width="2"/>
      <!-- Pata izquierda trasera -->
      <rect x="35" y="56" width="8" height="70" rx="2" fill="#B8925A" stroke="#8B6914" stroke-width="1.5"/>
      <!-- Pata derecha trasera -->
      <rect x="137" y="56" width="8" height="70" rx="2" fill="#B8925A" stroke="#8B6914" stroke-width="1.5"/>
    </svg>
  `,

  // --- Peluche / Oso de peluche (draggable) ---
  peluche: `
    <svg viewBox="0 0 110 120" xmlns="http://www.w3.org/2000/svg">
      <!-- Orejas -->
      <circle cx="28" cy="22" r="16" fill="#D2A679" stroke="#A0764A" stroke-width="2"/>
      <circle cx="28" cy="22" r="9" fill="#F0C8A0"/>
      <circle cx="82" cy="22" r="16" fill="#D2A679" stroke="#A0764A" stroke-width="2"/>
      <circle cx="82" cy="22" r="9" fill="#F0C8A0"/>
      <!-- Cabeza -->
      <circle cx="55" cy="38" r="28" fill="#D2A679" stroke="#A0764A" stroke-width="2.5"/>
      <!-- Ojos -->
      <circle cx="43" cy="34" r="4" fill="#333"/>
      <circle cx="67" cy="34" r="4" fill="#333"/>
      <circle cx="44" cy="32" r="1.5" fill="white"/>
      <circle cx="68" cy="32" r="1.5" fill="white"/>
      <!-- Hocico -->
      <ellipse cx="55" cy="45" rx="10" ry="7" fill="#F0C8A0"/>
      <circle cx="55" cy="42" r="3" fill="#333"/>
      <!-- Boca -->
      <path d="M51,47 Q55,52 59,47" fill="none" stroke="#333" stroke-width="1.5"/>
      <!-- Cuerpo -->
      <ellipse cx="55" cy="85" rx="26" ry="28" fill="#D2A679" stroke="#A0764A" stroke-width="2.5"/>
      <!-- Barriga -->
      <ellipse cx="55" cy="85" rx="16" ry="18" fill="#F0C8A0"/>
      <!-- Brazos -->
      <ellipse cx="22" cy="78" rx="10" ry="16" fill="#D2A679" stroke="#A0764A" stroke-width="2" transform="rotate(-15,22,78)"/>
      <ellipse cx="88" cy="78" rx="10" ry="16" fill="#D2A679" stroke="#A0764A" stroke-width="2" transform="rotate(15,88,78)"/>
      <!-- Patas -->
      <ellipse cx="38" cy="110" rx="12" ry="8" fill="#D2A679" stroke="#A0764A" stroke-width="2"/>
      <ellipse cx="72" cy="110" rx="12" ry="8" fill="#D2A679" stroke="#A0764A" stroke-width="2"/>
    </svg>
  `,

  // --- Caja (target) ---
  caja: `
    <svg viewBox="0 0 160 140" xmlns="http://www.w3.org/2000/svg">
      <!-- Caja abierta -->
      <!-- Lado trasero -->
      <rect x="20" y="30" width="120" height="90" rx="3" fill="#D4A24E" stroke="#A07830" stroke-width="2.5"/>
      <!-- Interior visible -->
      <rect x="25" y="35" width="110" height="80" fill="#E8C878"/>
      <!-- Solapa izquierda abierta -->
      <path d="M20,30 L5,15 L65,15 L80,30" fill="#DEB05E" stroke="#A07830" stroke-width="2"/>
      <!-- Solapa derecha abierta -->
      <path d="M80,30 L95,15 L155,15 L140,30" fill="#C89A48" stroke="#A07830" stroke-width="2"/>
      <!-- Lado frontal borde -->
      <line x1="20" y1="120" x2="140" y2="120" stroke="#A07830" stroke-width="3"/>
      <!-- Cinta decorativa -->
      <rect x="75" y="30" width="10" height="90" fill="#E87E38" opacity="0.6"/>
    </svg>
  `,

  // --- Zapato (draggable) ---
  zapato: `
    <svg viewBox="0 0 130 90" xmlns="http://www.w3.org/2000/svg">
      <!-- Suela -->
      <path d="M15,70 Q5,70 5,62 L5,58 Q5,52 15,50 L95,42 Q125,38 125,50 L125,62 Q125,70 115,70 Z"
            fill="#333" stroke="#222" stroke-width="2"/>
      <!-- Cuerpo del zapato -->
      <path d="M18,52 L18,28 Q18,15 35,15 L65,15 Q78,15 78,25 L95,42 Q100,40 105,42 Q115,45 115,52 L115,58 Q115,62 105,62 L18,62 Z"
            fill="#5B8DEF" stroke="#3A6BD4" stroke-width="2.5"/>
      <!-- Lengüeta -->
      <path d="M40,15 L35,5 Q50,0 65,5 L60,15" fill="#6B9DFF" stroke="#3A6BD4" stroke-width="1.5"/>
      <!-- Cordones -->
      <line x1="42" y1="18" x2="58" y2="18" stroke="white" stroke-width="2"/>
      <line x1="40" y1="25" x2="60" y2="25" stroke="white" stroke-width="2"/>
      <line x1="42" y1="32" x2="62" y2="30" stroke="white" stroke-width="2"/>
      <!-- Detalle suela -->
      <path d="M20,65 L110,65" stroke="#555" stroke-width="1" stroke-dasharray="4,3"/>
      <!-- Puntera -->
      <path d="M95,42 Q110,42 115,50" fill="none" stroke="#3A6BD4" stroke-width="2"/>
    </svg>
  `,

  // --- Alfombra (target) ---
  alfombra: `
    <svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
      <!-- Sombra -->
      <ellipse cx="100" cy="110" rx="95" ry="8" fill="#00000015"/>
      <!-- Alfombra base -->
      <rect x="10" y="20" width="180" height="85" rx="4" fill="#E85D3A" stroke="#C44422" stroke-width="2.5"/>
      <!-- Borde decorativo -->
      <rect x="18" y="28" width="164" height="69" rx="3" fill="none" stroke="#FFD54F" stroke-width="3"/>
      <!-- Patrón central -->
      <rect x="30" y="40" width="140" height="45" rx="2" fill="none" stroke="#FFD54F" stroke-width="1.5"/>
      <!-- Rombos decorativos -->
      <polygon points="100,45 115,62 100,79 85,62" fill="#FFD54F" opacity="0.4"/>
      <polygon points="55,50 65,62 55,74 45,62" fill="#FFD54F" opacity="0.3"/>
      <polygon points="145,50 155,62 145,74 135,62" fill="#FFD54F" opacity="0.3"/>
      <!-- Flecos izquierda -->
      <line x1="15" y1="105" x2="15" y2="115" stroke="#E85D3A" stroke-width="2"/>
      <line x1="25" y1="105" x2="25" y2="115" stroke="#E85D3A" stroke-width="2"/>
      <line x1="35" y1="105" x2="35" y2="115" stroke="#E85D3A" stroke-width="2"/>
      <line x1="45" y1="105" x2="45" y2="115" stroke="#E85D3A" stroke-width="2"/>
      <line x1="55" y1="105" x2="55" y2="115" stroke="#E85D3A" stroke-width="2"/>
      <line x1="65" y1="105" x2="65" y2="115" stroke="#E85D3A" stroke-width="2"/>
      <line x1="75" y1="105" x2="75" y2="115" stroke="#E85D3A" stroke-width="2"/>
      <line x1="85" y1="105" x2="85" y2="115" stroke="#E85D3A" stroke-width="2"/>
      <line x1="95" y1="105" x2="95" y2="115" stroke="#E85D3A" stroke-width="2"/>
      <line x1="105" y1="105" x2="105" y2="115" stroke="#E85D3A" stroke-width="2"/>
      <line x1="115" y1="105" x2="115" y2="115" stroke="#E85D3A" stroke-width="2"/>
      <line x1="125" y1="105" x2="125" y2="115" stroke="#E85D3A" stroke-width="2"/>
      <line x1="135" y1="105" x2="135" y2="115" stroke="#E85D3A" stroke-width="2"/>
      <line x1="145" y1="105" x2="145" y2="115" stroke="#E85D3A" stroke-width="2"/>
      <line x1="155" y1="105" x2="155" y2="115" stroke="#E85D3A" stroke-width="2"/>
      <line x1="165" y1="105" x2="165" y2="115" stroke="#E85D3A" stroke-width="2"/>
      <line x1="175" y1="105" x2="175" y2="115" stroke="#E85D3A" stroke-width="2"/>
      <line x1="185" y1="105" x2="185" y2="115" stroke="#E85D3A" stroke-width="2"/>
    </svg>
  `,

  // --- Manzana (draggable) ---
  manzana: `
    <svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg">
      <!-- Sombra -->
      <ellipse cx="50" cy="105" rx="30" ry="5" fill="#00000015"/>
      <!-- Cuerpo de la manzana -->
      <path d="M50,30 Q20,30 15,60 Q10,90 35,100 Q50,105 50,100 Q50,105 65,100 Q90,90 85,60 Q80,30 50,30 Z"
            fill="#E53935" stroke="#C62828" stroke-width="2"/>
      <!-- Reflejo -->
      <path d="M35,45 Q30,60 35,70" fill="none" stroke="#FF8A80" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
      <!-- Hendidura superior -->
      <path d="M45,32 Q50,38 55,32" fill="none" stroke="#C62828" stroke-width="1.5"/>
      <!-- Tallo -->
      <path d="M50,30 Q52,18 48,10" fill="none" stroke="#5D4037" stroke-width="3" stroke-linecap="round"/>
      <!-- Hoja -->
      <path d="M48,15 Q60,8 68,14 Q60,16 48,15 Z" fill="#4CAF50" stroke="#388E3C" stroke-width="1"/>
    </svg>
  `,

  // --- Bol (target) ---
  bol: `
    <svg viewBox="0 0 160 110" xmlns="http://www.w3.org/2000/svg">
      <!-- Sombra -->
      <ellipse cx="80" cy="105" rx="55" ry="5" fill="#00000015"/>
      <!-- Cuerpo del bol -->
      <path d="M10,35 Q10,95 80,95 Q150,95 150,35 Z"
            fill="#7E57C2" stroke="#5E35B1" stroke-width="3"/>
      <!-- Borde superior -->
      <ellipse cx="80" cy="35" rx="70" ry="12" fill="#9575CD" stroke="#5E35B1" stroke-width="2.5"/>
      <!-- Interior -->
      <ellipse cx="80" cy="35" rx="60" ry="8" fill="#EDE7F6"/>
      <!-- Decoración -->
      <path d="M25,55 Q80,75 135,55" fill="none" stroke="#FFD54F" stroke-width="2.5" opacity="0.6"/>
      <path d="M30,70 Q80,88 130,70" fill="none" stroke="#FFD54F" stroke-width="2" opacity="0.4"/>
    </svg>
  `
};
