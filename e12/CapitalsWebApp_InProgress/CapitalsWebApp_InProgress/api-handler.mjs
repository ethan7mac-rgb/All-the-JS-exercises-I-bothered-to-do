import * as capitalAccessor from "./db/world-capital-accessor.mjs";
import { WorldCapital } from "./entity/world-capital.mjs";
import { PatternChecker } from "./utils/pattern-checker.mjs";

async function handleRequest(request, response) {
    console.log("I am the API Request handler, and I am handling the request."); // remove
    let body = await waitForData(request); // we can't just say body = request.body - see comment in function for explanation
    let method = request.method;
    switch (method) {
        case "GET":
            doGet(request, response);
            break;
        case "POST":
            doCreate(request, response, body);
            break;
        case "DELETE":
            doDelete(request, response);
            break;
        case "PUT":
            doUpdate(request, response, body);
            break;
        default:
            doUnsupported(request, response);
    }
}

async function doCreate(request, response, body) {
    /*
     IF URL is individual pattern
         send 405 with message "must use collective URL for POST"
     ELSE (URL is collective)
        get the payload
        create a WorldCapital object
        try to add the capital
            if success, send 201
            else send 409 (conflict - already exists)
        catch: send 500
     */
    if (PatternChecker.isIndividualRequest(request.url)) {
        sendResponse(response, 405, "must use collective URL pattern", null);
    } else {
        let rawObj = JSON.parse(body);
        let obj = new WorldCapital(
            rawObj.id,
            rawObj.city,
            rawObj.country,
            rawObj.population,
        );
        try {
            let success = await capitalAccessor.createCapital(obj);
            console.log("success === " + success);
            if (success) {
                sendResponse(response, 201, null, true);
            } else {
                sendResponse(
                    response,
                    409,
                    "error: that city already exists",
                    null,
                );
            }
        } catch (err) {
            sendResponse(response, 500, err, null);
        }
    }
}

// Helper function to compose and send responses
// IMPORTANT: the response is always in JSON format
//          : the response is always an object {err:___, data:___}
function sendResponse(response, statusCode, errorMessage, data) {
    response.setHeader("Content-Type", "application/json");
    response.statusCode = statusCode;
    let respObj = { err: errorMessage, data: data };
    response.write(JSON.stringify(respObj));
    response.end(); // empties the buffer
}

async function doGet(request, response) {
    /*
     IF URL is collective
         try to get all documents, send 200
         catch: send 500
     ELSE (URL is single)
         try to get document
             if success, send 200
             if failure, send 404
         catch: send 500
     */
    if (PatternChecker.isCollectionRequest(request.url)) {
        try {
            let results = await capitalAccessor.getAllCapitals(); // getAllCapitals is async, so must await it
            sendResponse(response, 200, null, results);
        } catch (err) {
            sendResponse(response, 500, err, null);
        }
    } else {
        try {
            let idUrl = PatternChecker.getIdFromUrl(request.url);
            let id = Number(idUrl);
            console.log("THE ID IS:" + id);
            let result = await capitalAccessor.getCapitalById(id);
            if (result != null) {
                sendResponse(response, 200, null, result);
            } else {
                // could not find the document
                sendResponse(
                    response,
                    404,
                    "could not find requested resource",
                    null,
                );
            }
        } catch (err) {
            sendResponse(response, 500, err, null);
        }
    }
}

async function doDelete(request, response) {
    /*
    IF this is an INDIVIDUAL request
        IF the entity exists 
           try to delete the capital and send 200 response
           catch: send 500 response
        ELSE
           send a 404 response
    ELSE
        send 405 response
    */
    if (PatternChecker.isIndividualRequest(request.url)) {
        try {
            let idUrl = PatternChecker.getIdFromUrl(request.url);
            let id = Number(idUrl);
            let dummyObj = new WorldCapital(id, "dummyCity", "dummyCountry", 0);
            let success = await capitalAccessor.deleteCapital(dummyObj);
            if (success === true) {
                sendResponse(response, 200, null, success);
            } else {
                // could not find the document
                sendResponse(
                    response,
                    404,
                    "could not delete the capital because it doesn't exist",
                    null,
                );
            }
        } catch (err) {
            sendResponse(response, 500, err, null);
        }
    } else {
        sendResponse(response, 405, "bulk deletes are not supported", null);
    }
}

async function doUpdate(request, response, body) {
    if (PatternChecker.isIndividualRequest(request.url)) {
        try {
            let idUrl = PatternChecker.getIdFromUrl(request.url);
            let id = Number(idUrl);
            let rawObj = JSON.parse(body);
            let obj = new WorldCapital(
                id,
                rawObj.city,
                rawObj.country,
                rawObj.population,
            );
            let success = await capitalAccessor.updateCapital(obj);
            if (success === true) {
                sendResponse(response, 200, null, success);
            } else {
                sendResponse(
                    response,
                    404,
                    "could not update the capital because it doesn't exist",
                    null,
                );
            }
        } catch (err) {
            sendResponse(response, 500, err, null);
        }
    } else {
        sendResponse(response, 405, "bulk updates are not supported", null);
    }
}

/**
 * Waits until the entire request body has been received.
 *
 * We need this extra step because of how HTTP works.
 * An HTTP request contains a complete header, but
 * the body (if present) is a data stream that arrives in chunks.
 * So, for POST and PUT requests, we must wait for the
 * stream to complete before proceeding.
 *
 * @param {object} request
 * @returns the request body
 */
async function waitForData(request) {
    const buffers = [];
    for await (const chunk of request) {
        buffers.push(chunk);
    }
    const data = Buffer.concat(buffers).toString();
    return data;
}

export { handleRequest };
