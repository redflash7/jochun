import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK securely on the server
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not defined.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// System instructions for our travel expert Gemini
const TRAVEL_EXPERT_SYSTEM_INSTRUCTION = `
You are an expert travel assistant specializing in Jeju Island, South Korea.
Your primary role is to help the user plan their 3-night 4-day (3박 4일) trip, centering around their accommodation in Jocheon-eup (조천읍).
Jocheon-eup is located in northeastern Jeju, and includes famous locations like Hamdeok Beach (함덕해수욕장), Jocheon-ri, Shinchon-ri, Seonim-ri, and gotjawal forests.

Guidelines for response:
1. Always be polite, warm, and speak in professional, friendly Korean (존댓말).
2. Answer questions about travel spots, local restaurants (맛집), cafes, scenery, transport, or special activities in Jocheon and nearby eastern regions (e.g. Gujwa, Seongsan).
3. Recommend specific dishes or menus for restaurants (e.g. black pork/흑돼지, mackerel sashimi/고등어회, abalone porridge/전복죽, meat noodles/고기국수).
4. If the user asks to alter, create, or update their travel schedule, provide a conversational answer and ALWAYS include a structured JSON containing the suggested itinerary days so the app can render it visually.
5. In your response, return a JSON object with this EXACT structure:
{
  "message": "Conversational reply in Korean explaining the choices, tips, and answering any specific questions...",
  "updatedItinerary": [ // OPTIONAL. Only include if the user requested a change or customized schedule. Otherwise null.
    {
      "dayNumber": 1,
      "theme": "Day Theme name (e.g., '조천 감성&힐링 투어')",
      "spots": [
        {
          "name": "Spot name (e.g., '함덕 해수욕장')",
          "category": "nature" | "food" | "cafe" | "activity" | "culture",
          "time": "Estimated time (e.g., '14:00')",
          "description": "Short explanation of why to go here, what to eat, or best photo tips.",
          "duration": "Estimated duration (e.g., '2시간')",
          "coords": { "x": number, "y": number } // Map coordinates between 10 to 90. Jocheon-eup is center-right of the map. x: 50-70, y: 20-50 represents Jocheon/northeast. Jeju airport is x: 30, y: 25. East is x: 80, y: 40.
        }
      ]
    }
  ]
}
Ensure the entire response is VALID JSON. Do not wrap it in markdown code blocks like \`\`\`json unless needed, but the server will handle stripping it if present.
`;

// API endpoint for chatbot and itinerary generator
app.post("/api/chat", async (req, res) => {
  try {
    const { message, chatHistory, itineraryState } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      // Return beautiful simulated response if API key is not configured yet
      return res.json({
        message: `안녕하세요! 제주 조천읍 맞춤 여행 도우미입니다. 😊 현재 AI API 키가 설정되지 않아 로컬 추천 모드로 동작 중입니다. 

조천읍은 에메랄드빛 함덕바다와 신비로운 곶자왈 숲, 오름들이 가득해 3박 4일 동안 조용하고 아늑한 제주의 매력을 가득 느끼실 수 있습니다.

**조천읍 대표 추천 코스 및 맛집:**
1. **함덕해수욕장 & 서우봉**: 물빛이 아름답고 노을이 장관입니다. 근처 '델문도' 카페에서 빵과 커피를 즐겨보세요.
2. **다니쉬 (Danish)**: 함덕 골목의 유명한 빈티지 베이커리 카페로 포카치아와 까눌레가 훌륭합니다.
3. **선흘곶**: 돔베고기와 쌈밥이 나오는 가성비 최고의 제주 건강식 밥집입니다.
4. **곱들락**: 함덕해변 근처에서 숙성 흑돼지를 맛있게 구워주는 고깃집입니다.

궁금하신 코스 수정 사항이나 맛집 유형을 알려주시면 정성껏 안내해 드릴게요!`,
        updatedItinerary: null
      });
    }

    const ai = getGeminiClient();
    
    // Build chat conversation payload for Gemini
    const contents = [
      {
        role: "user",
        parts: [{ text: `
Current itinerary state: ${JSON.stringify(itineraryState)}
Chat history: ${JSON.stringify(chatHistory)}
User request: ${message}
        ` }]
      }
    ];

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: TRAVEL_EXPERT_SYSTEM_INSTRUCTION,
        temperature: 0.7,
        responseMimeType: "application/json"
      }
    });

    const textOutput = response.text || "{}";
    
    // Parse the response
    try {
      const parsedData = JSON.parse(textOutput);
      return res.json(parsedData);
    } catch (parseError) {
      console.error("JSON Parse Error on Gemini output:", textOutput, parseError);
      
      // Fallback: If it returned raw text, let's wrap it
      return res.json({
        message: textOutput,
        updatedItinerary: null
      });
    }

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ 
      error: "AI 요청 중 오류가 발생했습니다.",
      details: error.message 
    });
  }
});

// Configure Vite or production static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
