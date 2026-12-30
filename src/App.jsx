import { useState } from "react";
import "./App.css";
import Home from "./pages/Home";

function App() {
const [cartItems, setCartItems] = useState([]);

function addToCart(product) {
setCartItems([...cartItems, product]);
}

return (
<Home    cartItems={cartItems}    cartCount={cartItems.length}    addToCart={addToCart}  />
);
}

export default App;
