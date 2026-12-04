"use client";

import type { ComponentPropsWithoutRef } from "react";
import type { ClickEvent } from "../click-events";

type Props = Omit<ComponentPropsWithoutRef<"a">, "onClick" | "onAuxClick"> & { event: ClickEvent };

export default function TrackedLink({ event, ...props }: Props) {
  function record() {
    if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true || navigator.doNotTrack === "1") return;
    const body = new URLSearchParams({ event });
    if (navigator.sendBeacon?.("/api/click", body)) return;
    void fetch("/api/click", { method: "POST", body, keepalive: true, credentials: "omit" }).catch(() => {});
  }

  return <a {...props} onClick={record} onAuxClick={(e) => { if (e.button === 1) record(); }} />;
}
