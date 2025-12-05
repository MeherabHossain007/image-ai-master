"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { Crown } from "lucide-react";

interface TemplateCardProps {
  imageSrc: string;
  title: string;
  width: number;
  height: number;
  isPro: boolean | null;
  onClick: () => void;
  disabled?: boolean;
}

export const TemplateCard = ({
  imageSrc,
  title,
  width,
  height,
  isPro,
  onClick,
  disabled,
}: TemplateCardProps) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "group relative w-full rounded-2xl overflow-hidden bg-white transition-all duration-300",
        "hover:shadow-2xl hover:-translate-y-1",
        "border-2 border-gray-100 hover:border-[#470364]",
        disabled &&
          "opacity-50 cursor-not-allowed hover:shadow-none hover:translate-y-0"
      )}
      style={{
        aspectRatio: `${width}/${height}`,
      }}
    >
      {/* Template Preview Image */}
      <div className="relative w-full h-full">
        <Image src={imageSrc} alt={title} fill className="object-cover" />

        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Pro Badge */}
        {isPro && (
          <div className="absolute top-3 right-3 bg-gradient-to-r from-amber-400 to-amber-600 text-white px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
            <Crown className="size-4 fill-white" />
            <span className="text-xs font-bold">PRO</span>
          </div>
        )}

        {/* Title and Dimensions */}
        <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="text-white font-bold text-lg mb-1 drop-shadow-lg">
            {title}
          </h3>
          <p className="text-white/90 text-sm drop-shadow-lg">
            {width / 96}&quot; × {height / 96}&quot;
          </p>
        </div>
      </div>
    </button>
  );
};
