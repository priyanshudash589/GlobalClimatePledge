"use client";
import { useEffect, useState } from "react";
import PledgeCard from "@/components/pledgeCard";

export default function PledgeWall() {
  const [pledges, setPledges] = useState([]);

  useEffect(() => {
    const fetchPledges = async () => {
      const res = await fetch("/api/pledges");
      const data = await res.json();
      setPledges(data);
    };
    fetchPledges();
  }, []);

  return (
    <div className="p-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
      {pledges.map((pledge: any) => (
        <PledgeCard key={`${pledge.pledge_id}-${pledge.name}`} pledge={pledge} />
      ))}
    </div>
  );
}
