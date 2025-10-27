document.addEventListener('DOMContentLoaded', function() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const incrementarBtns = document.querySelectorAll('.incrementar-catalogo');
    const decrementarBtns = document.querySelectorAll('.decrementar-catalogo');
    const inputs = document.querySelectorAll('.cantidad-input-catalogo');
    const agregarCatalogoBtns = document.querySelectorAll('.anadir');
    const agregarDescripcionBtns = document.querySelectorAll('.anadir-descripcion');
    const cartIcon = document.getElementById('cart-icon');
    const cartModal = document.getElementById('cart-modal');
    const closeModal = document.querySelector('.close');
    const cartItemsContainer = document.getElementById('cart-items');
    const totalPriceEl = document.getElementById('total-price');
    const finalizarCompraBtn = document.getElementById('finalizar-compra');
    const vaciarCarritoBtn = document.getElementById('vaciar-carrito');

    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    incrementarBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            let value = parseInt(inputs[index].value);
            inputs[index].value = value + 1;
        });
    });

    decrementarBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            let value = parseInt(inputs[index].value);
            if (value > 1) {
                inputs[index].value = value - 1;
            }
        });
    });

    agregarCatalogoBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const productElement = btn.parentElement;
            const productName = productElement.querySelector('h3').textContent;
            const productPrice = parseFloat(productElement.querySelector('p').textContent.replace('Bs. ', '').replace(',', '.'));
            const productImage = productElement.querySelector('img').src;

            addToCart(productName, productPrice, productImage, 1); // Añadir automáticamente uno al carrito
        });
    });

    agregarDescripcionBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const productElement = btn.closest('.detalle-producto');
            const productName = productElement.querySelector('.titulo-producto').textContent;
            const productPrice = parseFloat(productElement.querySelector('.presio-produc').textContent.replace('Bs. ', '').replace(',', '.'));
            const productImage = document.getElementById('Principal').src;
            const cantidadInput = productElement.querySelector('.cantidad-input-catalogo');
            const quantity = parseInt(cantidadInput.value);
    
            if (quantity > 0) {
                addToCart(productName, productPrice, productImage, quantity);
                cantidadInput.value = 1;
            }
        });
    });

    cartIcon.addEventListener('click', () => {
        cartModal.style.display = 'block';
        displayCartItems();
    });

    closeModal.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });

    window.onclick = function(event) {
        if (event.target == cartModal) {
            cartModal.style.display = 'none';
        }
    };

    function addToCart(name, price, image, quantity) {
        const existingProduct = cart.find(item => item.name === name);
        if (existingProduct) {
            existingProduct.quantity += quantity;
        } else {
            cart.push({ name, price, image, quantity });
        }
        saveCart(); 
        updateCartCount();
        updateTotalPrice();
    }

    function displayCartItems() {
        cartItemsContainer.innerHTML = ''; 
        cart.forEach((item, index) => {
            const cartItem = document.createElement('div');
            cartItem.classList.add('cart-item');
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}" />
                <h3>${item.name}</h3>
                <p class="unit-price">Precio por unidad: Bs. ${item.price.toFixed(2)}</p>
                <div class="cantidad-carrito">
                    <button class="decrementar-carrito" data-index="${index}">-</button>
                    <input type="number" class="cantidad-input-carrito" value="${item.quantity}" min="1" />
                    <button class="incrementar-carrito" data-index="${index}">+</button>
                </div>
                <p>Total: Bs. ${(item.price * item.quantity).toLocaleString('es-BO', { minimumFractionDigits: 2 })}</p>
                <button class="remove-item" data-index="${index}"><i class="fas fa-trash"></i></button>
            `;
            cartItemsContainer.appendChild(cartItem);
        });

        document.querySelectorAll('.remove-item').forEach(button => {
            button.addEventListener('click', () => {
                const index = button.getAttribute('data-index');
                cart.splice(index, 1);
                saveCart(); 
                displayCartItems();
                updateCartCount();
                updateTotalPrice();
            });
        });

        document.querySelectorAll('.incrementar-carrito').forEach((button) => {
            button.addEventListener('click', () => {
                const index = button.getAttribute('data-index');
                cart[index].quantity += 1;
                saveCart(); 
                displayCartItems();
                updateCartCount();
                updateTotalPrice();
            });
        });

        document.querySelectorAll('.decrementar-carrito').forEach((button) => {
            button.addEventListener('click', () => {
                const index = button.getAttribute('data-index');
                if (cart[index].quantity > 1) {
                    cart[index].quantity -= 1;
                    saveCart(); 
                    displayCartItems();
                    updateCartCount();
                    updateTotalPrice();
                }
            });
        });
    }

    function updateCartCount() {
        document.getElementById('cart-count').textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    }

    function updateTotalPrice() {
        const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        totalPriceEl.textContent = total.toLocaleString('es-BO', { minimumFractionDigits: 2 });
    }
    // Botón para vaciar el carrito
    vaciarCarritoBtn.addEventListener('click', () => {
    cart = [];
        saveCart();
        displayCartItems();
        updateCartCount();
        updateTotalPrice();
        alert('El carrito ha sido vaciado.');
    });

    finalizarCompraBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Tu carrito está vacío.');
        } else {
            window.location.href = '/Modulo_de_Pago/finalizar.html'; // Cambia esto a tu URL real
        }
        /*cart = []; 
        saveCart(); 
        displayCartItems(); 
        updateCartCount();
        updateTotalPrice();
        alert('¡Gracias por tu compra! El carrito ha sido vaciado.');*/
    });

    displayCartItems();
    updateCartCount();
    updateTotalPrice();
});