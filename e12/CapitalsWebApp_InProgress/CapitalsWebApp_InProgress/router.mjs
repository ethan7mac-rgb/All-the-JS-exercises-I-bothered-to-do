import * as apiHandler from "./api-handler.mjs";
import * as staticHandler from "./static-handler.mjs";
import { PatternChecker } from "./utils/pattern-checker.mjs";

function handleRequest(request, response) {
    if (PatternChecker.isApiRequest(request.url)) {
        apiHandler.handleRequest(request, response);
    } else {
        staticHandler.handleRequest(request, response);
    }
}

export { handleRequest };
