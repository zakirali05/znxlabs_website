"use client";

import { useCallback, useEffect, useRef } from "react";
import Script from "next/script";

const BOTPRESS_BASE_URL = "https://vdk-viber-runtime-prod.bot.botpress.host";
const BOTPRESS_BOT_ID = "4b105d32-58b1-4a8f-8710-3eb374aa31f6";
const BOTPRESS_CSS_URL = `${BOTPRESS_BASE_URL}/edge/webchat.css`;
const BOTPRESS_SCRIPT_URL = `${BOTPRESS_BASE_URL}/edge/webchat.js`;
const BOTPRESS_CONFIG_URL = `${BOTPRESS_BASE_URL}/edge/bots/${BOTPRESS_BOT_ID}/config`;

interface VdkEdgeWebchatApi {
  mount: (config: Record<string, unknown>) => void;
}

declare global {
  interface Window {
    VdkEdgeWebchat?: VdkEdgeWebchatApi;
    __znxBotpressMounted?: boolean;
  }
}

export function BotpressWebchat() {
  const isMountingRef = useRef(false);

  const mountBotpress = useCallback(async () => {
    if (
      typeof window === "undefined" ||
      window.__znxBotpressMounted ||
      isMountingRef.current
    ) {
      return;
    }

    const webchatApi = window.VdkEdgeWebchat;
    if (!webchatApi || typeof webchatApi.mount !== "function") {
      return;
    }

    isMountingRef.current = true;

    try {
      const res = await fetch(BOTPRESS_CONFIG_URL);
      if (!res.ok) {
        throw new Error(`Botpress config returned HTTP ${res.status}`);
      }

      const data = (await res.json()) as {
        webchat?: Record<string, unknown>;
      };

      if (window.__znxBotpressMounted) {
        return;
      }

      window.__znxBotpressMounted = true;
      webchatApi.mount({
        ...(data.webchat ?? {}),
        mode: "bubble",
        baseUrl: BOTPRESS_BASE_URL,
        botId: BOTPRESS_BOT_ID,
      });
    } catch (error) {
      console.error("Failed to initialize Botpress webchat:", error);
    } finally {
      isMountingRef.current = false;
    }
  }, []);

  useEffect(() => {
    mountBotpress();
  }, [mountBotpress]);

  return (
    <>
      <link rel="stylesheet" href={BOTPRESS_CSS_URL} precedence="default" />
      <Script
        id="botpress-webchat-js"
        src={BOTPRESS_SCRIPT_URL}
        strategy="afterInteractive"
        onReady={() => {
          void mountBotpress();
        }}
      />
    </>
  );
}
