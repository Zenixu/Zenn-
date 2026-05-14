import { cn } from "@/utils/cn";
import { motion } from "framer-motion";

interface SkeletonBlockProps {
  className?: string;
  animate?: boolean;
}

export function SkeletonBlock({ className, animate = true }: SkeletonBlockProps) {
  return (
    <motion.div
      className={cn(
        "bg-[#16162A] border-2 border-[#374151] relative overflow-hidden",
        className
      )}
      animate={animate ? { opacity: [0.4, 0.8, 0.4] } : undefined}
      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]" />
    </motion.div>
  );
}

export function PlaylistCardSkeleton() {
  return (
    <div className="border-3 border-[#374151] bg-[#0D0D1A] p-0 overflow-hidden">
      <SkeletonBlock className="aspect-square w-full" />
      <div className="p-4 space-y-3">
        <SkeletonBlock className="h-6 w-3/4" />
        <SkeletonBlock className="h-4 w-1/2" />
      </div>
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="border-3 border-[#374151] bg-[#0D0D1A] p-6">
      <div className="flex gap-6 items-start">
        <SkeletonBlock className="w-32 h-32 flex-shrink-0" />
        <div className="flex-1 space-y-4">
          <SkeletonBlock className="h-10 w-3/4" />
          <SkeletonBlock className="h-5 w-1/2" />
          <SkeletonBlock className="h-5 w-1/3" />
        </div>
      </div>
    </div>
  );
}

export function RecentTrackSkeleton() {
  return (
    <div className="flex-shrink-0 w-48 border-2 border-[#374151] bg-[#0D0D1A] p-0 overflow-hidden">
      <SkeletonBlock className="w-full aspect-square" />
      <div className="p-3 space-y-2">
        <SkeletonBlock className="h-4 w-full" />
        <SkeletonBlock className="h-3 w-2/3" />
      </div>
    </div>
  );
}
