import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, Facebook, Youtube, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Sermons", path: "/sermons" },
    { name: "Events", path: "/events" },
    { name: "Contact", path: "/contact" },
    { name: "Donate", path: "/donate" },
  ];

  return (
    <nav className="bg-background/95 backdrop-blur-md border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <NavLink to="/" className="flex items-center space-x-3">
              <img 
                src="/lovable-uploads/d8478321-95a6-4c4c-a7dd-d171f2a07b3f.png" 
                alt="Global Light International Church" 
                className="h-12 w-12 rounded-full object-cover"
              />
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-primary">GLIC</h1>
                <p className="text-xs text-muted-foreground">Global Light International Church</p>
              </div>
            </NavLink>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `px-3 py-2 text-sm font-medium divine-transition ${
                    isActive
                      ? "text-primary border-b-2 border-primary"
                      : "text-foreground hover:text-primary"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
            <Button asChild variant="outline" size="sm">
              <NavLink to="/plan-visit">Plan Your Visit</NavLink>
            </Button>
          </div>

          {/* Social Icons */}
          <div className="hidden lg:flex items-center space-x-4">
            <a href="https://www.facebook.com/glicdallas" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary divine-transition">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="https://www.youtube.com/@glicdallas" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary divine-transition">
              <Youtube className="h-5 w-5" />
            </a>
            <a href="https://www.instagram.com/glicfamily" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary divine-transition">
              <Instagram className="h-5 w-5" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground hover:text-primary"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-2 text-base font-medium divine-transition ${
                      isActive
                        ? "text-primary bg-accent"
                        : "text-foreground hover:text-primary hover:bg-accent"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
              <div className="px-3 py-2">
                <Button asChild variant="outline" size="sm" className="w-full">
                  <NavLink to="/plan-visit" onClick={() => setIsOpen(false)}>
                    Plan Your Visit
                  </NavLink>
                </Button>
              </div>
              <div className="flex items-center justify-center space-x-6 pt-4">
                <a href="https://www.facebook.com/glicdallas" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary divine-transition">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="https://www.youtube.com/@glicdallas" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary divine-transition">
                  <Youtube className="h-5 w-5" />
                </a>
                <a href="https://www.instagram.com/glicfamily" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary divine-transition">
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;