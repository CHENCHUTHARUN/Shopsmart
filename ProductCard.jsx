import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

function ProductCard({ product }) {

  const { addToCart } = useContext(CartContext);

  return (
    <div className="border p-4 rounded hover:shadow-lg">

      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
        />
      </Link>

      <h3 className="mt-2 font-semibold">{product.name}</h3>

      <div className="flex justify-between items-center">

        <p>${product.price}</p>

        <button
          onClick={() => addToCart(product)}
          className="p-2 hover:bg-gray-200 rounded"
        >
          <ShoppingCart size={20} />
        </button>

      </div>

    </div>
  );
}

export default ProductCard;