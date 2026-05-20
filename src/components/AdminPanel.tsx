import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  db, 
  auth, 
  handleFirestoreError, 
  OperationType 
} from "../firebase";
import firebaseConfig from "../../firebase-applet-config.json";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  User
} from "firebase/auth";
import { 
  collection, 
  doc, 
  setDoc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy, 
  getDoc 
} from "firebase/firestore";
import { 
  Shield, 
  Settings, 
  LogOut, 
  Eye, 
  Save, 
  Plus, 
  Edit, 
  Trash2, 
  Check, 
  X, 
  ChevronRight, 
  FileText, 
  Image as ImageIcon, 
  Sliders, 
  Star, 
  Phone, 
  Globe, 
  Share2, 
  Loader2, 
  GraduationCap, 
  Heart,
  Volume2,
  Lock,
  Mail,
  UserCheck,
  CheckCircle,
  Clock,
  Sparkles,
  Award,
  AlertCircle
} from "lucide-react";
import { Program, Notice, GalleryItem, StatCounter, Testimonial, AdmissionApplication } from "../types";
import { PROGRAMS, NOTICES, GALLERY, TESTIMONIALS, STATS } from "../data";

import { Tag, Calendar, BellRing } from "lucide-react";

// Reusable Interactive Media Preview + Drag-and-Drop Mockup Component
const ImageFieldWithPreview = ({ 
  label, 
  value, 
  onChange, 
  placeholder = "https://images.unsplash.com/..." 
}: { 
  label: string; 
  value: string; 
  onChange: (val: string) => void; 
  placeholder?: string;
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const mockUnsplashImages = [
    "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1200",
    "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200",
    "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1200",
    "https://images.unsplash.com/photo-1498243691581-b145c3f54a5c?q=80&w=1200",
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200"
  ];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const randomImg = mockUnsplashImages[Math.floor(Math.random() * mockUnsplashImages.length)];
    onChange(randomImg);
  };

  const triggerUpload = () => {
    const randomImg = mockUnsplashImages[Math.floor(Math.random() * mockUnsplashImages.length)];
    onChange(randomImg);
  };

  return (
    <div className="space-y-2">
      <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] font-poppins">{label}</label>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* URL Input Box & Upload Mock */}
        <div className="md:col-span-2 space-y-2 flex flex-col justify-between">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-[#38BDF8] focus:ring-4 focus:ring-cyan-500/10 transition-all duration-200"
          />
          
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={triggerUpload}
            className={`flex-1 min-h-[90px] border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-4 text-center cursor-pointer transition-all duration-300 ${
              isDragOver
                ? "border-accent-cyan bg-accent-cyan/10 scale-[0.99]"
                : "border-white/10 hover:border-accent-cyan/40 bg-white/[0.01] hover:bg-white/[0.03]"
            }`}
          >
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center mb-1">
              <ImageIcon className={`w-4 h-4 ${isDragOver ? "text-accent-cyan animate-bounce" : "text-[#576F93]"}`} />
            </div>
            <p className="text-[10px] text-[#94A3B8] font-poppins">
              {isDragOver ? (
                <span className="text-accent-cyan font-bold">Drop your image here!</span>
              ) : (
                <>Drag & drop media or <span className="text-[#38BDF8] underline">click to simulate mock upload</span></>
              )}
            </p>
            <span className="text-[9px] text-[#576F93] font-mono mt-0.5 uppercase tracking-wide">MOCK UPLOAD LINKING</span>
          </div>
        </div>

        {/* Dynamic Image Preview frame */}
        <div className="w-full h-full min-h-[140px] rounded-xl border border-white/15 bg-black/40 overflow-hidden relative group flex items-center justify-center">
          {value ? (
            <>
              <img 
                src={value} 
                alt="Upload Preview" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                onError={(e) => {
                  (e.target as any).style.display = "none";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-2.5">
                <span className="text-[9px] font-mono text-emerald-400 font-semibold uppercase flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> Connection Verified
                </span>
              </div>
            </>
          ) : (
            <div className="text-center p-4">
              <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center mx-auto mb-1.5 border border-white/5">
                <Globe className="w-3.5 h-3.5 text-[#576F93]" />
              </div>
              <p className="text-[9px] text-[#576F93] font-mono uppercase tracking-widest leading-normal">
                Media Preview Ready
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Reusable Markdown RTD Helper Toolbar Component
const MarkdownToolbar = ({ 
  value, 
  onChange, 
  textareaId 
}: { 
  value: string; 
  onChange: (val: string) => void; 
  textareaId: string 
}) => {
  const insertText = (before: string, after: string = "") => {
    const el = document.getElementById(textareaId) as HTMLTextAreaElement;
    if (!el) return;

    const start = el.selectionStart;
    const end = el.selectionEnd;
    const text = el.value;

    const selected = text.substring(start, end);
    const replacement = before + selected + after;
    
    const newVal = text.substring(0, start) + replacement + text.substring(end);
    onChange(newVal);

    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + before.length, start + before.length + selected.length);
    }, 50);
  };

  return (
    <div className="flex items-center gap-1 bg-[#090E1A] p-2 rounded-t-xl border border-white/10 border-b-0">
      <button
        type="button"
        title="Bold text"
        onClick={() => insertText("**", "**")}
        className="px-2.5 py-1 text-xs rounded hover:bg-white/10 hover:text-[#38BDF8] font-bold font-mono transition-colors cursor-pointer"
      >
        B
      </button>
      <button
        type="button"
        title="Italic text"
        onClick={() => insertText("*", "*")}
        className="px-2.5 py-1 text-xs rounded hover:bg-white/10 hover:text-[#38BDF8] italic font-mono transition-colors cursor-pointer"
      >
        I
      </button>
      <button
        type="button"
        title="Insert a list-item"
        onClick={() => insertText("\n- ")}
        className="px-2.5 py-1 text-xs rounded hover:bg-white/10 hover:text-[#38BDF8] font-mono transition-colors cursor-pointer"
      >
        List
      </button>
      <button
        type="button"
        title="Blockquote"
        onClick={() => insertText("\n> ")}
        className="px-2.5 py-1 text-xs rounded hover:bg-white/10 hover:text-[#38BDF8] font-mono transition-colors cursor-pointer"
      >
        Quote
      </button>
      <button
        type="button"
        title="Monospace snippet"
        onClick={() => insertText("`", "`")}
        className="px-2.5 py-1 text-[#576F93] text-xs rounded hover:bg-white/10 hover:text-[#38BDF8] font-mono transition-colors cursor-pointer"
      >
        Code
      </button>
      <div className="h-4 w-px bg-white/10 mx-2" />
      <span className="text-[9px] font-mono text-[#576F93] uppercase tracking-widest pl-1">
        MARKDOWN MARKUPS TOOLBAR
      </span>
    </div>
  );
};

interface AdminPanelProps {
  onClose: () => void;
  onRefreshData: () => void;
}

export default function AdminPanel({ onClose, onRefreshData }: AdminPanelProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isAdminUser, setIsAdminUser] = useState(false);
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [actionSuccessMessage, setActionSuccessMessage] = useState("");

  // DB Sync Collections States
  const [notices, setNotices] = useState<Notice[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [stats, setStats] = useState<StatCounter[]>([]);
  const [admissions, setAdmissions] = useState<AdmissionApplication[]>([]);
  const [admissionsStatusFilter, setAdmissionsStatusFilter] = useState<string>("all");
  const [admissionsSearchQuery, setAdmissionsSearchQuery] = useState<string>("");

  // Config States
  const [heroConfig, setHeroConfig] = useState({
    backgroundImage: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=2000",
    mainHeading: "Empowering Future Innovators",
    subtitle: "Arniko International Academy merges premium global curricula, scientific computing, state-of-the-art facilities, and leadership mentorship.",
    buttonText: "Admissions Portal",
    animationsEnabled: true
  });

  const [aboutConfig, setAboutConfig] = useState({
    aboutText: "Arniko Foundation provides a world-class educational environment, fostering academic excellence and leadership in science and management.",
    image1: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800"
  });

  const [contactConfig, setContactConfig] = useState({
    phones: "+977-1-4112345 / 4112346",
    email: "admissions@arniko.edu.np",
    facebook: "https://facebook.com",
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14130.565863266938!2d85.318281!3d27.7003444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19a3b2b8e30b%3A0x7d60f4e44e262111!2sKathmandu%2044600!5e0!3m2!1sen!2snp!4v1716183536000!5m2!1sen!2snp"
  });

  const [settingsConfig, setSettingsConfig] = useState({
    colorTheme: "standard",
    logoText: "ARNIKO",
    logoIcon: "GraduationCap",
    favicon: "",
    isDarkMode: true,
    neonIntensity: 80,
    fontFamily: "Inter"
  });

  const [adsConfig, setAdsConfig] = useState({
    adsenseCode: "<!-- Google AdSense Placeholder -->\n<div style='background: rgba(255,255,255,0.02); border: 1px dashed rgba(255,255,255,0.1); padding: 12px; text-align: center; font-size: 11px; color: #576F93;'>Ad Slot Placeholder</div>",
    placement: "sidebar",
    isEnabled: false,
    sponsorBannerText: "Research Partner: CISCO SYSTEMS | Accredited: HIGHER EDUCATION COMMISSION"
  });

  const [seoConfig, setSeoConfig] = useState({
    metaTitle: "Arniko International Academy | Excellence in Science & Management",
    metaDescription: "Welcome to Arniko Foundation, Nepal. Pursue premium education in Science, Computer Science, and Business Management with advanced tech integration.",
    keywords: "arniko college, kathmandu +2 college, best science college nepal, computer science +2, baneshwor academy",
    openGraphImage: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1200",
    sitemapSettings: "https://arniko.edu.np/sitemap.xml"
  });

  // Editor states (For adding/modifying notices, programs, gallery etc.)
  const [editingNoticeId, setEditingNoticeId] = useState<string | null>(null);
  const [noticeForm, setNoticeForm] = useState<Partial<Notice>>({
    title: "",
    category: "general",
    content: "",
    isImportant: false,
    date: ""
  });

  const [editingProgramId, setEditingProgramId] = useState<string | null>(null);
  const [programForm, setProgramForm] = useState<Partial<Program>>({
    id: "",
    title: "",
    type: "",
    description: "",
    duration: "2 Years",
    eligibility: "",
    icon: "GraduationCap",
    image: "",
    features: []
  });
  const [newProgramFeature, setNewProgramFeature] = useState("");

  const [editingGalleryId, setEditingGalleryId] = useState<string | null>(null);
  const [galleryForm, setGalleryForm] = useState<Partial<GalleryItem>>({
    title: "",
    category: "academic",
    image: "",
    description: ""
  });

  const [editingTestimonialId, setEditingTestimonialId] = useState<string | null>(null);
  const [testimonialForm, setTestimonialForm] = useState<Partial<Testimonial>>({
    name: "",
    role: "Student",
    program: "",
    content: "",
    image: "",
    rating: 5
  });

  const [editingStatId, setEditingStatId] = useState<string | null>(null);
  const [statForm, setStatForm] = useState<Partial<StatCounter>>({
    label: "",
    value: 100,
    suffix: "+",
    icon: "Award"
  });

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        // Enforce admin verification
        // Check if the email matches the verified developer UID, or is in the admin mapping list
        try {
          const admDoc = await getDoc(doc(db, "admins", u.uid));
          if (admDoc.exists() || u.email === "awalelian22@gmail.com") {
            setIsAdminUser(true);
            
            // Auto bootstrap admin record in database if missing
            if (!admDoc.exists() && u.email === "awalelian22@gmail.com") {
              await setDoc(doc(db, "admins", u.uid), {
                uid: u.uid,
                email: u.email,
                createdAt: new Date().toISOString()
              });
            }

            // Load All Data
            loadAllFirestoreData();
          } else {
            setIsAdminUser(false);
            setAuthError("Unauthorized email access. Only approved academic officers possess authorization.");
            signOut(auth);
          }
        } catch (e) {
          console.error("Secured Admin Check Failed: ", e);
          setIsAdminUser(false);
        }
      } else {
        setIsAdminUser(false);
      }
    });

    return () => unsub();
  }, []);

  const showNotification = (msg: string) => {
    setActionSuccessMessage(msg);
    setTimeout(() => setActionSuccessMessage(""), 5000);
  };

  const loadAllFirestoreData = async () => {
    try {
      // 1. Config Documents
      const siteDocs = ["hero", "about", "contact", "settings", "ads", "seo"];
      for (const dId of siteDocs) {
        const snap = await getDoc(doc(db, "site_settings", dId));
        if (snap.exists()) {
          const val = snap.data().content;
          if (dId === "hero") setHeroConfig(prev => ({ ...prev, ...val }));
          if (dId === "about") setAboutConfig(prev => ({ ...prev, ...val }));
          if (dId === "contact") setContactConfig(prev => ({ ...prev, ...val }));
          if (dId === "settings") setSettingsConfig(prev => ({ ...prev, ...val }));
          if (dId === "ads") setAdsConfig(prev => ({ ...prev, ...val }));
          if (dId === "seo") setSeoConfig(prev => ({ ...prev, ...val }));
        }
      }

      // 2. Collections List
      const noticesSnap = await getDocs(collection(db, "notices"));
      const ntList: Notice[] = [];
      noticesSnap.forEach(d => {
        ntList.push(d.data() as Notice);
      });
      setNotices(ntList);

      const progSnap = await getDocs(collection(db, "programs"));
      const pgList: Program[] = [];
      progSnap.forEach(d => {
        pgList.push(d.data() as Program);
      });
      setPrograms(pgList);

      const gallerySnap = await getDocs(collection(db, "gallery"));
      const glList: GalleryItem[] = [];
      gallerySnap.forEach(d => {
        glList.push(d.data() as GalleryItem);
      });
      setGallery(glList);

      const testSnap = await getDocs(collection(db, "testimonials"));
      const tmList: Testimonial[] = [];
      testSnap.forEach(d => {
        tmList.push(d.data() as Testimonial);
      });
      setTestimonials(tmList);

      const statsSnap = await getDocs(collection(db, "stats"));
      const stList: StatCounter[] = [];
      statsSnap.forEach(d => {
        stList.push(d.data() as StatCounter);
      });
      setStats(stList);

      const admSnap = await getDocs(collection(db, "admissions"));
      const adList: AdmissionApplication[] = [];
      admSnap.forEach(d => {
        adList.push(d.data() as AdmissionApplication);
      });
      setAdmissions(adList);

    } catch (error) {
      console.error("Firestore Loading Failed: ", error);
    }
  };

  const handleSeedData = async () => {
    try {
      showNotification("Seeding initial defaults to cloud storage...");
      
      // Seed site settings docs
      await setDoc(doc(db, "site_settings", "hero"), {
        id: "hero",
        content: heroConfig,
        updatedAt: new Date().toISOString()
      });
      await setDoc(doc(db, "site_settings", "about"), {
        id: "about",
        content: aboutConfig,
        updatedAt: new Date().toISOString()
      });
      await setDoc(doc(db, "site_settings", "contact"), {
        id: "contact",
        content: contactConfig,
        updatedAt: new Date().toISOString()
      });
      await setDoc(doc(db, "site_settings", "settings"), {
        id: "settings",
        content: settingsConfig,
        updatedAt: new Date().toISOString()
      });
      await setDoc(doc(db, "site_settings", "ads"), {
        id: "ads",
        content: adsConfig,
        updatedAt: new Date().toISOString()
      });
      await setDoc(doc(db, "site_settings", "seo"), {
        id: "seo",
        content: seoConfig,
        updatedAt: new Date().toISOString()
      });

      // Seed core objects loop if empty
      for (const program of PROGRAMS) {
        await setDoc(doc(db, "programs", program.id), {
          ...program,
          createdAt: new Date().toISOString()
        });
      }
      for (const notice of NOTICES) {
        await setDoc(doc(db, "notices", notice.id), {
          ...notice,
          createdAt: new Date().toISOString()
        });
      }
      for (const item of GALLERY) {
        await setDoc(doc(db, "gallery", item.id), {
          ...item,
          createdAt: new Date().toISOString()
        });
      }
      for (const testItem of TESTIMONIALS) {
        await setDoc(doc(db, "testimonials", testItem.id), {
          ...testItem,
          createdAt: new Date().toISOString()
        });
      }
      for (const st of STATS) {
        await setDoc(doc(db, "stats", st.id), {
          ...st,
          createdAt: new Date().toISOString()
        });
      }

      showNotification("Initial defaults successfully seeded!");
      loadAllFirestoreData();
      onRefreshData();
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, "seed_data");
    }
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);

    if (!authEmail || !authPassword) {
      setAuthError("Email and password cannot be empty");
      setAuthLoading(false);
      return;
    }

    try {
      if (isRegisterMode) {
        // Enforce secure bootstrap user constraint
        if (authEmail.trim() !== "awalelian22@gmail.com") {
          setAuthError("Registration is strictly limited to the official admin: awalelian22@gmail.com");
          setAuthLoading(false);
          return;
        }

        const creds = await createUserWithEmailAndPassword(auth, authEmail, authPassword);
        // Save admin doc on success
        await setDoc(doc(db, "admins", creds.user.uid), {
          uid: creds.user.uid,
          email: authEmail,
          createdAt: new Date().toISOString()
        });
        showNotification("Admin security credentials registered!");
      } else {
        await signInWithEmailAndPassword(auth, authEmail, authPassword);
        showNotification("Academic secure entry successful!");
      }
    } catch (error: any) {
      console.error(error);
      setAuthError(error.message || "Credential verification failed.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setUser(null);
    setIsAdminUser(false);
    showNotification("Logged out safely due to session end.");
  };

  // Generic Save Site Config
  const saveSiteConfigDoc = async (docId: string, payload: any) => {
    try {
      await setDoc(doc(db, "site_settings", docId), {
        id: docId,
        content: payload,
        updatedAt: new Date().toISOString()
      });
      showNotification(`Completed: ${docId.toUpperCase()} settings saved live.`);
      onRefreshData();
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, `site_settings/${docId}`);
    }
  };

  // Notices CMS Logic
  const handleSaveNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const isNew = !editingNoticeId;
      const targetId = isNew ? "n_" + Date.now() : editingNoticeId!;
      const payload: Notice = {
        id: targetId,
        title: noticeForm.title || "Empty Headline",
        category: noticeForm.category || "general",
        content: noticeForm.content || "",
        date: noticeForm.date || new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        isImportant: !!noticeForm.isImportant
      };

      await setDoc(doc(db, "notices", targetId), {
        ...payload,
        createdAt: new Date().toISOString()
      });

      showNotification(`Notice ${isNew ? "created" : "updated"} successfully!`);
      // Reset Form
      setEditingNoticeId(null);
      setNoticeForm({ title: "", category: "general", content: "", isImportant: false, date: "" });
      loadAllFirestoreData();
      onRefreshData();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `notices/${editingNoticeId}`);
    }
  };

  const handleDeleteNotice = async (id: string) => {
    if (!confirm("Are you sure you want to delete this notice?")) return;
    try {
      await deleteDoc(doc(db, "notices", id));
      showNotification("Notice deleted successfully.");
      loadAllFirestoreData();
      onRefreshData();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `notices/${id}`);
    }
  };

  // Program CMS Logic
  const handleSaveProgram = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!programForm.id) return;
    try {
      const isNew = !editingProgramId;
      const tId = programForm.id.trim().toLowerCase().replace(/\s+/g, "-");
      const payload: Program = {
        id: tId,
        title: programForm.title || "",
        type: programForm.type || "",
        description: programForm.description || "",
        duration: programForm.duration || "2 Years",
        eligibility: programForm.eligibility || "",
        icon: programForm.icon || "GraduationCap",
        image: programForm.image || "https://images.unsplash.com/photo-1523050854058-8df90110c9f1",
        features: programForm.features || []
      };

      await setDoc(doc(db, "programs", tId), {
        ...payload,
        createdAt: new Date().toISOString()
      });

      showNotification(`Academic program ${isNew ? "pioneered" : "edited"} successfully.`);
      setEditingProgramId(null);
      setProgramForm({ id: "", title: "", type: "", description: "", duration: "2 Years", eligibility: "", icon: "GraduationCap", image: "", features: [] });
      loadAllFirestoreData();
      onRefreshData();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `programs/${editingProgramId}`);
    }
  };

  const handleDeleteProgram = async (id: string) => {
    if (!confirm("Remove this academic program stream?")) return;
    try {
      await deleteDoc(doc(db, "programs", id));
      showNotification("Program stream deleted.");
      loadAllFirestoreData();
      onRefreshData();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `programs/${id}`);
    }
  };

  // Gallery CMS Logic
  const handleSaveGalleryItem = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const isNew = !editingGalleryId;
      const targetId = isNew ? "g_" + Date.now() : editingGalleryId!;
      const payload: GalleryItem = {
        id: targetId,
        title: galleryForm.title || "",
        category: galleryForm.category || "campus",
        image: galleryForm.image || "https://images.unsplash.com/photo-1541339907198-e08756dedf3f",
        description: galleryForm.description || ""
      };

      await setDoc(doc(db, "gallery", targetId), {
        ...payload,
        createdAt: new Date().toISOString()
      });

      showNotification(`Gallery media successfully ${isNew ? "uploaded" : "updated"}.`);
      setEditingGalleryId(null);
      setGalleryForm({ title: "", category: "academic", image: "", description: "" });
      loadAllFirestoreData();
      onRefreshData();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `gallery/${editingGalleryId}`);
    }
  };

  const handleDeleteGalleryItem = async (id: string) => {
    if (!confirm("Delete this gallery image representation?")) return;
    try {
      await deleteDoc(doc(db, "gallery", id));
      showNotification("Media item deleted.");
      loadAllFirestoreData();
      onRefreshData();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `gallery/${id}`);
    }
  };

  // Testimonials CMS Logic
  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const isNew = !editingTestimonialId;
      const targetId = isNew ? "t_" + Date.now() : editingTestimonialId!;
      const payload: Testimonial = {
        id: targetId,
        name: testimonialForm.name || "Anonymous",
        role: testimonialForm.role || "Student",
        program: testimonialForm.program || "",
        content: testimonialForm.content || "",
        image: testimonialForm.image || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
        rating: Number(testimonialForm.rating) || 5
      };

      await setDoc(doc(db, "testimonials", targetId), {
        ...payload,
        createdAt: new Date().toISOString()
      });

      showNotification("Testimonial record successfully processed.");
      setEditingTestimonialId(null);
      setTestimonialForm({ name: "", role: "Student", program: "", content: "", image: "", rating: 5 });
      loadAllFirestoreData();
      onRefreshData();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `testimonials/${editingTestimonialId}`);
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    if (!confirm("Delete this validation quote?")) return;
    try {
      await deleteDoc(doc(db, "testimonials", id));
      showNotification("Quote discarded.");
      loadAllFirestoreData();
      onRefreshData();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `testimonials/${id}`);
    }
  };

  // Stats Counters Logic
  const handleSaveStat = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const isNew = !editingStatId;
      const targetId = isNew ? "s_" + Date.now() : editingStatId!;
      const payload: StatCounter = {
        id: targetId,
        label: statForm.label || "Trained Scholars",
        value: Number(statForm.value) || 0,
        suffix: statForm.suffix || "+",
        icon: statForm.icon || "Award"
      };

      await setDoc(doc(db, "stats", targetId), {
        ...payload,
        createdAt: new Date().toISOString()
      });

      showNotification("Stat count updated successfully.");
      setEditingStatId(null);
      setStatForm({ label: "", value: 100, suffix: "+", icon: "Award" });
      loadAllFirestoreData();
      onRefreshData();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `stats/${editingStatId}`);
    }
  };

  const handleDeleteStat = async (id: string) => {
    if (!confirm("Are you sure you want to delete this stat?")) return;
    try {
      await deleteDoc(doc(db, "stats", id));
      showNotification("Stat count discarded.");
      loadAllFirestoreData();
      onRefreshData();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `stats/${id}`);
    }
  };

  // Admissions Application Action
  const handleUpdateAdmissionStatus = async (id: string, newStatus: "pending" | "approved" | "under_review" | "rejected") => {
    try {
      const docRef = doc(db, "admissions", id);
      await updateDoc(docRef, { status: newStatus });
      showNotification(`Updated student application status to [${newStatus.toUpperCase()}]`);
      loadAllFirestoreData();
      onRefreshData();
    } catch (e) {
      handleFirestoreError(e, OperationType.UPDATE, `admissions/${id}`);
    }
  };

  const handleDeleteAdmission = async (id: string) => {
    if (!confirm("Are you sure you want to delete this admission application record permanently?")) return;
    try {
      await deleteDoc(doc(db, "admissions", id));
      showNotification("Admission record deleted.");
      loadAllFirestoreData();
      onRefreshData();
    } catch (e) {
      handleFirestoreError(e, OperationType.DELETE, `admissions/${id}`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#070B16] text-[#F8FAFC] flex flex-col overflow-hidden font-sans">
      
      {/* Upper Global Info Line */}
      <div className="bg-gradient-to-r from-accent-cyan/20 to-accent-purple/20 px-6 py-2 border-b border-white/5 flex items-center justify-between text-3xs font-mono tracking-widest text-[#94A3B8] uppercase">
        <span className="flex items-center gap-1.5">
          <Shield className="w-3.5 h-3.5 text-accent-cyan" /> Secure Academic Console V1.0.4
        </span>
        <div className="flex items-center gap-4">
          <span>PROJECT: {firebaseConfig.projectId}</span>
          <span className="hidden sm:inline">DB ID: {firebaseConfig.firestoreDatabaseId}</span>
        </div>
      </div>

      {/* Main Container */}
      {!isAdminUser ? (
        /* Sign-in Overlay and Guard Panels */
        <div className="flex-1 overflow-y-auto flex items-center justify-center p-6 relative">
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-accent-cyan/10 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-accent-purple/10 rounded-full blur-[160px] pointer-events-none" />

          <div className="w-full max-w-md glass-panel p-8 rounded-3xl z-10 border-white/[0.08] shadow-2xl relative">
            <div className="text-center mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#38BDF8] to-[#8B5CF6] p-[2px] mx-auto mb-4 shadow-lg shadow-cyan-400/10">
                <div className="w-full h-full rounded-[14px] bg-[#0E1526] flex items-center justify-center">
                  <Lock className="w-6 h-6 text-accent-cyan" />
                </div>
              </div>
              <h2 className="text-xl md:text-2xl font-bold font-display text-white">Administrative Lock</h2>
              <p className="text-text-secondary text-xs mt-1.5">
                Authorized academic registrar portal check. Sign in to edit widgets, programs, announcements, and files.
              </p>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div>
                <label className="block text-4xs font-bold tracking-widest uppercase text-[#94A3B8] mb-1.5 font-poppins">
                  Academic Officer Email
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-3.5 text-text-secondary">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="e.g. awalelian22@gmail.com"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-[#0B1120]/50 border border-white/10 rounded-xl text-xs placeholder-zinc-600 text-white focus:outline-none focus:border-[#38BDF8]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-4xs font-bold tracking-widest uppercase text-[#94A3B8] mb-1.5 font-poppins">
                  Security Passkey
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-3.5 text-text-secondary">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    required
                    placeholder="••••••••••••"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-[#0B1120]/50 border border-white/10 rounded-xl text-xs placeholder-zinc-600 text-white focus:outline-none focus:border-[#38BDF8]"
                  />
                </div>
              </div>

              {authError && (
                <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-4.5 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple text-[#0E1526] sm:text-white font-bold text-3xs tracking-widest uppercase filter hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {authLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>AUTHENTICATING AGENTS...</span>
                  </>
                ) : (
                  <span>{isRegisterMode ? "INITIALIZE SECURITY ROOT" : "ENTER SECURE CONSOLE"}</span>
                )}
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-4xs text-[#576F93]">
              <button
                onClick={() => {
                  setAuthError("");
                  setIsRegisterMode(!isRegisterMode);
                }}
                className="hover:text-accent-cyan cursor-pointer uppercase font-semibold font-mono tracking-wider"
              >
                {isRegisterMode ? "← Back to Login Credentials" : "Bootstrap Admin Signup"}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="hover:text-white cursor-pointer uppercase font-semibold font-mono tracking-wider"
              >
                Cancel / Return Site
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Real CMS Dashboard */
        <div className="flex-1 flex overflow-hidden">
          
          {/* Side Toolbar Menu */}
          <aside className="w-64 bg-[#0B1120] border-r border-white/5 flex flex-col justify-between pt-6 pb-4">
            
            <div className="space-y-6">
              {/* College Brand Logo */}
              <div className="px-6 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#38BDF8] to-[#8B5CF6] flex items-center justify-center">
                  <GraduationCap className="w-4.5 h-4.5 text-[#0E1526]" />
                </div>
                <div>
                  <h3 className="text-2xs font-bold tracking-wider text-white">ARNIKO CMS</h3>
                  <p className="text-4xs font-mono tracking-widest text-[#94A3B8] uppercase -mt-0.5">ADMIN BLOCK</p>
                </div>
              </div>

              {/* Navigation lists */}
              <nav className="space-y-1 px-4">
                {[
                  { id: "dashboard", label: "Dashboard Console", icon: Sliders },
                  { id: "hero", label: "Hero Banner Config", icon: ImageIcon },
                  { id: "about", label: "About Info & Achievements", icon: Sparkles },
                  { id: "programs", label: "Programs Syndicate", icon: GraduationCap },
                  { id: "notices", label: "Announcement Bulletin", icon: FileText },
                  { id: "gallery", label: "Interactive Galleries", icon: ImageIcon },
                  { id: "testimonials", label: "Alumni Reviews", icon: Star },
                  { id: "contact", label: "Contact Coordinates", icon: Phone },
                  { id: "settings", label: "Global Brand Styles", icon: Settings },
                  { id: "ads", label: "Adverts & Sponsors", icon: Share2 },
                  { id: "seo", label: "SEO Metatags Analyst", icon: Globe },
                  { id: "admissions", label: `Student Applications (${admissions.length})`, icon: UserCheck },
                ].map((item) => {
                  const IconComp = item.icon;
                  const isSelected = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-semibold tracking-wider text-left transition-colors cursor-pointer focus:outline-none ${
                        isSelected 
                          ? "bg-white/5 text-[#38BDF8] border border-white/10" 
                          : "text-[#94A3B8] hover:text-white hover:bg-white-[1%]"
                      }`}
                    >
                      <IconComp className={`w-4 h-4 ${isSelected ? "text-[#38BDF8]" : "text-[#576F93]"}`} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Logout Row */}
            <div className="px-4 space-y-2">
              <div className="px-4 py-2 border border-white/5 rounded-lg bg-white-[1%] text-5xs font-mono text-[#576F93] uppercase">
                <span>Signed as:</span>
                <span className="block text-4xs font-semibold text-[#94A3B8] truncate">{user?.email}</span>
              </div>
              <button
                onClick={handleSignOut}
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/25 text-red-400 text-xs font-bold tracking-wider cursor-pointer"
              >
                <span>Terminate Session</span>
                <LogOut className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onClose}
                className="w-full flex items-center justify-center gap-1 py-1.5 text-5xs font-mono text-[#576F93] hover:text-white uppercase tracking-widest cursor-pointer"
              >
                View Live Site <Eye className="w-3 h-3" />
              </button>
            </div>

          </aside>

          {/* Active Canvas Section */}
          <main className="flex-1 bg-[#0E1526]/40 p-10 overflow-y-auto">
            
            {/* Tab header */}
            <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
              <div>
                <span className="text-4xs font-mono tracking-widest text-accent-cyan uppercase">Administrative Studio</span>
                <h2 className="text-2xl font-bold font-display text-white mt-1 uppercase tracking-wide">
                  {activeTab.replace("-", " ")}
                </h2>
              </div>

              {/* Real-time Notification Banner */}
              <AnimatePresence>
                {actionSuccessMessage && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: -10 }}
                    className="px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold font-mono flex items-center gap-2 shadow-lg"
                  >
                    <Check className="w-4 h-4" />
                    <span>{actionSuccessMessage}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* TAB CONTENTS LIST */}

            {/* TAB 1: DASHBOARD CONSOLE */}
            {activeTab === "dashboard" && (
              <div className="space-y-8">
                {/* Seed button indicator card if firestore is totally fresh */}
                <div className="glass-panel p-6 rounded-2xl border-yellow-500/20 bg-yellow-500/[0.02]">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-yellow-400 flex items-center gap-2">
                        <Award className="w-4.5 h-4.5" /> Setup Assistant: Seed Cloud Collections
                      </h4>
                      <p className="text-xs text-[#94A3B8]">
                        Is this your first time setting up the Arniko Academy Website? Click here to load the default programs, testimonials, notices, achievements, and gallery assets to your Firestore, giving you immediate interactive parameters.
                      </p>
                    </div>
                    <button
                      onClick={handleSeedData}
                      className="px-5 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-500 text-[#0B1120] hover:text-black font-bold text-xs tracking-wider uppercase shadow-md pointer-events-auto shrink-0 duration-300 hover:scale-[1.02]"
                    >
                      Seed Site Default Assets
                    </button>
                  </div>
                </div>

                {/* Dashboard summary metric grids */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="glass-panel p-5 rounded-2xl flex items-center justify-between border-white/[0.04] relative overflow-hidden group hover:scale-[1.02] duration-300 shadow-md">
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-accent-cyan" />
                    <div>
                      <span className="text-4xs font-mono text-[#576F93] uppercase tracking-widest block">Applications Index</span>
                      <h3 className="text-3xl font-bold font-display text-white mt-1">{admissions.length}</h3>
                      <span className="text-[10px] text-emerald-400 font-mono mt-1 block flex items-center gap-1">
                        <span className="inline-block animate-pulse w-1.5 h-1.5 rounded-full bg-emerald-400" /> Active Admissions
                      </span>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-accent-cyan/10 flex items-center justify-center border border-accent-cyan/20 group-hover:scale-110 duration-300">
                      <UserCheck className="w-5.5 h-5.5 text-accent-cyan" />
                    </div>
                  </div>
                  
                  <div className="glass-panel p-5 rounded-2xl flex items-center justify-between border-white/[0.04] relative overflow-hidden group hover:scale-[1.02] duration-300 shadow-md">
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-accent-purple" />
                    <div>
                      <span className="text-4xs font-mono text-[#576F93] uppercase tracking-widest block font-poppins">Admitted Streams</span>
                      <h3 className="text-3xl font-bold font-display text-white mt-1">{programs.length}</h3>
                      <span className="text-[10px] text-accent-cyan font-mono mt-1 block">Specialized syllabus</span>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-accent-purple/10 flex items-center justify-center border border-accent-purple/20 group-hover:scale-110 duration-300">
                      <GraduationCap className="w-5.5 h-5.5 text-accent-purple" />
                    </div>
                  </div>
                  
                  <div className="glass-panel p-5 rounded-2xl flex items-center justify-between border-white/[0.04] relative overflow-hidden group hover:scale-[1.02] duration-300 shadow-md">
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-amber-500" />
                    <div>
                      <span className="text-4xs font-mono text-[#576F93] uppercase tracking-widest block font-poppins">Urgent Notices</span>
                      <h3 className="text-3xl font-bold font-display text-white mt-1">{notices.length}</h3>
                      <span className="text-[10px] text-amber-400 font-mono mt-1 block">Live broadcasts</span>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20 group-hover:scale-110 duration-300">
                      <FileText className="w-5.5 h-5.5 text-amber-400" />
                    </div>
                  </div>

                  <div className="glass-panel p-5 rounded-2xl flex items-center justify-between border-white/[0.04] relative overflow-hidden group hover:scale-[1.02] duration-300 shadow-md">
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-pink-500" />
                    <div>
                      <span className="text-4xs font-mono text-[#576F93] uppercase tracking-widest block font-poppins">Gallery Media</span>
                      <h3 className="text-3xl font-bold font-display text-white mt-1">{gallery.length}</h3>
                      <span className="text-[10px] text-pink-400 font-mono mt-1 block">Campus visual files</span>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center border border-pink-500/20 group-hover:scale-110 duration-300">
                      <ImageIcon className="w-5.5 h-5.5 text-pink-400" />
                    </div>
                  </div>
                </div>

                {/* NEON-ACCENT ANALYTICS GRAPHS YIELD CODES */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Glowing Graph 1: Admissions Registration Spline Wave */}
                  <div className="lg:col-span-2 glass-panel p-6 rounded-3xl border-white/[0.04] shadow-xl relative overflow-hidden">
                    <div className="absolute top-4 right-4 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-accent-cyan" />
                      <span className="text-5xs font-mono text-[#94A3B8] uppercase">TERM REGISTRATION INDEX</span>
                    </div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#94A3B8] font-poppins mb-1">Admissions Campaign Wave</h4>
                    <p className="text-[10px] text-[#576F93] mb-6">Real-time candidate registrations plotted iteratively against admissions targets.</p>

                    {/* Responsive SVG Spline Chart */}
                    <div className="h-44 w-full relative">
                      <svg viewBox="0 0 500 150" className="w-full h-full" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.3" />
                            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                          </linearGradient>
                          <linearGradient id="chartLineGradient" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#38BDF8" />
                            <stop offset="50%" stopColor="#818CF8" />
                            <stop offset="100%" stopColor="#8B5CF6" />
                          </linearGradient>
                        </defs>
                        
                        {/* Grid lines */}
                        <line x1="0" y1="30" x2="500" y2="30" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                        <line x1="0" y1="70" x2="500" y2="70" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                        <line x1="0" y1="110" x2="500" y2="110" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                        
                        {/* Area Spline */}
                        <path 
                          d="M 0 140 Q 75 90, 150 110 T 300 50 T 450 30 L 500 25 L 500 150 L 0 150 Z" 
                          fill="url(#chartGradient)" 
                        />
                        
                        {/* Line Spline */}
                        <path 
                          d="M 0 140 Q 75 90, 150 110 T 300 50 T 450 30 L 500 25" 
                          fill="none" 
                          stroke="url(#chartLineGradient)" 
                          strokeWidth="3.5" 
                          strokeLinecap="round"
                        />

                        {/* Interactive Data Nodes */}
                        <circle cx="150" cy="110" r="5" fill="#38BDF8" stroke="#0E1526" strokeWidth="2" className="animate-pulse" />
                        <circle cx="300" cy="50" r="5" fill="#818CF8" stroke="#0E1526" strokeWidth="2" className="animate-pulse" />
                        <circle cx="450" cy="30" r="5" fill="#8B5CF6" stroke="#0E1526" strokeWidth="2" className="animate-pulse" />
                      </svg>
                      
                      {/* Absolute markers */}
                      <div className="absolute top-[20%] left-[30%] bg-[#0B1120]/90 border border-white/10 px-2 py-1 rounded text-[9px] font-mono shadow-md text-accent-cyan">
                        Mid-Term: +60%
                      </div>
                      <div className="absolute bottom-1 w-full flex justify-between px-1 text-[8px] font-mono text-[#576F93]">
                        <span>PHASE 1 (JULY)</span>
                        <span>PHASE 2 (AUG)</span>
                        <span>PHASE 3 (SEPT)</span>
                        <span>FINAL (OCT)</span>
                      </div>
                    </div>
                  </div>

                  {/* Program Enrollment Splits Gauge Card */}
                  <div className="glass-panel p-6 rounded-3xl border-white/[0.04] shadow-xl flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-[#94A3B8] font-poppins mb-1">Stream Density split</h4>
                      <p className="text-[10px] text-[#576F93] mb-4">Enrollment ratios across science, technology, and business tracks.</p>
                      
                      <div className="space-y-3.5">
                        {/* Progress Tracker 1 */}
                        <div className="space-y-1">
                          <div className="flex justify-between items-center text-4xs font-mono">
                            <span className="text-[#38BDF8] uppercase tracking-wide">Science & Research Track</span>
                            <span className="text-[#38BDF8]">48% density</span>
                          </div>
                          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-accent-cyan rounded-full" style={{ width: "48%" }} />
                          </div>
                        </div>

                        {/* Progress Tracker 2 */}
                        <div className="space-y-1">
                          <div className="flex justify-between items-center text-4xs font-mono">
                            <span className="text-accent-purple uppercase tracking-wide">Computer Science / Computing</span>
                            <span className="text-accent-purple">35% density</span>
                          </div>
                          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-accent-purple rounded-full" style={{ width: "35%" }} />
                          </div>
                        </div>

                        {/* Progress Tracker 3 */}
                        <div className="space-y-1">
                          <div className="flex justify-between items-center text-4xs font-mono">
                            <span className="text-amber-400 uppercase tracking-wide">Business & Management</span>
                            <span className="text-amber-400">17% density</span>
                          </div>
                          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-amber-400 rounded-full" style={{ width: "17%" }} />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/5 flex items-center justify-between text-4xs text-[#94A3B8] font-mono">
                      <span>VERIFIED METRIC</span>
                      <span className="text-accent-cyan flex items-center gap-1">
                        <Check className="w-3 h-3" /> ACTIVE TRACKING ON
                      </span>
                    </div>
                  </div>
                </div>

                {/* Submissions checklist preview */}
                <div className="glass-panel p-6 rounded-3xl border-white/[0.04]">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#94A3B8] font-poppins">Latest Student Submissions</h4>
                    <span className="text-5xs font-mono text-[#576F93]">Live Feed</span>
                  </div>
                  {admissions.length === 0 ? (
                    <div className="p-8 text-center text-xs text-[#576F93]"> No student forms logged yet. Check back on launch. </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-white/5 text-[#576F93] uppercase text-[10px] tracking-wider">
                            <th className="py-3">Full Candidate</th>
                            <th className="py-3">Program</th>
                            <th className="py-3">SEE GPA</th>
                            <th className="py-3">Registration Time</th>
                            <th className="py-3">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {admissions.slice(0, 5).map((adm) => (
                            <tr key={adm.id} className="hover:bg-white/[0.01]">
                              <td className="py-3 font-semibold text-white">{adm.fullName}</td>
                              <td className="py-3 text-[#94A3B8]">{adm.program}</td>
                              <td className="py-3 font-mono text-accent-cyan">{adm.gpa}</td>
                              <td className="py-3 text-4xs text-[#576F93]">{adm.appliedDate}</td>
                              <td className="py-3">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                                  adm.status === "approved" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" :
                                  adm.status === "pending" ? "bg-amber-400/10 text-amber-300 border border-amber-500/20" :
                                  adm.status === "under_review" ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" :
                                  "bg-red-500/10 text-red-100 border border-red-500/20"
                                }`}>
                                  {adm.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: HERO BANNER CONFIG */}
             {activeTab === "hero" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Form Editor */}
                <form 
                  onSubmit={(e) => { e.preventDefault(); saveSiteConfigDoc("hero", heroConfig); }} 
                  className="lg:col-span-7 space-y-6"
                >
                  <div className="glass-panel p-6 rounded-3xl border-white/[0.04] space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-accent-cyan">Hero Interactive Canvas</h3>
                    
                    <ImageFieldWithPreview 
                      label="Hero Cinematic Background Image Unsplash URL"
                      value={heroConfig.backgroundImage}
                      onChange={(val) => setHeroConfig({ ...heroConfig, backgroundImage: val })}
                    />

                    <div>
                      <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">Hero Main Title Headline</label>
                      <input
                        type="text"
                        value={heroConfig.mainHeading}
                        onChange={(e) => setHeroConfig({ ...heroConfig, mainHeading: e.target.value })}
                        className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#38BDF8]"
                      />
                    </div>

                    <div>
                      <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">Educational Subtitle</label>
                      <textarea
                        rows={3}
                        value={heroConfig.subtitle}
                        onChange={(e) => setHeroConfig({ ...heroConfig, subtitle: e.target.value })}
                        className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white resize-none focus:outline-none focus:border-[#38BDF8]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">Primary Button Core Text</label>
                        <input
                          type="text"
                          value={heroConfig.buttonText}
                          onChange={(e) => setHeroConfig({ ...heroConfig, buttonText: e.target.value })}
                          className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#38BDF8]"
                        />
                      </div>
                      <div>
                        <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">Animations Trigger</label>
                        <select
                          value={heroConfig.animationsEnabled ? "true" : "false"}
                          onChange={(e) => setHeroConfig({ ...heroConfig, animationsEnabled: e.target.value === "true" })}
                          className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#38BDF8]"
                        >
                          <option value="true">Enable Floating Particles</option>
                          <option value="false">Disable Particles</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-4.5 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple text-white font-bold text-3xs tracking-widest uppercase flex items-center gap-2 cursor-pointer transition-transform hover:scale-[1.02]"
                  >
                    <Save className="w-3.5 h-3.5" /> Save Changes
                  </button>
                </form>

                {/* Live Sandbox Interactive Card Preview (Right Side) */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="sticky top-6">
                    <span className="text-4xs font-mono text-[#576F93] uppercase tracking-widest mb-2 block font-poppins">CMS REAL-TIME PREVIEW CHANNEL</span>
                    <div className="rounded-3xl border border-white/15 bg-[#0B1120] overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.6)] relative p-6 flex flex-col justify-between min-h-[360px]">
                      {/* background mockup preview */}
                      <div className="absolute inset-0 z-0">
                        <div 
                          className="w-full h-full bg-cover bg-center"
                          style={{ backgroundImage: `url('${heroConfig.backgroundImage}')` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#111827]/95 via-[#111827]/80 to-[#111827]" />
                      </div>
                      
                      <div className="relative z-10 space-y-4 text-center my-auto">
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[8px] uppercase tracking-wider text-accent-cyan font-semibold">
                          CAMPUS SESSION 2026/27
                        </span>
                        <h1 className="text-xl sm:text-2xl font-bold text-white font-display leading-tight">
                          {heroConfig.mainHeading}
                        </h1>
                        <p className="text-[10px] text-[#94A3B8] leading-relaxed line-clamp-4">
                          {heroConfig.subtitle}
                        </p>
                        <div className="flex justify-center gap-2 pt-2">
                          <span className="px-4 py-2 bg-gradient-to-r from-accent-cyan to-accent-purple rounded text-[9px] font-bold uppercase text-white shadow-md">
                            {heroConfig.buttonText}
                          </span>
                          <span className="px-4 py-2 bg-white/5 border border-white/10 rounded text-[9px] font-bold uppercase text-[#94A3B8]">
                            Explore Tracks
                          </span>
                        </div>
                      </div>

                      <div className="relative z-10 border-t border-white/5 pt-3 flex items-center justify-between text-[8px] font-mono text-[#576F93]">
                        <span>PARTICLES: {heroConfig.animationsEnabled ? "ACTIVE" : "OFF"}</span>
                        <span>LIVE RENDERING INTEGRITY</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: ABOUT INFO & ACHIEVEMENTS */}
            {activeTab === "about" && (
              <div className="space-y-8 max-w-4xl">
                {/* 1. Main Text Section */}
                <form onSubmit={(e) => { e.preventDefault(); saveSiteConfigDoc("about", aboutConfig); }} className="space-y-6">
                  <div className="glass-panel p-6 rounded-3xl border-white/[0.04] space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-[#94A3B8]">About Copy & Focal Image</h3>
                    <div>
                      <label className="block text-4xs font-bold uppercase tracking-widest text-[#95A3B8] mb-1.5">Acedemy Profile Core Text Description</label>
                      <textarea
                        rows={5}
                        value={aboutConfig.aboutText}
                        onChange={(e) => setAboutConfig({ ...aboutConfig, aboutText: e.target.value })}
                        className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-4xs font-bold uppercase tracking-widest text-[#95A3B8] mb-1.5">Secondary Illustration Image URL</label>
                      <input
                        type="text"
                        value={aboutConfig.image1}
                        onChange={(e) => setAboutConfig({ ...aboutConfig, image1: e.target.value })}
                        className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-4.5 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple text-white font-bold text-3xs tracking-widest uppercase flex items-center gap-2 cursor-pointer transition-transform hover:scale-[1.02]"
                  >
                    <Save className="w-3.5 h-3.5" /> Save Section Texts
                  </button>
                </form>

                {/* 2. Achievements List Manager */}
                <div className="glass-panel p-6 rounded-3xl border-white/[0.04]">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#94A3B8] mb-6">Achievements Stat Counter grid</h3>
                  
                  {/* Create Stat */}
                  <form onSubmit={handleSaveStat} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end mb-6 bg-white-[1%] p-4 rounded-xl border border-white/5">
                    <div>
                      <label className="block text-5xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">Label Headline</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Expert Faculty"
                        value={statForm.label}
                        onChange={(e) => setStatForm({ ...statForm, label: e.target.value })}
                        className="w-full px-3 py-2 bg-[#0B1120]/60 border border-white/10 rounded-lg text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-5xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">Metric Scale Value</label>
                      <input
                        type="number"
                        required
                        value={statForm.value}
                        onChange={(e) => setStatForm({ ...statForm, value: Number(e.target.value) })}
                        className="w-full px-3 py-2 bg-[#0B1120]/60 border border-white/10 rounded-lg text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-5xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">Suffix (Plus, % sign)</label>
                      <input
                        type="text"
                        value={statForm.suffix}
                        onChange={(e) => setStatForm({ ...statForm, suffix: e.target.value })}
                        className="w-full px-3 py-2 bg-[#0B1120]/60 border border-white/10 rounded-lg text-xs text-white"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-lg bg-accent-cyan hover:bg-[#38BDF8]/90 text-[#070B16] font-bold text-5xs tracking-widest uppercase cursor-pointer"
                    >
                      {editingStatId ? "Update Stat" : "Add Stat Metrics"}
                    </button>
                  </form>

                  {/* List of active Stats counters */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {stats.map((st) => (
                      <div key={st.id} className="p-4 rounded-xl bg-[#0B1120]/40 border border-white/5 flex items-center justify-between">
                        <div>
                          <div className="text-xl font-bold font-display text-[#38BDF8]">{st.value}{st.suffix}</div>
                          <div className="text-4xs text-[#94A3B8] uppercase tracking-wider mt-0.5">{st.label}</div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => { setEditingStatId(st.id); setStatForm(st); }}
                            className="p-2 rounded bg-white-[1%] hover:bg-white/5 text-text-secondary hover:text-white cursor-pointer"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteStat(st.id)}
                            className="p-2 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            )}

            {activeTab === "programs" && (
              <div className="space-y-8 max-w-7xl w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Form to insert/edit program */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="glass-panel p-6 rounded-3xl border-white/[0.04]">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-accent-cyan mb-6 font-poppins">
                        {editingProgramId ? `Edit Academic Stream: ${programForm.title}` : "Pioneer New Academic Stream Program"}
                      </h3>
                      
                      <form onSubmit={handleSaveProgram} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5 font-poppins">Program Slug ID (Immutable during creation)</label>
                            <input
                              type="text"
                              required
                              disabled={!!editingProgramId}
                              placeholder="e.g. chemistry-spec"
                              value={programForm.id}
                              onChange={(e) => setProgramForm({ ...programForm, id: e.target.value })}
                              className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white placeholder-zinc-700 disabled:opacity-50 focus:outline-none focus:border-[#38BDF8]"
                            />
                          </div>
                          <div>
                            <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5 font-poppins">Official Stream Title Name</label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. Space Dynamics"
                              value={programForm.title}
                              onChange={(e) => setProgramForm({ ...programForm, title: e.target.value })}
                              className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white placeholder-zinc-650 focus:outline-none focus:border-[#38BDF8]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5 font-poppins">Syllabus Board Category</label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. Higher Secondary Board"
                              value={programForm.type}
                              onChange={(e) => setProgramForm({ ...programForm, type: e.target.value })}
                              className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#38BDF8]"
                            />
                          </div>
                          <div>
                            <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5 font-poppins">Timeline Duration</label>
                            <input
                              type="text"
                              required
                              placeholder="2 Years, 6 Months"
                              value={programForm.duration}
                              onChange={(e) => setProgramForm({ ...programForm, duration: e.target.value })}
                              className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#38BDF8]"
                            />
                          </div>
                          <div>
                            <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5 font-poppins">GPA/SEE Entrance Grade Criteria</label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. GPA 2.8+ in SEE"
                              value={programForm.eligibility}
                              onChange={(e) => setProgramForm({ ...programForm, eligibility: e.target.value })}
                              className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#38BDF8]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4">
                          <ImageFieldWithPreview 
                            label="Core Banner Media URL (Unsplash/Cloud)"
                            value={programForm.image || ""}
                            onChange={(val) => setProgramForm({ ...programForm, image: val })}
                          />
                          <div>
                            <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5 font-poppins">Theme Icon (Lucide Icon keyword)</label>
                            <select
                              value={programForm.icon}
                              onChange={(e) => setProgramForm({ ...programForm, icon: e.target.value })}
                              className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#38BDF8]"
                            >
                              <option value="Beaker">Beaker (Science Focus)</option>
                              <option value="Cpu">Cpu (Tech Focus)</option>
                              <option value="Briefcase">Briefcase (Management Focus)</option>
                              <option value="GraduationCap">Graduation Cap (Booster Classes)</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5 font-poppins">Stream Syllabus Overview Description</label>
                          <MarkdownToolbar 
                            textareaId="programContentInput" 
                            value={programForm.description || ""} 
                            onChange={(val) => setProgramForm({ ...programForm, description: val })} 
                          />
                          <textarea
                            id="programContentInput"
                            rows={4}
                            placeholder="Comprehensive course syllabus overview..."
                            value={programForm.description}
                            onChange={(e) => setProgramForm({ ...programForm, description: e.target.value })}
                            className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-b-xl text-xs text-white resize-none focus:outline-none focus:border-[#38BDF8]"
                          />
                        </div>

                        {/* Features list bullet points */}
                        <div className="space-y-3">
                          <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] font-poppins">Curricular Offering Bullet Features (Max 10)</label>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              placeholder="Add detail bullet (e.g. Advanced Photonics Labs)"
                              value={newProgramFeature}
                              onChange={(e) => setNewProgramFeature(e.target.value)}
                              className="flex-1 px-3 py-2 bg-[#0B1120]/55 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-[#38BDF8]"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                if (!newProgramFeature.trim()) return;
                                const currentFeatures = programForm.features || [];
                                setProgramForm({ ...programForm, features: [...currentFeatures, newProgramFeature.trim()] });
                                setNewProgramFeature("");
                              }}
                              className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-xs text-white hover:text-accent-cyan hover:border-accent-cyan cursor-pointer transition-colors duration-200"
                            >
                              Push Bullet
                            </button>
                          </div>
                          
                          {/* Active Bullets Grid */}
                          <div className="flex flex-wrap gap-2">
                            {(programForm.features || []).map((feat, index) => (
                              <span key={index} className="px-2.5 py-1.5 rounded-lg bg-white/[0.02] border border-white/5 text-4xs font-mono text-text-secondary flex items-center gap-1.5">
                                {feat}
                                <button
                                  type="button"
                                  onClick={() => {
                                    const current = [...(programForm.features || [])];
                                    current.splice(index, 1);
                                    setProgramForm({ ...programForm, features: current });
                                  }}
                                  className="text-red-400 hover:text-red-300 font-bold ml-1 cursor-pointer"
                                >
                                  ✕
                                </button>
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="pt-4 flex gap-4">
                          <button
                            type="submit"
                            className="px-6 py-4 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple text-white font-bold text-3xs tracking-widest uppercase cursor-pointer hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-200 font-poppins"
                          >
                            {editingProgramId ? "Commit Stream Upgrades" : "Publish Stream Offering"}
                          </button>
                          {editingProgramId && (
                            <button
                              type="button"
                              onClick={() => {
                                setEditingProgramId(null);
                                setProgramForm({ id: "", title: "", type: "", description: "", duration: "2 Years", eligibility: "", icon: "GraduationCap", image: "", features: [] });
                              }}
                              className="px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-wider text-[#94A3B8] cursor-pointer font-poppins"
                            >
                              Discard Edits
                            </button>
                          )}
                        </div>
                      </form>
                    </div>
                  </div>

                  {/* Direct Programs Interactive Live Preview */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="sticky top-6">
                      <span className="text-4xs font-mono text-[#576F93] uppercase tracking-widest mb-2 block font-poppins font-semibold">REAL-TIME PROGRAM CARD PREVIEW</span>
                      <div className="glass-panel rounded-2xl overflow-hidden flex flex-col justify-between h-full shadow-xl border-white/10 bg-[#0B1120]">
                        <div className="relative h-44 w-full overflow-hidden bg-black/40">
                          {programForm.image ? (
                            <img
                              src={programForm.image}
                              alt="Program preview"
                              className="w-full h-full object-cover animate-fade-in"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-[10px] text-[#576F93] font-mono uppercase tracking-widest bg-white/[0.01]">
                              No Banner Loaded
                            </div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-[#111827]/40 to-transparent" />
                          <span className="absolute top-4 left-4 bg-[#0B1120]/95 backdrop-blur-md border border-white/10 text-3xs font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full text-accent-cyan">
                            {programForm.type || "STREAM TYPE"}
                          </span>
                        </div>

                        <div className="p-5 flex-grow space-y-4">
                          <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center border-accent-cyan/20">
                              <GraduationCap className="w-5 h-5 text-accent-cyan" />
                            </div>
                            <h3 className="text-sm font-bold font-display text-white">
                              {programForm.title || "STREAM PROGRAM TITLE"}
                            </h3>
                          </div>

                          <p className="text-xs text-[#94A3B8] leading-relaxed line-clamp-3">
                            {programForm.description || "Publish a comprehensive overview of your custom academic track offering here for potential scholars."}
                          </p>

                          <div className="space-y-2 border-t border-white/5 pt-4">
                            <div className="flex items-center gap-2 text-2xs text-[#94A3B8]">
                              <Clock className="w-3.5 h-3.5 text-accent-cyan" />
                              <span>Duration: {programForm.duration || "2 Years"}</span>
                            </div>
                            <div className="flex items-center gap-2 text-2xs text-[#94A3B8]">
                              <Award className="w-3.5 h-3.5 text-accent-purple" />
                              <span>GPA Criteria: {programForm.eligibility || "To be declared"}</span>
                            </div>
                          </div>
                        </div>

                        <div className="p-5 pt-0">
                          <span className="w-full py-2 rounded-lg bg-white/5 border border-white/10 text-[#576F93] text-3xs font-semibold uppercase tracking-widest text-center block font-mono">
                            Curriculum Preview Only
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Grid of active colleges courses */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-[#94A3B8] font-poppins">Active streams in directory</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {programs.map((curr) => (
                      <div key={curr.id} className="glass-panel p-5 rounded-2xl flex flex-col justify-between border-white/[0.04]">
                        <div>
                          <span className="text-5xs font-mono text-accent-cyan tracking-widest uppercase">{curr.type}</span>
                          <h5 className="text-base font-bold text-white mt-1 font-display">{curr.title}</h5>
                          <p className="text-xs text-[#94A3B8] mt-1.5 line-clamp-2">{curr.description}</p>
                        </div>
                        <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-4">
                          <span className="text-4xs font-mono text-[#576F93]">DU: {curr.duration} / GPA: {curr.eligibility}</span>
                          <div className="flex gap-2">
                            <button
                              onClick={() => { setEditingProgramId(curr.id); setProgramForm(curr); }}
                              className="p-2 rounded bg-white-[1%] hover:bg-white/5 text-xs text-[#94A3B8] hover:text-white cursor-pointer transition-colors"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProgram(curr.id)}
                              className="p-2 rounded bg-red-500/10 hover:bg-red-500/20 text-xs text-red-400 cursor-pointer transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: ANNOUNCEMENT BULLETIN */}
            {activeTab === "notices" && (
              <div className="space-y-8 max-w-7xl w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Notice Form */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="glass-panel p-6 rounded-3xl border-white/[0.04]">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-[#94A3B8] mb-6 font-poppins">
                        {editingNoticeId ? `Edit Announcement: ${noticeForm.title}` : "Proclaim Official College Notice Announcement"}
                      </h3>

                      <form onSubmit={handleSaveNotice} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5 font-poppins font-semibold">Notice Header Title</label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. Schedule of Term-1 Board Prep Exams"
                              value={noticeForm.title}
                              onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })}
                              className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-[#38BDF8]"
                            />
                          </div>
                          <div>
                            <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5 font-poppins font-semibold">Announcement Filter Category</label>
                            <select
                              value={noticeForm.category}
                              onChange={(e) => setNoticeForm({ ...noticeForm, category: e.target.value as any })}
                              className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#38BDF8]"
                            >
                              <option value="admission">Admissions Updates</option>
                              <option value="academic">Academic Schedules</option>
                              <option value="routine">Routine Handouts</option>
                              <option value="event">Campus Events</option>
                              <option value="general">General Notification</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5 font-poppins font-semibold">Readable Date Label (Leave empty for today)</label>
                            <input
                              type="text"
                              placeholder="e.g. May 20, 2026"
                              value={noticeForm.date}
                              onChange={(e) => setNoticeForm({ ...noticeForm, date: e.target.value })}
                              className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-[#38BDF8]"
                            />
                          </div>
                          <div className="flex items-center gap-3 pt-6 h-full">
                            <input
                              type="checkbox"
                              id="isImportant"
                              checked={noticeForm.isImportant}
                              onChange={(e) => setNoticeForm({ ...noticeForm, isImportant: e.target.checked })}
                              className="w-4 h-4 rounded border-white/10 bg-[#0B1120]/50 text-accent-cyan focus:ring-accent-cyan cursor-pointer"
                            />
                            <label htmlFor="isImportant" className="text-4xs font-bold uppercase tracking-widest text-white cursor-pointer select-none font-poppins">
                              Pin Highlight (Mark as Important / Sticky Notice)
                            </label>
                          </div>
                        </div>

                        <div>
                          <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5 font-poppins font-semibold">Notice Document Copy Text</label>
                          <MarkdownToolbar 
                            textareaId="noticeContentInput" 
                            value={noticeForm.content || ""} 
                            onChange={(val) => setNoticeForm({ ...noticeForm, content: val })} 
                          />
                          <textarea
                            id="noticeContentInput"
                            rows={5}
                            required
                            placeholder="Detail terms and instruction briefs for the students..."
                            value={noticeForm.content}
                            onChange={(e) => setNoticeForm({ ...noticeForm, content: e.target.value })}
                            className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-b-xl text-xs text-white resize-none focus:outline-none focus:border-[#38BDF8]"
                          />
                        </div>

                        <div className="pt-2 flex gap-4">
                          <button
                            type="submit"
                            className="px-6 py-4 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple text-white font-bold text-3xs tracking-widest uppercase cursor-pointer hover:scale-[1.02] duration-200 font-poppins"
                          >
                            {editingNoticeId ? "Proclaim Changes" : "Broadcast Official Notice"}
                          </button>
                          {editingNoticeId && (
                            <button
                              type="button"
                              onClick={() => { setEditingNoticeId(null); setNoticeForm({ title: "", category: "general", content: "", isImportant: false, date: "" }); }}
                              className="px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-[#94A3B8] uppercase cursor-pointer font-poppins"
                            >
                              Discard
                            </button>
                          )}
                        </div>
                      </form>
                    </div>
                  </div>

                  {/* Notice Real-time Visual Card Preview */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="sticky top-6">
                      <span className="text-4xs font-mono text-[#576F93] uppercase tracking-widest mb-2 block font-poppins font-semibold">BROADCASTING SCREEN MOCKUP</span>
                      <div className="glass-panel p-6 rounded-3xl border-slate-700/50 relative overflow-hidden shadow-2xl bg-[#111827]">
                        {noticeForm.isImportant && (
                          <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-2xl pointer-events-none" />
                        )}
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1 bg-white/5 border border-white/10 rounded-full text-accent-cyan">
                            {noticeForm.category || "general"}
                          </span>
                          
                          {noticeForm.isImportant && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-3xs font-bold tracking-wide animate-pulse">
                              📌 STICKY NOTICE
                            </span>
                          )}
                        </div>

                        <h4 className="text-sm font-bold text-white font-display leading-snug">
                          {noticeForm.title || "OFFICIAL BROADBAND HEADING"}
                        </h4>

                        <p className="text-xs text-[#94A3B8] mt-3 leading-relaxed whitespace-pre-line line-clamp-6 min-h-[120px]">
                          {noticeForm.content || "Your notice document text will load live in this visual simulation. Rich markdown is automatically parsed for the students directory."}
                        </p>

                        <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-6 text-4xs font-mono text-[#576F93]">
                          <span>SECURE NEWSROOM</span>
                          <span>DATE: {noticeForm.date || "Today"}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Notices directory */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-[#94A3B8]">Broadcasting Notices</h4>
                  <div className="space-y-3">
                    {notices.map((nt) => (
                      <div key={nt.id} className="p-4 rounded-xl bg-[#0B1120]/35 border border-white/5 flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-white/5 text-[9px] font-mono tracking-wider font-semibold text-[#38BDF8] uppercase">
                              {nt.category}
                            </span>
                            {nt.isImportant && (
                              <span className="px-2 py-0.5 rounded bg-red-400/10 border border-red-500/25 text-[9px] font-mono text-red-400 font-bold uppercase">
                                Pinned Notice
                              </span>
                            )}
                            <span className="text-5xs text-[#576F93] font-mono">{nt.date}</span>
                          </div>
                          <h5 className="text-xs font-bold text-[#F8FAFC] mt-1 pr-6">{nt.title}</h5>
                          <p className="text-[11px] text-text-secondary mt-1 max-w-2xl">{nt.content}</p>
                        </div>

                        <div className="flex gap-1 shrink-0">
                          <button
                            onClick={() => { setEditingNoticeId(nt.id); setNoticeForm(nt); }}
                            className="p-2 rounded bg-white-[1%] hover:bg-white/5 text-[#94A3B8] hover:text-white cursor-pointer"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteNotice(nt.id)}
                            className="p-2 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* TAB 6: INTERACTIVE GALLERIES */}
            {activeTab === "gallery" && (
              <div className="space-y-8 max-w-7xl w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Gallery Form */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="glass-panel p-6 rounded-3xl border-white/[0.04]">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-accent-cyan mb-6 font-poppins">
                        {editingGalleryId ? "Upgrade Gallery media descriptors" : "Exhibit New Visual Gallery media"}
                      </h3>

                      <form onSubmit={handleSaveGalleryItem} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5 font-poppins font-semibold">Asset Caption Heading Title</label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. Modern Biomolecular Laboratory"
                              value={galleryForm.title}
                              onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                              className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-[#38BDF8]"
                            />
                          </div>
                          <div>
                            <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5 font-poppins font-semibold">Gallery segment division</label>
                            <select
                              value={galleryForm.category}
                              onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value as any })}
                              className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#38BDF8]"
                            >
                              <option value="campus">Campus Infrastructures</option>
                              <option value="academic">Academic Labs</option>
                              <option value="activity">Campus Activities/Sports</option>
                              <option value="event">Annual Fests/Fairs</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <ImageFieldWithPreview 
                            label="External Media Image Source URL"
                            value={galleryForm.image} 
                            onChange={(val) => setGalleryForm({ ...galleryForm, image: val })} 
                          />
                        </div>

                        <div>
                          <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5 font-poppins font-semibold">Narrative caption description</label>
                          <textarea
                            rows={3}
                            required
                            placeholder="Brief write-up explaining what is happening..."
                            value={galleryForm.description}
                            onChange={(e) => setGalleryForm({ ...galleryForm, description: e.target.value })}
                            className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white resize-none focus:outline-none"
                          />
                        </div>

                        <div className="pt-2 flex gap-4">
                          <button
                            type="submit"
                            className="px-6 py-4 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple text-white font-bold text-3xs tracking-widest uppercase cursor-pointer hover:scale-[1.02] duration-200"
                          >
                            {editingGalleryId ? "Apply upgrades" : "Exhibit Media block"}
                          </button>
                          {editingGalleryId && (
                            <button
                              type="button"
                              onClick={() => { setEditingGalleryId(null); setNoticeForm({ title: "", category: "academic", image: "", description: "" } as any); }}
                              className="px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-[#94A3B8] uppercase cursor-pointer"
                            >
                              Discard
                            </button>
                          )}
                        </div>

                      </form>
                    </div>
                  </div>

                  {/* Gallery Card Visual Live Preview */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="sticky top-6">
                      <span className="text-4xs font-mono text-[#576F93] uppercase tracking-widest mb-2 block font-poppins font-semibold">EXHIBIT SCREEN MOCKUP</span>
                      <div className="glass-panel overflow-hidden rounded-3xl border-slate-700/50 shadow-2xl bg-[#111827] group">
                        <div className="h-48 relative overflow-hidden bg-slate-900 flex items-center justify-center">
                          {galleryForm.image ? (
                            <img 
                              src={galleryForm.image} 
                              alt="Live Preview" 
                              className="w-full h-full object-cover group-hover:scale-105 duration-550 transition-all"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="text-center p-4">
                              <span className="text-4xs font-mono text-[#576F93] uppercase">Media viewport</span>
                            </div>
                          )}
                          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/85 backdrop-blur-md border border-white/10">
                            <span className="text-[9px] font-mono font-bold tracking-widest uppercase text-accent-cyan">{galleryForm.category || "academic"}</span>
                          </div>
                        </div>

                        <div className="p-5">
                          <h4 className="text-sm font-bold text-white font-display leading-snug">
                            {galleryForm.title || "ASSET DESCRIPTIVE HEADING"}
                          </h4>
                          <p className="text-xs text-[#94A3B8] mt-2 line-clamp-3 leading-relaxed">
                            {galleryForm.description || "The story and academic focus of this campus asset will overlay in this dynamic viewport frame."}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Display grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {gallery.map((it) => (
                    <div key={it.id} className="glass-panel rounded-2xl border-white/[0.04] overflow-hidden group relative">
                      <div className="h-44 bg-cover bg-center" style={{ backgroundImage: `url('${it.image}')` }} />
                      <div className="p-4">
                        <span className="text-[9px] font-mono tracking-widest text-accent-cyan uppercase">{it.category}</span>
                        <h5 className="text-xs font-bold text-white mt-1 line-clamp-1">{it.title}</h5>
                        <p className="text-[10px] text-text-secondary mt-1.5 line-clamp-2">{it.description}</p>
                        
                        <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-white/5">
                          <button
                            onClick={() => { setEditingGalleryId(it.id); setGalleryForm(it); }}
                            className="p-1.5 rounded bg-white-[1%] hover:bg-white/5 text-[#94A3B8] hover:text-white cursor-pointer"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteGalleryItem(it.id)}
                            className="p-1.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* TAB 7: ALUMNI REVIEWS */}
            {activeTab === "testimonials" && (
              <div className="space-y-8 max-w-7xl w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Testimonial Form */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="glass-panel p-6 rounded-3xl border-white/[0.04]">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-[#94A3B8] mb-6 font-poppins">
                        {editingTestimonialId ? "Modify alumni recommendation quote" : "Incorporate testimonial quote"}
                      </h3>

                      <form onSubmit={handleSaveTestimonial} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5 font-poppins font-semibold">Graduate/Parent Name</label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. Alok Devkota"
                              value={testimonialForm.name}
                              onChange={(e) => setTestimonialForm({ ...testimonialForm, name: e.target.value })}
                              className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-[#38BDF8]"
                            />
                          </div>
                          <div>
                            <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5 font-poppins font-semibold">Affiliated Persona tag</label>
                            <select
                              value={testimonialForm.role}
                              onChange={(e) => setTestimonialForm({ ...testimonialForm, role: e.target.value as any })}
                              className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#38BDF8]"
                            >
                              <option value="Student">Traditional Student</option>
                              <option value="Alumni">Accredited Alumni</option>
                              <option value="Parent">Parent/Guardian representation</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5 font-poppins font-semibold">Academic stream (optional)</label>
                            <input
                              type="text"
                              placeholder="e.g. +2 Computer Science"
                              value={testimonialForm.program}
                              onChange={(e) => setTestimonialForm({ ...testimonialForm, program: e.target.value })}
                              className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-[#38BDF8]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <ImageFieldWithPreview 
                              label="Student Face avatar URL"
                              value={testimonialForm.image} 
                              onChange={(val) => setTestimonialForm({ ...testimonialForm, image: val })} 
                            />
                          </div>
                          <div>
                            <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5 font-poppins font-semibold">Rating scores (1 to 5 stars)</label>
                            <select
                              value={testimonialForm.rating}
                              onChange={(e) => setTestimonialForm({ ...testimonialForm, rating: Number(e.target.value) })}
                              className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white focus:outline-none"
                            >
                              <option value="5">★★★★★ Outstanding (5 Stars)</option>
                              <option value="4">★★★★ Exceeded Standards (4 Stars)</option>
                              <option value="3">★★★ Satisfies parameters (3 Stars)</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5 font-poppins font-semibold">Testimonial Quote copy message</label>
                          <textarea
                            rows={4}
                            required
                            placeholder="Copy endorsement..."
                            value={testimonialForm.content}
                            onChange={(e) => setTestimonialForm({ ...testimonialForm, content: e.target.value })}
                            className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white resize-none focus:outline-none focus:border-[#38BDF8]"
                          />
                        </div>

                        <div className="pt-2 flex gap-4">
                          <button
                            type="submit"
                            className="px-6 py-4 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple text-white font-bold text-3xs tracking-widest uppercase cursor-pointer hover:scale-[1.02] duration-200"
                          >
                            {editingTestimonialId ? "Upgrade quote" : "Exhibit Testimonial"}
                          </button>
                          {editingTestimonialId && (
                            <button
                              type="button"
                              onClick={() => { setEditingTestimonialId(null); setTestimonialForm({ name: "", role: "Student", program: "", content: "", image: "", rating: 5 }); }}
                              className="px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-[#94A3B8] uppercase cursor-pointer"
                            >
                              Discard
                            </button>
                          )}
                        </div>
                      </form>
                    </div>
                  </div>

                  {/* Testimonial Visual Preview Column */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="sticky top-6">
                      <span className="text-4xs font-mono text-[#576F93] uppercase tracking-widest mb-2 block font-poppins font-semibold">TESTIMONIAL LIVE PREVIEW</span>
                      <div className="glass-panel p-6 rounded-3xl border-slate-700/50 shadow-2xl bg-[#111827] flex flex-col justify-between min-h-[220px]">
                        <div>
                          <div className="flex items-center gap-3">
                            {testimonialForm.image ? (
                              <img 
                                src={testimonialForm.image} 
                                alt={testimonialForm.name} 
                                className="w-12 h-12 rounded-full object-cover border border-[#8B5CF6]/40"
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center border border-white/5">
                                <span className="text-5xs font-mono text-zinc-600">No Image</span>
                              </div>
                            )}
                            <div>
                              <h5 className="text-sm font-bold text-white font-display leading-tight">{testimonialForm.name || "GRADUATE NAME"}</h5>
                              <span className="text-[10px] text-accent-purple font-semibold mt-0.5 block">
                                {testimonialForm.role || "Alumni"} {testimonialForm.program && `/ ${testimonialForm.program}`}
                              </span>
                            </div>
                          </div>
                          <p className="text-xs text-[#94A3B8] mt-4 italic leading-relaxed whitespace-pre-line">
                            "{testimonialForm.content || "Awesome curriculum models, helpful scientific research nodes, and stunning mentorship. Highly recommend for aspiring developers and scientists in Nepal."}"
                          </p>
                        </div>
                        <div className="border-t border-white/5 pt-4 mt-6">
                          <span className="text-xs text-amber-400">{"★".repeat(testimonialForm.rating || 5)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* List output */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {testimonials.map((tm) => (
                    <div key={tm.id} className="p-5 rounded-2xl bg-[#0B1120]/35 border border-white/5 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-cover bg-center" style={{ backgroundImage: `url('${tm.image}')` }} />
                          <div>
                            <h5 className="text-xs font-bold text-white leading-none">{tm.name}</h5>
                            <span className="text-[10px] text-[#A855F7] font-semibold mt-1 block">{tm.role} {tm.program && `/ ${tm.program}`}</span>
                          </div>
                        </div>
                        <p className="text-[11px] text-text-secondary leading-relaxed italic mt-3">"{tm.content}"</p>
                      </div>

                      <div className="flex justify-between items-center mt-5 pt-3 border-t border-white/5">
                        <span className="text-[10px] text-amber-400">{"★".repeat(tm.rating)}</span>
                        <div className="flex gap-1">
                          <button
                            onClick={() => { setEditingTestimonialId(tm.id); setTestimonialForm(tm); }}
                            className="p-1.5 rounded bg-white-[1%] hover:bg-white/5 text-[#94A3B8] hover:text-white cursor-pointer"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteTestimonial(tm.id)}
                            className="p-1.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* TAB 8: CONTACT COORDINATES */}
            {activeTab === "contact" && (
              <form onSubmit={(e) => { e.preventDefault(); saveSiteConfigDoc("contact", contactConfig); }} className="space-y-6 max-w-3xl">
                <div className="glass-panel p-6 rounded-3xl border-white/[0.04] space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">Direct Admissions Line</label>
                      <input
                        type="text"
                        value={contactConfig.phones}
                        onChange={(e) => setContactConfig({ ...contactConfig, phones: e.target.value })}
                        className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">Academic Office Email</label>
                      <input
                        type="email"
                        value={contactConfig.email}
                        onChange={(e) => setContactConfig({ ...contactConfig, email: e.target.value })}
                        className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">Facebook Profile</label>
                      <input
                        type="text"
                        value={contactConfig.facebook}
                        onChange={(e) => setContactConfig({ ...contactConfig, facebook: e.target.value })}
                        className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">Twitter Coordinates</label>
                      <input
                        type="text"
                        value={contactConfig.twitter}
                        onChange={(e) => setContactConfig({ ...contactConfig, twitter: e.target.value })}
                        className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">LinkedIn Profile</label>
                      <input
                        type="text"
                        value={contactConfig.linkedin}
                        onChange={(e) => setContactConfig({ ...contactConfig, linkedin: e.target.value })}
                        className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">Google Maps Embed Source Link (iframe src)</label>
                    <textarea
                      rows={3}
                      value={contactConfig.mapSrc}
                      onChange={(e) => setContactConfig({ ...contactConfig, mapSrc: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-4.5 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple text-white font-bold text-3xs tracking-widest uppercase flex items-center gap-2 cursor-pointer transition-transform hover:scale-[1.02]"
                >
                  <Save className="w-3.5 h-3.5" /> Save Coordinates
                </button>
              </form>
            )}

            {/* TAB 9: GLOBAL BRAND STYLES */}
            {activeTab === "settings" && (
              <form onSubmit={(e) => { e.preventDefault(); saveSiteConfigDoc("settings", settingsConfig); }} className="space-y-6 max-w-3xl">
                <div className="glass-panel p-6 rounded-3xl border-white/[0.04] space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">Unified Logo Text</label>
                      <input
                        type="text"
                        value={settingsConfig.logoText}
                        onChange={(e) => setSettingsConfig({ ...settingsConfig, logoText: e.target.value })}
                        className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">Favicon Shortcut Keyword</label>
                      <input
                        type="text"
                        placeholder="e.g. /favicon.ico"
                        value={settingsConfig.favicon}
                        onChange={(e) => setSettingsConfig({ ...settingsConfig, favicon: e.target.value })}
                        className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">Neon Glow Intensity (%)</label>
                      <input
                        type="range"
                        min="10"
                        max="100"
                        value={settingsConfig.neonIntensity}
                        onChange={(e) => setSettingsConfig({ ...settingsConfig, neonIntensity: Number(e.target.value) })}
                        className="w-full h-2 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-lg appearance-none cursor-pointer mt-4"
                      />
                      <div className="text-5xs text-[#576F93] mt-2 font-mono">Current: {settingsConfig.neonIntensity}%</div>
                    </div>
                    <div>
                      <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">Google Web Fonts Family</label>
                      <select
                        value={settingsConfig.fontFamily}
                        onChange={(e) => setSettingsConfig({ ...settingsConfig, fontFamily: e.target.value })}
                        className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white"
                      >
                        <option value="Inter">Inter (Swiss Tech Clean)</option>
                        <option value="Outfit">Outfit (Avant-Garde Modern)</option>
                        <option value="Fira Code">Fira Code (Specialized Monospace)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-4.5 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple text-white font-bold text-3xs tracking-widest uppercase flex items-center gap-2 cursor-pointer transition-transform hover:scale-[1.02]"
                >
                  <Save className="w-3.5 h-3.5" /> Commit Aesthetics
                </button>
              </form>
            )}

            {/* TAB 10: ADVERTS & SPONSORS */}
            {activeTab === "ads" && (
              <form onSubmit={(e) => { e.preventDefault(); saveSiteConfigDoc("ads", adsConfig); }} className="space-y-6 max-w-3xl">
                <div className="glass-panel p-6 rounded-3xl border-white/[0.04] space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">Deploy AdSense/Google Ads Code</label>
                      <select
                        value={adsConfig.isEnabled ? "true" : "false"}
                        onChange={(e) => setAdsConfig({ ...adsConfig, isEnabled: e.target.value === "true" })}
                        className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white animate-pulse-slow"
                      >
                        <option value="true">Enable Ad placement codes</option>
                        <option value="false">Disable Ad Units (Pure layouts)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">Ad position placement slots</label>
                      <select
                        value={adsConfig.placement}
                        onChange={(e) => setAdsConfig({ ...adsConfig, placement: e.target.value })}
                        className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white"
                      >
                        <option value="header">Global Top header banner</option>
                        <option value="sidebar">Notice bulletin sidebar margin</option>
                        <option value="footer">Bottom credit line placements</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">AdSense HTML Script Block</label>
                    <textarea
                      rows={5}
                      value={adsConfig.adsenseCode}
                      onChange={(e) => setAdsConfig({ ...adsConfig, adsenseCode: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white font-mono resize-none text-[11px]"
                    />
                  </div>

                  <div>
                    <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">Sponsors ticker credit text</label>
                    <input
                      type="text"
                      value={adsConfig.sponsorBannerText}
                      onChange={(e) => setAdsConfig({ ...adsConfig, sponsorBannerText: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-4.5 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple text-white font-bold text-3xs tracking-widest uppercase flex items-center gap-2 cursor-pointer transition-transform hover:scale-[1.02]"
                >
                  <Save className="w-3.5 h-3.5" /> Save Ad Configurations
                </button>
              </form>
            )}

            {/* TAB 11: SEO METATAGS ANALYST */}
            {activeTab === "seo" && (
              <form onSubmit={(e) => { e.preventDefault(); saveSiteConfigDoc("seo", seoConfig); }} className="space-y-6 max-w-3xl">
                <div className="glass-panel p-6 rounded-3xl border-white/[0.04] space-y-4">
                  <div>
                    <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">HTML Meta Title</label>
                    <input
                      type="text"
                      value={seoConfig.metaTitle}
                      onChange={(e) => setSeoConfig({ ...seoConfig, metaTitle: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">HTML Meta Description content</label>
                    <textarea
                      rows={3}
                      value={seoConfig.metaDescription}
                      onChange={(e) => setSeoConfig({ ...seoConfig, metaDescription: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">Meta Keywords list (Comma separated)</label>
                    <input
                      type="text"
                      value={seoConfig.keywords}
                      onChange={(e) => setSeoConfig({ ...seoConfig, keywords: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">OpenGraph Meta image URL (og:image)</label>
                      <input
                        type="text"
                        value={seoConfig.openGraphImage}
                        onChange={(e) => setSeoConfig({ ...seoConfig, openGraphImage: e.target.value })}
                        className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-4xs font-bold uppercase tracking-widest text-[#94A3B8] mb-1.5">Sitemap endpoint URL</label>
                      <input
                        type="text"
                        value={seoConfig.sitemapSettings}
                        onChange={(e) => setSeoConfig({ ...seoConfig, sitemapSettings: e.target.value })}
                        className="w-full px-4 py-3 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#38BDF8]/10 border border-[#38BDF8]/30 max-w-3xl flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                  <p className="text-4xs font-mono text-[#E2E8F0] uppercase tracking-wider leading-relaxed">
                    Sitemap indexing structures is generated recursively mapping all programmatic URL path modules correctly. Google crawlers will indexing in 48-72 hours.
                  </p>
                </div>

                <button
                  type="submit"
                  className="px-6 py-4.5 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple text-white font-bold text-3xs tracking-widest uppercase flex items-center gap-2 cursor-pointer transition-transform hover:scale-[1.02]"
                >
                  <Save className="w-3.5 h-3.5" /> Commit SEO Tags
                </button>
              </form>
            )}

            {/* TAB 12: STUDENT APPLICATIONS */}
            {activeTab === "admissions" && (() => {
              const filteredAdmissions = admissions.filter((adm) => {
                const matchesStatus = admissionsStatusFilter === "all" || adm.status === admissionsStatusFilter;
                const matchesSearch = !admissionsSearchQuery.trim() || 
                  adm.fullName.toLowerCase().includes(admissionsSearchQuery.toLowerCase()) || 
                  adm.email.toLowerCase().includes(admissionsSearchQuery.toLowerCase()) || 
                  adm.program.toLowerCase().includes(admissionsSearchQuery.toLowerCase());
                return matchesStatus && matchesSearch;
              });

              return (
                <div className="space-y-6 max-w-5xl w-full">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-[#94A3B8] font-poppins">Candidate admissions logs</h4>
                      <span className="text-4xs font-mono tracking-widest text-[#576F93]">TOTAL CURRENT ENTRIES: {admissions.length} applications</span>
                    </div>

                    {/* Quick Analytics Summary */}
                    <div className="flex items-center gap-3">
                      <span className="text-4xs font-mono px-3 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-300 rounded-full">
                        PENDING: {admissions.filter(a => a.status === "pending").length}
                      </span>
                      <span className="text-4xs font-mono px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full">
                        APPROVED: {admissions.filter(a => a.status === "approved").length}
                      </span>
                    </div>
                  </div>

                  {/* Filter and Search Bar */}
                  <div className="glass-panel p-4 rounded-2xl border-white/[0.04] grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                    <div className="md:col-span-5">
                      <input
                        type="text"
                        placeholder="Search candidate name, email, or course stream..."
                        value={admissionsSearchQuery}
                        onChange={(e) => setAdmissionsSearchQuery(e.target.value)}
                        className="w-full px-4 py-2.5 bg-[#0B1120]/55 border border-white/10 rounded-xl text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-[#38BDF8]"
                      />
                    </div>
                    <div className="md:col-span-7 flex flex-wrap gap-2 justify-start md:justify-end">
                      {["all", "pending", "under_review", "approved", "rejected"].map((st) => (
                        <button
                          key={st}
                          onClick={() => setAdmissionsStatusFilter(st)}
                          className={`px-3 py-1.5 rounded-lg text-4xs font-bold uppercase tracking-widest cursor-pointer transition-all ${
                            admissionsStatusFilter === st
                              ? "bg-gradient-to-r from-accent-cyan to-accent-purple text-white shadow-lg"
                              : "bg-white/5 border border-white/10 text-[#94A3B8] hover:bg-white/10 hover:text-white"
                          }`}
                        >
                          {st.replace("_", " ")}
                        </button>
                      ))}
                    </div>
                  </div>

                  {filteredAdmissions.length === 0 ? (
                    <div className="glass-panel p-16 rounded-3xl border-white/[0.04] text-center flex flex-col items-center justify-center">
                      <AlertCircle className="w-8 h-8 text-amber-500 animate-pulse mb-3" />
                      <p className="text-xs text-[#94A3B8]">No candidate forms match the current search filters.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredAdmissions.map((adm) => (
                        <div key={adm.id} className="glass-panel p-5 rounded-2xl border-white/[0.04] p-6 relative">
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                            
                            {/* Left: General metadata */}
                            <div className="space-y-2">
                              <div className="flex items-center gap-3">
                                <h5 className="text-sm font-bold text-white uppercase tracking-wide">{adm.fullName}</h5>
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest ${
                                  adm.status === "approved" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" :
                                  adm.status === "pending" ? "bg-amber-400/10 text-amber-300 border border-amber-500/24" :
                                  adm.status === "under_review" ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" :
                                  "bg-red-500/10 text-red-500 border border-red-500/20"
                                }`}>
                                {adm.status}
                              </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-4 gap-x-6 gap-y-1 text-xs text-[#94A3B8]">
                              <div><strong>Academic stream:</strong> {adm.program}</div>
                              <div><strong>GPA scored:</strong> <span className="font-mono text-accent-cyan font-bold">{adm.gpa}</span></div>
                              <div><strong>Verification:</strong> {adm.previousExam}</div>
                              <div><strong>Date applied:</strong> <span className="font-mono text-4xs text-[#576F93]">{adm.appliedDate}</span></div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-xs text-[#94A3B8]">
                              <div><strong>Contact Email:</strong> <a href={`mailto:${adm.email}`} className="text-[#38BDF8] hover:underline font-mono">{adm.email}</a></div>
                              <div><strong>Emergency Phone:</strong> <a href={`tel:${adm.phone}`} className="text-[#38BDF8] hover:underline font-mono">{adm.phone}</a></div>
                            </div>
                          </div>

                          {/* Right: Actions */}
                          <div className="flex flex-wrap gap-2 items-center md:self-center shrink-0">
                            {adm.status !== "approved" && (
                              <button
                                onClick={() => handleUpdateAdmissionStatus(adm.id, "approved")}
                                className="px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/30 text-4xs font-bold uppercase tracking-widest cursor-pointer transition-colors"
                              >
                                Approve
                              </button>
                            )}
                            {adm.status !== "under_review" && (
                              <button
                                onClick={() => handleUpdateAdmissionStatus(adm.id, "under_review")}
                                className="px-3 py-1.5 rounded-lg bg-blue-500/15 border border-blue-500/30 text-blue-400 hover:bg-blue-500/30 text-4xs font-bold uppercase tracking-widest cursor-pointer transition-colors"
                              >
                                Review
                              </button>
                            )}
                            {adm.status !== "rejected" && (
                              <button
                                onClick={() => handleUpdateAdmissionStatus(adm.id, "rejected")}
                                className="px-3 py-1.5 rounded-lg bg-red-500/15 border border-red-500/30 text-red-400 hover:bg-red-500/30 text-4xs font-bold uppercase tracking-widest cursor-pointer transition-colors"
                              >
                                Reject
                              </button>
                            )}

                            <div className="w-px h-6 bg-white/10 mx-1 hidden sm:block" />

                            <button
                              onClick={() => handleDeleteAdmission(adm.id)}
                              className="p-2 rounded bg-red-500/10 hover:bg-red-500/25 text-red-400 hover:text-red-300 transition-colors cursor-pointer"
                              title="Delete Candidate Record permanently"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })()}

          </main>

        </div>
      )}

    </div>
  );
}
