import React from "react";
import { Spot } from "../types";
import { DEFAULT_ACCOMMODATION } from "../data";
import { MapPin, Home, ArrowRight, TreePine, Utensils, Coffee, Sparkles, Map } from "lucide-react";

interface TravelMapProps {
  spots: Spot[];
  selectedSpotId: string | null;
  onSelectSpot: (id: string) => void;
}

export const TravelMap: React.FC<TravelMapProps> = ({
  spots,
  selectedSpotId,
  onSelectSpot,
}) => {
  // SVG size is 100% responsive, coords are from 0 to 100 inside viewBox="0 0 100 80"
  
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "nature":
        return <TreePine className="w-3 h-3 text-emerald-600" />;
      case "food":
        return <Utensils className="w-3 h-3 text-orange-600" />;
      case "cafe":
        return <Coffee className="w-3 h-3 text-amber-600" />;
      case "activity":
        return <Sparkles className="w-3 h-3 text-sky-600" />;
      default:
        return <MapPin className="w-3 h-3 text-gray-600" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "nature":
        return "bg-emerald-100 border-emerald-400 text-emerald-700";
      case "food":
        return "bg-orange-100 border-orange-400 text-orange-700";
      case "cafe":
        return "bg-amber-100 border-amber-400 text-amber-700";
      case "activity":
        return "bg-sky-100 border-sky-400 text-sky-700";
      default:
        return "bg-gray-100 border-gray-400 text-gray-700";
    }
  };

  return (
    <div id="travel-map-card" className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-emerald-50 text-emerald-700 rounded-lg">
            <Map className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-stone-900 text-sm">제주 동선 시각화 지도</h3>
            <p className="text-xs text-stone-500">조천읍 거점의 동선 흐름을 확인해 보세요</p>
          </div>
        </div>
        <div className="flex gap-3 text-xs text-stone-500">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 bg-orange-400 rounded-full"></span> 맛집
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 bg-amber-400 rounded-full"></span> 카페
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full"></span> 자연/명소
          </span>
        </div>
      </div>

      {/* Map Area */}
      <div className="relative flex-1 bg-gradient-to-br from-sky-50 to-teal-50/20 rounded-xl border border-stone-100 min-h-[260px] md:min-h-[340px] flex items-center justify-center p-2">
        <svg
          viewBox="0 0 100 65"
          className="w-full h-full max-h-[420px] select-none"
        >
          {/* Subtle grid pattern background */}
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(0,0,0,0.015)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100" height="65" fill="url(#grid)" />

          {/* Jeju Island Path (Styled stylized SVG map of Jeju) */}
          <path
            d="M 15,35 
               C 12,28 18,20 25,18 
               C 35,15 45,17 55,16 
               C 65,15 75,12 85,20 
               C 92,27 95,35 90,42 
               C 85,48 78,51 70,52 
               C 60,53 50,55 40,54 
               C 30,53 20,52 16,46 
               C 12,41 18,37 15,35 Z"
            fill="#f7f6f2"
            stroke="#e2e0d8"
            strokeWidth="1.2"
            filter="drop-shadow(0px 2px 4px rgba(27, 38, 59, 0.04))"
            className="transition-colors duration-300"
          />

          {/* Mt. Halla (Center of Jeju) */}
          <g transform="translate(50, 35)">
            <ellipse cx="0" cy="0" rx="6" ry="3" fill="#e9e7e1" />
            <path d="M -4,0 L 0,-6 L 4,0 Z" fill="#d9d7ce" />
            <text x="0" y="5" textAnchor="middle" className="text-[2.5px] font-bold fill-stone-400">한라산 (1,947m)</text>
          </g>

          {/* Connecting Routes (Dongseon Lines) */}
          {spots.length > 1 && (
            <path
              d={spots.map((spot, index) => `${index === 0 ? 'M' : 'L'} ${spot.coords.x},${spot.coords.y}`).join(' ')}
              fill="none"
              stroke="#fb923c"
              strokeWidth="0.8"
              strokeDasharray="2,2"
              className="animate-[dash_20s_linear_infinite]"
            />
          )}

          {/* Accommodation Base Pulse */}
          <g transform={`translate(${DEFAULT_ACCOMMODATION.coords.x}, ${DEFAULT_ACCOMMODATION.coords.y})`}>
            <circle r="4" fill="#10b981" fillOpacity="0.15" className="animate-ping" />
            <circle r="2.2" fill="#10b981" />
          </g>

          {/* Plotting Spots */}
          {spots.map((spot, idx) => {
            const isSelected = selectedSpotId === spot.id;
            return (
              <g
                key={spot.id}
                transform={`translate(${spot.coords.x}, ${spot.coords.y})`}
                className="cursor-pointer group"
                onClick={() => onSelectSpot(spot.id)}
              >
                {/* Spot Circle */}
                <circle
                  r={isSelected ? 3.5 : 2.5}
                  fill={
                    spot.category === "food" ? "#f97316" : 
                    spot.category === "cafe" ? "#d97706" : 
                    spot.category === "nature" ? "#10b981" : 
                    spot.category === "activity" ? "#0284c7" : "#6b7280"
                  }
                  stroke="#ffffff"
                  strokeWidth="0.6"
                  className="transition-all duration-300 group-hover:scale-125 shadow-sm"
                />
                
                {/* Spot Index Number inside */}
                <text
                  x="0"
                  y="0.8"
                  textAnchor="middle"
                  className="text-[2px] font-bold fill-white"
                >
                  {idx + 1}
                </text>

                {/* Spot Label (shown for all, larger/bolder if selected) */}
                <g transform="translate(0, -4)">
                  <rect
                    x="-10"
                    y="-3"
                    width="20"
                    height="4.5"
                    rx="1"
                    fill="white"
                    fillOpacity="0.9"
                    stroke={isSelected ? "#1e293b" : "#e2e0d8"}
                    strokeWidth="0.3"
                  />
                  <text
                    x="0"
                    y="0.2"
                    textAnchor="middle"
                    className={`text-[2.2px] font-medium ${isSelected ? 'fill-stone-900 font-bold' : 'fill-stone-600'}`}
                  >
                    {spot.name.length > 6 ? spot.name.slice(0, 5) + '..' : spot.name}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>

        {/* Floating Legends */}
        <div className="absolute bottom-3 left-3 flex flex-col gap-1.5 bg-white/90 backdrop-blur-md p-2.5 rounded-lg border border-stone-200/80 shadow-xs max-w-[160px]">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-800 border-b border-stone-100 pb-1">
            <Home className="w-3.5 h-3.5 text-emerald-600" />
            <span>조천읍 숙소 (Base)</span>
          </div>
          <p className="text-[10px] text-stone-500 leading-tight">
            신흥리 오션뷰 숙소거점. 매일 아침 여기서 일정을 시작해 복귀합니다.
          </p>
        </div>
      </div>

      {/* Active Spot Detail Quick View */}
      {spots.length > 0 && (
        <div className="mt-4 border-t border-stone-100 pt-4">
          <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">오늘의 경로 요약</h4>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            {spots.map((spot, idx) => (
              <React.Fragment key={spot.id}>
                {idx > 0 && <ArrowRight className="w-3 h-3 text-stone-300 shrink-0" />}
                <button
                  id={`quick-spot-${spot.id}`}
                  onClick={() => onSelectSpot(spot.id)}
                  className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-left shrink-0 transition-all ${
                    selectedSpotId === spot.id
                      ? "bg-stone-900 text-white border-stone-900 shadow-xs"
                      : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100"
                  }`}
                >
                  <span className="font-mono text-[10px] font-bold bg-stone-200 text-stone-800 rounded-full w-4 h-4 flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="font-medium max-w-[70px] truncate">{spot.name}</span>
                </button>
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
