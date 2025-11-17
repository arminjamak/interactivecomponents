import React from "react";

/**
 * LinkCard Component
 *
 * A card component that displays a preview of an external link with thumbnail,
 * title, and URL. Includes visual indicators for external links.
 *
 * @component
 * @example
 * ```tsx
 * <LinkCard
 *   title="Baggage Allowance"
 *   url="qatarairways.com"
 *   thumbnailUrl="https://example.com/image.jpg"
 *   onClick={() => window.open('https://qatarairways.com', '_blank')}
 * />
 * ```
 */

export interface LinkCardProps {
  /** The title of the linked content */
  title: string;
  /** The display URL (without protocol) */
  url: string;
  /** URL for the thumbnail image */
  thumbnailUrl: string;
  /** Click handler for the card */
  onClick?: () => void;
  /** Optional CSS classes */
  className?: string;
}

export function LinkCard({
  title,
  url,
  thumbnailUrl,
  onClick,
  className = "",
}: LinkCardProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-4 p-4 bg-card rounded-lg border border-border hover:bg-accent transition-all text-left ${className}`}
      style={{
        borderRadius: "1rem",
        paddingTop: "8px",
        paddingRight: "16px",
        paddingBottom: "8px",
        paddingLeft: "8px",
      }}
    >
      <div className="w-20 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
        <img
          src={thumbnailUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="text-base font-medium text-foreground mb-1 truncate">
          {title}
        </h4>
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-3 h-3"
          >
            <path
              d="M11.5 7.97C11.3674 7.97 11.2402 8.02268 11.1464 8.11645C11.0527 8.21021 11 8.33739 11 8.47L10.98 11L1 10.98L1.02 1H3.55C3.68261 1 3.80979 0.947322 3.90355 0.853553C3.99732 0.759785 4.05 0.632608 4.05 0.5C4.05 0.367392 3.99732 0.240215 3.90355 0.146447C3.80979 0.0526784 3.68261 0 3.55 0H1.02C0.749803 0.00105341 0.490974 0.108856 0.299915 0.299915C0.108856 0.490974 0.00105341 0.749803 0 1.02V10.98C0.00105341 11.2502 0.108856 11.509 0.299915 11.7001C0.490974 11.8911 0.749803 11.9989 1.02 12H10.98C11.2502 11.9989 11.509 11.8911 11.7001 11.7001C11.8911 11.509 11.9989 11.2502 12 10.98V8.47C12 8.33739 11.9473 8.21021 11.8536 8.11645C11.7598 8.02268 11.6326 7.97 11.5 7.97Z"
              fill="currentColor"
            />

            <path
              d="M11.5 0H6.74C6.60739 0 6.48021 0.0526784 6.38645 0.146447C6.29268 0.240215 6.24 0.367392 6.24 0.5C6.24 0.632608 6.29268 0.759785 6.38645 0.853553C6.48021 0.947322 6.60739 1 6.74 1H10.29L5.64 5.65C5.59314 5.69648 5.55594 5.75178 5.53055 5.81271C5.50517 5.87364 5.4921 5.93899 5.4921 6.005C5.4921 6.07101 5.50517 6.13636 5.53055 6.19729C5.55594 6.25822 5.59314 6.31352 5.64 6.36C5.73232 6.45421 5.85812 6.50812 5.99 6.51C6.05544 6.5099 6.12019 6.49656 6.18034 6.47079C6.24049 6.44501 6.2948 6.40732 6.34 6.36L11 1.7V5.24C11 5.37261 11.0527 5.49979 11.1464 5.59355C11.2402 5.68732 11.3674 5.74 11.5 5.74C11.6326 5.74 11.7598 5.68732 11.8536 5.59355C11.9473 5.49979 12 5.37261 12 5.24V0.5C12 0.367392 11.9473 0.240215 11.8536 0.146447C11.7598 0.0526784 11.6326 0 11.5 0Z"
              fill="currentColor"
            />
          </svg>

          <span
            className="truncate"
            style={{ paddingRight: "2px", paddingLeft: "2px" }}
          >
            {url}
          </span>
        </div>
      </div>

      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-6 h-6 flex-shrink-0 text-muted-foreground mr-4"
      >
        <path
          d="M19 12.501H5C4.86739 12.501 4.74025 12.4484 4.64648 12.3546C4.55272 12.2608 4.5 12.1336 4.5 12.001C4.5 11.8684 4.55272 11.7412 4.64648 11.6475C4.74025 11.5537 4.86739 11.501 5 11.501H19C19.1326 11.501 19.2597 11.5537 19.3535 11.6475C19.4473 11.7412 19.5 11.8684 19.5 12.001C19.5 12.1336 19.4473 12.2608 19.3535 12.3546C19.2597 12.4484 19.1326 12.501 19 12.501Z"
          fill="currentColor"
        />

        <path
          d="M11.9999 19.501C11.901 19.501 11.8043 19.4717 11.7221 19.4166C11.6399 19.3616 11.5757 19.2835 11.5379 19.192C11.5001 19.1006 11.4903 19 11.5097 18.903C11.5291 18.806 11.5769 18.7169 11.6469 18.647L18.2929 12.001L11.6469 5.35402C11.5558 5.25972 11.5055 5.13344 11.5067 5.00234C11.5078 4.87124 11.5603 4.7458 11.653 4.6531C11.7457 4.56039 11.8712 4.50787 12.0023 4.50673C12.1334 4.50559 12.2596 4.55591 12.3539 4.64699L19.3535 11.6475C19.4473 11.7412 19.5 11.8684 19.5 12.001C19.5 12.1336 19.4473 12.2608 19.3535 12.3546L12.3539 19.354C12.3075 19.4006 12.2523 19.4376 12.1916 19.4628C12.1308 19.488 12.0657 19.501 11.9999 19.501Z"
          fill="currentColor"
        />
      </svg>
    </button>
  );
}
