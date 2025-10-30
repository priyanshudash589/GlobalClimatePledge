'use client'

import { useEffect, useState } from 'react'
import { PledgeFormData } from '@/types'

export default function PledgeForm() {
  const [themes, setThemes] = useState<any[]>([])
  const [formData, setFormData] = useState<PledgeFormData>({
    name: '',
    email: '',
    mobile: '',
    state: '',
    profileType: 'Student',
    commitments: [],
  })

  // Fetch from Supabase when the form loads
  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch('/api/themes')
      const data = await res.json()
      setThemes(data)
    }
    fetchData()
  }, [])

  const handleCheckbox = (commitmentId: number) => {
    setFormData((prev) => {
      const updated = prev.commitments.includes(commitmentId)
        ? prev.commitments.filter((id) => id !== commitmentId)
        : [...prev.commitments, commitmentId]
      return { ...prev, commitments: updated }
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const res = await fetch('/api/pledge', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })

    if (res.ok){ alert('Form Submitted')
       window.location.reload()
    }
    else alert('Failed to submit pledge')
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 600, margin: '0 auto' }}>
      <h2>Take the Climate Action Pledge</h2>

      <input
        required
        placeholder="Name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />
      <input
        required
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
      />
      <input
        required
        type="tel"
        placeholder="Mobile Number"
        value={formData.mobile}
        onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
      />
      <input
        placeholder="State"
        value={formData.state}
        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
      />

      <select
        value={formData.profileType}
        onChange={(e) => setFormData({ ...formData, profileType: e.target.value as any })}
      >
        <option>Student</option>
        <option>Working Professional</option>
        <option>Other</option>
      </select>

      {themes.map((theme) => (
        <div key={theme.theme_id}>
          <h4>{theme.theme_name}</h4>
          {theme.commitments.map((commit: any) => (
            <label key={commit.commitment_id} style={{ display: 'block' }}>
              <input
                type="checkbox"
                checked={formData.commitments.includes(commit.commitment_id)}
                onChange={() => handleCheckbox(commit.commitment_id)}
              />
              {commit.commitment_text}
            </label>
          ))}
        </div>
      ))}

      <button type="submit">Submit Pledge</button>
    </form>
  )
}
