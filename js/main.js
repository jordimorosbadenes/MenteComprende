/**
 * MenteComprende - Lógica de la página principal
 * Genera las tarjetas de actividades dinámicamente desde data.js
 */

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('activities-grid');

  ACTIVITIES.forEach(activity => {
    const card = document.createElement('a');
    card.className = 'activity-card' + (activity.available ? '' : ' unavailable');
    card.style.setProperty('--card-color', activity.color);

    if (activity.available) {
      card.href = 'activity.html?id=' + encodeURIComponent(activity.id);
    }

    // Progreso guardado
    const progress = getProgress(activity.id);
    const totalItems = activity.items.length;
    const completedItems = progress ? progress.completed.length : 0;

    let badgeText, badgeClass;
    if (!activity.available) {
      badgeText = 'Próximamente';
      badgeClass = 'card-badge coming-soon';
    } else if (completedItems >= totalItems && totalItems > 0) {
      badgeText = '✓ Completada';
      badgeClass = 'card-badge';
    } else if (completedItems > 0) {
      badgeText = completedItems + ' / ' + totalItems + ' ítems';
      badgeClass = 'card-badge';
    } else {
      badgeText = totalItems + ' ítems';
      badgeClass = 'card-badge';
    }

    card.innerHTML =
      '<div class="card-icon">' + activity.icon + '</div>' +
      '<div class="card-title">' + activity.title + '</div>' +
      '<div class="card-description">' + activity.description + '</div>' +
      '<span class="' + badgeClass + '">' + badgeText + '</span>';

    grid.appendChild(card);
  });
});

/** Lee el progreso de una actividad desde localStorage */
function getProgress(activityId) {
  try {
    const data = localStorage.getItem('mc-progress');
    if (!data) return null;
    const parsed = JSON.parse(data);
    return parsed[activityId] || null;
  } catch (e) {
    return null;
  }
}
