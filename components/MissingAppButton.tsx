"use client";

import React, { useEffect, useState } from "react";

const EMAIL = "educal72@libraserver.site";

export default function MissingAppButton({
    className,
    children = "Add a missing app",
}: {
    className?: string;
    children?: React.ReactNode;
}) {
    const [open, setOpen] = useState(false);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [open]);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            /* clipboard blocked */
        }
    };

    return (
        <>
            <button
                type="button"
                className={className}
                onClick={() => setOpen(true)}
            >
                {children}
            </button>
            {open && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-6"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) setOpen(false);
                    }}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        style={{
                            fontFamily:
                                "Inter, ui-sans-serif, system-ui, sans-serif",
                        }}
                        className="relative w-full max-w-[380px] rounded-xl border border-white/10 bg-[#202127] p-7 text-center text-white"
                    >
                        <button
                            type="button"
                            aria-label="Close"
                            onClick={() => setOpen(false)}
                            className="absolute top-2 right-3 px-2 text-2xl text-white/60 hover:text-white"
                        >
                            ×
                        </button>
                        <p className="mb-2 text-sm text-white/60">
                            Tell me which app is missing. Email me at
                        </p>
                        <p className="mb-5 text-lg font-semibold break-all">
                            {EMAIL}
                        </p>
                        <div className="flex flex-wrap justify-center gap-2">
                            <a
                                href={`mailto:${EMAIL}?subject=Missing app for PrivacyPack`}
                                className="rounded-full bg-[#5ea3ab] px-5 py-2 text-sm font-semibold text-white hover:bg-[#b95d61]"
                            >
                                Send me an email
                            </a>
                            <button
                                type="button"
                                onClick={copy}
                                className="rounded-full bg-white/10 px-5 py-2 text-sm font-semibold text-white hover:bg-white/20"
                            >
                                {copied ? "Copied!" : "Copy"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}