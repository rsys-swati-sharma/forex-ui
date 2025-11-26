import { FiHome, FiUser, FiPieChart, FiClock } from "react-icons/fi";

export default function BottomNav() {
  return (
    <div className="fixed bottom-0 w-full bg-black border-t border-gray-800 text-gray-400 flex justify-around py-2 text-xs">
      <div className="flex flex-col items-center">
        <FiHome size={18} />
        Home
      </div>
      <div className="flex flex-col items-center opacity-60">
        <FiPieChart size={18} />
        Trade
      </div>
      <div className="flex flex-col items-center opacity-60">
        <FiClock size={18} />
        History
      </div>
      <div className="flex flex-col items-center opacity-60">
        <FiUser size={18} />
        Profile
      </div>
    </div>
  );
}

