"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
	Zap,
	Target,
	GraduationCap,
	Code2,
	Clock,
	ChevronRight,
	User,
	Mail,
	Phone,
} from "lucide-react";

const years = ["FE", "SE", "TE", "BE"];

const branches = [
	{ name: "Computer Science/IT", code: "CSE", color: "text-blue-400" },
	{ name: "AI & Data Science", code: "AI/DS", color: "text-purple-400" },
	{ name: "Mechanical", code: "MECH", color: "text-orange-400" },
	{ name: "Electronics", code: "ECE", color: "text-yellow-400" },
	{ name: "Chemical", code: "CHEM", color: "text-green-400" },
	{ name: "Civil", code: "CIVIL", color: "text-red-500" },
];

const goals = [
	{
		id: "placements",
		label: "Placements & Jobs",
		icon: Target,
		desc: "Internships & jobs",
	},
	{
		id: "higherstudies",
		label: "Higher Studies",
		icon: GraduationCap,
		desc: "GATE, GRE, MS, MBA",
	},
	{
		id: "skills",
		label: "Skill Gap & Projects",
		icon: Code2,
		desc: "Roadmap + projects",
	},
	{
		id: "exams",
		label: "Exams & Prep",
		icon: Clock,
		desc: "Semester / Competitive",
	},
];

interface FormData {
	name: string;
	email: string;
	phone: string;
	year: string;
	branch: string;
	goal: string;
}

