import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { APP_NAME } from "@/lib/brand";

type FooterLink = {
	label: string;
	href: string;
	isExternal?: boolean;
};

const footerLinks = {
	product: [
		{ label: "Blog", href: "/blog" },
		{ label: "Docs", href: "/docs" },
		{ label: "Pricing", href: "/pricing" },
		{ label: "Download", href: "/download" },
		{
			label: "Open Source",
			href: "https://github.com/CapSoftware/Cap",
			isExternal: true,
		},
		{
			label: "Join the community",
			href: "https://discord.gg/y8gdQ3WRN3",
			isExternal: true,
		},
		{
			label: "OSS Friends",
			href: "/oss-friends",
		},
	] as FooterLink[],
	help: [
		{ label: "About", href: "/about" },
		{ label: "Testimonials", href: "/testimonials" },
		{ label: "FAQs", href: "/faq" },
		{ label: "Self-hosting", href: "/self-hosting" },
		{ label: "Email Support", href: "mailto:hello@cap.so" },
		{ label: "Trust Portal", href: "https://trust.cap.so" },
		{
			label: "Chat Support",
			href: "https://discord.gg/y8gdQ3WRN3",
			isExternal: true,
		},
		{
			label: "System Status",
			href: "https://cap.openstatus.dev/",
			isExternal: true,
		},
	] as FooterLink[],
	socials: [
		{ label: "X (Twitter)", href: "https://x.com/cap", isExternal: true },
		{
			label: "Discord",
			href: "https://discord.gg/y8gdQ3WRN3",
			isExternal: true,
		},
		{
			label: "LinkedIn",
			href: "https://www.linkedin.com/company/caprecorder/",
			isExternal: true,
		},
	] as FooterLink[],
	tools: [
		{ label: "WebM to MP4", href: "/tools/convert/webm-to-mp4" },
		{ label: "MOV to MP4", href: "/tools/convert/mov-to-mp4" },
		{ label: "AVI to MP4", href: "/tools/convert/avi-to-mp4" },
		{ label: "MP4 to GIF", href: "/tools/convert/mp4-to-gif" },
		{ label: "MP4 to MP3", href: "/tools/convert/mp4-to-mp3" },
		{ label: "MP4 to WebM", href: "/tools/convert/mp4-to-webm" },
		{ label: "Video Speed Controller", href: "/tools/video-speed-controller" },
		{ label: "Trim Video", href: "/tools/trim" },
	] as FooterLink[],
	useCases: [
		{
			label: "Remote Team Collaboration",
			href: "/solutions/remote-team-collaboration",
		},
		{
			label: "Employee Onboarding Platform",
			href: "/solutions/employee-onboarding-platform",
		},
		{
			label: "Daily Standup Software",
			href: "/solutions/daily-standup-software",
		},
		{
			label: "Online Classroom Tools",
			href: "/solutions/online-classroom-tools",
		},
		{
			label: "Agencies",
			href: "/solutions/agencies",
		},
	] as FooterLink[],
	additional: [
		{ label: "Loom Video Importer", href: "/loom-alternative" },
		{ label: "Loom Video Downloader", href: "/tools/loom-downloader" },
		{ label: "Screen Recorder", href: "/screen-recorder" },
		{ label: "Free Screen Recorder", href: "/free-screen-recorder" },
		{ label: "Screen Recorder for Mac", href: "/screen-recorder-mac" },
		{ label: "Screen Recorder for Windows", href: "/screen-recorder-windows" },
		{ label: "Screen Recording Software", href: "/screen-recording-software" },
		{ label: `${APP_NAME} vs Loom`, href: "/loom-alternative" },
		{ label: "Student Discount", href: "/student-discount" },
	] as FooterLink[],
};

const linkColumns: { title: string; href?: string; links: FooterLink[] }[] = [
	{ title: "Product", links: footerLinks.product },
	{ title: "Resources", links: footerLinks.help },
	{ title: "Solutions", links: footerLinks.useCases },
	{ title: "Tools", href: "/tools", links: footerLinks.tools },
	{ title: "More", links: footerLinks.additional },
	{ title: "Social", links: footerLinks.socials },
];

const LinkColumn = ({
	title,
	href,
	links,
}: {
	title: string;
	href?: string;
	links: FooterLink[];
}) => (
	<div className="space-y-4">
		{href ? (
			<Link
				href={href}
				className="text-[13px] font-semibold uppercase tracking-[0.08em] text-gray-12"
			>
				{title}
			</Link>
		) : (
			<h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-gray-12">
				{title}
			</h3>
		)}
		<ul className="space-y-2.5">
			{links.map((link) => (
				<li key={link.label}>
					<Link
						className="text-sm text-gray-10 transition-colors hover:text-gray-12"
						href={link.href}
						target={link.isExternal ? "_blank" : undefined}
					>
						{link.label}
					</Link>
				</li>
			))}
		</ul>
	</div>
);

export const Footer = () => {
	return (
		<footer className="px-4 pb-8">
			<div className="mx-auto max-w-[1180px] border-t border-gray-4 pt-16">
				<div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_3fr]">
					{/* Brand block */}
					<div className="max-w-xs space-y-5">
						<BrandLogo height={28} />
						<p className="text-sm leading-relaxed text-gray-10">
							The open-source way to record, share, and collaborate with video.
							Lightweight, cross-platform, and built for speed.
						</p>
					</div>

					{/* Link columns */}
					<div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
						{linkColumns.map((column) => (
							<LinkColumn key={column.title} {...column} />
						))}
					</div>
				</div>

				{/* Bottom bar */}
				<div className="mt-16 flex flex-col-reverse items-center justify-between gap-6 border-t border-gray-4 pt-8 md:flex-row">
					<p className="text-sm text-gray-9">
						© {new Date().getFullYear()} {APP_NAME}. All rights reserved.
					</p>
					<div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
						<Link className="text-sm text-gray-9 hover:text-gray-11" href="/terms">
							Terms of Service
						</Link>
						<Link
							className="text-sm text-gray-9 hover:text-gray-11"
							href="/privacy"
						>
							Privacy Policy
						</Link>
						<Link className="text-sm text-gray-9 hover:text-gray-11" href="/dpa">
							Data Processing Agreement
						</Link>
					</div>
				</div>
			</div>
		</footer>
	);
};
