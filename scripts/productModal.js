// Modal para vista detallada de productos
class ProductModal {
    constructor() {
        this.modal = null;
        this.createModal();
        this.bindEvents();
    }

    createModal() {
        // Crear el HTML del modal
        const modalHTML = `
            <div id="productModal" class="product-modal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2 class="modal-title" id="modalTitle">Producto</h2>
                        <button class="modal-close" id="modalClose">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="modal-image-container">
                            <img id="modalImage" class="modal-image" src="" alt="Producto">
                        </div>
                        <div class="modal-info">
                            <div class="modal-category" id="modalCategory">Categoría</div>
                            <div class="modal-description" id="modalDescription">Descripción</div>
                            <div class="modal-author" id="modalAuthor">Autor</div>
                            <div class="modal-price" id="modalPrice">0</div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);
        this.modal = document.getElementById('productModal');
    }

    bindEvents() {
        document.getElementById('modalClose').addEventListener('click', () => {
            this.closeModal();
        });

        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.closeModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.style.display === 'block') {
                this.closeModal();
            }
        });
    }

    openModal(productData) {
        document.getElementById('modalTitle').textContent = productData.name;
        document.getElementById('modalImage').src = productData.image;
        document.getElementById('modalImage').alt = productData.name;
        document.getElementById('modalCategory').textContent = productData.category;
        document.getElementById('modalDescription').textContent = productData.description;
        document.getElementById('modalAuthor').textContent = productData.author || 'Heladería Galáctica';
        document.getElementById('modalPrice').textContent = this.formatPrice(productData.price);

        this.modal.style.display = 'block';
        
        document.body.style.overflow = 'hidden';

        setTimeout(() => {
            this.modal.querySelector('.modal-content').style.transform = 'scale(1)';
        }, 10);
    }

    closeModal() {
        this.modal.style.display = 'none';
        document.body.style.overflow = '';
    }

    formatPrice(price) {
        const numericPrice = price.toString().replace(/\./g, '');
        return new Intl.NumberFormat('es-CO').format(numericPrice);
    }
}

function setupProductModal() {
    const productModal = new ProductModal();
    
    window.showProductDetail = function(name, image, description, price, category, author) {
        const productData = {
            name: name,
            image: image,
            description: description,
            price: price,
            category: category,
            author: author
        };
        
        productModal.openModal(productData);
    };
}

// Inicializar el modal cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', setupProductModal);