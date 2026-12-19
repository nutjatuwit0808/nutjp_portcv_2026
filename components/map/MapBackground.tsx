"use client";

import dynamic from "next/dynamic";

const CityScene = dynamic(() => import("@/components/map/CityScene"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-paper" />,
});

/** The city sits fixed behind the page; sections scroll over it. */
export function MapBackground() {
  return (
    <div className="fixed inset-0 z-0">
      <CityScene />
    </div>
  );
}
