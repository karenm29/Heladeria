// Creacion de la lista de comidas

list = document.getElementById('list-eatings');
nombreComida = ['Cocteleria', 'Antojitos Galacticos', 'Bebidas Frias'];
imagenes = ['../assets/seccion3/coctel1.png', '../assets/seccion1/04obleas/big.png', '../assets/seccion2/frappe.png']

for(let i=0; i<nombreComida.length; i++){
    const item = document.createElement('div');
    item.classList.add('food-item');
    item.addEventListener('click', () => mostrarProducto(i));
    list.appendChild(item);
    const img = document.createElement('img');
    img.classList.add('food-img')
    img.src = imagenes[i];
    item.appendChild(img);
    const textItem = document.createElement('div');
    textItem.classList.add('food-text');
    textItem.textContent = nombreComida[i];
    item.appendChild(textItem);
    
}

function mostrarProducto(tipoProducto){
    item = document.querySelectorAll('food-item');
    const itemSelected = item[tipoProducto];
    switch (tipoProducto) {
        case 0:
            listaSelected(nombreCocteleria, imgCocteleria, desCocteleria, priceCocteleria, 'Eclipses', tipoProducto);
            ajustarTamanoContenedores();
            break;
        case 1:
            window.location.href = 'seccion1.html';
            break;
        case 2:
            window.location.href = 'seccion2.html';
            break;  
        default:
            listaSelected(nombreCocteleria, imgCocteleria, desCocteleria, priceCocteleria, 'Eclipses', tipoProducto);
            ajustarTamanoContenedores();
            break;
    }
}

function getAuthor(categoria, indice) {
    const autores = {
        'Eclipses': ['Foto de Srijal Maharjan en Unsplash', 'Foto de Kike Salazar N en Unsplash', 'Foto de kimia kazemi en Unsplash', 'Foto de Aleksandar Andreev en Unsplash', 'Chef Gabriel Santos']
    };
    
    return autores[categoria] && autores[categoria][indice] ? autores[categoria][indice] : 'Heladería Galáctica';
}

//Aquí se proporcionará la descripción de la coctelería que se encuentra dentro de la heladería y toda su información relevante
// COCTELERÍA
// ECLIPSES
let nombreCocteleria = ['Sangría', 'Piña Colada', 'Mojito', 'Margarita'];
let imgCocteleria = ['../assets/seccion3/coctel1.png', '../assets/seccion3/coctel2.png', '../assets/seccion3/coctel3.png', '../assets/seccion3/coctel4.png'];
let desCocteleria = ['Vino Tinto - Jugo de Naranja - Nuez Moscada - Frutas...', 'Ron - Piña - Crema de Coco...', 'Ron Blanco - Limón - Hierbabuena...', 'Tequila - TripleSec - Limón...'];
let priceCocteleria = ['14.000', '18.000', '14.000', '16.000'];


// Esta funcion se encarga de crear la lista dependiendo del plato seleccionado
function listaSelected(nombre, img, description, price, titulo, n) {
    const titPrincipal = document.getElementById('title');
    titPrincipal.textContent = titulo;
    
    const contBox = document.getElementById('content-box');
    // Limpiar el contenido anterior
    contBox.innerHTML = '';

    for (let i = 0; i < nombre.length; i++) {
        const item = document.createElement('div');
        item.classList.add('item');
        contBox.appendChild(item);
        
        const imagen = document.createElement('img');
        imagen.src = img[i];
        imagen.classList.add('item-img');
        item.appendChild(imagen);
        
        const text = document.createElement('div');
        text.textContent = nombre[i];
        item.appendChild(text);
        
        const desc = document.createElement('div');
        desc.classList.add('item-description');
        desc.textContent = description[i];
        item.appendChild(desc);
        
        const value = document.createElement('div');
        value.classList.add('item-price');
        value.textContent = price[i];
        item.appendChild(value);

        // Agregar evento click para abrir modal
        item.addEventListener('click', () => {
            if (window.showProductDetail) {
                window.showProductDetail(
                    nombre[i],        
                    img[i],             
                    description[i],     
                    price[i],           
                    titulo,
                    getAuthor(titulo, i)          
                );
            }
        });
    }
    
    const itemSelected = document.querySelectorAll('.food-item');
    
    for (let i of itemSelected) {
        i.classList.remove('active');
    }

    const primerItem = itemSelected[n];
    primerItem.classList.add('active');
}



listaSelected(nombreCocteleria, imgCocteleria, desCocteleria, priceCocteleria, 'Eclipses', 0);

function ajustarTamanoContenedores() {
    const items = document.querySelectorAll('.item');
    let maxHeightItem = 0;

    items.forEach(item => {
      const rect = item.getBoundingClientRect();
      if (rect.height > maxHeightItem) maxHeightItem = rect.height;
    });
  
    items.forEach(item => {
      item.style.height = `${maxHeightItem}px`;
    });
  
    const descriptions = document.querySelectorAll('.item-description');
    let maxHeightDescription = 0;
  
    descriptions.forEach(description => {
      const rect = description.getBoundingClientRect();
      if (rect.height > maxHeightDescription) maxHeightDescription = rect.height;
    });
  
    descriptions.forEach(description => {
      description.style.height = `${maxHeightDescription}px`;
    });
}
  
  document.addEventListener('DOMContentLoaded', ajustarTamanoContenedores);
   