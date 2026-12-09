import { SearchX } from 'lucide-react';

export default function EmptyState({ icon: Icon = SearchX, title, message, action }) {
  return (
    <div className="card flex flex-col items-center px-6 py-14 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600"><Icon size={26} /></div>
      <h3 className="text-base font-semibold">{title}</h3>
      {message && <p className="muted mt-1 max-w-sm">{message}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
