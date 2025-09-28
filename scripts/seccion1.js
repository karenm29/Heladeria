// Creacion de la lista de comidas

list = document.getElementById('list-eatings');
nombreComida = ['Obleas','Waffles','Brownies', 'Ensaladas de frutas', 'Postres', 'Bebidas Frias', 'Cocteleria'];
imagenes = ['../assets/seccion1/04obleas/big.png', '../assets/seccion1/05waffles/big.png','../assets/seccion1/07brownies/sencillo.png', '../assets/seccion1/08ensaladas/super-especial.png', '../assets/seccion1/09postres/cuajada.png', '../assets/seccion2/frappe.png', '../assets/seccion3/coctel1.png']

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
            listaSelected(nombreObleas, imgObleas, desObleas, priceObleas, 'Solares', tipoProducto);
            ajustarTamanoContenedores();
            break;
        case 1:
            listaSelected(nombreWaffles, imgWaffles, desWaffles, priceWaffles, 'Estrellas', tipoProducto);
            ajustarTamanoContenedores();
            break;
        case 2:
            listaSelected(nombreBrownies, imgBrownies, desBrownies, priceBrownies, 'Cósmicos', tipoProducto);
            ajustarTamanoContenedores();
            break;
        case 3:
            listaSelected(nombreEnsalada, imgEnsalada, desEnsalada, priceEnsalada, 'Cometas', tipoProducto);
            ajustarTamanoContenedores();
            break;
        case 4:
            listaSelected(nombrePostre, imgPostre, desPostre, pricePostre, 'Postres', tipoProducto);
            ajustarTamanoContenedores();
            break;
        case 5:
            window.location.href = 'seccion2.html';
            break;
        case 6:
            window.location.href = 'seccion3.html';
            break; 
    }
    
}

// Función para obtener el autor según la categoría y producto
function getAuthor(categoria, indice) {
    const autores = {
        'Solares': ['María G.', 'Carlos M.', 'Ana R.'],
        'Estrellas': ['Luis', 'Sofia'],
        'Cósmicos': ['Roberto', 'Isabel'],
        'Cometas': ['Patricia', 'Diego'],
        'Estrellas Fugaces': ['Carmen', 'Fernando']
    };
    
    return autores[categoria] && autores[categoria][indice] ? autores[categoria][indice] : 'Heladería Galáctica';
}

// Datos de productos
// OBLEAS
// SOLARES
let nombreObleas = ['Sencilla', 'Small con Helado', 'Big con Helado'];
let imgObleas = ['../assets/seccion1/04obleas/big.png', '../assets/seccion1/04obleas/big.png', '../assets/seccion1/04obleas/big.png'];
let desObleas = ['(Arequipe + Queso + Salsas)', '(Arequipe + Queso + 2 Toppings + Helado + Salsas)', '(Arequipe + Queso + 2 Toppings + Helado + Salsas)'];
let priceObleas = ['4.000', '10.000', '12.000'];

// WAFFLES
// ESTRELAS
let nombreWaffles = ['Small', 'Big'];
let imgWaffles = ['../assets/seccion1/05waffles/big.png', '../assets/seccion1/05waffles/big.png'];
let desWaffles = ['(Waffle + Helado + 3 Toppings + Salsas)', '(Waffle + Helado + 5 Toppings + Salsas)'];
let priceWaffles = ['14.000', '16.500'];

// BROWNIES
// COSMICOS
let nombreBrownies = ['Sencillo', 'Especial'];
let imgBrownies = ['../assets/seccion1/07brownies/sencillo.png', '../assets/seccion1/07brownies/sencillo.png'];
let desBrownies = ['(Brownie + Helado + 2 Toppings + Salsa)', '(Brownie + Helado + 3 Toppings + Salsas)'];
let priceBrownies = ['8.500', '11.000'];

// ENSALADA DE FRUTAS
// COMETAS
let nombreEnsalada = ['Especial', 'Super Especial'];
let imgEnsalada = ['../assets/seccion1/08ensaladas/especial.png', '../assets/seccion1/08ensaladas/super-especial.png'];
let desEnsalada = ['', ''];
let priceEnsalada = ['11.000', '14.000'];

// POSTRE
// POSTRE DE CUAJADA
let nombrePostre = ['Cuajada con Dulce de Mora', 'Mantecada con Helado'];
let imgPostre = ['../assets/seccion1/09postres/cuajada.png', '../assets/seccion1/07brownies/sencillo.png'];
let desPostre = ['Cuajada con dulce', 'Mantecada con helado'];
let pricePostre = ['5.000', '5.000', '5.000', '6.500'];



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
        
        const text = document.createElement('div');
        text.textContent = nombre[i];
        text.classList.add('item-text');
        item.appendChild(text);

        const imagen = document.createElement('img');
        imagen.src = img[i];
        imagen.classList.add('item-img');
        item.appendChild(imagen);
        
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

    // Activa el elemento en la posición n
    const primerItem = itemSelected[n];
    primerItem.classList.add('active');
}



listaSelected(nombreObleas, imgObleas, desObleas, priceObleas, 'Solares', 0);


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
   