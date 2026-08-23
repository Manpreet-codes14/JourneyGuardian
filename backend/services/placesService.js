async function searchPlaces(query, latitude, longitude) {
  try {
    const radius = 20000; // 20 km

    const overpassQuery = `
      [out:json][timeout:25];

      (
        node["tourism"="attraction"]
          (around:${radius},${latitude},${longitude});

        node["tourism"="museum"]
          (around:${radius},${latitude},${longitude});

        node["tourism"="viewpoint"]
          (around:${radius},${latitude},${longitude});

        node["tourism"="gallery"]
          (around:${radius},${latitude},${longitude});

        node["historic"="monument"]
          (around:${radius},${latitude},${longitude});

        node["natural"="beach"]
          (around:${radius},${latitude},${longitude});

        way["tourism"="attraction"]
          (around:${radius},${latitude},${longitude});

        way["tourism"="museum"]
          (around:${radius},${latitude},${longitude});

        way["tourism"="viewpoint"]
          (around:${radius},${latitude},${longitude});

        way["natural"="beach"]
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
      "Accept": "application/json",
      "User-Agent": "JourneyGuardian/1.0 (travel planning application)",
    },

    body: `data=${encodeURIComponent(overpassQuery)}`,
  }
);
    if (!response.ok) {
      throw new Error(
        `Places API request failed: ${response.status}`
      );
    }

    const data = await response.json();

    const places = (data.elements || [])
      .map((place) => {
        const latitude =
          place.lat ?? place.center?.lat;

        const longitude =
          place.lon ?? place.center?.lon;

        if (
          latitude === undefined ||
          longitude === undefined
        ) {
          return null;
        }

        const tags = place.tags || {};

        return {
          id: place.id,

          name:
            tags.name ||
            tags["name:en"] ||
            "Unnamed attraction",

          category:
            tags.tourism ||
            tags.natural ||
            tags.historic ||
            "attraction",

          latitude,
          longitude,

          description:
            tags.description ||
            null,

          website:
            tags.website ||
            null,

          wikipedia:
            tags.wikipedia ||
            null,

          source: "OpenStreetMap",
        };
      })
      .filter(Boolean);

    // Remove duplicate names
    const uniquePlaces = [];

    const seenNames = new Set();

    for (const place of places) {
      const key = place.name.toLowerCase();

      if (!seenNames.has(key)) {
        seenNames.add(key);
        uniquePlaces.push(place);
      }
    }

    return {
      status: "available",
      source: "OpenStreetMap",
      count: uniquePlaces.length,
      places: uniquePlaces.slice(0, 30),
    };

  } catch (error) {
    console.error(
      "Places service failed:",
      error.message
    );

    return {
      status: "unavailable",
      source: "OpenStreetMap",
      count: 0,
      places: [],
      reason: error.message,
    };
  }
}

module.exports = {
  searchPlaces,
};