"use client";

import { Logo } from "@cap/ui";
import clsx from "clsx";
import { APP_LOGO_URL, APP_NAME } from "@/lib/brand";

// Re-export for convenience so consumers can grab the component and the
// constants from one place.
export { APP_LOGO_URL, APP_NAME } from "@/lib/brand";

interface BrandLogoProps {
	className?: string;
	/** Render the wordmark in white (for dark backgrounds). */
	white?: boolean;
	/** Height of the mark, in pixels. */
	height?: number;
	/** Show the product name next to the icon (ignored when a logo URL is set). */
	showName?: boolean;
	style?: React.CSSProperties;
}

export function BrandLogo({
	className,
	white = false,
	height = 32,
	showName = true,
	style,
}: BrandLogoProps) {
	if (APP_LOGO_URL) {
		return (
			// Logo is an arbitrary runtime env URL, so a plain <img> avoids
			// next/image remote-domain config.
			// biome-ignore lint/performance/noImgElement: runtime env-driven URL
			<img
				src={APP_LOGO_URL}
				alt={`${APP_NAME} logo`}
				style={{ height, width: "auto", ...style }}
				className={clsx("object-contain", className)}
			/>
		);
	}

	return (
		<span
			className={clsx("inline-flex items-center gap-2", className)}
			style={style}
		>
			<Logo
				hideLogoName
				viewBoxDimensions="0 0 40 40"
				style={{ height, width: height }}
			/>
			{showName && (
				<span
					className={clsx(
						"font-semibold leading-none tracking-[-0.02em]",
						white ? "text-white" : "text-gray-12",
					)}
					style={{ fontSize: Math.round(height * 0.6) }}
				>
					{APP_NAME}
				</span>
			)}
		</span>
	);
}
