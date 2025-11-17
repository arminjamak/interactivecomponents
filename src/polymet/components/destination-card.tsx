import React from "react";

/**
 * DestinationCard Component
 *
 * A card component that displays a travel destination with an image,
 * city name, and price. Includes an optional "Recommended" badge.
 *
 * @component
 * @example
 * ```tsx
 * <DestinationCard
 *   city="Sydney"
 *   price={801}
 *   imageUrl="https://example.com/sydney.jpg"
 *   isRecommended={true}
 *   onClick={() => console.log('Sydney clicked')}
 * />
 * ```
 */

export interface DestinationCardProps {
  /** City name */
  city: string;
  /** Price in currency units */
  price: number;
  /** URL for the destination image */
  imageUrl: string;
  /** Whether to show the "Recommended" badge */
  isRecommended?: boolean;
  /** Click handler for the card */
  onClick?: () => void;
  /** Currency symbol */
  currency?: string;
  /** Optional CSS classes */
  className?: string;
}

export function DestinationCard({
  city,
  price,
  imageUrl,
  isRecommended = false,
  onClick,
  currency = "$",
  className = "",
}: DestinationCardProps) {
  return (
    <button
      onClick={onClick}
      className={`relative w-full h-72 rounded-2xl overflow-hidden group cursor-pointer ${className}`}
    >
      {/* Background image */}
      <img
        src={imageUrl}
        alt={city}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      {/* Recommended badge */}
      {isRecommended && (
        <div
          className="absolute top-4 left-4 px-3 py-1 bg-blue-600/90 backdrop-blur-sm rounded-full"
          style={{ backgroundColor: "#FFFFFF33" }}
        >
          <span className="text-sm font-normal text-white">Recommended</span>
        </div>
      )}

      {/* City and price */}
      <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-2 pb-6">
        {/* City name - at left edge */}
        <h3 className="text-xl font-medium text-white text-left pl-6">
          {city}
        </h3>

        {/* From and price - horizontally aligned at bottom */}
        <div className="flex items-center justify-between px-6">
          <span className="text-sm font-normal text-white/80">From</span>

          <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-lg">
            <span className="text-base font-normal text-white">
              {currency}
              {price}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}

/**
 * DestinationCardGrid Component
 *
 * A horizontal scrollable grid of destination cards.
 */

export interface DestinationCardGridProps {
  /** Array of destination data */
  destinations: Array<{
    city: string;
    price: number;
    imageUrl: string;
    isRecommended?: boolean;
  }>;
  /** Click handler for destination cards */
  onDestinationClick?: (city: string) => void;
  /** Currency symbol */
  currency?: string;
  /** Optional CSS classes */
  className?: string;
}

export function DestinationCardGrid({
  destinations,
  onDestinationClick,
  currency = "$",
  className = "",
}: DestinationCardGridProps) {
  return (
    <div
      className={`flex gap-4 overflow-x-auto pb-2 pl-6 pr-6 scrollbar-hide ${className}`}
      style={{
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}
    >
      {destinations.map((destination, index) => (
        <div key={index} className="flex-shrink-0 w-56">
          <DestinationCard
            city={destination.city}
            price={destination.price}
            imageUrl={destination.imageUrl}
            isRecommended={destination.isRecommended}
            currency={currency}
            onClick={() => onDestinationClick?.(destination.city)}
          />
        </div>
      ))}
    </div>
  );
}
