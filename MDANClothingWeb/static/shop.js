let cart = [];

// Add to cart
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
        const item = button.parentElement;
        const name = item.querySelector('p').innerText;
        const price = parseFloat(item.querySelector('.price').innerText.replace('₱', ''));
        const size = item.querySelector('.size-select').value;
        const color = item.querySelector('.color-select').value;

        cart.push({ name, price, size, color });
        alert(`${name} added to cart!`);
        console.log(cart);
    });
});

// Save cart to localStorage for persistence
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) cart = JSON.parse(savedCart);
}

loadCart();
