"use client";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "@/lib/utils";

interface SliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  showValue?: boolean;
  className?: string;
  valueSuffix?: string;
}

export function Slider({
  value,
  onChange,
  min = 1,
  max = 5,
  step = 1,
  label,
  showValue = true,
  className,
  valueSuffix,
}: SliderProps) {
  return (
    <div className={cn("space-y-2", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between">
          {label && <span className="text-[12.5px] text-white/55 font-medium">{label}</span>}
          {showValue && (
            <span className="text-[12px] font-mono text-violet-300 tabular-nums">
              {value}
              {valueSuffix || (max === 5 ? "/5" : "")}
            </span>
          )}
        </div>
      )}
      <SliderPrimitive.Root
        value={[value]}
        onValueChange={([v]) => onChange(v)}
        min={min}
        max={max}
        step={step}
        className="relative flex items-center select-none touch-none w-full h-5"
      >
        <SliderPrimitive.Track className="bg-white/8 relative grow rounded-full h-[3px]">
          <SliderPrimitive.Range
            className="absolute rounded-full h-full"
            style={{ background: "linear-gradient(90deg, #60a5fa, #2563eb)" }}
          />
        </SliderPrimitive.Track>
        <SliderPrimitive.Thumb
          className="block w-[14px] h-[14px] bg-white rounded-full border-[2px] shadow-[0_2px_8px_rgba(0,0,0,0.5)] cursor-pointer transition-transform hover:scale-110 focus:outline-none focus:shadow-[0_0_0_3px_rgba(249,115,22,0.4)]"
          style={{ borderColor: "rgba(249,115,22,0.9)" }}
        />
      </SliderPrimitive.Root>
    </div>
  );
}
