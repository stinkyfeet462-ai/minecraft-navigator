import { saveWorld } from "../storage/worlds.js";

export function CreateWorld() {

    setTimeout(() => {

        document.getElementById("saveWorldBtn").onclick = () => {

            const world = {

                id: Date.now(),

                name: document.getElementById("worldName").value,

                edition: document.getElementById("edition").value,

                version: document.getElementById("version").value,

                seed: document.getElementById("seed").value,

                structuresFound: [],

                oresFound: []

            };

            saveWorld(world);

            alert("World saved!");

            location.reload();

        };

    }, 0);

    return `

    <div class="welcome">

        <h1>Create World</h1>

        <input
            id="worldName"
            placeholder="World Name">

        <select id="edition">

            <option>Bedrock</option>

            <option>Java</option>

        </select>

        <input
            id="version"
            value="Latest">

        <input
            id="seed"
            placeholder="Seed">

        <button id="saveWorldBtn">

            Save World

        </button>

        <button id="cancelBtn">

            Cancel

        </button>

    </div>

    `;

}