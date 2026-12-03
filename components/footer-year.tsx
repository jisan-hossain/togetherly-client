"use client";

import { useEffect, useState } from "react";

/**
 * Rendered on the client only, so the build never freezes a "current year"
 * into the prerendered HTML.
 */
export function FooterYear() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => setYear(new Date().getFullYear()), []);

  return <>{year ?? ""}</>;
}
