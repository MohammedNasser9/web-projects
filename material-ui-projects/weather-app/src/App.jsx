import { useState } from "react";
import { createTheme, ThemeProvider, CssBaseline ,  IconButton,Box} from "@mui/material";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";

import getDesignTokens from "../theme";

import WeatherApp from './WeatherApp';

function App() {

  // State for dark/light mode
  const [mode, setMode] = useState("light");
  const theme = createTheme(getDesignTokens(mode));

  // Toggle between light and dark mode
  const handleToggle = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (

    // ThemeProvider applies Material UI theme to the whole app
    <ThemeProvider theme={theme}>

      {/* CssBaseline resets default browser styles for consistency */}
      <CssBaseline />

      <WeatherApp sx={{direction:'rtl'}}>

        {/* Toggle Button (switch between dark and light modes) */}
        <Box display="flex" justifyContent="flex-end">
          <IconButton onClick={handleToggle} color="inherit">
            {mode === "light" ? <Brightness4Icon /> : <Brightness7Icon />}
          </IconButton>
        </Box>

      </WeatherApp>


    </ThemeProvider>

  )
}

export default App
