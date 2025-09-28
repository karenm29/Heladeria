document.addEventListener('DOMContentLoaded', function() {
    const buttonsContainer = document.querySelector('.menu-buttons-section');

    if (!buttonsContainer) {
        console.warn('Container .menu-buttons-section no encontrado');
        return;
    }

    const buttonData = [
        { text: 'Antojitos Galácticos', href: 'pages/seccion1.html' },
        { text: 'Bebidas Frías', href: 'pages/seccion2.html' },
        { text: 'Coctelería', href: 'pages/seccion3.html' },
    ];

    // Crear los elementos y agregarlos al contenedor
    buttonData.forEach(data => {
        const menuButtonDiv = document.createElement('div');
        menuButtonDiv.classList.add('menu-button');

        const link = document.createElement('a');
        link.classList.add('button');
        link.textContent = data.text;
        link.href = data.href;

        menuButtonDiv.appendChild(link);
        buttonsContainer.appendChild(menuButtonDiv);
    }); 
});
