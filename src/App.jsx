import Header from "./components/Header";
import Tabs from "./components/Tabs";
import ForexCard from "./components/ForexCard";
import BottomNav from "./components/BottomNav";

export default function App() {
  return (
    <div className="w-full min-h-screen bg-[#1a1a1a] flex justify-center py-6">
      {/* MOBILE SCREEN WRAPPER */}
      <div className="w-[390px] h-full min-h-[700px] bg-black text-white rounded-xl shadow-xl relative overflow-hidden flex flex-col">
        
        <Header />
        <Tabs />

        <div className="flex-1 overflow-y-auto pb-20">
          {[...Array(8)].map((_, i) => (
            <ForexCard key={i} />
          ))}
        </div>

        <BottomNav />
      </div>
    </div>
  );
}
