import { loadStripe } from "@stripe/stripe-js";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const stripePromise = loadStripe("pk_test_your_public_key");

function Checkout() {

  const { cart } = useContext(CartContext);

  const handleCheckout = async () => {

    const stripe = await stripePromise;

    const lineItems = cart.map(item => ({
      price: item.priceId, // created in Stripe dashboard
      quantity: item.quantity
    }));

    await stripe.redirectToCheckout({
      lineItems,
      mode: "payment",
      successUrl: "http://localhost:5173",
      cancelUrl: "http://localhost:5173/cart"
    });

  };

  return (
    <div className="text-center py-20">

      <h1 className="text-3xl font-bold">
        Secure Payment
      </h1>

      <button
        onClick={handleCheckout}
        className="bg-black text-white px-6 py-3 mt-6"
      >
        Pay with Stripe
      </button>

    </div>
  );
}

export default Checkout;