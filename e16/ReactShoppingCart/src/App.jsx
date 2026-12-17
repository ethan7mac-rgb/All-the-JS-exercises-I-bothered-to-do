import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { getMonitors } from "../monitor-service.mjs";
import Menu from "./Menu.jsx";
import ShoppingCart from "./ShoppingCart.jsx";

const monitors = getMonitors();

function App() {
    const [cart, setCart] = useState([]);

    function addToCart(monitor) {
        setCart((currentCart) => (
            currentCart.some((item) => item.id === monitor.id)
                ? currentCart
                : [...currentCart, monitor]
        ));
    }

    function showCart() {
        const monitorIds = cart.map(({ id }) => id).join("\n");
        window.alert(monitorIds || "Your shopping cart is empty.");
    }

    const cartIds = new Set(cart.map(({ id }) => id));

    return (
        <main className="container-fluid px-4 px-lg-5 py-2">
            <ShoppingCart count={cart.length} onClick={showCart} />
            <Menu
                monitors={monitors}
                cartIds={cartIds}
                onAddToCart={addToCart}
            />
        </main>
    );
}

export default App;
