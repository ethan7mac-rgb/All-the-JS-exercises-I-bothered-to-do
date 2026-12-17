import fs from "fs/promises";

class DataLoader {
    static #path = process.cwd() + "/data/";

    static async getFlights() {
        return JSON.parse(
            await fs.readFile(this.#path + "flights.json", "utf-8"),
        ).flights;
    }

    static async getExpectedResults() {
        return JSON.parse(
            await fs.readFile(this.#path + "expected-results.json", "utf-8"),
        );
    }
}

export { DataLoader };
