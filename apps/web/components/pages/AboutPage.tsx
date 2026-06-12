"use client";

import { Button } from "@cap/ui";
import { ArrowUpRight, Github } from "lucide-react";
import { APP_NAME } from "@/lib/brand";
import { ReadyToGetStarted } from "../ReadyToGetStarted";

const focusAreas = [
	{
		title: "Speed and simplicity",
		body: "Recording and sharing should take seconds, not minutes. No bloat, no unnecessary steps.",
	},
	{
		title: "Beautiful output",
		body: "Automatic captions, smooth zoom effects, and polished sharing pages that make your recordings look professional.",
	},
	{
		title: "Full data ownership",
		body: "Self-host the platform, connect your own storage, or use our cloud. The choice is always yours.",
	},
	{
		title: "Community-driven development",
		body: "Features shaped by real users, not boardroom decisions. Open roadmap, open issues, open conversations.",
	},
];

export const AboutPage = () => {
	return (
		<div>
			{/* Hero */}
			<section className="pt-[140px] pb-20 md:pb-28">
				<div className="px-4 mx-auto max-w-3xl text-center">
					<span className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-9">
						About {APP_NAME}
					</span>
					<h1 className="mt-5 text-4xl font-semibold tracking-[-0.02em] text-gray-12 md:text-6xl">
						Why we started {APP_NAME}
					</h1>
					<p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-10">
						{APP_NAME} is a screen recording and sharing platform built on
						privacy, transparency, and community. An open source tool that gives
						you full ownership of everything you create.
					</p>
				</div>
			</section>

			{/* Narrative sections */}
			<section className="pb-20 md:pb-28">
				<div className="px-4 mx-auto max-w-3xl">
					<div className="space-y-20 md:space-y-28">
						<div className="space-y-6 text-center">
							<h2 className="text-3xl font-semibold tracking-[-0.02em] text-gray-12 md:text-4xl">
								The problem
							</h2>
							<div className="mx-auto space-y-5 max-w-2xl text-lg leading-8 text-left text-gray-10">
								<p>
									Screen recording should be one of the simplest things you do
									on a computer. Hit record, capture your screen, share it.
									That's the whole workflow.
								</p>
								<p>
									But the tools most people use are closed-source, loaded with
									tracking, and designed to lock your content into proprietary
									systems. Your recordings live on someone else's servers, under
									someone else's terms. You can't self-host, you can't inspect
									the code, and you can't export your data without jumping
									through hoops.
								</p>
								<p>
									Most recording tools are built by large companies optimizing
									for revenue, not for users. They're slow to improve, ignore
									community feedback, and add complexity where there should be
									clarity. The result is software that feels heavy, invasive,
									and out of your control.
								</p>
							</div>
						</div>

						<div className="space-y-6 text-center">
							<h2 className="text-3xl font-semibold tracking-[-0.02em] text-gray-12 md:text-4xl">
								The idea
							</h2>
							<div className="mx-auto space-y-5 max-w-2xl text-lg leading-8 text-left text-gray-10">
								<p>
									We didn't set out to build another screen recorder. We wanted
									to build the one that should have always existed. One that
									respects your privacy, works beautifully, and gives you full
									ownership of everything you create.
								</p>
								<p>
									{APP_NAME} is built around a simple principle: your recordings
									are yours. You should be able to record, edit, and share
									without sacrificing privacy or flexibility. Whether you're
									explaining a bug, walking through a design, or recording a
									demo, the tool should get out of your way.
								</p>
								<p>
									We built {APP_NAME} as a native desktop app with a powerful web
									companion. Record in Instant Mode for quick shares, or use
									Studio Mode for high-fidelity captures with separate screen and
									camera tracks. Add automatic captions, smooth zoom effects, and
									custom backgrounds, then share with a single link or export
									however you want.
								</p>
							</div>
						</div>

						<div className="space-y-6 text-center">
							<h2 className="text-3xl font-semibold tracking-[-0.02em] text-gray-12 md:text-4xl">
								Open source, by design
							</h2>
							<div className="mx-auto space-y-5 max-w-2xl text-lg leading-8 text-left text-gray-10">
								<p>
									{APP_NAME} is fully open source under the AGPL license. Every
									line of code, from the Rust-powered recording engine to the web
									sharing platform, is public and auditable. This isn't a
									marketing decision. It's a core belief about how software
									should be built.
								</p>
								<p>
									Open source means you can verify exactly what {APP_NAME} does
									with your data. The community can contribute improvements,
									report issues, and shape the product's direction. And{" "}
									{APP_NAME} will never disappear behind a paywall or pivot away
									from what makes it useful.
								</p>
								<p>
									We've seen what happens when closed-source tools change their
									pricing, shut down, or get acquired. Workflows break. Data gets
									trapped. With {APP_NAME}, that won't happen. You can self-host
									the entire platform, fork the code, or simply trust that
									thousands of developers are watching the codebase.
								</p>
							</div>
							<div className="flex justify-center">
								<a
									href="https://github.com/CapSoftware/Cap"
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex gap-2 items-center text-lg font-medium transition-colors duration-200 text-gray-12 hover:text-blue-9"
								>
									<Github className="size-5" />
									View on GitHub
									<ArrowUpRight className="size-4" />
								</a>
							</div>
						</div>

						<div className="space-y-6 text-center">
							<h2 className="text-3xl font-semibold tracking-[-0.02em] text-gray-12 md:text-4xl">
								Privacy as a feature
							</h2>
							<div className="mx-auto space-y-5 max-w-2xl text-lg leading-8 text-left text-gray-10">
								<p>
									Privacy isn't a checkbox on our features page. It's the
									foundation of everything we build. {APP_NAME} doesn't track
									you, doesn't sell your data, and doesn't require you to use our
									servers.
								</p>
								<p>
									You can connect your own S3-compatible storage and keep every
									recording on infrastructure you control. No vendor lock-in, no
									data hostage situations, no surprises. Your recordings stay
									yours, stored where you decide, accessible on your terms.
								</p>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Focus areas */}
			<section className="py-20 bg-gray-1 md:py-28">
				<div className="px-4 mx-auto max-w-5xl">
					<div className="mx-auto max-w-2xl text-center">
						<span className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-9">
							Our focus
						</span>
						<h2 className="mt-5 text-3xl font-semibold tracking-[-0.02em] text-gray-12 md:text-4xl">
							What we're focused on
						</h2>
						<p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-10">
							{APP_NAME} is built for developers, designers, product teams,
							creators, and anyone who wants a recording tool that respects them.
							Here's where we put our energy.
						</p>
					</div>
					<div className="grid grid-cols-1 gap-6 mt-12 sm:grid-cols-2">
						{focusAreas.map((area) => (
							<div
								key={area.title}
								className="p-8 rounded-2xl border shadow-sm bg-gray-1 border-gray-4"
							>
								<h3 className="text-lg font-semibold tracking-[-0.01em] text-gray-12">
									{area.title}
								</h3>
								<p className="mt-3 leading-7 text-gray-10">{area.body}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Closing */}
			<section className="py-20 md:py-28">
				<div className="px-4 mx-auto max-w-2xl text-center">
					<div className="space-y-5 text-lg leading-8 text-gray-10">
						<p>
							We're building {APP_NAME} because we think the tools people use
							every day should be open, honest, and designed to last. Not built
							to extract value, but to create it.
						</p>
						<p>
							If that resonates with you, we'd love for you to try {APP_NAME},
							contribute to the project, or follow along as we build in public.
						</p>
					</div>
					<div className="flex flex-col gap-3 justify-center mt-10 sm:flex-row">
						<Button
							href="/download"
							variant="primary"
							size="lg"
							className="font-medium rounded-full"
						>
							Download {APP_NAME}
						</Button>
						<Button
							href="https://github.com/CapSoftware/Cap"
							variant="white"
							size="lg"
							className="font-medium rounded-full"
						>
							Star on GitHub
						</Button>
					</div>
					<p className="mt-12 text-lg text-gray-10">The {APP_NAME} Team</p>
				</div>
			</section>

			<ReadyToGetStarted />
		</div>
	);
};
