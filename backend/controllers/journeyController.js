const {
  getWeatherForDestination,
} = require("../services/weatherService");

const placesService = require("../services/placesService");

const {
  searchHotels,
} = require("../services/hotelService");

console.log(
  "Places service loaded:",
  Object.keys(placesService)
);

async function createJourney(req, res) {
  try {
    const {
      origin,
      destination,
      departureDate,
      budget,
      duration,
      travelStyle,
      travellers,
    } = req.body;

    console.log(
      "Creating JourneyGuardian journey:",
      {
        origin,
        destination,
        departureDate,
        budget,
        duration,
        travelStyle,
        travellers,
      }
    );

    // =========================
    // VALIDATION
    // =========================

    if (!destination) {
      return res.status(400).json({
        success: false,
        message: "Destination is required",
      });
    }

    if (!duration) {
      return res.status(400).json({
        success: false,
        message: "Duration is required",
      });
    }

    // =========================
    // WEATHER
    // =========================

    console.log(
      "Getting real weather for:",
      destination
    );

    const weather =
      await getWeatherForDestination(
        destination,
        duration
      );

    console.log(
      "Weather received successfully."
    );

    // =========================
    // ACTIVITIES
    // =========================

    console.log(
      "Finding real activities near:",
      weather.location.name
    );

    const activities =
      await placesService.searchPlaces(
        `tourist attractions in ${destination}`,
        weather.location.latitude,
        weather.location.longitude
      );

    console.log(
      `Found ${activities.count} real places.`
    );

    // =========================
    // HOTELS
    // =========================

    console.log(
      "Finding real hotels near:",
      weather.location.name
    );

    const hotels =
      await searchHotels(
        weather.location.latitude,
        weather.location.longitude
      );

    console.log(
      `Found ${hotels.count} real hotels.`
    );

    // =========================
    // JOURNEY GENERATION
    // =========================

    const numberOfDays =
      parseInt(duration) || 4;

    const availableActivities =
      activities.places || [];

    const dailyPlans = [];

    for (
      let day = 1;
      day <= numberOfDays;
      day++
    ) {
      const activity =
        availableActivities[
          (day - 1) %
            Math.max(
              availableActivities.length,
              1
            )
        ];

      dailyPlans.push({
        day,

        title:
          day === 1
            ? `Arrival & Explore ${destination}`
            : `Explore ${destination} - Day ${day}`,

        activities: activity
          ? [
              {
                name: activity.name,
                category: activity.category,
                latitude: activity.latitude,
                longitude: activity.longitude,
              },
            ]
          : [],

        suggestion:
          day === 1
            ? "Arrive, check in and explore nearby attractions."
            : "Visit a local attraction and enjoy the destination.",
      });
    }

    // =========================
    // BUDGET SUMMARY
    // =========================

    const totalBudget =
      Number(
        String(budget || "")
          .replace(/[^\d.]/g, "")
      ) || 0;

    const budgetPerTraveller =
      travellers
        ? Math.round(
            totalBudget / travellers
          )
        : totalBudget;
        // =========================
// 💰 DEMO BUDGET PLAN
// =========================

const plannedBudget = totalBudget;

const accommodation =
  Math.round(plannedBudget * 0.35);

const food =
  Math.round(plannedBudget * 0.20);

const transport =
  Math.round(plannedBudget * 0.15);

const activitiesCost =
  Math.round(plannedBudget * 0.15);

const emergencyReserve =
  Math.round(plannedBudget * 0.10);

const miscellaneous =
  plannedBudget -
  accommodation -
  food -
  transport -
  activitiesCost -
  emergencyReserve;

const budgetPlan = {
  total: plannedBudget,
  currency: "INR",

  estimated: true,

  accommodation,
  food,
  transport,
  activities: activitiesCost,
  emergencyReserve,
  miscellaneous,

  perTraveller:
    budgetPerTraveller,
};

    // =========================
    // FINAL JOURNEY
    // =========================

    const journey = {
      request: {
        origin: origin || null,
        destination,
        departureDate:
          departureDate || null,
        budget: totalBudget,
        duration,
        travelStyle:
          travelStyle || "Comfort",
        travellers:
          travellers || 1,
      },

      weather,

      activities,

      hotels,

      budget: {
         ...budgetPlan,
       travellers: travellers || 1,
         },

      dailyPlan: dailyPlans,

      emergencyReplanning: {
        enabled: true,
        message:
          "JourneyGuardian can adapt the itinerary when travel conditions change.",
      },
    };

    console.log(
      "Journey generated successfully."
    );

    res.json({
      success: true,
      journey,
    });

  } catch (error) {
    console.error(
      "Journey generation failed:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Unable to generate journey",
      error:
        error.message,
    });
  }
}

module.exports = {
  createJourney,
};