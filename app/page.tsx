"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { getAssetUrl } from "@/lib/assets";

export default function Home() {
    return (
        <div
            style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}
            className="flex h-auto w-full flex-col items-center justify-normal py-16 lg:py-24 xl:py-16 2xl:py-20"
        >
            <div className="flex flex-col items-center">
                <div className="flex flex-col items-center">
                    <div className="h-[64px] w-[64px] md:h-[96px] md:w-[96px]">
                        <Image
                            src={getAssetUrl("/libra-logo.png")}
                            alt="Libra logo"
                            width={0}
                            height={0}
                            sizes="100vw"
                            className="h-full w-full object-contain"
                            priority
                        />
                    </div>
                    <h1 className="green-text xs:text-5xl mt-6 pr-[0.08em] text-center text-4xl font-bold tracking-[-0.03em] md:mt-4 md:text-8xl">
                        PrivacyPack
                    </h1>
                    <p className="xs:text-lg mt-4 flex flex-col text-center text-base font-medium text-white/60 md:text-2xl">
                        Fork by and for Libra Server and its users.
                    </p>
                    <Link
                        href="/create"
                        id="create-pack"
                        className="mt-12 items-center justify-center rounded-full bg-[#5ea3ab] px-8 py-3 text-base font-semibold text-white transition-all duration-150 hover:bg-[#b95d61]"
                    >
                        Create your Pack
                    </Link>
                </div>
            </div>
            <div className="mt-20 flex w-[80%] flex-col items-center gap-3 md:w-[640px] xl:w-[740px]">
                <div className="w-full">
                    <Image
                        src={getAssetUrl("/privacypack.png")}
                        alt="Example PrivacyPack showing switches to privacy-friendly apps"
                        width={906}
                        height={897}
                        sizes="(min-width: 1280px) 740px, (min-width: 768px) 640px, 80vw"
                        className="h-auto w-full rounded-3xl"
                        priority
                    />
                </div>
            </div>
            <div className="mt-24 flex flex-col items-center gap-3 text-sm">
                <div className="flex flex-row gap-5">
                    <Link
                        href="https://libraserver.site/privacy.html"
                        className="text-[#8a8a8a] underline underline-offset-4 hover:text-[#a8a8a8]"
                    >
                        Terms
                    </Link>
                </div>
                <p className="text-white/40">Copyright © 2026 Libra Server</p>
            </div>
        </div>
    );
}