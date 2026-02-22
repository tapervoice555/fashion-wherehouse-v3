const products = [
  {name:"Maison Margiela Sneakers", price:650, img:"https://via.placeholder.com/200"},
  {name:"Nike Tech Fleece", price:120, img:"https://via.placeholder.com/200"}
];

let cart = [];

const container = document.getElementById("products");

function renderProducts() {
  container.innerHTML = "";
  products.forEach((p,i)=>{
    container.innerHTML += `
      <div class="product">
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <button onclick="addToCart(${i})">Add to Cart</button>
      </div>
    `;
  });
}

function addToCart(i){
  cart.push(products[i]);
  document.getElementById("cart-count").innerText = cart.length;
}

function checkout(){
  if(cart.length===0){ alert("Your cart is empty"); return; }
  window.location.href = "stripe.html"; // we’ll integrate Stripe here
}

renderProducts();