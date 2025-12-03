import React, { useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import GlassCard from "../../components/common/GlassCard";
import RoomsTable from "./RoomsTable";
import ManageRoomDialog from "./ManageRoomDialog";

export default function RoomsList() {
  const [rooms, setRooms] = useState([
    { id: 1, number: '101', type: 'Standard', price: 80, status: 'Vacant' },
    { id: 2, number: '102', type: 'Deluxe', price: 120, status: 'Occupied' },
  ]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const handleSave = (room) => {
    if (room.id) setRooms(r => r.map(x => x.id === room.id ? room : x));
    else setRooms(r => [{ id: Date.now(), ...room }, ...r]);
    setOpen(false); setEditing(null);
  };
  const handleEdit = (r) => { setEditing(r); setOpen(true); };
  const handleDelete = (id) => setRooms(r => r.filter(x => x.id !== id));

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb:2 }}>
        <Typography variant="h5">Rooms</Typography>
        <Button variant="contained" onClick={()=>setOpen(true)}>Add Room</Button>
      </Box>
      <GlassCard>
        <RoomsTable rows={rooms} onEdit={handleEdit} onDelete={handleDelete}/>
      </GlassCard>
      <ManageRoomDialog open={open} room={editing} onClose={()=>{setOpen(false); setEditing(null)}} onSave={handleSave}/>
    </Box>
  );
}
