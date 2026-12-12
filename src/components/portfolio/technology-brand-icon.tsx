"use client";

import { useState, type ComponentProps, type ReactNode } from "react";
import { BrandIcon } from "./brand-icon";

type Props = Omit<ComponentProps<typeof BrandIcon>, "onError"> & { fallback: ReactNode };

export function TechnologyBrandIcon({ fallback, ...props }: Props) {
  const [failed, setFailed] = useState(false);

  return failed ? fallback : <BrandIcon {...props} onError={() => setFailed(true)} />;
}
