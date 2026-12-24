import { useState } from "react";
import IntroScreen from "./components/intro/IntroScreen.jsx";
import AnnouncementBar from "./components/layout/AnnouncementBar.jsx";
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import CookieBanner from "./components/layout/CookieBanner.jsx";
import DemoBanner from "./components/layout/DemoBanner.jsx";
import Hero from "./components/home/Hero.jsx";
import BestSellers from "./components/home/BestSellers.jsx";
import Occasions from "./components/home/Occasions.jsx";
import Reviews from "./components/home/Reviews.jsx";
import Perks from "./components/home/Perks.jsx";
import ShopPage from "./components/shop/ShopPage.jsx";
import OccasionPage from "./components/shop/OccasionPage.jsx";
import ReviewsPage from "./components/shop/ReviewsPage.jsx";
import ProductPage from "./components/shop/ProductPage.jsx";
import CartDrawer from "./components/ui/CartDrawer.jsx";
import Toast from "./components/ui/Toast.jsx";

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [currentPage, setCurrentPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [previousPage, setPreviousPage] = useState("home");

  const handleNavigate = (slug) => {
    setCurrentPage(slug);
    setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleProductClick = (product) => {
    setPreviousPage(currentPage);
    setSelectedProduct(product);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleBackFromProduct = () => {
    setSelectedProduct(null);
    setCurrentPage(previousPage);
  };

  const handleAddToCart = (product) => {
    setCart((prev) => [...prev, product]);
    setToast({ message: `${product.name} ajouté au panier`, image: product.image });
  };

  const handleRemoveFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const isOccasion = currentPage.startsWith("occasion:");
  const occasionSlug = isOccasion ? currentPage.replace("occasion:", "") : null;

  return (
    <div className="min-h-screen bg-white">
      {!introDone && <IntroScreen onFinish={() => setIntroDone(true)} />}

      <div className="sticky top-0 z-50 bg-white">
        <AnnouncementBar />
        <Navbar
          onNavigate={handleNavigate}
          cartCount={cart.length}
          onOpenCart={() => setIsCartOpen(true)}
          onProductClick={handleProductClick}
        />
      </div>

      {selectedProduct ? (
        <ProductPage
          product={selectedProduct}
          onAddToCart={handleAddToCart}
          onBack={handleBackFromProduct}
        />
      ) : currentPage === "home" ? (
        <>
          <Hero onNavigate={handleNavigate} />
          <BestSellers
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            onProductClick={handleProductClick}
          />
          <Occasions onNavigate={handleNavigate} />
          <Reviews onNavigate={handleNavigate} />
          <Perks />
        </>
      ) : isOccasion ? (
        <OccasionPage
          slug={occasionSlug}
          onAddToCart={handleAddToCart}
          onProductClick={handleProductClick}
          onNavigate={handleNavigate}
        />
      ) : currentPage === "avis" ? (
        <ReviewsPage onNavigate={handleNavigate} />
      ) : (
        <ShopPage
          slug={currentPage}
          onAddToCart={handleAddToCart}
          onProductClick={handleProductClick}
          onNavigate={handleNavigate}
        />
      )}

      <Footer />
      <CookieBanner />
      <DemoBanner show={introDone} />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemove={handleRemoveFromCart}
      />

      {toast && (
        <Toast
          message={toast.message}
          image={toast.image}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}