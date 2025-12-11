import HalamanKeuangan from "./pages/HalamanKeuangan";
import { PenyediaKeuangan } from "./context/KonteksKeuangan";
import "./App.css";

export default function App() {
  return (
    <PenyediaKeuangan>
      <HalamanKeuangan />
    </PenyediaKeuangan>
  );
}
