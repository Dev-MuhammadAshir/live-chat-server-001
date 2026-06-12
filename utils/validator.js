function validatePort(port) {
    return Number.isInteger(port) && port > 0 && port <= 65535;
}

function validateUrl(url) {
    try {
        const u = new URL(url);
        return u.protocol === "ws:" || u.protocol === "wss:";
    } catch {
        return false;
    }
}

function validateMessage(raw) {
    try {
        const msg = JSON.parse(raw);
        return (
            msg &&
            typeof msg.type === "string" &&
            typeof msg.message === "string"
        );
    } catch {
        return false;
    }
}

module.exports = {
    validatePort,
    validateUrl,
    validateMessage
};