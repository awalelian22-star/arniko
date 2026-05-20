import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, CheckCircle, AlertTriangle, ArrowRight, Loader2, FileCheck, Landmark, Smartphone, Mail, GraduationCap } from "lucide-react";
import { AdmissionApplication } from "../types";

interface AdmissionsPortalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedProgram?: string;
}

export default function AdmissionsPortal({ isOpen, onClose, preselectedProgram = "" }: AdmissionsPortalProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedProgram, setSelectedProgram] = useState("");
  const [previousExam, setPreviousExam] = useState("SEE (Grade X)");
  const [gpa, setGpa] = useState("");
  
  // Interaction states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStep, setSubmissionStep] = useState(0);
  const [submissionResult, setSubmissionResult] = useState<AdmissionApplication | null>(null);

  useEffect(() => {
    if (preselectedProgram) {
      setSelectedProgram(preselectedProgram);
    } else {
      setSelectedProgram("Science");
    }
  }, [preselectedProgram]);

  const submissionStepsText = [
    "Establishing connection with Arniko secure admissions registry...",
    "Validating SEE academic credentials with National Education board...",
    "Reviewing GPA compliance with program eligibility requirements...",
    "Allocating course seat reservations and academic advisor routing...",
    "Generating premium Conditional Acceptance offer letter..."
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !gpa) return;

    setIsSubmitting(true);
    setSubmissionStep(0);

    // Simulate multi-step futuristic registry board checks
    const stepInterval = setInterval(() => {
      setSubmissionStep((prev) => {
        if (prev >= submissionStepsText.length - 1) {
          clearInterval(stepInterval);
          
          // Complete simulation & process status
          const parsedGpa = parseFloat(gpa);
          let status: "approved" | "under_review" | "rejected" = "under_review";
          
          if (parsedGpa >= 3.4) {
            status = "approved"; // High GPA gets instant conditional approval
          } else if (parsedGpa < 2.0) {
            status = "rejected";
          } else {
            status = "under_review";
          }

          const newApplication: AdmissionApplication = {
            id: `ARN-2026-${Math.floor(1000 + Math.random() * 9000)}`,
            fullName,
            email,
            phone,
            program: selectedProgram,
            previousExam,
            gpa,
            status,
            appliedDate: new Date().toLocaleDateString(),
          };

          // Save to local storage for persistence representation
          const existing = JSON.parse(localStorage.getItem("arniko_applications") || "[]");
          localStorage.setItem("arniko_applications", JSON.stringify([...existing, newApplication]));

          setSubmissionResult(newApplication);
          setIsSubmitting(false);
          return 0;
        }
        return prev + 1;
      });
    }, 900);
  };

  const handleReset = () => {
    setFullName("");
    setEmail("");
    setPhone("");
    setGpa("");
    setSubmissionResult(null);
    setSubmissionStep(0);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-lg glass-panel backdrop-blur-xl rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Design neon frame top indicator */}
            <div className="h-2 bg-gradient-to-r from-accent-cyan via-indigo-500 to-accent-purple" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#0B1120] hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/70 hover:text-accent-cyan transition-colors cursor-pointer"
              aria-label="Close portal"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Portal Content Body */}
            <div className="p-8">
              
              {!isSubmitting && !submissionResult && (
                <div>
                  {/* Headline */}
                  <div className="mb-6">
                    <span className="text-[10px] font-bold tracking-[0.2em] font-poppins uppercase text-accent-cyan flex items-center gap-1.5">
                      <GraduationCap className="w-4.5 h-4.5 text-accent-cyan" /> Secure Online Admissions Registration
                    </span>
                    <h3 className="text-xl font-bold font-display text-white mt-1">
                      Enrollment application
                    </h3>
                    <p className="text-3xs text-text-secondary mt-1">
                      Begin your academic transformation. Please complete all credential requirements.
                    </p>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-3xs font-semibold tracking-wider text-text-secondary uppercase mb-1.5 font-poppins">
                        Student Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-4 py-3 glass-input text-xs text-white"
                      />
                    </div>

                    {/* Dual: Email and Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-3xs font-semibold tracking-wider text-text-secondary uppercase mb-1.5 font-poppins">
                          Active Email Address
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="john@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-4 py-3 glass-input text-xs text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-3xs font-semibold tracking-wider text-text-secondary uppercase mb-1.5 font-poppins">
                          Mobile Number
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+977-98XXXXXXXX"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-4 py-3 glass-input text-xs text-white"
                        />
                      </div>
                    </div>

                    {/* Program Selection and SEE GPA */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-3xs font-semibold tracking-wider text-text-secondary uppercase mb-1.5 font-poppins">
                          Select Academy Track
                        </label>
                        <select
                          value={selectedProgram}
                          onChange={(e) => setSelectedProgram(e.target.value)}
                          className="w-full px-4 py-3 glass-input text-xs text-white appearance-none cursor-pointer"
                        >
                          <option value="Science" className="bg-[#0B1120]">+2 Science</option>
                          <option value="Computer Science" className="bg-[#0B1120]">Computer Science</option>
                          <option value="Management" className="bg-[#0B1120]">+2 Management</option>
                          <option value="Entrance Preparation" className="bg-[#0B1120]">Entrance Prep Boosters</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-3xs font-semibold tracking-wider text-text-secondary uppercase mb-1.5 font-poppins">
                          Overall SEE GPA / Score
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          max="4"
                          required
                          placeholder="e.g. 3.85"
                          value={gpa}
                          onChange={(e) => setGpa(e.target.value)}
                          className="w-full px-4 py-3 glass-input text-xs text-white"
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4">
                      <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple text-[#F8FAFC] font-bold text-xs uppercase tracking-wider hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        Submit Secure Application <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Loader dynamic steps state */}
              {isSubmitting && (
                <div className="py-16 flex flex-col items-center text-center space-y-6">
                  <Loader2 className="w-12 h-12 text-[#38BDF8] animate-spin" />
                  
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                      Arniko Registry Engine 
                    </h4>
                    
                    {/* Step animation placeholder */}
                    <p className="text-xs text-text-secondary font-mono tracking-wider max-w-xs mx-auto min-h-[48px] px-4 py-2 bg-black/20 rounded-lg border border-white/5 flex items-center justify-center">
                      {submissionStepsText[submissionStep]}
                    </p>
                  </div>

                  <div className="w-32 bg-gray-950 h-1.5 rounded-full overflow-hidden border border-white/5 relative">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: `${(submissionStep + 1) * 20}%` }}
                      className="absolute left-0 top-0 h-full bg-gradient-to-r from-accent-cyan to-accent-purple shadow-[0_0_8px_rgba(56,189,248,0.5)]"
                    />
                  </div>
                </div>
              )}

              {/* Render Success / review result outcome card */}
              {submissionResult && (
                <div className="py-4 text-center space-y-6">

                  {submissionResult.status === "approved" ? (
                    <div className="space-y-4">
                      <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-500">
                        <FileCheck className="w-8 h-8" />
                      </div>
                      
                      <div className="space-y-1">
                        <span className="text-4xs font-mono bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full uppercase tracking-widest font-bold">
                          Conditional Acceptance Approved
                        </span>
                        
                        <h3 className="text-lg font-bold text-[#F8FAFC] font-display">
                          Congratulations, {submissionResult.fullName}!
                        </h3>
                        
                        <p className="text-xs text-[#94A3B8] max-w-sm mx-auto">
                          Excellent SEE performance. Your overall GPA of <strong className="text-emerald-400">{submissionResult.gpa}</strong> complies perfectly with our <strong className="text-white">{submissionResult.program}</strong> allocation.
                        </p>
                      </div>

                      {/* Letter Panel */}
                      <div className="p-5 bg-black/40 border border-white/5 rounded-xl text-left font-mono space-y-2 text-3xs text-text-secondary max-w-sm mx-auto relative overflow-hidden">
                        <div className="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-full blur-xl" />
                        
                        <p className="flex justify-between border-b border-white/5 pb-1">
                          <span>REGISTRATION ID:</span>
                          <span className="text-white font-bold">{submissionResult.id}</span>
                        </p>
                        <p className="flex justify-between border-b border-white/5 pb-1">
                          <span>ACADEMY TRACK:</span>
                          <span className="text-white">{submissionResult.program}</span>
                        </p>
                        <p className="flex justify-between border-b border-white/5 pb-1">
                          <span>REGISTRY STATUS:</span>
                          <span className="text-emerald-400 font-bold">ADMITTED (PENDING DOCS)</span>
                        </p>
                        <p className="pt-2 text-[10px] text-zinc-400 text-center uppercase tracking-wide">
                          Conditional Offer Code generated securely.
                        </p>
                      </div>

                    </div>
                  ) : submissionResult.status === "under_review" ? (
                    <div className="space-y-4">
                      <div className="w-14 h-14 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-500">
                        <AlertTriangle className="w-8 h-8" />
                      </div>

                      <div className="space-y-1">
                        <span className="text-4xs font-mono bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded-full uppercase tracking-widest font-bold">
                          Academic Portfolio Under Review
                        </span>
                        
                        <h3 className="text-lg font-bold text-[#F8FAFC] font-display">
                          Application Registered
                        </h3>
                        
                        <p className="text-xs text-[#94A3B8] max-w-sm mx-auto">
                          Thank you for registering, {submissionResult.fullName}. Your GPA of <strong>{submissionResult.gpa}</strong> is categorized under portfolio review for <strong>{submissionResult.program}</strong>.
                        </p>
                      </div>

                      <div className="p-4 bg-white/5 border border-white/5 rounded-xl text-xs text-text-secondary max-w-sm mx-auto space-y-2 text-left">
                        <p className="font-semibold text-white">Registry Steps Needed:</p>
                        <ul className="list-disc pl-4 space-y-1 text-3xs">
                          <li>Administrative counselors will contact you via <strong>{submissionResult.email}</strong></li>
                          <li>Please prepare physical original SEE character certificates for interviews</li>
                          <li>Your secure tracking reference is: <strong className="text-[#38BDF8]">{submissionResult.id}</strong></li>
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="w-14 h-14 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center mx-auto text-red-500">
                        <X className="w-8 h-8" />
                      </div>
                      <h3 className="text-lg font-bold text-[#F8FAFC] font-display">
                        Eligibility Minimum Requirement
                      </h3>
                      <p className="text-xs text-[#94A3B8] max-w-sm mx-auto">
                        We regret to inform you that your GPA of <strong>{submissionResult.gpa}</strong> does not meet the necessary threshold to enroll in our selected academic paths. Please contact admissions regarding booster courses or alternative prep paths.
                      </p>
                    </div>
                  )}

                  {/* Portal controllers footer */}
                  <div className="pt-4 border-t border-white/5 flex gap-3 max-w-sm mx-auto">
                    <button
                      onClick={handleReset}
                      className="flex-grow py-3 bg-[#0B1120] hover:bg-white/5 border border-white/10 rounded-xl text-xs text-white font-bold uppercase tracking-wider transition-all cursor-pointer"
                    >
                      New Application
                    </button>
                    <button
                      onClick={onClose}
                      className="flex-grow py-3 bg-[#38BDF8] hover:bg-white rounded-xl text-xs text-[#0B1120] font-bold uppercase tracking-wider transition-all cursor-pointer"
                    >
                      Close Window
                    </button>
                  </div>

                </div>
              )}

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
