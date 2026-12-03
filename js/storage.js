// VetCare: almacenamiento local del navegador (sin servidor ni SQL Server).
const VetCareDB = (() => {
    const KEYS = {
        pets: 'vetcarePets',
        owners: 'vetcareOwners',
        history: 'vetcareHistory'
    };

    function read(key, fallback) {
        try {
            const value = JSON.parse(localStorage.getItem(key));
            return value ?? fallback;
        } catch (error) {
            console.error(`No se pudo leer ${key}:`, error);
            return fallback;
        }
    }

    function write(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }

    function getPets() { return read(KEYS.pets, []); }
    function getOwners() { return read(KEYS.owners, []); }
    function getHistory() { return read(KEYS.history, []); }

    function addHistory(accion, descripcion) {
        const history = getHistory();
        history.unshift({ accion, descripcion, fecha: new Date().toLocaleString('es-PR') });
        write(KEYS.history, history);
    }

    function saveOwner(data) {
        const owners = getOwners();
        const id = owners.length ? Math.max(...owners.map(item => Number(item.id_dueno) || 0)) + 1 : 1;
        const owner = { id_dueno: id, nombre: data.nombre, telefono: data.telefono || '' };
        owners.push(owner);
        write(KEYS.owners, owners);
        addHistory('Dueño registrado', `Se registró a ${owner.nombre}.`);
        return owner;
    }

    function savePet(data, id = null) {
        const pets = getPets();
        let pet;
        if (id !== null) {
            const index = pets.findIndex(item => String(item.id_mascota) === String(id));
            if (index < 0) throw new Error('No se encontró la mascota.');
            pet = { ...pets[index], ...data, id_mascota: Number(id) };
            pets[index] = pet;
        } else {
            const nextId = pets.length ? Math.max(...pets.map(item => Number(item.id_mascota) || 0)) + 1 : 1;
            pet = { ...data, id_mascota: nextId };
            pets.push(pet);
        }
        write(KEYS.pets, pets);
        return pet;
    }

    function getPet(id) {
        return getPets().find(item => String(item.id_mascota) === String(id)) || null;
    }

    function deletePet(id) {
        const pets = getPets();
        const pet = pets.find(item => String(item.id_mascota) === String(id));
        if (!pet) throw new Error('No se encontró la mascota.');
        write(KEYS.pets, pets.filter(item => String(item.id_mascota) !== String(id)));
        return pet;
    }

    return { getPets, getOwners, getHistory, addHistory, saveOwner, savePet, getPet, deletePet };
})();
