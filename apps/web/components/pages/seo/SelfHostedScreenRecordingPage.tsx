"use client";

import { Clapperboard, Zap } from "lucide-react";
import { SeoPageTemplate } from "../../seo/SeoPageTemplate";
import type { SeoPageContent } from "../../seo/types";
import { APP_NAME } from "@/lib/brand";

export const selfHostedScreenRecordingContent: SeoPageContent = {
	title:
		"Self-Hosted Screen Recording — Own Your Data, Own Your Infrastructure",
	description:
		`${APP_NAME} lets you self-host screen recordings on your own S3-compatible storage. Connect AWS S3, Cloudflare R2, MinIO, or Backblaze and every recording goes directly to your infrastructure. Open source, no vendor lock-in, full data sovereignty.`,

	badge: "Self-Hosting",

	featuresTitle: "Everything You Need in a Self-Hosted Screen Recorder",
	featuresDescription:
		`${APP_NAME} gives teams complete control over where recordings are stored, without sacrificing the instant sharing experience`,

	features: [
		{
			title: "Connect Any S3-Compatible Storage",
			description:
				`${APP_NAME} supports AWS S3, Cloudflare R2, Backblaze B2, MinIO, Wasabi, and any other S3-compatible object storage. Configure your bucket credentials once in ${APP_NAME}'s settings and every recording uploads directly to your infrastructure — not ${APP_NAME}'s cloud.`,
		},
		{
			title: "Recordings Never Touch Third-Party Servers",
			description:
				`With self-hosted storage configured, video files travel from the ${APP_NAME} desktop app directly to your storage bucket. No recording data passes through ${APP_NAME}'s servers. You maintain full custody and chain of possession for every file.`,
		},
		{
			title: `Self-Host the Entire ${APP_NAME} Platform`,
			description:
				`Go beyond storage — deploy the complete ${APP_NAME} web platform on your own infrastructure. The dashboard, sharing layer, API, and all services run within your network perimeter. Full control over the entire recording and sharing pipeline.`,
		},
		{
			title: "Open Source and Auditable",
			description:
				`${APP_NAME} is MIT-licensed and fully open source on GitHub. Your security team can audit every line of code that handles recording, uploading, and sharing. No black-box behavior, no undisclosed data flows — complete transparency for enterprise security reviews.`,
		},
		{
			title: "Instant Shareable Links from Your Own Storage",
			description:
				`Self-hosted storage doesn't mean sacrificing the instant sharing experience. Stop recording, get a shareable link immediately — but the video is served from your S3 bucket, not ${APP_NAME}'s CDN. Your infrastructure, your links, ${APP_NAME}'s instant-share UX.`,
		},
		{
			title: "Password-Protected Sharing",
			description:
				"Add a password to any shared recording. Combined with self-hosted storage, you control both where the video is stored and who can access it. Perfect for internal teams, client deliverables, or any content requiring restricted access.",
		},
		{
			title: "4K Recording at 60fps",
			description:
				`Self-hosting doesn't mean downgrading quality. ${APP_NAME} records your screen at up to 4K resolution and 60 frames per second with system audio and webcam overlay. High-quality recordings stored exactly where you want them.`,
		},
		{
			title: "Custom Domain Support",
			description:
				`Serve ${APP_NAME}'s sharing pages from your own custom domain. Combined with self-hosted storage, recordings are fully within your brand and infrastructure — from the video file in your S3 bucket to the sharing link your viewers click.`,
		},
	],

	recordingModes: {
		title: "Two Self-Hostable Recording Modes",
		description:
			`Both ${APP_NAME} recording modes work fully with self-hosted storage — choose the right workflow for your team`,
		modes: [
			{
				icon: <Zap fill="yellow" className="mb-4 size-8" strokeWidth={1.5} />,
				title: "Instant Mode",
				description:
					"Record and get a shareable link the moment you stop. With self-hosted storage, that link points to video in your S3 bucket. Ideal for quick team updates, bug reports, and async communication where speed matters and data residency is required.",
			},
			{
				icon: (
					<Clapperboard
						fill="var(--blue-9)"
						className="mb-4 size-8"
						strokeWidth={1.5}
					/>
				),
				title: "Studio Mode",
				description:
					"Record screen and webcam as separate tracks with no time limits. Completely free for personal use. Studio Mode recordings upload to your configured S3 bucket, giving you separate video files for post-production editing and full control over storage lifecycle.",
			},
		],
	},

	comparisonTable: {
		title: `Self-Hosted ${APP_NAME} vs Other Screen Recorders`,
		headers: ["Feature", `${APP_NAME} (Self-Hosted)`, "Loom", "Vidyard", "Panopto"],
		rows: [
			[
				"Self-hosted storage",
				{ text: "Yes — any S3", status: "positive" },
				{ text: "No", status: "negative" },
				{ text: "No", status: "negative" },
				{ text: "On-premise only", status: "warning" },
			],
			[
				"Self-hostable platform",
				{ text: "Yes — full stack", status: "positive" },
				{ text: "No", status: "negative" },
				{ text: "No", status: "negative" },
				{ text: "Yes (enterprise)", status: "warning" },
			],
			[
				"Open source",
				{ text: "Yes — MIT", status: "positive" },
				{ text: "No", status: "negative" },
				{ text: "No", status: "negative" },
				{ text: "No", status: "negative" },
			],
			[
				"Instant share links",
				{ text: "Yes", status: "positive" },
				{ text: "Yes", status: "positive" },
				{ text: "Yes", status: "positive" },
				{ text: "Yes", status: "positive" },
			],
			[
				"4K recording",
				{ text: "Yes", status: "positive" },
				{ text: "No", status: "negative" },
				{ text: "No", status: "negative" },
				{ text: "Yes", status: "positive" },
			],
			[
				"AI captions",
				{ text: "Yes (optional)", status: "positive" },
				{ text: "Paid only", status: "warning" },
				{ text: "Paid only", status: "warning" },
				{ text: "Paid only", status: "warning" },
			],
			[
				"Free tier",
				{ text: "Yes — Studio Mode", status: "positive" },
				{ text: "Limited", status: "warning" },
				{ text: "Limited", status: "warning" },
				{ text: "No", status: "negative" },
			],
			[
				"Auditable code",
				{ text: "Yes — full codebase", status: "positive" },
				{ text: "No", status: "negative" },
				{ text: "No", status: "negative" },
				{ text: "No", status: "negative" },
			],
		],
	},

	comparisonTitle: `Why Self-Host Your Screen Recordings with ${APP_NAME}`,
	comparisonDescription:
		`Most screen recorders lock your data to their cloud — ${APP_NAME} is built from the ground up to run entirely on your own infrastructure`,

	comparison: [
		{
			title: `${APP_NAME} vs Loom for Self-Hosting`,
			description:
				`Loom offers no self-hosting option. Every recording is stored on Loom's servers, and if Loom changes pricing or shuts down, your video library is at risk. ${APP_NAME} supports custom S3 storage so your recordings live in your bucket forever, regardless of what happens to ${APP_NAME}'s cloud offering. <a href='/loom-alternative'>See the full ${APP_NAME} vs Loom comparison</a>.`,
		},
		{
			title: `${APP_NAME} vs Panopto for Self-Hosting`,
			description:
				`Panopto offers on-premise deployment for enterprise customers at significant cost. ${APP_NAME}'s self-hosting is available to any team — configure your S3 bucket in minutes, or deploy the full platform from the open-source repository. No enterprise contract required.`,
		},
		{
			title: `${APP_NAME} vs OBS for Self-Hosted Recording`,
			description:
				`OBS records locally but lacks any sharing or collaboration layer. ${APP_NAME} gives you OBS-level data control — recordings stay on your infrastructure — combined with async sharing links, thread commenting, and a web dashboard your team can actually use.`,
		},
		{
			title: `${APP_NAME} for Regulated Industries`,
			description:
				`Healthcare, finance, legal, and government teams face strict data residency requirements. ${APP_NAME} with self-hosted S3 storage keeps recordings within your regulated environment. Combined with open-source auditability, ${APP_NAME} satisfies the compliance requirements that closed-source SaaS tools can't meet. <a href='/hipaa-compliant-screen-recording'>Learn about HIPAA-compliant recording with ${APP_NAME}</a>.`,
		},
	],

	useCasesTitle: "Who Uses Self-Hosted Screen Recording",
	useCasesDescription:
		`Teams across industries choose ${APP_NAME}'s self-hosted storage when data residency, compliance, or cost control matters`,

	useCases: [
		{
			title: "Enterprise IT and Security Teams",
			description:
				`Organizations with strict data governance policies use ${APP_NAME} with self-hosted S3 to ensure recording content never leaves their cloud environment. Security teams can audit ${APP_NAME}'s open-source codebase to verify exactly what data is transmitted and where it goes.`,
		},
		{
			title: "Healthcare Organizations",
			description:
				`${APP_NAME} with AWS S3 self-hosting keeps recorded content within HIPAA-eligible infrastructure. Clinical training videos, EHR walkthroughs, and patient education recordings stay on your AWS account — covered by your existing BAA. <a href='/hipaa-compliant-screen-recording'>Learn more about HIPAA-compliant recording</a>.`,
		},
		{
			title: "Financial Services and Legal Teams",
			description:
				`Banks, law firms, and financial institutions with data residency or jurisdiction requirements deploy ${APP_NAME} with S3-compatible storage in their approved regions. Recordings never traverse unapproved infrastructure, satisfying regulatory and legal hold requirements.`,
		},
		{
			title: "Developer and Engineering Teams",
			description:
				`Engineers who want to verify what software does with their data run ${APP_NAME} with self-hosted storage. Record bug reports, architecture walkthroughs, and code reviews — all stored in your team's S3 bucket. Open-source code means the data handling is verifiable, not just promised.`,
		},
		{
			title: "Agencies and Client Services Teams",
			description:
				`Agencies handling client work use ${APP_NAME} with self-hosted storage to keep client recording content isolated per project or client bucket. No client data commingles with other customers on a shared SaaS platform.`,
		},
		{
			title: "Self-Hosting Enthusiasts and Privacy Advocates",
			description:
				`Individuals and teams who prefer to own their tools deploy the full ${APP_NAME} platform — web app, API, and storage — on their own VPS or cloud account. MIT-licensed code means no restrictions on how you run it or modify it for your needs.`,
		},
	],

	migrationGuide: {
		title: `How to Set Up Self-Hosted Screen Recording with ${APP_NAME}`,
		steps: [
			"Create an S3-compatible bucket — AWS S3, Cloudflare R2, Backblaze B2, or a self-hosted MinIO instance all work",
			"Generate access credentials for your bucket with read/write permissions",
			`Download ${APP_NAME} for Mac or Windows — installation takes under 2 minutes`,
			`Open ${APP_NAME} settings and navigate to the storage configuration section`,
			"Enter your bucket name, region, access key, secret key, and optional custom endpoint",
			"Record a test video — verify the file appears in your bucket directly after stopping",
			"Share the recording link — the video is now served from your own storage",
			`Optionally deploy the full ${APP_NAME} web platform for complete infrastructure ownership`,
		],
	},

	faqsTitle: "Frequently Asked Questions About Self-Hosted Screen Recording",
	faqs: [
		{
			question: `Can ${APP_NAME} be self-hosted?`,
			answer:
				`Yes. ${APP_NAME} supports two levels of self-hosting. First, you can configure ${APP_NAME} to use your own S3-compatible storage bucket — recordings upload directly to your infrastructure. Second, you can deploy the entire ${APP_NAME} platform (web dashboard, API, sharing layer) on your own servers using the open-source repository. Both options are available to all users with no enterprise contract required.`,
		},
		{
			question: `What storage providers does ${APP_NAME} support for self-hosting?`,
			answer:
				`${APP_NAME} supports any S3-compatible object storage provider, including AWS S3, Cloudflare R2, Backblaze B2, Wasabi, MinIO, DigitalOcean Spaces, and Linode Object Storage. If the provider supports the S3 API with a custom endpoint, ${APP_NAME} can use it.`,
		},
		{
			question:
				`Do recordings touch ${APP_NAME}'s servers when using self-hosted storage?`,
			answer:
				`No. When self-hosted storage is configured, the ${APP_NAME} desktop app uploads recordings directly to your S3 bucket. Recording content does not pass through ${APP_NAME}'s servers. The ${APP_NAME} web app creates and manages the sharing links, but the video files are served from your storage.`,
		},
		{
			question: `How do I configure self-hosted storage in ${APP_NAME}?`,
			answer:
				`Open ${APP_NAME}'s settings, navigate to the storage section, and enter your S3 bucket name, region, access key, secret key, and optional custom endpoint URL. Save the settings and your next recording will upload directly to your bucket. You can verify this by checking your bucket after a test recording.`,
		},
		{
			question: `Can I self-host the entire ${APP_NAME} platform, not just storage?`,
			answer:
				`Yes. ${APP_NAME} is fully open source under the MIT license. You can deploy the complete ${APP_NAME} platform — including the Next.js web application, API, and all services — on your own infrastructure. See ${APP_NAME}'s self-hosting documentation for deployment instructions and configuration options.`,
		},
		{
			question: `Is self-hosted ${APP_NAME} suitable for HIPAA compliance?`,
			answer:
				`${APP_NAME} with self-hosted AWS S3 storage (covered under your AWS BAA) can support HIPAA-compliant recording workflows. With self-hosted storage, no recording content passes through ${APP_NAME}'s servers, keeping PHI within your HIPAA-covered infrastructure. AI auto-captions can be disabled if your policies restrict external audio transcription. See our dedicated HIPAA-compliant screen recording guide for full details.`,
		},
		{
			question:
				"Does self-hosted storage still give me instant shareable links?",
			answer:
				`Yes. The instant sharing experience works the same way with self-hosted storage. Stop recording and ${APP_NAME} generates a shareable link immediately. The difference is that the link points to video content in your S3 bucket rather than ${APP_NAME}'s CDN. Your infrastructure, same instant-share experience.`,
		},
		{
			question: "What is the best self-hosted screen recorder?",
			answer:
				`${APP_NAME} is the best self-hosted screen recorder for teams that need both data control and a modern async video experience. It combines S3-compatible custom storage, instant shareable links, webcam overlay, AI captions, and thread commenting — all in an MIT-licensed open-source package. Unlike local-only recorders, ${APP_NAME} gives you the collaboration layer. Unlike closed-source SaaS tools, ${APP_NAME} gives you full data ownership.`,
		},
	],

	video: {
		url: "/videos/cap-demo.mp4",
		thumbnail: "/videos/cap-demo-thumbnail.png",
		alt: `${APP_NAME} self-hosted screen recording demo showing S3 storage configuration and instant sharing`,
	},

	cta: {
		title: `Start Self-Hosting Your Screen Recordings with ${APP_NAME}`,
		buttonText: `Download ${APP_NAME} Free`,
		secondaryButtonText: "View Self-Hosting Docs",
	},
};

export const SelfHostedScreenRecordingPage = () => {
	return <SeoPageTemplate content={selfHostedScreenRecordingContent} />;
};
