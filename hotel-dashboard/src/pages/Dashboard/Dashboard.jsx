import React from "react";
import { Grid, Typography } from "@mui/material";
import StatCard from "../../components/common/StatCard";
import GlassCard from "../../components/common/GlassCard";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const stats = [
  { title: "Total Rooms", value: 120, accent: "#00ffff" },
  { title: "Occupied", value: 78, accent: "#ff00ff" },
  { title: "Available", value: 42, accent: "#00ff00" },
  { title: "Pending Check-ins", value: 15, accent: "#ff9900" },
];

const bookings = [
  { date: "Mon", value: 20 },
  { date: "Tue", value: 35 },
  { date: "Wed", value: 28 },
  { date: "Thu", value: 45 },
  { date: "Fri", value: 60 },
  { date: "Sat", value: 48 },
  { date: "Sun", value: 30 },
];

export default function Dashboard() {
  return (
    <Grid container spacing={3}>
      {stats.map((s, i) => (
        <Grid item xs={12} md={3} key={i}>
          <StatCard title={s.title} value={s.value} accent={s.accent} />
        </Grid>
      ))}

      <Grid item xs={12} md={6}>
        <GlassCard>
          <Typography variant="h6" mb={1} sx={{ color: "#00ffff" }}>
            Bookings (last 7 days)
          </Typography>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={bookings}>
              <XAxis dataKey="date" stroke="#00ffff" />
              <YAxis stroke="#00ffff" />
              <Tooltip contentStyle={{ background: "#111827", border: "1px solid #00ffff" }} />
              <Line type="monotone" dataKey="value" stroke="#ff00ff" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>
      </Grid>

      <Grid item xs={12} md={6}>
        <GlassCard>
          <Typography variant="h6" mb={1} sx={{ color: "#00ffff" }}>
            Revenue
          </Typography>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={bookings}>
              <XAxis dataKey="date" stroke="#00ffff" />
              <YAxis stroke="#00ffff" />
              <Tooltip contentStyle={{ background: "#111827", border: "1px solid #00ffff" }} />
              <Bar dataKey="value" fill="#00ff00" />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </Grid>
    </Grid>
  );
}
