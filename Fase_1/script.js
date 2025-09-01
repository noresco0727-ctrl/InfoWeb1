function mostrarSeccion(id) {
    // Ocultar todas
    const secciones = document.querySelectorAll('.contenido');
    secciones.forEach(sec => sec.classList.add('oculto'));

    // Mostrar solo la seleccionada
    document.getElementById(id).classList.remove('oculto');
}
