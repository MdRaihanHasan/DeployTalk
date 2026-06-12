// million-ignore
"use client";

import { Button } from "@cap/ui";
import { faPlay } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { useDetectPlatform } from "hooks/useDetectPlatform";
import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useState, useTransition } from "react";
import { sendDownloadLink } from "@/actions/send-download-link";
import { LogoMarquee } from "@/components/ui/LogoMarquee";
import {
	getDownloadButtonText,
	getDownloadUrl,
	getPlatformIcon,
	PlatformIcons,
} from "@/utils/platform";
import { homepageCopy } from "../../../data/homepage-copy";
import UpgradeToPro from "../_components/UpgradeToPro";
import { InstantIcon, ScreenshotIcon, StudioIcon } from "./modeIcons";
import VideoModal from "./VideoModal";

const HERO_MODE_ICONS = {
	instant: InstantIcon,
	studio: StudioIcon,
	screenshot: ScreenshotIcon,
} as const;

const MODE_CYCLE_INTERVAL = 3500;

const HERO_MODE_COLORS = {
	instant: "text-amber-600",
	studio: "text-blue-11",
	screenshot: "text-violet-600",
} as const;

const TITLE_LEADING = "leading-[2.5rem] md:leading-[4rem]";

const trackHomepageEvent = (
	eventName: string,
	properties?: Record<string, unknown>,
) => {
	void import("@/app/utils/analytics").then(({ trackEvent }) => {
		trackEvent(eventName, properties);
	});
};

const HeroTitle = ({ text }: { text: string }) => {
	let letterIndex = -1;
	const wordCounts: Record<string, number> = {};
	const charCounts: Record<string, number> = {};

	return (
		<>
			{text.split(" ").map((word) => {
				wordCounts[word] = (wordCounts[word] ?? 0) + 1;
				return (
					<Fragment key={`${word}:${wordCounts[word]}`}>
						{" "}
						<span
							className={clsx("inline-block whitespace-nowrap", TITLE_LEADING)}
						>
							{Array.from(word).map((char) => {
								letterIndex += 1;
								charCounts[char] = (charCounts[char] ?? 0) + 1;
								return (
									<motion.span
										key={`${char}:${charCounts[char]}`}
										className={clsx("inline-block", TITLE_LEADING)}
										initial={{ opacity: 0, y: "0.4em", filter: "blur(6px)" }}
										animate={{ opacity: 1, y: "0em", filter: "blur(0px)" }}
										transition={{
											duration: 0.34,
											delay: letterIndex * 0.028,
											ease: "easeOut",
										}}
									>
										{char}
									</motion.span>
								);
							})}
						</span>
					</Fragment>
				);
			})}
		</>
	);
};

interface HeaderProps {
	serverHomepageCopyVariant?: string;
}

// Animation variants
const fadeIn = {
	hidden: { opacity: 0, y: 20 },
	visible: (custom: number) => ({
		opacity: 1,
		y: 0,
		transition: {
			delay: custom * 0.1,
			duration: 0.5,
			ease: "easeOut",
		},
	}),
};

