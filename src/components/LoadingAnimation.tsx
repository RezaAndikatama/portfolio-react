import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Progress } from "./ui/8bit-progress";

const DEFAULT_TIPS = ["Starting engine...", "Loading projects & case studies...", "All test cases: PASSED!", "Rendering interface...", "System ready. Welcome to Reza's Portfolio!"];

export interface LoadingScreenProps extends React.ComponentProps<"div"> {
  title?: string;
  tips?: string[];
  progress?: number;
  showPercentage?: boolean;
  tipInterval?: number;
  autoProgress?: boolean;
  autoProgressDuration?: number;
}

export const KineticTypographyLoader = ({ className, title = "LOADING", tips = DEFAULT_TIPS, progress = 0, showPercentage = true, tipInterval = 1200, autoProgress = true, autoProgressDuration = 2500, ...props }: LoadingScreenProps) => {
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [internalProgress, setInternalProgress] = useState(autoProgress ? 0 : progress);

  useEffect(() => {
    if (!autoProgress) {
      setInternalProgress(progress);
      return;
    }

    setInternalProgress(0);
    const step = 5;
    const steps = 100 / step;
    const intervalTime = autoProgressDuration / steps;

    const timer = setInterval(() => {
      setInternalProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [autoProgress, autoProgressDuration, progress]);

  useEffect(() => {
    if (tips.length === 0) return;

    const tipTimer = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % tips.length);
    }, tipInterval);

    return () => clearInterval(tipTimer);
  }, [tips, tipInterval]);

  const displayProgress = autoProgress ? internalProgress : progress;

  return (
    <div className={cn("w-full max-w-lg px-6 flex flex-col items-center justify-center gap-6", className)} {...props}>
      {/* Title */}
      <h2 className={cn("retro text-lg md:text-2xl text-center text-gray-900 dark:text-white tracking-wider", "animate-pulse")}>{title}</h2>

      {/* Progress section */}
      <div className="w-full max-w-md space-y-3">
        {showPercentage && (
          <div className="flex justify-between items-center">
            <span className="retro text-[10px] text-primary">SYSTEM BOOT</span>
            <span className="retro text-xs text-gray-600 dark:text-gray-400">{Math.round(displayProgress)}%</span>
          </div>
        )}
        <Progress value={displayProgress} variant="retro" progressBg="bg-primary" className="h-5" />
      </div>

      {/* Tips section */}
      {tips.length > 0 && (
        <div className="w-full max-w-md min-h-14 flex items-center justify-center">
          <p className="retro text-[10px] md:text-xs text-center text-gray-500 dark:text-gray-400 leading-relaxed">{tips[currentTipIndex]}</p>
        </div>
      )}
    </div>
  );
};

export default KineticTypographyLoader;
