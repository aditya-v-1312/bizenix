"use client";

import Link from "next/link";
import { trackEvent, type AnalyticsEventName } from "@/lib/analytics";

interface TrackedAnchorProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  eventName: AnalyticsEventName;
  eventParams?: Record<string, string | number | boolean | undefined>;
}

export function TrackedAnchor({
  eventName,
  eventParams,
  onClick,
  children,
  ...props
}: TrackedAnchorProps) {
  return (
    <a
      {...props}
      onClick={(e) => {
        trackEvent(eventName, eventParams);
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}

interface TrackedLinkProps extends React.ComponentProps<typeof Link> {
  eventName?: AnalyticsEventName;
  eventParams?: Record<string, string | number | boolean | undefined>;
}

export function TrackedLink({
  eventName = "cta_click",
  eventParams,
  onClick,
  children,
  ...props
}: TrackedLinkProps) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        trackEvent(eventName, eventParams);
        onClick?.(e);
      }}
    >
      {children}
    </Link>
  );
}
