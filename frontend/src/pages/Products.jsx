import { useEffect, useState } from "react";
import Papa from "papaparse";

function Products({addNewToBasket}) {
    // Stores the products loaded from the CSV file
    const [products, setProducts] = useState([]);

    // Checks whether the CSV is still being loaded
    const [loading, setLoading] = useState(true);

    // Stores any errors encountered so they can be shown to the user
    const [error, setError] = useState("");

    // Load the product database when the component is first mounted
    useEffect(() => {
        let active = true;
        async function loadProducts() {
            try {
                // Request the CSV file
                const res = await fetch("/stock.csv");
                if (!res.ok) throw new Error("Could not load product csv.")
                
                // Convert into plain text for parsing
                const csv = await res.text();
                const result = Papa.parse(csv, {
                    header: true,        // as the first row is column titles
                    skipEmptyLines: true
                });

                if (result.errors.length > 0) throw new Error(result.errors[0].message);

                const required = ["ProductID", "Name", "Price", "Description", "ImageURL"];
                const missing = required.filter(field => !result.meta.fields.includes(field)); // check there are no missing fields
                if (missing.length > 0) throw new Error("Missing CSV columns: " + missing.join(", "));

                const loadedProducts = result.data.map((row, index) => {
                    const price = Number(row.Price);

                    // Validate everything
                    if (
                        !row.ProductID?.trim() || // note the ?. syntax in javascript is new-ish, it just returns undefined if ProductID is undefined so .trim() doesn't throw an error.
                        !row.Name?.trim() ||
                        !row.Price?.trim() ||
                        !Number.isFinite(price) ||
                        price < 0
                    ) throw new Error("Invalid product information on CSV row " + (index + 2));

                    return {
                        id: row.ProductID.trim(),
                        title: row.Name.trim(),
                        price,
                        description: row.Description,
                        image: row.ImageURL?.trim() || ""
                    };
                });
                
                const ids = loadedProducts.map(product => product.id);
                if (active) setProducts(loadedProducts);
            } catch (err) {
                if (active) setError(err.message);
            } finally {
                if (active) setLoading(false);
            }
        }

        loadProducts();

        return () => { active = false; };
    }, []);

    // Display a loading message while loading & error if errored
    if (loading) { return <main className="page-content">Loading...</main>; }
    if (error) { return <main className="page-content">Error: {error}</main>; }
    
    return (
        <main className="page-content">
            <div className="product-grid">
                {products.map(product => (
                    <article className="product-card" key={product.id}>
                        <img
                            src={product.image}
                            alt={product.title}
                            className="product-image rounded"
                            loading="lazy"
                        />
                        <p className={"product-price rounded"} title={product.description}>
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