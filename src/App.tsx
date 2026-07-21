import React, { useState, useEffect } from "react";
import { ItineraryDay, Spot, TravelTheme, ChatMessage, SpotCategory } from "./types";
import { INITIAL_ITINERARIES, THEME_DETAILS, DEFAULT_ACCOMMODATION } from "./data";
import { TravelMap } from "./components/TravelMap";
import { ChatAssistant } from "./components/ChatAssistant";
import { 
  Compass, 
  Sparkles, 
  Calendar, 
  MapPin, 
  Plus, 
  Trash2, 
  ArrowUp, 
  ArrowDown, 
  Check, 
  PenTool, 
  RotateCcw, 
  Info, 
  Heart,
  ChevronRight,
  ClipboardList,
  Flame,
  X
} from "lucide-react";

export default function App() {
  // Load initial states
  const [selectedTheme, setSelectedTheme] = useState<TravelTheme>(() => {
    const saved = localStorage.getItem("jeju_theme");
    return (saved as TravelTheme) || "healing";
  });

  const [itinerary, setItinerary] = useState<ItineraryDay[]>(() => {
    const saved = localStorage.getItem("jeju_itinerary");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved itinerary, resetting", e);
      }
    }
    return INITIAL_ITINERARIES.healing;
  });

  const [activeDay, setActiveDay] = useState<number>(1);
  const [selectedSpotId, setSelectedSpotId] = useState<string | null>(null);
  
  // Custom spot adding form states
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSpotName, setNewSpotName] = useState("");
  const [newSpotCategory, setNewSpotCategory] = useState<SpotCategory>("nature");
  const [newSpotTime, setNewSpotTime] = useState("10:00");
  const [newSpotDuration, setNewSpotDuration] = useState("1시간");
  const [newSpotDescription, setNewSpotDescription] = useState("");

  // Chat message state
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem("jeju_chat_history");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return [
      {
        id: "welcome",
        role: "model",
        text: `안녕하세요! 🌴 조천읍 숙소 거점 3박 4일 여행 플래너에 오신 것을 환영합니다! 

에메랄드빛 함덕바다와 오름, 숲으로 가득한 조천읍은 동쪽 전역을 편안하게 탐험하기 가장 완벽한 위치입니다.

좌측 메뉴에서 원하시는 테마(힐링, 미식, 가족, 스냅샷)를 고르시면 최적의 3박 4일 루트가 완성됩니다! 
만약 다른 코스를 추가하고 싶거나, 일정 변경(예: "비가 올 때 갈만한 실내 코스 추가해줘")을 원하시면 저에게 말씀해 주세요! ☺️`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      }
    ];
  });

  // Keep state synced to localStorage
  useEffect(() => {
    localStorage.setItem("jeju_theme", selectedTheme);
  }, [selectedTheme]);

  useEffect(() => {
    localStorage.setItem("jeju_itinerary", JSON.stringify(itinerary));
    // Default select first spot of active day when itinerary changes
    const activeDayObj = itinerary.find(d => d.dayNumber === activeDay);
    if (activeDayObj && activeDayObj.spots.length > 0 && !selectedSpotId) {
      setSelectedSpotId(activeDayObj.spots[0].id);
    }
  }, [itinerary, activeDay]);

  useEffect(() => {
    localStorage.setItem("jeju_chat_history", JSON.stringify(chatHistory));
  }, [chatHistory]);

  // Handle switching theme
  const handleThemeChange = (theme: TravelTheme) => {
    setSelectedTheme(theme);
    setItinerary(INITIAL_ITINERARIES[theme]);
    setActiveDay(1);
    setSelectedSpotId(INITIAL_ITINERARIES[theme][0]?.spots[0]?.id || null);
    
    // Append system message
    const infoMsg: ChatMessage = {
      id: `theme-change-${Date.now()}`,
      role: "model",
      text: `📢 여행 테마가 [${THEME_DETAILS[theme].title}]으로 변경되었습니다. 지도를 보며 일정을 자유롭게 편집하고 궁금한 점은 물어보세요!`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };
    setChatHistory(prev => [...prev, infoMsg]);
  };

  // Reset to theme default
  const handleReset = () => {
    if (window.confirm("일정 편집 내용과 노트를 초기화하고 현재 테마의 기본 일정으로 되돌리시겠습니까?")) {
      setItinerary(INITIAL_ITINERARIES[selectedTheme]);
      setActiveDay(1);
      setSelectedSpotId(INITIAL_ITINERARIES[selectedTheme][0]?.spots[0]?.id || null);
    }
  };

  // Spot actions: Toggle completed
  const handleToggleComplete = (dayNum: number, spotId: string) => {
    setItinerary(prev => 
      prev.map(day => {
        if (day.dayNumber === dayNum) {
          return {
            ...day,
            spots: day.spots.map(spot => 
              spot.id === spotId ? { ...spot, completed: !spot.completed } : spot
            )
          };
        }
        return day;
      })
    );
  };

  // Spot actions: Edit custom note
  const handleSaveNote = (dayNum: number, spotId: string, note: string) => {
    setItinerary(prev => 
      prev.map(day => {
        if (day.dayNumber === dayNum) {
          return {
            ...day,
            spots: day.spots.map(spot => 
              spot.id === spotId ? { ...spot, customNote: note } : spot
            )
          };
        }
        return day;
      })
    );
  };

  // Spot actions: Delete spot
  const handleDeleteSpot = (dayNum: number, spotId: string) => {
    setItinerary(prev => 
      prev.map(day => {
        if (day.dayNumber === dayNum) {
          return {
            ...day,
            spots: day.spots.filter(spot => spot.id !== spotId)
          };
        }
        return day;
      })
    );
    if (selectedSpotId === spotId) {
      setSelectedSpotId(null);
    }
  };

  // Spot actions: Move spot position (for travel sequence/dongseon)
  const handleMoveSpot = (dayNum: number, index: number, direction: "up" | "down") => {
    setItinerary(prev => 
      prev.map(day => {
        if (day.dayNumber === dayNum) {
          const newSpots = [...day.spots];
          const targetIndex = direction === "up" ? index - 1 : index + 1;
          
          if (targetIndex >= 0 && targetIndex < newSpots.length) {
            // Swap items
            const temp = newSpots[index];
            newSpots[index] = newSpots[targetIndex];
            newSpots[targetIndex] = temp;
          }
          return { ...day, spots: newSpots };
        }
        return day;
      })
    );
  };

  // Add custom spot
  const handleAddCustomSpot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSpotName.trim()) return;

    // Generate random coordinate roughly around Jocheon-ri / Hamdeok (East Center right)
    // Jocheon Center coordinates are roughly x: 55-65, y: 20-35
    const rx = Math.floor(Math.random() * 15) + 52;
    const ry = Math.floor(Math.random() * 15) + 22;

    const newSpot: Spot = {
      id: `custom-${Date.now()}`,
      name: newSpotName,
      category: newSpotCategory,
      time: newSpotTime,
      description: newSpotDescription || "사용자가 수동으로 추가한 방문지입니다.",
      duration: newSpotDuration,
      coords: { x: rx, y: ry },
      completed: false,
      customNote: ""
    };

    setItinerary(prev => 
      prev.map(day => {
        if (day.dayNumber === activeDay) {
          return {
            ...day,
            spots: [...day.spots, newSpot]
          };
        }
        return day;
      })
    );

    // Reset Form
    setNewSpotName("");
    setNewSpotDescription("");
    setShowAddForm(false);
    setSelectedSpotId(newSpot.id);
  };

  // Select Spot details
  const getSelectedSpotObj = (): Spot | null => {
    if (!selectedSpotId) return null;
    for (const day of itinerary) {
      const found = day.spots.find(s => s.id === selectedSpotId);
      if (found) return found;
    }
    return null;
  };

  const selectedSpot = getSelectedSpotObj();
  const currentDaySpots = itinerary.find(d => d.dayNumber === activeDay)?.spots || [];
  const currentDayTheme = itinerary.find(d => d.dayNumber === activeDay)?.theme || "";

  // Helper labels & colors
  const getCategoryLabel = (cat: SpotCategory) => {
    switch (cat) {
      case "nature": return "자연 & 명소";
      case "food": return "맛집 & 요리";
      case "cafe": return "카페 & 디저트";
      case "activity": return "액티비티";
      case "culture": return "문화 & 기념품";
    }
  };

  const getCategoryBadgeStyle = (cat: SpotCategory) => {
    switch (cat) {
      case "nature": return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "food": return "bg-orange-50 text-orange-700 border-orange-100";
      case "cafe": return "bg-amber-50 text-amber-700 border-amber-100";
      case "activity": return "bg-sky-50 text-sky-700 border-sky-100";
      case "culture": return "bg-purple-50 text-purple-700 border-purple-100";
    }
  };

  // Stats calculation
  const totalSpots = itinerary.reduce((acc, day) => acc + day.spots.length, 0);
  const completedCount = itinerary.reduce((acc, day) => acc + day.spots.filter(s => s.completed).length, 0);
  
  const categoryStats = itinerary.reduce((acc, day) => {
    day.spots.forEach(spot => {
      acc[spot.category] = (acc[spot.category] || 0) + 1;
    });
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans antialiased pb-12">
      {/* Header */}
      <header className="border-b border-stone-200 bg-white/80 backdrop-blur-md sticky top-0 z-40 transition-all">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-stone-900 text-white rounded-xl flex items-center justify-center shadow-md">
              <Compass className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-stone-900 tracking-tight">제주 조천 3박 4일 동선 플래너</h1>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">AI 추천 매핑</span>
              </div>
              <p className="text-xs text-stone-500">조천읍 신흥리 감성 숙소 거점 최적화 여행 설계</p>
            </div>
          </div>

          {/* Stats quick banner */}
          <div className="flex items-center gap-4 bg-stone-100 rounded-xl px-4 py-2 text-xs border border-stone-200 shrink-0 self-start sm:self-auto">
            <div className="text-stone-600">
              <span className="font-semibold text-stone-900 font-mono">{totalSpots}</span>개 방문지
            </div>
            <div className="h-4 w-[1px] bg-stone-300"></div>
            <div className="text-stone-600 flex items-center gap-1">
              <span className="font-semibold text-emerald-700 font-mono">{completedCount}</span>/{totalSpots} 완료
              <div className="w-16 h-1.5 bg-stone-300 rounded-full overflow-hidden ml-1">
                <div 
                  className="bg-emerald-500 h-full transition-all duration-500"
                  style={{ width: `${totalSpots > 0 ? (completedCount / totalSpots) * 100 : 0}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* LEFT: Core configuration & Day Timelines (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Theme Selectors */}
            <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-sm font-bold text-stone-800 uppercase tracking-wider mb-0.5">여행 스타일 테마 설정</h2>
                  <p className="text-xs text-stone-500">테마를 선택하시면 조천읍 반경의 최적 경로가 자동 적용됩니다.</p>
                </div>
                <button
                  onClick={handleReset}
                  className="text-xs text-stone-500 hover:text-stone-900 border border-stone-200 hover:border-stone-400 px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition-all bg-stone-50"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  기본값 초기화
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {(Object.keys(INITIAL_ITINERARIES) as TravelTheme[]).map((theme) => {
                  const isActive = selectedTheme === theme;
                  const details = THEME_DETAILS[theme];
                  return (
                    <button
                      key={theme}
                      id={`theme-btn-${theme}`}
                      onClick={() => handleThemeChange(theme)}
                      className={`p-3.5 rounded-xl border text-left flex flex-col justify-between h-[100px] cursor-pointer transition-all ${
                        isActive 
                          ? "bg-stone-900 text-white border-stone-900 shadow-md transform scale-[1.02]" 
                          : "bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100 hover:border-stone-300"
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <Sparkles className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-stone-400'}`} />
                        <span className="font-bold text-xs">{details.title}</span>
                      </div>
                      <p className={`text-[10px] leading-tight ${isActive ? 'text-stone-300' : 'text-stone-500'}`}>
                        {details.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Theme Explanations */}
              <div className="mt-4 bg-stone-50 border border-stone-200/60 rounded-xl p-3 flex items-start gap-2.5 text-xs text-stone-600">
                <Info className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <span className="font-semibold text-stone-800">선택한 테마:</span> {THEME_DETAILS[selectedTheme].description}
                </p>
              </div>
            </div>

            {/* Day Switcher Tab & Actions */}
            <div className="bg-white border border-stone-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
              
              {/* Day Navigation Bar */}
              <div className="flex items-center justify-between border-b border-stone-200 bg-stone-50/60 px-5 py-3">
                <div className="flex items-center gap-1 bg-stone-200/80 p-1 rounded-xl">
                  {[1, 2, 3, 4].map((dayNum) => (
                    <button
                      key={dayNum}
                      id={`day-tab-${dayNum}`}
                      onClick={() => setActiveDay(dayNum)}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        activeDay === dayNum
                          ? "bg-white text-stone-900 shadow-sm"
                          : "text-stone-600 hover:text-stone-900"
                      }`}
                    >
                      DAY {dayNum}
                    </button>
                  ))}
                </div>

                <button
                  id="add-spot-btn"
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="bg-stone-900 hover:bg-stone-800 text-white text-xs px-3 py-2 rounded-lg flex items-center gap-1 shadow-sm font-bold cursor-pointer transition-all shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  새 방문지 추가
                </button>
              </div>

              {/* Add Spot Form (Conditional) */}
              {showAddForm && (
                <div className="p-5 border-b border-stone-100 bg-stone-50/80 animate-[slideDown_0.2s_ease-out]">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-xs text-stone-800 uppercase tracking-wider">
                      DAY {activeDay}에 커스텀 일정 추가하기
                    </h3>
                    <button 
                      onClick={() => setShowAddForm(false)}
                      className="p-1 hover:bg-stone-200 rounded-full"
                    >
                      <X className="w-4 h-4 text-stone-500" />
                    </button>
                  </div>
                  <form onSubmit={handleAddCustomSpot} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] font-bold text-stone-600">방문지 이름</label>
                      <input
                        type="text"
                        required
                        value={newSpotName}
                        onChange={(e) => setNewSpotName(e.target.value)}
                        placeholder="예: 조천 만세동산"
                        className="bg-white border border-stone-200 focus:border-stone-400 rounded-lg p-2 text-xs focus:outline-none"
                      />
                    </div>
                    
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] font-bold text-stone-600">일정 분류</label>
                      <select
                        value={newSpotCategory}
                        onChange={(e) => setNewSpotCategory(e.target.value as SpotCategory)}
                        className="bg-white border border-stone-200 focus:border-stone-400 rounded-lg p-2 text-xs focus:outline-none"
                      >
                        <option value="nature">자연 & 명소</option>
                        <option value="food">맛집 & 요리</option>
                        <option value="cafe">카페 & 디저트</option>
                        <option value="activity">액티비티 & 체험</option>
                        <option value="culture">문화 & 소품숍</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] font-bold text-stone-600">방문 예정 시각</label>
                      <input
                        type="text"
                        value={newSpotTime}
                        onChange={(e) => setNewSpotTime(e.target.value)}
                        placeholder="예: 11:30"
                        className="bg-white border border-stone-200 focus:border-stone-400 rounded-lg p-2 text-xs focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] font-bold text-stone-600">소요 시간</label>
                      <input
                        type="text"
                        value={newSpotDuration}
                        onChange={(e) => setNewSpotDuration(e.target.value)}
                        placeholder="예: 1시간 30분"
                        className="bg-white border border-stone-200 focus:border-stone-400 rounded-lg p-2 text-xs focus:outline-none"
                      />
                    </div>

                    <div className="md:col-span-4 flex flex-col gap-1.5">
                      <label className="text-[11px] font-bold text-stone-600">설명 및 방문 팁</label>
                      <textarea
                        value={newSpotDescription}
                        onChange={(e) => setNewSpotDescription(e.target.value)}
                        placeholder="추천 메뉴나 예약 정보, 주차 정보 등을 기입하세요."
                        rows={2}
                        className="bg-white border border-stone-200 focus:border-stone-400 rounded-lg p-2 text-xs focus:outline-none"
                      />
                    </div>

                    <div className="md:col-span-4 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setShowAddForm(false)}
                        className="text-stone-500 hover:text-stone-800 text-xs px-4 py-2 rounded-lg font-semibold"
                      >
                        취소
                      </button>
                      <button
                        type="submit"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-5 py-2 rounded-lg font-bold shadow-xs cursor-pointer transition-all"
                      >
                        저장하기
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Day Theme Title */}
              <div className="p-5 border-b border-stone-100 bg-stone-50/30 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-stone-500" />
                <h3 className="font-bold text-sm text-stone-800">
                  DAY {activeDay} 테마 : <span className="text-stone-950">{currentDayTheme}</span>
                </h3>
              </div>

              {/* Timelines Spots list */}
              <div className="p-5 space-y-4">
                {currentDaySpots.length === 0 ? (
                  <div className="text-center py-12 text-stone-400 text-xs">
                    아직 추가된 방문 일정이 없습니다. 우측 AI 가이드에게 일정을 추천받거나 직접 추가해 보세요!
                  </div>
                ) : (
                  currentDaySpots.map((spot, index) => {
                    const isSelected = selectedSpotId === spot.id;
                    return (
                      <div
                        key={spot.id}
                        id={`spot-card-${spot.id}`}
                        onClick={() => setSelectedSpotId(spot.id)}
                        className={`border rounded-xl p-4 transition-all duration-200 cursor-pointer flex flex-col gap-3 relative ${
                          spot.completed 
                            ? "bg-stone-50/50 border-stone-200 opacity-60" 
                            : isSelected
                              ? "bg-white border-stone-800 shadow-md ring-1 ring-stone-900"
                              : "bg-white border-stone-200 hover:border-stone-300 shadow-xs"
                        }`}
                      >
                        {/* Completion Strike Line */}
                        {spot.completed && (
                          <div className="absolute inset-0 bg-stone-100/5 hover:bg-stone-100/15 cursor-pointer rounded-xl z-10" />
                        )}

                        <div className="flex items-start justify-between gap-4 relative z-20">
                          {/* Spot details */}
                          <div className="flex items-start gap-3">
                            {/* Spot Sequence Circle */}
                            <span className="font-mono text-xs font-bold bg-stone-900 text-white rounded-full w-5 h-5 flex items-center justify-center shrink-0 mt-0.5">
                              {index + 1}
                            </span>
                            
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <h4 className={`font-bold text-sm text-stone-900 ${spot.completed ? 'line-through text-stone-400' : ''}`}>
                                  {spot.name}
                                </h4>
                                <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold border ${getCategoryBadgeStyle(spot.category)}`}>
                                  {getCategoryLabel(spot.category)}
                                </span>
                                <span className="text-[10px] text-stone-400 font-mono flex items-center gap-1">
                                  ⏱️ {spot.time} 도착 예정 ({spot.duration})
                                </span>
                              </div>
                              <p className={`text-xs text-stone-600 mt-1.5 leading-relaxed ${spot.completed ? 'text-stone-400' : ''}`}>
                                {spot.description}
                              </p>
                            </div>
                          </div>

                          {/* Quick Controls */}
                          <div className="flex items-center gap-1.5 shrink-0 ml-2" onClick={e => e.stopPropagation()}>
                            {/* Sequence adjusters */}
                            <button
                              disabled={index === 0}
                              onClick={() => handleMoveSpot(activeDay, index, "up")}
                              className="p-1 hover:bg-stone-100 rounded-md border border-stone-200 disabled:opacity-30 cursor-pointer"
                              title="순서 위로"
                            >
                              <ArrowUp className="w-3.5 h-3.5 text-stone-600" />
                            </button>
                            <button
                              disabled={index === currentDaySpots.length - 1}
                              onClick={() => handleMoveSpot(activeDay, index, "down")}
                              className="p-1 hover:bg-stone-100 rounded-md border border-stone-200 disabled:opacity-30 cursor-pointer"
                              title="순서 아래로"
                            >
                              <ArrowDown className="w-3.5 h-3.5 text-stone-600" />
                            </button>

                            {/* Completed Status Check */}
                            <button
                              onClick={() => handleToggleComplete(activeDay, spot.id)}
                              className={`p-1.5 rounded-md border cursor-pointer transition-all ${
                                spot.completed
                                  ? "bg-emerald-600 border-emerald-600 text-white"
                                  : "hover:bg-emerald-50 border-stone-200 text-stone-400 hover:text-emerald-600"
                              }`}
                              title={spot.completed ? "방문 취소" : "방문 완료 표시"}
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>

                            {/* Delete Spot */}
                            <button
                              onClick={() => {
                                if (window.confirm(`'${spot.name}' 일정을 삭제하시겠습니까?`)) {
                                  handleDeleteSpot(activeDay, spot.id);
                                }
                              }}
                              className="p-1.5 hover:bg-rose-50 border border-stone-200 hover:border-rose-200 rounded-md text-stone-400 hover:text-rose-600 cursor-pointer"
                              title="일정 삭제"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Custom Memo/Note editor */}
                        <div className="border-t border-stone-100 pt-3 flex items-center gap-2 relative z-20" onClick={e => e.stopPropagation()}>
                          <PenTool className="w-3 h-3 text-stone-400" />
                          <input
                            type="text"
                            value={spot.customNote || ""}
                            onChange={(e) => handleSaveNote(activeDay, spot.id, e.target.value)}
                            placeholder="개인 메모 기입 (예: 전복 물회 시키기, 15시 예약 완료)"
                            className="flex-1 bg-transparent text-xs text-stone-600 placeholder-stone-400 border-none p-0 focus:ring-0 focus:outline-none"
                          />
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Travel Guide Tips section */}
            <div className="bg-stone-900 text-stone-100 border border-stone-800 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 bg-emerald-500 text-stone-950 rounded-xl">
                  <ClipboardList className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">조천읍 여행 마스터의 실용 팁</h3>
                  <ul className="text-xs text-stone-400 space-y-1.5 mt-2 list-disc list-inside leading-relaxed">
                    <li><span className="text-stone-200 font-semibold">대중교통보다는 렌터카:</span> 조천읍 중산간 숲길과 오름들은 버스 배차 간격이 매우 기니 렌터카가 편리합니다.</li>
                    <li><span className="text-stone-200 font-semibold">예약 필수 업장:</span> 동백동산 가이드는 최소 2일 전, 그리고 유명 흑돼지 식당은 테이블링 앱 예약을 권장합니다.</li>
                    <li><span className="text-stone-200 font-semibold">날씨 변수 대비:</span> 산간 오름과 바다 날씨가 무척 다릅니다. 비가 올 땐 실내 미술관이나 카페 다니쉬 등 실내 코스로 신속히 우회하세요.</li>
                  </ul>
                </div>
              </div>
              <div className="shrink-0 flex flex-col gap-1.5 justify-center items-center bg-stone-800/60 p-4 rounded-xl border border-stone-700/80 min-w-[150px]">
                <Flame className="w-5 h-5 text-amber-500 animate-bounce" />
                <span className="text-xs font-semibold text-stone-300">조천읍 동선 완료율</span>
                <span className="font-mono text-xl font-black text-emerald-400">
                  {totalSpots > 0 ? Math.round((completedCount / totalSpots) * 100) : 0}%
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: Map & Gemini Interactive Chat (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Travel Map Visualizer */}
            <div className="h-[430px] md:h-[480px] lg:h-[450px]">
              <TravelMap
                spots={currentDaySpots}
                selectedSpotId={selectedSpotId}
                onSelectSpot={(id) => setSelectedSpotId(id)}
              />
            </div>

            {/* Selected Spot Detail Panel */}
            {selectedSpot && (
              <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm animate-[fadeIn_0.2s_ease-out]">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">상세 팁 및 맛집 연계</span>
                </div>
                <h4 className="font-bold text-sm text-stone-900 mb-1">{selectedSpot.name}</h4>
                <div className="flex gap-1.5 mb-3">
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-semibold border ${getCategoryBadgeStyle(selectedSpot.category)}`}>
                    {getCategoryLabel(selectedSpot.category)}
                  </span>
                  <span className="text-[9px] bg-stone-100 text-stone-600 px-1.5 py-0.5 rounded-md border border-stone-200 font-mono">
                    소요: {selectedSpot.duration}
                  </span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed mb-4 whitespace-pre-line">
                  {selectedSpot.description}
                </p>

                {selectedSpot.customNote && (
                  <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-3 text-xs text-stone-700">
                    <span className="font-bold text-emerald-800">나의 메모:</span> {selectedSpot.customNote}
                  </div>
                )}
              </div>
            )}

            {/* Gemini Travel Companion Chat */}
            <div className="h-[520px] lg:h-[500px]">
              <ChatAssistant
                currentItinerary={itinerary}
                onUpdateItinerary={(newItinerary) => {
                  setItinerary(newItinerary);
                  setActiveDay(1); // Auto-jump to day 1 to see the loaded custom itinerary
                }}
                onAddMessage={(msg) => setChatHistory(prev => [...prev, msg])}
                chatHistory={chatHistory}
              />
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-stone-200 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-stone-500">
          © 2026 Jeju Jocheon Travel Planner. Crafted with high precision and modern AI.
        </p>
        <div className="flex items-center gap-1.5 text-xs text-stone-400">
          <span>제주도 조천읍으로 떠나는 3박 4일, 늘 설레고 가슴뛰는 쉼이 되기를 소망합니다.</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
        </div>
      </footer>
    </div>
  );
}
