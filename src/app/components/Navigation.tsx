export function Navigation({ onHomeClick }: { onHomeClick: () => void }) {
  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={onHomeClick}
          className="text-xl font-semibold text-gray-900 hover:text-blue-600 transition-colors"
        >
          Recruit-AI
        </button>
      </div>
    </nav>
  );
}
