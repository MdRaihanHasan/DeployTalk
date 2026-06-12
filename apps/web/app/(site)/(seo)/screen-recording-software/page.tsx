import type { Metadata } from "next";
import { ScreenRecordingSoftwarePage } from "@/components/pages/seo/ScreenRecordingSoftwarePage";
import { APP_NAME } from "@/lib/brand";

export const metadata: Metadata = {
	title: `Screen Recording Software — Free HD Screen Capture | ${APP_NAME}`,
	description:
		`Free, open-source screen recording software for Mac and Windows. Capture HD video with audio, share instantly, and own your data. Download ${APP_NAME} today.`,
	alternates: {
		canonical: "https://cap.so/screen-recording-software",
	},
	openGraph: {
		title: `Screen Recording Software — Free HD Screen Capture | ${APP_NAME}`,
		description:
			"Free, open-source screen recording software for Mac and Windows. Capture HD video with audio, share instantly, and own your data.",
		url: "https://cap.so/screen-recording-software",
		siteName: APP_NAME,
		images: [
			{
				url: "https://cap.so/og.png",
				width: 1200,
				height: 630,
				alt: `${APP_NAME}: Screen Recording Software`,
			},
		],
		locale: "en_US",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: `Screen Recording Software — Free HD Screen Capture | ${APP_NAME}`,
		description:
			"Free, open-source screen recording software for Mac and Windows. Capture HD video with audio, share instantly, and own your data.",
		images: ["https://cap.so/og.png"],
	},
};

export default function Page() {
	return <ScreenRecordingSoftwarePage />;
}
