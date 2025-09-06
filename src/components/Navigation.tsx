import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Plus, Minus } from "lucide-react"; // 👈 Added Plus & Minus icons

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false); // 👈 State for Services dropdown
  const navigate = useNavigate();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
    { name: "Careers", href: "/career" },
  ];

  const serviceLinks = [
    { name: "CNC & VMC Services", href: "/services/cnc-vmc" },
    { name: "Car Design Services", href: "/services/car-services" },
    { name: "Tour & Travells Services", href: "/services/tours-travelling" },
  ];

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !(event.target)?.closest(".mobile-menu")) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-border/50 shadow-[var(--shadow-card)]">
      <div className="w-full px-3">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img
              src="/assets/logo.jpeg"
              alt="Mahabali Development Logo"
              className="h-12 w-12 object-fill"
            />
            <h1 className="text-xl md:text-2xl font-bold text-orange-500">
              Mahabali Development
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-center flex-1 space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="text-white transition-[var(--transition-smooth)] font-medium"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center space-x-4 pr-4">
            <Button className="bg-white text-black border font-semibold py-2 px-4 shadow-md hover:bg-orange-500 hover:text-white transition-all">
              Login
            </Button>
            <Link to="/contact">
              <Button className="btn-primary">Get Quote</Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button size="sm" onClick={() => setIsOpen(!isOpen)} className="p-3">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-black" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <>
            <div
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsOpen(false)}
            />
            <div className="mobile-menu fixed top-0 left-0 h-full w-80 bg-gradient-dark border-r border-border/50 z-50 md:hidden animate-slide-in-right">
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b bg-black border-border/50">
                  <div className="flex items-center space-x-2">
                    <img
                      src="/assets/logo.jpeg"
                      alt="Mahabali Development Logo"
                      className="h-14 w-14 object-contain"
                    />
                    <h2 className="text-xl font-bold text-orange-500 px-3">
                      Mahabali Development
                    </h2>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsOpen(false)}
                    className="p-2 hover:bg-primary/20"
                  >
                    <X className="w-6 h-6 text-black bg-yellow-500" />
                  </Button>
                </div>

                {/* Navigation Links */}
                <div className="flex-1 px-6 py-8 space-y-2">
                  {navItems.map((item) =>
                    item.name === "Services" ? (
                      <div key={item.name} className="space-y-2">
                        <button
                          onClick={() => setIsServicesOpen(!isServicesOpen)}
                          className="flex justify-between items-center w-full px-4 py-3 text-black bg-yellow-500 hover:bg-orange-600 rounded-lg font-medium"
                        >
                          {item.name}
                          {isServicesOpen ? (
                            <Minus className="w-5 h-5" />
                          ) : (
                            <Plus className="w-5 h-5" />
                          )}
                        </button>
                        {isServicesOpen && (
                          <div className="pl-4 space-y-2">
                            {serviceLinks.map((service) => (
                              <Link
                                key={service.name}
                                to={service.href}
                                onClick={() => setIsOpen(false)}
                                className="block px-4 py-2 text-black bg-yellow-400 hover:bg-yellow-500 rounded-lg text-sm"
                              >
                                {service.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        key={item.name}
                        to={item.href}
                        onClick={() => setIsOpen(false)}
                        className="block px-4 py-3 text-black bg-yellow-500 hover:bg-yellow-600 rounded-lg font-medium"
                      >
                        {item.name}
                      </Link>
                    )
                  )}
                </div>

                {/* Contact Info */}
                <div className="p-6 border-t border-border/50 space-y-4">
                  <a
                    href="tel:+919876543210"
                    className="flex items-center space-x-3 text-white"
                  >
                    <div className="p-2 bg-primary/20 rounded-lg">
                      <Phone className="w-4 h-4 text-primary" />
                    </div>
                    <span className="font-medium">+91 98765 43210</span>
                  </a>
                  <div className="space-y-3">
                    <Button className="bg-white text-black border w-full font-semibold shadow-md hover:bg-orange-500 hover:text-white">
                      Login
                    </Button>
                    <Button
                      className="btn-primary w-full"
                      onClick={() => {
                        setIsOpen(false);
                        navigate("/contact");
                      }}
                    >
                      Get Free Quote
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
