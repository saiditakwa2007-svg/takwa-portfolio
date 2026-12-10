"use client";
import { useState } from "react";
import { Link2 } from "lucide-react";

export default function CopyLink() {
  const [label, setLabel] = useState("Copy portfolio link");
  const copy = () =>
    navigator.clipboard.writeText(location.origin)
      .then(() => setLabel("Link copied"))
      .catch(() => setLabel("Copy it from the address bar"));
  return <button onClick={copy} className="inline-flex items-center gap-2 hover:text-gold"><Link2 size={18} />{label}</button>;
}
