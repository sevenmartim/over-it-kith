import { useState, type FormEvent } from 'react'
import { accountActions, type Address, type AddressInput } from './account'

const COUNTRIES = ['Portugal', 'Spain', 'France', 'Germany', 'Italy', 'Netherlands', 'United Kingdom', 'United States']

const EMPTY: AddressInput = { firstName: '', lastName: '', company: '', address1: '', address2: '', city: '', postalCode: '', country: 'Portugal', phone: '', isDefault: false }

function AddressForm({ initial, onDone, title }: { initial?: Address; onDone: () => void; title: string }) {
  const [form, setForm] = useState<AddressInput>(initial ? { ...EMPTY, ...initial } : EMPTY)
  const [error, setError] = useState('')
  const set = <K extends keyof AddressInput>(k: K, v: AddressInput[K]) => setForm((f) => ({ ...f, [k]: v }))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const required: [keyof AddressInput, string][] = [
      ['firstName', 'first name'],
      ['lastName', 'last name'],
      ['address1', 'address'],
      ['city', 'city'],
      ['postalCode', 'postal code'],
    ]
    const missing = required.find(([k]) => !String(form[k] ?? '').trim())
    if (missing) return setError(`Please enter a ${missing[1]}.`)
    const clean = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v])) as AddressInput
    accountActions.saveAddress(clean, initial?.id)
    onDone()
  }

  const input = (k: keyof AddressInput, label: string, auto?: string, required = true) => (
    <input
      className="input"
      placeholder={required ? label : `${label} (optional)`}
      aria-label={label}
      autoComplete={auto}
      value={String(form[k] ?? '')}
      onChange={(e) => set(k, e.target.value)}
    />
  )

  return (
    <form onSubmit={submit} noValidate className="border border-black p-5 md:p-8 space-y-3 animate-fade-in" aria-label={title}>
      <p className="micro mb-2">{title}</p>
      <div className="grid grid-cols-2 gap-3">
        {input('firstName', 'First name', 'given-name')}
        {input('lastName', 'Last name', 'family-name')}
      </div>
      {input('company', 'Company', 'organization', false)}
      {input('address1', 'Address', 'address-line1')}
      {input('address2', 'Apartment, suite, etc.', 'address-line2', false)}
      <div className="grid grid-cols-2 gap-3">
        {input('city', 'City', 'address-level2')}
        {input('postalCode', 'Postal code', 'postal-code')}
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <select className="input cursor-pointer" aria-label="Country" value={form.country} onChange={(e) => set('country', e.target.value)} autoComplete="country-name">
          {COUNTRIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        {input('phone', 'Phone', 'tel', false)}
      </div>
      <label className="flex items-center gap-3 text-[12px] text-muted pt-1 cursor-pointer select-none">
        <input type="checkbox" className="h-4 w-4 accent-black" checked={!!form.isDefault} onChange={(e) => set('isDefault', e.target.checked)} />
        Set as default address
      </label>
      {error ? <p className="text-[12px] text-[#B3261E]" role="alert">{error}</p> : null}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button className="btn-black sm:flex-1">Save Address</button>
        <button type="button" className="btn-outline sm:flex-1" onClick={onDone}>Cancel</button>
      </div>
    </form>
  )
}

export function formatAddress(a: Address): string[] {
  return [
    `${a.firstName} ${a.lastName}`,
    a.company,
    [a.address1, a.address2].filter(Boolean).join(', '),
    `${a.postalCode} ${a.city}`,
    a.country,
    a.phone,
  ].filter((x): x is string => !!x)
}

export default function AddressesView({ addresses }: { addresses: Address[] }) {
  const [editing, setEditing] = useState<string | 'new' | null>(null)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)
  const ordered = [...addresses].sort((a, b) => Number(b.isDefault) - Number(a.isDefault))

  return (
    <div className="space-y-6">
      {editing === 'new' ? (
        <AddressForm title="Add a New Address" onDone={() => setEditing(null)} />
      ) : (
        <button className="btn-black w-full sm:w-auto" onClick={() => setEditing('new')}>Add a New Address</button>
      )}

      {ordered.length ? (
        <ul className="grid md:grid-cols-2 gap-4">
          {ordered.map((a) =>
            editing === a.id ? (
              <li key={a.id} className="md:col-span-2">
                <AddressForm title="Edit Address" initial={a} onDone={() => setEditing(null)} />
              </li>
            ) : (
              <li key={a.id} className={`border p-5 md:p-6 flex flex-col ${a.isDefault ? 'border-black' : 'border-hair'}`}>
                <div className="flex items-center justify-between mb-3 min-h-6">
                  {a.isDefault ? <span className="micro !text-[9px] bg-black text-white px-2 py-1">Default</span> : <span className="micro !text-[9px] text-muted">Address</span>}
                </div>
                <address className="not-italic text-[13px] leading-relaxed flex-1">
                  {formatAddress(a).map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </address>
                <div className="flex flex-wrap gap-x-5 gap-y-2 mt-5 pt-4 border-t border-hair">
                  <button className="micro !text-[10px] underline underline-offset-4 hover:opacity-60" onClick={() => setEditing(a.id)}>Edit</button>
                  {!a.isDefault ? (
                    <button className="micro !text-[10px] underline underline-offset-4 hover:opacity-60" onClick={() => accountActions.setDefaultAddress(a.id)}>Set as default</button>
                  ) : null}
                  {confirmDelete === a.id ? (
                    <span className="flex gap-4">
                      <button className="micro !text-[10px] text-[#B3261E] underline underline-offset-4" onClick={() => { accountActions.deleteAddress(a.id); setConfirmDelete(null) }}>Confirm delete</button>
                      <button className="micro !text-[10px] text-muted" onClick={() => setConfirmDelete(null)}>Cancel</button>
                    </span>
                  ) : (
                    <button className="micro !text-[10px] text-muted underline underline-offset-4 hover:text-black" onClick={() => setConfirmDelete(a.id)}>Delete</button>
                  )}
                </div>
              </li>
            ),
          )}
        </ul>
      ) : editing !== 'new' ? (
        <div className="bg-tile px-6 py-14 text-center">
          <p className="micro">No saved addresses</p>
          <p className="text-[13px] text-muted mt-2">Save an address for faster checkout.</p>
        </div>
      ) : null}
    </div>
  )
}
