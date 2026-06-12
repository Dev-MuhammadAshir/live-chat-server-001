const MessageType = {
    SYSTEM: "system",
    CHAT: "chat",
    ERROR: "error",
    INFO: "info",
    PING: "ping",
    PONG: "pong"
};

function createMessage(type, payload = {}) {
    return JSON.stringify({
        type,
        timestamp: Date.now(),
        ...payload
    });
}

module.exports = { MessageType, createMessage };