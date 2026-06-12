import type { Metadata } from "next";
import { LoomAlternativePage } from "@/components/pages/seo/LoomAlternativePage";
import { APP_NAME } from "@/lib/brand";

export const metadata: Metadata = {
	title:
		`The Ultimate Loom Alternative: Why ${APP_NAME} is the Best Open-Source Screen Recorder for Mac & Windows`,
	description:
		`Looking for the best Loom alternative? Discover ${APP_NAME}, the open-source, privacy-focused screen recorder for Mac & Windows with a built-in Loom video importer. See why users are switching today!`,
	openGraph: {
		title:
			`The Ultimate Loom Alternative: Why ${APP_NAME} is the Best Open-Source Screen Recorder`,
		description:
			`Looking for the best Loom alternative? Discover ${APP_NAME} with a built-in Loom video importer. Open-source, privacy-focused screen recorder for Mac & Windows.`,
		url: "https://cap.so/loom-alternative",
		siteName: APP_NAME,
		images: [
			{
				url: "https://cap.so/og.png",
				width: 1200,
				height: 630,
				alt: `${APP_NAME}: The Best Loom Alternative`,
			},
		],
		locale: "en_US",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: `The Ultimate Loom Alternative: ${APP_NAME} Screen Recorder`,
		description:
			`Looking for the best Loom alternative? Discover ${APP_NAME}, the open-source, privacy-focused screen recorder for Mac & Windows.`,
		images: ["https://cap.so/og.png"],
	},
	alternates: {
		canonical: "https://cap.so/loom-alternative",
	},
};

export default function Page() {
	return <LoomAlternativePage />;
}
