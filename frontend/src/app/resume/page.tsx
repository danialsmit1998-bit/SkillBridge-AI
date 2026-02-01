"use client";

import React, { useState } from "react";

const ResumePage = () => {
    const [isUploading, setIsUploading] = useState(false);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className="text-3xl font-black text-foreground">Resume Optimizer</h1>
                <p className="text-muted mt-2">Upload your resume for deep AI analysis and ATS optimization.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white dark:bg-gray-900 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-2xl p-12 text-center space-y-6 hover:border-primary/50 transition-colors group cursor-pointer">
                        <div className="size-20 bg-primary/5 text-primary rounded-full flex items-center justify-center mx-auto group-hover:bg-primary/10 transition-colors">
                            <span className="material-symbols-outlined text-[40px]">upload_file</span>
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-xl font-bold text-foreground">Click or Drag to Upload</h3>
                            <p className="text-sm text-muted">Supports PDF, DOCX (Max 5MB)</p>
                        </div>
                        <button className="bg-primary text-white px-8 py-3 rounded-lg font-bold shadow-xl shadow-primary/20 hover:bg-primary-hover transition-all">
                            Select File
                        </button>
                    </div>

                    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-foreground">Parsed Content Analysis</h3>
                            <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">Done</span>
                        </div>
                        <div className="p-8 space-y-6">
                            <div className="grid grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <h4 className="text-xs font-black text-muted uppercase tracking-widest">Identified Skills</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {["React", "TypeScript", "Node.js", "GraphQL", "Figma", "Tailwind"].map(s => (
                                            <span key={s} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg text-xs font-medium text-foreground">{s}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <h4 className="text-xs font-black text-muted uppercase tracking-widest">Experience Match</h4>
                                    <p className="text-sm text-foreground leading-relaxed">Your experience at <span className="font-bold">TechFlow</span> as a <span className="font-bold">Lead Designer</span> matches 85% of standard Senior Designer requirements.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 space-y-6">
                        <h3 className="text-lg font-bold text-foreground">ATS Score</h3>
                        <div className="flex flex-col items-center justify-center space-y-4">
                            <div className="relative size-32">
                                <svg className="size-32 -rotate-90">
                                    <circle className="text-gray-100 dark:text-gray-800" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeWidth="8"></circle>
                                    <circle className="text-primary" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeDasharray="364.4" strokeDashoffset="120" strokeLinecap="round" strokeWidth="10"></circle>
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center text-2xl font-black text-foreground">65</div>
                            </div>
                            <p className="text-xs text-muted text-center font-medium">Needs optimization for high-tier ATS systems.</p>
                        </div>
                        <div className="space-y-3">
                            <div className="p-3 bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20 rounded-lg">
                                <p className="text-xs font-bold text-red-600">Missing Industry Keywords</p>
                                <p className="text-[10px] text-red-400 mt-1">Add: Scalability, Performance, CI/CD</p>
                            </div>
                            <div className="p-3 bg-amber-50 dark:bg-amber-500/10 border border-amber-100 dark:border-amber-500/20 rounded-lg">
                                <p className="text-xs font-bold text-amber-600">Action Verbs Usage</p>
                                <p className="text-[10px] text-amber-400 mt-1">Use more: Orchestrated, Spearheaded</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-primary p-6 rounded-2xl text-white shadow-xl shadow-primary/20">
                        <h4 className="text-xs font-bold opacity-80 uppercase tracking-widest mb-4">Pro Feature</h4>
                        <p className="text-lg font-bold mb-6 italic leading-relaxed">"Let AI rewrite your bullet points for maximum impact."</p>
                        <button className="w-full bg-white text-primary py-3 rounded-lg text-sm font-black hover:bg-gray-50 transition-all">Try AI Rewrite</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResumePage;
