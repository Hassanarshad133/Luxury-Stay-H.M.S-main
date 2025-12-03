import React from 'react'
import { TableContainer, Table, TableHead, TableRow, TableCell, TableBody, IconButton, Paper } from '@mui/material'
import { Edit, Delete } from '@mui/icons-material'

export default function RoomsTable({ rows=[], onEdit, onDelete }){
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Number</TableCell>
            <TableCell>Type</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map(r=>(
            <TableRow key={r.id}>
              <TableCell>{r.number}</TableCell>
              <TableCell>{r.type}</TableCell>
              <TableCell>${r.price}</TableCell>
              <TableCell>{r.status}</TableCell>
              <TableCell>
                <IconButton onClick={()=>onEdit(r)}><Edit/></IconButton>
                <IconButton onClick={()=>onDelete(r.id)}><Delete/></IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
