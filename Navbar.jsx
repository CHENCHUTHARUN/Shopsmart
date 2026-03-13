import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {

  const { cart } = useContext(CartContext);

  return (
    <header className="p-4 shadow flex justify-between items-center">

      <Link to="/" className="text-2xl font-bold">
        ShopSmart.
      </Link>

      <nav className="flex gap-6 items-center">

        <Link to="/">Home</Link>
        <Link to="/collection">Collection</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login">Login</Link>

        <Link to="/cart" className="relative">

          <ShoppingCart size={28} />

          {cart?.length > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              {cart.length}
            </span>
          )}

        </Link>

      </nav>

    </header>
  );
}

export default Navbar;