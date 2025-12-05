"use client";

import { useState } from "react";
import { Ruler } from "lucide-react";

interface CanvasSizeInputProps {
  onSizeChange: (width: number, height: number) => void;
}

const PRESETS = [
  { name: "Business Card", width: 3.5, height: 2 },
  { name: "Flyer", width: 8.5, height: 11 },
  { name: "Brochure", width: 8.5, height: 11 },
  { name: "Postcard", width: 6, height: 4 },
  { name: "Letter", width: 8.5, height: 11 },
];

export const CanvasSizeInput = ({ onSizeChange }: CanvasSizeInputProps) => {
  const [width, setWidth] = useState("8.5");
  const [height, setHeight] = useState("11");
  const [errors, setErrors] = useState({ width: "", height: "" });

  const validateInput = (value: string, type: "width" | "height") => {
    const num = parseFloat(value);
    if (!value || isNaN(num)) {
      return `${type === "width" ? "Width" : "Height"} is required`;
    }
    if (num <= 0) {
      return `${type === "width" ? "Width" : "Height"} must be greater than 0`;
    }
    if (num > 100) {
      return `${
        type === "width" ? "Width" : "Height"
      } must be 100 inches or less`;
    }
    if (num < 0.1) {
      return `${
        type === "width" ? "Width" : "Height"
      } must be at least 0.1 inches`;
    }
    return "";
  };

  const handleWidthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setWidth(value);
    const error = validateInput(value, "width");
    setErrors((prev) => ({ ...prev, width: error }));

    if (!error && !errors.height) {
      onSizeChange(parseFloat(value), parseFloat(height));
    }
  };

  const handleHeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setHeight(value);
    const error = validateInput(value, "height");
    setErrors((prev) => ({ ...prev, height: error }));

    if (!error && !errors.width) {
      onSizeChange(parseFloat(width), parseFloat(value));
    }
  };

  const handlePresetClick = (presetWidth: number, presetHeight: number) => {
    setWidth(presetWidth.toString());
    setHeight(presetHeight.toString());
    setErrors({ width: "", height: "" });
    onSizeChange(presetWidth, presetHeight);
  };

  return (
    <div className="space-y-4 mt-8">
      <div className="flex items-center gap-2.5 text-white">
        <Ruler className="size-5" />
        <label className="text-base font-semibold">
          Set Canvas Size (inches)
        </label>
      </div>

      <div className="flex gap-4 items-start">
        <div className="flex-1">
          <input
            type="number"
            id="canvasWidth"
            min="0.1"
            max="100"
            step="0.01"
            placeholder="Width (in)"
            value={width}
            onChange={handleWidthChange}
            className="w-full px-5 py-3.5 text-lg rounded-xl border-2 border-white/25 bg-white/15 backdrop-blur-md text-white placeholder-white/60 focus:outline-none focus:border-white/50 focus:bg-white/20 transition-all font-medium shadow-sm"
            aria-label="Canvas width in inches"
            required
          />
          {errors.width && (
            <p className="text-red-200 text-xs mt-1.5 font-medium">
              {errors.width}
            </p>
          )}
        </div>

        <div className="flex items-center text-white/70 font-bold text-2xl pt-2">
          ×
        </div>

        <div className="flex-1">
          <input
            type="number"
            id="canvasHeight"
            min="0.1"
            max="100"
            step="0.01"
            placeholder="Height (in)"
            value={height}
            onChange={handleHeightChange}
            className="w-full px-5 py-3.5 text-lg rounded-xl border-2 border-white/25 bg-white/15 backdrop-blur-md text-white placeholder-white/60 focus:outline-none focus:border-white/50 focus:bg-white/20 transition-all font-medium shadow-sm"
            aria-label="Canvas height in inches"
            required
          />
          {errors.height && (
            <p className="text-red-200 text-xs mt-1.5 font-medium">
              {errors.height}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {PRESETS.map((preset) => (
          <button
            key={preset.name}
            onClick={() => handlePresetClick(preset.width, preset.height)}
            className="px-4 py-2 text-sm font-semibold bg-white/15 hover:bg-white/30 text-white rounded-lg transition-all backdrop-blur-md border border-white/20 hover:border-white/40 shadow-sm hover:shadow-md hover:scale-105"
          >
            {preset.name} ({preset.width}&quot; × {preset.height}&quot;)
          </button>
        ))}
      </div>
    </div>
  );
};
