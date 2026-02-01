"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark font-inter">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-[20px]">explore</span>
            </div>
            <h2 className="text-xl font-extrabold tracking-tight">SkillBridge</h2>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link className="text-sm font-semibold hover:text-primary transition-colors text-foreground" href="#">Home</Link>
            <Link className="text-sm font-semibold hover:text-primary transition-colors text-foreground" href="#features">Features</Link>
            <Link className="text-sm font-semibold hover:text-primary transition-colors text-foreground" href="#">Pricing</Link>
            <Link className="text-sm font-semibold hover:text-primary transition-colors text-foreground" href="#">Demo</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/auth/login" className="hidden sm:block text-sm font-bold px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all text-foreground">
              Log In
            </Link>
            <Link href="/auth/signup" className="bg-primary text-white text-sm font-bold px-6 py-2.5 rounded-lg hover:bg-primary-hover transition-all shadow-lg shadow-primary/20">
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-16 pb-24">
          <div className="max-w-[1200px] mx-auto px-6 text-center lg:text-left">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1 flex flex-col gap-6 max-w-[600px]">
                <div className="inline-flex self-center lg:self-start items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  New: AI Career Simulation
                </div>
                <h1 className="text-foreground text-5xl md:text-6xl font-black leading-[1.1] tracking-tight">
                  Google Maps for <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">Your Career</span>
                </h1>
                <p className="text-lg md:text-xl text-muted font-normal leading-relaxed">
                  Bridge your skill gaps with data-driven roadmaps designed to navigate you toward your dream role. Personalized, actionable, and accelerated.
                </p>
                <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-2">
                  <Link href="/auth/signup" className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-lg h-14 px-8 bg-primary text-white text-base font-bold shadow-xl shadow-primary/30 hover:translate-y-[-2px] transition-all">
                    Get Started
                  </Link>
                  <button className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-lg h-14 px-8 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-foreground text-base font-bold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all">
                    Upload Resume
                  </button>
                </div>
              </div>
              <div className="flex-1 w-full max-w-lg lg:max-w-none">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gray-100 dark:bg-gray-800 aspect-[4/3] group border-4 border-white dark:border-gray-800">
                  {/* Placeholder for Hero Image */}
                  <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[100px] text-primary/20">auto_awesome</span>
                  </div>
                  <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur rounded-xl shadow-lg border border-white/20">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-lg">
                        <span className="material-symbols-outlined">check_circle</span>
                      </div>
                      <div className="text-left">
                        <p className="text-[10px] font-bold text-muted uppercase tracking-tighter">Current Progress</p>
                        <p className="text-sm font-bold text-foreground">Frontend Developer to Senior Lead</p>
                      </div>
                      <div className="ml-auto text-primary font-bold text-sm">85%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-white/50 dark:bg-white/5">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Resume Parsing", desc: "Instant analysis of your current professional standing.", icon: "description" },
                { title: "Skill Gap Analysis", desc: "Identify technical and soft skills required for your dream role.", icon: "analytics" },
                { title: "Personalized Roadmap", desc: "Dynamic, step-by-step navigation to reach your goals.", icon: "route" },
                { title: "AI Mock Interviews", desc: "Practice with AI that simulates real-world hiring managers.", icon: "psychology_alt" },
              ].map((feat) => (
                <div key={feat.title} className="group flex flex-col gap-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-8 hover:shadow-2xl hover:shadow-primary/5 transition-all hover:translate-y-[-4px]">
                  <div className="w-12 h-12 bg-primary/10 dark:bg-primary/20 text-primary rounded-xl flex items-center justify-center transition-colors group-hover:bg-primary group-hover:text-white">
                    <span className="material-symbols-outlined text-[28px]">{feat.icon}</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-foreground text-xl font-bold leading-tight">{feat.title}</h3>
                    <p className="text-muted text-sm leading-relaxed">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-gray-200 dark:border-gray-800 text-center text-muted text-sm">
        <p>&copy; 2024 SkillBridge AI. All rights reserved.</p>
      </footer>
    </div>
  );
}
