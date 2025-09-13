import { useEffect, useState } from "react";
import { getCityWeather } from "../getWeather";

// Material UI Components
import {
  Container,
  Paper,
  Typography,
  IconButton,
  TextField,
  Box,
  Button,
} from "@mui/material";

// Material UI Icons
import SearchIcon from "@mui/icons-material/Search";
import { useTranslation } from "react-i18next";
import { useTheme } from "@mui/material/styles";

export default function WeatherApp({ children }) {
  const [city, setCity] = useState(localStorage.getItem("city") || "Cairo");
  const [inputValue, setInputValue] = useState(city);

  const [weatherData, setWeatherData] = useState({
    temperature: null,
    description: null,
    minTemp: null,
    maxTemp: null,
    icon: null,
    cityName: null,
  });

  const { t, i18n } = useTranslation();
  const [lang, setLang] = useState("en");
  const theme = useTheme();

  useEffect(() => {
    i18n.changeLanguage(lang);
  }, [lang]);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const data = await getCityWeather(city, lang);
        setWeatherData({
          temperature: Math.round(data.main.temp),
          description: data.weather[0].description,
          minTemp: Math.round(data.main.temp_min),
          maxTemp: Math.round(data.main.temp_max),
          icon: data.weather[0].icon,
          cityName: data.name,
        });
      } catch (err) {
        console.error(err.message);
      }
    };

    fetchWeather();
  }, [city, lang]);

  useEffect(() => {
    if (weatherData.cityName) {
      setInputValue(weatherData.cityName);
    }
  }, [weatherData.cityName, lang]);

  const handleSearch = () => {
    setCity(inputValue);
    localStorage.setItem("city", inputValue);
  };

  const handleToggleLang = () => {
    const newLang = lang === "en" ? "ar" : "en";
    setLang(newLang);
  };

  return (
    <Container
      maxWidth="sm"
      sx={{
        direction: lang === "en" ? "ltr" : "rtl",
        py: 4,
        display: "flex",
        flexDirection: "column",
        gap: 3,
        alignItems: "stretch",
        bgcolor: theme.palette.background.default,
        color: theme.palette.text.primary,
        minHeight: "100vh",
        justifyContent: "center",
      }}
    >
      {children}

      {/* Search input field */}
      <Paper
        sx={{
          p: 2,
          display: "flex",
          alignItems: "center",
          gap: 1,
          borderRadius: theme.shape.borderRadius,
          backgroundImage: theme.customGradients.main,
          boxShadow: theme.shadows[1],
        }}
      >
        <TextField
          fullWidth
          variant="standard"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={t("searchPlaceholder")}
          InputProps={{
            disableUnderline: true,
            style: { color: "#fff", fontWeight: "500" },
          }}
        />
        <IconButton onClick={handleSearch} sx={{ color: "#fff" }}>
          <SearchIcon />
        </IconButton>
      </Paper>

      {/* Weather card */}
      <Paper
        sx={{
          p: 3,
          textAlign: "center",

          backgroundImage: theme.customGradients.accent,
          color: theme.palette.text.primary,
          boxShadow: theme.shadows[1],
        }}
      >
        <Box display="flex" justifyContent="space-between" mb={2}>
          <Typography variant="h4" sx={{ fontWeight: "bold" }}>
            {weatherData.cityName || city}
          </Typography>
          <Typography variant="body2" color={theme.palette.text.secondary}>
            {new Date().toLocaleString(
              i18n.language === "ar" ? "ar-EG" : "en-US"
            )}
          </Typography>
        </Box>

        <Box
          display="flex"
          alignItems="center"
          justifyContent="center"
          gap={3}
          flexWrap="wrap"
        >
          <Box>
            <Typography
              variant="h2"
              sx={{
                fontWeight: "bold",
                textShadow:
                  theme.palette.mode === "light"
                    ? "0 0 10px rgba(0,0,0,0.2)"
                    : "0 0 12px rgba(255,255,255,0.4)",
              }}
            >
              {weatherData.temperature !== null
                ? `${weatherData.temperature}°`
                : "--"}
            </Typography>
            <Typography
              my={2}
              variant="body1"
              sx={{ color: theme.palette.text.secondary }}
            >
              {weatherData.description || t("loading")}
            </Typography>
            <Typography variant="body2" color={theme.palette.text.secondary}>
              {t("min")}: {weatherData.minTemp ?? "--"} | {t("max")}:{" "}
              {weatherData.maxTemp ?? "--"}
            </Typography>
          </Box>

          {weatherData.icon && (
            <img
              src={`https://openweathermap.org/img/wn/${weatherData.icon}@4x.png`}
              alt="Weather Icon"
              style={{
                width: 120,
                height: 120,
                filter:
                  theme.palette.mode === "light"
                    ? "drop-shadow(0 0 6px rgba(0,0,0,0.2))"
                    : "drop-shadow(0 0 10px rgba(255,255,255,0.4)) brightness(1.1)",
              }}
            />
          )}
        </Box>
      </Paper>

      {/* Toggle language button */}
      <Button
        variant="contained"
        sx={{
          mt: 2,
          width: 'fit-content',
          borderRadius: 30,
          px: 3,
          py: 1,
          backgroundImage: theme.customGradients.main,
          color: "#fff",
          boxShadow: theme.shadows[1],
          "&:hover": {
            opacity: 0.9,
          },
        }}
        onClick={handleToggleLang}
      >
        {i18n.language === "en" ? t("Arabic") : t("English")}
      </Button>
    </Container>
  );
}
