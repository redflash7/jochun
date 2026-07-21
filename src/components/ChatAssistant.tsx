import React, { useState, useRef, useEffect } from "react";
import { ChatMessage, ItineraryDay } from "../types";
import { MessageSquare, Send, Sparkles, Loader2, RefreshCw, Compass } from "lucide-react";

interface ChatAssistantProps {
  currentItinerary: ItineraryDay[];
  onUpdateItinerary: (newItinerary: ItineraryDay[]) => void;
  onAddMessage: (msg: ChatMessage) => void;
  chatHistory: ChatMessage[];
}

export const ChatAssistant: React.FC<ChatAssistantProps> = ({
  currentItinerary,
  onUpdateItinerary,
  onAddMessage,
  chatHistory,
}) => {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const samplePrompts = [
    { text: "🌧️ 비 올 때 가볼 만한 코스", query: "비가 올 때 조천읍 근처에서 실내나 대체할 만한 3박4일 일정 짜줘" },
    { text: "👪 아이와 같이 갈 만한 카페", query: "아이와 부모님이 다 좋아할 만한 조천읍 근처 감성 카페 한 두곳 알려주고 일정에 추가해줘" },
    { text: "🐟 현지인 추천 숨은 맛집", query: "함덕이나 조천 근처에 갈치/흑돼지 말고 진짜 현지인들이 가는 독특한 맛집 코스 알려줘" },
    { text: "⏳ 2일차 저녁을 좀 더 한가하게", query: "2일차 저녁을 무리하지 않고 조용히 쉴 수 있게 일정을 여유롭게 고쳐줘" }
  ];

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsgId = Date.now().toString();
    const newUserMsg: ChatMessage = {
      id: userMsgId,
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    onAddMessage(newUserMsg);
    setInput("");
    setLoading(true);

    try {
      // API call to the server
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: textToSend,
          chatHistory: chatHistory.map(m => ({ role: m.role, text: m.text })),
          itineraryState: currentItinerary
        })
      });

      if (!response.ok) {
        throw new Error("서버와의 통신에 실패했습니다.");
      }

      const data = await response.json();
      
      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "model",
        text: data.message || "답변을 가져오는 도중 오류가 발생했습니다.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      onAddMessage(assistantMsg);

      // If the AI returned an updated itinerary structure, apply it!
      if (data.updatedItinerary && Array.isArray(data.updatedItinerary)) {
        // Map random or AI IDs to avoid duplicates
        const formattedItinerary = data.updatedItinerary.map((day: any) => ({
          dayNumber: day.dayNumber,
          theme: day.theme,
          spots: day.spots.map((spot: any, idx: number) => ({
            id: `ai-${day.dayNumber}-${idx}-${Date.now()}`,
            name: spot.name,
            category: spot.category || 'nature',
            time: spot.time || '10:00',
            description: spot.description || '',
            duration: spot.duration || '1시간',
            coords: spot.coords || { x: 50, y: 30 },
            completed: false
          }))
        }));
        onUpdateItinerary(formattedItinerary);
      }

    } catch (error: any) {
      console.error(error);
      const errMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "model",
        text: `죄송합니다. 오류가 발생했습니다. (${error.message || "알 수 없는 에러"}). 
        다시 한 번 전송해 보시거나, 인터넷 연결을 확인해 주세요.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      onAddMessage(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="chat-assistant-panel" className="bg-white border border-stone-200 rounded-2xl flex flex-col h-[500px] md:h-full shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-stone-100 bg-stone-900 text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1 bg-emerald-500 rounded-lg animate-pulse">
            <Sparkles className="w-4 h-4 text-stone-950" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">제주 조천 AI 가이드</h3>
            <span className="text-[10px] text-emerald-400 font-mono">ONLINE • 3.5-FLASH</span>
          </div>
        </div>
        <span className="text-[10px] bg-stone-800 text-stone-300 px-2 py-0.5 rounded-full">
          3박4일 전문 플래너
        </span>
      </div>

      {/* Quick Prompts Suggestions */}
      <div className="bg-stone-50/50 p-3 border-b border-stone-100 overflow-x-auto whitespace-nowrap flex gap-2 shrink-0">
        {samplePrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(p.query)}
            disabled={loading}
            className="text-[11px] bg-white text-stone-700 hover:text-stone-900 border border-stone-200 px-2.5 py-1.5 rounded-full shadow-xs cursor-pointer hover:border-stone-400 hover:shadow-sm shrink-0 transition-all disabled:opacity-50"
          >
            {p.text}
          </button>
        ))}
      </div>

      {/* Messages List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50/20">
        {chatHistory.map((msg) => {
          const isUser = msg.role === "user";
          return (
            <div
              key={msg.id}
              className={`flex ${isUser ? "justify-end" : "justify-start"} items-start gap-2`}
            >
              {!isUser && (
                <div className="p-1.5 bg-stone-900 text-white rounded-lg shrink-0 mt-0.5">
                  <Compass className="w-3.5 h-3.5" />
                </div>
              )}
              <div className="max-w-[85%] flex flex-col">
                <div
                  className={`p-3 rounded-2xl text-xs leading-relaxed shadow-xs ${
                    isUser
                      ? "bg-stone-900 text-white rounded-tr-none font-medium"
                      : "bg-white text-stone-800 border border-stone-100 rounded-tl-none"
                  }`}
                >
                  {/* Keep text formatting or soft line breaks */}
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>
                <span className={`text-[9px] text-stone-400 mt-1 ${isUser ? "text-right" : "text-left"}`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          );
        })}
        {loading && (
          <div className="flex justify-start items-center gap-2">
            <div className="p-1.5 bg-stone-900 text-white rounded-lg shrink-0">
              <Compass className="w-3.5 h-3.5 animate-spin" />
            </div>
            <div className="bg-white border border-stone-100 p-3 rounded-2xl rounded-tl-none text-xs text-stone-500 shadow-xs flex items-center gap-2">
              <Loader2 className="w-3 h-3 animate-spin text-emerald-500" />
              제주 동선과 맛집을 분석하는 중...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 border-t border-stone-100 bg-white shrink-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="예: 비오는 날 갈만한 오름 추천해줘"
            disabled={loading}
            className="flex-1 bg-stone-50 border border-stone-200 focus:border-stone-400 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none transition-all disabled:opacity-65"
          />
          <button
            type="submit"
            id="chat-send-btn"
            disabled={!input.trim() || loading}
            className="p-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl shadow-md hover:shadow-lg disabled:opacity-30 disabled:hover:bg-stone-900 transition-all cursor-pointer flex items-center justify-center shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <p className="text-[10px] text-center text-stone-400 mt-2">
          AI가 작성한 일정은 자동으로 여행 코스에 적용됩니다.
        </p>
      </div>
    </div>
  );
};
