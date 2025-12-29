let cart = JSON.parse(localStorage.getItem("cart")) || [];
function addToCart(product) {
  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  document.querySelector(".cart-count").innerText = cart.length;
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}

"use client";
import { createContext, useState } from "react";

export const CartContext = createContext();

export default function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = product => {
    setCart(prev => [...prev, product]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart }}>
      {children}
    </CartContext.Provider>
  );
}

emailjs.send("service_id", "template_id", {
  customer_name: "Nira",
  order_total: "₦63,500"
});

function deleteProduct(id) {
  if (confirm("Delete this product?")) {
    products = products.filter(p => p.id !== id);
    localStorage.setItem("products", JSON.stringify(products));
    location.reload();
  }
}

function onPaymentSuccess(customerDetails) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  const newOrder = {
    id: Date.now(),
    customer: customerDetails.name,
    phone: customerDetails.phone,
    address: customerDetails.address,
    items: cart,
    total: cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    status: "Pending",
    date: new Date().toLocaleString()
  };

  orders.push(newOrder);

  localStorage.setItem("orders", JSON.stringify(orders));

  localStorage.removeItem("cart"); // clear cart

  window.location.href = "/order-success.html";
}

function changeImage(img) {
  document.getElementById("mainImage").src = img.src;
}

document.querySelectorAll(".lazy-img").forEach(img => {
  img.addEventListener("load", () => {
    img.classList.add("loaded");
  });
});
