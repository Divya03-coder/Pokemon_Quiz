import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";

export default function Header() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: "#ffcb05", // yellow theme
          color: "#2a75bb",           // blue text
        }}
      >
        <Toolbar variant="dense">
          {/* Custom Pokéball+Q Logo */}
          <IconButton edge="start" sx={{ mr: 2 }} aria-label="logo">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              viewBox="0 0 100 100"
            >
              {/* Outer circle (Pokéball) */}
              <circle cx="50" cy="50" r="45" fill="#ff0000" stroke="#2a75bb" strokeWidth="5"/>
              {/* Bottom half */}
              <path d="M5 50 a45 45 0 0 0 90 0" fill="#fff"/>
              {/* Center circle */}
              <circle cx="50" cy="50" r="12" fill="#2a75bb" stroke="#fff" strokeWidth="5"/>
              {/* Letter Q */}
              <text
                x="50%"
                y="55%"
                textAnchor="middle"
                fontSize="28"
                fontWeight="bold"
                fill="#ffcb05"
                fontFamily="Arial, sans-serif"
              >
                Q
              </text>
            </svg>
          </IconButton>

          {/* Site Name */}
          <Typography variant="h6" component="div" fontWeight="bold">
            QuizMon
          </Typography>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
