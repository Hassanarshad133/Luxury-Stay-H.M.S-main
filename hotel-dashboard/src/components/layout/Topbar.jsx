import React, { useContext } from "react";
import { AppBar, Toolbar, Typography, IconButton } from "@mui/material";
import { LightMode, DarkMode } from "@mui/icons-material";
import { ColorModeContext } from "../../context/ThemeContext";

export default function Topbar() {
  const colorMode = useContext(ColorModeContext);
  const mode = localStorage.getItem("theme") || "dark";

  return (
    <AppBar position="static" elevation={0} sx={{ background: "transparent", boxShadow: "none" }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, color: "#00ffff" }}>
          Dashboard
        </Typography>
        <IconButton color="inherit" onClick={() => colorMode.toggleColorMode()}>
          {mode === "light" ? <DarkMode sx={{ color: "#00ffff" }} /> : <LightMode sx={{ color: "#00ffff" }} />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
