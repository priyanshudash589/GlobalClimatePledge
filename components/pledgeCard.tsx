interface PledgeCardProps {
  pledge: {
    name: string;
    message?: string;
    created_at: string;
    commitment?: string;
    location?: string;
  };
}

export default function PledgeCard({ pledge }: PledgeCardProps) {
  if (!pledge) return null;
  const formattedDate = new Date(pledge.created_at).toLocaleDateString();

  return (
    <div className="bg-white rounded-xl shadow-md p-5 border border-gray-100 hover:shadow-lg transition">
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-semibold text-lg">{pledge.name}</h2>
        <p className="text-sm text-gray-500">{formattedDate}</p>
      </div>
      {pledge.commitment && <p className="text-gray-700">{pledge.commitment}</p>}
      {pledge.message && (
        <p className="mt-2 text-gray-600 italic">“{pledge.message}”</p>
      )}
      {pledge.location && (
        <p className="mt-1 text-sm text-gray-400">📍 {pledge.location}</p>
      )}
    </div>
  );
}
