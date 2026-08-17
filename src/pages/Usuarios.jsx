import { useState, useEffect } from 'react'
import Usuario from '../components/Usuario'

export default function Usuarios() {
  const [ users, setUsers ] = useState(null)

  useEffect(() => {
    const getUsers = async () => {
      try {
        let response = await fetch('https://randomuser.me/api/?results=10')
        let data = await response.json()
        setUsers(data.results)
        console.log(data.results)
      } catch (error) {console.log(error)}
    }

    getUsers()
  }, [])

  if (!users) return <p>Loading...</p>

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-3xl font-bold tracking-tight text-gray-900">
          Usuarios
        </h1>

        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {users.map((user, index) => (
            <Usuario
              key={index}
              first={user.name.first}
              last={user.name.last}
              country={user.location.country}
              image={user.picture.large}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}
