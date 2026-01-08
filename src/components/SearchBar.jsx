export default function SearchBar({ value, onChange }) {
  return (
    <input
      className="search"
      type="text"
      placeholder="Search dish..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
