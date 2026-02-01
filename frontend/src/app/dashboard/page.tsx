"use client";

import React from "react";

const DashboardPage = () => {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Hero Section: Readiness Score */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 flex items-center justify-between shadow-sm">
                    <div className="space-y-4 max-w-md">
                        <div>
                            <h3 className="text-2xl font-black text-primary mb-1">Career Readiness Score</h3>
                            <p className="text-muted text-sm leading-relaxed">
                                Based on your target role: <span className="font-bold text-foreground">Senior Product Designer</span>. You are outperforming 82% of current applicants.
                            </p>
                        </div>
                        <div className="flex gap-3">
                            <button className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary-hover transition-all">Optimize Resume</button>
                            <button className="bg-gray-100 dark:bg-gray-800 px-5 py-2 rounded-lg text-sm font-bold hover:bg-gray-200 dark:hover:bg-gray-700 transition-all text-foreground">View Role Details</button>
                        </div>
                    </div>
                    <div className="relative flex items-center justify-center p-4">
                        {/* Circular Progress (Static SVG for now) */}
                        <svg className="size-32 -rotate-90">
                            <circle className="text-gray-100 dark:text-gray-800" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeWidth="8"></circle>
                            <circle className="text-primary" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeDasharray="364.4" strokeDashoffset="80" strokeLinecap="round" strokeWidth="10"></circle>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-black text-foreground">78%</span>
                            <span className="text-[10px] uppercase tracking-wider font-bold text-muted">Ready</span>
                        </div>
                    </div>
                </div>
                <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <h4 className="font-bold text-muted text-xs uppercase tracking-widest">Skill Trends</h4>
                        <span className="text-emerald-500 flex items-center text-sm font-bold">
                            <span className="material-symbols-outlined text-[18px]">trending_up</span> +12%
                        </span>
                    </div>
                    <div className="mt-4">
                        <p className="text-3xl font-black text-foreground">24 / 30</p>
                        <p className="text-muted text-xs">Skills meeting target requirements</p>
                    </div>
                    <div className="w-full bg-gray-100 dark:bg-gray-800 h-2 rounded-full mt-4 overflow-hidden">
                        <div className="bg-emerald-500 h-full w-[80%] rounded-full"></div>
                    </div>
                </div>
            </div>

            {/* Main Grid: Analysis and Critical Gaps */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-12 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-foreground">Skill Breakdown & Recommendations</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 dark:bg-gray-800/50">
                                <tr>
                                    <th className="px-6 py-4 text-xs font-bold text-muted uppercase tracking-wider">Skill Name</th>
                                    <th className="px-6 py-4 text-xs font-bold text-muted uppercase tracking-wider">Category</th>
                                    <th className="px-6 py-4 text-xs font-bold text-muted uppercase tracking-wider text-center">Status</th>
                                    <th className="px-6 py-4 text-xs font-bold text-muted uppercase tracking-wider">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                                {[
                                    { name: "UI Design Patterns", cat: "Design", status: "Satisfactory", color: "text-emerald-600 bg-emerald-100 dark:bg-emerald-500/10" },
                                    { name: "Advanced Prototyping", cat: "Technical", status: "High Priority", color: "text-red-600 bg-red-100 dark:bg-red-500/10" },
                                    { name: "User Research Analysis", cat: "Strategy", status: "Medium Gap", color: "text-amber-600 bg-amber-100 dark:bg-amber-500/10" },
                                ].map((skill) => (
                                    <tr key={skill.name}>
                                        <td className="px-6 py-4">
                                            <span className="text-sm font-bold text-foreground">{skill.name}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-[10px] font-bold text-muted uppercase">{skill.cat}</span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`px-2 py-1 text-[10px] font-black rounded uppercase ${skill.color}`}>
                                                {skill.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <button className="text-primary hover:underline text-sm font-bold">Details</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
