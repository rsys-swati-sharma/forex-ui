import { FiMenu, FiFilter } from "react-icons/fi";

export default function Header() {
  return (
    <div className="flex justify-between items-center px-4 py-4">
      <FiMenu size={22} />
      <div className="text-sm tracking-widest opacity-70">FOREX</div>
      <FiFilter size={20} />
    </div>
  );
}

