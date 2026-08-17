export default function Pokemon({ name, image, abilities }) {
  return (
    <li className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      
      <div className="flex h-64 items-center justify-center bg-gray-50 p-6">
        <img
          src={image}
          alt={name}
          className="h-40 w-40 object-contain transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      <div className="flex flex-1 flex-col px-6 py-5">
        <h2 className="mb-4 text-xl font-semibold capitalize tracking-tight text-gray-900">
          {name}
        </h2>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Abilities
          </p>

          <ul className="flex flex-wrap gap-2">
            {abilities.map((ability) => (
              <li
                key={ability.ability.name}
                className="rounded-full bg-gray-100 px-3 py-1 text-sm capitalize text-gray-600"
              >
                {ability.ability.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  )
}