import http from "http";
import * as router from "./router.mjs";
import * as logger from "./utils/logger.mjs";
import * as Constants from "./utils/constants.mjs";

const server = http.createServer(function (request, response) {
    logger.logRequestInfo(request);
    router.handleRequest(request, response);
});
server.listen(Constants.PORT);
console.log(
    `server running on port ${Constants.PORT}; waiting for requests...`,
);
