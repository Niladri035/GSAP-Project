"use client";

import { useState } from "react";
import PageLoader from "@/components/PageLoader";

export default function LoaderWrapper() {
  const [loaderDone, setLoaderDone] = useState(false);

  if (loaderDone) return null;

  return <PageLoader onDone={() => setLoaderDone(true)} />;
}
