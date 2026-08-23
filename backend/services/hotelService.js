async function searchHotels(latitude, longitude) {
  try {
    const radius = 20000; // 20 km

    const overpassQuery = `
      [out:json][timeout:25];

      (
        node["tourism"="hotel"]
          (around:${radius},${latitude},${longitude});

        way["tourism"="hotel"]
          (around:${radius},${latitude},${longitude});

        node["tourism"="guest_house"]
          (around:${radius},${latitude},${longitude});

        way["tourism"="guest_house"]
          (around:${radius},${latitude},${longitude});

        node["tourism"="hostel"]
          (around:${radius},${latitude},${longitude});

        way["tourism"="hostel"]
          (around:${radius},${latitude},${longitude});
      );

      out center tags;
    `;

    const response = await fetch(
      "https://overpass-api.de/api/interpreter",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "User-Agent": "JourneyGuardian/1.0",
        },
        body: `data=${encodeURIComponent(overpassQuery)}`,
      }
    );

    if (!response.ok) {
      throw new Error(
        `Hotel API request failed: ${response.status}`
      );
    }

    const data = await response.json();

    const hotels = (data.elements || [])
      .map((hotel) => {
        const lat =
          hotel.lat ?? hotel.center?.lat;

        const lon =
          hotel.lon ?? hotel.center?.lon;

        if (
          lat === undefined ||
          lon === undefined
        ) {
          return null;
        }

        const tags = hotel.tags || {};

        return {
          id: hotel.id,

          name:
            tags.name ||
            tags["name:en"] ||
            "Unnamed hotel",

          type:
            tags.tourism ||
            "hotel",

          latitude: lat,
          longitude: lon,

          address:
            tags["addr:street"] || null,

          city:
            tags["addr:city"] || null,

          phone:
            tags.phone || null,

          website:
            tags.website || null,

          source: "OpenStreetMap",
        };
      })
      .filter(Boolean);

    // Remove duplicate hotel names
    const uniqueHotels = [];

    const seenNames = new Set();

    for (const hotel of hotels) {
      const key = hotel.name.toLowerCase();

      if (!seenNames.has(key)) {
        seenNames.add(key);
        uniqueHotels.push(hotel);
      }
    }

    return {
      status: "available",
      source: "OpenStreetMap",
      count: uniqueHotels.length,
      hotels: uniqueHotels.slice(0, 20),
    };

  } catch (error) {
    console.error(
      "Hotel service failed:",
      error.message
    );

    return {
      status: "unavailable",
      source: "OpenStreetMap",
      count: 0,
      hotels: [],
      reason: error.message,
    };
  }
}

module.exports = {
  searchHotels,
};