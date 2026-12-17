---
footer_left: "Advanced JavaScript (Fall 2026)"
footer_right: "Ex08 - Mongo Queries"
---

# Exercise: Mongo Query Practice

## Setup (One Time)

You are provided with a Mongo script, "rebuildAutos.js", that builds a collection of 1,000 automobile documents.

1. Run the script to build the database.
    - You can do this from the terminal with the command `mongosh rebuildAutos.js`{.command} **OR**
    - You can enter the mongo shell first and then enter the command `load("rebuildAutos.js")`{.command}

2. Enter the Mongo Shell. Confirm that the build worked by doing a simple count. There should be 1,000 documents.

```js
use queryexercisedb;
db.autos.countDocuments({}); // should be 1,000
```

## Instructions

Assume a collection named `autos` with documents containing the following fields:

`{ make, model, year, color, price, inStock, expected }`

Answer the questions by writing MongoDB queries.

- Paste your query code inside a "js" code-block (see Question 0 for an example).
- Use today's date when a time window is mentioned.

## Hints/More Information

- The comma (,) is an implicit logical AND so you can use it instead of `$and`.
    - Example: `db.autos.find( { make: "Honda", color: "blue" } )` vs `db.autos.find( { $and: [ { make: "Honda" }, { color: "blue" } ] } )`
- The `$in` and `$nin` operators are useful to see if something matches any item in a list.
- To get a date in the future, calculate the number of milliseconds, add that to the current time, and pass that number to the `Date` constructor. Example:

    ```js
    let futureAmount = 2 * 24 * 60 * 60 * 1000; // milliseconds in two days
    let futureDate = new Date(now.getTime() + futureAmount); // 2 days from now
    ```

- Rather than asking if a field is equal to a string literal, you can use a regular expression to ask if the literal matches _anywhere_ in the field. Search for more documentation on this on your own.
    - Example: `{ name: "Fred" }` vs `{ name: /Fred/ }`
- You can use `distinct` instead of `find` to remove duplicates from the results. Search for more documentation on this on your own.

## Questions

0. Show all automobiles.

```js
db.autos.find({});
```

1. Show the make, model, and price of all automobiles made in 2024.

```js
db.autos.find({ year: 2024 },{ make: 1, model: 1, price: 1})
```

2. Which Honda vehicles are currently not in stock, and when are they expected to arrive?
    - Return make, model, year, and expected date.

```js
db.autos.find({ make: "Honda", inStock: false },{ make: 1, model: 1, year: 1, expected: 1})   
```

3. List the make, model, year, and price of all vehicles that cost less than $25,000.

```js
db.autos.find({price: {$lt:25000}},{ make: 1, model: 1, year: 1, price: 1})
```

4. Find vehicles from 2022 or later that are either red or blue.
    - Return make, model, year.

```js
db.autos.find({year: {$gt:2022}, color: {$in:["red", "blue"]}},{ make: 1, model: 1, year: 1})
```

5. Show all Tesla or BMW vehicles with a price of at least $60,000.
    - Return make, model, year, price.

```js
db.autos.find({price: {$gte:60000}, make: {$in:["Tesla", "BMW"]}},{ make: 1, model: 1, year: 1, price: 1})
```

6. Which vehicles are neither black nor white?
    - Return make, model, color.

```js
db.autos.find({color: {$nin:["black", "white"]}},{ make: 1, model: 1, color: 1})
```

7. How many vehicles are in stock with a price between $30,000 and $50,000 (inclusive)?
    - Return only the count.

```js
db.autos.countDocuments({price: {$gte: 30000, $lte: 50000}})
```

8. Which vehicles are out of stock but expected within the next 30 days?
    - Return make, model, year, expected date.

```js
let now = new Date();
let futureAmount = 30 * 24 * 60 * 60 * 1000;
let futureDate = new Date(now.getTime() + futureAmount);
db.autos.find({inStock: false, expected: {$gte: now, $lte: futureDate}},{ make: 1, model: 1, year: 1, expected: 1})
```

9. List the make and model of vehicles whose model name contains the word "Model" (case-insensitive).

```js
db.autos.find({model: /model/i},{make: 1, model: 1})
```

10. What colors are available for vehicles from 2024 or later that are currently in stock?
    - Show each color only once.

```js
db.autos.distinct("color", { year: { $gte: 2024 }, inStock: true })   
```
