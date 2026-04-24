import React, { useEffect, useState } from 'react'
import { obtenerVehiculos } from '../services/vehiculoService'

function ListaVehiculos() {
  const [vehiculos, setVehiculos] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      try {
        const data = await obtenerVehiculos()
        if (!cancelled) setVehiculos(data)
      } catch (err) {
        if (!cancelled) setError(err?.message ?? 'Error al obtener datos')
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  if (error) return <div style={{padding:16}}>Error cargando vehículos: {error}</div>
  if (vehiculos === null) return <div style={{padding:16}}>Cargando vehículos...</div>
  if (vehiculos.length === 0) return <div style={{padding:16}}>No hay vehículos disponibles en este momento.</div>

  return (
    <div style={{padding:16}}>
      <h1>Lista de Vehículos</h1>
      <table border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>id</th>
            <th>placa</th>
            <th>marca</th>
            <th>modelo</th>
          </tr>
        </thead>
        <tbody>
          {vehiculos.map((v) => (
            <tr key={v.id ?? v._id ?? v.placa}>
              <td>{v.id ?? v._id ?? ''}</td>
              <td>{v.placa ?? ''}</td>
              <td>{v.marca ?? ''}</td>
              <td>{v.modelo ?? ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ListaVehiculos
