import React from "react";
import recommend1 from "../assets/recommend 1.png";
import recommend2 from "../assets/recommend 2.png";
import recommend3 from "../assets/recommend 3.png";

const BundleCard = () => {
  return (
    <div className="bg-[#e9e9e9] rounded-xl p-4 max-w-[480px] text-xs md:text-sm font-normal space-y-3">
      {/* Header */}
      <div className="flex items-center justify-center gap-2 text-[#2a2a2a] font-semibold">
        <span className="text-sm">‹</span>
        <span>Beauty Bundle</span>
        <span className="text-sm">›</span>
      </div>

      {/* Bundle items row */}
      <div className="flex flex-col justify-between md:flex-row lg:flex-row ">
        <div className="flex items-center justify-center">
          {/* Item 1 */}
          <div className="flex flex-col items-center text-center">
            <img
              src={recommend1}
              alt="UMF 20+"
              className="mx-auto object-contain h-12 w-12"
            />
            <p className="font-semibold mt-1">UMF 20+</p>
            <select
              aria-label="Select UMF 20+ size"
              className="mt-1 text-xs rounded border border-gray-300 px-1 py-0.5"
            >
              <option>250g</option>
            </select>
          </div>

          {/* Plus */}
          <span className="font-bold text-2xl mb-12">+</span>

          {/* Item 2 */}
          <div className="flex flex-col items-center text-center">
            <img
              src={recommend2}
              alt="UMF 24+"
              className="mx-auto object-contain h-12 w-12"
            />
            <p className="font-semibold mt-1">UMF 24+</p>
            <select
              aria-label="Select UMF 24+ size"
              className="mt-1 text-xs rounded border border-gray-300 px-1 py-0.5"
            >
              <option>250g</option>
            </select>
          </div>

          {/* Plus */}
          <span className="font-bold text-2xl mb-12">+</span>

          {/* Item 3 */}
          <div className="flex flex-col items-center text-center mb-2 ml-2">
            <img
              src={recommend3}
              alt="Wooden spoon"
              className="mx-auto object-contain h-12 w-12"
            />
            <p className="font-semibold mt-1 w-12">Wooden Spoon</p>
          </div>
        </div>

        {/* Price & button */}
        <div className="text-center mt-4">
          <p className="line-through text-xs text-gray-500">$478.75 USD</p>
          <p className="font-semibold text-sm">
            $430.88 USD{" "}
            <span className="text-green-600 font-normal">Save 10%</span>
          </p>
          <button className="mt-2 bg-[#2a2a2a] text-white rounded-full py-2 px-6 text-xs font-semibold tracking-widest">
            ADD BUNDLE TO CART
          </button>
        </div>
      </div>
    </div>
  );
};

export default BundleCard;
