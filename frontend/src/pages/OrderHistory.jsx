import React from "react";

function OrderHistory({orders, setOrders}) {
    const currentOrders = orders.filter(
        order => order.status === "In Progress"
    );
    const prevOrders = orders.filter(
        order => order.status !== "In Progress"
    )
    function  updateStatus(id, newStatus) {
        setOrders(prevOrders => prevOrders.map(order => order.id === id ? {...order, status: newStatus} : order))
    }
    function clearOrderHistory() {
        const confirmation = window.confirm(
            "Would you like to delete all order history?"
        );
        if (confirmation) {
            setOrders([]);
        }
    }
    const [cancellingId, setCancellingId] = React.useState(null);
    function confirmOrderCancel() {
        updateStatus(cancellingId, "Order Cancelled");
        setCancellingId(null);
    }

    function Receipt({order, children}) {
        return (
            <div className={"receipt"}>
                <p>Order #{order.id}</p>
                <p className={"date"}>
                    Date Placed: {new Date(order.date).toLocaleString()}
                    <p className={order.status === "Completed" ? "status complete" : order.status === "Order Cancelled" ? "status cancelled" : "status in-prog"}>
                        {order.status}
                    </p>
                </p>
                <hr/>
                <div className={"receipt-products"}>
                    {order.items.map(item => (
                        <div className={"receipt-product"} key={item.id}>
                            <span>
                                {item.title} x {item.quantity}
                            </span>
                            <span>
                                {(item.price * item.quantity).toFixed(2)}
                            </span>
                        </div>
                    ))}
                </div>
                <hr/>
                <div className={"receipt-details"}>
                    <p>Collection Method: {order.deliveryMethod}</p>
                </div>
                <hr/>
                <div className={"receipt-total"}>
                    <span>Total:</span>
                    <strong>£{order.total.toFixed(2)}</strong>
                </div>
                {children}
            </div>
        )
    }

    return (
        <main className="page-content">
            <section className={"center-bar"}>
                <h2>Current Orders</h2>
                {currentOrders.length === 0? (
                    <p>There are no current orders.</p>
                ) : (
                    currentOrders.map(order => (
                        <Receipt order={order} key={order.id}>
                            <div className={"receipt-actions"}>
                                <button className={"complete-button"} onClick={()=> updateStatus(order.id, "Completed")}>
                                    Mark as Complete
                                </button>
                                <button className={"cancel-button"} onClick={()=> setCancellingId(order.id)}>
                                    Cancel Order
                                </button>
                            </div>
                            {cancellingId === order.id && (
                                <div className={"confirmation-panel"}>
                                    <h3>Cancel this order?</h3>
                                    <p>
                                        Are you sure you want to cancel this order?
                                        <br/>
                                        <b>ORDER #{order.id}</b>
                                    </p>
                                    <div className={"confirmation-actions"}>
                                        <button onClick={confirmOrderCancel} className={"cancel-button"}>Yes, Cancel</button>
                                        <button onClick={() => setCancellingId(null)} className={"complete-button"}>Go Back</button>
                                    </div>
                                </div>
                            )}
                        </Receipt>
                    ))
                )}
            </section>
            <section className={"center-bar"}>
                <h2>Previous Orders</h2>
                {prevOrders.length === 0?(
                    <p>There are no previous orders.</p>
                ) : (
                    prevOrders.map(order=>(
                        <Receipt order={order} key={order.id}/>
                    ))
                )}
            </section>
            <button className={"clickable-button"} onClick={clearOrderHistory}>
                Clear Order History
            </button>
        </main>
    );
}

export default OrderHistory;