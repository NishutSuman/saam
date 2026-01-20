import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './hooks/useTheme';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import FloatingButtons from './components/FloatingButtons';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import Gallery from './pages/Gallery';
import Members from './pages/Members';
import OfficeBearers from './pages/OfficeBearers';
import Contact from './pages/Contact';
import ComingSoon from './pages/ComingSoon';

// Set this to true to show coming soon page, false for full site
const COMING_SOON_MODE = true;

function App() {
  // Coming Soon Mode - Show only the coming soon page
  if (COMING_SOON_MODE) {
    return (
      <ThemeProvider>
        <ComingSoon />
      </ThemeProvider>
    );
  }

  // Full Site Mode
  return (
    <ThemeProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-primary-custom">
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/events" element={<Events />} />
              <Route path="/events/:id" element={<EventDetail />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/members" element={<Members />} />
              <Route path="/office-bearers" element={<OfficeBearers />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </div>
          <Footer />
          <FloatingButtons />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
