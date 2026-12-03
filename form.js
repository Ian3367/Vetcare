const form = document.getElementById('mascota-form');
const message = document.getElementById('form-message');
const ownerSelect = document.getElementById('id_dueno');
const parameters = new URLSearchParams(window.location.search);
const mascotaId = parameters.get('id');
const formTitle = document.getElementById('form-title');
const submitButton = form.querySelector('button[type="submit"]');

function cargarDuenos() {
    const duenos = VetCareDB.getOwners();
    ownerSelect.replaceChildren();
    const initial = document.createElement('option');
    initial.value = '';
    initial.textContent = duenos.length ? 'Selecciona un dueño' : 'Primero registra un dueño';
    ownerSelect.appendChild(initial);
    duenos.forEach(dueno => {
        const option = document.createElement('option');
        option.value = dueno.id_dueno;
        option.textContent = dueno.nombre;
        ownerSelect.appendChild(option);
    });
    if (!duenos.length) {
        message.textContent = 'No hay dueños registrados. Registra un dueño antes de añadir una mascota.';
        submitButton.disabled = true;
    }
}

function cargarMascotaParaEditar() {
    if (!mascotaId) return;
    const mascota = VetCareDB.getPet(mascotaId);
    if (!mascota) {
        message.textContent = 'No se encontró la mascota que deseas editar.';
        submitButton.disabled = true;
        return;
    }
    ownerSelect.value = mascota.id_dueno;
    document.getElementById('nombre').value = mascota.nombre || '';
    document.getElementById('especie').value = mascota.especie || '';
    document.getElementById('raza').value = mascota.raza || '';
    document.getElementById('fecha_nacimiento').value = mascota.fecha_nacimiento || '';
    document.getElementById('peso_kg').value = mascota.peso_kg ?? '';
    document.getElementById('motivo_visita').value = mascota.motivo_visita || '';
    document.getElementById('detalles_visita').value = mascota.detalles_visita || '';
    formTitle.textContent = 'Editar Mascota';
    submitButton.textContent = 'Actualizar Mascota';
}

form.addEventListener('submit', event => {
    event.preventDefault();
    const id_dueno = Number(ownerSelect.value);
    const nombre = document.getElementById('nombre').value.trim();
    const especie = document.getElementById('especie').value;
    const raza = document.getElementById('raza').value.trim();
    const fecha_nacimiento = document.getElementById('fecha_nacimiento').value;
    const peso_kg = Number(document.getElementById('peso_kg').value);
    const motivo_visita = document.getElementById('motivo_visita').value;
    const detalles_visita = document.getElementById('detalles_visita').value.trim();

    if (!VetCareDB.getOwners().some(owner => Number(owner.id_dueno) === id_dueno)) { message.textContent = 'Selecciona un dueño válido.'; return; }
    if (!nombre) { message.textContent = 'El nombre de la mascota es requerido.'; return; }
    if (!especie) { message.textContent = 'Selecciona una especie.'; return; }
    if (!Number.isFinite(peso_kg) || peso_kg <= 0) { message.textContent = 'El peso debe ser mayor que cero.'; return; }
    if (!motivo_visita) { message.textContent = 'Selecciona el motivo de la visita.'; return; }

    submitButton.disabled = true;
    try {
        const editing = Boolean(mascotaId);
        const mascota = VetCareDB.savePet({ id_dueno, nombre, especie, raza, fecha_nacimiento, peso_kg, motivo_visita, detalles_visita }, editing ? mascotaId : null);
        VetCareDB.addHistory(editing ? 'Mascota actualizada' : 'Mascota registrada', `Se ${editing ? 'actualizó' : 'registró'} a ${nombre}. Motivo de visita: ${motivo_visita}.`);
        message.textContent = editing ? '¡Mascota actualizada correctamente!' : '¡Mascota registrada correctamente!';
        window.location.href = `details.html?id=${encodeURIComponent(mascota.id_mascota)}`;
    } catch (error) {
        message.textContent = error.message || 'No se pudo guardar la información.';
        submitButton.disabled = false;
    }
});

cargarDuenos();
cargarMascotaParaEditar();
