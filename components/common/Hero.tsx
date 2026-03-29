"use client";
import React from "react";
import { motion } from "framer-motion";
import { Zap, Users, FileText, TrendingUp } from "lucide-react";

export default function HeroSection() {
	return (
		<section className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden bg-[#05040f] pt-50 pb-24">
			{/* Background glows */}
			<div className="absolute inset-0 bg-[radial-gradient(at_50%_30%,rgba(168,85,247,0.08),transparent_50%)]" />
			<div className="absolute inset-0 bg-[radial-gradient(at_70%_70%,rgba(34,240,255,0.06),transparent_60%)]" />

			<div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6">
				<div className="text-center mb-16 md:mb-20">
					<h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter text-white leading-[1.05] mb-6">
						15 Minutes to{" "}
						<span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
							Unstuck
						</span>{" "}
						Your Engineering Degree
					</h1>

					<p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-400 px-2 leading-relaxed">
						Don&apos;t let backlogs or confusing roadmaps stop you.
						<br className="hidden sm:block" />
						Grab a free 15-minute session to audit your current path and get
						personalized guidance.
					</p>
				</div>

				{/* Bento Grid */}
				<div className="max-w-5xl mx-auto">
					<div className="grid grid-cols-1 md:grid-cols-12 gap-5">
						{/* LEFT: Pain + CTA */}
						<div className="md:col-span-5">
							<motion.div
								whileHover={{ scale: 1.01 }}
								className="bg-gradient-to-br from-zinc-900 to-black border border-white/10 rounded-3xl p-8 md:p-10 h-full flex flex-col justify-between min-h-[420px] md:min-h-[460px]"
							>
								<div>
									<div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm mb-8">
										<span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
										You Might Be Feeling This
									</div>

									<h3 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-6 text-left">
										Backlogs.
										<br />
										Confusion.
										<br />
										No clear direction.
									</h3>

									<p className="text-gray-400 text-[17px] leading-relaxed text-left">
										Most engineering students are stuck without a proper plan.
										<br className="hidden md:block" />
										You don&apos;t have to figure everything out alone.
									</p>
								</div>

								{/* Improved Mobile CTA Button */}
								<motion.button
									whileHover={{ scale: 1.04 }}
									whileTap={{ scale: 0.96 }}
									onClick={() =>
										document
											.getElementById("mentor-form")
											?.scrollIntoView({ behavior: "smooth" })
									}
									className="group mt-10 w-full flex items-center justify-between px-5 py-4 rounded-2xl bg-white text-black font-semibold text-sm sm:text-base shadow-lg transition-all"
								>
									{/* Left Content */}
									<div className="flex items-center gap-3">
										<div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center">
											<Zap className="w-4 h-4 text-white" />
										</div>

										<div className="flex flex-col text-left leading-tight">
											<span className="font-semibold">Free 15-min Call</span>
											<span className="text-[11px] text-black/60">
												Get clarity instantly
											</span>
										</div>
									</div>

									{/* Right Arrow */}
									<div className="text-black/60 group-hover:translate-x-1 transition-transform">
										→
									</div>
								</motion.button>
							</motion.div>
						</div>

						{/* RIGHT: Bento Benefits - Consistent Left Alignment */}
						<div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
							{/* Card 1: 1-on-1 Call */}
							<motion.div
								whileHover={{ scale: 1.02 }}
								className="bg-zinc-900/80 border border-white/10 rounded-3xl p-8 flex flex-col text-left"
							>
								<div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6 flex-shrink-0">
									<Users className="w-8 h-8 text-purple-400" />
								</div>
								<h4 className="text-2xl font-semibold text-white mb-3 text-left">
									1-on-1 Discovery Call
								</h4>
								<p className="text-gray-400 flex-1 text-left leading-relaxed">
									Speak directly with a senior mentor who understands your
									branch and challenges.
								</p>
								<div className="mt-6 text-purple-400 text-sm font-medium text-left">
									15 Minutes • Free
								</div>
							</motion.div>

							{/* Card 2: Personalized Roadmap */}
							<motion.div
								whileHover={{ scale: 1.02 }}
								className="bg-zinc-900/80 border border-white/10 rounded-3xl p-8 flex flex-col text-left"
							>
								<div className="w-14 h-14 bg-cyan-500/10 rounded-2xl flex items-center justify-center mb-6 flex-shrink-0">
									<FileText className="w-8 h-8 text-cyan-400" />
								</div>
								<h4 className="text-2xl font-semibold text-white mb-3 text-left">
									Personalized Roadmap
								</h4>
								<p className="text-gray-400 flex-1 text-left leading-relaxed">
									Receive a clear 30/60/90-day action plan tailored to your
									year, branch & goal.
								</p>
							</motion.div>

							{/* Success Rate Card */}
							<motion.div
								whileHover={{ scale: 1.02 }}
								className="sm:col-span-2 bg-gradient-to-br from-zinc-900 to-black border border-white/10 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 text-left"
							>
								<div className="flex-1">
									<div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 md:mb-0">
										<TrendingUp className="w-8 h-8 text-emerald-400" />
									</div>
									<h4 className="text-2xl font-semibold text-white mb-3 text-left">
										Real Student Results
									</h4>
									<p className="text-gray-400 text-[17px] leading-relaxed text-left">
										Students who take this call gain much better clarity and
										faster progress in their career.
									</p>
								</div>

								<div className="text-center md:text-right flex-shrink-0 pt-4 md:pt-0">
									<div className="text-6xl md:text-7xl font-black text-emerald-400 tracking-tighter">
										87%
									</div>
									<div className="text-emerald-400/80 mt-1 text-sm">
										Reported better clarity
									</div>
									<div className="text-xs text-gray-500 mt-1">
										After one session
									</div>
								</div>
							</motion.div>
						</div>
					</div>
				</div>
			</div>

			{/* Subtle scroll indicator for desktop */}
			<motion.div
				animate={{ y: [0, 10, 0] }}
				transition={{ repeat: Infinity, duration: 2 }}
				className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center text-gray-500 text-xs"
			>
				Scroll to explore
			</motion.div>
		</section>
	);
}
