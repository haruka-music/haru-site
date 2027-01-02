export default function Quantity({ value, onChange, name }) {
  return (
    <div className="qty">
      <button onClick={() => onChange(value - 1)} disabled={value <= 0} aria-label={`${name}を減らす`}>−</button>
      <span>{value}個</span>
      <button onClick={() => onChange(value + 1)} disabled={value >= 10} aria-label={`${name}を増やす`}>＋</button>
    </div>
  );
}
