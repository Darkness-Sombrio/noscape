/**
 * @jest-environment jsdom
 */

const fs = require('fs');
const path = require('path');

// Leemos el HTML para probarlo
const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');

describe('Validación de Página de Terror', () => {
    beforeEach(() => {
        document.documentElement.innerHTML = html.toString();
    });

    test('Debe tener el título correcto', () => {
        const titulo = document.querySelector('title');
        expect(titulo).not.toBeNull();
        expect(titulo.textContent).toContain('Página de Terror');
    });

    test('Debe tener el encabezado principal NO ESCAPE', () => {
        const h1 = document.querySelector('h1');
        expect(h1).not.toBeNull();
        expect(h1.textContent).toBe('NO ESCAPE');
    });

    test('Debe tener el botón de acción', () => {
        const btn = document.querySelector('.boton-accion');
        expect(btn).not.toBeNull();
        expect(btn.textContent).toBe('Cuidado');
    });

    test('Debe enlazar a la hoja de estilos', () => {
        const link = document.querySelector('link[href="css/estilos.css"]');
        expect(link).not.toBeNull();
    });
});
