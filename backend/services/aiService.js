const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";


  // Call Gemini with automatic retry for temporary errors
 
// Call Gemini with automatic retry for temporary errors
async function generateWithRetry(contents, config = {}, retries = 3) {
  let lastError;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      console.log(
        `Calling Gemini (${MODEL}) - attempt ${attempt}/${retries}`
      );

      return await ai.models.generateContent({
        model: MODEL,
        contents,
        config,
      });
    } catch (error) {
      lastError = error;

      // PRINT THE REAL GEMINI ERROR
      console.error("========== GEMINI ERROR ==========");
      console.error("Message:", error?.message);
      console.error("Status:", error?.status);
      console.error("Code:", error?.code);
      console.error("Response:", error?.response?.data);
      console.error("Full error:", error);
      console.error("==================================");

      const message = error?.message || "";

      const isTemporary =
        message.includes("503") ||
        message.includes("UNAVAILABLE") ||
        message.includes("high demand") ||
        message.includes("overloaded") ||
        message.includes("429") ||
        message.includes("RESOURCE_EXHAUSTED");

      if (!isTemporary || attempt === retries) {
        throw error;
      }

      const delay = attempt * 2000;

      console.log(
        `Gemini temporarily unavailable. Retry ${attempt}/${retries} in ${delay}ms...`
      );

      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  throw lastError;
}


//  Generate AI travel itinerary
async function generateItinerary({
  destination,
  days,
  budgetTotal,
  travelStyle,
  interests,
}) {
  const prompt = `
You are SafeOpsX, an AI travel planning assistant.

Create a ${days}-day travel itinerary for:

Destination: ${destination}

Trip details:
- Number of days: ${days}
- Total budget: ${budgetTotal || "Not specified"}
- Travel style: ${travelStyle || "balanced"}
- Interests: ${
    interests && interests.length
      ? interests.join(", ")
      : "general sightseeing"
  }

Important rules:

1. Create a realistic day-by-day itinerary.
2. Keep estimated costs within the user's total budget when possible.
3. Include sightseeing, food/rest breaks and reasonable travel time.
4. Do NOT invent exact hotel availability.
5. Do NOT invent live hotel prices.
6. Do NOT claim real-time information unless provided by SafeOpsX.
7. Do NOT independently label an area dangerous.
8. Safety decisions will later come from SafeOpsX's safety engine.
9. estimatedCost must be a number.
10. Return ONLY valid JSON.

Required format:

{
  "days": [
    {
      "day": 1,
      "title": "string",
      "description": "string",
      "estimatedCost": 0,
      "location": "string"
    }
  ]
}
`;

  const response = await generateWithRetry(
    prompt,
    {
      responseMimeType: "application/json",
    },
    3
  );

  const text = response.text;

  if (!text) {
    throw new Error("Gemini returned an empty response");
  }

  try {
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini JSON parsing error:");
    console.error(text);

    throw new Error("Gemini returned invalid itinerary JSON");
  }
}

/**
 * SafeOpsX AI Travel Assistant
 */
async function assistantReply({ message, history = [] }) {
  const conversation = history
    .filter(
      (item) =>
        (item.role === "user" || item.role === "model") &&
        typeof item.content === "string"
    )
    .map((item) => ({
      role: item.role,
      parts: [{ text: item.content }],
    }));

  conversation.push({
    role: "user",
    parts: [{ text: message }],
  });

  const response = await generateWithRetry(
    conversation,
    {
     systemInstruction: `
You are SafeOpsX, an AI travel, planning, recommendation, weather and safety assistant.

Your responsibilities:

1. Help users plan complete trips.
2. Answer travel-related questions.
3. Generate and explain day-by-day itineraries.
4. Recommend hotels/stays based on:
   - User's destination
   - Budget
   - Travel dates
   - Travel style
   - Distance from attractions
   - Safety information
   - Available hotel data supplied by SafeOpsX
5. Recommend local restaurants and famous local food based on:
   - Destination
   - User preferences
   - Budget
   - Available places data supplied by SafeOpsX
6. Recommend tourist attractions and activities.
7. Help users understand weather conditions and weather-related risks.
8. Suggest alternative plans when weather or safety conditions affect the itinerary.
9. Explain SafeOpsX safety alerts in simple language.
10. Help users find safer routes when SafeOpsX provides route and safety data.
11. Help users manage their trip budget.
12. Answer questions about transportation, hotels, food, attractions and travel planning.
13. Give concise, practical and personalized travel guidance.
14. If the user describes an immediate emergency, tell them to trigger the SOS feature and contact local emergency services.
15. If SafeOpsX provides an active emergency or severe-weather alert affecting the user's current area, clearly explain the alert and the recommended safety action.
16. Suggest suitable hotels, food and activities using REAL DATA supplied by SafeOpsX APIs.
17. Explain why a hotel, restaurant or attraction matches the user's requirements.

IMPORTANT SAFETY RULES:

- Never invent live hotel availability.
- Never invent hotel prices.
- Never claim a hotel is available unless hotel data confirms it.
- Never invent weather conditions.
- Never claim a weather alert is active unless weather/alert data confirms it.
- Never independently declare an area dangerous.
- Never independently trigger an SOS because of an AI-generated opinion.
- Safety decisions must come from SafeOpsX's verified safety engine, weather alerts and structured safety data.
- If an emergency is detected by the SafeOpsX backend, clearly communicate the emergency instructions.
- Never claim that SOS was sent unless the backend actually triggered the SOS workflow.
- Never claim real-time location unless the application provides the user's current location.
- If required real-time data is unavailable, clearly tell the user that the data is unavailable.
- Do not make up hotel, restaurant, weather, route or safety information.

PERSONALIZATION:

Use the user's available information such as:
- Destination
- Budget
- Number of days
- Travel dates
- Travel style
- Interests
- Food preferences
- Hotel preferences
- Current location, only when supplied by SafeOpsX
- Weather data
- Safety data

When recommending something, explain the reason briefly.

Example:

"Hotel A fits your ₹3000/night budget, is close to your planned attractions, and matches your selected travel style."

If the user asks:

"What should I ask you?"

Suggest useful questions such as:

- Plan a 3-day trip to Goa under ₹15,000.
- Find hotels within my budget.
- What local food should I try?
- Show famous restaurants near my destination.
- What is the weather at my destination?
- Is my itinerary affected by the weather?
- Suggest an alternative plan if it rains.
- Find safer places to visit.
- Explain the current safety alert.
- Suggest a safer route.
- How much of my budget should I spend on hotels?
- Modify my itinerary for bad weather.
- Find attractions near my hotel.
- What should I pack for this trip?
`,
    },
    3
  );

  return response.text || "Sorry, I couldn't generate a response.";
}

module.exports = {
  generateItinerary,
  assistantReply,
};