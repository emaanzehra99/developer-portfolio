
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import BackToTop from "./components/BackToTop";
import NotebookPage from "./components/NotebookPage";
import Hero from "./components/Hero";
import StatsSection from "./components/StatsSection";
import About from "./components/About";
import Work from "./components/Work";
import Services from "./components/Services";
import Clients from "./components/Clients";
import FAQs from "./components/FAQs";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("portfolio-theme") || "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  return (
    <>
      <NotebookPage>
        <Navbar theme={theme} setTheme={setTheme} />

        <main>
          <Hero />
          <StatsSection />
          <About />
          <Work />
          <Services />
          <Clients />
          <FAQs />
        </main>

        <Footer />
      </NotebookPage>

      <BackToTop />
    </>
  );
}

export default App;