export default function MentorFormSection() {
	const [step, setStep] = useState<1 | 2>(1); // Step 1: Selection, Step 2: Personal Info

	const [formData, setFormData] = useState<FormData>({
		name: "",
		email: "",
		phone: "",
		year: "",
		branch: "",
		goal: "",
	});

	const [showPreview, setShowPreview] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);

	const updateForm = (field: keyof FormData, value: string) => {
		setFormData((prev) => ({ ...prev, [field]: value }));
	};

	const isSelectionComplete = formData.year && formData.branch && formData.goal;
	const isPersonalInfoComplete =
		formData.name.trim() &&
		formData.email.trim() &&
		formData.phone.trim() &&
		/^\S+@\S+\.\S+$/.test(formData.email) &&
		formData.phone.length >= 10;

	const handleNext = () => {
		if (isSelectionComplete) {
			setStep(2);
		}
	};

	const handleBack = () => {
		setStep(1);
	};

	const handleSubmit = async () => {
		if (!isPersonalInfoComplete) return;

		setIsSubmitting(true);

		// Simulate API call (replace with your actual backend call)
		await new Promise((resolve) => setTimeout(resolve, 1500));

		setShowPreview(true);
		setIsSubmitting(false);
	};

	return (
		<section className="relative overflow-hidden bg-[#05040f] py-12 md:py-24">
			<div className="absolute inset-0 bg-[radial-gradient(at_30%_50%,rgba(168,85,247,0.07),transparent_50%)]" />
			<div className="absolute inset-0 bg-[radial-gradient(at_80%_20%,rgba(34,240,255,0.05),transparent_60%)]" />

			<div className="relative z-10 max-w-5xl mx-auto px-6">
				<div className="text-center mb-10 md:mb-16">
					<h2 className="text-4xl md:text-7xl font-black tracking-tighter text-white leading-[1.1] mb-6">
						Stop guessing.
						<br />
						Start with a{" "}
						<span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
							real mentor
						</span>
						.
					</h2>

					<p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400">
						Tell us about yourself in 30 seconds.
						<br className="hidden md:block" />
						Get matched for a{" "}
						<span className="text-white font-medium">
							free 15-minute discovery call
						</span>
						.
					</p>
				</div>

				{/* Main Form Card */}
				<div className="max-w-2xl mx-auto bg-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-6 md:p-10 shadow-2xl">
					<AnimatePresence mode="wait">
						{/* STEP 1: Academic Details */}
						{step === 1 && (
							<motion.div
								key="step1"
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -20 }}
								className="space-y-8"
							>
								{/* Year */}
								<div>
									<p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-4 font-bold">
										YOUR YEAR
									</p>
									<div className="grid grid-cols-4 gap-2 md:gap-3">
										{years.map((year) => (
											<button
												key={year}
												onClick={() => updateForm("year", year)}
												className={`py-3 md:py-4 rounded-xl font-bold text-base transition-all border ${
													formData.year === year
														? "bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.2)]"
														: "bg-white/5 border-white/5 hover:border-white/20 text-white"
												}`}
											>
												{year}
											</button>
										))}
									</div>
								</div>

								{/* Branch */}
								<div>
									<p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-4 font-bold">
										YOUR BRANCH
									</p>
									<div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
										{branches.map((branch) => (
											<button
												key={branch.code}
												onClick={() => updateForm("branch", branch.code)}
												className={`px-4 py-3 rounded-xl border text-left transition-all ${
													formData.branch === branch.code
														? `border-white/40 bg-white/10 ${branch.color}`
														: "border-white/5 hover:border-white/20 bg-white/5"
												}`}
											>
												<div className="font-bold text-sm text-white">
													{branch.code}
												</div>
												<div className="text-[10px] text-gray-500 opacity-80 truncate">
													{branch.name}
												</div>
											</button>
										))}
									</div>
								</div>

								{/* Goal */}
								<div>
									<p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-4 font-bold">
										MAIN GOAL
									</p>
									<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
										{goals.map((goal) => {
											const Icon = goal.icon;
											return (
												<button
													key={goal.id}
													onClick={() => updateForm("goal", goal.id)}
													className={`flex items-center gap-4 p-4 rounded-2xl border transition-all text-left ${
														formData.goal === goal.id
															? "border-purple-500/50 bg-purple-500/10"
															: "border-white/5 hover:border-white/10 bg-white/5"
													}`}
												>
													<div
														className={`p-2 rounded-lg ${
															formData.goal === goal.id
																? "bg-purple-500 text-white"
																: "bg-white/10 text-gray-400"
														}`}
													>
														<Icon size={20} />
													</div>
													<div>
														<div className="font-bold text-white text-sm">
															{goal.label}
														</div>
														<div className="text-[11px] text-gray-500 line-clamp-1">
															{goal.desc}
														</div>
													</div>
												</button>
											);
										})}
									</div>
								</div>

								<motion.button
									whileHover={{ scale: isSelectionComplete ? 1.02 : 1 }}
									whileTap={{ scale: 0.98 }}
									onClick={handleNext}
									disabled={!isSelectionComplete}
									className={`mt-8 w-full py-5 rounded-2xl font-bold text-base flex items-center justify-center gap-3 transition-all ${
										isSelectionComplete
											? "bg-white text-black hover:shadow-[0_0_40px_rgba(255,255,255,0.25)]"
											: "bg-white/5 text-gray-600 border border-white/5 cursor-not-allowed"
									}`}
								>
									CONTINUE
									<ChevronRight className="w-5 h-5" />
								</motion.button>
							</motion.div>
						)}

						{/* STEP 2: Personal Information */}
						{step === 2 && (
							<motion.div
								key="step2"
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -20 }}
								className="space-y-6"
							>
								<div className="flex items-center gap-3 mb-6">
									<button
										onClick={handleBack}
										className="text-gray-400 hover:text-white transition-colors"
									>
										← Back
									</button>
									<div className="h-px flex-1 bg-white/10" />
								</div>

								<h3 className="text-2xl font-bold text-white mb-8">
									Almost there! Just a few details
								</h3>

								{/* Name */}
								<div>
									<label className="text-sm text-gray-400 mb-2 block flex items-center gap-2">
										<User size={16} /> Full Name
									</label>
									<input
										type="text"
										value={formData.name}
										onChange={(e) => updateForm("name", e.target.value)}
										placeholder="Enter your full name"
										className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
									/>
								</div>

								{/* Email */}
								<div>
									<label className="text-sm text-gray-400 mb-2 block flex items-center gap-2">
										<Mail size={16} /> Email Address
									</label>
									<input
										type="email"
										value={formData.email}
										onChange={(e) => updateForm("email", e.target.value)}
										placeholder="your.email@example.com"
										className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
									/>
								</div>

								{/* Phone */}
								<div>
									<label className="text-sm text-gray-400 mb-2 block flex items-center gap-2">
										<Phone size={16} /> Contact Number
									</label>
									<input
										type="tel"
										value={formData.phone}
										onChange={(e) => updateForm("phone", e.target.value)}
										placeholder="+91 98765 43210"
										className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
									/>
								</div>

								<motion.button
									whileHover={{ scale: isPersonalInfoComplete ? 1.02 : 1 }}
									whileTap={{ scale: 0.98 }}
									onClick={handleSubmit}
									disabled={!isPersonalInfoComplete || isSubmitting}
									className={`mt-8 w-full py-5 rounded-2xl font-bold text-base flex items-center justify-center gap-3 transition-all ${
										isPersonalInfoComplete
											? "bg-white text-black shadow-[0_0_30px_rgba(255,255,255,0.15)]"
											: "bg-white/5 text-gray-600 border border-white/5 cursor-not-allowed"
									}`}
								>
									{isSubmitting
										? "PROCESSING..."
										: "REGISTER FOR FREE 15-MIN CALL"}
									{!isSubmitting && <ChevronRight className="w-5 h-5" />}
								</motion.button>

								<p className="text-center text-[10px] text-gray-600 font-medium tracking-wide">
									NO CREDIT CARD REQUIRED • YOUR DATA IS SAFE
								</p>
							</motion.div>
						)}
					</AnimatePresence>
				</div>
			</div>

			{/* Success Preview Modal */}
			<AnimatePresence>
				{showPreview && (
					<div className="fixed inset-0 bg-black/80 backdrop-blur-xl z-50 flex items-center justify-center p-6">
						<motion.div
							initial={{ opacity: 0, scale: 0.9 }}
							animate={{ opacity: 1, scale: 1 }}
							exit={{ opacity: 0, scale: 0.9 }}
							className="bg-[#0a0820] border border-white/10 rounded-3xl p-10 max-w-md w-full text-center"
						>
							<div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center">
								<Zap className="w-10 h-10 text-black" />
							</div>

							<h3 className="text-3xl font-bold text-white mb-4">
								You&apos;re all set!
							</h3>
							<p className="text-gray-400 mb-8">
								Our team will contact you shortly to schedule your{" "}
								<span className="text-white">
									free 15-minute discovery call
								</span>
								.
							</p>

							<div className="bg-white/5 rounded-2xl p-6 text-left text-sm mb-8">
								<p className="text-gray-400 mb-2">You&apos;ve selected:</p>
								<p className="font-medium text-white">
									{formData.year} • {formData.branch} •{" "}
									{goals.find((g) => g.id === formData.goal)?.label}
								</p>
							</div>

							<button
								onClick={() => {
									setShowPreview(false);
									// Reset form if needed
									// window.location.reload();
								}}
								className="w-full py-4 bg-white text-black rounded-2xl font-bold hover:bg-gray-100 transition-colors"
							>
								DONE
							</button>
						</motion.div>
					</div>
				)}
			</AnimatePresence>
		</section>
	);
}
