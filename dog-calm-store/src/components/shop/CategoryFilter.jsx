import { CATEGORIES } from '../../data/products'

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map(({ id, label }) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap ${
            active === id
              ? 'bg-neutral-900 text-white'
              : 'bg-white border border-neutral-200 text-neutral-500 hover:border-neutral-400 hover:text-neutral-900'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
