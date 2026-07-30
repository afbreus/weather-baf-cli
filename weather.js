#!/usr/bin/env node
import { getArgs } from "./helpers/args.js";
import { printHelp, printError, printSucces } from "./services/log.service.js";
import { saveKeyValue } from "./services/storage.service.js";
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

const getForecast = async () => {
    try {
        const weather = await getWeather("volgograd");
        console.log(weather);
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
    }
    if (args.s) {
        // save city
    }
    if (args.t) {
        saveToken(args.t);
    }
    // print weather
    getForecast();
};

initCLI();
