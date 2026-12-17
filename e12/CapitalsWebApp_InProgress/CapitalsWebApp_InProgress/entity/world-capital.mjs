class WorldCapital {
    #id;
    #city;
    #country;
    #population;

    constructor(id, city, country, population) {
        this.#id = id;
        this.#city = city;
        this.#country = country;
        this.#population = population;
    }

    get id() {
        return this.#id;
    }
    get city() {
        return this.#city;
    }
    get country() {
        return this.#country;
    }
    get population() {
        return this.#population;
    }

    toJSON() {
        return {
            id: this.#id,
            city: this.#city,
            country: this.#country,
            population: this.#population,
        };
    }
}

export { WorldCapital };
