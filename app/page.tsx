import ClarityEngine from "@/components/common/Clarity";
import GuidanceValueSection from "@/components/common/Clarity";
import Footer from "@/components/common/Footer";
import HeroSection from "@/components/common/Hero";
import HowItWorks from "@/components/common/HowItWorks";
import MentorForm from "@/components/common/MentorForm";
import Navbar from "@/components/common/Navbar";
import Image from "next/image";

export default function Home() {
	return (
		<>
			<Navbar />
			<HeroSection />
			<ClarityEngine />
			<HowItWorks />
			<MentorForm />
			<Footer />
		</>
	);
}
