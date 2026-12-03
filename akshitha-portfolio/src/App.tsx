import { useEffect, useState } from "react";
import { CheckPanel, Contact, Education, Experience, More, Projects, Sidebar, Skills } from "./components";

export default function App() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div className="layout">
      <Sidebar dark={dark} onToggle={() => setDark(!dark)} />
      <main className="content">
        <CheckPanel />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <More />
        <Contact />
      </main>
    </div>
  );
}