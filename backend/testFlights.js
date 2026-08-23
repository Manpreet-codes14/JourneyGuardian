require("dotenv").config();

const { getFlights } = require("./services/flightService");

async function testFlights() {
  console.log("Testing Amadeus flight API...");

  const result = await getFlights({
    origin: "DEL",
    destination: "IXC",
    departureDate: "2026-09-15",
    adults: 1,
  });

  console.log(JSON.stringify(result, null, 2));
}

testFlights();