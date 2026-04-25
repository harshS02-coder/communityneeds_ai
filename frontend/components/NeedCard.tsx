interface NeedCardProps {
  id: string;
  title: string;
  description: string;
  urgency: number;
  location: string;
  volunteers?: number;
  onClick?: () => void;
}

export default function NeedCard({
  id,
  title,
  description,
  urgency,
  location,
  volunteers,
  onClick,
}: NeedCardProps) {
  let urgencyColor = 'text-green-600';
  if (urgency >= 80) urgencyColor = 'text-red-600';
  else if (urgency >= 60) urgencyColor = 'text-orange-600';
  else if (urgency >= 40) urgencyColor = 'text-yellow-600';

  return (
    <div
      className="card hover:shadow-lg transition cursor-pointer"
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-lg text-gray-900">{title}</h3>
        <span className={`text-sm font-bold ${urgencyColor}`}>
          {urgency}%
        </span>
      </div>
      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{description}</p>
      <div className="flex justify-between items-center text-xs text-gray-500">
        <span>📍 {location}</span>
        {volunteers && <span>👥 {volunteers} volunteers</span>}
      </div>
    </div>
  );
}
