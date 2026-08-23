require("dotenv").config();

const { searchHotels } = require("./services/hotelService");

async function testHotels() {
  console.log("Testing hotel search...");

  const result = await searchHotels(
    32.2396,
    77.1887
  );

  console.log(
    JSON.stringify(result, null, 2)
  );
}

testHotels();