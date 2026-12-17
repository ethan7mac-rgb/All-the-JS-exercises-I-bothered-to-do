import { ConnectionManager } from "./connection-manager.mjs";
import { WorldCapital } from "../entity/world-capital.mjs";
import * as Constants from "../utils/constants.mjs";

export {
    getAllCapitals,
    getCapitalById,
    createCapital,
    deleteCapital,
    updateCapital,
};

async function getAllCapitals() {
    let data = [];
    try {
        let conn = await ConnectionManager.getConnection();
        let collection = conn
            .db(Constants.DB_NAME)
            .collection(Constants.DB_COLLECTION);

        // get all documents in the collection
        let documents = await collection.find({}).toArray();

        // create array of WorldCapital objects from the documents
        for (let doc of documents) {
            let wc = new WorldCapital(
                doc.id,
                doc.city,
                doc.country,
                doc.population,
            );
            data.push(wc);
        }
    } catch (err) {
        throw new Error("could not read data " + err);
    }
    return data;
}

async function getCapitalById(id) {
    let doc = null;
    try {
        let conn = await ConnectionManager.getConnection();
        let collection = conn
            .db(Constants.DB_NAME)
            .collection(Constants.DB_COLLECTION);
        doc = await collection.findOne({ id: id });
        console.log(doc);
    } catch (err) {
        throw new Error("could not read data " + err);
    }
    return doc;
}

// helper function
async function capitalExists(capital) {
    console.log("***");
    console.log(capital.id, typeof capital.id);
    console.log("***");
    let res = false;

    let capitals = await getAllCapitals();
    for (let i = 0; i < capitals.length; i++) {
        let tempCapital = capitals[i];
        //console.log(tempCapital.id, capital.id, tempCapital.id === capital.id);
        if (tempCapital.id === capital.id) {
            console.log("TRUE!!!!!");
            res = true;
            break;
        }
    }

    return res;
}

async function createCapital(capital) {
    if (!(capital instanceof WorldCapital)) {
        return false;
    }
    if (await capitalExists(capital)) {
        return false;
    }

    let res = false;
    try {
        let conn = await ConnectionManager.getConnection();
        let coll = conn
            .db(Constants.DB_NAME)
            .collection(Constants.DB_COLLECTION);

        let obj = {
            id: capital.id,
            city: capital.city,
            country: capital.country,
            population: capital.population,
        };

        let result = await coll.insertOne(obj);
        res = result.acknowledged; // good enough? Mongo will create a new doc even if "id" is a duplicate
    } catch (err) {
        throw new Error("could not complete create " + err);
    }
    return res;
}

async function deleteCapital(capital) {
    if (!(capital instanceof WorldCapital)) {
        return false;
    }
    if (!(await capitalExists(capital))) {
        return false;
    }

    let res = false;
    try {
        let conn = await ConnectionManager.getConnection();
        let coll = conn
            .db(Constants.DB_NAME)
            .collection(Constants.DB_COLLECTION);
        let obj = { id: capital.id };
        let result = await coll.deleteOne(obj);
        console.log(`deleted ${result.deletedCount} document(s)`);
        res = result.deletedCount === 1;
    } catch (err) {
        throw new Error("could not complete delete " + err);
    }
    return res;
}

async function updateCapital(capital) {
    if (!(capital instanceof WorldCapital)) {
        return false;
    }
    let res = false;
    try {
        let conn = await ConnectionManager.getConnection();
        let coll = conn
            .db(Constants.DB_NAME)
            .collection(Constants.DB_COLLECTION);
        let obj = { id: capital.id };
        let update = {
            $set: {
                city: capital.city,
                country: capital.country,
                population: capital.population,
            },
        };
        let result = await coll.updateOne(obj, update);
        console.log(`updated ${result.modifiedCount} document(s)`);
        res = result.matchedCount === 1;
    } catch (err) {
        throw new Error("could not complete update " + err);
    }
    return res;
}
