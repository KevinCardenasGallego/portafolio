import React, { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import Inicio from "./pages/Inicio";
import SobreMi from "./pages/SobreMi";
import Proyectos from "./pages/Proyectos";
import Habilidades from "./pages/Habilidades";
import Experiencia from "./pages/Experiencia";
import Contacto from "./pages/Contacto";
import { DEFAULT_PAGE, isPageId, type PageId } from "./data/pages";

// La página activa vive en el hash (#proyectos) para que cada sección tenga un enlace
// propio y funcionen los botones atrás/adelante del navegador.
function pageFromHash(): PageId {
  const id = window.location.hash.replace(/^#\/?/, "");
  return isPageId(id) ? id : DEFAULT_PAGE;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(pageFromHash);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(pageFromHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'inicio':
        return <Inicio />;
      case 'sobre-mi':
        return <SobreMi />;
      case 'proyectos':
        return <Proyectos />;
      case 'habilidades':
        return <Habilidades />;
      case 'experiencia':
        return <Experiencia />;
      case 'contacto':
        return <Contacto />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar currentPage={currentPage} />
      <main className="main-content">
        {renderPage()}
        <Footer />
      </main>
    </div>
  );
}
