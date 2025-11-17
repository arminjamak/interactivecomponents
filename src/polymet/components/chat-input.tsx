import React, { useState } from "react";
import { SendIcon } from "lucide-react";

/**
 * ChatInput Component
 *
 * An input field for chat messages with optional action buttons for camera
 * and location features. Includes a disclaimer text below the input.
 *
 * @component
 * @example
 * ```tsx
 * <ChatInput
 *   placeholder="Ask me anything about baggage"
 *   onSend={(message) => console.log('Sent:', message)}
 *   onCameraClick={() => console.log('Camera clicked')}
 *   onLocationClick={() => console.log('Location clicked')}
 * />
 * ```
 */

export interface ChatInputProps {
  /** Placeholder text for the input */
  placeholder?: string;
  /** Callback when message is sent */
  onSend?: (message: string) => void;
  /** Callback when camera button is clicked */
  onCameraClick?: () => void;
  /** Callback when location button is clicked */
  onLocationClick?: () => void;
  /** Whether to show the camera button */
  showCamera?: boolean;
  /** Whether to show the location button */
  showLocation?: boolean;
  /** Whether to show the disclaimer text */
  showDisclaimer?: boolean;
  /** Custom disclaimer text */
  disclaimerText?: string;
  /** Whether the input is disabled */
  disabled?: boolean;
  /** Optional CSS classes */
  className?: string;
}

