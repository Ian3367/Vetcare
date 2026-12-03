const petList = document.getElementById('pet-list');
const loading = document.getElementById('loading');

function cargarMascotas() {
    const mascotas = VetCareDB.getPets();
    loading.textContent = '';
    petList.replaceChildren();

    if (!mascotas.length) {
        petList.textContent = 'No hay mascotas registradas todavía. Selecciona “Registrar Mascota” para comenzar.';
        return;
    }

    mascotas.forEach(mascota => {
        const card = document.createElement('article');
        card.className = 'pet-card';
        const nombre = document.createElement('h3');
        nombre.textContent = mascota.nombre;
        const owner = VetCareDB.getOwners().find(item => String(item.id_dueno) === String(mascota.id_dueno));
        const datos = [
            `Especie: ${mascota.especie}`,
            `Raza: ${mascota.raza || 'No especificada'}`,
            `Peso: ${mascota.peso_kg} kg`,
            `Dueño: ${owner ? owner.nombre : 'No disponible'}`,
            `Motivo de visita: ${mascota.motivo_visita || 'No registrado'}`
        ];
        card.appendChild(nombre);
        datos.forEach(texto => { const p = document.createElement('p'); p.textContent = texto; card.appendChild(p); });
        const link = document.createElement('a');
        link.textContent = 'Ver detalles';
        link.href = `details.html?id=${encodeURIComponent(mascota.id_mascota)}`;
        card.appendChild(link);
        petList.appendChild(card);
    });
}

cargarMascotas();
