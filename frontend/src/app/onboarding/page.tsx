"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const OnboardingPage = () => {
    const [step, setStep] = useState(1);
    const router = useRouter();

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    return (
        <div className="flex flex-col md:flex-row h-full min-h-[500px]">
            {/* Sidebar Progress */}
            <div className="w-full md:w-64 bg-primary p-8 text-white space-y-8">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[24px]">explore</span>
                    <span className="font-black tracking-tight">SkillBridge</span>
                </div>
                <div className="space-y-6">
                    {[
                        { id: 1, name: "Profile" },
                        { id: 2, name: "Career Goal" },
                        { id: 3, name: "Resume" },
                    ].map((s) => (
                        <div key={s.id} className={`flex items-center gap-3 transition-opacity ${step === s.id ? "opacity-100" : "opacity-40"}`}>
                            <div className={`size-8 rounded-lg flex items-center justify-center font-bold text-xs border ${step === s.id ? "bg-white text-primary" : "border-white/50"}`}>
                                {s.id}
                            </div>
                            <p className="text-sm font-bold uppercase tracking-widest">{s.name}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 p-8 md:p-12 flex flex-col justify-between">
                <div className="animate-in slide-in-from-right-5 duration-500">
                    {step === 1 && (
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <h2 className="text-3xl font-black text-foreground">Let's build your profile</h2>
                                <p className="text-muted">Tell us a bit about yourself to personalize your experience.</p>
                            </div>
                            <div className="space-y-4 pt-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-muted uppercase">Primary Industry</label>
                                    <select className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-800 rounded-xl px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-primary">
                                        <option>Technology</option>
                                        <option>Finance</option>
                                        <option>Healthcare</option>
                                        <option>Marketing</option>
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-muted uppercase">Years of Experience</label>
                                    <select className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-800 rounded-xl px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-primary">
                                        <option>Entry Level (0-2 years)</option>
                                        <option>Mid Level (3-5 years)</option>
                                        <option>Senior Level (6+ years)</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <h2 className="text-3xl font-black text-foreground">What is your target role?</h2>
                                <p className="text-muted">We'll use this to build your custom Roadmap.</p>
                            </div>
                            <div className="space-y-4 pt-4">
                                <input
                                    type="text"
                                    placeholder="e.g. Senior Software Engineer"
                                    className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-800 rounded-xl px-4 py-4 text-foreground outline-none focus:ring-2 focus:ring-primary text-lg"
                                />
                                <div className="flex flex-wrap gap-2 pt-2">
                                    <p className="text-xs font-bold text-muted w-full mb-1">Popular right now:</p>
                                    {["Product Manager", "Data Scientist", "UX Designer", "Cloud Architect"].map(r => (
                                        <button key={r} className="px-4 py-2 border border-gray-100 dark:border-gray-800 rounded-lg text-xs font-medium text-muted hover:text-primary hover:border-primary transition-all">
                                            {r}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <h2 className="text-3xl font-black text-foreground">Finally, your resume</h2>
                                <p className="text-muted">Upload your current resume to identify your existing skills.</p>
                            </div>
                            <div className="border-2 border-dashed border-gray-100 dark:border-gray-800 rounded-2xl p-12 text-center space-y-4 hover:border-primary transition-colors cursor-pointer group">
                                <div className="size-16 bg-primary/5 text-primary rounded-full flex items-center justify-center mx-auto group-hover:bg-primary/10 transition-colors">
                                    <span className="material-symbols-outlined text-[32px]">upload_file</span>
                                </div>
                                <p className="text-sm font-bold text-foreground">Click to upload your resume</p>
                                <p className="text-[10px] text-muted uppercase tracking-widest">PDF or DOCX (Max 5MB)</p>
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex justify-between items-center pt-8 border-t border-gray-50 dark:border-gray-800 mt-20">
                    {step > 1 ? (
                        <button onClick={prevStep} className="text-sm font-bold text-muted hover:text-foreground">Back</button>
                    ) : <div />}

                    {step < 3 ? (
                        <button onClick={nextStep} className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-hover transition-all shadow-lg shadow-primary/20">
                            Next Step
                        </button>
                    ) : (
                        <button onClick={() => router.push("/dashboard")} className="bg-primary text-white px-10 py-3 rounded-xl font-bold hover:bg-primary-hover transition-all shadow-lg shadow-primary/20">
                            Complete Setup
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default OnboardingPage;
