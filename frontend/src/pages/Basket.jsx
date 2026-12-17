import {useState} from "react";

function Basket({basket, setNewBasket, placeOrder}) {
    function increase(id) {
        setNewBasket(previousBasket =>
            previousBasket.map(item => item.id === id? { ...item, quantity:item.quantity + 1 }:item)
        );
    }
    function decrease(id) {
        setNewBasket(previousBasket =>
            previousBasket.map(item => item.id === id? { ...item, quantity:item.quantity - 1 }:item)
                .filter(item => item.quantity > 0)
        );
    }
    function delItem(id) {
        setNewBasket(previousBasket => previousBasket.filter(item => item.id !== id))
    }

    const total = basket.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const [deliveryMethod, setDeliveryMeth] = useState("Pickup")
    const [errMessage, setErrMessage] = useState("");
    const [confirmation, setConfirmation] = useState(null)
    function orderHandling() {
        if (basket.length === 0) {
            setErrMessage("The basket is empty.");
            return;
        }
        const newOrder = placeOrder({
            deliveryMethod
        });

        if (newOrder) {
            setErrMessage("");
            setConfirmation(newOrder);
            setDeliveryMeth("Pickup")
        }
    }
    return (
        <main className="page-content">
            <div className={"rounded center-bar"}>
                <h2>Basket</h2>
            </div>
            <br/>
            {basket.length === 0 ? (
                <div className={"rounded center-bar"}>
                    <h4>Your basket is currently empty.</h4>
                </div> ) : (
                <div className={"basket"}>
                    {basket.map(item => (
                        <div className={"basket-item rounded"} key={item.id}>
                            <img
                                src={item.image}
                                alt={item.title}
                                className={"basket-image"}
                            />
                            <div className={"basket-info"}>
                                <h3>{item.title}</h3>
                                <p>
                                    £{item.price.toFixed(2)} each | Quantity: x{item.quantity}
                                </p>
                                <div className={"quantity-controls"}>
                                    <button onClick={() => decrease(item.id)}>-</button>
                                    <button onClick={() => increase(item.id)}>+</button>
                                </div>
                            </div>
                            <div className={"basket-item-actions"}>
                                <p>Total: £{(item.price * item.quantity).toFixed(2)}</p>
                                <button className={"clickable-button aligned-right"} onClick={() => delItem(item.id)}>Remove from basket</button>
                            </div>
                        </div>
                    ))}
                    <div className={"rounded center-bar"}>
                        <h4>Total: £{(total).toFixed(2)}</h4>
                    </div>
                </div>
            )}
            <br/>
            <section className={"rounded center-bar"}>
                <p>Would you like to collect your order at a shop or have it delivered?</p>
                <div className={"delivery-options"}>
                    <button type={"button"} className={deliveryMethod === "Pickup" ? "delivery-option true rounded" : "delivery-option rounded"}
                    onClick={() => setDeliveryMeth("Pickup")}>
                        <h2>Pick up</h2>
                    </button>
                    <button type={"button"} className={deliveryMethod === "Deliver" ? "delivery-option true rounded" : "delivery-option rounded"}
                            onClick={() => setDeliveryMeth("Deliver")}>
                        <h2>Deliver</h2>
                    </button>
                </div>
            </section>

            <section className={"checkout rounded"}>
                <h2>Card Information</h2>
                <p>Please note this exists for demonstration purposes only. Do not put a real card number here.</p>
                <h4>Enter the number here:</h4>
                <input className={"rounded"} type={"text"} inputMode={"numeric"} maxLength={19} placeholder={"XXXX-XXXX-XXXX-XXXX"}></input>
            </section>
            <div>
                {errMessage && (
                    <p className={"checkout-error"}>
                        {errMessage}
                    </p>
                )}
                <button type={"button"} className={"place-order-button clickable-button"} onClick={orderHandling}>Click here to order</button>
            </div>

            {confirmation && (
                <div className={"confirmation-overlay"}>
                    <div className={"confirmation-panel"}>
                        <h2>Your order has been placed!</h2>
                        <p>Thank you for donating to this charity. Your order has been successfully submitted.</p>
                        <button className={"place-order-button"} onClick={()=> setConfirmation(null)}>
                            Continue
                        </button>
                    </div>
                </div>
            )}
        </main>
    );
}

export default Basket;