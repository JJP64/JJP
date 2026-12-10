// Skeleton of the design system (HMX-013): a grey placeholder with the shape of
// content that is still loading. The pulse stops for users who ask for less motion.

export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-lg bg-gray-200 motion-reduce:animate-none ${className}`.trim()}
    />
  );
}
