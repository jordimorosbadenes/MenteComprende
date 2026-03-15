/**
 * MenteComprende - Lógica de la actividad interactiva
 * Gestiona drag & drop, pistas, recompensas y navegación entre ítems
 */

(function () {
  'use strict';

  // === Estado ===
  let activity = null;
  let currentItemIndex = 0;
  let isDragging = false;
  let dragOffsetX = 0;
  let dragOffsetY = 0;
  let originalRect = null;
  let hintTimer1 = null;
  let hintTimer2 = null;
  let itemCompleted = false;

  // Tiempos de pista (ms)
  const HINT_DELAY_1 = 10000;  // Parpadeo del draggable
  const HINT_DELAY_2 = 20000; // Parpadeo del target

  // === Elementos DOM ===
  const headerTitle = document.getElementById('header-title');
  const progressFill = document.getElementById('progress-fill');
  const instructionText = document.getElementById('instruction-text');
  const itemCounter = document.getElementById('item-counter');
  const gameArea = document.getElementById('game-area');
  const draggableEl = document.getElementById('draggable');
  const draggableLabel = document.getElementById('draggable-label');
  const dropTarget = document.getElementById('drop-target');
  const targetLabel = document.getElementById('target-label');
  const rewardOverlay = document.getElementById('reward-overlay');
  const rewardFeedback = document.getElementById('reward-feedback');
  const nextButton = document.getElementById('next-button');
  const completedOverlay = document.getElementById('completed-overlay');
  const confettiContainer = document.getElementById('confetti-container');

  // === Inicialización ===
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    const params = new URLSearchParams(window.location.search);
    const activityId = params.get('id');

    activity = ACTIVITIES.find(function (a) { return a.id === activityId; });

    if (!activity || !activity.available) {
      window.location.href = 'index.html';
      return;
    }

    headerTitle.textContent = activity.title;
    document.title = 'MenteComprende - ' + activity.title;

    // Cargar progreso
    var progress = loadProgress(activity.id);
    currentItemIndex = progress ? progress.current : 0;

    // Si ya completó todos los ítems, empezar de nuevo
    if (currentItemIndex >= activity.items.length) {
      currentItemIndex = 0;
    }

    renderItem();
    setupEvents();
  }

  // === Renderizar ítem actual ===
  function renderItem() {
    var item = activity.items[currentItemIndex];

    // Instrucción
    instructionText.textContent = item.instruction;
    itemCounter.textContent = 'Ítem ' + (currentItemIndex + 1) + ' de ' + activity.items.length;

    // Progreso
    var pct = (currentItemIndex / activity.items.length) * 100;
    progressFill.style.width = pct + '%';

    // SVGs
    draggableEl.innerHTML = SVG_LIBRARY[item.draggableId] || '';
    dropTarget.innerHTML = SVG_LIBRARY[item.targetId] || '';

    // Labels
    draggableLabel.textContent = item.draggableLabel;
    targetLabel.textContent = item.targetLabel;

    // Reset estados
    draggableEl.classList.remove('dragging', 'hint-active', 'hidden');
    dropTarget.classList.remove('drag-over', 'success', 'hint-target-active');
    draggableEl.style.position = '';
    draggableEl.style.left = '';
    draggableEl.style.top = '';
    draggableEl.style.transform = '';
    itemCompleted = false;

    // Ocultar overlays
    rewardOverlay.classList.remove('visible');
    completedOverlay.classList.remove('visible');

    // Iniciar pistas
    startHintTimers();
  }

  // === Configurar eventos de drag & drop ===
  function setupEvents() {
    draggableEl.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('pointermove', onPointerMove);
    document.addEventListener('pointerup', onPointerUp);

    nextButton.addEventListener('click', onNextClick);
  }

  function onPointerDown(e) {
    if (itemCompleted) return;

    e.preventDefault();
    isDragging = true;

    // Capturar pointer
    draggableEl.setPointerCapture(e.pointerId);

    // Guardar posición original
    originalRect = draggableEl.getBoundingClientRect();

    // Calcular offset del click respecto al elemento
    dragOffsetX = e.clientX - originalRect.left;
    dragOffsetY = e.clientY - originalRect.top;

    // Cambiar a position fixed para mover libremente
    draggableEl.style.position = 'fixed';
    draggableEl.style.left = originalRect.left + 'px';
    draggableEl.style.top = originalRect.top + 'px';
    draggableEl.style.width = originalRect.width + 'px';
    draggableEl.style.height = originalRect.height + 'px';
    draggableEl.classList.add('dragging');

    // Limpiar pistas
    clearHintTimers();
    draggableEl.classList.remove('hint-active');
    dropTarget.classList.remove('hint-target-active');
  }

  function onPointerMove(e) {
    if (!isDragging) return;
    e.preventDefault();

    var x = e.clientX - dragOffsetX;
    var y = e.clientY - dragOffsetY;

    draggableEl.style.left = x + 'px';
    draggableEl.style.top = y + 'px';

    // Verificar si está sobre el target
    var targetRect = dropTarget.getBoundingClientRect();
    var dragRect = draggableEl.getBoundingClientRect();

    if (isOverlapping(dragRect, targetRect)) {
      dropTarget.classList.add('drag-over');
    } else {
      dropTarget.classList.remove('drag-over');
    }
  }

  function onPointerUp(e) {
    if (!isDragging) return;
    isDragging = false;

    draggableEl.classList.remove('dragging');
    draggableEl.releasePointerCapture(e.pointerId);

    var targetRect = dropTarget.getBoundingClientRect();
    var dragRect = draggableEl.getBoundingClientRect();

    if (isOverlapping(dragRect, targetRect)) {
      onSuccessfulDrop();
    } else {
      returnToOriginal();
      startHintTimers();
    }

    dropTarget.classList.remove('drag-over');
  }

  // === Detección de superposición ===
  function isOverlapping(rect1, rect2) {
    var overlapX = Math.max(0, Math.min(rect1.right, rect2.right) - Math.max(rect1.left, rect2.left));
    var overlapY = Math.max(0, Math.min(rect1.bottom, rect2.bottom) - Math.max(rect1.top, rect2.top));
    var overlapArea = overlapX * overlapY;
    var dragArea = rect1.width * rect1.height;
    return dragArea > 0 && overlapArea > dragArea * 0.25;
  }

  // === Drop exitoso ===
  function onSuccessfulDrop() {
    itemCompleted = true;
    clearHintTimers();

    var item = activity.items[currentItemIndex];

    // Animar elemento al centro del target
    var targetRect = dropTarget.getBoundingClientRect();
    var centerX = targetRect.left + (targetRect.width - originalRect.width) / 2;
    var centerY = targetRect.top + (targetRect.height - originalRect.height) / 2;

    draggableEl.style.transition = 'left 0.3s ease, top 0.3s ease, transform 0.3s ease';
    draggableEl.style.left = centerX + 'px';
    draggableEl.style.top = centerY + 'px';
    draggableEl.style.transform = 'scale(0.7)';

    dropTarget.classList.add('success');

    // Guardar progreso
    saveItemCompleted(activity.id, currentItemIndex);

    // Mostrar recompensa tras animación
    setTimeout(function () {
      showReward(item.feedback);
    }, 600);
  }

  // === Volver a posición original ===
  function returnToOriginal() {
    if (!originalRect) return;

    draggableEl.style.transition = 'left 0.4s ease, top 0.4s ease';
    draggableEl.style.left = originalRect.left + 'px';
    draggableEl.style.top = originalRect.top + 'px';

    setTimeout(function () {
      draggableEl.style.transition = '';
      draggableEl.style.position = '';
      draggableEl.style.left = '';
      draggableEl.style.top = '';
      draggableEl.style.width = '';
      draggableEl.style.height = '';
    }, 450);
  }

  // === Pistas (hints) ===
  function startHintTimers() {
    clearHintTimers();

    hintTimer1 = setTimeout(function () {
      if (!itemCompleted) {
        draggableEl.classList.add('hint-active');
      }
    }, HINT_DELAY_1);

    hintTimer2 = setTimeout(function () {
      if (!itemCompleted) {
        dropTarget.classList.add('hint-target-active');
      }
    }, HINT_DELAY_2);
  }

  function clearHintTimers() {
    if (hintTimer1) { clearTimeout(hintTimer1); hintTimer1 = null; }
    if (hintTimer2) { clearTimeout(hintTimer2); hintTimer2 = null; }
  }

  // === Recompensa ===
  function showReward(feedback) {
    rewardFeedback.textContent = feedback;
    rewardOverlay.classList.add('visible');
    spawnConfetti();

    // Cambiar texto del botón si es el último ítem
    if (currentItemIndex >= activity.items.length - 1) {
      nextButton.innerHTML = 'Terminar <span class="arrow">🏆</span>';
    } else {
      nextButton.innerHTML = 'Siguiente <span class="arrow">→</span>';
    }
  }

  // === Siguiente ítem ===
  function onNextClick() {
    currentItemIndex++;

    if (currentItemIndex >= activity.items.length) {
      // Actividad completada
      rewardOverlay.classList.remove('visible');
      completedOverlay.classList.add('visible');
      progressFill.style.width = '100%';
      spawnConfetti();
    } else {
      renderItem();
    }
  }

  // === Confeti ===
  function spawnConfetti() {
    var colors = ['#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF', '#FF6B9D', '#C898FF'];
    var count = 40;

    for (var i = 0; i < count; i++) {
      (function (index) {
        setTimeout(function () {
          var piece = document.createElement('div');
          piece.className = 'confetti-piece';
          piece.style.left = Math.random() * 100 + '%';
          piece.style.background = colors[Math.floor(Math.random() * colors.length)];
          piece.style.width = (Math.random() * 10 + 6) + 'px';
          piece.style.height = (Math.random() * 10 + 6) + 'px';
          piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
          piece.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
          piece.style.animationDelay = '0s';
          confettiContainer.appendChild(piece);

          setTimeout(function () {
            piece.remove();
          }, 4000);
        }, index * 50);
      })(i);
    }
  }

  // === Progreso (localStorage) ===
  function loadProgress(activityId) {
    try {
      var data = localStorage.getItem('mc-progress');
      if (!data) return null;
      var parsed = JSON.parse(data);
      return parsed[activityId] || null;
    } catch (e) {
      return null;
    }
  }

  function saveItemCompleted(activityId, itemIndex) {
    try {
      var data = localStorage.getItem('mc-progress');
      var parsed = data ? JSON.parse(data) : {};

      if (!parsed[activityId]) {
        parsed[activityId] = { completed: [], current: 0 };
      }

      if (parsed[activityId].completed.indexOf(itemIndex) === -1) {
        parsed[activityId].completed.push(itemIndex);
      }
      parsed[activityId].current = itemIndex + 1;

      localStorage.setItem('mc-progress', JSON.stringify(parsed));
    } catch (e) {
      // Silently fail if localStorage unavailable
    }
  }

})();
