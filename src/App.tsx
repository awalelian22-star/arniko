import { useState, useEffect } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Programs from "./components/Programs";
import Achievements from "./components/Achievements";
import NoticeBoard from "./components/NoticeBoard";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AdmissionsPortal from "./components/AdmissionsPortal";
import AdminPanel from "./components/AdminPanel";

// Firestore Database Integration
import { db } from "./firebase";
import { collection, getDocs, getDoc, doc } from "firebase/firestore";
import { Program, Notice, GalleryItem, StatCounter, Testimonial } from "./types";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAdmissionsOpen, setIsAdmissionsOpen] = useState(false);
  const [preselectedProgram, setPreselectedProgram] = useState("");
  const [isAdminRoute, setIsAdminRoute] = useState(window.location.hash === "#/admin");

  // DB Sync Collections States
  const [notices, setNotices] = useState<Notice[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [stats, setStats] = useState<StatCounter[]>([]);

  // Config States
  const [heroConfig, setHeroConfig] = useState<any>(null);
  const [aboutConfig, setAboutConfig] = useState<any>(null);
  const [contactConfig, setContactConfig] = useState<any>(null);
  const [settingsConfig, setSettingsConfig] = useState<any>(null);
  const [adsConfig, setAdsConfig] = useState<any>(null);

  // Sync Administrative URL Route Hash
  useEffect(() => {
    const handleHashChange = () => {
      setIsAdminRoute(window.location.hash === "#/admin");
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const loadAllData = async () => {
    try {
      // 1. Config Documents
      const siteDocs = ["hero", "about", "contact", "settings", "ads"];
      for (const dId of siteDocs) {
        const snap = await getDoc(doc(db, "site_settings", dId));
        if (snap.exists()) {
          const val = snap.data().content;
          if (dId === "hero") setHeroConfig(val);
          if (dId === "about") setAboutConfig(val);
          if (dId === "contact") setContactConfig(val);
          if (dId === "settings") setSettingsConfig(val);
          if (dId === "ads") setAdsConfig(val);
        }
      }

      // 2. Collections List
      const noticesSnap = await getDocs(collection(db, "notices"));
      const ntList: Notice[] = [];
      noticesSnap.forEach(d => {
        ntList.push(d.data() as Notice);
      });
      if (ntList.length > 0) {
        setNotices(ntList);
      }

      const progSnap = await getDocs(collection(db, "programs"));
      const pgList: Program[] = [];
      progSnap.forEach(d => {
        pgList.push(d.data() as Program);
      });
      if (pgList.length > 0) {
        setPrograms(pgList);
      }

      const gallerySnap = await getDocs(collection(db, "gallery"));
      const glList: GalleryItem[] = [];
      gallerySnap.forEach(d => {
        glList.push(d.data() as GalleryItem);
      });
      if (glList.length > 0) {
        setGallery(glList);
      }

      const testSnap = await getDocs(collection(db, "testimonials"));
      const tmList: Testimonial[] = [];
      testSnap.forEach(d => {
        tmList.push(d.data() as Testimonial);
      });
      if (tmList.length > 0) {
        setTestimonials(tmList);
      }

      const statsSnap = await getDocs(collection(db, "stats"));
      const stList: StatCounter[] = [];
      statsSnap.forEach(d => {
        stList.push(d.data() as StatCounter);
      });
      if (stList.length > 0) {
        setStats(stList);
      }

    } catch (error) {
      console.warn("Firestore databases reading bypassed, running fallbacks offline: ", error);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const handleOpenAdmissions = (programName = "") => {
    setPreselectedProgram(programName);
    setIsAdmissionsOpen(true);
  };

  const handleExplorePrograms = () => {
    const el = document.getElementById("programs");
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  if (isAdminRoute) {
    return (
      <AdminPanel 
        onClose={() => { window.location.hash = ""; }} 
        onRefreshData={() => loadAllData()} 
      />
    );
  }

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  // Dynamic Neon Intensity styling extracted from Settings parameters
  const neonCyanIntensity = settingsConfig?.neonIntensity !== undefined 
    ? settingsConfig.neonIntensity / 100 
    : 1;

  // Custom client global font mapping
  const customFontClass = settingsConfig?.fontFamily === "Space Grotesk" 
    ? "font-display" 
    : "font-sans";

  return (
    <div 
      className={`bg-[#0B1120] text-[#F8FAFC] min-h-screen relative antialiased text-sm ${customFontClass}`}
      style={{
        // Dynamically adjust custom accent glow intensity if saved
        colorProfile: "sRGB"
      }}
    >
      
      {/* Dynamic Background Glow meshes */}
      <div 
        className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-accent-cyan/5 rounded-full blur-[140px] pointer-events-none z-0 transition-opacity duration-1000"
        style={{ opacity: neonCyanIntensity }}
      />
      <div 
        className="fixed bottom-0 right-1/4 w-[600px] h-[600px] bg-accent-purple/5 rounded-full blur-[160px] pointer-events-none z-0 transition-opacity duration-1000"
        style={{ opacity: neonCyanIntensity }}
      />

      {/* Main content layer */}
      <div className="relative z-10">
        
        {/* Navigation Head with dynamic properties if relevant */}
        <Navbar onOpenAdmissions={() => handleOpenAdmissions()} />

        {/* Hero Section */}
        <Hero 
          config={heroConfig}
          onOpenAdmissions={() => handleOpenAdmissions()} 
          onExplorePrograms={handleExplorePrograms} 
        />

        {/* Core informational About section */}
        <About config={aboutConfig} />

        {/* Specialized Academic Programs with dynamic database list loading */}
        <Programs 
          items={programs}
          onSelectProgram={(progVal) => handleOpenAdmissions(progVal)} 
        />

        {/* High performance dynamic statistics counter block */}
        <Achievements items={stats} />

        {/* Operational updates notice board with filtering */}
        <NoticeBoard 
          items={notices}
          sponsorText={adsConfig?.sponsorBannerText}
          adsEnabled={adsConfig?.isEnabled}
          onOpenAdmissions={() => handleOpenAdmissions()} 
        />

        {/* Lightboxed responsive grid of activities and laboratories */}
        <Gallery items={gallery} />

        {/* Glassmorphic community testimonials slideshow widget */}
        <Testimonials items={testimonials} />

        {/* Clean styled inquiry panel and blended Google Map layout */}
        <Contact 
          phone={contactConfig?.phones}
          email={contactConfig?.email}
          address={contactConfig?.address}
          mapEmbedUrl={contactConfig?.mapSrc}
        />

        {/* Academy Footer */}
        <Footer />

      </div>

      {/* Futuristic Online Admissions Modal */}
      <AdmissionsPortal 
        isOpen={isAdmissionsOpen} 
        onClose={() => setIsAdmissionsOpen(false)} 
        preselectedProgram={preselectedProgram}
      />

    </div>
  );
}
