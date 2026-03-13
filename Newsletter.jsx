function Newsletter() {
  return (
    <div className="text-center py-12">

      <h2 className="text-2xl font-semibold mb-2">
        Subscribe now & get 20% off
      </h2>

      <p className="text-gray-500 mb-6">
        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
      </p>

      <div className="flex justify-center">

        <input
          type="email"
          placeholder="Enter your email"
          className="border px-4 py-3 w-80 outline-none"
        />

        <button className="bg-black text-white px-6">
          SUBSCRIBE
        </button>

      </div>

    </div>
  );
}

export default Newsletter;