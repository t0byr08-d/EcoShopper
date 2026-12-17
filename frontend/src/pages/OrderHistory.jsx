import React from "react";

function OrderHistory({orders, setOrders}) {
    // Filters down the "orders" list to only those with the "status" key equal to "In Progress"
    const currentOrders = orders.filter(
        order => order.status === "In Progress"
    );
    // Filters down the "orders" list to any entry other than those where the "status" key = "In Progress"
    const prevOrders = orders.filter(
        order => order.status !== "In Progress"
    )
    // Searched the previous orders list and sets the order with the appropriate id field to have the new status parsed.
    function  updateStatus(id, newStatus) {
        setOrders(prevOrders => prevOrders.map(order => order.id === id ? {...order, status: newStatus} : order))
    }
    // Completely empties the order history list under the pretense that the user confirms with the prompt that appears.
    function clearOrderHistory() {
        const confirmation = window.confirm(
            "Would you like to delete all order history?"
        );
        if (confirmation) {
            setOrders([]);
        }
    }
    const [cancellingId, setCancellingId] = React.useState(null);
    // Updates the status of the order with the given id to "Order Cancelled"
    function confirmOrderCancel() {
        updateStatus(cancellingId, "Order Cancelled");
        setCancellingId(null);
    }

    // Returns a strip of HTML that serves as a 'receipt' by using the entered order table. "children" allows the order status buttons to be attached beneath this.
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

    // Returns the main page content, in which a Receipt strip/block is made for every member of the current orders list and the previous orders list by first checking to see if there are descendants of the list, and then mapping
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