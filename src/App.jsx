import Header from "./components/Header";
import Tabs from "./components/Tabs";
import ForexCard from "./components/ForexCard";
import BottomNav from "./components/BottomNav";

export default function App() {
  return (
    <div className="w-full min-h-screen bg-black text-white flex flex-col">
      <Header />
      <Tabs />

      <div className="flex-1 overflow-y-auto pb-20">
        {[...Array(10)].map((_, i) => (
          <ForexCard key={i} />
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
