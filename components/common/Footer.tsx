"use client";
import React from "react";
import { motion } from "framer-motion";

export default function Footer() {
	return (
		<footer className="relative bg-[#05040f] border-t border-white/10 overflow-hidden">
			{/* Background glow */}
			<div className="absolute inset-0 bg-[radial-gradient(at_50%_100%,rgba(168,85,247,0.08),transparent_60%)]" />

			<div className="relative z-10 max-w-6xl mx-auto px-6 py-16">
				{/* Micro line */}
				<div className="text-center text-xs text-gray-600 mt-10">
					© {new Date().getFullYear()} Infokaksha. Built for students who want
					clarity.
				</div>
			</div>
		</footer>
	);
}
