const ChatServer = require("./Server-Side");
const ChatClient = require("./Client-server");

// Start server
const server = new ChatServer(8181);

// simulate users
setTimeout(() => {
    const ali = new ChatClient("ws://localhost:8181", "Ali");
    const sara = new ChatClient("ws://localhost:8181", "Sara");

    // normal chat flow
    setTimeout(() => {
        ali.sendMessage("Hello Sara 👋");
        sara.sendMessage("Hey Ali! How are you?");
    }, 8000);

    // simulate disconnect + reconnect test
    setTimeout(() => {
        console.log("\n--- Simulating network issue ---\n");
        ali.socket.close(); // triggers reconnect logic
    }, 3000);

    // more messages after reconnect
    setTimeout(() => {
        ali.sendMessage("I'm back after reconnect!");
        sara.sendMessage("Welcome back!");
    }, 12000);

     setTimeout(() => {
        console.log("\n--- 2 Simulating network issue ---\n");
        ali.socket.close(); // triggers reconnect logic
    }, 3000);

     // more messages after reconnect
    setTimeout(() => {
        ali.sendMessage("I'm back after 2 reconnect!");
        sara.sendMessage("Welcome back!");
    }, 2000);

         setTimeout(() => {
        console.log("\n--- 3 Simulating network issue ---\n");
        ali.socket.close(); // triggers reconnect logic
    }, 3000);

     // more messages after reconnect
    setTimeout(() => {
        ali.sendMessage("I'm back after 3 reconnect!");
        sara.sendMessage("Welcome back!");
    }, 2000);

             setTimeout(() => {
        console.log("\n--- 4 Simulating network issue ---\n");
        ali.socket.close(); // triggers reconnect logic
    }, 3000);

     // more messages after reconnect
    setTimeout(() => {
        ali.sendMessage("I'm back after 4 reconnect!");
        sara.sendMessage("Welcome back!");
    }, 2000);

             setTimeout(() => {
        console.log("\n--- 5 Simulating network issue ---\n");
        ali.socket.close(); // triggers reconnect logic
    }, 3000);

     // more messages after reconnect
    setTimeout(() => {
        ali.sendMessage("I'm back after 5 reconnect!");
        sara.sendMessage("Welcome back!");
    }, 2000);

             setTimeout(() => {
        console.log("\n--- 6 Simulating network issue ---\n");
        ali.socket.close(); // triggers reconnect logic
    }, 3000);

     // more messages after reconnect
    setTimeout(() => {
        ali.sendMessage("I'm back after 6 reconnect!");
        sara.sendMessage("Welcome back!");
    }, 2000);



}, 1000);