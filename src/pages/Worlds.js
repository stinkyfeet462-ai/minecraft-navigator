import { loadWorlds } from "../storage/worlds.js";

export function Worlds() {

    const worlds = loadWorlds();

    let html = `
        <div class="welcome">

            <h1>Your Worlds</h1>
    `;

    if (worlds.length === 0) {

        html += `
            <p>No worlds yet.</p>
        `;

    } else {

        worlds.forEach(world => {

            html += `
                <div class="worldCard">

                    <h3>${world.name}</h3>

                    <p>${world.edition}</p>

                    <p>Seed: ${world.seed}</p>

                </div>
            `;

        });

    }

    html += `

        <button id="newWorldBtn">
            ➕ Create World
        </button>

        <button id="backHomeBtn">
            ← Home
        </button>

    </div>
    `;

    return html;

}