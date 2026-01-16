// Simple cart simulation (logs to console; expand for real cart)
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
        alert('Added to cart! (Demo - no real cart yet)');
    });
});

// Order form submission
document.getElementById('order-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('order-confirmation').style.display = 'block';
    alert('Order submitted! (Demo)');
});