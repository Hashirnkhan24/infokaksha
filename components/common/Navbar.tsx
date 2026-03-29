"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Zap, Target, BookOpen, Menu, X } from "lucide-react";
import Link from "next/link";

const branches = [
	{ name: "Computer Science/IT", code: "CSE", color: "text-blue-400" },
	{ name: "AI & Data Science", code: "AI/DS", color: "text-purple-400" },
	{ name: "Mechanical", code: "MECH", color: "text-orange-400" },
	{ name: "Electronics", code: "ECE", color: "text-yellow-400" },
	{ name: "Chemical", code: "CHEM", color: "text-green-400" },
	{ name: "Civil", code: "CIVIL", color: "text-red-500" },
];

const Navbar = () => {
	const [selectedBranch, setSelectedBranch] = useState(branches[0]);
	const [isDropdownOpen, setIsDropdownOpen] = useState(false);
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);

	// Scroll effect
	useEffect(() => {
		const handleScroll = () => setScrolled(window.scrollY > 20);
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const navLinks = [
		{ name: "Roadmaps", icon: <Target size={18} />, href: "/roadmaps" },
		{ name: "Resources", icon: <BookOpen size={18} />, href: "/resources" },
	];

	// Using dark theme by default (as per your original design)
	const isDark = true;

	return (
		<nav className="fixed top-0 left-0 right-0 z-[60] flex justify-center p-4">
			<motion.div
				initial={{ y: -100 }}
				animate={{ y: 0 }}
				className={`flex items-center justify-between w-full max-w-7xl px-4 md:px-6 py-3 transition-all duration-500 rounded-2xl border ${
					scrolled || isMobileMenuOpen
						? "bg-black/60 backdrop-blur-xl shadow-2xl"
						: "bg-transparent"
				} border-white/10`}
			>
				{/* Logo & Desktop Branch Switcher */}
				<div className="flex items-center gap-4 md:gap-6">
					<Link
						href="/"
						className="text-lg md:text-xl font-black tracking-tighter uppercase italic shrink-0 text-white"
					>
						INFO<span className={selectedBranch.color}>KAKSHA</span>
					</Link>

					{/* Desktop Branch Dropdown */}
					<div className="relative hidden md:block">
						<button
							onClick={() => setIsDropdownOpen(!isDropdownOpen)}
							className="flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all text-white"
						>
							<span
								className={`w-2 h-2 rounded-full bg-current ${selectedBranch.color} animate-pulse`}
							/>
							{selectedBranch.code}
							<ChevronDown
								size={14}
								className={`transition-transform ${
									isDropdownOpen ? "rotate-180" : ""
								}`}
							/>
						</button>

						<AnimatePresence>
							{isDropdownOpen && (
								<motion.div
									initial={{ opacity: 0, y: 10, scale: 0.95 }}
									animate={{ opacity: 1, y: 0, scale: 1 }}
									exit={{ opacity: 0, y: 10, scale: 0.95 }}
									className="absolute top-full mt-2 w-56 bg-black/90 backdrop-blur-2xl border border-white/10 rounded-xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
								>
									{branches.map((branch) => (
										<button
											key={branch.code}
											onClick={() => {
												setSelectedBranch(branch);
												setIsDropdownOpen(false);
											}}
											className="w-full px-4 py-3 text-left text-xs text-gray-400 hover:bg-white/10 hover:text-white transition-all flex items-center justify-between group"
										>
											{branch.name}
											<div
												className={`w-1 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity ${branch.color} shadow-[0_0_8px_currentcolor]`}
											/>
										</button>
									))}
								</motion.div>
							)}
						</AnimatePresence>
					</div>
				</div>

				{/* Desktop Navigation */}
				<div className="hidden lg:flex items-center gap-8">
					{navLinks.map((item) => (
						<Link
							key={item.name}
							href={item.href}
							className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
						>
							<span className="group-hover:text-blue-400 transition-colors">
								{item.icon}
							</span>
							{item.name}
						</Link>
					))}
				</div>

				{/* Actions & Mobile Toggle */}
				<div className="flex items-center gap-3">
					<Link
						href="/login"
						className="hidden sm:block text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white mr-2 transition-colors"
					>
						Sign In
					</Link>

					<motion.button
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.95 }}
						className="px-4 py-2 md:px-5 md:py-2.5 rounded-xl text-[10px] md:text-xs font-black bg-white text-black shadow-lg hover:shadow-white/20 transition-all flex items-center gap-2"
					>
						<Zap size={14} fill="black" />
						<span className="hidden xs:inline">BOOK SESSION</span>
						<span className="xs:hidden">BOOK</span>
					</motion.button>

					{/* Mobile Menu Toggle */}
					<button
						onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
						className="p-2 text-white lg:hidden hover:bg-white/5 rounded-lg transition-colors"
					>
						{isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
					</button>
				</div>
			</motion.div>

			{/* Mobile Menu Overlay */}
			<AnimatePresence>
				{isMobileMenuOpen && (
					<motion.div
						initial={{ opacity: 0, height: 0 }}
						animate={{ opacity: 1, height: "auto" }}
						exit={{ opacity: 0, height: 0 }}
						className="absolute top-20 left-4 right-4 bg-black/90 backdrop-blur-2xl rounded-3xl border border-white/10 p-6 lg:hidden overflow-hidden shadow-2xl z-[59]"
					>
						<div className="flex flex-col gap-6">
							{/* Branch Selection (Mobile) */}
							<div className="space-y-3">
								<p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-2">
									Select Branch
								</p>
								<div className="grid grid-cols-2 gap-2">
									{branches.map((branch) => (
										<button
											key={branch.code}
											onClick={() => setSelectedBranch(branch)}
											className={`px-3 py-3 rounded-xl border text-[10px] font-bold transition-all ${
												selectedBranch.code === branch.code
													? `bg-white/10 border-white/20 ${branch.color}`
													: "bg-white/5 border-transparent text-gray-500"
											}`}
										>
											{branch.code}
										</button>
									))}
								</div>
							</div>

							<hr className="border-white/5" />

							{/* Nav Links (Mobile) */}
							<div className="flex flex-col gap-4">
								{navLinks.map((item, idx) => (
									<motion.div
										initial={{ x: -20, opacity: 0 }}
										animate={{ x: 0, opacity: 1 }}
										transition={{ delay: idx * 0.1 }}
										key={item.name}
									>
										<Link
											href={item.href}
											onClick={() => setIsMobileMenuOpen(false)}
											className="flex items-center gap-4 text-lg font-bold text-white group"
										>
											<span className="p-2 bg-white/5 rounded-lg group-hover:text-blue-400 transition-colors">
												{item.icon}
											</span>
											{item.name}
										</Link>
									</motion.div>
								))}
							</div>

							<Link
								href="/login"
								onClick={() => setIsMobileMenuOpen(false)}
								className="w-full py-4 rounded-2xl bg-white/5 text-center text-sm font-bold text-white border border-white/10"
							>
								Sign In to Dashboard
							</Link>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</nav>
	);
};

export default Navbar;
