/**
 * MenteComprende - Datos de actividades
 * 
 * Para añadir una nueva actividad:
 * 1. Añadir un objeto al array ACTIVITIES con id único, título, descripción, icono, color
 * 2. Añadir los items con: instruction, draggableId, targetId, feedback
 * 3. Asegurarse de que los SVGs correspondientes existen en svgs.js
 * 4. Poner available: true cuando la actividad esté lista
 * 
 * Para añadir un nuevo ítem a una actividad existente:
 * 1. Añadir el objeto item al array items de la actividad
 * 2. Asegurarse de que los SVGs del draggable y target existen en svgs.js
 */

const ACTIVITIES = [
  {
    id: "ordenes-sencillas",
    title: "Órdenes Sencillas",
    description: "Arrastra los objetos al lugar correcto siguiendo las instrucciones",
    icon: "🎯",
    color: "#4CAF50",
    available: true,
    items: [
      {
        instruction: "Arrastra la camiseta y colócala dentro del armario.",
        draggableId: "camiseta",
        draggableLabel: "Camiseta",
        targetId: "armario",
        targetLabel: "Armario",
        feedback: "¡Muy bien! Has guardado la camiseta en el armario. Guardar la ropa ordenada es muy importante."
      },
      {
        instruction: "Arrastra el vaso y ponlo encima de la mesa.",
        draggableId: "vaso",
        draggableLabel: "Vaso",
        targetId: "mesa",
        targetLabel: "Mesa",
        feedback: "¡Genial! Has puesto el vaso sobre la mesa. Así podemos beber agua cuando tengamos sed."
      },
      {
        instruction: "Arrastra el peluche y colócalo dentro de la caja.",
        draggableId: "peluche",
        draggableLabel: "Peluche",
        targetId: "caja",
        targetLabel: "Caja",
        feedback: "¡Fantástico! Has guardado el peluche en la caja. Recoger los juguetes mantiene todo en orden."
      },
      {
        instruction: "Arrastra el zapato y déjalo encima de la alfombra.",
        draggableId: "zapato",
        draggableLabel: "Zapato",
        targetId: "alfombra",
        targetLabel: "Alfombra",
        feedback: "¡Excelente! Has dejado el zapato en la alfombra. Dejar los zapatos en su sitio es una buena costumbre."
      },
      {
        instruction: "Arrastra la manzana y ponla dentro del bol.",
        draggableId: "manzana",
        draggableLabel: "Manzana",
        targetId: "bol",
        targetLabel: "Bol",
        feedback: "¡Bravo! Has puesto la manzana en el bol. La fruta es un alimento muy saludable."
      }
    ]
  },
  {
    id: "colores",
    title: "Los Colores",
    description: "Aprende y practica los colores",
    icon: "🎨",
    color: "#FF9800",
    available: false,
    items: []
  },
  {
    id: "animales",
    title: "Los Animales",
    description: "Conoce diferentes animales y sus sonidos",
    icon: "🐾",
    color: "#2196F3",
    available: false,
    items: []
  },
  {
    id: "cuerpo",
    title: "Partes del Cuerpo",
    description: "Identifica las partes del cuerpo humano",
    icon: "🧍",
    color: "#9C27B0",
    available: false,
    items: []
  },
  {
    id: "alimentos",
    title: "Los Alimentos",
    description: "Descubre diferentes alimentos saludables",
    icon: "🍎",
    color: "#F44336",
    available: false,
    items: []
  }
];
