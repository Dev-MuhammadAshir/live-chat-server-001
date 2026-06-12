const WebSocket = require("ws");
const Logger = require("./utils/logger");
const { createMessage, MessageType } = require("./utils/protocol");
const { validatePort, validateMessage } = require("./utils/validator");

class ChatServer {
    constructor(port = 8181) {
        if (!validatePort(port)) throw new Error("Invalid port");

        this.port = port;
        this.clients = new Map();
        this.heartbeatInterval = 10000;

        this.server = new WebSocket.Server({ port });

        Logger.info(`Server running on port ${port}`);

        this.server.on("connection", (socket, req) => {
            const id = this.generateId();

            socket.isAlive = true;

            this.clients.set(id, {
                socket,
                ip: req.socket.remoteAddress,
                connectedAt: Date.now()
            });

            Logger.info("Client connected", id);

            socket.send(
                createMessage(MessageType.SYSTEM, {
                    message: "Connected to server",
                    id
                })
            );

            socket.on("message", (data) => this.handleMessage(id, data));
            socket.on("close", () => this.disconnect(id));
            socket.on("error", (err) => this.handleError(id, err));
            socket.on("pong", () => {
                const client = this.clients.get(id);
                if (client) client.socket.isAlive = true;
            });
        });

        this.startHeartbeat();
        process.on("SIGINT", () => this.shutdown());
    }

    handleMessage(id, data) {
        if (!validateMessage(data)) {
            return this.sendError(id, "Invalid message format");
        }

        const msg = JSON.parse(data.toString());

        if (msg.type === "chat") {
            const payload = {
                type: MessageType.CHAT,
                from: msg.user || id,
                message: msg.message
            };

            Logger.info("CHAT", `${payload.from}: ${payload.message}`);

            this.broadcast(payload);
        }
    }

    broadcast(payload) {
        const data = createMessage(payload.type, payload);

        for (const [id, client] of this.clients.entries()) {
            if (client.socket.readyState === WebSocket.OPEN) {
                client.socket.send(data);
            }
        }
    }

    sendError(id, message) {
        const client = this.clients.get(id);
        if (!client) return;

        client.socket.send(
            createMessage(MessageType.ERROR, { message })
        );
    }

    disconnect(id) {
        this.clients.delete(id);
        Logger.warn("Disconnected", id);
    }

    handleError(id, err) {
        Logger.error(`Client error ${id}`, err.message);
    }

    startHeartbeat() {
        setInterval(() => {
            for (const [id, client] of this.clients.entries()) {
                const socket = client.socket;

                if (socket.isAlive === false) {
                    Logger.warn("Terminating dead connection", id);
                    socket.terminate();
                    this.clients.delete(id);
                    continue;
                }

                socket.isAlive = false;
                socket.ping();
            }
        }, this.heartbeatInterval);
    }

    shutdown() {
        Logger.warn("Shutting down server...");

        for (const client of this.clients.values()) {
            client.socket.close();
        }

        this.server.close(() => {
            Logger.info("Server closed");
            process.exit(0);
        });
    }

    generateId() {
        return Math.random().toString(36).substring(2, 9);
    }
}

module.exports = ChatServer;