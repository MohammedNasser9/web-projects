
import axios from "axios"
const apiKey = 'c765f0ba25a015ca8e76d8bb8511bb00';

export const getCityWeather = async (city, lang = "en") => {
  try {
    const res = await axios.get("https://api.openweathermap.org/data/2.5/weather", {
      params: {
        q: city,
        units: "metric",
        appid: apiKey,
        lang, // ✅ يرجع الوصف مترجم (ar/en)
      },
    });
    return res.data;
  } catch (error) {
    throw new Error(error.message);
  }
};
