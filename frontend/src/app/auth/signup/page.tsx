"use client";

import Link from "next/link";

export default function SignupPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark p-6">
            <div className="w-full max-w-[400px] space-y-8 animate-in zoom-in-95 duration-500">
                <div className="text-center space-y-2">
                    <div className="size-12 bg-primary rounded-xl flex items-center justify-center text-white mx-auto mb-4">
                        <span className="material-symbols-outlined text-[24px]">explore</span>
                    </div>
                    <h1 className="text-3xl font-black text-foreground">Join SkillBridge</h1>
                    <p className="text-muted text-sm">Start your AI-powered career journey today.</p>
                </div>

                <form className="space-y-4">
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-muted uppercase">Full Name</label>
                        <input
                            type="text"
                            placeholder="John Doe"
                            className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none text-foreground"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-muted uppercase">Email Address</label>
                        <input
                            type="email"
                            placeholder="name@example.com"
                            className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none text-foreground"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-muted uppercase">Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none text-foreground"
                        />
                    </div>
                    <button className="w-full bg-primary text-white py-3.5 rounded-lg font-bold shadow-xl shadow-primary/20 hover:bg-primary-hover transition-all">
                        Create Account
                    </button>
                </form>

                <div className="text-center">
                    <p className="text-xs text-muted">Already have an account? <Link href="/auth/login" className="text-primary font-bold hover:underline">Log In</Link></p>
                </div>
            </div>
        </div>
    );
}