export function ChatInput({
  placeholder = "Ask me anything...",
  onSend,
  onCameraClick,
  onLocationClick,
  showCamera = true,
  showLocation = true,
  showDisclaimer = true,
  disclaimerText = "This is an AI-powered experience. Some information may be incorrect.",
  disabled = false,
  className = "",
}: ChatInputProps) {
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSend?.(message);
      setMessage("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex items-center gap-6 px-6 py-6 bg-card rounded-[20px] border border-border shadow-md">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            className="flex-1 bg-transparent text-base text-foreground placeholder:text-muted-foreground outline-none border-none focus:outline-none focus:ring-0 focus:border-none disabled:opacity-50"
          />

          <div className="flex items-center gap-3">
            {showCamera && (
              <button
                type="button"
                onClick={onCameraClick}
                disabled={disabled}
                className="w-6 h-6 text-foreground hover:text-primary transition-colors disabled:opacity-50"
                aria-label="Camera"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                >
                  <path
                    d="M20.586 6.00002H17.043L15.282 3.21302C15.2368 3.14181 15.1743 3.08319 15.1003 3.04263C15.0264 3.00206 14.9434 2.98087 14.859 2.98102H9.133C9.04865 2.98087 8.96563 3.00206 8.89167 3.04263C8.81771 3.08319 8.75521 3.14181 8.71 3.21302L6.948 6.00002H3.406C2.77086 5.99842 2.16098 6.24865 1.71 6.69589C1.25902 7.14312 1.0037 7.75089 1 8.38602V18.586C1.00318 19.222 1.25867 19.8308 1.71036 20.2785C2.16205 20.7263 2.773 20.9764 3.409 20.974H20.589C21.2248 20.9761 21.8355 20.7259 22.287 20.2782C22.7385 19.8304 22.9938 19.2218 22.997 18.586V8.38602C22.9933 7.75002 22.7373 7.14149 22.2852 6.69412C21.8332 6.24674 21.222 5.99709 20.586 6.00002ZM21.994 18.59C21.9908 18.9606 21.8408 19.3149 21.5769 19.575C21.313 19.8352 20.9566 19.9802 20.586 19.978H3.406C3.03521 19.9796 2.67894 19.8341 2.41534 19.5733C2.15175 19.3125 2.00238 18.9578 2 18.587V8.38602C2.0037 8.01611 2.15365 7.66269 2.4171 7.40299C2.68055 7.14329 3.03607 6.99841 3.406 7.00002H7.224C7.30818 7 7.391 6.97873 7.46477 6.93817C7.53854 6.89761 7.60088 6.83909 7.646 6.76802L9.408 3.98102H14.584L16.345 6.76502C16.3899 6.83679 16.4522 6.896 16.5262 6.9371C16.6002 6.9782 16.6834 6.99985 16.768 7.00002H20.586C20.9568 6.99789 21.3133 7.14294 21.5772 7.40334C21.8412 7.66375 21.9911 8.01824 21.994 8.38902V18.59Z"
                    fill="currentColor"
                  />

                  <path
                    d="M11.978 8.05702C10.993 8.05702 10.0301 8.34912 9.21116 8.89637C8.39218 9.44362 7.75388 10.2215 7.37698 11.1315C7.00009 12.0415 6.90153 13.0429 7.09376 14.0089C7.286 14.975 7.7604 15.8623 8.45696 16.5588C9.15353 17.2552 10.041 17.7294 11.0071 17.9215C11.9732 18.1135 12.9745 18.0147 13.8845 17.6377C14.7944 17.2606 15.5721 16.6221 16.1192 15.803C16.6663 14.9839 16.9582 14.021 16.958 13.036C16.9567 11.7157 16.4315 10.4499 15.4979 9.51644C14.5642 8.58296 13.2983 8.05808 11.978 8.05702ZM11.978 17.017C11.1909 17.017 10.4214 16.7836 9.76693 16.3463C9.11245 15.9091 8.60232 15.2875 8.30105 14.5603C7.99979 13.8331 7.92091 13.0329 8.0744 12.2609C8.22789 11.4889 8.60685 10.7797 9.16336 10.2231C9.71987 9.66643 10.4289 9.2873 11.2009 9.13362C11.9729 8.97993 12.7731 9.05861 13.5004 9.35969C14.2277 9.66078 14.8493 10.1707 15.2868 10.8251C15.7242 11.4795 15.9578 12.2489 15.958 13.036C15.9572 14.0914 15.5377 15.1034 14.7915 15.8498C14.0453 16.5962 13.0334 17.016 11.978 17.017Z"
                    fill="currentColor"
                  />
                </svg>
              </button>
            )}

            {showLocation && (
              <button
                type="button"
                onClick={onLocationClick}
                disabled={disabled}
                className="w-6 h-6 text-foreground hover:text-primary transition-colors disabled:opacity-50"
                aria-label="Location"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                >
                  <path
                    d="M20.0001 3.42297C20.0658 3.42286 20.1308 3.43569 20.1916 3.46074C20.2523 3.48579 20.3075 3.52257 20.3541 3.56897C20.4257 3.64109 20.4736 3.73332 20.4915 3.83337C20.5093 3.93341 20.4963 4.03653 20.4541 4.12897L13.1811 20.129C13.1372 20.2251 13.064 20.3048 12.972 20.3567C12.88 20.4087 12.7739 20.4301 12.6689 20.418C12.564 20.4059 12.4656 20.3609 12.3878 20.2894C12.31 20.2178 12.2569 20.1235 12.2361 20.02L10.8491 13.075L3.90006 11.685C3.79611 11.6645 3.70135 11.6115 3.62946 11.5337C3.55757 11.4559 3.51226 11.3572 3.50006 11.252C3.48806 11.1469 3.50966 11.0408 3.56177 10.9488C3.61387 10.8568 3.6938 10.7837 3.79006 10.74L19.7901 3.46897C19.8559 3.4386 19.9276 3.4229 20.0001 3.42297ZM12.9131 18.304L18.9931 4.92897L5.61806 11.008L11.3721 12.159C11.4688 12.1784 11.5576 12.2259 11.6274 12.2957C11.6971 12.3654 11.7447 12.4543 11.7641 12.551L12.9131 18.304Z"
                    fill="currentColor"
                  />
                </svg>
              </button>
            )}

            {message.trim() && (
              <button
                type="submit"
                disabled={disabled}
                className="w-6 h-6 text-primary hover:text-primary/80 transition-colors disabled:opacity-50"
                aria-label="Send"
              >
                <SendIcon className="w-6 h-6" />
              </button>
            )}
          </div>
        </div>
      </form>

      {showDisclaimer && (
        <p className="text-xs font-normal text-muted-foreground text-center px-2">
          {disclaimerText}
        </p>
      )}
    </div>
  );
}
