import React, { useState, useEffect } from 'react';
import saifImage from './assets/saif.jpg';
import {
  Code,
  Layout,
  Palette,
  Server,
  Wrench,
  Mail,
  Phone,
  MessageSquare,
  Github,
  Linkedin,
  Copy,
  CheckCircle2,
  ExternalLink,
  Calculator,
  Play,
  X,
  FileText,
  Menu,
  Send,
  Zap,
  Check,
  Globe,
  GraduationCap,
  Sparkles,
  ArrowRight,
  User
} from 'lucide-react';

export default function App() {
  // Mobile Nav Toggle & Touch State
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  // Toast Notification State
  const [toast, setToast] = useState({ show: false, title: '', msg: '' });

  // Dynamic Typing Effect State
  const roles = [
    "Frontend Web Developer",
    "React.js Specialist",
    "Tailwind CSS Expert",
    "Full-Stack Django Developer"
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Project Category Filter
  const [activeCategory, setActiveCategory] = useState('all');

  // Modals
  const [activeModal, setActiveModal] = useState(null); // 'budget', 'game', 'resume'

  // Calculator State
  const [estType, setEstType] = useState('frontend');
  const [estPages, setEstPages] = useState('3');
  const [estUrgency, setEstUrgency] = useState('standard');

  // Budget Demo State
  const [budgetTotal, setBudgetTotal] = useState(1200);
  const [budgetExpense, setBudgetExpense] = useState(350);
  const [expTitle, setExpTitle] = useState('');
  const [expAmount, setExpAmount] = useState('');

  // Number Game State
  const [secretNum, setSecretNum] = useState(() => Math.floor(Math.random() * 20) + 1);
  const [attemptsLeft, setAttemptsLeft] = useState(5);
  const [guessInput, setGuessInput] = useState('');
  const [gameFeedback, setGameFeedback] = useState("Attempts left: 5");

  // Contact Form State
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formSubject, setFormSubject] = useState('');
  const [formMsg, setFormMsg] = useState('');

  // Track active section on scroll for mobile bottom bar highlights
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'skills', 'projects', 'estimator', 'education', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Typing Effect
  useEffect(() => {
    const current = roles[roleIndex];
    let timer;

    if (!isDeleting && charIndex < current.length) {
      timer = setTimeout(() => setCharIndex((prev) => prev + 1), 80);
    } else if (!isDeleting && charIndex === current.length) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIndex > 0) {
      timer = setTimeout(() => setCharIndex((prev) => prev - 1), 40);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  // Toast helper
  const showToast = (title, msg) => {
    setToast({ show: true, title, msg });
    setTimeout(() => setToast({ show: false, title: '', msg: '' }), 2800);
  };

  const copyToClipboard = (text, label) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text);
    } else {
      const tempInput = document.createElement("input");
      tempInput.value = text;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);
    }
    showToast(`${label} Copied!`, text);
  };

  // Calculator Logic
  const getBasePrice = () => {
    switch (estType) {
      case 'frontend': return 150;
      case 'fullstack': return 300;
      case 'bugfix': return 80;
      default: return 150;
    }
  };

  const calculateEstimate = () => {
    const pages = parseInt(estPages, 10) || 1;
    let total = getBasePrice() + (pages * 25);
    if (estUrgency === 'fast') total *= 1.2;
    const min = Math.round(total);
    const max = Math.round(total * 1.3);
    return { min, max };
  };

  const sendEstimateWhatsApp = () => {
    const { min, max } = calculateEstimate();
    const text = `Hi Saif, I calculated an estimate on your React Portfolio:\n- Project Type: ${estType.toUpperCase()}\n- Scope: ${estPages} Pages\n- Timeline Urgency: ${estUrgency.toUpperCase()}\n- Estimated Budget: $${min} - $${max}\n\nLet's discuss starting this project!`;
    window.open(`https://wa.me/923094840711?text=${encodeURIComponent(text)}`, '_blank');
  };

  // Game Handlers
  const handleGuessSubmit = (e) => {
    e.preventDefault();
    const val = parseInt(guessInput, 10);
    if (!val || val < 1 || val > 20) {
      setGameFeedback("Please enter a number between 1 and 20.");
      return;
    }

    const nextAttempts = attemptsLeft - 1;
    setAttemptsLeft(nextAttempts);

    if (val === secretNum) {
      setGameFeedback(`🎉 Correct! The secret number was ${secretNum}!`);
    } else if (nextAttempts <= 0) {
      setGameFeedback(`Game Over! The secret number was ${secretNum}.`);
    } else if (val < secretNum) {
      setGameFeedback(`Too low! Attempts left: ${nextAttempts}`);
    } else {
      setGameFeedback(`Too high! Attempts left: ${nextAttempts}`);
    }
  };

  const resetGame = () => {
    setSecretNum(Math.floor(Math.random() * 20) + 1);
    setAttemptsLeft(5);
    setGuessInput('');
    setGameFeedback("Attempts left: 5");
  };

  // Simulated Budget Expense Add
  const handleAddExpense = (e) => {
    e.preventDefault();
    const amt = parseFloat(expAmount);
    if (expTitle.trim() && !isNaN(amt) && amt > 0) {
      setBudgetExpense((prev) => prev + amt);
      setExpTitle('');
      setExpAmount('');
    }
  };

  // Contact Form Submit
  const handleContactSubmit = (e) => {
    e.preventDefault();
    const subject = formSubject || 'Portfolio Inquiry';
    const mailto = `mailto:saifibr2004@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${formName}\nEmail: ${formEmail}\n\nMessage:\n${formMsg}`)}`;
    window.location.href = mailto;
  };

  const projects = [
    {
      id: 'budget-tracker',
      title: 'Smart Budget Tracker',
      subtitle: 'React + LocalStorage',
      category: ['react', 'utility'],
      description: 'A practical financial management app supporting income/expense tracking, visual balance breakdown, multi-currency display (USD/PKR), and persistent storage.',
      tech: ['React.js', 'Tailwind CSS', 'JavaScript ES6', 'State Hooks'],
      icon: Layout,
      color: 'cyan',
      hasDemo: 'budget'
    },
    {
      id: 'edu-sys',
      title: 'EDU-SYS Management Portal',
      subtitle: 'Full-Stack / Django',
      category: ['fullstack'],
      description: 'Comprehensive educational management portal facilitating student registration, course tracking, grade evaluation, and role-based administrative controls.',
      tech: ['Django', 'Python', 'Bootstrap 5', 'REST API'],
      icon: GraduationCap,
      color: 'indigo'
    },
    {
      id: 'cctv-stream',
      title: 'Smart CCTV Streaming Portal',
      subtitle: 'Django + OpenCV',
      category: ['fullstack'],
      description: 'Web-based surveillance system rendering real-time video feed processing, basic movement detection triggers, and multi-camera browser monitoring.',
      tech: ['Python', 'Django', 'OpenCV', 'WebSockets'],
      icon: Server,
      color: 'purple'
    },
    {
      id: 'arcade-game',
      title: 'Number Challenge Arcade',
      subtitle: 'Interactive Game',
      category: ['react', 'utility'],
      description: 'An engaging web game demonstrating state management, attempt tracking, score calculation, dynamic hint feedback, and smooth UI animations.',
      tech: ['React.js', 'Tailwind CSS', 'State Logic'],
      icon: Zap,
      color: 'emerald',
      hasDemo: 'game'
    }
  ];

  const filteredProjects = projects.filter(p => {
    if (activeCategory === 'all') return true;
    return p.category.includes(activeCategory);
  });

  return (
    <div className="bg-[#07090e] text-slate-100 font-sans antialiased min-h-screen flex flex-col justify-between selection:bg-cyan-500 selection:text-black scroll-smooth pb-16 md:pb-0">
      
      {/* Floating Toast Notification */}
      <div className={`fixed top-4 right-4 sm:top-auto sm:bottom-6 sm:right-6 z-50 transform transition-all duration-300 ${toast.show ? 'translate-y-0 opacity-100' : '-translate-y-10 sm:translate-y-20 opacity-0 pointer-events-none'} flex items-center gap-3 px-4 py-3 sm:px-5 sm:py-3.5 rounded-2xl bg-slate-900/95 border border-cyan-500/40 text-slate-100 shadow-2xl backdrop-blur-md max-w-xs sm:max-w-md`}>
        <div className="p-1 rounded-lg bg-cyan-500/20 text-cyan-400 shrink-0">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <div className="overflow-hidden">
          <p className="text-xs font-bold text-cyan-400 font-mono truncate">{toast.title}</p>
          <p className="text-xs text-slate-300 truncate">{toast.msg}</p>
        </div>
      </div>

      {/* Header Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#0b0f19]/85 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Brand Logo */}
            <a href="#about" className="flex items-center gap-2.5 group">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-indigo-500 to-emerald-400 p-0.5 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-300">
                <img
                  src={saifImage}
                  alt="Saif Ur Rehman"
                  className="w-full h-full rounded-[10px] object-cover object-[center_25%]"
                />
              </span>
              <div className="flex flex-col">
                <span className="font-bold text-sm sm:text-base tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                  Saif Ur Rehman
                </span>
                <span className="text-[9px] sm:text-[10px] font-mono text-cyan-400 tracking-wide">FRONTEND & REACT SPECIALIST</span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-1 text-sm font-medium text-slate-300">
              <a href="#about" className="px-3.5 py-2 rounded-lg hover:text-cyan-400 hover:bg-slate-800/60 transition-all">About</a>
              <a href="#skills" className="px-3.5 py-2 rounded-lg hover:text-cyan-400 hover:bg-slate-800/60 transition-all">Skills</a>
              <a href="#projects" className="px-3.5 py-2 rounded-lg hover:text-cyan-400 hover:bg-slate-800/60 transition-all">Projects</a>
              <a href="#estimator" className="px-3.5 py-2 rounded-lg hover:text-cyan-400 hover:bg-slate-800/60 transition-all">Cost Calculator</a>
              <a href="#education" className="px-3.5 py-2 rounded-lg hover:text-cyan-400 hover:bg-slate-800/60 transition-all">Education</a>
              <a href="#contact" className="px-3.5 py-2 rounded-lg hover:text-cyan-400 hover:bg-slate-800/60 transition-all">Contact</a>
            </nav>

            {/* Quick Action Desktop Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={() => copyToClipboard('saifibr2004@gmail.com', 'Gmail Address')}
                className="p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
                title="Copy Gmail"
              >
                <Copy className="w-4 h-4" />
              </button>
              <a
                href="https://wa.me/923094840711"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-medium text-sm shadow-lg shadow-cyan-500/25 transition-all hover:scale-105"
              >
                <MessageSquare className="w-4 h-4" />
                Hire Me
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>

        {/* Mobile Slide-down Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#0b0f19] border-b border-slate-800 px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800">About</a>
            <a href="#skills" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800">Skills</a>
            <a href="#projects" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800">Projects Showcase</a>
            <a href="#estimator" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800">Project Calculator</a>
            <a href="#education" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800">Education</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800">Contact & Hire</a>
            <div className="pt-3 grid grid-cols-2 gap-2">
              <button
                onClick={() => copyToClipboard('saifibr2004@gmail.com', 'Gmail Address')}
                className="w-full flex items-center justify-center gap-2 min-h-[44px] py-2.5 rounded-xl bg-slate-800 text-slate-200 text-sm font-medium"
              >
                <Copy className="w-4 h-4" /> Copy Email
              </button>
              <a
                href="https://wa.me/923094840711"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 min-h-[44px] py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-medium"
              >
                <MessageSquare className="w-4 h-4" /> WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Fixed Bottom Quick Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#0b0f19]/95 backdrop-blur-lg border-t border-slate-800/90 py-2 px-3 flex items-center justify-around shadow-2xl">
        <a
          href="#about"
          className={`flex flex-col items-center justify-center min-w-[50px] min-h-[44px] rounded-lg transition-colors ${activeSection === 'about' ? 'text-cyan-400' : 'text-slate-400'}`}
        >
          <User className="w-5 h-5" />
          <span className="text-[10px] font-medium mt-0.5">About</span>
        </a>

        <a
          href="#skills"
          className={`flex flex-col items-center justify-center min-w-[50px] min-h-[44px] rounded-lg transition-colors ${activeSection === 'skills' ? 'text-cyan-400' : 'text-slate-400'}`}
        >
          <Code className="w-5 h-5" />
          <span className="text-[10px] font-medium mt-0.5">Skills</span>
        </a>

        <a
          href="#projects"
          className={`flex flex-col items-center justify-center min-w-[50px] min-h-[44px] rounded-lg transition-colors ${activeSection === 'projects' ? 'text-cyan-400' : 'text-slate-400'}`}
        >
          <Layout className="w-5 h-5" />
          <span className="text-[10px] font-medium mt-0.5">Projects</span>
        </a>

        <a
          href="#estimator"
          className={`flex flex-col items-center justify-center min-w-[50px] min-h-[44px] rounded-lg transition-colors ${activeSection === 'estimator' ? 'text-cyan-400' : 'text-slate-400'}`}
        >
          <Calculator className="w-5 h-5" />
          <span className="text-[10px] font-medium mt-0.5">Quote</span>
        </a>

        <a
          href="https://wa.me/923094840711"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center min-w-[50px] min-h-[44px] rounded-lg text-emerald-400 font-bold"
        >
          <MessageSquare className="w-5 h-5" />
          <span className="text-[10px] font-medium mt-0.5">WhatsApp</span>
        </a>
      </div>

      <main className="flex-grow">
        
        {/* HERO SECTION */}
        <section id="about" className="relative pt-8 pb-16 md:pt-20 md:pb-28 overflow-hidden">
          {/* Background Ambient Orbs */}
          <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-cyan-500/10 rounded-full blur-[100px] sm:blur-[130px] pointer-events-none animate-pulse"></div>
          <div className="absolute top-1/2 right-4 sm:right-10 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-indigo-600/15 rounded-full blur-[90px] sm:blur-[120px] pointer-events-none"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Hero Left Content */}
              <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 text-cyan-400 text-xs sm:text-sm font-mono shadow-inner max-w-full">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0"></span>
                  <span className="truncate">Available for Hire & Freelance Projects</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight sm:leading-none">
                  Crafting Modern <br className="hidden sm:inline" />
                  <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">
                    Interactive Web Apps
                  </span>
                </h1>

                {/* Dynamic Typing Banner */}
                <div className="text-base sm:text-2xl font-mono text-slate-300 font-medium h-8 sm:h-9 flex items-center justify-center lg:justify-start">
                  <span className="text-slate-500 mr-2">&gt;</span>
                  <span className="text-cyan-400 font-bold">{roles[roleIndex].substring(0, charIndex)}</span>
                  <span className="w-2 h-5 sm:h-6 bg-cyan-400 ml-1 animate-pulse"></span>
                </div>

                <p className="text-slate-400 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed px-2 sm:px-0">
                  Hi, I'm <strong className="text-slate-200">Saif Ur Rehman</strong> — a React.js & Frontend Developer focused on creating fast, accessible, and responsive user interfaces. Proficient in JavaScript, Tailwind CSS, Bootstrap, and Django backend integration.
                </p>

                {/* Main Action Buttons */}
                <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
                  <a
                    href="https://wa.me/923094840711"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5 active:scale-95 w-full sm:w-auto"
                  >
                    <MessageSquare className="w-4 h-4" />
                    WhatsApp Direct
                  </a>

                  <a
                    href="mailto:saifibr2004@gmail.com"
                    className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 min-h-[44px] rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-cyan-500/25 transition-all hover:-translate-y-0.5 active:scale-95 w-full sm:w-auto"
                  >
                    <Mail className="w-4 h-4" />
                    Email Me
                  </a>

                  <a
                    href="https://github.com/angry-bird-2004"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white font-medium text-xs sm:text-sm transition-all hover:-translate-y-0.5 active:scale-95 flex-1 sm:flex-none"
                  >
                    <Github className="w-4 h-4 text-cyan-400" />
                    GitHub
                  </a>

                  <a
                    href="https://www.linkedin.com/in/saif-ur-rehman2004"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white font-medium text-xs sm:text-sm transition-all hover:-translate-y-0.5 active:scale-95 flex-1 sm:flex-none"
                  >
                    <Linkedin className="w-4 h-4 text-cyan-400" />
                    LinkedIn
                  </a>
                </div>

                {/* Quick Copy Row */}
                <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs font-mono text-slate-400">
                  <span className="w-full sm:w-auto text-center sm:text-left mb-1 sm:mb-0">Quick Copy:</span>
                  <button
                    onClick={() => copyToClipboard('saifibr2004@gmail.com', 'Email Address')}
                    className="px-3 py-2 min-h-[40px] rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-cyan-400 border border-slate-700/80 transition-colors flex items-center gap-1.5 active:scale-95"
                  >
                    <Copy className="w-3.5 h-3.5" /> Gmail
                  </button>
                  <button
                    onClick={() => copyToClipboard('+923094840711', 'Phone Number')}
                    className="px-3 py-2 min-h-[40px] rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-emerald-400 border border-slate-700/80 transition-colors flex items-center gap-1.5 active:scale-95"
                  >
                    <Copy className="w-3.5 h-3.5" /> Phone
                  </button>
                  <a
                    href="tel:+923094840711"
                    className="px-3 py-2 min-h-[40px] rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-indigo-400 border border-slate-700/80 transition-colors flex items-center gap-1.5 active:scale-95"
                  >
                    <Phone className="w-3.5 h-3.5" /> Direct Call
                  </a>
                </div>
              </div>

              {/* Hero Right Visual Profile Card */}
              <div className="lg:col-span-5 flex justify-center pt-4 lg:pt-0">
                <div className="relative w-full max-w-xs sm:max-w-sm">
                  <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 via-indigo-500 to-emerald-400 rounded-3xl blur-2xl opacity-25 transform rotate-3"></div>
                  
                  <div className="relative bg-[#111827]/80 backdrop-blur-md rounded-3xl p-5 sm:p-6 border border-slate-700/80 shadow-2xl space-y-4 sm:space-y-5">
                    
                    {/* Visual Card Avatar Header */}
                    <div className="relative mx-auto w-32 h-32 sm:w-36 sm:h-36 rounded-2xl bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-cyan-500/40 p-2 shadow-2xl flex flex-col items-center justify-center text-center group">
                      <div className="w-full h-full rounded-xl bg-[#07090e] flex flex-col items-center justify-center p-2.5 sm:p-3">
                        <Code className="w-9 h-9 sm:w-10 sm:h-10 text-cyan-400 mb-1 group-hover:scale-110 transition-transform" />
                        <span className="text-xs font-bold text-slate-200">Saif Ur Rehman</span>
                        <span className="text-[10px] text-cyan-400 font-mono">React Developer</span>
                      </div>
                    </div>

                    <div className="text-center space-y-1">
                      <h3 className="text-lg sm:text-xl font-bold text-white">Saif Ur Rehman</h3>
                      <p className="text-xs font-mono text-cyan-400">ADP CS (2023 - 2025)</p>
                      <p className="text-xs text-slate-400 flex items-center justify-center gap-1 pt-1">
                        <Globe className="w-3.5 h-3.5 text-cyan-400" />
                        Lahore, Pakistan
                      </p>
                    </div>

                    {/* Skill Badges */}
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                      <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-center gap-1.5">
                        <Zap className="w-4 h-4 text-yellow-400 shrink-0" />
                        <span>Fast Delivery</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-center gap-1.5">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Clean Code</span>
                      </div>
                    </div>

                    {/* Resume Modal Trigger */}
                    <button
                      onClick={() => setActiveModal('resume')}
                      className="w-full py-3 px-4 min-h-[44px] rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-medium text-xs border border-slate-700 flex items-center justify-center gap-2 transition-all active:scale-95"
                    >
                      <FileText className="w-4 h-4 text-cyan-400" />
                      View Resume Summary
                    </button>

                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-12 sm:py-16 bg-[#07090e]/80 border-t border-b border-slate-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-2.5 sm:space-y-3 mb-8 sm:mb-12">
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">// Technical Capabilities</span>
              <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">Skills & Tech Stack</h2>
              <p className="text-slate-400 max-w-xl mx-auto text-xs sm:text-sm">Overview of web technologies and frameworks I build with.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              
              {/* Card 1: Frontend Core */}
              <div className="bg-[#111827]/50 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-slate-800 hover:border-cyan-500/40 transition-all space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 shrink-0">
                    <Layout className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Frontend Core</h3>
                    <p className="text-[11px] text-slate-400 font-mono">React & Modern JS</p>
                  </div>
                </div>

                <div className="space-y-3 pt-1 text-xs">
                  <div>
                    <div className="flex justify-between mb-1 text-slate-300 font-mono">
                      <span>React.js</span>
                      <span className="text-cyan-400">90%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-cyan-400 h-full rounded-full" style={{ width: '90%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1 text-slate-300 font-mono">
                      <span>JavaScript (ES6+)</span>
                      <span className="text-cyan-400">88%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-cyan-400 h-full rounded-full" style={{ width: '88%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1 text-slate-300 font-mono">
                      <span>HTML5 & CSS3</span>
                      <span className="text-cyan-400">95%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-cyan-400 h-full rounded-full" style={{ width: '95%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Styling & UI */}
              <div className="bg-[#111827]/50 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-slate-800 hover:border-indigo-500/40 transition-all space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 shrink-0">
                    <Palette className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Styling & UI</h3>
                    <p className="text-[11px] text-slate-400 font-mono">Modern Frameworks</p>
                  </div>
                </div>

                <div className="space-y-3 pt-1 text-xs">
                  <div>
                    <div className="flex justify-between mb-1 text-slate-300 font-mono">
                      <span>Tailwind CSS</span>
                      <span className="text-indigo-400">92%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-indigo-400 h-full rounded-full" style={{ width: '92%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1 text-slate-300 font-mono">
                      <span>Bootstrap</span>
                      <span className="text-indigo-400">85%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-indigo-400 h-full rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1 text-slate-300 font-mono">
                      <span>Responsive Layouts</span>
                      <span className="text-indigo-400">95%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-indigo-400 h-full rounded-full" style={{ width: '95%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 3: Backend & Integration */}
              <div className="bg-[#111827]/50 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-slate-800 hover:border-purple-500/40 transition-all space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 shrink-0">
                    <Server className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Backend & APIs</h3>
                    <p className="text-[11px] text-slate-400 font-mono">Django & REST</p>
                  </div>
                </div>

                <div className="space-y-3 pt-1 text-xs">
                  <div>
                    <div className="flex justify-between mb-1 text-slate-300 font-mono">
                      <span>Django Framework</span>
                      <span className="text-purple-400">78%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-purple-400 h-full rounded-full" style={{ width: '78%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1 text-slate-300 font-mono">
                      <span>REST APIs</span>
                      <span className="text-purple-400">85%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-purple-400 h-full rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1 text-slate-300 font-mono">
                      <span>Node.js Basics</span>
                      <span className="text-purple-400">72%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-purple-400 h-full rounded-full" style={{ width: '72%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 4: Workflow & Tools */}
              <div className="bg-[#111827]/50 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-slate-800 hover:border-emerald-500/40 transition-all space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 shrink-0">
                    <Wrench className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Workflow & Tools</h3>
                    <p className="text-[11px] text-slate-400 font-mono">Git & Deployment</p>
                  </div>
                </div>

                <div className="space-y-3 pt-1 text-xs">
                  <div>
                    <div className="flex justify-between mb-1 text-slate-300 font-mono">
                      <span>Git & GitHub</span>
                      <span className="text-emerald-400">88%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-emerald-400 h-full rounded-full" style={{ width: '88%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1 text-slate-300 font-mono">
                      <span>VS Code / DevTools</span>
                      <span className="text-emerald-400">92%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-emerald-400 h-full rounded-full" style={{ width: '92%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1 text-slate-300 font-mono">
                      <span>Vercel Deploy</span>
                      <span className="text-emerald-400">85%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-emerald-400 h-full rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-2.5 sm:space-y-3 mb-8 sm:mb-10">
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">// Portfolio Works</span>
              <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">Featured Projects & Demos</h2>
              <p className="text-slate-400 max-w-xl mx-auto text-xs sm:text-sm">Filter through my recent builds or launch live interactive modals directly within this page.</p>
            </div>

            {/* Responsive Category Filter Scroll Bar */}
            <div className="flex overflow-x-auto pb-2 mb-8 font-mono text-xs gap-2 no-scrollbar scroll-smooth justify-start sm:justify-center">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-4 py-2.5 min-h-[40px] whitespace-nowrap rounded-xl font-semibold transition-all shrink-0 ${activeCategory === 'all' ? 'bg-cyan-500 text-black' : 'bg-slate-800 text-slate-300 border border-slate-700 hover:text-white'}`}
              >
                All Works ({projects.length})
              </button>
              <button
                onClick={() => setActiveCategory('react')}
                className={`px-4 py-2.5 min-h-[40px] whitespace-nowrap rounded-xl font-semibold transition-all shrink-0 ${activeCategory === 'react' ? 'bg-cyan-500 text-black' : 'bg-slate-800 text-slate-300 border border-slate-700 hover:text-white'}`}
              >
                React.js
              </button>
              <button
                onClick={() => setActiveCategory('fullstack')}
                className={`px-4 py-2.5 min-h-[40px] whitespace-nowrap rounded-xl font-semibold transition-all shrink-0 ${activeCategory === 'fullstack' ? 'bg-cyan-500 text-black' : 'bg-slate-800 text-slate-300 border border-slate-700 hover:text-white'}`}
              >
                Full-Stack / Django
              </button>
              <button
                onClick={() => setActiveCategory('utility')}
                className={`px-4 py-2.5 min-h-[40px] whitespace-nowrap rounded-xl font-semibold transition-all shrink-0 ${activeCategory === 'utility' ? 'bg-cyan-500 text-black' : 'bg-slate-800 text-slate-300 border border-slate-700 hover:text-white'}`}
              >
                Interactive Demos
              </button>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {filteredProjects.map((project) => {
                const IconComponent = project.icon;
                return (
                  <div
                    key={project.id}
                    className="bg-[#111827]/60 backdrop-blur-md rounded-2xl overflow-hidden border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between group"
                  >
                    <div>
                      {/* Top Header Visual */}
                      <div className="h-36 sm:h-44 bg-gradient-to-br from-slate-900 via-[#0b0f19] to-slate-950 p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden border-b border-slate-800">
                        <div className="flex justify-between items-center z-10">
                          <span className="px-2.5 py-1 rounded-md bg-cyan-500/20 text-cyan-300 text-[11px] font-mono border border-cyan-500/30">
                            {project.subtitle}
                          </span>
                          <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
                        </div>
                        <div>
                          <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                            {project.title}
                          </h3>
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="p-5 sm:p-6 space-y-3 sm:space-y-4">
                        <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5 font-mono text-[11px] text-slate-300">
                          {project.tech.map((t, idx) => (
                            <span key={idx} className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Footer Links */}
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 flex items-center justify-between border-t border-slate-800/80 mt-auto gap-2">
                      <a
                        href="https://github.com/angry-bird-2004"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-slate-300 hover:text-white flex items-center gap-1 font-mono min-h-[36px]"
                      >
                        <Github className="w-4 h-4" /> Code
                      </a>

                      {project.hasDemo ? (
                        <button
                          onClick={() => setActiveModal(project.hasDemo)}
                          className="px-3.5 py-2 min-h-[38px] rounded-lg bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500 hover:text-black font-semibold text-xs border border-cyan-500/30 transition-all flex items-center gap-1.5 active:scale-95"
                        >
                          <Play className="w-3.5 h-3.5" /> Test Live Demo
                        </button>
                      ) : (
                        <a href="#contact" className="text-xs text-cyan-400 hover:underline font-medium min-h-[36px] flex items-center">
                          Inquire Source
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* PROJECT COST / QUOTE ESTIMATOR SECTION */}
        <section id="estimator" className="py-12 sm:py-16 bg-[#0b0f19]/90 border-t border-b border-slate-800/80">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-2.5 sm:space-y-3 mb-8 sm:mb-10">
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">// Instant Hiring Tool</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Project Budget & Cost Estimator</h2>
              <p className="text-slate-400 text-xs sm:text-sm">Select your scope to estimate project costs and instantly trigger a structured query.</p>
            </div>

            <div className="bg-[#111827]/70 backdrop-blur-md rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-slate-800 space-y-5 sm:space-y-6">
              
              {/* Step 1: Project Type */}
              <div>
                <label className="block text-xs font-mono text-cyan-400 mb-3">1. SELECT PROJECT TYPE</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setEstType('frontend')}
                    className={`p-3.5 sm:p-4 rounded-xl text-left space-y-1 transition-all active:scale-98 ${estType === 'frontend' ? 'bg-slate-900 border-2 border-cyan-500' : 'bg-slate-900/60 border border-slate-800 hover:border-slate-700'}`}
                  >
                    <p className="text-xs sm:text-sm font-bold text-white">Frontend Web App</p>
                    <p className="text-[11px] text-slate-400">React / Tailwind UI</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setEstType('fullstack')}
                    className={`p-3.5 sm:p-4 rounded-xl text-left space-y-1 transition-all active:scale-98 ${estType === 'fullstack' ? 'bg-slate-900 border-2 border-cyan-500' : 'bg-slate-900/60 border border-slate-800 hover:border-slate-700'}`}
                  >
                    <p className="text-xs sm:text-sm font-bold text-white">Full-Stack Solution</p>
                    <p className="text-[11px] text-slate-400">React + Django API</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setEstType('bugfix')}
                    className={`p-3.5 sm:p-4 rounded-xl text-left space-y-1 transition-all active:scale-98 ${estType === 'bugfix' ? 'bg-slate-900 border-2 border-cyan-500' : 'bg-slate-900/60 border border-slate-800 hover:border-slate-700'}`}
                  >
                    <p className="text-xs sm:text-sm font-bold text-white">Bug Fix / Speed</p>
                    <p className="text-[11px] text-slate-400">Fix responsive issues</p>
                  </button>
                </div>
              </div>

              {/* Step 2 & 3: Dropdowns */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-1">
                <div>
                  <label htmlFor="est-pages" className="block text-xs font-mono text-cyan-400 mb-2">2. NUMBER OF PAGES / VIEWS</label>
                  <select
                    id="est-pages"
                    value={estPages}
                    onChange={(e) => setEstPages(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-xs sm:text-sm focus:outline-none focus:border-cyan-500 min-h-[44px]"
                  >
                    <option value="1">1 Page / Landing Page</option>
                    <option value="3">3 - 5 Pages</option>
                    <option value="8">6 - 10 Pages</option>
                    <option value="15">Custom Enterprise Scope</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="est-urgency" className="block text-xs font-mono text-cyan-400 mb-2">3. TIMELINE URGENCY</label>
                  <select
                    id="est-urgency"
                    value={estUrgency}
                    onChange={(e) => setEstUrgency(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-xs sm:text-sm focus:outline-none focus:border-cyan-500 min-h-[44px]"
                  >
                    <option value="standard">Standard Timeline</option>
                    <option value="fast">Fast Track (+20% Rush Fee)</option>
                  </select>
                </div>
              </div>

              {/* Result Box */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#07090e] border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <p className="text-[11px] font-mono text-slate-400">Estimated Budget Range</p>
                  <div className="flex items-baseline justify-center sm:justify-start gap-2">
                    <span className="text-2xl sm:text-3xl font-extrabold text-cyan-400">
                      ${calculateEstimate().min} - ${calculateEstimate().max}
                    </span>
                  </div>
                </div>

                <button
                  onClick={sendEstimateWhatsApp}
                  className="w-full sm:w-auto px-6 py-3 min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4" />
                  Send Quote via WhatsApp
                </button>
              </div>

            </div>
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-2.5 sm:space-y-3 mb-8 sm:mb-12">
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">// Background</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Education & Qualifications</h2>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <div className="bg-[#111827]/50 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                <div className="space-y-1">
                  <span className="px-2.5 py-0.5 rounded-md bg-cyan-500/10 text-cyan-400 text-xs font-mono">2023 - 2025</span>
                  <h3 className="text-lg sm:text-xl font-bold text-white">Associate Degree Program in Computer Science (ADP CS)</h3>
                  <p className="text-slate-300 text-xs sm:text-sm">Riphah International College, Lahore</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium border border-emerald-500/20 shrink-0">
                  Enrolled / In Progress
                </span>
              </div>

              <div className="bg-[#111827]/50 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                <div className="space-y-1">
                  <span className="px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-400 text-xs font-mono">2020 - 2022</span>
                  <h3 className="text-lg sm:text-xl font-bold text-white">Intermediate (Higher Secondary Education)</h3>
                  <p className="text-slate-300 text-xs sm:text-sm">Govt Islamia College Civil Line, Lahore</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-400 text-xs font-medium border border-slate-700 shrink-0">
                  Completed
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-16 sm:py-20 bg-[#07090e] border-t border-slate-800/80 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-2.5 sm:space-y-3 mb-10 sm:mb-14">
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">// Get In Touch</span>
              <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">Direct Contact Details</h2>
              <p className="text-slate-400 max-w-xl mx-auto text-xs sm:text-sm">All links are live and clickable. Send a message or connect directly.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              
              {/* Direct Contact Cards Left */}
              <div className="lg:col-span-5 space-y-3.5 sm:space-y-4">
                
                {/* WhatsApp */}
                <a
                  href="https://wa.me/923094840711"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#111827]/60 p-4 sm:p-5 rounded-2xl flex items-center gap-3.5 sm:gap-4 border border-slate-800 hover:border-emerald-500/50 transition-all group min-h-[60px]"
                >
                  <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:scale-110 transition-transform shrink-0">
                    <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[10px] sm:text-[11px] font-mono text-slate-400">WhatsApp Chat</p>
                    <p className="text-sm sm:text-base font-bold text-white truncate">+92 309 4840711</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-500 ml-auto group-hover:text-emerald-400 shrink-0" />
                </a>

                {/* Email */}
                <a
                  href="mailto:saifibr2004@gmail.com"
                  className="bg-[#111827]/60 p-4 sm:p-5 rounded-2xl flex items-center gap-3.5 sm:gap-4 border border-slate-800 hover:border-cyan-500/50 transition-all group min-h-[60px]"
                >
                  <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 group-hover:scale-110 transition-transform shrink-0">
                    <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[10px] sm:text-[11px] font-mono text-slate-400">Gmail</p>
                    <p className="text-sm sm:text-base font-bold text-white truncate">saifibr2004@gmail.com</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-500 ml-auto group-hover:text-cyan-400 shrink-0" />
                </a>

                {/* Phone Call */}
                <a
                  href="tel:+923094840711"
                  className="bg-[#111827]/60 p-4 sm:p-5 rounded-2xl flex items-center gap-3.5 sm:gap-4 border border-slate-800 hover:border-indigo-500/50 transition-all group min-h-[60px]"
                >
                  <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 group-hover:scale-110 transition-transform shrink-0">
                    <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[10px] sm:text-[11px] font-mono text-slate-400">Phone Call</p>
                    <p className="text-sm sm:text-base font-bold text-white truncate">+92 309 4840711</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-500 ml-auto group-hover:text-indigo-400 shrink-0" />
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/saif-ur-rehman2004"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#111827]/60 p-4 sm:p-5 rounded-2xl flex items-center gap-3.5 sm:gap-4 border border-slate-800 hover:border-blue-500/50 transition-all group min-h-[60px]"
                >
                  <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 group-hover:scale-110 transition-transform shrink-0">
                    <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[10px] sm:text-[11px] font-mono text-slate-400">LinkedIn Profile</p>
                    <p className="text-sm sm:text-base font-bold text-white truncate">saif-ur-rehman2004</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-500 ml-auto group-hover:text-blue-400 shrink-0" />
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/angry-bird-2004"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#111827]/60 p-4 sm:p-5 rounded-2xl flex items-center gap-3.5 sm:gap-4 border border-slate-800 hover:border-purple-500/50 transition-all group min-h-[60px]"
                >
                  <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 group-hover:scale-110 transition-transform shrink-0">
                    <Github className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[10px] sm:text-[11px] font-mono text-slate-400">GitHub Profile</p>
                    <p className="text-sm sm:text-base font-bold text-white truncate">angry-bird-2004</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-500 ml-auto group-hover:text-purple-400 shrink-0" />
                </a>

              </div>

              {/* Contact Message Form Right */}
              <div className="lg:col-span-7">
                <div className="bg-[#111827]/70 backdrop-blur-md rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-slate-800">
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-5 sm:mb-6 flex items-center gap-2">
                    <Send className="w-5 h-5 text-cyan-400" />
                    Send Quick Message
                  </h3>

                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="form-name" className="block text-xs font-mono text-slate-300 mb-1.5">Your Name *</label>
                        <input
                          type="text"
                          id="form-name"
                          required
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder="John Doe"
                          className="w-full px-4 py-3 rounded-xl bg-[#07090e] border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 text-sm min-h-[44px]"
                        />
                      </div>
                      <div>
                        <label htmlFor="form-email" className="block text-xs font-mono text-slate-300 mb-1.5">Your Email *</label>
                        <input
                          type="email"
                          id="form-email"
                          required
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          placeholder="john@example.com"
                          className="w-full px-4 py-3 rounded-xl bg-[#07090e] border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 text-sm min-h-[44px]"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="form-subject" className="block text-xs font-mono text-slate-300 mb-1.5">Subject</label>
                      <input
                        type="text"
                        id="form-subject"
                        value={formSubject}
                        onChange={(e) => setFormSubject(e.target.value)}
                        placeholder="Frontend Development / Hiring Inquiry"
                        className="w-full px-4 py-3 rounded-xl bg-[#07090e] border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 text-sm min-h-[44px]"
                      />
                    </div>

                    <div>
                      <label htmlFor="form-msg" className="block text-xs font-mono text-slate-300 mb-1.5">Message *</label>
                      <textarea
                        id="form-msg"
                        rows={4}
                        required
                        value={formMsg}
                        onChange={(e) => setFormMsg(e.target.value)}
                        placeholder="Describe your project or role details..."
                        className="w-full px-4 py-3 rounded-xl bg-[#07090e] border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 text-sm resize-none"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 min-h-[48px] rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-cyan-500/25 transition-all flex items-center justify-center gap-2 active:scale-98"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                </div>
              </div>

            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-800/80 bg-[#07090e] py-6 sm:py-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Saif Ur Rehman. Designed & Developed with React & Tailwind CSS.</p>
          <div className="flex items-center space-x-4 font-mono text-slate-400 justify-center">
            <a href="https://github.com/angry-bird-2004" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400">GitHub</a>
            <a href="https://www.linkedin.com/in/saif-ur-rehman2004" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400">LinkedIn</a>
            <a href="https://wa.me/923094840711" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400">WhatsApp</a>
            <a href="mailto:saifibr2004@gmail.com" className="hover:text-cyan-400">Gmail</a>
          </div>
        </div>
      </footer>

      {/* MODAL 1: Budget Calculator Demo */}
      {activeModal === 'budget' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
          <div className="bg-[#07090e] max-w-lg w-full max-h-[90vh] overflow-y-auto rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-cyan-500/40 space-y-4 text-slate-100 shadow-2xl relative animate-fadeIn">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 p-2.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1 pr-8">
              <span className="text-xs font-mono text-cyan-400">LIVE REACT DEMO</span>
              <h3 className="text-lg sm:text-xl font-bold">Smart Budget Tracker Simulator</h3>
            </div>

            <div className="space-y-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs font-mono">
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3 rounded-xl bg-[#07090e] border border-emerald-500/30">
                  <p className="text-slate-400">Total Budget</p>
                  <p className="text-base sm:text-lg font-bold text-emerald-400">${budgetTotal.toFixed(2)}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#07090e] border border-red-500/30">
                  <p className="text-slate-400">Spent Expenses</p>
                  <p className="text-base sm:text-lg font-bold text-red-400">${budgetExpense.toFixed(2)}</p>
                </div>
              </div>

              <form onSubmit={handleAddExpense} className="space-y-2">
                <p className="text-slate-300">Add Simulated Item:</p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={expTitle}
                    onChange={(e) => setExpTitle(e.target.value)}
                    placeholder="e.g., Domain Hosting"
                    className="w-full sm:w-2/3 px-3 py-2.5 rounded-lg bg-[#07090e] border border-slate-700 text-slate-200 text-xs min-h-[40px]"
                  />
                  <input
                    type="number"
                    value={expAmount}
                    onChange={(e) => setExpAmount(e.target.value)}
                    placeholder="$ Amount"
                    className="w-full sm:w-1/3 px-3 py-2.5 rounded-lg bg-[#07090e] border border-slate-700 text-slate-200 text-xs min-h-[40px]"
                  />
                </div>
                <button type="submit" className="w-full py-2.5 min-h-[40px] rounded-lg bg-cyan-500 text-black font-bold active:scale-98">
                  Add Expense
                </button>
              </form>
            </div>

            <p className="text-xs text-slate-400">Demonstrates dynamic state updates and UI rendering in React.</p>
          </div>
        </div>
      )}

      {/* MODAL 2: Number Arcade Game Demo */}
      {activeModal === 'game' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
          <div className="bg-[#07090e] max-w-md w-full rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-emerald-500/40 space-y-4 text-slate-100 shadow-2xl relative animate-fadeIn">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 p-2.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1 pr-8">
              <span className="text-xs font-mono text-emerald-400">MINI GAME DEMO</span>
              <h3 className="text-lg sm:text-xl font-bold">Number Guess Challenge</h3>
            </div>

            <form onSubmit={handleGuessSubmit} className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-4">
              <p className="text-xs text-slate-300">Guess secret number between 1 and 20!</p>
              <input
                type="number"
                min="1"
                max="20"
                value={guessInput}
                onChange={(e) => setGuessInput(e.target.value)}
                placeholder="Enter (1-20)"
                className="w-full px-4 py-3 rounded-xl bg-[#07090e] border border-slate-700 text-center font-mono text-lg text-emerald-400 focus:outline-none min-h-[44px]"
              />
              <button type="submit" className="w-full py-3 min-h-[44px] rounded-xl bg-emerald-500 text-black font-bold text-xs sm:text-sm active:scale-98">
                Submit Guess
              </button>
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-1">
                <span>{gameFeedback}</span>
                <button type="button" onClick={resetGame} className="text-cyan-400 underline p-1">Reset</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: Resume Summary Modal */}
      {activeModal === 'resume' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
          <div className="bg-[#07090e] max-w-lg w-full rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-700 space-y-4 text-slate-100 shadow-2xl relative max-h-[90vh] overflow-y-auto animate-fadeIn">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 p-2.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2 pr-8">
              <FileText className="w-5 h-5 text-cyan-400 shrink-0" />
              Saif Ur Rehman - Resume Summary
            </h3>

            <div className="space-y-3 sm:space-y-4 text-xs text-slate-300">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <p className="font-bold text-slate-100 text-xs sm:text-sm">Profile Summary</p>
                <p className="text-slate-400 leading-relaxed">Frontend Developer specializing in building interactive, visually polished web interfaces with advanced proficiency in JavaScript, React.js, Tailwind CSS, Bootstrap, and Django backend integration.</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <p className="font-bold text-slate-100 text-xs sm:text-sm">Education</p>
                <p><strong className="text-cyan-400">ADP CS (2023 - 2025)</strong> - Riphah International College, Lahore</p>
                <p><strong className="text-indigo-400">Intermediate (2020 - 2022)</strong> - Govt Islamia College Civil Line, Lahore</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <p className="font-bold text-slate-100 text-xs sm:text-sm">Languages & Location</p>
                <p>Urdu (Native) | English (Average/Professional)</p>
                <p>Location: Rachna Town, Shahdrah, Lahore, Pakistan</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-1">
              <button
                onClick={() => copyToClipboard('saifibr2004@gmail.com', 'Resume Contact Email')}
                className="w-full sm:w-1/2 py-3 min-h-[44px] rounded-xl bg-slate-800 text-slate-200 text-xs font-medium active:scale-98"
              >
                Copy Email
              </button>
              <a
                href="mailto:saifibr2004@gmail.com?subject=Requesting%20PDF%20Resume"
                className="w-full sm:w-1/2 py-3 min-h-[44px] rounded-xl bg-cyan-500 text-black font-bold text-xs text-center flex items-center justify-center active:scale-98"
              >
                Request PDF Resume
              </a>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}