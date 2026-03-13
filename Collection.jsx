import { useContext, useState } from "react";
import products from "../data/products";
import { CartContext } from "../context/CartContext";

function Collection() {

  const { addToCart } = useContext(CartContext);

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 5;

  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;

  const currentProducts = products.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(products.length / productsPerPage);

  return (
    <div className="max-w-6xl mx-auto py-20">

      <h1 className="text-4xl font-bold text-center mb-10">
        Our Collection
      </h1>

      <div className="grid grid-cols-5 gap-8">

        {currentProducts.map((product) => (

          <div
            key={product.id}
            className="border p-4 rounded shadow"
          >

            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover"
            />

            <h2 className="text-lg font-semibold mt-2">
              {product.name}
            </h2>

            <p className="text-gray-600">
              ${product.price}
            </p>

            <button
              onClick={() => addToCart(product)}
              className="bg-black text-white px-4 py-2 mt-3 w-full"
            >
              Add to Cart
            </button>

          </div>

        ))}

      </div>


      {/* Pagination */}

      <div className="flex justify-center mt-10 gap-6">

        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="bg-black text-white px-5 py-2 rounded"
        >
          Previous
        </button>

        <p className="text-lg font-semibold">
          Page {currentPage} / {totalPages}
        </p>

        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="bg-black text-white px-5 py-2 rounded"
        >
          Next
        </button>

      </div>

    </div>
  );
}

export default Collection;