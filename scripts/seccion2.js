// Creacion de la lista de comidas

list = document.getElementById('list-eatings');
nombreComida = ['Bubblea Tea','Frappes','Otras bebidas', 'Antojitos Galacticos', 'Cocteleria'];
imagenes = ['../assets/seccion2/mocca.png', '../assets/seccion2/frappe.png','../assets/seccion2/ginger.png', '../assets/seccion1/04obleas/big.png', '../assets/seccion3/coctel1.png']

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
            listaSelected(nombreBubbleaTea, imgBubbleaTea, desBubbleaTea, priceBubbleaTea, 'Jupiter', tipoProducto);
            ajustarTamanoContenedores();
            break;
        case 1:
            listaSelected(nombreFrappes, imgFrappes, desFrappes, priceFrappes, 'Saturnos', tipoProducto);
            ajustarTamanoContenedores();
            break;
        case 2:
            listaSelected(nombreOtrosJugos, imgOtrosJugos, desOtrosJugos, priceOtrosJugos, 'Otras bebidas', tipoProducto);
            ajustarTamanoContenedores();
            break;
        case 3:
            window.location.href = 'seccion1.html';
            break;
        case 4:
            window.location.href = 'seccion3.html';
            break;  
        default:
            listaSelected(nombreBubbleaTea, imgBubbleaTea, desBubbleaTea, priceBubbleaTea, 'Bubblea Tea', tipoProducto);
            break;
    }
}

function getAuthor(categoria, indice) {
    const autores = {
        'Jupiter': ['Foto de Shayna Douglas en Unsplash', 'Foto de René Porter en Unsplash'],
        'Saturnos': ['Foto de Victor Rutka en Unsplash'],
        'Otras bebidas': ['Foto de Hyang Imant en Unsplash', 'Foto de tonny huang en Unsplash', 'Foto de Farsai Chaikulngamdee en Unsplash']
    };
    
    return autores[categoria] && autores[categoria][indice] ? autores[categoria][indice] : 'Heladería Galáctica';
}

// BUBBLEA TEA
// JUPITER
let nombreBubbleaTea = ['Mocca Café', 'Té Chay'];
let imgBubbleaTea = ['../assets/seccion2/mocca.png', '../assets/seccion2/te.png'];
let desBubbleaTea = ['Perlas Explosivas + Chantilli', 'Perlas Explosivas + Chantilli'];
let priceBubbleaTea = ['11.000', '11.000'];

// Datos de productos
// FRAPPES
// SATURNOS
let nombreFrappes = ['Frappes'];
let imgFrappes = ['../assets/seccion2/frappe.png'];
let desFrappes = [''];
let priceFrappes = ['10.000'];


// OTROS JUGOS
let nombreOtrosJugos = ['Granizado de Café', 'Lulada', 'Ginger con Limón'];
let imgOtrosJugos = ['../assets/seccion2/granizado.png', '../assets/seccion2/lulada.png', '../assets/seccion2/ginger.png'];
let desOtrosJugos = ['Granizado de Café', 'Lulada', 'Ginger con Limón'];
let priceOtrosJugos = ['9.000', '8.000', '4.500'];



// Mostrar productos seleccionados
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



listaSelected(nombreBubbleaTea, imgBubbleaTea, desBubbleaTea, priceBubbleaTea, 'Jupiter', 0);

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
   