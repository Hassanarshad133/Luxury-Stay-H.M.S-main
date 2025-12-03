// src/pages/Reports/Reports.jsx
import React from "react";
import { Grid, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";

const reportData = [
  { id: 1, name: "Booking Report", entries: 120 },
  { id: 2, name: "Revenue Report", entries: 85 },
  { id: 3, name: "Guest Report", entries: 230 },
];

export default function Reports() {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h4" sx={{ color: "#00ffff", mb: 2 }}>
          Reports
        </Typography>
      </Grid>

      <Grid item xs={12}>
        <TableContainer component={Paper} sx={{ background: "rgba(255,255,255,0.05)" }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ color: "#00ffff" }}>Report Name</TableCell>
                <TableCell sx={{ color: "#00ffff" }}>Entries</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {reportData.map((row) => (
                <TableRow key={row.id}>
                  <TableCell sx={{ color: "#e6eef8" }}>{row.name}</TableCell>
                  <TableCell sx={{ color: "#e6eef8" }}>{row.entries}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>
    </Grid>
  );
}
