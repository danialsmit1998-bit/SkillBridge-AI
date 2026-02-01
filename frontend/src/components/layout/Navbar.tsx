"use client";

const Navbar = ({ title }: { title: string }) => {
    return (
        <header className="flex items-center justify-between border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-background-dark px-8 py-4 sticky top-0 z-10 w-full">
            <div className="flex items-center gap-4">
                <h2 className="text-lg font-bold tracking-tight">{title}</h2>
            </div>
            <div className="flex items-center gap-6">
                <div className="relative w-64">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">
                        search
                    </span>
                    <input
                        className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary transition-all outline-none"
                        placeholder="Search skills or roles..."
                        type="text"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <button className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-primary transition-colors relative">
                        <span className="material-symbols-outlined text-[22px]">notifications</span>
                        <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-800"></span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
