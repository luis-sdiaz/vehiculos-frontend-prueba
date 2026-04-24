import axios from 'axios'

const BASE_URL = 'https://backend-vehiculos-prueba-production.up.railway.app/api/vehiculos'

export async function obtenerVehiculos() {
  const res = await axios.get(BASE_URL)
  const data = res.data
  if (Array.isArray(data)) return data
  return data?.vehiculos ?? []
}

export default { obtenerVehiculos }
