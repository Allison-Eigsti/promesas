import { useState, useEffect } from 'react'
import Producto from '../components/Producto'

export default function Productos() {
  const [ productos, setProductos ] = useState(null)

  useEffect(() => {
    const getProductos = async () => {
      try {
        let response = await fetch('https://fakestoreapi.com/products')
        let data = await response.json()
        setProductos( data )
        console.log(data)
      } catch (error) { console.log(error) }
    }

    getProductos()
  }, [])

  if (!productos) return <p>Loading...</p>

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-3xl font-bold tracking-tight text-gray-900">
          Productos
        </h1>

        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {productos.map((producto) => (
            <Producto key={producto.id} {...producto} />
          ))}
        </ul>
      </div>
    </div>
  )
}
