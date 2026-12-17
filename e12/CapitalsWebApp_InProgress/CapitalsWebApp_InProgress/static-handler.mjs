import path from "path";
import fs from "fs";
import * as logger from "./utils/logger.mjs";
import * as constants from "./utils/constants.mjs";

function handleRequest(request, response) {
    console.log(
        "I am the Static Request handler, and I am handling the request.",
    ); // remove
    let url = request.url;
    if (url === "/") {
        url += constants.HOME_PAGE;
    }
    let filename = path.basename(url);
    let ext = path.extname(filename);
    let pathToRead = path.join(constants.PUBLIC_PATH, url);
    fs.readFile(pathToRead, function (err, data) {
        // We must always check that the file exists.
        // Otherwise, we'll crash the server (which should never happen).
        // If the file doesn't exist, then send a 404 error page.
        if (err) {
            if (err.code === constants.FILE_NOT_FOUND_ERROR_CODE) {
                send404Page(response);
            } else {
                logger.logError(err);
            }
            return; // so we don't need an else block below
        }

        // Check if we can handle the content type.
        let contentType = determineContentType(ext);
        if (contentType === "UNKNOWN") {
            logger.logError("ERROR: unknown file extension: '" + ext + "'");
            send404Page(response);
            return;
        }

        // We must set the correct content type.
        // Otherwise, CSS, JSON, etc. won't function as expected.
        response.setHeader("Content-Type", contentType);
        response.statusCode = 200;
        response.write(data);
        response.end();
    });
}

function determineContentType(ext) {
    let result;
    if (ext === ".html") {
        result = "text/html";
    } else if (ext === ".css") {
        result = "text/css";
    } else if (ext === ".js") {
        result = "application/javascript";
    } else if (ext === ".json") {
        result = "application/json";
    } else if (ext === ".ico") {
        result = "image/x-icon";
    } else if (ext === ".png") {
        result = "image/png";
    } else {
        result = "UNKNOWN";
    }
    return result;
}

function send404Page(response) {
    let nofile = path.join(process.cwd(), constants.PUBLIC_PATH, "404.html");
    fs.readFile(nofile, "utf8", function (err, data) {
        if (err) {
            throw err;
        }
        response.setHeader("Content-Type", "text/html");
        response.statusCode = 404;
        response.write(data);
        response.end();
    });
}

export { handleRequest };
