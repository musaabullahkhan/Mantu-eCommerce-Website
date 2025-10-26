const toggle = document.getElementById('sidebarToggle');

toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
});
function updateTotals() {
    let subtotal = 0;
    document.querySelectorAll('.cart-item').forEach(item => {
        const priceText = item.querySelector('p').textContent.match(/\$(\d+(\.\d+)?)/);
        const quantity = parseInt(item.querySelector('.quantity').textContent);
        const price = priceText ? parseFloat(priceText[1]) : 0;
        subtotal += price * quantity;
    });
    const vat = subtotal * 0.2;
    const total = subtotal + vat;

    document.querySelector('.subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.querySelector('.vat').textContent = `$${vat.toFixed(2)}`;
    document.querySelector('.total').textContent = `$${total.toFixed(2)}`;
}

document.querySelectorAll('.cart-item').forEach(item => {
    const minus = item.querySelector('.minus');
    const plus = item.querySelector('.plus');
    const qtyDisplay = item.querySelector('.quantity');
    const qtyText = item.querySelector('.quantity-text');
    const removeBtn = item.querySelector('.remove-btn');
    let quantity = 1;

    plus.addEventListener('click', () => {
        quantity++;
        qtyDisplay.textContent = quantity;
        qtyText.textContent = quantity;
        updateTotals();
    });

    minus.addEventListener('click', () => {
        if (quantity > 1) quantity--;
        qtyDisplay.textContent = quantity;
        qtyText.textContent = quantity;
        updateTotals();
    });

    removeBtn.addEventListener('click', () => {
        item.remove();
        updateTotals();
    });
});

updateTotals();
document.querySelectorAll('.wishlist-item .remove-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.parentElement.remove();
    });
});
document.querySelectorAll(".dropdown-toggle").forEach(toggle => {
    toggle.addEventListener("click", e => {
        e.preventDefault();
        const parent = toggle.closest(".dropdown-item");
        parent.classList.toggle("open");
    });
});
const myCarousel = document.querySelector('#carouselExampleIndicators');
const carousel = new bootstrap.Carousel(myCarousel, {
    interval: 2500,
    ride: 'carousel',
    pause: false,
    wrap: true
});