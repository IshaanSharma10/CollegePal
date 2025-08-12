import { cn } from "@/lib/utils"

interface LoadingSkeletonProps {
  className?: string
  variant?: "default" | "card" | "avatar" | "text" | "button"
}

export function LoadingSkeleton({ className, variant = "default" }: LoadingSkeletonProps) {
  const baseClasses = "animate-shimmer bg-gradient-to-r from-muted via-muted/50 to-muted bg-[length:200%_100%] rounded-md"
  
  const variants = {
    default: "h-4 w-full",
    card: "h-32 w-full",
    avatar: "h-10 w-10 rounded-full",
    text: "h-3 w-3/4",
    button: "h-9 w-20"
  }

  return (
    <div
      className={cn(
        baseClasses,
        variants[variant],
        className
      )}
    />
  )
}

interface PostCardSkeletonProps {
  className?: string
}

export function PostCardSkeleton({ className }: PostCardSkeletonProps) {
  return (
    <div className={cn("bg-gradient-card border-0 shadow-card rounded-lg p-6 space-y-4 animate-fade-in", className)}>
      <div className="flex items-start space-x-3">
        <LoadingSkeleton variant="avatar" />
        <div className="flex-1 space-y-2">
          <LoadingSkeleton className="h-4 w-32" />
          <LoadingSkeleton className="h-3 w-24" />
        </div>
        <LoadingSkeleton className="h-3 w-12" />
      </div>
      
      <div className="space-y-2">
        <LoadingSkeleton className="h-4 w-full" />
        <LoadingSkeleton className="h-4 w-4/5" />
        <LoadingSkeleton className="h-4 w-3/5" />
      </div>
      
      <div className="flex items-center justify-between pt-2">
        <div className="flex space-x-4">
          <LoadingSkeleton variant="button" />
          <LoadingSkeleton variant="button" />
        </div>
        <LoadingSkeleton className="h-8 w-8" />
      </div>
    </div>
  )
}

interface FeedSkeletonProps {
  count?: number
}

export function FeedSkeleton({ count = 5 }: FeedSkeletonProps) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <PostCardSkeleton key={i} className={`animation-delay-${i * 100}`} />
      ))}
    </div>
  )
}