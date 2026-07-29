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
