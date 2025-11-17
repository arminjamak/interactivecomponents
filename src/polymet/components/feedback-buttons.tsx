import React, { useState } from "react";

/**
 * FeedbackButtons Component
 *
 * A pair of buttons for providing positive or negative feedback.
 * Supports active states and callbacks for user interaction.
 *
 * @component
 * @example
 * ```tsx
 * <FeedbackButtons
 *   onLike={() => console.log('Liked')}
 *   onDislike={() => console.log('Disliked')}
 * />
 * ```
 */

export type FeedbackType = "like" | "dislike" | null;

export interface FeedbackButtonsProps {
  /** Callback when like button is clicked */
  onLike?: () => void;
  /** Callback when dislike button is clicked */
  onDislike?: () => void;
  /** Initial feedback state */
  initialFeedback?: FeedbackType;
  /** Whether buttons are disabled */
  disabled?: boolean;
  /** Optional CSS classes */
  className?: string;
}

export function FeedbackButtons({
  onLike,
  onDislike,
  initialFeedback = null,
  disabled = false,
  className = "",
}: FeedbackButtonsProps) {
  const [feedback, setFeedback] = useState<FeedbackType>(initialFeedback);

  const handleLike = () => {
    if (disabled) return;
    const newFeedback = feedback === "like" ? null : "like";
    setFeedback(newFeedback);
    if (newFeedback === "like") {
      onLike?.();
    }
  };

  const handleDislike = () => {
    if (disabled) return;
    const newFeedback = feedback === "dislike" ? null : "dislike";
    setFeedback(newFeedback);
    if (newFeedback === "dislike") {
      onDislike?.();
    }
  };

  return (
    <div className={`flex gap-0 ${className}`}>
      <button
        onClick={handleLike}
        disabled={disabled}
        className={`w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${
          feedback === "like"
            ? "bg-primary text-primary-foreground"
            : "bg-transparent hover:bg-accent text-foreground"
        } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
        aria-label="Like"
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
            d="M22.481 8.81299C22.2702 8.55833 22.0057 8.3534 21.7064 8.21286C21.4072 8.07231 21.0806 7.99963 20.75 7.99999H16.569C16.9428 6.93418 17.1803 5.82539 17.276 4.69999C17.4527 3.60037 17.1855 2.47558 16.533 1.57299C16.3546 1.38464 16.1383 1.23621 15.8984 1.13745C15.6584 1.03869 15.4003 0.991844 15.141 0.999991C13.824 0.999991 13.511 1.86499 13.303 2.75199C12.8579 4.82216 11.9123 6.75175 10.549 8.37199L7.249 10.617V10.25C7.249 10.1174 7.19632 9.99021 7.10255 9.89644C7.00879 9.80267 6.88161 9.74999 6.749 9.74999H2.5C2.10218 9.74999 1.72064 9.90803 1.43934 10.1893C1.15804 10.4706 1 10.8522 1 11.25V21.5C1 21.8978 1.15804 22.2793 1.43934 22.5606C1.72064 22.842 2.10218 23 2.5 23H6.75C6.88261 23 7.00979 22.9473 7.10355 22.8535C7.19732 22.7598 7.25 22.6326 7.25 22.5V21.536C9.27351 22.4407 11.4553 22.9381 13.671 23H18.781C19.3058 22.9997 19.8139 22.816 20.2176 22.4808C20.6214 22.1455 20.8953 21.6798 20.992 21.164L22.961 10.664C23.0223 10.3392 23.0111 10.0048 22.9281 9.68478C22.8452 9.36478 22.6925 9.06709 22.481 8.81299ZM6.25 22H2.5C2.36739 22 2.24021 21.9473 2.14645 21.8535C2.05268 21.7598 2 21.6326 2 21.5V11.25C2 11.1174 2.05268 10.9902 2.14645 10.8964C2.24021 10.8027 2.36739 10.75 2.5 10.75H6.25V22ZM21.978 10.48L20.007 20.98C19.9532 21.2661 19.8014 21.5245 19.5776 21.7107C19.3538 21.8969 19.0721 21.9992 18.781 22H13.671C11.4466 21.9213 9.2617 21.3894 7.25 20.437V11.826L11.183 9.13999C12.7347 7.3918 13.8015 5.26764 14.277 2.97899C14.484 2.09599 14.635 1.99999 15.141 1.99999C15.2643 1.99255 15.3877 2.01185 15.5028 2.05655C15.6179 2.10125 15.722 2.17031 15.808 2.25899C16.2482 2.97163 16.4148 3.81978 16.277 4.64599C16.1491 5.90326 15.8518 7.13745 15.393 8.31499C15.3628 8.39088 15.3516 8.47302 15.3605 8.55423C15.3693 8.63543 15.3979 8.71323 15.4438 8.78082C15.4897 8.8484 15.5514 8.90372 15.6236 8.94193C15.6958 8.98013 15.7763 9.00007 15.858 8.99999H20.75C20.9336 8.99991 21.115 9.04033 21.2813 9.11836C21.4475 9.19639 21.5945 9.31012 21.7118 9.45145C21.829 9.59277 21.9137 9.75822 21.9597 9.936C22.0057 10.1138 22.012 10.2995 21.978 10.48Z"
            fill="currentColor"
          />
        </svg>
      </button>

      <button
        onClick={handleDislike}
        disabled={disabled}
        className={`w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${
          feedback === "dislike"
            ? "bg-primary text-primary-foreground"
            : "bg-transparent hover:bg-accent text-foreground"
        } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
        aria-label="Dislike"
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
            d="M21.4999 1H17.2499C17.1173 1 16.9902 1.05268 16.8964 1.14645C16.8026 1.24021 16.7499 1.36739 16.7499 1.5V2.464C14.7266 1.55873 12.5447 1.06125 10.3289 1H5.21894C4.69413 1.00014 4.18587 1.18373 3.78212 1.519C3.37836 1.85428 3.10451 2.32015 3.00794 2.836L1.03894 13.336C0.978301 13.6609 0.989956 13.9952 1.07308 14.3151C1.15621 14.635 1.30876 14.9327 1.51991 15.187C1.73106 15.4413 1.99562 15.646 2.29479 15.7865C2.59397 15.927 2.92042 15.9999 3.25094 16H7.43094C7.05704 17.0658 6.81949 18.1746 6.72394 19.3C6.54722 20.3996 6.81447 21.5244 7.46694 22.427C7.64554 22.6151 7.86186 22.7634 8.10174 22.8622C8.34162 22.9609 8.59965 23.0079 8.85894 23C10.1769 23 10.4899 22.135 10.6969 21.249C11.1424 19.1786 12.0879 17.2488 13.4509 15.628L16.7509 13.382V13.75C16.7509 13.8826 16.8036 14.0098 16.8974 14.1036C16.9912 14.1973 17.1183 14.25 17.2509 14.25H21.4999C21.8978 14.25 22.2793 14.092 22.5606 13.8107C22.8419 13.5294 22.9999 13.1478 22.9999 12.75V2.5C22.9999 2.10218 22.8419 1.72064 22.5606 1.43934C22.2793 1.15804 21.8978 1 21.4999 1ZM12.8169 14.859C11.2662 16.6079 10.1996 18.7318 9.72294 21.02C9.51594 21.904 9.36494 22 8.85894 22C8.73566 22.0076 8.61219 21.9883 8.49705 21.9436C8.3819 21.8989 8.27782 21.8298 8.19194 21.741C7.75168 21.028 7.58504 20.1795 7.72294 19.353C7.85127 18.0958 8.14862 16.8617 8.60694 15.684C8.63696 15.6082 8.64797 15.5261 8.639 15.4451C8.63004 15.364 8.60138 15.2863 8.55553 15.2189C8.50967 15.1514 8.44801 15.0962 8.37592 15.0581C8.30383 15.0199 8.22351 15 8.14194 15H3.25094C3.06717 15.0001 2.88565 14.9596 2.71929 14.8816C2.55294 14.8035 2.40584 14.6897 2.28849 14.5482C2.17113 14.4068 2.0864 14.2413 2.04033 14.0634C1.99426 13.8855 1.98798 13.6996 2.02194 13.519L3.98994 3.019C4.04418 2.73266 4.19661 2.47421 4.42096 2.2882C4.6453 2.10218 4.92751 2.00026 5.21894 2H10.3289C12.5534 2.0784 14.7383 2.61027 16.7499 3.563V12.173L12.8169 14.859ZM21.9999 12.75C21.9999 12.8826 21.9473 13.0098 21.8535 13.1036C21.7597 13.1973 21.6326 13.25 21.4999 13.25H17.7499V2H21.4999C21.6326 2 21.7597 2.05268 21.8535 2.14645C21.9473 2.24021 21.9999 2.36739 21.9999 2.5V12.75Z"
            fill="currentColor"
          />
        </svg>
      </button>
    </div>
  );
}

/**
 * useFeedback Hook
 *
 * A custom hook for managing feedback state across multiple components.
 *
 * @example
 * ```tsx
 * const { feedback, handleLike, handleDislike, reset } = useFeedback({
 *   onFeedbackChange: (type) => console.log('Feedback:', type)
 * })
 * ```
 */

export interface UseFeedbackOptions {
  /** Callback when feedback changes */
  onFeedbackChange?: (feedback: FeedbackType) => void;
  /** Initial feedback state */
  initialFeedback?: FeedbackType;
}

export function useFeedback({
  onFeedbackChange,
  initialFeedback = null,
}: UseFeedbackOptions = {}) {
  const [feedback, setFeedback] = useState<FeedbackType>(initialFeedback);

  const handleLike = () => {
    const newFeedback = feedback === "like" ? null : "like";
    setFeedback(newFeedback);
    onFeedbackChange?.(newFeedback);
  };

  const handleDislike = () => {
    const newFeedback = feedback === "dislike" ? null : "dislike";
    setFeedback(newFeedback);
    onFeedbackChange?.(newFeedback);
  };

  const reset = () => {
    setFeedback(null);
    onFeedbackChange?.(null);
  };

  return {
    feedback,
    handleLike,
    handleDislike,
    reset,
  };
}
