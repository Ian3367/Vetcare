const parameters = new URLSearchParams(window.location.search);
const mascotaId = parameters.get('id');
const detailsContainer = document.getElementById('pet-details');

function cargarDetalles() {
    const mascota = VetCareDB.getPet(mascotaId);
    if (!mascota) { detailsContainer.textContent = 'No se encontró la mascota. Puede que haya sido eliminada.'; return; }
    const owner = VetCareDB.getOwners().find(item => String(item.id_dueno) === String(mascota.id_dueno));
    const fecha = mascota.fecha_nacimiento ? new Date(`${mascota.fecha_nacimiento}T00:00:00`).toLocaleDateString('es-PR') : 'No especificada';
    const fields = [
        ['ID', mascota.id_mascota], ['Dueño', owner ? owner.nombre : 'No disponible'],
        ['Teléfono del dueño', owner?.telefono || 'No especificado'], ['Especie', mascota.especie],
        ['Raza', mascota.raza || 'No especificada'], ['Fecha de nacimiento', fecha],
        ['Peso', `${mascota.peso_kg} kg`], ['Motivo de la visita', mascota.motivo_visita || 'No registrado'],
        ['Detalles adicionales', mascota.detalles_visita || 'No hay detalles adicionales.']
    ];
    const title = document.createElement('h2'); title.textContent = mascota.nombre;
    const elements = [title];
    fields.forEach(([label, value]) => { const p = document.createElement('p'); p.textContent = `${label}: ${value}`; elements.push(p); });
    const edit = document.createElement('a'); edit.textContent = 'Editar Mascota'; edit.href = `form.html?id=${encodeURIComponent(mascota.id_mascota)}`; edit.className = 'action-button';
    const remove = document.createElement('button'); remove.textContent = 'Eliminar Mascota'; remove.className = 'delete-button';
    remove.addEventListener('click', () => {
        if (!confirm(`¿Estás seguro de que deseas eliminar a ${mascota.nombre}?`)) return;
        try { VetCareDB.deletePet(mascotaId); VetCareDB.addHistory('Mascota eliminada', `Se eliminó a ${mascota.nombre}.`); window.location.href = 'index.html'; }
        catch (error) { alert(error.message); }
    });
    elements.push(edit, remove);
    detailsContainer.replaceChildren(...elements);
}

cargarDetalles();
