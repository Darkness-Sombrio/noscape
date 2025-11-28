// Generar partículas aleatorias de sangre/ceniza
const contenedorParticulas = document.querySelector('.particulas');
if (contenedorParticulas) {
    // Aumentamos la cantidad de partículas para más atmósfera
    for (let i = 0; i < 50; i++) {
        const p = document.createElement('div');
        p.className = 'particula';
        p.style.left = Math.random() * 100 + '%';
        p.style.top = Math.random() * 100 + '%';

        // Variación de opacidad
        p.style.opacity = (Math.random() * 0.6) + 0.1;

        // Duración de animación más lenta y variada
        p.style.animationDuration = (15 + Math.random() * 25) + 's';

        // Variación de tamaño
        p.style.transform = `scale(${0.2 + Math.random() * 1.5})`;

        // Colores de sangre/rojo oscuro
        const colores = ['#ff0000', '#8a0f0f', '#500000', '#300000', '#ff3333'];
        p.style.background = colores[Math.floor(Math.random() * colores.length)];

        // Retraso aleatorio para que no empiecen todas a la vez
        p.style.animationDelay = (Math.random() * -30) + 's';

        contenedorParticulas.appendChild(p);
    }
}

// Toggle panel de tareas
const botonAlternarTareas = document.getElementById('alternarTareas');
const panelTareas = document.getElementById('panelTareas');

if (botonAlternarTareas && panelTareas) {
    botonAlternarTareas.addEventListener('click', () => {
        panelTareas.classList.toggle('abierto');
        panelTareas.setAttribute('aria-hidden', !panelTareas.classList.contains('abierto'))
    });
}

// Toggle luces (oscurece/aclarecer fondo)
const botonAlternarLuces = document.getElementById('alternarLuces');
if (botonAlternarLuces) {
    botonAlternarLuces.addEventListener('click', () => {
        document.documentElement.style.setProperty('--bg1', document.documentElement.style.getPropertyValue('--bg1') === '#050006' ? '#000' : '#050006');
        document.body.classList.toggle('oscurecido');
        const fondoPortada = document.getElementById('fondo-portada');
        if (fondoPortada) {
            fondoPortada.style.filter = fondoPortada.style.filter.includes('brightness') ? fondoPortada.style.filter.replace(/brightness\([^)]*\)/, '') : fondoPortada.style.filter + ' brightness(0.6)';
        }
    });
}

// Play sound effect
function reproducirSonido() {
    const efectoSonido = document.getElementById('efecto-sonido');
    if (!efectoSonido) return;
    efectoSonido.currentTime = 0;
    efectoSonido.volume = 0.8;
    efectoSonido.play().catch(() => { });
}

// Simple edición de tareas (muestra prompt para editar)
function editarTarea(btn) {
    const item = btn.closest('.item-tarea');
    const texto = item.querySelector('.izquierda > div').innerText;
    const nuevoTexto = prompt('Editar tarea:', texto);
    if (nuevoTexto !== null) item.querySelector('.izquierda > div').innerText = nuevoTexto;
}

// Hacer los elementos .texto-editable clicables para editar texto rápidamente
document.querySelectorAll('.texto-editable').forEach(el => {
    el.style.cursor = 'text';
    el.addEventListener('click', () => {
        const nuevoTexto = prompt('Editar texto:', el.innerText);
        if (nuevoTexto !== null) el.innerText = nuevoTexto;
    })
});

// Atajo: pulsar T para abrir/ocultar tareas
document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 't') {
        if (botonAlternarTareas) botonAlternarTareas.click();
    }
});
