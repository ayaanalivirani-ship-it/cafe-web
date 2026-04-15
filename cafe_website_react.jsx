<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Brew Haven Cafe - Mumbai</title>
  <style>
    body { margin: 0; font-family: Arial, sans-serif; background: #fff8f0; }
    nav { display: flex; justify-content: space-between; padding: 15px 30px; background: white; box-shadow: 0 2px 5px rgba(0,0,0,0.1);} 
    nav h1 { margin: 0; }
    nav a { margin: 0 10px; text-decoration: none; color: #333; }

    .hero { text-align: center; padding: 100px 20px; background: url('https://images.unsplash.com/photo-1509042239860-f550ce710b93') center/cover; color: white; }
    .hero h2 { font-size: 48px; }

    .section { padding: 50px 20px; text-align: center; }
    .menu { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px,1fr)); gap: 20px; }
    .item { background: white; padding: 20px; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);} 

    button { padding: 10px 15px; background: #6b4f4f; color: white; border: none; border-radius: 5px; cursor: pointer; }

    .cart { position: fixed; right: 20px; top: 80px; background: white; padding: 15px; border-radius: 10px; width: 250px; box-shadow: 0 2px 10px rgba(0,0,0,0.2);} 

    footer { background: #222; color: white; text-align: center; padding: 15px; }
  </style>
</head>
<body>

<nav>
  <h1>☕ Brew Haven</h1>
  <div>
    <a href="#menu">Menu</a>
    <a href="#about">About</a>
    <a href="#contact">Contact</a>
  </div>
</nav>

<section class="hero">
  <h2>Welcome to Brew Haven</h2>
  <p>Best Cafe in Mumbai for Coffee & Chill</p>
</section>

<section id="menu" class="section">
  <h2>Menu</h2>
  <div class="menu" id="menuItems"></div>
</section>

<div class="cart" id="cart">
  <h3>🛒 Cart</h3>
  <ul id="cartItems"></ul>
  <p><strong>Total: ₹<span id="total">0</span></strong></p>
  <button onclick="checkout()">Checkout</button>
</div>

<section id="about" class="section">
  <h2>About Us</h2>
  <p>Located in Mumbai, Brew Haven serves premium coffee with a cozy vibe.</p>
</section>

<section id="contact" class="section">
  <h2>Contact</h2>
  <p>Mumbai, India</p>
  <p>+91 98765 43210</p>
</section>

<footer>
  © 2026 Brew Haven Cafe
</footer>

<script>
  const menu = [
    { name: "Espresso", price: 150 },
    { name: "Cappuccino", price: 200 },
    { name: "Latte", price: 220 },
    { name: "Mocha", price: 250 },
    { name: "Cold Coffee", price: 180 },
    { name: "Croissant", price: 120 }
  ];

  const cart = [];

  function renderMenu() {
    const menuDiv = document.getElementById("menuItems");
    menu.forEach((item, index) => {
      menuDiv.innerHTML += `
        <div class="item">
          <h3>${item.name}</h3>
          <p>₹${item.price}</p>
          <button onclick="addToCart(${index})">Add to Cart</button>
        </div>`;
    });
  }

  function addToCart(index) {
    cart.push(menu[index]);
    updateCart();
  }

  function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const total = document.getElementById("total");

    cartItems.innerHTML = "";
    let sum = 0;

    cart.forEach(item => {
      cartItems.innerHTML += `<li>${item.name} - ₹${item.price}</li>`;
      sum += item.price;
    });

    total.innerText = sum;
  }

  function checkout() {
    alert("Order placed! (Demo only)");
  }

  renderMenu();
</script>

</body>
</html>
