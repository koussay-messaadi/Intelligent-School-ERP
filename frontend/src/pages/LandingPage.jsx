import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Users,
  Award,
  BookOpen,
  Phone,
  Mail,
  MapPin,
  Star,
  Send,
  ChevronRight,
  Monitor,
  Shield,
  Clock,
  CheckCircle2,
  Menu,
  X,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import ChatWidget from '../components/chatbot/ChatWidget';

export default function LandingPage() {
  // Mobile navigation state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Animated counters for Statistics section
  const [counts, setCounts] = useState({
    eleves: 0,
    professeurs: 0,
    reussite: 0,
    experience: 0
  });

  useEffect(() => {
    const targets = {
      eleves: 850,
      professeurs: 45,
      reussite: 98,
      experience: 15
    };

    const duration = 2000; // 2 seconds
    const steps = 50;
    const intervalTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = Math.min(step / steps, 1);
      // easeOutQuad curve
      const ease = 1 - (1 - progress) * (1 - progress);

      setCounts({
        eleves: Math.floor(targets.eleves * ease),
        professeurs: Math.floor(targets.professeurs * ease),
        reussite: Math.floor(targets.reussite * ease),
        experience: Math.floor(targets.experience * ease)
      });

      if (step >= steps) {
        clearInterval(timer);
        setCounts(targets);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  // Contact form state
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    sujet: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formData.nom || !formData.email || !formData.message) return;
    setFormSubmitted(true);
    setFormData({ nom: '', email: '', sujet: '', message: '' });
    setTimeout(() => {
      setFormSubmitted(false);
    }, 6000);
  };

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-amber-400 selection:text-blue-950">
      {/* ─────────────────────────────────────────────────────────────
          TOP NAVBAR
      ───────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 flex items-center justify-center text-amber-400 shadow-md ring-2 ring-amber-400/30">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-blue-950 block">
                  Collège Privé <span className="text-amber-500">Excellence</span>
                </span>
                <span className="text-xs font-medium text-slate-500 tracking-wider uppercase">
                  Tunis • 7ème, 8ème, 9ème
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-700">
              <a
                href="#top"
                className="hover:text-blue-700 transition-colors py-1 border-b-2 border-transparent hover:border-blue-700"
              >
                Accueil
              </a>
              <a
                href="#a-propos"
                className="hover:text-blue-700 transition-colors py-1 border-b-2 border-transparent hover:border-blue-700"
              >
                Pourquoi Nous ?
              </a>
              <a
                href="#programmes"
                className="hover:text-blue-700 transition-colors py-1 border-b-2 border-transparent hover:border-blue-700"
              >
                Programmes
              </a>
              <a
                href="#statistiques"
                className="hover:text-blue-700 transition-colors py-1 border-b-2 border-transparent hover:border-blue-700"
              >
                Chiffres Clés
              </a>
              <a
                href="#temoignages"
                className="hover:text-blue-700 transition-colors py-1 border-b-2 border-transparent hover:border-blue-700"
              >
                Témoignages
              </a>
              <a
                href="#contact"
                className="hover:text-blue-700 transition-colors py-1 border-b-2 border-transparent hover:border-blue-700"
              >
                Contact
              </a>
            </nav>

            {/* CTA Portal Button */}
            <div className="hidden sm:flex items-center gap-3">
              <Link
                to="/connexion"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-900 to-blue-700 hover:from-blue-800 hover:to-blue-600 text-white font-medium text-sm px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 border border-blue-600/30"
              >
                <Users className="w-4 h-4 text-amber-400" />
                <span>Espace Parent / Élève</span>
              </Link>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-700 hover:text-blue-800 hover:bg-slate-100 transition-colors"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 shadow-lg">
            <button
              onClick={() => scrollToSection('top')}
              className="block w-full text-left py-2 font-medium text-slate-700 hover:text-blue-700"
            >
              Accueil
            </button>
            <button
              onClick={() => scrollToSection('a-propos')}
              className="block w-full text-left py-2 font-medium text-slate-700 hover:text-blue-700"
            >
              Pourquoi Nous ?
            </button>
            <button
              onClick={() => scrollToSection('programmes')}
              className="block w-full text-left py-2 font-medium text-slate-700 hover:text-blue-700"
            >
              Programmes
            </button>
            <button
              onClick={() => scrollToSection('statistiques')}
              className="block w-full text-left py-2 font-medium text-slate-700 hover:text-blue-700"
            >
              Chiffres Clés
            </button>
            <button
              onClick={() => scrollToSection('temoignages')}
              className="block w-full text-left py-2 font-medium text-slate-700 hover:text-blue-700"
            >
              Témoignages
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left py-2 font-medium text-slate-700 hover:text-blue-700"
            >
              Contact
            </button>
            <div className="pt-2">
              <Link
                to="/connexion"
                className="w-full inline-flex items-center justify-center gap-2 bg-blue-800 text-white font-medium text-sm py-3 rounded-xl shadow-md"
              >
                <Users className="w-4 h-4 text-amber-400" />
                <span>Espace Parent / Élève</span>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* ─────────────────────────────────────────────────────────────
          1. HERO SECTION
      ───────────────────────────────────────────────────────────── */}
      <section
        id="top"
        className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 text-white py-20 lg:py-32"
      >
        {/* Floating Decorative Elements */}
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
        <div
          className="absolute -top-32 right-10 w-96 h-96 bg-amber-400/15 rounded-full blur-3xl pointer-events-none"
          style={{ animationDuration: '6s' }}
        ></div>
        <div className="absolute bottom-10 right-1/4 w-72 h-72 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none"></div>

        {/* Decorative Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Heading and CTA */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-800/80 border border-blue-700/60 text-amber-300 text-xs sm:text-sm font-medium shadow-inner">
                <Sparkles className="w-4 h-4 text-amber-400 animate-spin-slow" />
                <span>Inscriptions Ouvertes 2026-2027 • Collège Homologué</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight sm:leading-none">
                Collège Privé <span className="text-amber-400 underline decoration-amber-400/30 decoration-wavy decoration-2">Excellence</span>
              </h1>

              <p className="text-xl sm:text-2xl font-light text-blue-100 max-w-2xl">
                L'excellence au service de l'éducation de demain
              </p>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                Établissement d'enseignement fondamental privé de référence à Tunis. Nous accompagnons vos enfants de la 7ème à la 9ème année de base avec une pédagogie moderne, des effectifs réduits et une préparation intensive au Concours d'Accès aux Lycées Pilotes.
              </p>

              {/* Two CTA Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  to="/connexion"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-blue-950 font-bold px-8 py-4 rounded-xl shadow-xl hover:shadow-amber-500/25 transition-all transform hover:-translate-y-0.5 text-base"
                >
                  <Users className="w-5 h-5 text-blue-950" />
                  <span>Espace Parent/Élève</span>
                  <ChevronRight className="w-4 h-4 text-blue-950" />
                </Link>

                <a
                  href="#programmes"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-7 py-4 rounded-xl border border-white/20 backdrop-blur-xs transition-all hover:border-white/40 text-base"
                >
                  <BookOpen className="w-5 h-5 text-blue-200" />
                  <span>Découvrir nos programmes</span>
                </a>
              </div>

              {/* Trust Badges */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-blue-800/60 max-w-lg mx-auto lg:mx-0">
                <div className="text-left">
                  <div className="flex items-center gap-1.5 text-amber-400 font-semibold text-sm">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Conforme</span>
                  </div>
                  <p className="text-xs text-blue-200">Programme Officiel</p>
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1.5 text-amber-400 font-semibold text-sm">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Effectifs</span>
                  </div>
                  <p className="text-xs text-blue-200">20-22 par classe</p>
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1.5 text-amber-400 font-semibold text-sm">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Lycées Pilotes</span>
                  </div>
                  <p className="text-xs text-blue-200">Préparation Élite</p>
                </div>
              </div>
            </div>

            {/* Right Column: Visual Feature Showcase Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md bg-gradient-to-b from-white/10 to-white/5 border border-white/20 rounded-3xl p-6 sm:p-8 backdrop-blur-md shadow-2xl space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-400 flex items-center justify-center text-amber-300">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-white">Session 2026</h4>
                      <p className="text-xs text-blue-200">Taux de réussite record</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                    98% Admis
                  </span>
                </div>

                {/* Key feature pills */}
                <div className="space-y-3.5">
                  <div className="flex items-start gap-3 bg-blue-900/40 p-3.5 rounded-xl border border-blue-700/40">
                    <div className="p-2 rounded-lg bg-blue-600/30 text-blue-300 shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">Préparation Concours 9ème</p>
                      <p className="text-xs text-slate-300">Séries intensives d'examens blancs et fiches de synthèse.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-blue-900/40 p-3.5 rounded-xl border border-blue-700/40">
                    <div className="p-2 rounded-lg bg-amber-500/20 text-amber-300 shrink-0">
                      <Monitor className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">Suivi Numérique des Notes</p>
                      <p className="text-xs text-slate-300">Notes sur 20, assiduité et bulletins trimestriels en direct.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-blue-900/40 p-3.5 rounded-xl border border-blue-700/40">
                    <div className="p-2 rounded-lg bg-purple-500/20 text-purple-300 shrink-0">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">Discipline & Bienveillance</p>
                      <p className="text-xs text-slate-300">Surveillance continue et encadrement attentif de chaque élève.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-amber-500/10 to-blue-500/10 rounded-2xl p-4 border border-amber-400/20 text-center">
                  <p className="text-xs text-amber-200 font-medium">
                    "Un collège pensé pour l’épanouissement intellectuel et humain de votre enfant."
                  </p>
                  <p className="text-[11px] text-blue-200 mt-1">— La Direction Pédagogique</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. STATISTICS SECTION (Animated Counters)
      ───────────────────────────────────────────────────────────── */}
      <section
        id="statistiques"
        className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white py-14 border-y border-blue-700/60 shadow-xl"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-blue-700/60">
            {/* Stat 1 */}
            <div className="pt-4 md:pt-0 px-4 space-y-2">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/10 text-amber-400 mb-2">
                <Users className="w-6 h-6" />
              </div>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-amber-400 tracking-tight">
                {counts.eleves}+
              </div>
              <p className="text-sm sm:text-base font-semibold text-white">Élèves Inscrits</p>
              <p className="text-xs text-blue-200">De la 7ème à la 9ème année</p>
            </div>

            {/* Stat 2 */}
            <div className="pt-4 md:pt-0 px-4 space-y-2">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/10 text-amber-400 mb-2">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-amber-400 tracking-tight">
                {counts.professeurs}+
              </div>
              <p className="text-sm sm:text-base font-semibold text-white">Professeurs Certifiés</p>
              <p className="text-xs text-blue-200">Experts de la pédagogie tunisienne</p>
            </div>

            {/* Stat 3 */}
            <div className="pt-4 md:pt-0 px-4 space-y-2">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/10 text-amber-400 mb-2">
                <Award className="w-6 h-6" />
              </div>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-amber-400 tracking-tight">
                {counts.reussite}%
              </div>
              <p className="text-sm sm:text-base font-semibold text-white">Taux de Réussite</p>
              <p className="text-xs text-blue-200">Aux examens et concours de base</p>
            </div>

            {/* Stat 4 */}
            <div className="pt-4 md:pt-0 px-4 space-y-2">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/10 text-amber-400 mb-2">
                <Clock className="w-6 h-6" />
              </div>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-amber-400 tracking-tight">
                {counts.experience}
              </div>
              <p className="text-sm sm:text-base font-semibold text-white">Années d'Expérience</p>
              <p className="text-xs text-blue-200">D'excellence continue à Tunis</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. À PROPOS SECTION ("Pourquoi choisir Excellence ?")
      ───────────────────────────────────────────────────────────── */}
      <section id="a-propos" className="py-20 lg:py-28 bg-slate-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="inline-block px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-800 bg-blue-100/80 rounded-full">
              NOTRE ENGAGEMENT
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
              Pourquoi choisir <span className="text-amber-500">Excellence</span> ?
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Un cadre d'apprentissage stimulant conçu pour conjuguer rigueur académique, épanouissement personnel et réussite aux examens nationaux.
            </p>
          </div>

          {/* 4 Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200/80 group hover:-translate-y-1.5 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center mb-6 group-hover:bg-blue-700 group-hover:text-amber-300 transition-colors duration-300 shadow-xs">
                  <Award className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-blue-950 mb-3 group-hover:text-blue-700 transition-colors">
                  Excellence Académique
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Des résultats d'exception au Concours National de 9ème année avec un fort taux d'admission aux lycées pilotes. Enseignement renforcé en mathématiques, sciences et langues vivantes.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-100 mt-6">
                <span className="text-xs font-bold text-amber-600 flex items-center gap-1">
                  Moyennes élevées & mentions <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200/80 group hover:-translate-y-1.5 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-6 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300 shadow-xs">
                  <Users className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-blue-950 mb-3 group-hover:text-blue-700 transition-colors">
                  Encadrement Personnalisé
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Classes à effectif réduit (maximum 20-22 élèves), séances de consolidation sur mesure et tutorat pédagogique assurant le suivi individuel de chaque collégien.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-100 mt-6">
                <span className="text-xs font-bold text-blue-700 flex items-center gap-1">
                  Écoute active & bienveillance <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200/80 group hover:-translate-y-1.5 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300 shadow-xs">
                  <Monitor className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-blue-950 mb-3 group-hover:text-blue-700 transition-colors">
                  Infrastructure Moderne
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Laboratoires de sciences et informatique équipés, bibliothèque documentaire riche, connexion haut débit et terrain omnisports pour l’éducation physique et sportive.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-100 mt-6">
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                  Équipements scientifiques <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200/80 group hover:-translate-y-1.5 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6 group-hover:bg-indigo-700 group-hover:text-white transition-colors duration-300 shadow-xs">
                  <Shield className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-blue-950 mb-3 group-hover:text-blue-700 transition-colors">
                  Plateforme Numérique
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Portail ERP moderne donnant accès aux parents et élèves aux notes sur 20, coefficients, bulletins trimestriels, assiduité en temps réel et messagerie directe.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-100 mt-6">
                <span className="text-xs font-bold text-indigo-600 flex items-center gap-1">
                  Suivi instantané en ligne <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. PROGRAMMES SECTION
      ───────────────────────────────────────────────────────────── */}
      <section id="programmes" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="inline-block px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-100/80 rounded-full">
              CURRICULUM NATIONAL TUNISIEN
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
              Nos Programmes
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Un parcours rigoureux et progressif structuré sur 3 trimestres, préparant les collégiens aux défis du secondaire et aux concours d'excellence.
            </p>
          </div>

          {/* 3 Grade Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* 7ème année */}
            <div className="group rounded-3xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-2xl hover:border-blue-400 transition-all duration-300 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-8 -mt-8 pointer-events-none group-hover:bg-blue-100 transition-colors"></div>
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 mb-4">
                  Cycle d'Adaptation
                </div>
                <h3 className="text-2xl font-black text-blue-950 mb-2">7ème Année</h3>
                <p className="text-sm font-medium text-slate-500 mb-6">Enseignement de Base • Fondation</p>

                <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                  Consolidation des savoirs fondamentaux du primaire et transition douce vers l'autonomie collégienne.
                </p>

                <div className="space-y-3 mb-6">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Matières Clés & Cursus :
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Arabe, Français, Anglais (Langues vivantes)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Mathématiques & Sciences de la Vie et de la Terre (SVT)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Informatique fondamentale & Algorithmique</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Histoire-Géographie, Éducation Civique & Islamique</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Éducation Artistique & Physique (EPS)</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>3 Trimestres • Notes sur 20</span>
                  <span className="font-semibold text-blue-700 group-hover:translate-x-1 transition-transform inline-flex items-center">
                    Détails <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>

            {/* 8ème année */}
            <div className="group rounded-3xl bg-white border-2 border-blue-600/40 p-8 shadow-md hover:shadow-2xl hover:border-blue-600 transition-all duration-300 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-bl-full -mr-8 -mt-8 pointer-events-none group-hover:bg-amber-100 transition-colors"></div>
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 mb-4">
                  Cycle d'Approfondissement
                </div>
                <h3 className="text-2xl font-black text-blue-950 mb-2">8ème Année</h3>
                <p className="text-sm font-medium text-slate-500 mb-6">Enseignement de Base • Renforcement</p>

                <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                  Approfondissement des matières scientifiques, introduction à la physique et développement de l'esprit critique.
                </p>

                <div className="space-y-3 mb-6">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Matières Clés & Cursus :
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Introduction aux Sciences Physiques & Chimie</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Mathématiques : géométrie avancée & calcul littéral</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Pratique de laboratoire SVT & Sciences Physiques</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Langues vivantes : expression écrite et orale renforcée</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Initiation aux projets et devoirs de synthèse</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>3 Trimestres • Travaux pratiques</span>
                  <span className="font-semibold text-blue-700 group-hover:translate-x-1 transition-transform inline-flex items-center">
                    Détails <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>

            {/* 9ème année */}
            <div className="group rounded-3xl bg-gradient-to-b from-blue-950 to-blue-900 text-white p-8 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-bl-full -mr-8 -mt-8 pointer-events-none"></div>
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-400 text-blue-950 mb-4 shadow-sm">
                  ★ Concours National & Orientation
                </div>
                <h3 className="text-2xl font-black text-white mb-2">9ème Année</h3>
                <p className="text-sm font-medium text-amber-200 mb-6">Diplôme de Fin de Base • Objectif Pilote</p>

                <p className="text-sm text-blue-100 mb-6 leading-relaxed">
                  Préparation intensive au Concours d'Accès aux Lycées Pilotes de Tunisie et orientation vers le cycle secondaire.
                </p>

                <div className="space-y-3 mb-6">
                  <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                    Programme d'Élite Concours :
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-blue-50">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>Mathématiques poussées & problèmes de concours</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>Sciences Physiques & SVT (cours intensifs)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>Arabe, Français et Anglais : dissertations et analyses</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>Sessions d'examens blancs en conditions réelles</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>Coaching méthodologique et gestion du stress</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-blue-800">
                <div className="flex items-center justify-between text-xs text-blue-200">
                  <span>Concours National • Brevet</span>
                  <span className="font-semibold text-amber-400 group-hover:translate-x-1 transition-transform inline-flex items-center">
                    Objectif Pilote <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. TÉMOIGNAGES SECTION
      ───────────────────────────────────────────────────────────── */}
      <section id="temoignages" className="py-20 lg:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="inline-block px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-800 bg-blue-100 rounded-full">
              AVIS ET RETOURS D'EXPÉRIENCE
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
              Ce que disent nos parents et élèves
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              La confiance et la satisfaction de nos familles témoignent chaque jour de notre engagement envers l'excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200/80 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 italic text-sm sm:text-base leading-relaxed mb-6">
                  "Grâce à l'encadrement rigoureux et à l'écoute des professeurs d'Excellence, mon fils Youssef a retrouvé le goût d'apprendre et a progressé de manière spectaculaire en Mathématiques et en Français. La plateforme en ligne me permet de suivre ses notes au quotidien."
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className="w-11 h-11 rounded-full bg-blue-900 text-amber-300 font-bold flex items-center justify-center text-sm shadow-xs">
                  AB
                </div>
                <div>
                  <h4 className="font-bold text-sm text-blue-950">Mme Amira Ben Salem</h4>
                  <p className="text-xs text-slate-500">Parent d'élève (Youssef, 8ème année)</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white rounded-2xl p-8 border-2 border-amber-400/50 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative">
              <span className="absolute -top-3 left-8 bg-amber-400 text-blue-950 text-[10px] font-black uppercase tracking-wider px-3 py-0.5 rounded-full shadow-xs">
                Admission Pilote
              </span>
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 italic text-sm sm:text-base leading-relaxed mb-6">
                  "La préparation au concours de 9ème année a été remarquable. Les examens blancs et le dévouement des enseignants ont permis à ma fille Mariem d'intégrer le Lycée Pilote Bourguiba de Tunis avec une moyenne de 17.80. Merci à toute l'équipe d'Excellence !"
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className="w-11 h-11 rounded-full bg-amber-500 text-white font-bold flex items-center justify-center text-sm shadow-xs">
                  KM
                </div>
                <div>
                  <h4 className="font-bold text-sm text-blue-950">Dr. Karim Mansour</h4>
                  <p className="text-xs text-slate-500">Parent d'élève (Mariem, admise au Pilote)</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200/80 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 italic text-sm sm:text-base leading-relaxed mb-6">
                  "L'ambiance au collège est à la fois motivante et chaleureuse. Les profs sont toujours disponibles pour réexpliquer et les labos d'informatique et de sciences sont super modernes. Je me sens prête et confiante pour réussir le brevet de 9ème."
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className="w-11 h-11 rounded-full bg-indigo-900 text-indigo-200 font-bold flex items-center justify-center text-sm shadow-xs">
                  ST
                </div>
                <div>
                  <h4 className="font-bold text-sm text-blue-950">Sarra Trabelsi</h4>
                  <p className="text-xs text-slate-500">Élève en 9ème année</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. CONTACT SECTION
      ───────────────────────────────────────────────────────────── */}
      <section id="contact" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="inline-block px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-800 bg-blue-100 rounded-full">
              RENCONTREZ-NOUS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
              Contactez-nous
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Notre secrétariat et notre direction pédagogique sont à votre écoute pour vous renseigner et vous accompagner dans les démarches d'inscription.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Contact info & Google Maps Placeholder */}
            <div className="lg:col-span-5 space-y-6">
              {/* Info Cards */}
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-blue-950">Adresse</h4>
                    <p className="text-sm text-slate-600 mt-0.5">
                      15 Avenue Habib Bourguiba, Menzah 6, 2091 Tunis, Tunisie
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-blue-950">Téléphone</h4>
                    <p className="text-sm text-slate-600 mt-0.5">+216 71 234 567</p>
                    <p className="text-xs text-slate-500">+216 98 123 456 (Secrétariat & WhatsApp)</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-blue-950">Courriel</h4>
                    <p className="text-sm text-slate-600 mt-0.5">contact@college-excellence.tn</p>
                    <p className="text-xs text-slate-500">inscriptions@college-excellence.tn</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-blue-950">Horaires d'accueil</h4>
                    <p className="text-sm text-slate-600 mt-0.5">Lun - Ven : 08h00 - 17h00</p>
                    <p className="text-xs text-slate-500">Samedi : 08h30 - 12h30</p>
                  </div>
                </div>
              </div>

              {/* Google Maps Placeholder Div */}
              <div className="rounded-2xl border border-slate-300 overflow-hidden bg-slate-100 relative shadow-inner">
                <div className="h-64 sm:h-72 w-full bg-slate-200 relative flex items-center justify-center overflow-hidden">
                  {/* Styled Map Background Representation */}
                  <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
                  
                  {/* Mock Map streets lines */}
                  <div className="absolute inset-0">
                    <div className="absolute top-1/2 left-0 w-full h-3 bg-white/80 transform -rotate-6"></div>
                    <div className="absolute top-0 left-1/3 w-3 h-full bg-white/80 transform rotate-12"></div>
                    <div className="absolute bottom-10 left-0 w-full h-2 bg-amber-200/70"></div>
                  </div>

                  {/* Marker Pin */}
                  <div className="relative z-10 flex flex-col items-center animate-bounce">
                    <div className="px-3 py-1.5 rounded-lg bg-blue-950 text-white text-xs font-bold shadow-lg border border-amber-400 flex items-center gap-1.5">
                      <GraduationCap className="w-4 h-4 text-amber-400" />
                      <span>Collège Privé Excellence</span>
                    </div>
                    <div className="w-3 h-3 bg-blue-950 rotate-45 -mt-1.5"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400 ring-4 ring-amber-400/40 mt-1"></div>
                  </div>

                  {/* Map Controls Mock */}
                  <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-xs px-3 py-1 rounded-md text-[11px] font-semibold text-slate-700 shadow-xs border border-slate-200 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-blue-700" />
                    <span>Menzah 6, Tunis</span>
                  </div>

                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded text-[11px] text-slate-600 shadow-xs border border-slate-200">
                    Google Maps
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7 bg-slate-50/80 p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm">
              <h3 className="text-2xl font-bold text-blue-950 mb-2">Envoyez-nous un message</h3>
              <p className="text-sm text-slate-600 mb-8">
                Remplissez ce formulaire et notre administration vous répondra sous 24h ouvrées.
              </p>

              {formSubmitted && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-sm flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>
                    Merci ! Votre message a été envoyé avec succès. Notre secrétariat prendra contact avec vous très prochainement.
                  </span>
                </div>
              )}

              <form onSubmit={handleContactSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Nom & Prénom *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.nom}
                      onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                      placeholder="Ex: Mohamed Ben Ali"
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Adresse Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Ex: contact@exemple.tn"
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Sujet de votre demande
                  </label>
                  <input
                    type="text"
                    value={formData.sujet}
                    onChange={(e) => setFormData({ ...formData, sujet: e.target.value })}
                    placeholder="Ex: Demande d'inscription en 8ème année / Frais de scolarité"
                    className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Votre Message *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Précisez votre question ou les détails de votre demande..."
                    className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-800 hover:bg-blue-900 active:bg-blue-950 text-white font-bold px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
                >
                  <Send className="w-4 h-4 text-amber-400" />
                  <span>Envoyer ma demande</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          7. FOOTER
      ───────────────────────────────────────────────────────────── */}
      <footer className="bg-slate-950 text-slate-400 pt-16 pb-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
            {/* Col 1: Logo & description */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-900 flex items-center justify-center text-amber-400">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <span className="text-lg font-bold text-white tracking-tight">
                  Collège Privé <span className="text-amber-400">Excellence</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Établissement privé d'enseignement fondamental agréé par le Ministère de l'Éducation de Tunisie. Formation rigoureuse pour les classes de 7ème, 8ème et 9ème année de base.
              </p>
              <div className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold bg-blue-950 text-blue-300 border border-blue-800">
                Homologation Officielle • Tunis
              </div>
            </div>

            {/* Col 2: Liens Rapides */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Liens Rapides</h4>
              <ul className="space-y-2 text-xs sm:text-sm">
                <li>
                  <a href="#top" className="hover:text-amber-400 transition-colors">
                    Accueil
                  </a>
                </li>
                <li>
                  <a href="#a-propos" className="hover:text-amber-400 transition-colors">
                    Pourquoi choisir Excellence ?
                  </a>
                </li>
                <li>
                  <a href="#programmes" className="hover:text-amber-400 transition-colors">
                    Programmes 7e, 8e & 9e
                  </a>
                </li>
                <li>
                  <a href="#statistiques" className="hover:text-amber-400 transition-colors">
                    Statistiques & Résultats
                  </a>
                </li>
                <li>
                  <a href="#temoignages" className="hover:text-amber-400 transition-colors">
                    Témoignages des Parents
                  </a>
                </li>
                <li>
                  <Link to="/connexion" className="text-amber-400 font-semibold hover:underline">
                    Portail Espace Parent / Élève
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 3: Contact */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Contact</h4>
              <div className="space-y-2.5 text-xs sm:text-sm">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>15 Av. Habib Bourguiba, Menzah 6, Tunis</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>+216 71 234 567 / +216 98 123 456</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>contact@college-excellence.tn</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Lun - Ven : 08h00 - 17h00</span>
                </p>
              </div>
            </div>

            {/* Col 4: Réseaux Sociaux & Accès portail */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Réseaux Sociaux</h4>
              <p className="text-xs text-slate-400">
                Suivez les activités scolaires, actualités des concours et événements du collège.
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="#facebook"
                  className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:bg-blue-700 transition-colors"
                  aria-label="Facebook"
                >
                  <span className="text-xs font-bold">f</span>
                </a>
                <a
                  href="#instagram"
                  className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:bg-pink-600 transition-colors"
                  aria-label="Instagram"
                >
                  <span className="text-xs font-bold">ig</span>
                </a>
                <a
                  href="#linkedin"
                  className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:bg-blue-800 transition-colors"
                  aria-label="LinkedIn"
                >
                  <span className="text-xs font-bold">in</span>
                </a>
              </div>
              <div className="pt-2">
                <Link
                  to="/connexion"
                  className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors"
                >
                  <span>Accéder à votre espace</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Copyright Line */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
            <p>© 2026 Collège Privé Excellence. Tous droits réservés.</p>
            <p>Conforme aux normes du Ministère de l'Éducation de la République Tunisienne.</p>
          </div>
        </div>
      </footer>

      {/* Floating Chatbot Widget */}
      <ChatWidget />
    </div>
  );
}
