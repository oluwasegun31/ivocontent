import React from "react";
import { motion } from "motion/react";

interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ index, title, subtitle }: SectionHeaderProps) {
  return (
    <div id={`sec-header-${index}`} className="flex flex-col gap-2 mb-12 select-none">
      <div className="flex items-center gap-2">
        <span className="font-mono text-[10px] tracking-widest text-terracotta font-medium uppercase">
          [{index}]
        </span>
        <div className="h-[1px] w-8 bg-copper-gold/35" />
      </div>
      <h2 className="font-display text-2xl md:text-4xl text-charcoal-dark tracking-tight leading-none uppercase">
        {title}
      </h2>
      {subtitle && (
        <p className="font-sans text-xs md:text-sm text-charcoal-dark/50 tracking-wider max-w-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
