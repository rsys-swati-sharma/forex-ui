export default function ForexCard() {
  return (
    <div className="px-4 py-3 border-b border-gray-800 flex items-center">
      {/* Left: flag */}
      <img
        src="https://flagsapi.com/EU/flat/64.png"
        className="w-8 h-8 mr-4"
        alt="flag"
      />

      <div className="flex-1">
        <div className="flex justify-between">
          <div>
            <div className="opacity-70 text-xs">150,000</div>
            <div className="font-semibold">EUR/GBP</div>
            <div className="text-green-profit text-xs">+30 (+23.2%)</div>
          </div>

          <div className="flex gap-4">
            <div className="text-right">
              <div className="text-red-loss">1478.256369</div>
              <div className="text-xs text-gray-500 mt-1">L: 235698</div>
            </div>
            <div className="text-right">
              <div className="text-green-profit">1478.256369</div>
              <div className="text-xs text-gray-500 mt-1">H: 253569</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

