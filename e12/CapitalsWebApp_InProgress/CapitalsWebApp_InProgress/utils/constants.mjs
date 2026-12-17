/**
 * Some useful constants
 *
 * @module Constants
 */

/** The connection URI for MongoDB. */
//const DB_URI = "mongodb://localhost:27017";
const DB_URI = "mongodb://127.0.0.1:27017";

/** The database name. */
const DB_NAME = "placesdb";

/** The collection name. */
const DB_COLLECTION = "capitals";

const PORT = 8000;
const PUBLIC_PATH = "public";
const HOME_PAGE = "index.html";
const FILE_NOT_FOUND_ERROR_CODE = "ENOENT"; // ERRNO varies with OS

export {
    DB_URI,
    DB_NAME,
    DB_COLLECTION,
    PORT,
    PUBLIC_PATH,
    HOME_PAGE,
    FILE_NOT_FOUND_ERROR_CODE,
};
