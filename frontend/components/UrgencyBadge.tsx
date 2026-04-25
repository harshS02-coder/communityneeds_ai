interface UrgencyBadgeProps {
  score: number;
}

export default function UrgencyBadge({ score }: UrgencyBadgeProps) {
  let bgColor = 'bg-green-100 text-green-800';
  let label = 'Low';

  if (score >= 80) {
    bgColor = 'bg-red-100 text-red-800';
    label = 'Urgent';
  } else if (score >= 60) {
    bgColor = 'bg-orange-100 text-orange-800';
    label = 'High';
  } else if (score >= 40) {
    bgColor = 'bg-yellow-100 text-yellow-800';
    label = 'Medium';
  }

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${bgColor}`}>
      {label} ({score})
    </span>
  );
}
