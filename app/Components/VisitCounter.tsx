"use client";

import { EyeOpenIcon } from "@radix-ui/react-icons";
import { useEffect, useState } from "react";

// Eye icon with the number of visits. It counts this visit too, and stays
// hidden until the number arrives (or if no database is connected).
const VisitCounter = ({ className = "" }: { className?: string }) => {
  const [visits, setVisits] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/views", { method: "POST" })
      .then((response) => response.json())
      .then((data: { visits: number | null }) => setVisits(data.visits))
      .catch(() => {});
  }, []);

  if (visits === null) return null;

  return (
    <p
      className={`flex items-center gap-2 text-sm text-foreground/60 ${className}`}
      title="Visits to this site"
    >
      <EyeOpenIcon width="16" height="16" aria-hidden className="text-brand" />
      <span>
        {visits.toLocaleString("en-US")}{" "}
        {visits === 1 ? "visit" : "visits"}
      </span>
    </p>
  );
};

export default VisitCounter;
