import { cn } from "@/lib/utils"

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg"
  className?: string
}

export function LoadingSpinner({ size = "md", className }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-8 h-8"
  }

  return (
    <div className={cn("animate-spin", sizeClasses[size], className)}>
      <svg 
        className="w-full h-full" 
        viewBox="0 0 24 24" 
        fill="none"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="m4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 0 1 4 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    </div>
  )
}

interface LoadingDotsProps {
  className?: string
}

export function LoadingDots({ className }: LoadingDotsProps) {
  return (
    <div className={cn("flex space-x-1", className)}>
      <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
      <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
      <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
    </div>
  )
}

interface PulseLoaderProps {
  className?: string
  size?: "sm" | "md" | "lg"
}

export function PulseLoader({ className, size = "md" }: PulseLoaderProps) {
  const sizeClasses = {
    sm: "w-3 h-3",
    md: "w-4 h-4", 
    lg: "w-6 h-6"
  }

  return (
    <div className={cn("flex space-x-2", className)}>
      <div className={cn("bg-primary rounded-full animate-pulse", sizeClasses[size])} style={{ animationDelay: "0ms" }} />
      <div className={cn("bg-primary rounded-full animate-pulse", sizeClasses[size])} style={{ animationDelay: "200ms" }} />
      <div className={cn("bg-primary rounded-full animate-pulse", sizeClasses[size])} style={{ animationDelay: "400ms" }} />
    </div>
  )
}