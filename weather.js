#!/usr/bin/env node
import { getArgs } from "./helpers/args.js";
import { printHelp, printError, printSucces, printWeather } from "./services/log.service.js";
import { saveKeyValue, getKeyValue, APP_DICTIONARY } from "./services/storage.service.js";
import { getWeather } from "./services/api.service.js";

const saveToken = async (token) => {
    if (!token.length) {
        printError("Не передан токен.");
        return;
    }
    try {
        await saveKeyValue("token", token);
        printSucces("Токен сохранен!");
    } catch (error) {
        printError(error.message);
    }
};

const saveCity = async (cityName) => {
    if (!cityName.length) {
        printError("Не передан город.");
        return;
    }
    try {
        await saveKeyValue("city", cityName);
        printSucces("Город сохранен!");
    } catch (error) {
        printError(error.message);
    }
};

const getForecast = async () => {
    try {
        const cityName = await getKeyValue(APP_DICTIONARY.CITY);
        const weather = await getWeather(cityName);
        printWeather(weather);
    } catch (error) {
        if (error?.response?.status === 404) {
            printError("Не верно указан город");
        } else if (error?.response?.status === 401) {
            printError("Не верно указан токен");
        } else {
            printError(error.message);
        }
    }
};

const initCLI = () => {
    const args = getArgs(process.argv);
    if (args.h) {
        printHelp();
        return;
    }
    if (args.s) {
        saveCity(args.s);
        return;
    }
    if (args.t) {
        saveToken(args.t);
        return;
    }
    getForecast();
};

initCLI();
