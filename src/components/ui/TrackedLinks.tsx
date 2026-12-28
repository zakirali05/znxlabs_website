"use client";

import React from "react";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";
import { CONTACT_PHONE, CONTACT_PHONE_HREF, WHATSAPP_HREF } from "@/lib/site";

interface TrackedLinkProps {
  placement: string;
  className?: string;
  children?: React.ReactNode;
}

export function TrackedPhoneLink({
  placement,
  className,
  children,
}: TrackedLinkProps) {
  return (
    <a
      href={CONTACT_PHONE_HREF}
      onClick={() => trackPhoneClick(placement)}
      className={className}
    >
      {children ?? CONTACT_PHONE}
    </a>
  );
}

export function TrackedWhatsAppLink({
  placement,
  className,
  children,
}: TrackedLinkProps) {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(placement)}
      className={className}
    >
      {children ?? "Chat on WhatsApp"}
    </a>
  );
}
