import { Route, Routes } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { AppShell } from "@/components/AppShell";
import { AboutPage } from "@/pages/AboutPage";
import { HomePage } from "@/pages/HomePage";
import { PlayPage } from "@/pages/PlayPage";
import { ResultPage } from "@/pages/ResultPage";

const App = () => (
  <AppShell>
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/play" element={<PlayPage />} />
        <Route path="/result" element={<ResultPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </AnimatePresence>
  </AppShell>
);

export default App;


