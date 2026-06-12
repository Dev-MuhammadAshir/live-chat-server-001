const WebSocket = require("ws");
const Logger = require("./utils/logger");
const { createMessage, MessageType } = require("./utils/protocol");
const { validateUrl } = require("./utils/validator");

class ChatClient {
    constructor(url, username) {
        if (!validateUrl(url)) throw new Error("Invalid URL");

        this.url = url;
        this.username = username;

        this.reconnectAttempts = 0;
        this.maxReconnect = 5;

        this.connect();
    }

    connect() {
        this.socket = new WebSocket(this.url);

        this.socket.on("open", () => {
            Logger.info(`${this.username} connected`);

            this.reconnectAttempts = 0;

            this.sendMessage(`Hi, I'm ${this.username}`);
        });

        this.socket.on("message", (data) => {
            try {
                const msg = JSON.parse(data.toString());

                switch (msg.type) {
                    case "chat":
                        console.log(`[${msg.from}] ${msg.message}`);
                        break;

                    case "system":
                        console.log(`[SYSTEM] ${msg.message}`);
                        break;

                    case "error":
                        console.log(`[ERROR] ${msg.message}`);
                        break;
                }
            } catch {
                Logger.error("Invalid message received");
            }
        });

        this.socket.on("close", () => {
            Logger.warn(`${this.username} disconnected`);
            this.tryReconnect();
        });

        this.socket.on("error", (err) => {
            Logger.error("Socket error", err.message);
        });
    }

    tryReconnect() {
        if (this.reconnectAttempts >= this.maxReconnect) {
            Logger.error(`${this.username} max reconnect reached`);
            return;
        }

        this.reconnectAttempts++;

        Logger.warn(
            `Reconnecting ${this.username}... attempt ${this.reconnectAttempts}`
        );

        setTimeout(() => this.connect(), 2000);
    }

    sendMessage(message) {
        if (this.socket.readyState !== WebSocket.OPEN) return;

        this.socket.send(
            createMessage(MessageType.CHAT, {
                user: this.username,
                message
            })
        );
    }
}

module.exports = ChatClient;