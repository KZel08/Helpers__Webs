// ─── AppHeader (Customer top navigation) ────────────────────────────────────
// Reusable top header for the customer-facing application.
// Shows the brand on the left, an optional location selector, and contextual
// actions (notifications + profile) on the right.
// Designed mobile-first, remains compact and unobtrusive.
// Content is constrained to a centered 1200px container to match the
// public landing page's content width.

import { Bell, User, MapPin, ChevronRight, Loader2 } from "lucide-react";
import { HelpersLogo } from "../brand/HelpersLogo";
import { useLocationContext } from "../../../contexts/LocationContext";

export interface AppHeaderProps {
  /** Optional notification button click handler. If omitted, the bell is hidden. */
  onNotificationsClick?: () => void;
  /** Optional profile button click handler. If omitted, the profile button is hidden. */
  onProfileClick?: () => void;
  /** Optional location chip click handler. When provided, a location control is rendered. */
  onLocationClick?: () => void;
  /** Optional right-side custom node. Rendered before the icon buttons. */
  rightSlot?: React.ReactNode;
  /** Optional additional className. */
  className?: string;
  /** Hide the wordmark text (logo only). */
  compact?: boolean;
}

function formatLocationLabel(location: ReturnType<typeof useLocationContext>["location"]): string {
  if (!location) return "Choose location";
  if (location.city && location.state) return `${location.city}, ${location.state}`;
  if (location.city) return location.city;
  return location.label || "Choose location";
}

export function AppHeader({
  onNotificationsClick,
  onProfileClick,
  onLocationClick,
  rightSlot,
  className = "",
  compact = false,
}: AppHeaderProps) {
  const { location, status: locationStatus } = useLocationContext();
  const locationLabel = formatLocationLabel(location);
  const isDetecting = locationStatus === "detecting";

  return (
    <header
      className={`shrink-0 w-full bg-background/90 backdrop-blur-sm border-b border-border z-30 ${className}`}
      style={{ WebkitBackdropFilter: "blur(8px)" }}
    >
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onProfileClick}
            className="flex items-center gap-2 active:scale-[0.98] transition-transform shrink-0"
            aria-label="Helpers home"
          >
            <HelpersLogo size={32} showText={!compact} />
          </button>

          {onLocationClick && (
            <button
              type="button"
              onClick={onLocationClick}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 h-9 rounded-xl bg-muted text-muted-foreground text-xs sm:text-sm font-medium hover:bg-primary-soft transition-colors shrink-0 min-w-0"
              aria-label="Change location"
            >
              {isDetecting ? (
                <Loader2 size={14} className="text-primary shrink-0 animate-spin" />
              ) : (
                <MapPin size={14} className="text-primary shrink-0" />
              )}
              <span className="truncate max-w-[140px] lg:max-w-[180px]">{locationLabel}</span>
              <ChevronRight size={12} className="rotate-90 shrink-0" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          {rightSlot}
          {onNotificationsClick && (
            <button
              type="button"
              onClick={onNotificationsClick}
              aria-label="Notifications"
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center active:scale-90 transition-transform hover:bg-primary-soft"
            >
              <Bell size={18} className="text-foreground" />
            </button>
          )}
          {onProfileClick && (
            <button
              type="button"
              onClick={onProfileClick}
              aria-label="Open profile"
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center active:scale-90 transition-transform hover:bg-primary-soft"
            >
              <User size={18} className="text-foreground" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export default AppHeader;
