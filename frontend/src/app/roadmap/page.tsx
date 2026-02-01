"use client";

import React from "react";

const RoadmapPage = () => {
    const steps = [
        { id: 1, title: "Master UI Design Patterns", duration: "2 weeks", status: "Completed" },
        { id: 2, title: "Advanced Prototyping with Framer", duration: "3 weeks", status: "In Progress" },
        { id: 3, title: "User Research Analysis", duration: "2 weeks", status: "To Do" },
        { id: 4, title: "System Architecture Basics", duration: "4 weeks", status: "To Do" },
    ];

    return (
        <div className="space-y-8 animate-in slide-in-from-bottom-5 duration-500">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-black text-foreground">Your Learning Roadmap</h1>
                    <p className="text-muted mt-2">Personalized path to becoming a <span className="font-bold text-foreground">Senior Product Designer</span></p>
                </div>
                <div className="bg-white dark:bg-gray-800 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
                    <p className="text-xs font-bold text-muted uppercase">Global Progress</p>
                    <p className="text-xl font-black text-primary">35%</p>
                </div>
            </div>

            <div className="relative">
                <div className="absolute left-8 top-0 bottom-0 w-1 bg-gray-100 dark:bg-gray-800 -z-10" />
                <div className="space-y-12">
                    {steps.map((step) => (
                        <div key={step.id} className="flex gap-8 items-start">
                            <div className={`size-16 rounded-full flex items-center justify-center border-4 border-white dark:border-gray-900 shadow-md ${step.status === "Completed" ? "bg-emerald-500 text-white" :
                                    step.status === "In Progress" ? "bg-primary text-white" :
                                        "bg-gray-100 dark:bg-gray-800 text-gray-400"
                                }`}>
                                {step.status === "Completed" ? (
                                    <span className="material-symbols-outlined">check</span>
                                ) : (
                                    <span className="text-xl font-black">{step.id}</span>
                                )}
                            </div>
                            <div className="flex-1 bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm hover:border-primary/50 transition-colors">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
                                        <p className="text-sm text-muted">{step.duration}</p>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${step.status === "Completed" ? "bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600" :
                                            step.status === "In Progress" ? "bg-primary/10 text-primary" :
                                                "bg-gray-100 dark:bg-gray-800 text-muted"
                                        }`}>
                                        {step.status}
                                    </span>
                                </div>
                                <div className="space-y-4">
                                    <p className="text-sm text-foreground/80">Focused learning on {step.title.toLowerCase()} to bridge your identified skill gaps.</p>
                                    <div className="flex gap-4">
                                        <button className="text-xs font-bold text-primary hover:underline">View Resources</button>
                                        <button className="text-xs font-bold text-muted hover:text-foreground">Mark as Complete</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RoadmapPage;
