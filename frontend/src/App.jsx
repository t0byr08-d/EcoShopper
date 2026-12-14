import {useState, useEffect} from "react";
import {BrowserRouter, Routes, Route} from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Products from "./pages/Products";
import Basket from "./pages/Basket";
import OrderHistory from "./pages/OrderHistory";

function App() {

    const [basket, newBasket] = useState([]);
    function addNewToBasket(product) {
        newBasket(oldBasket => {
            const existingProduct = oldBasket.find(item => item.id === product.id);
            if (existingProduct) {
                return oldBasket.map(item => item.id === product.id ? {...item, quantity: item.quantity + 1}: item);
            }
            return [...oldBasket, {...product, quantity: 1}];
        });
    }
    const [orders, setOrders] = useState(() => {
        const savedOrders = localStorage.getItem("ecoshopper-orders");
        return savedOrders ? JSON.parse(savedOrders) : [];
    });
    useEffect(() => {
        localStorage.setItem("ecoshopper-orders", JSON.stringify(orders));
    }, [orders])

    function placeOrder(checkoutDetails) {
        if (basket.length === 0) {}
        const total = basket.reduce((sum, item) => sum + item.price * item.quantity, 0)
        const newOrder = {
            id: Date.now(),
            date: new Date().toISOString(),
            items: basket.map(item => ({...item})),
            total: total,
            status: "In Progress",
            deliveryMethod: checkoutDetails.deliveryMethod
        };
        setOrders(previousOrders => [
            ...previousOrders,
            newOrder
        ]);
        newBasket([]);
        return newOrder;
    }

    return (
        <BrowserRouter>
            <div className="website">
                <Header basketCount={basket.reduce(
                    (total, item) => total + item.quantity, 0
                )}/>
                <nav>
                    <Routes>
                        <Route path="/" element={<Products addNewToBasket={addNewToBasket}/>}/>
                        <Route path="/basket" element={<Basket basket={basket} setNewBasket={newBasket} placeOrder={placeOrder}/>}/>
                        <Route path="/orders" element={<OrderHistory orders={orders} setOrders={setOrders}/>}/>
                    </Routes>
                </nav>
                <Footer />

            </div>
        </BrowserRouter>
    );
}

export default App;