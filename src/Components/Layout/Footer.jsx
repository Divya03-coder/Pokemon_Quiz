import React from "react";
import { Box, Typography } from "@mui/material";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        width: "100%",
        py: 1.5,
        textAlign: "center",
        backgroundColor: "#ffcb05", // Pokémon yellow
        zIndex: 1200,
      }}
    >
      <Typography
        variant="body2"
        sx={{
          color: "#2a75bb", // Pokémon blue
          fontWeight: 500,
        }}
      >
        © {new Date().getFullYear()} Pokémon Quiz | fun and learning
      </Typography>
    </Box>
  );
};

export default Footer;
