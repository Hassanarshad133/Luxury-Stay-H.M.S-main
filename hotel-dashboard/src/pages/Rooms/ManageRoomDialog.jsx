import React, { useEffect, useState } from 'react'
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button, MenuItem } from '@mui/material'

export default function ManageRoomDialog({ open, onClose, room, onSave }){
  const [form, setForm] = useState({ number: '', type: 'Standard', price: '', status: 'Vacant' })

  useEffect(()=>{ if(room) setForm(room); else setForm({ number:'', type:'Standard', price:'', status:'Vacant' }) }, [room])

  const handleChange = (e) => setForm(s => ({ ...s, [e.target.name]: e.target.value }))

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>{room ? 'Edit Room' : 'Add Room'}</DialogTitle>
      <DialogContent>
        <TextField fullWidth label='Room Number' name='number' value={form.number} onChange={handleChange} sx={{ mt:1 }} />
        <TextField select fullWidth label='Type' name='type' value={form.type} onChange={handleChange} sx={{ mt:2 }}>
          <MenuItem value='Standard'>Standard</MenuItem>
          <MenuItem value='Deluxe'>Deluxe</MenuItem>
          <MenuItem value='Suite'>Suite</MenuItem>
        </TextField>
        <TextField fullWidth label='Price' name='price' value={form.price} onChange={handleChange} sx={{ mt:2 }} />
        <TextField select fullWidth label='Status' name='status' value={form.status} onChange={handleChange} sx={{ mt:2 }}>
          <MenuItem value='Vacant'>Vacant</MenuItem>
          <MenuItem value='Occupied'>Occupied</MenuItem>
          <MenuItem value='Cleaning'>Cleaning</MenuItem>
          <MenuItem value='Maintenance'>Maintenance</MenuItem>
        </TextField>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant='contained' onClick={()=>onSave(form)}>Save</Button>
      </DialogActions>
    </Dialog>
  )
}
