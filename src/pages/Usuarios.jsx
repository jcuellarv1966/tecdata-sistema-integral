import { useEffect, useState } from 'react'
import { CircleAlert, Search, ShieldCheck, UserPlus } from 'lucide-react'
import { supabase } from '../lib/supabaseClient.js'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import { Input, Select } from '../components/Field.jsx'
import ResponsiveTable from '../components/ResponsiveTable.jsx'
import { TableEmpty } from '../components/EmptyState.jsx'
import { useToast } from '../components/Toast.jsx'
import { roleLabel } from '../lib/format.js'

const empty = { id: '', nombre: '', rol: 'empleado', activo: true, mfa: false }
const ROLES = ['admin', 'empleado', 'cliente', 'proveedor', 'socio']

export default function Usuarios() {
  const toast = useToast()
  const [rows, setRows] = useState([])
  const [search, setSearch] = useState('')
  const [form, setForm] = useState(empty)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [erroresFila, setErroresFila] = useState({})
  const [guardandoId, setGuardandoId] = useState('')
  const [creando, setCreando] = useState(false)

  const load = () =>
    supabase
      .from('usuarios')
      .select('id, nombre, rol, activo, mfa')
      .order('nombre')
      .then(({ data }) => setRows(data || []))
  useEffect(() => {
    load()
  }, [])

  const save = async (row) => {
    setError('')
    setNotice('')
    if (!row.nombre.trim()) {
      setErroresFila((prev) => ({ ...prev, [row.id]: 'El nombre es obligatorio.' }))
      return
    }
    setErroresFila((prev) => ({ ...prev, [row.id]: '' }))
    setGuardandoId(row.id)
    const { error: updateError } = await supabase
      .from('usuarios')
      .update({
        nombre: row.nombre.trim(),
        rol: row.rol,
        activo: row.activo,
        mfa: row.mfa
      })
      .eq('id', row.id)
    setGuardandoId('')
    if (updateError) setError('No se pudo guardar el usuario.')
    else {
      setNotice('Usuario actualizado y registrado en bitácora.')
      toast('Usuario actualizado correctamente.')
      load()
    }
  }

  const create = async (e) => {
    e.preventDefault()
    setError('')
    if (!/^[0-9a-f-]{36}$/i.test(form.id)) {
      setError('El ID debe ser un UUID de auth.users.')
      return
    }
    setCreando(true)
    const { error: insertError } = await supabase.from('usuarios').insert(form)
    setCreando(false)
    if (insertError) setError('No se pudo crear. Verifique que el UUID exista en auth.users.')
    else {
      setForm(empty)
      setNotice('Usuario creado correctamente.')
      toast('Usuario creado correctamente.')
      load()
    }
  }

  const visible = rows.filter((r) => `${r.nombre} ${r.rol}`.toLowerCase().includes(search.toLowerCase()))

  return (
    <main className="max-w-5xl mx-auto px-5 py-10 space-y-6">
      <h1 className="text-2xl font-bold text-ink">Usuarios y roles</h1>

      <Card title="Buscar" subtitle="Filtre por nombre o rol." icon={Search}>
        <Input
          label="Buscar por nombre o rol"
          hideLabel
          icon={Search}
          placeholder="Nombre o rol"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Card>

      <Card title="Listado" subtitle="Edite el rol, el estado y el segundo factor por usuario." icon={ShieldCheck}>
        <div className="overflow-x-auto">
          <ResponsiveTable labels={['Nombre', 'Rol', 'Activo', 'MFA', 'Acción']} className="w-full min-w-[640px]">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Rol</th>
                <th>Activo</th>
                <th>MFA</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {visible.length === 0 && (
                <TableEmpty
                  colSpan={5}
                  title="Sin usuarios"
                  description="No hay usuarios que coincidan con la búsqueda."
                />
              )}
              {visible.map((row) => (
                <tr key={row.id}>
                  <td>
                    <Input
                      label={`Nombre de ${row.nombre}`}
                      hideLabel
                      value={row.nombre}
                      error={erroresFila[row.id]}
                      aria-invalid={Boolean(erroresFila[row.id])}
                      onChange={(e) => {
                        setErroresFila((prev) => ({ ...prev, [row.id]: '' }))
                        setRows(rows.map((r) => (r.id === row.id ? { ...r, nombre: e.target.value } : r)))
                      }}
                    />
                  </td>
                  <td>
                    <Select
                      label={`Rol de ${row.nombre}`}
                      hideLabel
                      value={row.rol}
                      onChange={(e) => setRows(rows.map((r) => (r.id === row.id ? { ...r, rol: e.target.value } : r)))}
                    >
                      {ROLES.map((r) => (
                        <option key={r} value={r}>
                          {roleLabel(r)}
                        </option>
                      ))}
                    </Select>
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      aria-label={`Activo: ${row.nombre}`}
                      className="h-5 w-5 accent-brand"
                      checked={row.activo}
                      onChange={(e) =>
                        setRows(rows.map((r) => (r.id === row.id ? { ...r, activo: e.target.checked } : r)))
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      aria-label={`MFA: ${row.nombre}`}
                      className="h-5 w-5 accent-brand"
                      checked={row.mfa}
                      onChange={(e) =>
                        setRows(rows.map((r) => (r.id === row.id ? { ...r, mfa: e.target.checked } : r)))
                      }
                    />
                  </td>
                  <td>
                    <Button onClick={() => save(row)} loading={guardandoId === row.id}>
                      Guardar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </ResponsiveTable>
        </div>
      </Card>

      <Card title="Nuevo usuario" subtitle="El UUID debe existir previamente en auth.users." icon={UserPlus}>
        <form onSubmit={create} className="grid gap-3 sm:grid-cols-2">
          <Input
            label="UUID de auth.users"
            placeholder="00000000-0000-0000-0000-000000000000"
            className="sm:col-span-2"
            value={form.id}
            onChange={(e) => setForm({ ...form, id: e.target.value })}
            required
          />
          <Input
            label="Nombre"
            placeholder="Nombre completo"
            value={form.nombre}
            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            required
          />
          <Select label="Rol" value={form.rol} onChange={(e) => setForm({ ...form, rol: e.target.value })}>
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {roleLabel(r)}
              </option>
            ))}
          </Select>
          <div className="sm:col-span-2">
            <Button type="submit" icon={UserPlus} loading={creando}>
              Crear usuario
            </Button>
          </div>
        </form>
        {error && (
          <p className="mt-2 flex items-center gap-2 text-sm text-danger" role="alert">
            <CircleAlert aria-hidden="true" className="h-4 w-4" />
            {error}
          </p>
        )}
        {notice && (
          <p className="mt-2 flex items-center gap-2 text-sm text-brand">
            {notice} <Badge tone="accent">bitácora</Badge>
          </p>
        )}
      </Card>
    </main>
  )
}
