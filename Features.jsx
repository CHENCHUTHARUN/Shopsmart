import { RefreshCcw, BadgeCheck, Headphones } from "lucide-react";

function Features() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center py-16">

      <div className="flex flex-col items-center">
        <RefreshCcw size={40} />
        <h3 className="font-semibold mt-4">Easy Exchange Policy</h3>
        <p className="text-gray-500 text-sm">
          We offer hassle free exchange policy
        </p>
      </div>

      <div className="flex flex-col items-center">
        <BadgeCheck size={40} />
        <h3 className="font-semibold mt-4">7 Days Return Policy</h3>
        <p className="text-gray-500 text-sm">
          We provide 7 days free return policy
        </p>
      </div>

      <div className="flex flex-col items-center">
        <Headphones size={40} />
        <h3 className="font-semibold mt-4">Best customer support</h3>
        <p className="text-gray-500 text-sm">
          we provide 24/7 customer support
        </p>
      </div>

    </div>
  );
}

export default Features;