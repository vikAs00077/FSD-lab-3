import { useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      /* ===== Global Reset & Font ===== */
      * { box-sizing: border-box; }

      body {
        background-color: #0d0d14;
        color: #e2e8f0;
        font-family: 'Inter', system-ui, -apple-system, sans-serif;
        scroll-behavior: smooth;
      }

      /* ===== Navbar ===== */
      .navbar-brand {
        letter-spacing: 1px;
        color: #fbbf24 !important;
      }

      /* ===== Hero Section ===== */
      .hero-section {
        background: radial-gradient(ellipse at 60% 40%, #1e1b4b 0%, #0d0d14 60%),
                    linear-gradient(135deg, #0d0d14 0%, #131324 100%);
        min-height: 100vh;
        display: flex;
        align-items: center;
        border-bottom: 1px solid #1e1e3a;
      }

      /* ===== Projects Section ===== */
      .projects-section {
        background: linear-gradient(180deg, #0d0d14 0%, #0f172a 100%);
        border-bottom: 1px solid #1e1e3a;
      }

      .project-card {
        background: #141428 !important;
        border-radius: 12px !important;
        transition: transform 0.3s ease, box-shadow 0.3s ease;
        cursor: pointer;
      }

      .project-card:hover {
        transform: translateY(-10px);
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5) !important;
      }

      /* ===== Contact Section ===== */
      .contact-section {
        background: linear-gradient(180deg, #0f172a 0%, #0d0d14 100%);
      }

      .contact-form-card {
        background: #141428;
        border: 1px solid #1e1e3a;
      }

      .contact-info {
        background: #141428;
        border: 1px solid #1e1e3a;
        height: fit-content;
      }

      .form-input {
        background-color: #0d0d14 !important;
        border: 1px solid #2d2d50 !important;
        color: #e2e8f0 !important;
        border-radius: 8px !important;
        padding: 12px 16px !important;
        transition: border-color 0.2s ease, box-shadow 0.2s ease;
      }

      .form-input:focus {
        border-color: #fbbf24 !important;
        box-shadow: 0 0 0 3px rgba(251, 191, 36, 0.15) !important;
        outline: none !important;
      }

      .form-input::placeholder {
        color: #4b5563 !important;
      }

      /* ===== Footer ===== */
      footer {
        background: #080810;
        border-top: 1px solid #1e1e3a;
      }

      /* ===== Scrollbar ===== */
      ::-webkit-scrollbar { width: 6px; }
      ::-webkit-scrollbar-track { background: #0d0d14; }
      ::-webkit-scrollbar-thumb { background: #2d2d50; border-radius: 3px; }
      ::-webkit-scrollbar-thumb:hover { background: #fbbf24; }
    `;
    document.head.appendChild(style);

    // Google Fonts
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap';
    document.head.appendChild(link);

    return () => {
      document.head.removeChild(style);
      document.head.removeChild(link);
    };
  }, []);

  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Projects />
        <Contact />
      </main>
      <footer className="py-4 text-center text-secondary">
        <p className="mb-0">
          © 2025 <span className="text-warning fw-semibold">John Doe</span>. Built with React & Bootstrap.
        </p>
      </footer>
    </>
  );
}

export default App;
