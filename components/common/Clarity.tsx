"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Branch = "cse" | "mech" | "civil" | "chemical";

const data: Record<
	Branch,
	{
		label: string;
		chaos: string[];
		steps: { title: string; desc: string }[];
		tagline: string;
	}
> = {
	cse: {
		label: "CSE",
		tagline: "For a CSE student targeting placements",
		chaos: [
			"DSA",
			"React",
			"LeetCode",
			"System Design",
			"GitHub",
			"Internships",
		],
		steps: [
			{
				title: "Master DSA",
				desc: "Focus on patterns & problem-solving, not random questions.",
			},
			{
				title: "Build 2–3 Strong Projects",
				desc: "Showcase real-world applications (full-stack / backend).",
			},
			{
				title: "System Design Basics",
				desc: "Understand scalability for interviews.",
			},
			{
				title: "Optimize Resume & GitHub",
				desc: "Make your work visible and credible.",
			},
			{
				title: "Apply Smartly",
				desc: "Target roles aligned with your stack.",
			},
		],
	},

	mech: {
		label: "Mechanical",
		tagline: "For a Mechanical student targeting core roles",
		chaos: [
			"ANSYS",
			"SolidWorks",
			"Thermodynamics",
			"CAD",
			"Manufacturing",
			"Projects",
		],
		steps: [
			{
				title: "Strengthen Core Subjects",
				desc: "Thermo, SOM, Manufacturing are non-negotiable.",
			},
			{
				title: "Learn Industry Tools",
				desc: "ANSYS / SolidWorks with practical simulations.",
			},
			{
				title: "Build Practical Projects",
				desc: "EV, Go-kart, or simulation-based case studies.",
			},
			{
				title: "Internships in Core",
				desc: "Prioritize hands-on exposure over random roles.",
			},
			{
				title: "Target Core Companies",
				desc: "Focus on manufacturing, automotive, energy sectors.",
			},
		],
	},

	civil: {
		label: "Civil",
		tagline: "For a Civil student targeting site or design roles",
		chaos: ["STAAD", "ETABS", "Surveying", "Concrete", "AutoCAD"],
		steps: [
			{
				title: "Master Core Concepts",
				desc: "Structural, geotech & concrete fundamentals.",
			},
			{
				title: "Learn Design Tools",
				desc: "STAAD, ETABS, AutoCAD are must-haves.",
			},
			{
				title: "Work on Real Projects",
				desc: "Bridge/site/design-based case studies.",
			},
			{
				title: "Site + Office Exposure",
				desc: "Balance field work with design understanding.",
			},
			{
				title: "Apply to Relevant Firms",
				desc: "Consultancies, infra companies, contractors.",
			},
		],
	},

	chemical: {
		label: "Chemical",
		tagline: "For a Chemical student targeting process roles",
		chaos: ["Heat Transfer", "Mass Transfer", "Process Design", "Simulations"],
		steps: [
			{
				title: "Strong Fundamentals",
				desc: "Heat, mass transfer & thermodynamics are key.",
			},
			{
				title: "Process Simulation Tools",
				desc: "Aspen Plus / HYSYS exposure is valuable.",
			},
			{
				title: "Industry-Based Projects",
				desc: "Refinery / plant simulations.",
			},
			{
				title: "Internships in Plants",
				desc: "Focus on real process environments.",
			},
			{
				title: "Target Core Companies",
				desc: "Oil, gas, chemical manufacturing firms.",
			},
		],
	},
};

export default function ClarityTimelineDynamic() {
	const [branch, setBranch] = useState<Branch>("cse");

	const active = data[branch];

	return (
		<section className="relative bg-[#05040f] py-24 overflow-hidden">
			{/* Background glow */}
			<div className="absolute inset-0 bg-[radial-gradient(at_40%_20%,rgba(168,85,247,0.08),transparent_50%)]" />
			<div className="absolute inset-0 bg-[radial-gradient(at_70%_80%,rgba(34,211,238,0.06),transparent_60%)]" />

			<div className="relative z-10 max-w-6xl mx-auto px-6">
				{/* HEADER */}
				<div className="text-center mb-16">
					<h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
						From <span className="text-white/30 line-through">confusion</span>{" "}
						to{" "}
						<span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
							clear execution
						</span>
					</h2>

					<p className="text-gray-400 max-w-2xl mx-auto text-lg">
						Your path depends on your branch — not generic advice.
					</p>
				</div>

				{/* BRANCH SWITCHER */}
				<div className="flex justify-center flex-wrap gap-3 mb-16">
					{Object.keys(data).map((b) => {
						const key = b as Branch;
						const isActive = branch === key;

						return (
							<button
								key={key}
								onClick={() => setBranch(key)}
								className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all border ${
									isActive
										? "bg-white text-black border-white shadow-lg"
										: "border-white/20 text-white/60 hover:text-white hover:border-white/40"
								}`}
							>
								{data[key].label}
							</button>
						);
					})}
				</div>

				{/* CHAOS */}
				<AnimatePresence mode="wait">
					<motion.div
						key={branch + "-chaos"}
						initial={{ opacity: 0, y: -10 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -10 }}
						className="flex flex-wrap justify-center gap-3 mb-14 opacity-70"
					>
						{active.chaos.map((item, i) => (
							<div
								key={i}
								className="px-4 py-2 rounded-full border border-white/10 bg-zinc-900/70 text-sm text-white/70"
							>
								{item}
							</div>
						))}
					</motion.div>
				</AnimatePresence>

				{/* TRANSITION LINE */}
				<div className="relative flex justify-center mb-16">
					<motion.div
						key={branch + "-line"}
						initial={{ scaleX: 0 }}
						animate={{ scaleX: 1 }}
						transition={{ duration: 0.8 }}
						className="h-[2px] w-full max-w-xl bg-gradient-to-r from-purple-500 via-cyan-400 to-purple-500 origin-left"
					/>

					<div className="absolute -top-6 text-xs tracking-[3px] text-cyan-400 uppercase">
						Clarity Layer
					</div>
				</div>

				{/* TAGLINE */}
				<AnimatePresence mode="wait">
					<motion.p
						key={branch + "-tag"}
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="text-center text-cyan-400 mb-10 text-sm tracking-wide"
					>
						{active.tagline}
					</motion.p>
				</AnimatePresence>

				{/* STEPS */}
				<AnimatePresence mode="wait">
					<motion.div
						key={branch + "-steps"}
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: 30 }}
						className="max-w-3xl mx-auto space-y-5"
					>
						{active.steps.map((step, i) => (
							<motion.div
								key={i}
								initial={{ opacity: 0, x: -20 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ delay: i * 0.08 }}
								className="group flex gap-5 bg-zinc-900/80 border border-white/10 rounded-2xl p-6 hover:border-cyan-400/40 transition"
							>
								<div className="text-3xl font-black text-cyan-400/70 group-hover:text-cyan-400">
									0{i + 1}
								</div>

								<div>
									<h3 className="text-white text-lg md:text-xl font-semibold mb-1">
										{step.title}
									</h3>
									<p className="text-gray-400 text-sm md:text-base">
										{step.desc}
									</p>
								</div>
							</motion.div>
						))}
					</motion.div>
				</AnimatePresence>

				{/* FOOTER */}
				<div className="text-center mt-20">
					<p className="text-gray-400 text-lg max-w-xl mx-auto">
						Infokaksha turns scattered effort into a{" "}
						<span className="text-white font-medium">
							clear, branch-specific roadmap.
						</span>
					</p>
				</div>
			</div>
		</section>
	);
}
