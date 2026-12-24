import { useState } from "react";
import { Search, User, ShoppingBag, ChevronDown, Menu, X } from "lucide-react";
import { shopMenus } from "../../data/mockData.js";
import MegaMenu from "./MegaMenu.jsx";
import SearchOverlay from "../ui/SearchOverlay.jsx";

const leftLinks = [
  { label: "Boutique", slug: "boutique", hasChevron: true },
  { label: "Été", slug: "ete" },
  { label: "Fleurs", slug: "fleurs" },
  { label: "Plantes", slug: "plantes" },
  { label: "Boutique Cadeaux", slug: "cadeaux" },
  { label: "Soldes", slug: "soldes" },
];

export default function Navbar({ onNavigate, cartCount, onOpenCart, onProductClick }) {
  const [openSlug, setOpenSlug] = useState(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const activeMenu = openSlug
    ? { ...shopMenus[openSlug], slug: openSlug }
    : null;

  const handleMobileNavigate = (slug) => {
    onNavigate(slug);
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className="bg-white border-b border-gray-200 relative"
      onMouseLeave={() => setOpenSlug(null)}
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-3 items-center px-6 py-4">

        {/* Navigation gauche (desktop) */}
        <nav className="hidden lg:flex items-center gap-5 font-sans text-sm text-ink justify-self-start">
          {leftLinks.map((link) => (
            <a
              key={link.label}
              href="#"
              onMouseEnter={() => setOpenSlug(link.slug)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.slug);
                setOpenSlug(null);
              }}
              className="flex items-center gap-1 hover:opacity-70 transition-opacity whitespace-nowrap"
            >
              {link.label}
              {link.hasChevron && <ChevronDown size={14} />}
            </a>
          ))}
        </nav>

        {/* Bouton hamburger (mobile uniquement) */}
        <button
          onClick={() => setIsMobileMenuOpen((o) => !o)}
          aria-label="Menu"
          className="lg:hidden justify-self-start hover:opacity-70 transition-opacity"
        >
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Logo central */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("home");
            setOpenSlug(null);
            setIsMobileMenuOpen(false);
          }}
          className="font-sans font-semibold text-lg tracking-logo uppercase text-ink justify-self-center text-center"
        >
          Fleuriste France
        </a>

        {/* Navigation droite (Actions) */}
        <div className="flex items-center gap-5 font-sans text-sm text-ink justify-self-end">
          <a href="#" className="hidden lg:inline hover:opacity-70 transition-opacity whitespace-nowrap">
            Abonnements
          </a>
          <a href="#" className="hidden lg:inline hover:opacity-70 transition-opacity whitespace-nowrap">
            Fidélité
          </a>
          <button
            onClick={() => setIsSearchOpen((o) => !o)}
            aria-label="Rechercher"
            className="hover:opacity-70 transition-opacity"
          >
            <Search size={18} />
          </button>
          <button aria-label="Compte" className="hidden lg:inline-flex hover:opacity-70 transition-opacity">
            <User size={18} />
          </button>
          <button
            onClick={onOpenCart}
            aria-label="Panier"
            className="relative hover:opacity-70 transition-opacity"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-ink text-white text-[10px] font-sans w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>

      </div>

      {/* Panneau menu mobile */}
      {isMobileMenuOpen && (
        <nav className="lg:hidden border-t border-gray-200 bg-white px-6 py-4 flex flex-col gap-1 font-sans text-sm text-ink">
          {leftLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleMobileNavigate(link.slug)}
              className="text-left py-2.5 border-b border-gray-100 hover:opacity-70 transition-opacity"
            >
              {link.label}
            </button>
          ))}
          <a href="#" className="py-2.5 border-b border-gray-100 hover:opacity-70 transition-opacity">
            Same-Day Delivery
          </a>
          <a href="#" className="py-2.5 border-b border-gray-100 hover:opacity-70 transition-opacity">
            Subscriptions
          </a>
          <a href="#" className="py-2.5 border-b border-gray-100 hover:opacity-70 transition-opacity">
            Rewards
          </a>
          <a href="#" className="py-2.5 border-b border-gray-100 hover:opacity-70 transition-opacity">
            Blog
          </a>
          <a href="#" className="py-2.5 border-b border-gray-100 hover:opacity-70 transition-opacity">
            Help
          </a>
          <button className="text-left py-2.5 hover:opacity-70 transition-opacity">
            Account
          </button>
        </nav>
      )}

      <MegaMenu
        menu={activeMenu}
        onNavigate={onNavigate}
        onClose={() => setOpenSlug(null)}
      />

      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onProductClick={onProductClick}
      />
    </header>
  );
}