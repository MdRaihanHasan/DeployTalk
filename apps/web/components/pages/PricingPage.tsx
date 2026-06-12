"use client";

import { faHeart } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "framer-motion";
import { type MouseEvent, useId } from "react";
import { APP_NAME } from "@/lib/brand";
import { Testimonials } from "../ui/Testimonials";
import ComparePlans from "./_components/ComparePlans";
import Faq from "./HomePage/Faq";
import { CommercialCard } from "./HomePage/Pricing/CommercialCard";
import { EnterpriseCard } from "./HomePage/Pricing/EnterpriseCard";
import { ProCard } from "./HomePage/Pricing/ProCard";

const fadeIn = {
	hidden: { opacity: 0, y: 20 },
	visible: (custom: number = 0) => ({
		opacity: 1,
		y: 0,
		transition: {
			delay: custom * 0.1,
			duration: 0.5,
			ease: "easeOut",
		},
	}),
};

const fadeInFromBottom = {
	hidden: { opacity: 0, y: 40 },
	visible: (custom: number = 0) => ({
		opacity: 1,
		y: 0,
		transition: {
			delay: 0.3 + custom * 0.1,
			duration: 0.6,
			ease: "easeOut",
		},
	}),
};

const staggerContainer = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.1,
			delayChildren: 0.2,
		},
	},
};

export const PricingPage = () => {
	const testimonialsId = useId();

	const scrollToTestimonials = (e: MouseEvent) => {
		e.preventDefault();
		const testimonials = document.getElementById(testimonialsId);
		if (testimonials) {
			const offset = 80;
			const topPos =
				testimonials.getBoundingClientRect().top + window.pageYOffset - offset;
			window.scrollTo({
				top: topPos,
				behavior: "smooth",
			});
		}
	};

	return (
		<motion.div
			initial="hidden"
			animate="visible"
			variants={staggerContainer}
			className="bg-gray-1"
		>
			{/* Hero + plan cards */}
			<section className="pt-[140px] pb-20 md:pb-28 wrapper">
				<motion.div
					className="mx-auto mb-14 max-w-2xl text-center md:mb-16"
					variants={fadeIn}
					custom={0}
				>
					<motion.span
						className="block text-xs font-semibold tracking-[0.15em] uppercase text-gray-9"
						variants={fadeIn}
						custom={1}
					>
						Pricing
					</motion.span>
					<motion.h1
						className="mt-4 text-4xl font-semibold tracking-[-0.02em] md:text-6xl text-gray-12"
						variants={fadeIn}
						custom={2}
					>
						Simple, flexible pricing
					</motion.h1>
					<motion.p
						className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-10"
						variants={fadeIn}
						custom={3}
					>
						Start for free and upgrade as you grow. Every {APP_NAME} plan is
						built to scale with you, your team and your audience.
					</motion.p>
					<motion.button
						type="button"
						onClick={scrollToTestimonials}
						className="hidden sm:flex justify-center cursor-pointer items-center px-5 py-2.5 gap-2 mx-auto mt-8 rounded-full border bg-gray-1 border-gray-4 w-fit shadow-sm hover:bg-gray-2 transition-colors"
						variants={fadeIn}
						custom={4}
						whileHover={{ scale: 1.03 }}
						whileTap={{ scale: 0.98 }}
					>
						<FontAwesomeIcon className="text-red-500 size-3.5" icon={faHeart} />
						<span className="text-sm font-medium text-gray-12">
							Trusted by 40,000+ teams, builders and creators
						</span>
					</motion.button>
				</motion.div>

				<motion.div
					className="grid gap-6 items-stretch mx-auto w-full max-w-[1080px] lg:grid-cols-3"
					variants={fadeInFromBottom}
					custom={0}
				>
					<CommercialCard />
					<ProCard />
					<EnterpriseCard />
				</motion.div>
			</section>

			{/* Plan comparison */}
			<section className="py-20 border-t md:py-28 border-gray-4 wrapper">
				<div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
					<span className="block text-xs font-semibold tracking-[0.15em] uppercase text-gray-9">
						Compare plans
					</span>
					<h2 className="mt-4 text-3xl font-semibold tracking-[-0.02em] md:text-4xl text-gray-12">
						Everything in every {APP_NAME} plan
					</h2>
					<p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-10">
						A full breakdown of what is included so you can pick the plan that
						fits how you work.
					</p>
				</div>
				<ComparePlans />
			</section>

			{/* FAQ */}
			<section className="py-20 border-t md:py-28 border-gray-4 wrapper">
				<Faq />
			</section>

			{/* Testimonials */}
			<section
				className="py-20 border-t md:py-28 border-gray-4 wrapper"
				id={testimonialsId}
			>
				<Testimonials
					amount={24}
					title={`What our users say about ${APP_NAME} after hitting record`}
					subtitle={`Don't just take our word for it. Here's what our users are saying about their experience with ${APP_NAME}.`}
				/>
			</section>
		</motion.div>
	);
};
