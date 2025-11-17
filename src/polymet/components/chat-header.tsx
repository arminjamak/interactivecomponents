import React from "react";

/**
 * ChatHeader Component
 *
 * A header component for chat interfaces displaying an avatar and title.
 *
 * @component
 * @example
 * ```tsx
 * <ChatHeader
 *   title="TripTalk"
 *   avatarUrl="https://github.com/polymet-ai.png"
 * />
 * ```
 */

export interface ChatHeaderProps {
  /** The title text to display */
  title: string;
  /** URL for the avatar image */
  avatarUrl?: string;
  /** Optional CSS classes */
  className?: string;
}

export function ChatHeader({
  title,
  avatarUrl = "https://github.com/polymet-ai.png",
  className = "",
}: ChatHeaderProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="w-8 h-8 rounded-full border border-border overflow-hidden flex-shrink-0">
        <img
          src={avatarUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      <h3 className="text-base font-medium text-foreground">{title}</h3>
    </div>
  );
}
