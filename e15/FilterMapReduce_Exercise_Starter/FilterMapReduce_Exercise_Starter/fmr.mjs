import { DataLoader } from "./data/data-loader.mjs";

const flights = await DataLoader.getFlights();

/*
 * INSTRUCTIONS
 *
 * Using the array 'flights' loaded above,
 * and the filter/map/reduce functions,
 * complete the 'answer' field in each exercise.
 *
 * The first exercise is complete as an example.
 *
 * Note: Your code must use filter/map/reduce to be worth points.
 */

let exercises = [
    {
        description:
            "SAMPLE: even numbers in array [73, 24, 85, 16, 68, 91, 50]",
        points: 0,
        answer: [73, 24, 85, 16, 68, 91, 50].filter((num) => num % 2 === 0),
    },
    {
        description:
            "flights departing in the afternoon (1200 to 1800 inclusive)",
        points: 1,
        answer: flights.filter((flight) => flight.departureTime >= 1200 && flight.departureTime <= 1800,),
    },
    {
        description: "flights going to China",
        points: 1,
        answer: flights.filter((flight) => flight.destination.country === "China",),
    },
    {
        description: "flights departing on a Tuesday with a pilot assigned",
        points: 1,
        answer: flights.filter((flight) => flight.dayOfWeek === "Tue" && flight.pilot),
    },
    {
        description: "departure times of all flights (will contain duplicates)",
        points: 1,
        answer: flights.map((flight) => flight.departureTime),
    },
    {
        description: "'flightNumber:dayOfWeek:destinationCode' for each flight",
        points: 1,
        answer: flights.map((flight) => `${flight.flightNumber}:${flight.dayOfWeek}:${flight.destination.code}`),
    },
    {
        description: "the total number of seats on all the flights",
        points: 1,
        answer: flights.reduce((total, flight) => total + flight.seats, 0),
    },
    {
        description: "unique departure times",
        points: 2,
        answer: flights.map((flight) => flight.departureTime).filter((departureTime, index, departureTimes) =>departureTimes.indexOf(departureTime) === index),
    },
    {
        description:
            "'firstName lastName' of the pilot for each flight with a pilot",
        points: 2,
        answer: flights.filter((flight) => flight.pilot).map((flight) => `${flight.pilot.firstName} ${flight.pilot.lastName}`),
    },
    {
        description: "the total number of seats on flights going to China",
        points: 2,
        answer: flights.filter((flight) => flight.destination.country === "China").reduce((total, flight) => total + flight.seats, 0),
    },
    {
        description: "unique list of pilot nicknames",
        points: 3,
        answer: flights.filter((flight) => flight.pilot && flight.pilot.nickName).map((flight) => flight.pilot.nickName).filter((nickName, index, nickNames) => nickNames.indexOf(nickName) === index),
    },
];

//*** Evaluation - DO NOT CHANGE THE CODE BELOW THIS LINE ***//

const PASS = "\u2705"; // white check mark on a green background
const FAIL = "\u274C"; // red X on a black background

const expectedResults = await DataLoader.getExpectedResults();

if (exercises.length !== expectedResults.length) {
    console.log(exercises.length, expectedResults.length);
    throw new Error("ERROR: wrong number of exercises ... aborting!");
}

let score = 0;
for (let i = 0; i < exercises.length; i++) {
    let exercise = exercises[i];
    let expectedResult = expectedResults[i];
    let pass =
        JSON.stringify(exercise.answer) ===
        JSON.stringify(expectedResult.expected);
    console.log(
        pass ? PASS : FAIL,
        "(value: " + exercise.points + ")",
        exercise.description,
    );
    score += pass ? exercise.points : 0;
}
const max = exercises.reduce((acc, ex) => acc + ex.points, 0);
console.log(`\nSCORE: ${score} / ${max}\n`);
