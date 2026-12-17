/**
 * Helper to build the places database.
 *
 * @module databaseBuilder
 */
import fs from "fs/promises";
import * as Constants from "../utils/constants.mjs";
import { ConnectionManager } from "../db/connection-manager.mjs";

rebuild();

/**
 * Rebuilds the "capitals" collection in the "placesdb" database.
 *
 * @throws {Error} if a database error occurs
 */
async function rebuild() {
    let objects = await getObjects();
    try {
        let client = await ConnectionManager.getConnection();
        let db = client.db(Constants.DB_NAME);
        let collection = db.collection(Constants.DB_COLLECTION);
        await collection.insertOne({ id: 5 }); // to ensure the collection exists
        await collection.drop();
        await collection.insertMany(objects);
    } catch (err) {
        throw new Error(err);
    } finally {
        await ConnectionManager.closeConnection();
    }
}

async function getObjects() {
    let data = await fs.readFile("capitals.csv", "utf-8");
    let lines = data.split("\r\n");
    let res = [];
    lines.forEach((line) => {
        let tokens = line.split(",");
        let obj = {
            id: Number(tokens[0]),
            city: tokens[1],
            country: tokens[2],
            population: Number(tokens[3]),
        };
        res.push(obj);
    });
    return res;
}
