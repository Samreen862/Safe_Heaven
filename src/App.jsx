import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BellRing,
  Camera,
  CheckCircle2,
  Cloud,
  Cpu,
  Download,
  Eye,
  Lock,
  Monitor,
  Menu,
  Play,
  Shield,
  ShieldCheck,
  Smartphone,
  Server,
  Sparkles,
  Star,
  Users,
  X,
  Zap,
} from 'lucide-react';

const featureCards = [
  {
    id: '01',
    title: 'Attendance & Visitors',
    description: 'Automated facial recognition attendance with visitor logs and photo verification.',
    icon: <Users className="w-5 h-5 text-[#E01A82]" />,
  },
  {
    id: '02',
    title: 'Emotion Detection',
    description: 'Analyses expressions and body language to spot distress and enable early intervention.',
    icon: <Eye className="w-5 h-5 text-[#E01A82]" />,
  },
  {
    id: '03',
    title: 'Zone Access Control',
    description: 'Monitors access to school areas; keeps children in safe zones, blocks unauthorized ones.',
    icon: <Shield className="w-5 h-5 text-[#E01A82]" />,
  },
  {
    id: '04',
    title: 'Bully Detection',
    description: 'Identifies harassment and bullying from physical interactions—for timely intervention.',
    icon: <AlertTriangle className="w-5 h-5 text-[#E01A82]" />,
  },
  {
    id: '05',
    title: 'Unusual Activity',
    description: 'Flags movement or behavior patterns that deviate from the norm — proactive safety.',
    icon: <Zap className="w-5 h-5 text-[#E01A82]" />,
  },
  {
    id: '06',
    title: 'Emergency Response',
    description: 'Integrates with emergency services for rapid notification and precise location data.',
    icon: <BellRing className="w-5 h-5 text-[#E01A82]" />,
  },
  {
    id: '07',
    title: 'Lost Child Alert',
    description: 'Instantly detects missing or misplaced children and alerts school authorities.',
    icon: <Play className="w-5 h-5 text-[#E01A82]" />,
  },
  {
    id: '08',
    title: 'Disability-Aware',
    description: 'Tailored alerts and tracking for children with special needs—care beyond surveillance.',
    icon: <Star className="w-5 h-5 text-[#E01A82]" />,
  },
  {
    id: '09',
    title: 'Real-Time Monitoring Platform',
    description: 'Parents watch live feeds, receive alerts, and track attendance—anytime, anywhere—directly from the Safe Heaven mobile app.',
    icon: <Monitor className="w-5 h-5 text-[#E01A82]" />,
    featured: true,
  },
];

const pipelineSteps = [
  {
    title: 'AI Camera',
    label: 'Capture',
    icon: <Camera className="w-7 h-7 text-[#E01A82]" />,
  },
  {
    title: 'Local Station',
    label: 'On-Site',
    icon: <Server className="w-7 h-7 text-[#E01A82]" />,
  },
  {
    title: 'Deep Learning',
    label: 'Analyse',
    icon: <Cloud className="w-7 h-7 text-[#E01A82]" />,
  },
  {
    title: 'Cloud Server',
    label: 'Process',
    icon: <Cpu className="hidden" />,
  },
  {
    title: 'Dashboard',
    label: 'Admins',
    icon: <Monitor className="w-7 h-7 text-[#E01A82]" />,
  },
  {
    title: 'Parent App',
    label: 'Alerts',
    icon: <Smartphone className="w-7 h-7 text-white" />,
    highlight: true,
  },
];

