import "./style.css";

import { Home } from "./pages/Home.js";
import { Worlds } from "./pages/Worlds.js";
import { CreateWorld } from "./pages/CreateWorld.js";

const app = document.querySelector("#app");

let currentPage = "home";

function render() {

    switch (currentPage) {

        case "home":
            app.innerHTML = Home();
            document
                .getElementById("startBtn")
                .onclick = () => {
                    currentPage = "worlds";
                    render();
                };
            break;

        case "worlds":
            app.innerHTML = Worlds();

            document
                .getElementById("newWorldBtn")
                .onclick = () => {
                    currentPage = "create";
                    render();
                };

            document
                .getElementById("backHomeBtn")
                .onclick = () => {
                    currentPage = "home";
                    render();
                };

            break;

        case "create":
            app.innerHTML = CreateWorld();

            document
                .getElementById("cancelBtn")
                .onclick = () => {
                    currentPage = "worlds";
                    render();
                };

            break;
    }

}

render();