export default function Producto({ id, title, price, category, image }) {
  return (
    <li className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      
      <div className="flex h-64 items-center justify-center bg-white p-8">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col px-6 py-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-500">
          {category}
        </p>

        <h2 className="line-clamp-2 text-lg font-semibold leading-snug text-gray-900">
          {title}
        </h2>

        <div className="mt-auto pt-5">
          <p className="text-xl font-bold text-gray-900">
            ${price.toFixed(2)}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            Product #{id}
          </p>
        </div>
      </div>
    </li>
  )
}