import type { Metadata } from "next";
import { DailyStandupSoftwarePage } from "@/components/pages/seo/DailyStandupSoftwarePage";
import { APP_NAME } from "@/lib/brand";

export const metadata: Metadata = {
	title: `Daily Standup Software: Streamline Your Agile Meetings with ${APP_NAME}`,
	description:
		`Looking for daily standup software? Discover how ${APP_NAME} helps remote or hybrid teams run async standups efficiently—no more timezone conflicts!`,
	openGraph: {
		title: `Daily Standup Software: Streamline Your Agile Meetings with ${APP_NAME}`,
		description:
			`Looking for daily standup software? Discover how ${APP_NAME} helps remote or hybrid teams run async standups efficiently—no more timezone conflicts!`,
		url: "https://cap.so/solutions/daily-standup-software",
		siteName: APP_NAME,
		images: [
			{
				url: "https://cap.so/og.png",
				width: 1200,
				height: 630,
				alt: `${APP_NAME}: Daily Standup Software`,
			},
		],
		locale: "en_US",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: `Daily Standup Software: Streamline Your Agile Meetings with ${APP_NAME}`,
		description:
			`Looking for daily standup software? Discover how ${APP_NAME} helps remote or hybrid teams run async standups efficiently—no more timezone conflicts!`,
		images: ["https://cap.so/og.png"],
	},
	alternates: {
		canonical: "https://cap.so/solutions/daily-standup-software",
	},
};

export default DailyStandupSoftwarePage;
