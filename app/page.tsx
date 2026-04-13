"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { startTransition, useEffect, useRef, useState } from "react";
import { AvatarStatic } from "@/components/avatar-static";
import { ChatInput } from "@/components/chat-input";
import { DockTabId, FloatingDock } from "@/components/floating-dock";
import { FluidBackground } from "@/components/fluid-background";
import { PortfolioPanels } from "@/components/portfolio-panels";

export default function Home() {
  const [activeTab, setActiveTab] = useState<DockTabId | null>(null);
  const hasMountedRef = useRef(false);
  const detailsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    detailsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [activeTab]);

  return (
    <main className="flex min-h-screen flex-col">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="relative flex min-h-screen flex-col items-center overflow-hidden px-4 pb-16 md:px-6 md:pb-24"
      >
        <FluidBackground />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex justify-center overflow-hidden">
          <div
            className="hidden bg-gradient-to-b from-neutral-500/10 to-neutral-500/0 bg-clip-text text-[9rem] leading-none font-black text-transparent select-none sm:block lg:text-[15rem]"
            style={{ marginBottom: "-2.5rem" }}
          >
            YASEEN
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.04 }}
          className="z-[1] mb-8 mt-20 flex max-w-3xl flex-col items-center text-center md:mb-10"
        >
          <div className="rounded-2xl bg-white/35 p-3 shadow-lg backdrop-blur-lg">
            <Image
              src="/muhammed-yaseen-logo.svg"
              alt="Muhammed Yaseen logo"
              width={72}
              height={72}
              className="w-8 md:w-10"
              priority
            />
          </div>
          <h2 className="mt-4 text-xl font-semibold text-[#29354d] md:text-2xl">Hey, I&apos;m Muhammed Yaseen</h2>
          <h1 className="font-display text-4xl font-bold tracking-tight text-[#070d23] sm:text-5xl md:text-6xl lg:text-7xl">
            AI/ML Engineer
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            I build agentic AI systems, graph-grounded retrieval pipelines, and low-latency voice products that are meant to
            survive production constraints.
          </p>
        </motion.div>

        <AvatarStatic />

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut", delay: 0.12 }}
          className="z-10 mt-4 flex w-full flex-col items-center justify-center"
        >
          <ChatInput variant="hero" />
          <FloatingDock
            activeTab={activeTab}
            onTabChange={(tab) =>
              startTransition(() =>
                setActiveTab((prev) => (prev === tab ? null : tab))
              )
            }
            variant="hero"
          />
        </motion.div>

        {activeTab && (
          <div ref={detailsRef} className="z-10 mt-8 flex w-full justify-center">
            <PortfolioPanels activeTab={activeTab} />
          </div>
        )}
      </motion.div>
    </main>
  );
}
