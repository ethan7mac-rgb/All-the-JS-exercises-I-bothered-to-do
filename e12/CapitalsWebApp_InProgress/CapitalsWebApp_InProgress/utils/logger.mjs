// Just some helpful methods for displaying to console
import path from "path";

function logRequestInfo(request) {
    let method = request.method;
    let url = request.url;
    let filename = path.basename(request.url);
    let ext = path.extname(filename);
    console.log("HTTP Request:");
    console.log("  method    = " + method);
    console.log("  url       = " + url);
    console.log("  file name = " + filename);
    console.log("  extension = " + ext);
}

function logError(error) {
    console.log(error);
}

export { logError, logRequestInfo };