const metrics = [
  { value: '99%+', label: 'AI Detection Accuracy' },
  { value: '24/7', label: 'Active Monitoring' },
  { value: '<1s', label: 'Real-Time Alert Speed' },
  { value: '360°', label: 'Full Campus Coverage' },
];

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.fade-in'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen font-sans text-white">
      <div className="hero-bg relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-16 left-12 w-72 h-72 bg-[#E01A82]/15 rounded-full blur-3xl" />
          <div className="absolute bottom-24 right-16 w-96 h-96 bg-[#E01A82]/10 rounded-full blur-3xl" />
        </div>

        <nav className="fixed inset-x-0 top-0 z-50 nav-blur border-b border-white/10">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <a href="#" className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#E01A82] flex items-center justify-center shadow-lg shadow-[#E01A82]/30">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Safe Heaven</p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#E01A82] font-semibold">by CISNR</p>
              </div>
            </a>

            <div className="hidden items-center gap-8 lg:flex">
              {['features', 'architecture', 'ethics', 'pricing', 'about'].map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  className="text-sm font-medium text-white/60 transition-colors duration-200 hover:text-white"
                >
                  {section === 'architecture' ? 'System Architecture' : section === 'ethics' ? 'Privacy & Ethics' : section.replace(/\b\w/g, (ch) => ch.toUpperCase())}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <a href="/Broucher.jpeg" download className="hidden rounded-2xl border border-white/25 px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:bg-white/10 hover:scale-[1.02] md:inline-flex">
                <Download className="mr-2 h-4 w-4" />
                Download Brochure
              </a>
              <a href="#pricing" className="hidden rounded-2xl bg-[#E01A82] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#E01A82]/35 transition-all duration-300 hover:scale-[1.02] md:inline-flex">
                Request Demo
              </a>
              <button
                className="lg:hidden rounded-2xl p-2 text-white/70 transition-colors duration-200 hover:text-white"
                onClick={() => setMobileOpen((value) => !value)}
                aria-label="Toggle mobile menu"
              >
                {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {mobileOpen && (
            <div className="lg:hidden border-t border-white/10 bg-[#230B1C]/95 px-4 pb-4 pt-3">
              <div className="space-y-2">
                {['features', 'architecture', 'ethics', 'pricing', 'about'].map((section) => (
                  <a
                    key={section}
                    href={`#${section}`}
                    className="block rounded-2xl px-4 py-3 text-sm font-medium text-white/80 transition-colors duration-200 hover:bg-white/5"
                    onClick={() => setMobileOpen(false)}
                  >
                    {section === 'architecture' ? 'System Architecture' : section === 'ethics' ? 'Privacy & Ethics' : section.replace(/\b\w/g, (ch) => ch.toUpperCase())}
                  </a>
                ))}
              </div>
              <div className="mt-3 flex gap-3">
                <a href="/Broucher.jpeg" download className="flex-1 rounded-2xl border border-white/25 px-4 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-white/10 text-center">
                  Download Brochure
                </a>
                <a href="#pricing" className="flex-1 rounded-2xl bg-[#E01A82] px-4 py-3 text-sm font-semibold text-white text-center transition-all duration-300 hover:scale-[1.02]">
                  Request Demo
                </a>
              </div>
            </div>
          )}
        </nav>

        <header className="relative mx-auto flex max-w-7xl items-center px-4 pt-28 pb-20 sm:px-6 lg:px-8 lg:pt-32">
          <div className="grid w-full gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E01A82]/30 bg-[#E01A82]/15 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.28em] text-[#E01A82]">
                AI CHILD SAFETY SURVEILLANCE • 2026
              </div>

              <h1 className="mt-8 text-5xl font-black leading-[1.02] text-white sm:text-6xl lg:text-[4.25rem]">
                Protecting
                <span className="block gradient-text">every child,</span>
                <span className="block">every moment.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-white/65 sm:text-lg">
                Advanced AI surveillance meets real-time parent connectivity. Safe Heaven transforms school safety with deep learning, facial recognition, and instant alert systems—giving every family peace of mind.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
                <a href="#pricing" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#E01A82] px-6 py-4 text-sm font-semibold text-white shadow-2xl shadow-[#E01A82]/35 transition-all duration-300 hover:scale-[1.02]">
                  <Play className="h-4 w-4" />
                  Request Demo
                </a>
                <a href="/Broucher.jpeg" download className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10 hover:scale-[1.02]">
                  <Download className="h-4 w-4" />
                  Download PDF Brochure
                </a>
              </div>

              <div className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start">
                {['GDPR Compliant', 'COPPA Aligned', 'End-to-End Encrypted'].map((badge) => (
                  <span key={badge} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] text-white/70">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#E01A82]" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[420px] fade-in">
              <div className="absolute -inset-5 rounded-[2.5rem] bg-[#E01A82]/18 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2.4rem] border border-[#E01A82]/20 bg-[#180A14] p-5 shadow-2xl shadow-[#E01A82]/20">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/50">
                    <span className="flex h-2 w-2 items-center justify-center rounded-full bg-[#E01A82]">&nbsp;</span>
                    Live Dashboard
                  </div>
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
                  </div>
                </div>

                <div className="relative mb-4 h-36 overflow-hidden rounded-3xl bg-[#0b0610]">
                  <div className="scanlines absolute inset-0" />
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center text-white/35">
                    <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-[#E01A82]/20 border border-[#E01A82]/30">
                      <Monitor className="h-5 w-5 text-[#E01A82]" />
                    </div>
                    <p className="text-xs">Playground Kids · Cam 04</p>
                  </div>
                  <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-red-500/90 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.3em] text-white">
                    <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                    LIVE
                  </div>
                  <div className="absolute bottom-3 right-3 text-[9px] text-white/25">14:34:17</div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3 mb-3">
                  {[
                    { value: '847', label: 'Present', note: '+12 vs yesterday' },
                    { value: '24', label: 'Active', note: 'Zones' },
                    { value: '72%', label: 'Safe', accent: true },
                  ].map((item) => (
                    <div key={item.label} className="rounded-2xl bg-[#2D1224] p-3 text-center">
                      <p className="text-2xl font-black text-white">{item.value}</p>
                      <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#E01A82]">{item.label}</p>
                      {item.note && <p className="mt-1 text-[8px] text-white/25">{item.note}</p>}
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-[#2D1224] p-3 mb-3">
                  <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/25 mb-3">Status</p>
                  {[
                    { label: 'Safe', percent: 72, color: 'bg-green-400', status: true },
                    { label: 'Monitor', percent: 16, color: 'bg-yellow-400', status: true },
                    { label: 'Alert', percent: 12, color: 'bg-red-400', status: true },
                  ].map((item) => (
                    <div key={item.label} className="mb-2 flex items-center gap-2">
                      <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                      <span className="w-14 text-[10px] text-white/50">{item.label}</span>
                      <div className="flex-1 overflow-hidden rounded-full bg-white/10">
                        <div className={`${item.color} h-1.5 rounded-full`} style={{ width: `${item.percent}%` }} />
                      </div>
                      <span className="w-6 text-right text-[9px] text-white/25">{item.percent}%</span>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-[#2D1224] p-3">
                  <div className="mb-3 flex items-center justify-between text-[9px] uppercase tracking-[0.3em] text-white/25">
                    <span>Recent Activity</span>
                    <span className="text-[#E01A82]">Last 5 min</span>
                  </div>
                  <div className="space-y-3 text-[10px] text-white/50">
                    {[
                      { label: 'Attendance check · Class A1', time: '09:41', color: 'bg-green-400' },
                      { label: 'Visitor logged · Main gate', time: '09:38', color: 'bg-sky-400' },
                      { label: 'Emotion alert · Corridor B', time: '09:32', color: 'bg-yellow-400' },
                    ].map((item) => (
                      <div key={item.time} className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                          <span>{item.label}</span>
                        </div>
                        <span className="text-[9px] text-white/25">{item.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>
      </div>

      <section className="border-b border-gray-100 bg-white py-16 text-[#2D1224]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 text-center lg:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="metric-block">
                <p className="metric-num text-5xl font-black md:text-6xl">{metric.value}</p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.32em] text-slate-500">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="bg-[#FFF0F6] py-20 text-[#2D1224]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 fade-in">
            <span className="inline-flex rounded-full bg-[#E01A82]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.3em] text-[#E01A82]">
              Key Features
            </span>
            <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">What Safe Heaven<br />can do for you.</h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-slate-500">
              Nine AI-powered features working together across every corner of your campus—from classrooms and playgrounds to buses and entry points.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {featureCards.map((feature) => (
              <div
                key={feature.id}
                className={`feature-card rounded-2xl border p-6 transition-all duration-300 ${feature.featured ? 'border-[#E01A82] bg-white shadow-lg shadow-[#E01A82]/10' : 'border-pink-100 bg-white'}`}
              >
                <div className="mb-5 flex items-start justify-between">
                  <div className="rounded-xl border border-pink-100 bg-[#FFF0F6] p-3">{feature.icon}</div>
                  <span className="text-3xl font-black text-[#E01A82]/25">{feature.id}</span>
                </div>
                <h3 className="mb-2 text-sm font-bold text-[#2D1224]">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-slate-500">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="architecture" className="bg-white py-20 text-[#2D1224]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 fade-in">
            <span className="inline-flex rounded-full bg-[#E01A82]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.3em] text-[#E01A82]">
              System Architecture
            </span>
            <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
              Built on <span className="gradient-text">AI.</span><br />Watched with <span className="gradient-text">care.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-500">
              From cameras and edge stations to cloud AI and parent apps—a complete pipeline, end-to-end, with nothing outsourced.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 text-sm font-bold uppercase tracking-[0.28em] text-[#E01A82]">
            <span className="rounded-full bg-[#FFF0F6] border border-[#E01A82]/20 px-4 py-1.5">CAPTURE</span>
            <span>→</span>
            <span className="rounded-full bg-[#FFF0F6] border border-[#E01A82]/20 px-4 py-1.5">ANALYSE</span>
            <span>→</span>
            <span className="rounded-full bg-[#FFF0F6] border border-[#E01A82]/20 px-4 py-1.5">ALERT</span>
            <span>→</span>
            <span className="rounded-full bg-[#FFF0F6] border border-[#E01A82]/20 px-4 py-1.5">PROTECT</span>
          </div>

          <div className="relative mt-10">
            <div className="pipe-connector hidden lg:block" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
              {pipelineSteps.map((step) => (
                <div key={step.title} className="pipe-card rounded-3xl bg-[#FFF0F6] p-6 text-center transition-all duration-300 hover:-translate-y-1">
                  <div className={`mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl ${step.highlight ? 'bg-[#E01A82] shadow-lg shadow-[#E01A82]/25' : 'bg-white border border-pink-100'}`}>
                    {step.highlight ? <Smartphone className="h-7 w-7 text-white" /> : step.icon}
                  </div>
                  <p className="text-sm font-bold text-[#2D1224]">{step.title}</p>
                  <p className="mt-1 text-[10px] text-slate-500">{step.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3 mt-14 fade-in">
            {[
              {
                title: 'Multi-Point Capture',
                description: 'Cameras deployed across classrooms, playgrounds, school vans, and entry points for 360° coverage.',
                icon: <Camera className="h-5 w-5 text-[#E01A82]" />,
              },
              {
                title: 'Edge AI Processing',
                description: 'Deep learning runs locally on edge stations—sub-second response with no cloud latency for critical events.',
                icon: <Cloud className="h-5 w-5 text-[#E01A82]" />,
              },
              {
                title: 'Dual Notification Layer',
                description: 'Admin dashboard and parent mobile app both receive instant alerts with live location and camera context.',
                icon: <Monitor className="h-5 w-5 text-[#E01A82]" />,
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-pink-100 bg-[#FFF0F6] p-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E01A82]/12 text-[#E01A82]">{item.icon}</div>
                <h4 className="mb-2 text-sm font-bold text-[#2D1224]">{item.title}</h4>
                <p className="text-sm leading-relaxed text-slate-500">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ethics" className="ethics-bg py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 fade-in">
            <span className="inline-flex rounded-full bg-[#E01A82]/20 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.3em] text-[#E01A82]">
              Privacy & Ethics
            </span>
            <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
              Built with integrity.<br />
              <span className="gradient-text">Trusted by schools.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/55">
              Because this system monitors children, we hold ourselves to the highest standard of data ethics, transparency, and legal compliance.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Data Minimisation',
                description: 'All video data is processed locally on edge devices. Raw footage is never transmitted to external servers—only anonymised event metadata leaves the campus.',
                badge: 'Edge-first architecture',
              },
              {
                title: 'Consent & Transparency',
                description: 'Written informed consent is obtained from parents prior to deployment. Schools retain full administrative control and can audit or revoke access at any time.',
                badge: 'Full school control',
              },
              {
                title: 'Regulatory Compliance',
                description: 'Operates in full compliance with child-data protection legislation (GDPR & COPPA principles), backed by an independent ethics advisory board.',
                badge: 'GDPR + COPPA aligned',
              },
            ].map((pillar) => (
              <div key={pillar.title} className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E01A82]/20 text-[#E01A82] border border-[#E01A82]/30">
                  <ShieldCheck className="h-7 w-7" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-white">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-white/45">{pillar.description}</p>
                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs text-green-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {pillar.badge}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {['End-to-End Encrypted', 'Ethics Advisory Board', 'Consent-First Model', 'COPPA Principles'].map((badge) => (
              <div key={badge} className="flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-4 py-2 text-xs text-white/50">
                <Lock className="h-3.5 w-3.5 text-[#E01A82]" />
                {badge}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="bg-white py-20 text-[#2D1224]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#E01A82] p-10 text-center shadow-2xl shadow-[#E01A82]/30">
            <div className="pointer-events-none absolute inset-0 dot-grid opacity-30" />
            <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-white/5" />
            <div className="pointer-events-none absolute -left-24 bottom-0 h-56 w-56 rounded-full bg-white/5" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.3em] text-white">
                <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                Get Started Today
              </div>
              <h2 className="mt-4 text-4xl font-black sm:text-5xl">Protect your school.</h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-white/75">
                Request a walk-through with our team within 24 hours. No commitment required—just a conversation about your school's safety needs.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
                <a href="#pricing" className="rounded-2xl bg-white px-8 py-4 text-base font-bold text-[#E01A82] transition-all duration-300 hover:bg-[#FFF0F6] hover:scale-[1.02] text-center">
                  Request Access →
                </a>
                <a href="/Broucher.jpeg" download className="rounded-2xl border-2 border-white/45 bg-transparent px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:border-white hover:scale-[1.02] text-center">
                  Download Brochure
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer id="about" className="bg-[#230B1C] border-t border-white/10 py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="lg:col-span-2">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E01A82] shadow-lg shadow-[#E01A82]/40">
                <ShieldCheck className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-white">Safe Heaven</p>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#E01A82]">by CISNR</p>
              </div>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-white/35">
              Safe Heaven Technologies — Keeping Every Child Safe, Every Day.
            </p>
            <p className="mt-4 text-xs text-white/25">University Town · Peshawar</p>
            <a href="https://cisnr.com" className="mt-2 inline-block text-xs text-[#E01A82]/70 transition-colors duration-200 hover:text-[#E01A82]">
              cisnr.com
            </a>
            <div className="mt-6 flex gap-2">
              {['facebook', 'twitter', 'linkedin'].map((name) => (
                <a
                  key={name}
                  href="#"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/60 transition-all duration-200 hover:bg-[#E01A82]/20 hover:border-[#E01A82]/30"
                >
                  <span className="sr-only">{name}</span>
                  <Sparkles className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-white/60">Product</h4>
            <ul className="space-y-3 text-sm text-white/40">
              {['Features', 'System Architecture', 'Pricing', 'Mobile App', 'Admin Dashboard'].map((item) => (
                <li key={item}>
                  <a href="#features" className="transition-colors duration-200 hover:text-white">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-white/60">Trust & Legal</h4>
            <ul className="space-y-3 text-sm text-white/40">
              {['Privacy & Ethics', 'GDPR Policy', 'Data Processing', 'Terms of Service', 'Contact Us'].map((item) => (
                <li key={item}>
                  <a href="#ethics" className="transition-colors duration-200 hover:text-white">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-8 text-center text-xs text-white/25 sm:text-left">
          © 2026 Safe Heaven Technologies by CISNR. All rights reserved. Keeping Every Child Safe, Every Day.
          <span className="mx-2 hidden sm:inline">·</span>
          <a href="https://cisnr.com" className="text-[#E01A82]/55 transition-colors duration-200 hover:text-[#E01A82]">
            cisnr.com
          </a>
        </div>
      </footer>
    </div>
  );
}
