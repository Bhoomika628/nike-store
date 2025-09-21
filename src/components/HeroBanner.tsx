export default function HeroBanner() {
  return (
    <div className="ml-6 w-[1069px] h-[350px] bg-gradient-to-l from-sky-400 to-sky-600 rounded-lg p-2 mb-4 text-white relative overflow-hidden">
      <div className="flex items-center justify-between h-full">
        {/* Left content */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2">Adidas Men Running</h1>
          <h2 className="text-2xl font-bold mb-4">Sneakers</h2>
          <p className="text-blue-100 mb-6">
            Performance and sport lifestyle
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-medium hover:bg-gray-100">
            SHOP NOW
          </button>
        </div>

        {/* Right content (image) */}
        <div className="flex-1 flex justify-center">
          <img
            src="images/top.png"
            alt="Adidas Running Sneakers"
            className="max-w-xs h-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
}
