import type { Metadata } from "next";
import localFont from "next/font/local";
import { getAssetUrl } from "@/lib/assets";
import "./globals.css";

const jetBrainsMono = localFont({
    // Lossless WOFF2 of the adjacent TTF source; all glyphs are retained.
    src: "./JetBrainsMono.woff2",
    // If the font is blocked and there is no Arial for next/font's fallback
    // (Linux), keep the page monospace rather than the browser default.
    // The same list as SYSTEM_MONO_FAMILY in lib/export-image.ts.
    fallback: [
        "Menlo",
        "Consolas",
        "DejaVu Sans Mono",
        "Liberation Mono",
        "Noto Sans Mono",
        "monospace",
    ],
    // For menus, which are portalled to <body>, outside the wrapper below.
    variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
    title: { default: "PrivacyPack", template: "%s · PrivacyPack" },
    description:
        "Pick the mainstream apps you used before, show the privacy-respecting tools you have switched to, and share your privacy wins!",
    openGraph: {
        title: "PrivacyPack fork by and for Libra Server and its users",
        description:
            "Pick the mainstream apps you used before, show the privacy-respecting tools you have switched to, and share your privacy wins!",
        url: "https://libraserver.site/packcreator",
        siteName: "PrivacyPack",
        images: [
            {
                url: `https://libraserver.site${getAssetUrl("/og-image.png")}`,
                width: 1200,
                height: 630,
                alt: "PrivacyPack Preview",
            },
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "PrivacyPack",
        description:
            "Pick the mainstream apps you used before, show the privacy-respecting tools you have switched to, and share your privacy wins!",
        images: [`https://libraserver.site${getAssetUrl("/og-image.png")}`],
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${jetBrainsMono.variable} antialiased`}>
                {/* The page font is set on this wrapper, not on <body>. An
                    export renders a copy of <body> that holds only the
                    capture copy (lib/export-image.ts). When the web font is
                    unavailable nothing there may name it, or WebKit starts
                    loading it for <body> and the render waits for that. */}
                <div className={`${jetBrainsMono.className} contents`}>
                    <header
                        style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}
                        className="sticky top-0 z-50 flex h-14 items-center justify-between border-b border-white/10 bg-[#1b1b1f]/90 px-6 backdrop-blur"
                    >
                        <a href="/" className="flex items-center gap-2 font-semibold text-white">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/images/1024-1130-modified.png" width={24} height={24} alt="" />
                            Libra
                        </a>
                        <a
                            href="/"
                            className="rounded-full bg-[#5ea3ab] px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-[#b95d61]"
                        >
                            Back to Libra
                        </a>
                    </header>
                    {children}
                </div>
            </body>
        </html>
    );
}
