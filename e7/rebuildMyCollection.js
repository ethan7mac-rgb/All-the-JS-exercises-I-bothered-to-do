//const { connect } = require("node:http2");

const db = connect("127.0.0.1:27017/mydb");
db.stuff.drop();
db.stuff.insertMany([
    {
        id: 1,
        name: "TheLash",
        patron: "HiddenKing"
    },
    {
        id: 2,
        name: "Bebop",
        patron: "Archmother"
    }
])