import https from "node:https";
import { getKeyValue, APP_DICTIONARY } from "./storage.service.js";
import axios from "axios";

export const getWeather = async (cityName) => {
    const token = process.env.TOKEN ?? await getKeyValue(APP_DICTIONARY.TOKEN);
    if (!token) {
        throw new Error(
            "Не задан ключь API, задайте его через команду -t [API_KEY]",
        );
    }
    const { data } = await axios.get(
        "https://api.openweathermap.org/data/2.5/weather",
        {
            params: { q: cityName, appid: token, units: "metric", lang: "ru" },
        },
    );
    return data;
};
