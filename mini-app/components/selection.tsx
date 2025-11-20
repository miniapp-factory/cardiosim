"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Selection() {
  const [topic, setTopic] = useState<string | null>(null);

  const handleClick = (t: string) => {
    setTopic(t);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-xl font-semibold">Choose a topic</h2>
      <div className="flex gap-2">
        <Button variant="outline" onClick={() => handleClick("Anatomy")}>Anatomy</Button>
        <Button variant="outline" onClick={() => handleClick("Physiology")}>Physiology</Button>
        <Button variant="outline" onClick={() => handleClick("Electrophysiology")}>Electrophysiology</Button>
      </div>
      {topic && (
        <p className="mt-4 text-lg">You selected: {topic}</p>
      )}
    </div>
  );
}
