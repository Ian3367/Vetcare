const form = document.getElementById('dueno-form');
const mensaje = document.getElementById('form-message');
const submitBtn = document.getElementById('submit-btn');

form.addEventListener('submit', event => {
    event.preventDefault();
    const nombre = document.getElementById('nombre').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    if (!nombre) { mensaje.textContent = 'Por favor, escribe el nombre del dueño.'; return; }
    submitBtn.disabled = true;
    try {
        const dueno = VetCareDB.saveOwner({ nombre, telefono });
        mensaje.textContent = `¡Dueño registrado exitosamente! ID: ${dueno.id_dueno}`;
        form.reset();
    } catch (error) {
        mensaje.textContent = 'No se pudo guardar el dueño en este navegador.';
    } finally { submitBtn.disabled = false; }
});
