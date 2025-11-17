import React from "react";

/**
 * MembershipCard Component
 *
 * Displays a user's loyalty program membership status including their name,
 * membership tier, ID, and points balances (Avios and Qpoints).
 *
 * @component
 * @example
 * ```tsx
 * <MembershipCard
 *   name="David John Thomas"
 *   tier="Gold"
 *   memberId="543694078"
 *   avios={2500}
 *   qpoints={170}
 * />
 * ```
 */

export interface MembershipCardProps {
  /** Member's full name */
  name: string;
  /** Membership tier (e.g., Gold, Silver, Platinum) */
  tier: string;
  /** Membership ID number */
  memberId: string;
  /** Avios points balance */
  avios: number;
  /** Qpoints balance */
  qpoints: number;
  /** Optional background image URL */
  backgroundImage?: string;
  /** Optional CSS classes */
  className?: string;
}

export function MembershipCard({
  name,
  tier,
  memberId,
  avios,
  qpoints,
  backgroundImage = "https://picsum.photos/seed/gold-card/800/400",
  className = "",
}: MembershipCardProps) {
  const formatNumber = (num: number) => {
    return num.toLocaleString();
  };

  return (
    <div
      className={`w-full max-w-lg bg-card rounded-3xl overflow-hidden border border-border ${className}`}
    >
      {/* Header with background */}
      <div className="relative h-44 px-5 py-5 flex items-end">
        <img
          src={backgroundImage}
          alt="Membership card background"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-br from-amber-700 via-amber-600 to-amber-800 opacity-90" />

        <div className="relative z-10 space-y-1">
          <h3 className="text-xl font-normal text-white">{name}</h3>
          <p className="text-lg font-normal text-white/90">
            {tier} | {memberId}
          </p>
        </div>
      </div>

      {/* Points section */}
      <div className="flex items-stretch divide-x divide-border">
        <div className="flex-1 px-7 py-7">
          <p className="text-sm font-normal text-muted-foreground mb-1">
            Avios
          </p>
          <p className="text-5xl font-light text-foreground">
            {formatNumber(avios)}
          </p>
        </div>

        <div className="flex-1 px-7 py-7 text-right">
          <p className="text-sm font-normal text-muted-foreground mb-1">
            Qpoints
          </p>
          <p className="text-5xl font-light text-foreground">
            {formatNumber(qpoints)}
          </p>
        </div>
      </div>
    </div>
  );
}
