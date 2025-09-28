// Validación del formulario de contacto
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    // Validación en tiempo real
    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    messageInput.addEventListener('input', validateMessage);

    // Validación al enviar el formulario
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();

        if (isNameValid && isEmailValid && isMessageValid) {
            // Aquí puedes agregar la lógica para enviar el formulario
            showSuccessMessage();
        } else {
            form.classList.add('was-validated');
        }
    });

    function validateName() {
        const name = nameInput.value.trim();
        const isValid = name.length >= 2 && /^[a-zA-ZÀ-ÿ\s]+$/.test(name);
        
        updateValidationState(nameInput, isValid, 'El nombre debe tener al menos 2 caracteres y solo contener letras.');
        return isValid;
    }

    function validateEmail() {
        const email = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isValid = emailRegex.test(email);
        
        updateValidationState(emailInput, isValid, 'Por favor ingresa un email válido.');
        return isValid;
    }

    function validateMessage() {
        const message = messageInput.value.trim();
        const isValid = message.length >= 10;
        
        updateValidationState(messageInput, isValid, 'El mensaje debe tener al menos 10 caracteres.');
        return isValid;
    }

    function updateValidationState(input, isValid, errorMessage) {
        const feedbackElement = input.nextElementSibling;
        
        if (isValid) {
            input.classList.remove('is-invalid');
            input.classList.add('is-valid');
            if (feedbackElement && feedbackElement.classList.contains('invalid-feedback')) {
                feedbackElement.style.display = 'none';
            }
        } else {
            input.classList.remove('is-valid');
            input.classList.add('is-invalid');
            if (feedbackElement && feedbackElement.classList.contains('invalid-feedback')) {
                feedbackElement.textContent = errorMessage;
                feedbackElement.style.display = 'block';
            }
        }
    }

    function showSuccessMessage() {
        // Crear elemento de éxito
        const successAlert = document.createElement('div');
        successAlert.className = 'alert alert-success alert-dismissible fade show position-fixed';
        successAlert.style.cssText = `
            top: 20px;
            right: 20px;
            z-index: 9999;
            max-width: 400px;
            background: linear-gradient(135deg, #d4edda, #c3e6cb);
            border: 2px solid #28a745;
            border-radius: 15px;
            box-shadow: 0 10px 25px rgba(40, 167, 69, 0.3);
        `;
        
        successAlert.innerHTML = `
            <div class="d-flex align-items-center">
                <i class="fas fa-check-circle me-2" style="color: #28a745; font-size: 1.5em;"></i>
                <div>
                    <strong>¡Mensaje enviado!</strong><br>
                    <small>Te contactaremos pronto.</small>
                </div>
                <button type="button" class="btn-close ms-auto" data-bs-dismiss="alert"></button>
            </div>
        `;
        
        document.body.appendChild(successAlert);
        
        // Limpiar formulario
        form.reset();
        form.classList.remove('was-validated');
        
        // Remover clases de validación
        [nameInput, emailInput, messageInput].forEach(input => {
            input.classList.remove('is-valid', 'is-invalid');
        });
        
        // Remover alerta después de 5 segundos
        setTimeout(() => {
            if (successAlert.parentNode) {
                successAlert.remove();
            }
        }, 5000);
        
        // Agregar animación de envío al botón
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Enviando...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.innerHTML = '<i class="fas fa-check me-2"></i>¡Enviado!';
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1500);
        }, 1000);
    }

    // Efectos visuales adicionales
    const inputs = [nameInput, emailInput, messageInput];
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateY(-2px)';
            this.parentElement.style.transition = 'transform 0.3s ease';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateY(0)';
        });
    });
});