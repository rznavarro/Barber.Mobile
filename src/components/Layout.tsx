import React, { ReactNode, useState } from 'react';

interface LayoutProps {
  children: ReactNode;
  currentSection: string;
  onSectionChange: (section: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentSection, onSectionChange }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const sections = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'clients', label: 'Clientes' },
    { id: 'finances', label: 'Finanzas' },
    { id: 'appointments', label: 'Agenda' },
    { id: 'inventory', label: 'Inventario' },
    { id: 'settings', label: 'Configuración' }
  ];

  const handleSectionChange = (sectionId: string) => {
    onSectionChange(sectionId);
    setIsMenuOpen(false); // Close menu on mobile after selection
  };

  return (
    <div className="min-h-screen bg-forest-green">
      {/* Header */}
      <header className="bg-forest-green-dark p-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-white font-great-vibes text-2xl md:text-3xl lg:text-4xl">
            Benjamin Castro
          </h1>
          {/* Hamburger Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden min-h-[44px] min-w-[44px] flex flex-col justify-center items-center text-white"
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-white transition-transform ${isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'}`}></span>
            <span className={`block w-6 h-0.5 bg-white transition-opacity ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
            <span className={`block w-6 h-0.5 bg-white transition-transform ${isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'}`}></span>
          </button>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-forest-green-dark border-t border-gray-300">
        <div className="max-w-6xl mx-auto">
          {/* Desktop Navigation */}
          <div className="hidden md:flex justify-start gap-2 p-2">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => handleSectionChange(section.id)}
                className={`px-4 py-2 min-h-[44px] text-base font-medium transition-colors ${
                  currentSection === section.id
                    ? 'bg-forest-green-light text-white'
                    : 'text-white hover:bg-forest-green'
                }`}
              >
                {section.label}
              </button>
            ))}
          </div>
          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-forest-green-dark border-t border-gray-300 z-50">
              <div className="flex flex-col p-2 space-y-1">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => handleSectionChange(section.id)}
                    className={`px-4 py-3 min-h-[44px] text-left text-base font-medium transition-colors ${
                      currentSection === section.id
                        ? 'bg-forest-green-light text-white'
                        : 'text-white hover:bg-forest-green'
                    }`}
                  >
                    {section.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-4">
        {children}
      </main>
    </div>
  );
};

export default Layout;