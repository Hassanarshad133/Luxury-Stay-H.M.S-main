import React from "react";
import { Drawer, List, ListItemButton, ListItemIcon, ListItemText, Box, Typography } from "@mui/material";
import { Dashboard, MeetingRoom, EventAvailable, People, CleaningServices, Assessment, Settings } from "@mui/icons-material";
import { Link } from "react-router-dom";

const menu = [
  { text: "Dashboard", icon: <Dashboard />, path: "/" },
  { text: "Rooms", icon: <MeetingRoom />, path: "/rooms" },
  { text: "Bookings", icon: <EventAvailable />, path: "/bookings" },
  { text: "Guests", icon: <People />, path: "/guests" },
  { text: "Staff", icon: <CleaningServices />, path: "/staff" },
  { text: "Reports", icon: <Assessment />, path: "/reports" },
  { text: "Settings", icon: <Settings />, path: "/settings" },
];

export default function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 260,
        [`& .MuiDrawer-paper`]: {
          width: 260,
          background: "linear-gradient(180deg,#0f1724,#1f2937)",
          color: "#00ffff",
          borderRight: "2px solid #00ffff20",
        },
      }}
    >
      <Box p={2} textAlign="center">
        <Typography variant="h5" sx={{ fontWeight: "bold", color: "#00ffff" }}>
          Hotel Mangement
        </Typography>
      </Box>
      <List>
        {menu.map((item, i) => (
          <Link key={i} to={item.path} style={{ textDecoration: "none", color: "inherit" }}>
            <ListItemButton sx={{ py: 1.5, "&:hover": { background: "#00ffff10" } }}>
              <ListItemIcon sx={{ color: "#00ffff" }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </Link>
        ))}
      </List>
    </Drawer>
  );
}
