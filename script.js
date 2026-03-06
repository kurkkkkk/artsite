const products = {

daddy:{
name:"Shirt Daddy Kurk",
price:15.50,
image:"fotos/shirt-daddy-kurk.png"
},

dobbelsteen:{
name:"Shirt Dobbelsteen",
price:16.00,
image:"fotos/shirt-dobbelsteen.png"
},

hondeneten:{
name:"Shirt Hondeneten",
price:18.50,
image:"fotos/shirt-hondeneten.png"
},

mommy:{
name:"Shirt Mommy Stroomloos",
price:17.00,
image:"fotos/shirt-mommy-stroomloos.png"
},

papa:{
name:"Shirt Papa Bondie",
price:17.50,
image:"fotos/shirt-papa-bondie.png"
}

};



/* CART COUNTER */

function updateCartIcon(){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let icon = document.getElementById("cartCount");

if(icon){
icon.innerText = cart.length;
}

}

document.addEventListener("DOMContentLoaded",updateCartIcon);



/* PRODUCT PAGE */

const params = new URLSearchParams(window.location.search);
const product = params.get("product");

if(product && products[product]){

document.getElementById("productName").innerText = products[product].name;
document.getElementById("productPrice").innerText = "€"+products[product].price;
document.getElementById("productImage").src = products[product].image;

}



/* ADD TO CART */

function addToCart(){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.push({
...products[product],
quantity:1
});

localStorage.setItem("cart",JSON.stringify(cart));

updateCartIcon();

alert("Added to cart");

}



/* GO TO CART */

function goToCart(){

window.location.href="cart.html";

}



/* LOAD CART */

function loadCart(){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let container = document.getElementById("cartItems");

if(!container) return;

container.innerHTML="";

let total = 0;

cart.forEach((item,index)=>{

let div=document.createElement("div");

div.className="cart-item";

div.innerHTML=`

<div>
<b>${item.name}</b><br>
€${item.price}
</div>

<div>

<button onclick="changeQty(${index},-1)">-</button>

${item.quantity}

<button onclick="changeQty(${index},1)">+</button>

<button onclick="removeFromCart(${index})">X</button>

</div>

`;

container.appendChild(div);

total += item.price * item.quantity;

});

document.getElementById("totalPrice").innerText="Total: €"+total.toFixed(2);

}

document.addEventListener("DOMContentLoaded",loadCart);



/* QUANTITY */

function changeQty(index,amount){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart[index].quantity += amount;

if(cart[index].quantity <= 0){
cart.splice(index,1);
}

localStorage.setItem("cart",JSON.stringify(cart));

location.reload();

}



/* REMOVE */

function removeFromCart(index){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.splice(index,1);

localStorage.setItem("cart",JSON.stringify(cart));

location.reload();

}



/* SHOP AUTO LOAD */

function loadShop(){

let grid = document.getElementById("shopGrid");

if(!grid) return;

for(let key in products){

let p = products[key];

let div = document.createElement("div");

div.className="product";

div.innerHTML=`

<a href="product.html?product=${key}">
<img src="${p.image}">
</a>

<h3>${p.name}</h3>
<p class="price">€${p.price}</p>

`;

grid.appendChild(div);

}

}

document.addEventListener("DOMContentLoaded",loadShop);



/* CHECKOUT */

function placeOrder(){

localStorage.removeItem("cart");

alert("Order placed!");

window.location.href="index.html";

}