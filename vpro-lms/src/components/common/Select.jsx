export default function Select({ value, onChange, options, label, className = '' }) {
  return (
    <select className={`input cursor-pointer ${className}`} value={value} onChange={(e) => onChange(e.target.value)} aria-label={label}>
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}
