export default function Tabs() {
  const tabs = ["Favourites", "Forex", "Crypto", "Indices", "Derivatives"];

  return (
    <div className="flex px-4 space-x-6 text-gray-400 text-sm mb-4">
      {tabs.map((t, idx) => (
        <div
          key={t}
          className={`pb-2 ${
            idx === 1 ? "text-white border-b-2 border-green-profit" : ""
          }`}
        >
          {t}
        </div>
      ))}
    </div>
  );
}

