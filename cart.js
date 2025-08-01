document.addEventListener('DOMContentLoaded', function() {
    // Quantity selector in cart
    const minusBtns = document.querySelectorAll('.quantity-btn.minus');
    const plusBtns = document.querySelectorAll('.quantity-btn.plus');
    const quantityInputs = document.querySelectorAll('.quantity-selector input');
    
    minusBtns.forEach((btn, index) => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            let value = parseInt(quantityInputs[index].value);
            if (value > 1) {
                quantityInputs[index].value = value - 1;
                updateCartTotal();
            }
        });
    });
    
    plusBtns.forEach((btn, index) => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            let value = parseInt(quantityInputs[index].value);
            quantityInputs[index].value = value + 1;
            updateCartTotal();
        });
    });
    
    // Remove item from cart
    const removeBtns = document.querySelectorAll('.remove-item-btn');
    
    removeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.cart-item').remove();
            updateCartTotal();
            updateCartCount();
        });
    });
    
    // Update cart total
    function updateCartTotal() {
        const items = document.querySelectorAll('.cart-item');
        let subtotal = 0;
        
        items.forEach(item => {
            const priceText = item.querySelector('.item-price').textContent;
            const price = parseFloat(priceText.replace(' ر.س', ''));
            const quantity = parseInt(item.querySelector('input').value);
            subtotal += price * quantity;
        });
        
        const delivery = 25;
        const discount = 20;
        const total = subtotal + delivery - discount;
        
        document.querySelector('.summary-row:nth-child(1) span:last-child').textContent = subtotal + ' ر.س';
        document.querySelector('.summary-row.total span:last-child').textContent = total + ' ر.س';
    }
    
    // Update cart count in header
    function updateCartCount() {
        const items = document.querySelectorAll('.cart-item');
        document.querySelector('.cart-count').textContent = items.length;
    }
    
    // Initialize cart
    updateCartTotal();
    updateCartCount();
});