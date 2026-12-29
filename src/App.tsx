import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FeaturedServices } from './components/FeaturedServices';
import { RateCardSection } from './components/RateCardSection';
import { DoctorCareSection } from './components/DoctorCareSection';
import { AreasSection } from './components/AreasSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import type { ServiceCategory } from './data/diagnostics';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<'All' | ServiceCategory>(
    'All'
  );
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectedArea, setSelectedArea] = useState<string>('Rohini Sector 8');

  function scrollToElement(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleSelectFeaturedCategory(category: ServiceCategory) {
    setActiveCategory(category);
    scrollToElement('rates');
  }

  function handleToggleItem(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleSelectArea(area: string) {
    setSelectedArea(area);
    scrollToElement('booking');
  }

  return (
    <div className="min-h-screen bg-[#fafbfd] text-slate-900 flex flex-col">
      <Header
        selectedCount={selectedIds.length}
        onJumpToBooking={() => scrollToElement('booking')}
        onSelectCategory={handleSelectFeaturedCategory}
      />

      <main className="flex-1">
        <HeroSection onJumpToRates={() => scrollToElement('rates')} />
        <FeaturedServices onSelectCategory={handleSelectFeaturedCategory} />
        <RateCardSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          selectedIds={selectedIds}
          onToggleItem={handleToggleItem}
          onClearSelection={() => setSelectedIds([])}
          onProceedToBooking={() => scrollToElement('booking')}
        />
        <DoctorCareSection />
        <AreasSection
          selectedArea={selectedArea}
          onSelectArea={handleSelectArea}
        />
        <BookingSection
          selectedIds={selectedIds}
          onRemoveItem={handleToggleItem}
          selectedArea={selectedArea}
          onAreaChange={setSelectedArea}
        />
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
