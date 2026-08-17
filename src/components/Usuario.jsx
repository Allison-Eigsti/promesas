export default function User({ first, last, country, image }) {
  return (
    <li className="group w-full max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-64 items-center justify-center bg-gray-50 p-6">
        <img
          src={image}
          alt={`${first} ${last}`}
          className="h-40 w-40 rounded-full object-cover shadow-md transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="px-6 py-5">
        <h2 className="text-xl font-semibold tracking-tight text-gray-900">
          {first} {last}
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          From <span className="font-medium text-gray-700">{country}</span>
        </p>
      </div>
    </li>
  );
}
