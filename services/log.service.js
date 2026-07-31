import bg from "chalk";
import dedent from "dedent-js";

export const printError = (error) => {
    console.log(`${bg.bgRed("ERROR")}: ${error}`);
};

export const printSucces = (msg) => {
    console.log(`${bg.bgGreen("SUCCESS")}: ${msg}`);
};

export const printHelp = () => {
    console.log(
        dedent(`
    ${bg.bgCyan("HELP")}
    'Без параметров вывод погоды'
    '-s [CITY] - для установки города'
    '-t [token] - для установки токена'
    '-h - вывод помощи'
    `),
    );
};

const selectIconWeather = (code) => {
    switch (code) {
        case "Clouds":
            return "⛅";
            break;
        case "Clear":
            return "🌞";
            break;
        case "Rain":
            return "☔";
            break;
        case "Snow":
            return "⛄";
            break;
        default:
            return "";
    }
};

export const printWeather = (data) => {
    const { main, weather } = data;
    console.log(
        dedent(
            `
        ${weather[0].description} ${selectIconWeather(weather[0].main)}
        Температура воздуха: ${Math.round(main.temp)}\u00B0C
        Ощущается как: ${Math.round(main.feels_like)}\u00B0C
        `,
        ),
    );
};
