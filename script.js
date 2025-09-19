// Product data
const products = [
    {id:1,name:"Goldfish",price:10,img:"https://i0.wp.com/aquariumtidings.com/wp-content/uploads/2021/01/Goldfish-Bowl.jpg?fit=2401%2C1601&ssl=1"},
    {id:2,name:"Aquarium Plant",price:5,img:"https://images-cdn.ubuy.co.in/66113951ab2bd61e1f1d2687-dpowerful-plastic-fish-tank-plants.jpg"},
    {id:3,name:"LED Aquarium Light",price:25,img:"https://www.petzlifeworld.in/cdn/shop/products/81Wup8LvTuL._SX679.jpg?v=1649059482&width=1445"},
    {id:4,name:"Tropical Fish Set",price:30,img:"https://blog.warehouse-aquatics.co.uk/wp-content/uploads/2021/05/Find-the-best-place-to-put-a-fish-tank-768x538.jpg"}
];

let cart = [];

// Display products
function displayProducts(){
    const container = document.getElementById("products-container");
    container.innerHTML = "";
    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>Price: $${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        container.appendChild(card);
    });
}

// Add product to cart
function addToCart(id){
    const product = products.find(p => p.id === id);
    cart.push(product);
    displayCart();
    alert(product.name + " added to cart");
}

// Display cart
function displayCart(){
    const cartItems = document.getElementById("cart-items");
    cartItems.innerHTML = "";
    let total = 0;
    cart.forEach((item,index)=>{
        total += item.price;
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `<span>${item.name} - $${item.price}</span>
                         <button onclick="removeFromCart(${index})">Remove</button>`;
        cartItems.appendChild(div);
    });
    document.getElementById("total").innerText = "Total: $" + total;
}

// Remove from cart
function removeFromCart(index){
    cart.splice(index,1);
    displayCart();
}

// Checkout
function checkout(){
    if(cart.length===0){ alert("Your cart is empty!"); return; }
    alert("Thank you for your purchase!");
    cart = [];
    displayCart();
}

// Shop Now button scroll
document.getElementById("shop-now-btn").addEventListener("click", ()=>{
    document.getElementById("products").scrollIntoView({ behavior:"smooth" });
});

// Checkout button click
document.getElementById("checkout-btn").addEventListener("click", checkout);

// Initialize
document.addEventListener("DOMContentLoaded", displayProducts);