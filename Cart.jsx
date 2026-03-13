import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {

  const { cart, removeFromCart } = useContext(CartContext);

  const subtotal = cart.reduce(
    (total, item) => total + item.price,
    0
  );

  return (
    <div className="max-w-6xl mx-auto p-6">

      <h1 className="text-2xl font-bold mb-6">
        Shopping Cart
      </h1>

      {cart.map((item) => (

        <div
          key={item.id}
          className="flex justify-between items-center border-b py-6"
        >

          {/* LEFT: IMAGE */}

          <div className="flex gap-6">

            <img
              src={item.image}
              alt={item.name}
              className="w-28 h-28 object-cover"
            />

            {/* PRODUCT DETAILS */}

            <div>

              <h2 className="font-semibold text-lg">
                {item.name}
              </h2>

              <p className="text-green-600 text-sm">
                In Stock
              </p>

              <p className="text-sm text-gray-500">
                FREE Delivery
              </p>

              {/* Quantity Controls */}

              <div className="flex items-center gap-3 mt-3">

                <button className="border px-2">-</button>

                <span>1</span>

                <button className="border px-2">+</button>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 ml-6"
                >
                  Delete
                </button>

              </div>

            </div>

          </div>

          {/* RIGHT: PRICE */}

          <p className="font-bold text-lg">
            ${item.price}
          </p>

        </div>

      ))}

      {/* SUBTOTAL */}

      <div className="text-right mt-6 text-xl font-semibold">

        Subtotal ({cart.length} items): ${subtotal}

      </div>

    </div>
  );
}

export default Cart;