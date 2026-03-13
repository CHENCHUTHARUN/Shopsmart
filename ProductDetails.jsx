import { useParams } from "react-router-dom";
import products from "../data/products";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductDetails() {

  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return <h2 className="text-center py-20">Product not found</h2>;
  }

  return (
    <div className="max-w-6xl mx-auto py-16 grid md:grid-cols-2 gap-10">

      <img 
        src={product.image} 
        alt={product.name}
        className="w-full rounded"
      />

      <div>

        <h1 className="text-3xl font-bold">
          {product.name}
        </h1>

        <p className="text-xl mt-4">
          ${product.price}
        </p>

        <p className="mt-6 text-gray-600">
          Premium quality fashion product made with comfort and durability.
        </p>

        <button
          className="bg-black text-white px-6 py-3 mt-6"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>

      </div>

    </div>
  );
}

export default ProductDetails;