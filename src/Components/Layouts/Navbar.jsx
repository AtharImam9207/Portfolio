import {useEffect, useState} from 'react'
import {Code, Menu, X} from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../../Utils/constants';
import { ScrollToSection, useScrollSpy, } from '../../Hooks/useScrollSpy';

//import { useScrollReveal } from '../../Hooks/useScrollReveal';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const activeSection = useScrollSpy(NAV_LINKS.map(Link => Link.id));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId) => {
    ScrollToSection(sectionId);
    setIsMenuOpen(false);
  }
  return (
    <nav className={`fixed w-full left-0 right-0 py-4 z-50 transition-colors duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}
    style={{transform: 'translateZ(0)' }}
    >
      <div className="max-w-[1320px] mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <Code size={28} className="text-primary" />
            <button 
            onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
            className=' text-2xl font-bold bg-gradient-to-r from-primary via-primary/80 to-primary/30 bg-clip-text text-transparent hover:opacity-80 transition-opacity duration-300'
            aria-label='home'
            >
              {PERSONAL_INFO.name.split(' ')[0]}
            </button>
          </div>

          {/* Desktop Navigator */}
          <nav className='hidden md:flex items-center gap-6'>
            {NAV_LINKS.map((link) => (
              <button 
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`px-4 py-2 font-medium transition-all duration-300 ${activeSection === link.id ? 'text-primary' : 'text-white/80 hover:text-white'}`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className=" hidden md:block iten-center gap-2">
            <button
            onClick={() => window.open(PERSONAL_INFO.resume, '_blank')}
            className="px-7 py-3.5 bg-primary text-black rounded-md font-medium border border-white hover:bg-white/90 transition-colors duration-300"
            >
              Hire Me
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-4 m-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300"
          aria-label="menu"
          aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {/* Mobile Navigator */}
      <div className={`md:hidden bg-black/90 text-primary backdrop-blur-sm shadow-lg gap-6 py-6 transition-transform duration-300 ${isMenuOpen 
        ? 'max-h-96 opacity-100' 
        : 'max-h-0 opacity-0 pointer-events-none'
        }`}>
        <div className="md:hidden overflow-hidden  bg-gradient-to-r from-primary/80 to-primary/30 bg-clip-text text-transparent text-2xl font-bold px-4 py-4">
          {NAV_LINKS.map((link) => (
          <button
          key={link.id}
          onClick={() => handleNavClick(link.id)}
          className={`block w-full text-left px-4 py-4 text-lg font-medium  rounded-lg ${activeSection === link.id ? 'text-primary' : 'text-white/80 hover:text-white'}`}
          >
            {link.label}
          </button>
        ))}
          <button
            onClick={() => handleNavClick('contact')}
            className="mt-3 w-full px-7 py-3.5 bg-primary  text-black rounded-md font-medium border border-white hover:bg-white/90 transition-all duration-300"
          >
            Hire Me
          </button>
          </div>
        </div>
    </nav>
  )
}

export default Navbar