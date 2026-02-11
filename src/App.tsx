import MainSection from './components/MainSection';
import InvitationSection from './components/InvitationSection';
import CalendarSection from './components/CalendarSection';
import GallerySection from './components/GallerySection';
import MapSection from './components/MapSection';
import AccountSection from './components/AccountSection';
import FooterSection from './components/FooterSection';

function App() {
  return (
    <div className="min-h-screen bg-[#F0F0F0] flex justify-center items-center py-0 sm:py-10">
      <div className="w-full max-w-md mx-auto bg-ivory shadow-2xl overflow-hidden min-h-screen sm:min-h-0 sm:rounded-3xl relative">
        <MainSection />
        <InvitationSection />
        <CalendarSection />
        <GallerySection />
        <MapSection />
        <AccountSection />
        <FooterSection />
      </div>
    </div>
  );
}

export default App;
