// million-ignore

"use client";

import { Button } from "@cap/ui";
import { CommercialGetStarted } from "@/components/CommercialGetStarted";
import { FeatureCard } from "@/components/pages/_components/FeatureCard";
import { LogoSection } from "@/components/pages/_components/LogoSection";
import { APP_NAME } from "@/lib/brand";

export const SelfHostingPage = () => {
	const handleSmoothScroll = (
		e: React.MouseEvent<HTMLButtonElement>,
		targetId: string,
	) => {
		e.preventDefault();
		const targetElement = document.getElementById(targetId);
		if (targetElement) {
			window.scrollTo({
				top: targetElement.offsetTop,
				behavior: "smooth",
			});
		}
	};

	return (
		<div className="bg-gray-1">
			{/* Hero */}
			<section className="relative px-5 pt-[140px] pb-20 md:pb-28 w-full overflow-hidden">
				<img
					src="/illustrations/mask-big-recorder.webp"
					alt="Self-hosting Background"
					className="absolute top-0 left-0 z-0 -mt-40 w-full h-auto opacity-60 pointer-events-none"
				/>
				<div className="relative z-10 mx-auto max-w-2xl text-center">
					<span className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-9">
						Self-hosting
					</span>
					<h1 className="mt-5 text-4xl md:text-6xl font-semibold tracking-[-0.02em] text-gray-12">
						Self-host {APP_NAME}
					</h1>
					<p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-10">
						Deploy {APP_NAME} on your own infrastructure with full control over
						your data. Ideal for enterprises and organizations with specific
						security requirements, or those wanting to white label the platform.
					</p>
					<div className="flex flex-col justify-center items-center mt-10 space-y-3 sm:flex-row sm:space-y-0 sm:space-x-3">
						<Button
							variant="blue"
							href="#features"
							size="lg"
							className="w-full rounded-full sm:w-auto"
							onClick={(e) => handleSmoothScroll(e, "features")}
						>
							Learn More
						</Button>
					</div>
				</div>
			</section>

			{/* Trusted by */}
			<section className="px-5 py-20 md:py-28">
				<LogoSection />
			</section>

			{/* Features */}
			<section className="px-5 py-20 md:py-28" id="features">
				<div className="mx-auto max-w-6xl">
					<div className="mx-auto mb-14 max-w-2xl text-center">
						<span className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-9">
							Why self-host
						</span>
						<h2 className="mt-5 text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-gray-12">
							Full control, on your terms
						</h2>
						<p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-10">
							Run {APP_NAME} entirely on your own infrastructure, with the
							security, flexibility, and performance your organization expects.
						</p>
					</div>

					<div className="space-y-6">
						{/* Section 1: 35% / 65% split */}
						<div className="grid grid-cols-1 gap-6 md:grid-cols-12">
							<div className="md:col-span-5">
								<FeatureCard
									title="Privacy-first"
									description={`Host ${APP_NAME} on your own servers with complete data sovereignty. Maintain full control over your sensitive information and ensure compliance with your organization's security policies and regulatory requirements.`}
									imagePath="/illustrations/privacy.webp"
									imageAlt="Complete Control"
									imageHeight="h-[280px]"
								/>
							</div>
							<div className="md:col-span-7">
								<FeatureCard
									title="Multi-Platform Support"
									description={`Self-hosted ${APP_NAME} works seamlessly across macOS and Windows, giving your team the flexibility to collaborate regardless of their device preference. Deploy once and enable your entire organization to capture, share, and collaborate from any device.`}
									imagePath="/illustrations/multiplatmain.png"
									bg="/illustrations/multiplatbg.webp"
									imageAlt="Enterprise-Ready"
									className="bg-[center_top_-90px] bg-no-repeat bg-cover lg:bg-[center_top_-60px]"
									imageHeight="h-[280px]"
								/>
							</div>
						</div>

						{/* Section 2: 65% / 35% split */}
						<div className="grid grid-cols-1 gap-6 md:grid-cols-12">
							<div className="md:col-span-8">
								<FeatureCard
									title="Unlimited Recording and Cloud Storage"
									bg="/illustrations/multiplatbg.webp"
									description="Configure storage limits based on your infrastructure capacity. Self-hosting eliminates cloud storage fees and gives you complete control over retention policies, ideal for teams with high-volume recording needs or long-term archival requirements."
									imagePath="/illustrations/cloud-feature.webp"
									imageAlt="White Labeling"
									imageHeight="h-[215px]"
									className="lg:bg-[center_top_-150px] bg-[center_top_-120px] bg-no-repeat bg-cover"
								/>
							</div>
							<div className="md:col-span-4">
								<FeatureCard
									title="High-Quality Video Capture"
									description="Deliver crystal-clear recordings to your team with self-hosted infrastructure optimized for your network. Eliminate quality degradation from third-party services and ensure consistent performance across your organization."
									imagePath="/illustrations/video-capture.webp"
									imageAlt="Data Sovereignty"
									imageHeight="h-[224px]"
								/>
							</div>
						</div>

						{/* Section 3: Full width */}
						<div className="grid grid-cols-1">
							<FeatureCard
								title="Advanced Team Collaboration"
								description={`Enable seamless knowledge sharing across departments with customizable access controls and team workspaces. Self-hosted ${APP_NAME} provides enterprise-grade collaboration features that integrate with your existing authentication systems and team structure.`}
								imagePath="/illustrations/collaboration.webp"
								imageAlt="Dedicated Support"
								imageHeight="h-[285px]"
							/>
						</div>
					</div>
				</div>
			</section>

			{/* Get started */}
			<section className="px-5 py-20 md:py-28">
				<CommercialGetStarted />
			</section>
		</div>
	);
};
