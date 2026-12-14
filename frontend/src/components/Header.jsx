// This 
import { Link } from "react-router-dom";

function Header() {
    return (
        <header className ="header">
            <Link to="/" className="logo">
                <img
                    src="/src/assets/ecoshopper_logo.png"
                    alt="EcoShopper"
                    className={"logo"}
                />
            </Link>
            <h1 className="title">EcoShopper</h1>

            <nav className="navigation">
                <Link to="/">Products</Link>
                <Link to="/basket">Basket</Link>
                <Link to="/orders">Order History</Link>
            </nav>
        </header>
    );
}

export default Header;