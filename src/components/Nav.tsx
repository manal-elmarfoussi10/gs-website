"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, LogIn, UserPlus } from "lucide-react";

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [logoSrc, setLogoSrc] = useState("/logo.png");
  const pathname = usePathname();

  // Detect if user is on homepage
  const isHomePage = pathname === "/" || pathname === "/#home";

  useEffect(() => {
    const handleScroll = () => {
      if (isHomePage) {
        const scrolled = window.scrollY > 20;
        setIsScrolled(scrolled);
        setLogoSrc(scrolled ? "/logo-dark.png" : "/logo.png");
      } else {
        setIsScrolled(true);
        setLogoSrc("/logo-dark.png");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);

  const menuItems = [
    { name: "Accueil", href: "/" },
    { name: "Offre", href: "/offre" },
    { name: "Demo", href: "/demo" },
    { name: "Qui sommes nous", href: "/qui-sommes-nous" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-lg shadow-md border-b border-gray-200"
          : "bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="/"
          className="flex items-center"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <motion.img
            src={logoSrc}
            alt="GS Auto Logo"
            className="h-14 w-auto md:h-16 transition-all duration-300"
            whileHover={{ rotate: [0, -3, 3, 0] }}
            transition={{ duration: 0.5 }}
          />
        </motion.a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-2">
          {menuItems.map((item, index) => (
            <motion.a
              key={item.name}
              href={item.href}
              className={`relative px-5 py-3 rounded-xl font-semibold text-lg transition-all duration-300 ${
                isScrolled
                  ? "text-gray-800 hover:text-orange-600 hover:bg-orange-50/70"
                  : "text-white hover:text-orange-100 hover:bg-white/10"
              }`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
            >
              {item.name}
              <motion.span
                className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
                whileHover={{ width: "70%", x: "-35%" }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          ))}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <motion.a
            href="https://app.gservicesauto.com/login"
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 text-lg ${
              isScrolled
                ? "border-2 border-orange-500 text-orange-600 hover:bg-orange-50 hover:shadow-md"
                : "border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50"
            }`}
            whileHover={{ scale: 1.05, y: -2 }}
          >
            <LogIn className="w-5 h-5" />
            <span>Se connecter</span>
          </motion.a>

          <motion.a
            href="https://app.gservicesauto.com/register"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-lg bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
          >
            <UserPlus className="w-5 h-5" />
            <span>S&apos;inscrire</span>
          </motion.a>
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className={`lg:hidden p-3 rounded-xl transition-all duration-300 ${
            isScrolled
              ? "text-gray-700 hover:bg-gray-100"
              : "text-white hover:bg-white/10"
          }`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </motion.button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-gray-200 shadow-xl"
          >
            <div className="px-6 py-8 space-y-6">
              {menuItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="block text-gray-800 hover:text-orange-600 font-semibold py-3 text-lg border-b border-gray-100 last:border-b-0"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </motion.a>
              ))}

              <div className="pt-6 space-y-4">
                <motion.a
                  href="https://app.gservicesauto.com/login"
                  className="w-full inline-flex items-center justify-center gap-3 rounded-xl border-2 border-orange-500 text-orange-600 hover:bg-orange-50 py-4 font-semibold text-lg"
                  whileHover={{ scale: 1.02 }}
                >
                  <LogIn className="w-5 h-5" />
                  Se connecter
                </motion.a>

                <motion.a
                  href="https://app.gservicesauto.com/register"
                  className="w-full inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-4 font-semibold text-lg shadow-md hover:shadow-xl"
                  whileHover={{ scale: 1.02 }}
                >
                  <UserPlus className="w-5 h-5" />
                  S&apos;inscrire
                </motion.a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}