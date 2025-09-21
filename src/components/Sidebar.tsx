"use client";

import React from "react";
import { FilterState } from "../types/product"; // Adjust path if needed

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onFiltersChange: (newFilters: FilterState) => void;
  categories: string[];
  colors: string[];
}

export default function Sidebar({
  categories,
  colors,
}: SidebarProps) {
  const [price, setPrice] = React.useState(20);
  const [selectedColor, setSelectedColor] = React.useState("blue");
  const [selectedBrand, setSelectedBrand] = React.useState("Nike Airmax");
  const [showMore, setShowMore] = React.useState(false);

  // Optionally, you can update filters here if needed, with onFiltersChange

  return (
    <aside
      className={"w-[340px] bg-gray-50 p-6 rounded-lg space-y-[50px] transition-transform duration-300"}
    >


      {/* Hot Deals */}
      <div className="w-[345px] h-[560px] bg-white p-4 rounded shadow">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Hot Deals</h3>
        <ul className="space-y-12 text-base">
          {[
            { label: "Nike", count: 2 },
            { label: "Airmax", count: 48 },
            { label: "Nike", count: 14 },
            { label: "Adidas", count: 15 },
            { label: "Vans", count: 23 },
            { label: "All Stars", count: 1 },
            { label: "Adidas", count: 95 },
          ].map((deal, idx) => (
            <li
              key={idx}
              className={`flex justify-between cursor-pointer ${
                deal.label === "Airmax"
                  ? "text-blue-500 font-medium"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              {deal.label}
              <span
                className={
                  deal.label === "Airmax" ? "text-blue-500" : "text-gray-400"
                }
              >
                {deal.count}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Price (single slider) */}
      <div className="w-[345px] h-[203px] bg-white p-4 rounded shadow">
        <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase">
          Price
        </h3>
        <div className="flex justify-between text-sm text-gray-700 mb-2">
          <span>Selected Price:</span>
          <span>${price}.99</span>
        </div>
        <input
          type="range"
          min="10"
          max="30"
          value={price}
          onChange={(e) => {
            setPrice(+e.target.value);
            // Optionally notify parent filter change
            // onFiltersChange({ ...filters, priceRange: [+e.target.value, filters.priceRange[1]] })
          }}
          className="w-full accent-blue-500"
        />
      </div>

      {/* Color */}
      <div className="w-[345px] h-[152px] bg-white p-4 rounded shadow">
        <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase">
          Color
        </h3>
        <div className="flex flex-wrap gap-4">
          {(colors.length > 0 ? colors : [
            "blue",
            "red",
            "black",
            "yellow",
            "pink",
            "rose",
            "green",
            "purple",
            "orange",
          ])
            .slice(0, showMore ? colors.length : 6)
            .map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`w-8 h-8 rounded-full border-2 ${
                  selectedColor === color
                    ? "border-blue-400 ring-2 ring-blue-300"
                    : "border-transparent"
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
        </div>
        {(colors.length > 6 || colors.length === 0) && (
          <button
            onClick={() => setShowMore(!showMore)}
            className="mt-3 text-sm text-blue-500 font-medium hover:underline"
          >
            {showMore ? "Show Less" : "Show More"}
          </button>
        )}
      </div>

      {/* Brand */}
      <div className="w-[345px] h-[309px] bg-white p-6 rounded shadow">
        <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase">
          Brand
        </h3>
        <ul className="space-y-8 text-base">
          {(categories.length > 0 ? categories : [
            "Nike",
            "Nike Airmax",
            "Adidas",
            "Siemens",
          ]).map((brand) => (
            <li
              key={brand}
              className={`flex justify-between cursor-pointer ${
                selectedBrand === brand
                  ? "text-blue-500 font-medium"
                  : "text-gray-800"
              }`}
              onClick={() => setSelectedBrand(brand)}
            >
              {brand}
              <span
                className={
                  selectedBrand === brand ? "text-blue-500" : "text-gray-400"
                }
              >
                99
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* More button */}
      <div className="w-[345px] h-[80px] bg-white p-4 rounded shadow">
        <button className="w-full py-3 text-center font-bold text-gray-800 bg-gray-100 rounded-md hover:bg-gray-200">
          MORE
        </button>
      </div>
    </aside>
  );
}
