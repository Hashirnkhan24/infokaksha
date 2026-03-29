import React from "react";
import {
	UserSearch,
	PhoneCall,
	Lightbulb,
	Rocket,
	ChevronRight,
} from "lucide-react";

const steps = [
	{
		number: "01",
		title: "Tell us about you",
		desc: "Share your year, branch, and what you're struggling with in the form above.",
		icon: UserSearch,
		color: "from-blue-500 to-cyan-400",
	},
	{
		number: "02",
		title: "Expert Matching",
		desc: "We analyze your profile. Expect a callback within 24-48 hours to finalize your slot.",
		icon: PhoneCall,
		color: "from-purple-500 to-pink-500",
		badge: "24-48h Response",
	},
	{
		number: "03",
		title: "Get Clarity",
		desc: "Talk to your mentor, identify your skill gaps, and understand your next steps.",
		icon: Lightbulb,
		color: "from-yellow-400 to-orange-500",
	},
	{
		number: "04",
		title: "Go Deeper",
		desc: "Optional 1-on-1 sessions for a complete roadmap and personalized execution plan.",
		icon: Rocket,
		color: "from-emerald-400 to-cyan-500",
	},
];

export default function HowItWorks() {
	return (
		<section className="bg-[#05040f] py-20 px-6 relative overflow-hidden">
			<div className="max-w-6xl mx-auto">
				<div className="text-center mb-16">
					<h2 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight">
						Four Steps to <span className="text-purple-400">Certainty</span>
					</h2>
					<p className="text-gray-500 text-sm md:text-base uppercase tracking-widest font-bold">
						The road from confusion to a career roadmap
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
					{steps.map((step, index) => (
						<div key={index} className="relative group">
							{/* Card Design */}
							<div className="h-full bg-white/[0.02] border border-white/10 rounded-[2rem] p-8 transition-all duration-300 hover:bg-white/[0.04] hover:border-white/20">
								{/* Header: Icon + Number */}
								<div className="flex justify-between items-start mb-6">
									<div
										className={`p-3 rounded-2xl bg-gradient-to-br ${step.color} bg-opacity-10 text-white shadow-lg`}
									>
										<step.icon size={24} />
									</div>
									<span className="text-4xl font-black text-white/5 group-hover:text-white/10 transition-colors">
										{step.number}
									</span>
								</div>

								{/* Content */}
								<h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
									{step.title}
								</h3>

								{step.badge && (
									<div className="inline-block px-2 py-1 rounded-md bg-purple-500/10 border border-purple-500/20 text-[10px] font-bold text-purple-400 mb-3 uppercase tracking-wider">
										{step.badge}
									</div>
								)}

								<p className="text-gray-400 text-sm leading-relaxed">
									{step.desc}
								</p>

								{/* Optional Footer for Step 4 */}
								{index === 3 && (
									<div className="mt-4 flex items-center text-[11px] font-bold text-cyan-400 gap-1 uppercase tracking-tighter cursor-pointer hover:underline">
										View full roadmap details <ChevronRight size={12} />
									</div>
								)}
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
