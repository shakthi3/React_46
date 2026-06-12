import { useState } from "react";

import { Switch, Typography, Box } from "@mui/material";

function ThemeSwitch() {
  const [darkMode, setDarkMode] = useState(false);

  const handleChange = () => {
    setDarkMode(!darkMode);
  };

  return (
    <Box
      sx={{
        textAlign: "center",
        marginTop: 10,
        backgroundColor: darkMode ? "black" : "white",
        color: darkMode ? "white" : "black",
        padding: 5,
        minHeight: "200px",
      }}
    >
      <Typography variant="h4">
        {darkMode ? "Dark Mode" : "Light Mode"}
      </Typography>

      <Switch checked={darkMode} onChange={handleChange} />
    </Box>
  );
}

export default ThemeSwitch;
