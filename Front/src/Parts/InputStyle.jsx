export function INPUT({ type, placeholder, onChange, value, req, id }) {
  return (
    <input type={type} placeholder={placeholder} onChange={onChange}
      value={value} required={req} id={id}
      className="px-3.5 py-2.5 rounded-[10px] border border-gray-200 bg-gray-50
        text-sm focus:outline-none focus:border-blue-400 focus:ring-2
        focus:ring-blue-100 focus:bg-white transition-all placeholder-gray-300" />
  );
}

export function LABEL({ lblFor, lblName }) {
  return (
    <label htmlFor={lblFor}
      className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
      {lblName}
    </label>
  );
}

export function BUTTON({ btnName, onClick }) {
  return (
    <button onClick={onClick}
      className="w-full py-3 rounded-[11px] text-white text-sm font-semibold
        cursor-pointer transition-all active:scale-[0.985] hover:opacity-90"
      style={{ background: 'linear-gradient(135deg, #5b8dee 0%, #9b59f5 100%)' }}>
      {btnName}
    </button>
  );
}