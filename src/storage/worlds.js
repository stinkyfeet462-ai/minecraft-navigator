const STORAGE_KEY = "minecraft-navigator-worlds";

export function loadWorlds() {
    const data = localStorage.getItem(STORAGE_KEY);

    if (!data) {
        return [];
    }

    return JSON.parse(data);
}

export function saveWorld(world) {
    const worlds = loadWorlds();

    worlds.push(world);

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(worlds)
    );
}

export function deleteWorld(id) {
    const worlds = loadWorlds().filter(
        world => world.id !== id
    );

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(worlds)
    );
}