export default function SemaforoBadge({ porcentaje }) {
  if (porcentaje >= 70) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-800 border border-red-300">
        <span className="w-2 h-2 rounded-full bg-red-600"></span> Alta ({porcentaje}%)
      </span>
    );
  }
  if (porcentaje >= 40) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-300">
        <span className="w-2 h-2 rounded-full bg-amber-500"></span> Media ({porcentaje}%)
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
      <span className="w-2 h-2 rounded-full bg-emerald-600"></span> Baja ({porcentaje}%)
    </span>
  );
}