const Header = ({ serverHomepageCopyVariant = "" }: HeaderProps) => {
	const [videoToggled, setVideoToggled] = useState(false);
	const { platform, isIntel } = useDetectPlatform();
	const loading = platform === null;
	const [email, setEmail] = useState("");
	const [emailStatus, setEmailStatus] = useState<
		"idle" | "sending" | "sent" | "error"
	>("idle");
	const [emailError, setEmailError] = useState("");
	const [isPending, startTransition] = useTransition();
	const primaryDownloadUrl =
		platform === "windows" ? "/download" : getDownloadUrl(platform, isIntel);

	const handleEmailSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		setEmailStatus("sending");
		setEmailError("");
		trackHomepageEvent("download_cta_clicked", {
			source_page: "home_header",
			cta_location: "mobile_email_link",
			target: "email_download_link",
			target_url: "/download",
			detected_platform: platform ?? "unknown",
			is_intel: Boolean(isIntel),
		});

		startTransition(async () => {
			const result = await sendDownloadLink(email);
			if (result.success) {
				setEmailStatus("sent");
				if (typeof window !== "undefined" && window.bento) {
					window.bento.identify(email);
				}
			} else {
				setEmailStatus("error");
				setEmailError(result.error ?? "Something went wrong.");
			}
		});
	};

	const getHeaderContent = () => {
		const variant =
			serverHomepageCopyVariant as keyof typeof homepageCopy.header.variants;
		return (
			homepageCopy.header.variants[variant] ||
			homepageCopy.header.variants.default
		);
	};

	const headerContent = getHeaderContent();

	const heroModes = homepageCopy.header.modes;
	const [activeModeIndex, setActiveModeIndex] = useState(0);
	const [modePickerInteracted, setModePickerInteracted] = useState(false);
	const activeMode = heroModes[activeModeIndex];

	useEffect(() => {
		if (modePickerInteracted) return;

		const interval = setInterval(() => {
			setActiveModeIndex((prev) => (prev + 1) % heroModes.length);
		}, MODE_CYCLE_INTERVAL);

		return () => clearInterval(interval);
	}, [modePickerInteracted, heroModes.length]);

	return (
		<header className="relative mx-auto w-full max-w-[1280px] overflow-hidden px-5 pb-16 pt-[140px] text-center md:pb-24 md:pt-[180px]">
			<div className="mx-auto flex max-w-3xl flex-col items-center">
				{/* Mode picker */}
				<motion.div
					initial="hidden"
					animate="visible"
					custom={0}
					variants={fadeIn}
				>
					<div className="inline-flex gap-1 rounded-full border border-gray-4 bg-gray-2/80 p-1 backdrop-blur">
						{heroModes.map((mode, index) => {
							const isActive = index === activeModeIndex;
							const Icon = HERO_MODE_ICONS[mode.id];
							return (
								<button
									key={mode.id}
									type="button"
									onClick={() => {
										setModePickerInteracted(true);
										setActiveModeIndex(index);
									}}
									className="relative flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium"
								>
									{isActive && (
										<motion.span
											layoutId="heroModeHighlight"
											className="absolute inset-0 rounded-full border border-gray-5 bg-gray-1 shadow-sm"
											transition={{
												type: "spring",
												stiffness: 400,
												damping: 32,
											}}
										/>
									)}
									<Icon
										className={clsx(
											"relative z-[1] size-3.5 transition-colors",
											isActive ? HERO_MODE_COLORS[mode.id] : "text-gray-9",
										)}
									/>
									<span
										className={clsx(
											"relative z-[1] whitespace-nowrap transition-colors",
											isActive ? "text-gray-12" : "text-gray-10",
										)}
									>
										{mode.label}
										<span className="hidden sm:inline"> Mode</span>
									</span>
								</button>
							);
						})}
					</div>
				</motion.div>

				{/* Headline */}
				<motion.h1
					className="relative z-10 mt-8 flex min-h-[5rem] flex-col justify-center text-balance text-[2.75rem] font-semibold tracking-[-0.03em] text-gray-12 md:min-h-[8rem] md:text-[4.5rem]"
					initial="hidden"
					animate="visible"
					custom={1}
					variants={fadeIn}
				>
					<AnimatePresence mode="wait" initial={false}>
						<motion.span
							key={activeMode?.id ?? activeModeIndex}
							className={clsx("block text-balance", TITLE_LEADING)}
							exit={{
								opacity: 0,
								y: -16,
								filter: "blur(4px)",
								transition: { duration: 0.2, ease: "easeIn" },
							}}
						>
							<HeroTitle text={activeMode?.title ?? headerContent.title} />
						</motion.span>
					</AnimatePresence>
				</motion.h1>

				{/* Description */}
				<motion.p
					className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-10 md:text-xl"
					initial="hidden"
					animate="visible"
					custom={2}
					variants={fadeIn}
				>
					{headerContent.description}
				</motion.p>

				{/* Desktop CTAs */}
				<motion.div
					className="mt-9 hidden flex-wrap items-center justify-center gap-3 md:flex"
					initial="hidden"
					animate="visible"
					custom={3}
					variants={fadeIn}
				>
					<Button
						variant="dark"
						href={primaryDownloadUrl}
						onClick={() =>
							trackHomepageEvent("download_cta_clicked", {
								source_page: "home_header",
								cta_location: "primary",
								target_url: primaryDownloadUrl,
								detected_platform: platform ?? "unknown",
								is_intel: Boolean(isIntel),
							})
						}
						size="lg"
						className="flex max-w-fit items-center justify-center rounded-full font-medium"
					>
						{!loading && getPlatformIcon(platform)}
						{getDownloadButtonText(platform, loading, isIntel)}
					</Button>
					<UpgradeToPro
						text={homepageCopy.header.cta.primaryButton}
						onClick={() =>
							trackHomepageEvent("pricing_cta_clicked", {
								source_page: "home_header",
								cta_location: "secondary",
								target_url: "/pricing",
							})
						}
					/>
				</motion.div>

				{/* Mobile CTAs */}
				<motion.div
					className="mt-8 flex w-full max-w-sm flex-col gap-3 md:hidden"
					initial="hidden"
					animate="visible"
					custom={3}
					variants={fadeIn}
				>
					{emailStatus === "sent" ? (
						<div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3">
							<p className="text-sm font-medium text-green-800">
								Check your inbox! We've sent the download links to{" "}
								<strong>{email}</strong>.
							</p>
						</div>
					) : (
						<form onSubmit={handleEmailSubmit} className="flex flex-col gap-2">
							<input
								type="email"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								placeholder="you@email.com"
								required
								className="w-full rounded-full border border-gray-300 bg-white px-4 py-2.5 text-sm text-black placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
							/>
							<button
								type="submit"
								disabled={isPending}
								className="w-full rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white transition-opacity disabled:opacity-60"
							>
								{isPending ? "Sending..." : "Email me the download link"}
							</button>
							{emailStatus === "error" && (
								<p className="text-xs text-red-600">{emailError}</p>
							)}
						</form>
					)}
					<div className="my-1 flex items-center gap-3">
						<div className="h-px flex-1 bg-gray-300" />
						<span className="text-sm font-medium text-gray-500">or</span>
						<div className="h-px flex-1 bg-gray-300" />
					</div>
					<div className="flex justify-center">
						<UpgradeToPro
							text={homepageCopy.header.cta.primaryButton}
							onClick={() =>
								trackHomepageEvent("pricing_cta_clicked", {
									source_page: "home_header",
									cta_location: "mobile_secondary",
									target_url: "/pricing",
								})
							}
						/>
					</div>
				</motion.div>

				{/* Free version note */}
				<motion.p
					className="mt-5 text-sm text-gray-10"
					initial="hidden"
					animate="visible"
					custom={4}
					variants={fadeIn}
				>
					{homepageCopy.header.cta.freeVersionText}
				</motion.p>

				{/* Platform icons */}
				<motion.div
					className="mt-6 hidden flex-col items-center md:flex"
					initial="hidden"
					animate="visible"
					custom={5}
					variants={fadeIn}
				>
					<PlatformIcons source="home_header" />
					<Link
						href="/download"
						onClick={() =>
							trackHomepageEvent("download_cta_clicked", {
								source_page: "home_header",
								cta_location: "see_other_options",
								target_url: "/download",
								detected_platform: platform ?? "unknown",
								is_intel: Boolean(isIntel),
							})
						}
						className="mt-2 text-sm text-gray-10 underline hover:text-gray-12"
					>
						{homepageCopy.header.cta.seeOtherOptionsText}
					</Link>
				</motion.div>
			</div>

			{/* Product showcase */}
			<motion.div
				className="relative mx-auto mt-16 w-full max-w-[1100px] md:mt-20"
				initial={{ opacity: 0, y: 40 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.45, duration: 0.7, ease: "easeOut" }}
			>
				<div className="relative overflow-hidden rounded-2xl border border-gray-4 bg-gray-1 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] md:rounded-[28px]">
					<motion.button
						type="button"
						whileTap={{ scale: 0.95 }}
						whileHover={{ scale: 1.05 }}
						onClick={() => setVideoToggled(true)}
						aria-label="Play demo video"
						className="absolute inset-0 z-10 m-auto flex size-[80px] items-center justify-center rounded-full bg-blue-500 shadow-[0px_20px_50px_3px_rgba(0,0,0,0.35)] md:size-[110px]"
					>
						<FontAwesomeIcon
							icon={faPlay}
							className="size-7 text-white md:size-10"
						/>
					</motion.button>
					<Image
						src="/illustrations/app.webp"
						width={1100}
						height={700}
						quality={100}
						alt="App"
						className="h-auto w-full object-cover"
						priority
					/>
				</div>
			</motion.div>

			{/* Social proof */}
			<motion.div
				className="mt-16 md:mt-20"
				initial="hidden"
				animate="visible"
				custom={6}
				variants={fadeIn}
			>
				<p className="mb-5 text-sm italic text-gray-10">
					Trusted by <strong>40,000+</strong> teams, builders and creators
				</p>
				<LogoMarquee />
			</motion.div>

			<AnimatePresence>
				{videoToggled && <VideoModal setVideoToggled={setVideoToggled} />}
			</AnimatePresence>
		</header>
	);
};

export default Header;
