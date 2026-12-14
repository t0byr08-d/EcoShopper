const stock = [
    {
        "id": 1,
        "title": "Excessive long name Fur Coat with an even longer name btw",
        "price": 10.00,
        "description": "Made of fake fibers fake cotton fake everything do not buy this.",
        "image": "/src/assets/furcoat.png"
    },
    {
        "id": 2,
        "title": "Jeans",
        "price": 13.00,
        "description": "And they have have dry rot.",
        "image": "/src/assets/jeans.png"
    },
    {
        "id": 3,
        "title": "Other Jeans",
        "price": 100.99,
        "description": "And these have dry rot too btw",
        "image": "/src/assets/jeans.png"
    },
    {
        "id": 4,
        "title": "Other Jeans",
        "price": 100.99,
        "description": "And these have dry rot too btw",
        "image": "/src/assets/jeans.png"
    },
    {
        "id": 5,
        "title": "Other Jeans",
        "price": 100.99,
        "description": "And these have dry rot too btw",
        "image": "/src/assets/jeans.png"
    },
    {
        "id": 6,
        "title": "Other Jeans",
        "price": 100.99,
        "description": "And these have dry rot too btw",
        "image": "/src/assets/jeans.png"
    },
    {
        "id": 7,
        "title": "Other Jeans",
        "price": 100.99,
        "description": "And these have dry rot too btw",
        "image": "/src/assets/jeans.png"
    },
    {
        "id": 8,
        "title": "Other Jeans",
        "price": 100.99,
        "description": "And these have dry rot too btw",
        "image": "/src/assets/jeans.png"
    },
    {
        "id": 9,
        "title": "Other Jeans",
        "price": 100.99,
        "description": "And these have dry rot too btw",
        "image": "/src/assets/jeans.png"
    },
]

function Products({addNewToBasket}) {
    return (
        <main className="page-content">
            <div className="product-grid">
                {stock.map(product => (
                    <article className="product-card" key={product.id}>
                        <img
                            src={product.image}
                            alt={product.title}
                            className="product-image rounded"
                        />
                        <p className={"product-price rounded"}>
                            {product.title}
                            <br/>
                            £{product.price.toFixed(2)} |
                            <button className="clickable-button"
                                    onClick={() => addNewToBasket(product)}>
                                Add to basket
                            </button>
                        </p>
                    </article>
                ))}
            </div>
        </main>
    );
}

export default Products;