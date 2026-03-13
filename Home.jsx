import { useState } from "react";
import products from "../data/products";
import ProductCard from "../Components/ProductCard";
import Hero from "../Components/Hero";
import Features from "../Components/Features";
import Newsletter from "../Components/Newsletter";
import { Search } from "lucide-react";

function Home() {

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 15;

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;

  const currentProducts = filteredProducts.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  return (
    <div>

      {/* FULL WIDTH HERO */}
      <Hero />

      {/* PAGE CONTENT */}
      <div className="max-w-7xl mx-auto px-1 py-10">

        <h1 className="text-4xl font-bold mb-6">
          Latest Products
        </h1>

        {/* Search Bar */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center border rounded-lg px-4 py-3 w-full max-w-md shadow-sm">

            <Search size={22} className="text-gray-500" />

            <input
              type="text"
              placeholder="Search products..."
              className="ml-3 outline-none w-full text-lg"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />

          </div>
        </div>

        {/* Products */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">

          {currentProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-6 mt-10">

          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="bg-black text-white px-5 py-2 rounded disabled:opacity-40"
          >
            Previous
          </button>

          <span className="text-lg font-semibold">
            Page {currentPage} / {totalPages || 1}
          </span>

          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages || totalPages === 0}
            className="bg-black text-white px-5 py-2 rounded disabled:opacity-40"
          >
            Next
          </button>

        </div>

        {/* FEATURES SECTION */}
        <Features />

        {/* NEWSLETTER SECTION */}
        <Newsletter />

      </div>

    </div>
  );
}

export default Home;