"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";

import { useCreateProject } from "@/features/projects/api/use-create-project";

import { Button } from "@/components/ui/button";
import { CanvasSizeInput } from "./canvas-size-input";

const DPI = 96; // Standard DPI for screen display

export const Banner = () => {
  const router = useRouter();
  const mutation = useCreateProject();
  const [canvasWidth, setCanvasWidth] = useState(8.5);
  const [canvasHeight, setCanvasHeight] = useState(11);

  const handleSizeChange = (width: number, height: number) => {
    setCanvasWidth(width);
    setCanvasHeight(height);
  };

  const onClick = () => {
    // Convert inches to pixels
    const pixelWidth = Math.round(canvasWidth * DPI);
    const pixelHeight = Math.round(canvasHeight * DPI);

    mutation.mutate(
      {
        name: "Untitled project",
        json: "",
        width: pixelWidth,
        height: pixelHeight,
      },
      {
        onSuccess: ({ data }) => {
          router.push(`/editor/${data.id}`);
        },
      }
    );
  };

  return (
    <div
      className="text-white min-h-[380px] flex gap-x-10 p-12 items-center rounded-3xl"
      style={{
        background: "linear-gradient(135deg, #470364 0%, #6b0f99 100%)",
        boxShadow: "0 12px 32px rgba(71,3,100,0.25)",
      }}
    >
      <div className="rounded-full size-40 items-center justify-center bg-white/15 hidden md:flex backdrop-blur-sm shadow-xl">
        <div className="rounded-full size-32 flex items-center justify-center bg-white shadow-2xl">
          <Sparkles
            className="h-20 fill-[#470364]"
            style={{ color: "#470364" }}
          />
        </div>
      </div>
      <div className="flex flex-col flex-1">
        <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-3">
          Create Professional Designs with Posh Print
        </h1>
        <p className="text-base md:text-lg mb-2 opacity-95 max-w-2xl leading-relaxed">
          Choose from our curated collection of professional templates for
          business cards, flyers, and brochures.
        </p>

        <CanvasSizeInput onSizeChange={handleSizeChange} />

        <Button
          disabled={mutation.isPending}
          onClick={onClick}
          className="w-[200px] bg-white hover:bg-gray-50 font-bold text-lg h-14 rounded-xl shadow-lg hover:shadow-xl transition-all mt-6 hover:scale-105"
          style={{ color: "#470364" }}
        >
          Start creating
          <ArrowRight className="size-6 ml-2" />
        </Button>
      </div>
    </div>
  );
};
