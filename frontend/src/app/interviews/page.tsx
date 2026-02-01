"use client";

import React, { useState } from "react";

const InterviewPage = () => {
    const [sessionStarted, setSessionStarted] = useState(false);

    return (
        <div className="h-[calc(100vh-160px)] flex flex-col gap-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-black text-foreground">AI Mock Interview</h1>
                    <p className="text-muted mt-1">Simulate real-world hiring manager sessions for <span className="font-bold text-foreground text-sm">Senior Product Designer</span></p>
                </div>
                {!sessionStarted && (
                    <button
                        onClick={() => setSessionStarted(true)}
                        className="bg-primary text-white px-8 py-3 rounded-lg font-bold shadow-xl shadow-primary/20 hover:bg-primary-hover transition-all"
                    >
                        Start Session
                    </button>
                )}
            </div>

            <div className="flex-1 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden flex flex-col">
                {!sessionStarted ? (
                    <div className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-6">
                        <div className="size-24 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                            <span className="material-symbols-outlined text-[48px]">psychology_alt</span>
                        </div>
                        <div className="max-w-md space-y-2">
                            <h2 className="text-2xl font-bold text-foreground">Ready to practice?</h2>
                            <p className="text-muted text-sm">Our AI will ask you 3-5 specific questions about your role and provide instant feedback on your answers.</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                            <div className="p-4 border border-gray-100 dark:border-gray-800 rounded-xl text-left">
                                <span className="material-symbols-outlined text-primary mb-2">timer</span>
                                <p className="text-xs font-bold text-foreground">15 Minutes</p>
                                <p className="text-[10px] text-muted">Estimated time</p>
                            </div>
                            <div className="p-4 border border-gray-100 dark:border-gray-800 rounded-xl text-left">
                                <span className="material-symbols-outlined text-primary mb-2">star</span>
                                <p className="text-xs font-bold text-foreground">Expert Level</p>
                                <p className="text-[10px] text-muted">Difficulty</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col">
                        <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                            <div className="flex items-center gap-4">
                                <div className="size-10 bg-primary rounded-full flex items-center justify-center text-white font-black">AI</div>
                                <div>
                                    <p className="text-sm font-bold text-foreground">Interviewer Bot</p>
                                    <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest flex items-center gap-1">
                                        <span className="size-1.5 bg-emerald-500 rounded-full animate-pulse"></span> Analyzing
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setSessionStarted(false)}
                                className="text-xs font-bold text-red-500 hover:underline"
                            >
                                End Session
                            </button>
                        </div>
                        <div className="flex-1 p-8 space-y-8 overflow-y-auto">
                            <div className="flex gap-4 max-w-2xl">
                                <div className="size-8 bg-primary/10 text-primary rounded-lg flex-shrink-0 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-[20px]">chat</span>
                                </div>
                                <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-2xl rounded-tl-none">
                                    <p className="text-sm text-foreground leading-relaxed">"Great to have you here! Let's dive in. How do you approach designing for accessibility while maintaining a premium aesthetic?"</p>
                                </div>
                            </div>
                        </div>
                        <div className="p-6 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30">
                            <div className="max-w-4xl mx-auto flex gap-4">
                                <input
                                    type="text"
                                    placeholder="Type your answer here..."
                                    className="flex-1 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-6 py-4 text-sm focus:ring-2 focus:ring-primary outline-none text-foreground"
                                />
                                <button className="bg-primary text-white size-14 rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 hover:bg-primary-hover transition-all">
                                    <span className="material-symbols-outlined">send</span>
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default InterviewPage;
