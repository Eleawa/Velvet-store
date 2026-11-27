import { useState } from 'react';
import { BakeryMarquee } from './components/BakeryMarquee';
import { CakeDetailModal } from './components/CakeDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CustomCakeStudio } from './components/CustomCakeStudio';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ScrollCakeStory } from './components/ScrollCakeStory';
import { ScrollProgressRibbon } from './components/ScrollProgressRibbon';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Toast } from './components/Toast';
import { CartProvider } from './context/CartContext';
import type { MenuItem } from './types/store';

export function App() {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  return (
    <CartProvider>
      <a
        href="#menu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-berry focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to menu
      </a>

      <ScrollProgressRibbon />
      <Navbar />

      <main>
        <Hero />
        <BakeryMarquee theme="berry" direction="left" />
        <CatalogSection onSelectItem={setSelectedItem} />
        <ScrollCakeStory />
        <CustomCakeStudio />
        <BakeryMarquee theme="honey" direction="right" />
        <TestimonialsSection onSelectItem={setSelectedItem} />
      </main>

      <Footer />

      {selectedItem && (
        <CakeDetailModal
          key={selectedItem.id}
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}
      <CartDrawer />
      <Toast />
    </CartProvider>
  );
}

export default App;
