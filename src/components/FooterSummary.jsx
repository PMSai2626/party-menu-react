export default function FooterSummary({ selected }) {
  return (
    <div className="footer">
      <div className="footer-left">
        <strong>{selected.length}</strong> dishes selected
      </div>
      <button>Review Order →</button>
    </div>
  );
}
