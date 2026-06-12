import { SeoPageTemplate } from "../../seo/SeoPageTemplate";
import type { SeoPageContent } from "../../seo/types";
import { APP_NAME } from "@/lib/brand";

export const screenRecorderContent: SeoPageContent = {
	title: "Screen Recorder: High-Quality, User-Friendly, and 100% Free Locally",
	description:
		`${APP_NAME} is a powerful, user-friendly screen recorder and is 100% free locally with no usage limits. Perfect for team collaboration, creating tutorials, or recording professional presentations with ease and precision.`,

	featuresTitle: "Key Features",
	featuresDescription:
		"Create stunning screen recordings with powerful collaboration features.",

	features: [
		{
			title: "Easy to Use",
			description:
				"Start recording with just a few clicks. No complex setup needed. Check out our <a href='/how-to-screen-record'>how to screen record guide</a> to get started in minutes.",
		},
		{
			title: "High-Quality Recording",
			description:
				"Capture crystal-clear footage with smooth frame rates and synchronized audio.",
		},
		{
			title: "Cross-Platform Support",
			description:
				`Whether you need to <a href='/screen-recorder-mac'>screen record on Mac</a> or use a <a href='/screen-recorder-windows'>Windows screen recorder</a>, ${APP_NAME} works perfectly on both platforms.`,
		},
		{
			title: "Completely Free",
			description:
				"Enjoy professional-grade screen recording without any cost or subscription fees. Try our <a href='/free-screen-recorder'>free screen recorder</a> today.",
		},
		{
			title: "Unlimited Cloud Storage",
			description:
				"Store and share your recordings effortlessly with unlimited cloud storage.",
		},
		{
			title: "Advanced Team Collaboration",
			description:
				"Boost team productivity with features designed for efficient collaboration and easy sharing.",
		},
		{
			title: "Professional Software",
			description:
				`${APP_NAME} is professional-grade <a href='/screen-recording-software'>screen recording software</a> that's both powerful and easy to use.`,
		},
	],

	useCasesTitle: "Popular Uses",
	useCasesDescription:
		`Explore how ${APP_NAME} can support your team's productivity and streamline your workflow`,

	useCases: [
		{
			title: "Team Collaboration",
			description:
				"Enhance teamwork with easy screen sharing for feedback and collaboration.",
		},
		{
			title: "Tutorial Creation",
			description:
				"Quickly create engaging tutorials and instructional videos.",
		},
		{
			title: "Professional Presentations",
			description:
				"Record polished presentations and demos for clients or internal team use.",
		},
		{
			title: "Educational Content",
			description:
				"Develop high-quality educational videos or training materials with ease.",
		},
	],

	faqsTitle: "Frequently Asked Questions",
	faqs: [
		{
			question: `Is ${APP_NAME} a free screen recorder?`,
			answer:
				`Yes, ${APP_NAME} offers a powerful free version, making it one of the best free screen recorders available. The local version is 100% free with no usage limits, but ${APP_NAME} Pro is available for users who need additional features.`,
		},
		{
			question: `How does ${APP_NAME} compare to OBS?`,
			answer:
				`${APP_NAME} is designed to be highly user-friendly while delivering high recording quality. It’s a simpler, yet powerful, alternative to OBS for users seeking an intuitive experience.`,
		},
		{
			question: `Can I download ${APP_NAME} on multiple devices?`,
			answer:
				`Yes, ${APP_NAME} is cross-platform and can be downloaded on macOS and Windows, allowing you to use it across multiple devices.`,
		},
		{
			question: `What platforms does ${APP_NAME} support?`,
			answer:
				`${APP_NAME} is compatible with <a href=’/screen-recorder-mac’>macOS</a> and <a href=’/screen-recorder-windows’>Windows</a>, making it versatile for any user or team. Our <a href=’/free-screen-recorder’>free screen recorder</a> works great on both platforms.`,
		},
		{
			question: `How does ${APP_NAME} improve team productivity?`,
			answer:
				`${APP_NAME}’s advanced collaboration features make it easy to share, review, and provide feedback on screen recordings, helping teams work more effectively together.`,
		},
	],

	video: {
		url: "/videos/cap-demo.mp4",
		thumbnail: "/videos/cap-demo-thumbnail.png",
		alt: `${APP_NAME} screen recorder demo showing high-quality and user-friendly features`,
	},

	cta: {
		title:
			`Get Started with ${APP_NAME} – The Easy, High-Quality, and Free Screen Recorder`,
		buttonText: `Download ${APP_NAME} Free`,
	},
};

export const ScreenRecorderPage = () => {
	return <SeoPageTemplate content={screenRecorderContent} />;
};
