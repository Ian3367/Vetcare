const historyList = document.getElementById('history-list');
const historial = VetCareDB.getHistory();
if (!historial.length) {
    historyList.textContent = 'Todavía no hay actividades registradas.';
} else {
    historial.forEach(actividad => {
        const entry = document.createElement('article'); entry.className = 'history-entry';
        const title = document.createElement('h3'); title.textContent = actividad.accion;
        const description = document.createElement('p'); description.textContent = actividad.descripcion;
        const date = document.createElement('small'); date.textContent = actividad.fecha;
        entry.append(title, description, date); historyList.appendChild(entry);
    });
}
