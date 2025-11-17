import React from "react";

/**
 * ChatMessage Component
 *
 * Displays a chat message with optional sections and formatting.
 * Supports headings, paragraphs, and lists.
 *
 * @component
 * @example
 * ```tsx
 * <ChatMessage>
 *   <p>You can carry hand baggage and personal items on Qatar Airways flights.</p>
 * </ChatMessage>
 * ```
 */

export interface ChatMessageProps {
  /** Message content */
  children: React.ReactNode;
  /** Optional CSS classes */
  className?: string;
}

export function ChatMessage({ children, className = "" }: ChatMessageProps) {
  return (
    <div className={`text-base text-foreground space-y-4 ${className}`}>
      {children}
    </div>
  );
}

/**
 * ChatMessageSection Component
 *
 * A section within a chat message with a heading.
 */

export interface ChatMessageSectionProps {
  /** Section heading */
  heading: string;
  /** Section content */
  children: React.ReactNode;
  /** Optional CSS classes */
  className?: string;
}

export function ChatMessageSection({
  heading,
  children,
  className = "",
}: ChatMessageSectionProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      <h4 className="text-lg font-normal text-foreground">{heading}</h4>
      <div className="text-base text-foreground">{children}</div>
    </div>
  );
}

/**
 * ChatMessageList Component
 *
 * A bulleted list within a chat message.
 */

export interface ChatMessageListProps {
  /** List items */
  items: string[];
  /** Optional CSS classes */
  className?: string;
}

export function ChatMessageList({
  items,
  className = "",
}: ChatMessageListProps) {
  return (
    <ul className={`space-y-1 text-base text-foreground ${className}`}>
      {items.map((item, index) => (
        <li
          key={index}
          className="flex items-start gap-2"
          style={{ marginTop: "8px", marginBottom: "8px" }}
        >
          <span className="mt-2 w-1 h-1 rounded-full bg-foreground flex-shrink-0" />

          <span style={{ marginTop: "0px" }}>{item}</span>
        </li>
      ))}
    </ul>
  );
}
