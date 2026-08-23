async function getFlights({
  origin,
  destination,
  departureDate,
  adults = 1,
}) {
  try {
    // Get Amadeus access token
    const tokenResponse = await fetch(
      "https://test.api.amadeus.com/v1/security/oauth2/token",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          grant_type: "client_credentials",
          client_id: process.env.AMADEUS_CLIENT_ID,
          client_secret: process.env.AMADEUS_CLIENT_SECRET,
        }),
      }
    );

    if (!tokenResponse.ok) {
      throw new Error("Unable to authenticate with Amadeus");
    }

    const tokenData = await tokenResponse.json();

    // Search flights
    const url = new URL(
      "https://test.api.amadeus.com/v2/shopping/flight-offers"
    );

    url.searchParams.append("originLocationCode", origin);
    url.searchParams.append("destinationLocationCode", destination);
    url.searchParams.append("departureDate", departureDate);
    url.searchParams.append("adults", adults);
    url.searchParams.append("currencyCode", "INR");
    url.searchParams.append("max", "5");

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Flight API request failed: ${response.status} ${errorText}`
      );
    }

    const data = await response.json();

    const flights = (data.data || []).map((flight) => ({
      price: flight.price?.grandTotal || null,
      currency: flight.price?.currency || "INR",
      airline:
        flight.validatingAirlineCodes?.[0] || "Unknown",
      departure:
        flight.itineraries?.[0]?.segments?.[0]?.departure || null,
      arrival:
        flight.itineraries?.[0]?.segments?.at(-1)?.arrival || null,
    }));

    return {
      status: "available",
      source: "Amadeus",
      count: flights.length,
      flights,
    };

  } catch (error) {
    console.error(
      "Flight service failed:",
      error.message
    );

    return {
      status: "unavailable",
      source: "Amadeus",
      count: 0,
      flights: [],
      reason: error.message,
    };
  }
}

module.exports = {
  getFlights,
};