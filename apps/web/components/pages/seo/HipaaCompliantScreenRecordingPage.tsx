"use client";

import { APP_NAME } from "@/lib/brand";
import { Clapperboard, Zap } from "lucide-react";
import { SeoPageTemplate } from "../../seo/SeoPageTemplate";
import type { SeoPageContent } from "../../seo/types";

export const hipaaCompliantScreenRecordingContent: SeoPageContent = {
	title: "HIPAA-Compliant Screen Recording for Healthcare Teams",
	description:
		`${APP_NAME} enables HIPAA-compliant screen recording workflows for healthcare organizations. Self-host recordings on your own S3-compatible storage, keep PHI off third-party servers, and maintain full audit control. Open-source and auditable.`,

	badge: "HIPAA Compliance",

	featuresTitle: "Built for HIPAA-Compliant Screen Recording Workflows",
	featuresDescription:
		`${APP_NAME} gives healthcare teams the recording capabilities they need with the data controls HIPAA requires`,

	features: [
		{
			title: "Self-Hosted Storage — PHI Never Leaves Your Infrastructure",
			description:
				`Connect ${APP_NAME} to your own AWS S3 bucket, Cloudflare R2, or any S3-compatible storage. Recorded video files are uploaded directly to your infrastructure — no PHI ever touches ${APP_NAME}'s servers. You maintain complete custody of all recorded data.`,
		},
		{
			title: "Open-Source and Auditable",
			description:
				`${APP_NAME} is MIT-licensed and fully open source on GitHub. Your security and compliance teams can audit every line of code. No black-box behavior, no undisclosed data collection — full transparency for your compliance reviews and vendor assessments.`,
		},
		{
			title: "Access-Controlled Sharing",
			description:
				"Recordings shared via Cap links can be password-protected, restricting access to authorized personnel only. Combined with self-hosted storage, you control who can view recordings containing sensitive clinical content.",
		},
		{
			title: "No Third-Party Data Exposure",
			description:
				"With self-hosted storage, your recorded video and audio data travels from the desktop app directly to your S3 bucket. No recording content is processed or stored by third-party services outside your configured infrastructure.",
		},
		{
			title: "AWS S3 HIPAA-Eligible Storage",
			description:
				`${APP_NAME} supports AWS S3, which is HIPAA-eligible under a BAA with Amazon. Configure ${APP_NAME} to use your existing HIPAA-covered AWS S3 bucket and your recordings stay within your established compliance boundary.`,
		},
		{
			title: "Separate Screen and Webcam Tracks",
			description:
				"Studio Mode saves your screen recording and webcam as separate video tracks. This gives you precise control over what is stored, shared, or redacted — useful for recordings where on-screen PHI needs to be reviewed separately.",
		},
		{
			title: "AI Transcription Under Your Control",
			description:
				`${APP_NAME}'s AI captioning is optional. If your HIPAA policies restrict audio transcription through external APIs, simply leave auto-captions disabled. The recording and sharing workflow functions fully without any AI processing.`,
		},
		{
			title: "Self-Hostable Platform",
			description:
				`The entire ${APP_NAME} platform — including the web dashboard and sharing layer — can be self-hosted on your own infrastructure. Run ${APP_NAME} completely within your network perimeter so no component of the system is outside your compliance controls.`,
		},
	],

	recordingModes: {
		title: "Two Recording Modes for Healthcare Workflows",
		description:
			`${APP_NAME} offers two modes to match different use cases — from quick clinical updates to structured medical training content`,
		modes: [
			{
				icon: <Zap fill="yellow" className="mb-4 size-8" strokeWidth={1.5} />,
				title: "Instant Mode",
				description:
					"Record a clinical walkthrough or patient education video and get a shareable link immediately. Combined with self-hosted storage, the link points to your own S3 bucket — keeping the data within your HIPAA-covered environment. Free plan supports recordings up to 5 minutes.",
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
					"Completely free for personal use with no time limits. Records screen and webcam as separate tracks for post-production review and redaction. Ideal for medical education, EHR training content, and compliance documentation where editing control is required.",
			},
		],
	},

	comparisonTable: {
		title: `${APP_NAME} vs Other Tools for HIPAA Screen Recording`,
		headers: ["Feature", `${APP_NAME} (Self-Hosted)`, "Loom", "Zoom", "Camtasia"],
		rows: [
			[
				"Self-hosted storage",
				{ text: "Yes — any S3", status: "positive" },
				{ text: "No", status: "negative" },
				{ text: "No", status: "negative" },
				{ text: "No", status: "negative" },
			],
			[
				"Open-source code",
				{ text: "Yes — MIT", status: "positive" },
				{ text: "No", status: "negative" },
				{ text: "No", status: "negative" },
				{ text: "No", status: "negative" },
			],
			[
				"AWS S3 HIPAA support",
				{ text: "Yes — via your BAA", status: "positive" },
				{ text: "N/A", status: "neutral" },
				{ text: "BAA available", status: "warning" },
				{ text: "N/A", status: "neutral" },
			],
			[
				"PHI off third-party servers",
				{ text: "Yes — with self-hosting", status: "positive" },
				{ text: "No", status: "negative" },
				{ text: "No", status: "negative" },
				{ text: "Local only", status: "warning" },
			],
			[
				"AI captions optional",
				{ text: "Yes — can disable", status: "positive" },
				{ text: "Always on (paid)", status: "warning" },
				{ text: "Always on", status: "warning" },
				{ text: "Optional", status: "positive" },
			],
			[
				"Password-protected links",
				{ text: "Yes", status: "positive" },
				{ text: "Paid only", status: "warning" },
				{ text: "Yes", status: "positive" },
				{ text: "No", status: "negative" },
			],
			[
				"Fully self-hostable platform",
				{ text: "Yes", status: "positive" },
				{ text: "No", status: "negative" },
				{ text: "No", status: "negative" },
				{ text: "No", status: "negative" },
			],
			[
				"Free for personal use",
				{ text: "Yes — Studio Mode", status: "positive" },
				{ text: "Limited", status: "warning" },
				{ text: "Limited", status: "warning" },
				{ text: "$299.99 one-time", status: "negative" },
			],
		],
	},

	comparisonTitle: `How ${APP_NAME} Enables HIPAA-Compliant Recording`,
	comparisonDescription:
		`Most screen recorders store recordings on third-party servers by default — ${APP_NAME} gives healthcare teams the controls to change that`,

	comparison: [
		{
			title: `${APP_NAME} vs Loom for Healthcare`,
			description:
				`Loom stores all recordings on Loom's servers with no option to self-host. For healthcare organizations handling PHI, this creates significant HIPAA risk. ${APP_NAME} with self-hosted storage keeps all recording data on infrastructure you control. <a href='/loom-alternative'>See the full ${APP_NAME} vs Loom comparison</a>.`,
		},
		{
			title: `${APP_NAME} vs Zoom for Recording`,
			description:
				`Zoom offers HIPAA BAAs for video conferencing but stores cloud recordings on Zoom's infrastructure. ${APP_NAME} records asynchronously to your own S3 bucket — no third-party cloud storage required. Better suited for recorded training content, EHR walkthroughs, and async clinical communications.`,
		},
		{
			title: `${APP_NAME} for Medical Education Content`,
			description:
				`Medical schools and hospitals use ${APP_NAME} to create EHR training walkthroughs, clinical procedure documentation, and compliance training. Studio Mode is free with no time limits, and self-hosted storage ensures training content with any clinical visuals stays on your infrastructure.`,
		},
		{
			title: `${APP_NAME} for Telehealth and Patient Education`,
			description:
				`Record patient education videos and clinical walkthroughs with ${APP_NAME}. With self-hosted storage, video files never leave your AWS S3 or private cloud environment. Password-protected sharing links ensure only authorized patients and staff can access the content.`,
		},
	],

	useCasesTitle: "HIPAA Screen Recording Use Cases",
	useCasesDescription:
		`Healthcare organizations use ${APP_NAME} for a range of workflows where data residency and access control matter`,

	useCases: [
		{
			title: "EHR and Clinical Software Training",
			description:
				"Record walkthroughs of EHR systems, clinical workflows, and software tools for staff training. With self-hosted storage on AWS S3, all recorded content stays within your HIPAA-covered infrastructure. AI captions can be disabled if the training content includes any patient-visible information.",
		},
		{
			title: "Telehealth Workflow Documentation",
			description:
				"Document telehealth platform workflows, intake procedures, and patient communication protocols with screen recordings. Cap's async sharing model lets clinical staff review workflow documentation on their own schedule without requiring a live meeting.",
		},
		{
			title: "Compliance and Audit Documentation",
			description:
				"Record compliance training sessions, policy walkthroughs, and audit preparation content. Open-source code means your compliance team can verify exactly how data is handled. Self-hosted storage keeps all documentation within your established data governance controls.",
		},
		{
			title: "IT and Security Team Walkthroughs",
			description:
				"Healthcare IT teams use Cap to create internal security documentation, system configuration walkthroughs, and incident response training. Recordings are stored directly to your S3 bucket — no recording content traverses external networks.",
		},
		{
			title: "Patient Education Videos",
			description:
				"Create recorded patient education content — post-procedure care instructions, medication guides, and condition management walkthroughs. Password-protected Cap links restrict access to the intended patient, and self-hosted storage keeps video data in your environment.",
		},
		{
			title: "Medical Device and Software Demonstrations",
			description:
				"Medical device companies and health IT vendors use Cap to record product demonstrations and training content for healthcare clients. Open-source code simplifies vendor security reviews, and self-hosted storage satisfies healthcare customer data requirements.",
		},
	],

	migrationGuide: {
		title: `How to Set Up HIPAA-Compliant Screen Recording with ${APP_NAME}`,
		steps: [
			"Create a HIPAA-eligible AWS S3 bucket in your AWS account — ensure your AWS account is covered by an AWS BAA",
			`Configure ${APP_NAME}'s storage settings to point to your AWS S3 bucket using your AWS access key and secret`,
			`Download ${APP_NAME} for Mac or Windows — installation takes under 2 minutes`,
			`Disable AI auto-captions in ${APP_NAME} settings if your HIPAA policy restricts external audio transcription`,
			`Test a recording — stop recording and verify the file appears in your S3 bucket, not ${APP_NAME}'s storage`,
			"Configure password protection on shared links for any recordings containing clinical content",
			`For full platform control, deploy the ${APP_NAME} self-hosted web application within your own infrastructure`,
		],
	},

	faqsTitle:
		"Frequently Asked Questions About HIPAA-Compliant Screen Recording",
	faqs: [
		{
			question: `Can ${APP_NAME} be used for HIPAA-compliant screen recording?`,
			answer:
				`${APP_NAME} supports HIPAA-compliant workflows when configured with self-hosted storage. By connecting ${APP_NAME} to your own AWS S3 bucket (covered under your AWS BAA) or another HIPAA-eligible S3-compatible storage provider, all recorded video files are stored on your infrastructure — not ${APP_NAME}'s servers. Combined with optional AI caption disabling and password-protected links, ${APP_NAME} gives healthcare organizations the controls needed for compliant screen recording workflows.`,
		},
		{
			question: `Does ${APP_NAME} store recordings on its own servers?`,
			answer:
				`By default, ${APP_NAME} uploads recordings to ${APP_NAME}'s cloud storage. However, ${APP_NAME} fully supports custom S3-compatible storage — connect your own AWS S3, Cloudflare R2, or private MinIO instance and all recordings go directly to your bucket. With self-hosted storage enabled, no recording data touches ${APP_NAME}'s infrastructure.`,
		},
		{
			question:
				`Is ${APP_NAME} open source and auditable for HIPAA vendor assessments?`,
			answer:
				`Yes. ${APP_NAME} is MIT-licensed and fully open source on GitHub. Your security and compliance teams can audit the complete source code to verify data handling behavior, network calls, and storage logic. This transparency simplifies HIPAA vendor security reviews compared to closed-source recording tools.`,
		},
		{
			question: `Can I disable AI transcription in ${APP_NAME} for HIPAA compliance?`,
			answer:
				`Yes. ${APP_NAME}'s AI auto-captions are optional and can be disabled entirely in settings. If your HIPAA policies restrict sending audio data to external transcription APIs, simply leave auto-captions off. ${APP_NAME}'s core recording, uploading to your S3 bucket, and sharing workflow operates fully without AI processing.`,
		},
		{
			question: `Does ${APP_NAME} support AWS S3 for HIPAA-eligible storage?`,
			answer:
				`Yes. ${APP_NAME} supports AWS S3 as a storage backend. AWS S3 is HIPAA-eligible when covered by an AWS Business Associate Agreement (BAA). Configure ${APP_NAME} with your AWS S3 bucket credentials and all recordings upload directly to your HIPAA-covered bucket. Your data never passes through ${APP_NAME}'s storage.`,
		},
		{
			question: `Can the entire ${APP_NAME} platform be self-hosted?`,
			answer:
				`Yes. The complete ${APP_NAME} platform — including the web dashboard, sharing layer, and API — can be self-hosted on your own infrastructure. For healthcare organizations requiring full network perimeter control, self-hosting eliminates any reliance on ${APP_NAME}'s cloud services. See ${APP_NAME}'s self-hosting documentation for deployment instructions.`,
		},
		{
			question:
				`How do I restrict access to HIPAA screen recordings shared via ${APP_NAME}?`,
			answer:
				`${APP_NAME} supports password-protected sharing links. Enable password protection on any recording and only viewers with the password can access it. Combined with self-hosted storage, this ensures recording content remains on your infrastructure and access is restricted to authorized personnel.`,
		},
		{
			question: "What screen recording tools are HIPAA-compliant?",
			answer:
				`A screen recorder can support HIPAA-compliant workflows if it allows you to control where recordings are stored, restricts third-party access to data, and provides auditable behavior. ${APP_NAME} with self-hosted S3 storage meets these requirements. Tools that only offer cloud storage on the vendor's servers — like standard Loom — require additional BAA agreements and vendor review. Local-only recorders like Camtasia avoid cloud storage entirely but lack ${APP_NAME}'s async sharing capabilities.`,
		},
	],

	video: {
		url: "/videos/cap-demo.mp4",
		thumbnail: "/videos/cap-demo-thumbnail.png",
		alt: `${APP_NAME} HIPAA-compliant screen recording demo showing self-hosted storage configuration and secure sharing`,
	},

	cta: {
		title: `Start HIPAA-Compliant Screen Recording with ${APP_NAME}`,
		buttonText: `Download ${APP_NAME} Free`,
		secondaryButtonText: "View Self-Hosting Docs",
	},
};

export const HipaaCompliantScreenRecordingPage = () => {
	return <SeoPageTemplate content={hipaaCompliantScreenRecordingContent} />;
};
