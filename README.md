# VetCare – Versión para GitHub Pages

Esta versión de VetCare utiliza **HTML, CSS, JavaScript y localStorage**. Está preparada para publicarse como sitio estático en GitHub Pages; no necesita Node.js, Express ni una conexión a SQL Server.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub (o utiliza uno destinado a esta versión estática).
2. Sube el contenido de esta carpeta al nivel principal del repositorio. `index.html`, `css/` y `js/` deben quedar en la raíz del repositorio.
3. En GitHub, abre **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/(root)`, y guarda.
6. Espera a que GitHub Pages publique el sitio y abre la URL que aparece en esa sección.

## Funcionalidades

- Registrar dueños con nombre y teléfono.
- Registrar mascotas y asignarlas a un dueño.
- Consultar el listado y los detalles de cada mascota.
- Editar y eliminar mascotas.
- Registrar el motivo de la visita y detalles adicionales.
- Consultar el historial de registros, ediciones y eliminaciones.
- Validar campos requeridos antes de guardar.

## Cómo se guardan los datos

Los datos se guardan en `localStorage` del navegador mediante `js/storage.js`:

- `vetcareOwners`: dueños.
- `vetcarePets`: mascotas y motivo de visita.
- `vetcareHistory`: historial de actividades.

**Importante:** `localStorage` no es una base de datos central. Los datos permanecen en el navegador y dispositivo donde se registran. No se sincronizan entre visitantes, computadoras ni navegadores. Si se borran los datos del navegador, se pueden perder los registros. Esta versión es adecuada para una demostración estática; no sustituye un sistema multiusuario con servidor y base de datos.

## Estructura

```text
index.html
form.html
details.html
history.html
test-dueno.html
css/
  styles.css
js/
  storage.js
  app.js
  form.js
  details.js
  duenos.js
  history.js
```

## Autor

Ian A. Rodriguez Ortiz
