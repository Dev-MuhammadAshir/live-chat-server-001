class Logger {
    static info(msg, data = "") {
        console.log(`[INFO] ${msg}`, data);
    }

    static warn(msg, data = "") {
        console.log(`[WARN] ${msg}`, data);
    }

    static error(msg, data = "") {
        console.error(`[ERROR] ${msg}`, data);
    }

    static debug(msg, data = "") {
        if (process.env.DEBUG) {
            console.log(`[DEBUG] ${msg}`, data);
        }
    }
}

module.exports = Logger;