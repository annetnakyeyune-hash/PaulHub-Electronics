console.log("Welcome to PaulHub Electronics");
const currentPage = window.location.pathname.split("/").pop();
document.querySelectorAll("nav a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
        link.style.color = "yellow";
    }
});
document.querySelectorAll("footer").forEach(footer => {
    footer.innerHTML = footer.innerHTML.replace(
        "2026",
        new Date().getFullYear()
    );
})
let cart = [];
document.querySelectorAll(".add-cart").forEach(button => {
    button.addEventListener("click", function() {
        const name = this.dataset.name;
        const price = Number(this.dataset.price.replace(/ ,/g, "S"));
        cart.push({name, price});
        updateCart();
    });
});
function updateCart(){
    const cartItems =
    document.getElementById("cart-items");
    const cartCount =
    document.getElementById("cart-count");
    const cartTotal =
    document.getElementById("cart-total");
    if (!cartItems) return;
    cartItems.innerHTML = "";
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        cartItems.innerHTML += `
        <p>
           ${item.name} - UGX ${item.price.toLocaleString()}
            <button onclick="removeItem(${index})">
             Remove
            </button>
        </p>
    `;
    });
    cartCount.textContent = cart.length;
    cartTotal.textContent = total.toLocaleString();
}
function removalItem(index) {
    cart.splice(index, 1);
    updateCart();
}
function sendToWhatsApp(e){
    e.preventDefault();
    let name = document.getElementById(`name`).value;
    let email = document.getElementById(`email`).value;
    let msg = document.getElementById(`message`).value;
    let text = "Hello PaulHub, I am " + name +" . " + msg;
    window.open("https://wa.me/256752021264?text=" + encodeURIComponent(text));
}
