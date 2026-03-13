function Hero() {
  return (
    <div className="border border-gray-200 flex flex-col sm:flex-row">

      {/* LEFT SIDE TEXT */}

      <div className="w-full sm:w-1/2 flex items-center justify-center py-16 sm:py-0">

        <div className="text-gray-600">

          <div className="flex items-center gap-2 mb-3">
            <p className="w-8 md:w-11 h-[2px] bg-gray-700"></p>
            <p className="font-medium text-sm md:text-base">
              OUR BESTSELLERS
            </p>
          </div>

          <h1 className="prata-regular text-3xl sm:text-5xl lg:text-6xl leading-relaxed">
            Latest Arrivals
          </h1>

          <div className="flex items-center gap-2 mt-5">
            <p className="font-semibold text-sm md:text-base">
              SHOP NOW
            </p>
            <p className="w-8 md:w-11 h-[1px] bg-gray-700"></p>
          </div>

        </div>

      </div>

      {/* RIGHT SIDE IMAGE */}

      <img
        className="w-full sm:w-1/2"
        src="https://images.unsplash.com/photo-1520975916090-3105956dac38"
        alt="Men Fashion"
      />

    </div>
  );
}

export default Hero;