import ResponsiveTable from '../components/ResponsiveTable.jsx'
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient.js'
import Card from '../components/Card.jsx'
import Button from '../components/Button.jsx'
import Badge from '../components/Badge.jsx'
import { roleLabel } from '../lib/format.js'

const empty = { id: '', nombre: '', rol: 'empleado', activo: true, mfa: false }

export default function Usuarios() {
  const [rows, setRows] = useState([])
  const [search, setSearch] = useState('')
  const [form, setForm] = useState(empty)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  const load = () => supabase.from('usuarios').select('id, nombre, rol, activo, mfa').order('nombre').then(({ data }) => setRows(data || []))
  useEffect(() => { load() }, [])

  const save = async (row) => {
    setError(''); setNotice('')
    const { error } = await supabase.from('usuarios').update({
      nombre: row.nombre, rol: row.rol, activo: row.activo, mfa: row.mfa,
    }).eq('id', row.id)
    if (error) setError('No se pudo guardar el usuario.')
    else { setNotice('Usuario actualizado y registrado en bitácora.'); load() }
  }

  const create = async (e) => {
    e.preventDefault(); setError('')
    if (!/^[0-9a-f-]{36}$/i.test(form.id)) { setError('El ID debe ser un UUID de auth.users.'); return }
    const { error } = await supabase.from('usuarios').insert(form)
    if (error) setError('No se pudo crear. Verifique que el UUID exista en auth.users.')
    else { setForm(empty); setNotice('Usuario creado correctamente.'); load() }
  }

  const visible = rows.filter(r => `${r.nombre} ${r.rol}`.toLowerCase().includes(search.toLowerCase()))

  return (
    <main className="max-w-5xl mx-auto px-5 py-10 space-y-6">
      <h1 className="text-2xl font-bold">Usuarios y roles</h1>
      <Card>
        <label className="text-sm font-semibold" htmlFor="buscar">Buscar por nombre o rol</label>
        <input id="buscar" aria-label="Buscar por nombre o rol" className="w-full border rounded px-3 py-2 mt-1" value={search} onChange={e => setSearch(e.target.value)} placeholder="Nombre o rol" />
      </Card>

      <Card>
        <h2 className="font-bold mb-3">Listado</h2>
        <div className="overflow-x-auto">
          <ResponsiveTable labels={['Nombre', 'Rol', 'Activo', 'MFA', '']} className="w-full min-w-[640px]">
            <thead><tr><th>Nombre</th><th>Rol</th><th>Activo</th><th>MFA</th><th></th></tr></thead>
            <tbody>
              {visible.map(row => (
                <tr key={row.id}>
                  <td><input aria-label={`Nombre de ${row.nombre}`} className="border rounded px-2 py-1 w-full" value={row.nombre} onChange={e => setRows(rows.map(r => r.id === row.id ? {...r, nombre: e.target.value} : r))} /></td>
                  <td>
                    <select aria-label={`Rol de ${row.nombre}`} className="border rounded px-2 py-1" value={row.rol} onChange={e => setRows(rows.map(r => r.id === row.id ? {...r, rol: e.target.value} : r))}>
                      {['admin','empleado','cliente','proveedor','socio'].map(r => <option key={r} value={r}>{roleLabel(r)}</option>)}
                    </select>
                  </td>
                  <td><input type="checkbox" checked={row.activo} onChange={e => setRows(rows.map(r => r.id === row.id ? {...r, activo: e.target.checked} : r))} /></td>
                  <td><input type="checkbox" checked={row.mfa} onChange={e => setRows(rows.map(r => r.id === row.id ? {...r, mfa: e.target.checked} : r))} /></td>
                  <td><Button onClick={() => save(row)}>Guardar</Button></td>
                </tr>
              ))}
            </tbody>
          </ResponsiveTable>
        </div>
      </Card>

      <Card>
        <h2 className="font-bold mb-3">Nuevo usuario</h2>
        <form onSubmit={create} className="grid sm:grid-cols-2 gap-3">
          <input className="border rounded px-3 py-2 sm:col-span-2" placeholder="UUID de auth.users" aria-label="UUID de auth.users" value={form.id} onChange={e => setForm({...form, id: e.target.value})} required />
          <input className="border rounded px-3 py-2" placeholder="Nombre" aria-label="Nombre del nuevo usuario" value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} required />
          <select aria-label="Rol del nuevo usuario" className="border rounded px-3 py-2" value={form.rol} onChange={e => setForm({...form, rol: e.target.value})}>
            {['admin','empleado','cliente','proveedor','socio'].map(r => <option key={r} value={r}>{roleLabel(r)}</option>)}
          </select>
          <div className="sm:col-span-2"><Button type="submit">Crear usuario</Button></div>
        </form>
        {error && <p className="text-red-700 text-sm mt-2" role="alert">{error}</p>}
        {notice && <p className="text-brand text-sm mt-2">{notice} <Badge tone="accent">bitácora</Badge></p>}
      </Card>
    </main>
  )
}
