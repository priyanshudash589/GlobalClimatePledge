'use client';

import { useEffect, useState } from 'react';

export default function MetricsSection() {
  const [metrics, setMetrics] = useState({ students: 0, professionals: 0, others: 0 });

  useEffect(() => {
    const loadMetrics = async () => {
      const res = await fetch('/api/metrics');
      const data = await res.json();
      setMetrics(data);
    };
    loadMetrics();
  }, []);

  return (
    <section className="p-6 bg-gray-100 rounded-xl">
      <h2 className="text-xl font-bold mb-4">Live Pledge Stats</h2>
      <div className="grid grid-cols-3 gap-6 text-center">
        <div>
          <p className="text-3xl font-semibold text-green-700">{metrics.students}</p>
          <p>Students</p>
        </div>
        <div>
          <p className="text-3xl font-semibold text-blue-700">{metrics.professionals}</p>
          <p>Working Professionals</p>
        </div>
        <div>
          <p className="text-3xl font-semibold text-yellow-700">{metrics.others}</p>
          <p>Others</p>
        </div>
      </div>
    </section>
  );
}
