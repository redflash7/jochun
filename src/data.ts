import { ItineraryDay, TravelTheme } from "./types";

export const DEFAULT_ACCOMMODATION = {
  name: "조천읍 감성 숙소 (홈베이스)",
  address: "제주특별자치도 제주시 조천읍 신흥리 일대",
  coords: { x: 58, y: 24 }
};

export const THEME_DETAILS = {
  healing: {
    title: "초록빛 힐링 & 자연 코스",
    subtitle: "곶자왈 숲길과 서우봉 노을 아래에서 만나는 온전한 쉼",
    description: "바쁜 일상에서 벗어나 조천의 울창한 숲과 에메랄드빛 해변에서 조용히 사색하고 재충전하는 힐링 중심 코스입니다."
  },
  foodie: {
    title: "제주 로컬 식도락 코스",
    subtitle: "흑돼지부터 고등어회, 숨겨진 빵지순례 맛집까지",
    description: "제주 동북부 조천·구좌 지역의 찐 맛집들을 중심으로 이동 동선을 촘촘하게 구성한 미식가용 스페셜 코스입니다."
  },
  family: {
    title: "가족 행복 추억 코스",
    subtitle: "아이부터 부모님까지 모두가 만족하는 편안하고 즐거운 여행",
    description: "에코랜드 기차 여행, 바다 모래놀이, 이동 거리가 짧고 보행이 편리한 코스 위주로 구성되어 안전하고 다정한 가족 여행 코스입니다."
  },
  photo: {
    title: "인생샷 & 감성 카페 투어",
    subtitle: "인스타그램 핫플레이스와 파스텔톤 인생사진 명소",
    description: "조천 스위스마을의 컬러풀한 벽면, 비밀의 숲, 서우봉의 노을 등 카메라만 대면 화보가 되는 감성 명소와 감각적인 카페 중심 코스입니다."
  }
};

export const INITIAL_ITINERARIES: Record<TravelTheme, ItineraryDay[]> = {
  healing: [
    {
      dayNumber: 1,
      theme: "제주 도착과 서우봉 노을 쉼",
      spots: [
        {
          id: "h-d1-1",
          name: "제주국제공항",
          category: "nature",
          time: "14:00",
          description: "설레는 마음으로 제주 공항에 도착합니다. 동쪽 해안도로를 따라 조천읍 숙소 방향으로 여유롭게 드라이브를 즐겨보세요.",
          duration: "30분",
          coords: { x: 28, y: 24 }
        },
        {
          id: "h-d1-2",
          name: "조천읍 숙소 체크인",
          category: "culture",
          time: "15:30",
          description: "조천읍에 위치한 아늑하고 평화로운 숙소에 짐을 풀고 잠시 휴식을 취합니다. 마당이나 동네 골목을 가볍게 산책해보세요.",
          duration: "1시간",
          coords: { x: 58, y: 24 }
        },
        {
          id: "h-d1-3",
          name: "함덕해수욕장 & 서우봉 산책",
          category: "nature",
          time: "17:00",
          description: "제주 3대 바다로 꼽히는 함덕 해변의 잔잔한 파도소리를 듣고, 서우봉 산책로에 올라 아름다운 해안선과 한라산 뒤로 넘어가는 붉은 저녁 노을을 감상합니다.",
          duration: "2시간",
          coords: { x: 62, y: 20 }
        },
        {
          id: "h-d1-4",
          name: "저녁식사: 조천 곱들락",
          category: "food",
          time: "19:00",
          description: "함덕 해변 근처의 유명 흑돼지 전문점으로, 숙성 잘 된 두툼한 목살과 쫄깃한 삼겹살을 직원이 직접 구워주어 가족과 조용히 대화하며 식사하기 좋습니다.",
          duration: "1시간 30분",
          coords: { x: 61, y: 21 }
        }
      ]
    },
    {
      dayNumber: 2,
      theme: "신비로운 곶자왈과 건강식 밥상",
      spots: [
        {
          id: "h-d2-1",
          name: "동백동산 (선흘 곶자왈)",
          category: "nature",
          time: "10:00",
          description: "세계 람사르 습지로 등록된 신비로운 상록수림입니다. 먼지 없이 맑은 피톤치드를 듬뿍 마시며 자연이 빚어낸 원시림 습지를 걸어봅니다.",
          duration: "2시간",
          coords: { x: 64, y: 34 }
        },
        {
          id: "h-d2-2",
          name: "점심식사: 선흘곶 쌈밥",
          category: "food",
          time: "12:30",
          description: "동백동산 근처의 정갈한 향토 음식점으로, 갓 삶은 야들야들한 돔베고기(수육)와 고등어구이, 그리고 신선한 쌈채소와 정성 가득한 나물 밑반찬이 제공됩니다.",
          duration: "1시간",
          coords: { x: 63, y: 36 }
        },
        {
          id: "h-d2-3",
          name: "다희연 (짚라인 & 동굴카페)",
          category: "activity",
          time: "14:00",
          description: "드넓은 유기농 녹차밭을 산책하고, 동굴을 개조하여 만든 독특한 지하 카페에서 진한 말차 아이스크림이나 말차 라떼를 즐기며 조용히 머무릅니다.",
          duration: "1시간 30분",
          coords: { x: 60, y: 44 }
        },
        {
          id: "h-d2-4",
          name: "오션뷰 카페: 델문도 (Delmoondo)",
          category: "cafe",
          time: "16:00",
          description: "함덕 해수욕장 모래사장 바로 한복판에 위치해 있어 마치 바다 위에 떠 있는 듯한 착각을 불러일으킵니다. 시원한 파도를 바라보며 커피 한 잔의 쉼표를 찍어보세요.",
          duration: "1시간 30분",
          coords: { x: 63, y: 19 }
        }
      ]
    },
    {
      dayNumber: 3,
      theme: "울창한 사려니숲길과 동쪽 오름 드라이브",
      spots: [
        {
          id: "h-d3-1",
          name: "사려니숲길 (붉은오름 입구)",
          category: "nature",
          time: "10:00",
          description: "곧게 뻗은 삼나무가 하늘을 찌를 듯 솟아있는 환상적인 숲길입니다. 평탄하게 깔린 무장애 나눔길이 있어 남녀노소 편하게 맨발 또는 가벼운 산책으로 힐링하기 좋습니다.",
          duration: "1시간 30분",
          coords: { x: 50, y: 62 }
        },
        {
          id: "h-d3-2",
          name: "점심식사: 교래 손칼국수",
          category: "food",
          time: "12:00",
          description: "사려니숲길 인근 교래 토종닭마을의 터줏대감입니다. 걸쭉하고 고소한 닭칼국수와 바지락칼국수가 유명하며, 메밀 야채전도 강력 추천합니다.",
          duration: "1시간",
          coords: { x: 53, y: 58 }
        },
        {
          id: "h-d3-3",
          name: "산굼부리 분화구",
          category: "nature",
          time: "13:30",
          description: "천연기념물로 지정된 거대한 분화구 오름입니다. 사계절 아름답지만 특히 가을철에는 은빛 억새가 장관을 이루며, 완만한 경사로를 걸으며 보는 한라산 뷰가 빼어납니다.",
          duration: "1시간 30분",
          coords: { x: 56, y: 60 }
        },
        {
          id: "h-d3-4",
          name: "저녁식사: 함덕 뜰채",
          category: "food",
          time: "18:00",
          description: "싱싱한 갈치조림과 은빛 갈치회, 쫄깃한 고등어회 세트를 파는 조천 대표 횟집입니다. 비리지 않고 달콤 짭조름한 양념이 밥도둑입니다.",
          duration: "1시간 30분",
          coords: { x: 62, y: 21 }
        }
      ]
    },
    {
      dayNumber: 4,
      theme: "바다의 추억을 간직한 채 일상으로",
      spots: [
        {
          id: "h-d4-1",
          name: "삼양 검은모래해변",
          category: "nature",
          time: "10:00",
          description: "철분이 함유되어 모래가 검은색을 띠는 이색적인 해변입니다. 따뜻한 검은 모래에 발을 담그는 모래찜질이 피로 해소에 탁월합니다.",
          duration: "1시간",
          coords: { x: 42, y: 22 }
        },
        {
          id: "h-d4-2",
          name: "선물가게: 조천댁 상점",
          category: "culture",
          time: "11:30",
          description: "조천읍 옛 돌담집 골목에 자리 잡은 고즈넉한 기념품 편집숍입니다. 제주 감성이 물씬 풍기는 수공예 캔들, 소품, 엽서 등을 구경하고 작은 기념품을 골라보세요.",
          duration: "100분",
          coords: { x: 57, y: 23 }
        },
        {
          id: "h-d4-3",
          name: "점심식사: 춘심이네 3호점",
          category: "food",
          time: "13:00",
          description: "고기국수와 비빔국수, 돔베고기를 깔끔하게 한 상 차림으로 먹을 수 있어 공항으로 돌아가기 전 마지막 제주의 깊은 맛을 느끼기 좋습니다.",
          duration: "1시간",
          coords: { x: 38, y: 24 }
        },
        {
          id: "h-d4-4",
          name: "제주국제공항 출발",
          category: "nature",
          time: "15:00",
          description: "렌터카를 반납하고 제주에서의 행복했던 3박 4일 일정을 마무리하며 공항에 도착합니다.",
          duration: "30분",
          coords: { x: 28, y: 24 }
        }
      ]
    }
  ],
  foodie: [
    {
      dayNumber: 1,
      theme: "도착 즉시 시작하는 흑돼지와 바다향",
      spots: [
        {
          id: "f-d1-1",
          name: "제주국제공항 도착",
          category: "nature",
          time: "14:00",
          description: "공항 도착 후 숨겨진 조천 식도락 대장정을 위해 신속하게 렌터카를 인수합니다.",
          duration: "30분",
          coords: { x: 28, y: 24 }
        },
        {
          id: "f-d1-2",
          name: "우진해장국 (간식 타임)",
          category: "food",
          time: "14:40",
          description: "줄 서서 먹는 고사리육개장의 대명사입니다. 잘게 찢은 고사리와 고기가 녹아들어 걸쭉하고 구수한 명품 육개장으로 위장을 깨워줍니다.",
          duration: "1시간",
          coords: { x: 32, y: 23 }
        },
        {
          id: "f-d1-3",
          name: "숙소 여장 풀기",
          category: "culture",
          time: "16:20",
          description: "조천읍 숙소에 체크인 후 편안한 옷으로 갈아입고 메인 저녁 식사를 준비합니다.",
          duration: "40분",
          coords: { x: 58, y: 24 }
        },
        {
          id: "f-d1-4",
          name: "함덕 곱들락 흑돼지 저녁",
          category: "food",
          time: "18:00",
          description: "두껍게 썬 제주산 명품 흑돼지를 고추장아찌, 갈치속젓, 고사리와 함께 구워 먹는 함덕 필수 맛집입니다. 백김치와의 조화가 최고입니다.",
          duration: "2시간",
          coords: { x: 61, y: 21 }
        }
      ]
    },
    {
      dayNumber: 2,
      theme: "현지인 향토 밥상과 빵지순례 코스",
      spots: [
        {
          id: "f-d2-1",
          name: "아침: 상춘재",
          category: "food",
          time: "10:00",
          description: "청와대 셰프 출신 사장님이 운영하시는 웰빙 한식당입니다. 꼬막 비빔밥과 뭉게(돌문어) 비빔밥이 아주 유명하며 정갈한 반찬이 예술입니다.",
          duration: "1시간",
          coords: { x: 48, y: 35 }
        },
        {
          id: "f-d2-2",
          name: "다니쉬 (Danish) 베이커리 카페",
          category: "cafe",
          time: "11:30",
          description: "빨간 벽돌집 인테리어가 예쁜 함덕의 베이커리 맛집입니다. 바삭 촉촉한 까눌레와 풍미 깊은 버터 스콘, 시그니처 크림커피가 유명합니다.",
          duration: "1시간 30분",
          coords: { x: 62, y: 20 }
        },
        {
          id: "f-d2-3",
          name: "함덕해안도로 드라이브 & 서우봉 산책",
          category: "nature",
          time: "13:30",
          description: "배를 비우기 위해 파란 바다를 감상하며 서우봉 언덕을 가볍게 올라봅니다. 조천 앞바다의 에메랄드빛이 눈부십니다.",
          duration: "1시간 30분",
          coords: { x: 62, y: 20 }
        },
        {
          id: "f-d2-4",
          name: "저녁: 조천 뜰채 갈치조림&고등어회",
          category: "food",
          time: "17:30",
          description: "제주에 오면 무조건 먹어야 하는 고등어회! 기름지고 고소한 고등어회를 특제 간장 양념장과 김에 싸서 먹고, 칼칼한 은갈치조림으로 완벽한 마무리를 합니다.",
          duration: "2시간",
          coords: { x: 62, y: 21 }
        }
      ]
    },
    {
      dayNumber: 3,
      theme: "우도/성산 정복과 갈치 & 전복",
      spots: [
        {
          id: "f-d3-1",
          name: "동복리 회국수 (곰막식당)",
          category: "food",
          time: "10:30",
          description: "성게국수와 회국수가 유명한 식당입니다. 쫄깃한 면발에 매콤새콤한 양념과 두툼한 활어회가 듬뿍 올라간 회국수는 아침 겸 점심으로 최고입니다.",
          duration: "1시간",
          coords: { x: 68, y: 19 }
        },
        {
          id: "f-d3-2",
          name: "평대리 명진전복",
          category: "food",
          time: "13:00",
          description: "수요미식회에 소개된 전국적인 전복 맛집입니다. 대기가 길지만, 돌솥을 열었을 때 퍼지는 전복 내장의 녹색 밥과 바삭하게 구워진 고등어 한 마리는 그 가치가 충분합니다.",
          duration: "1시간 30분",
          coords: { x: 78, y: 24 }
        },
        {
          id: "f-d3-3",
          name: "월정리 해변 감성 카페",
          category: "cafe",
          time: "15:00",
          description: "에메랄드 해변을 바라보며 구좌의 특산물인 당근으로 만든 '구좌 당근케이크'와 시원한 아메리카노를 마시며 여유를 즐깁니다.",
          duration: "1시간 30분",
          coords: { x: 74, y: 21 }
        },
        {
          id: "f-d3-4",
          name: "조천 로컬 치킨: 소금바치 순이네",
          category: "food",
          time: "18:00",
          description: "조천에서 조금 더 동쪽으로 이동해 종달리에 위치한 식당입니다. 매콤한 양념에 불향이 가득한 돌문어볶음과 소면의 만남은 제주에서만 맛볼 수 있는 소울 푸드입니다.",
          duration: "1시간 30분",
          coords: { x: 86, y: 30 }
        }
      ]
    },
    {
      dayNumber: 4,
      theme: "아쉬운 해장과 마지막 달콤함",
      spots: [
        {
          id: "f-d4-1",
          name: "아침: 함덕 신설오름",
          category: "food",
          time: "10:00",
          description: "제주도민의 찐 로컬 해장국 맛집입니다. 몸국(모자반국)과 고기국수가 대표 메뉴이며, 걸쭉하고 진한 메밀 가루 국물이 묵은 피로를 말끔하게 씻어줍니다.",
          duration: "1시간",
          coords: { x: 62, y: 22 }
        },
        {
          id: "f-d4-2",
          name: "조천 스위스마을 베이커리 투어",
          category: "culture",
          time: "11:30",
          description: "알록달록 파스텔톤 건물이 늘어선 스위스마을의 숨은 디저트 공방과 소품 숍들을 구경하며 소화시킵니다.",
          duration: "1시간 30분",
          coords: { x: 55, y: 34 }
        },
        {
          id: "f-d4-3",
          name: "제주 동문시장 푸드투어",
          category: "food",
          time: "13:30",
          description: "공항으로 가기 전 마지막 미식 여행! 전복김밥, 랍스터 마요 구이, 귤하르방 빵 등 시장 먹거리를 공략하고 한라봉과 오메기떡을 선물용으로 구매합니다.",
          duration: "1시간 30분",
          coords: { x: 35, y: 24 }
        },
        {
          id: "f-d4-4",
          name: "제주공항 면세점 & 출발",
          category: "nature",
          time: "15:30",
          description: "3박 4일간의 제주 미식 지도를 마음속에 깊이 새기고 서울행 비행기에 탑승합니다.",
          duration: "30分",
          coords: { x: 28, y: 24 }
        }
      ]
    }
  ],
  family: [
    {
      dayNumber: 1,
      theme: "모래놀이와 맛있는 흑돼지 한 마당",
      spots: [
        {
          id: "fa-d1-1",
          name: "제주공항 환대",
          category: "nature",
          time: "13:30",
          description: "가족들과 함께 편안한 대형 차량이나 택시/렌터카를 대여하고 조천 방향으로 여유롭게 드라이브를 시작합니다.",
          duration: "40분",
          coords: { x: 28, y: 24 }
        },
        {
          id: "fa-d1-2",
          name: "조천 스위스마을",
          category: "culture",
          time: "14:50",
          description: "알록달록 예쁜 스위스 풍의 건축물들이 줄지어 있는 마을입니다. 경사가 완만하고 예쁜 사진 포인트가 많아 아이들과 부모님 모시고 가벼운 기념촬영을 하기 참 좋습니다.",
          duration: "1시간 20분",
          coords: { x: 55, y: 34 }
        },
        {
          id: "fa-d1-3",
          name: "함덕 서우봉 해변 모래놀이",
          category: "nature",
          time: "16:30",
          description: "바다 수심이 얕고 백사장이 길어 어린이들이 안전하게 물놀이와 모래성 쌓기를 할 수 있으며, 어르신들은 해변 산책 데크길을 걷기에 최적화된 곳입니다.",
          duration: "1시간 30분",
          coords: { x: 62, y: 20 }
        },
        {
          id: "fa-d1-4",
          name: "저녁: 저팔계깡통연탄구이 함덕점",
          category: "food",
          time: "18:20",
          description: "제주 현지인들도 극찬하는 친절하고 푸짐한 연탄 흑돼지집입니다. 고기를 정성껏 구워주고 아이들을 위한 계란찜과 순한 된장찌개도 훌륭합니다.",
          duration: "1시간 40分",
          coords: { x: 61, y: 22 }
        }
      ]
    },
    {
      dayNumber: 2,
      theme: "기차 여행과 거대한 돌문화 탐험",
      spots: [
        {
          id: "fa-d2-1",
          name: "에코랜드 테마파크",
          category: "activity",
          time: "09:30",
          description: "1800년대 증기기관차 볼드윈 기차를 타고 30만 평의 한라산 원시림 곶자왈을 여행하는 대형 패밀리 테마파크입니다. 에코브리지, 레이크사이드역 등 볼거리와 유모차/휠체어 대여가 잘 되어 있습니다.",
          duration: "3시간",
          coords: { x: 55, y: 46 }
        },
        {
          id: "fa-d2-2",
          name: "점심: 낭뜰에쉼터",
          category: "food",
          time: "13:00",
          description: "에코랜드 인근의 유명 쌈밥 정식집입니다. 보리밥 쌈밥정식과 들깨수제비, 수제 돈까스가 있어 남녀노소 모두의 입맛을 완벽히 사로잡습니다.",
          duration: "1시간 10분",
          coords: { x: 54, y: 48 }
        },
        {
          id: "fa-d2-3",
          name: "제주돌문화공원",
          category: "culture",
          time: "14:30",
          description: "제주의 탄생 설화인 설문대할망과 오백장군을 테마로 한 광활한 자연 생태 공원입니다. 드넓은 잔디밭과 거대한 돌탑들이 신비로우며 박물관 내부도 교육적으로 훌륭합니다.",
          duration: "2시간",
          coords: { x: 56, y: 50 }
        },
        {
          id: "fa-d2-4",
          name: "함덕 조천읍 오션뷰 대형카페 (A-BOUT)",
          category: "cafe",
          time: "17:00",
          description: "가족 모두가 넓은 소파 자리에서 쉴 수 있는 편안한 해변 대형 카페로 이동해, 노을을 바라보며 주스와 와플을 먹습니다.",
          duration: "1시간 20분",
          coords: { x: 60, y: 22 }
        }
      ]
    },
    {
      dayNumber: 3,
      theme: "신기한 낙타 타기와 신비로운 동굴 체험",
      spots: [
        {
          id: "fa-d3-1",
          name: "제주 낙타트래킹",
          category: "activity",
          time: "10:00",
          description: "국내 유일의 진짜 낙타를 타고 온가족이 체험을 즐길 수 있는 이색 명소입니다. 낙타에게 먹이도 주고 기념사진도 남길 수 있어 아이들에게 평생 잊지 못할 추억이 됩니다.",
          duration: "1시간 30분",
          coords: { x: 66, y: 45 }
        },
        {
          id: "fa-d3-2",
          name: "점심: 교래 삼다수마을 토종닭백숙",
          category: "food",
          time: "12:00",
          description: "토종닭마을인 교래리에서 푹 고아낸 보양식 닭백숙과 전복 닭죽을 먹습니다. 부모님의 기력 보충에 최고이며, 부드러운 살코기는 아이들도 무척 좋아합니다.",
          duration: "1시간 30분",
          coords: { x: 53, y: 57 }
        },
        {
          id: "fa-d3-3",
          name: "만장굴",
          category: "nature",
          time: "14:00",
          description: "유네스코 세계자연유산으로 지정된 웅장한 용암동굴입니다. 연중 내내 시원한 온도를 유지하여 피서지로 최고이며, 거대한 석주와 용암 발가락 등 신비로운 화산 지형을 관찰합니다.",
          duration: "1시간 30분",
          coords: { x: 72, y: 30 }
        },
        {
          id: "fa-d3-4",
          name: "저녁: 조천 전복가마솥밥 (다정식당)",
          category: "food",
          time: "18:00",
          description: "뜨끈한 전복 영양 돌솥밥에 버터를 비벼 고소하게 먹고, 뜨거운 물을 부어 구수한 누룽지 숭늉으로 속을 따스하게 채우는 웰빙 향토 밥상입니다.",
          duration: "1시간 20분",
          coords: { x: 58, y: 25 }
        }
      ]
    },
    {
      dayNumber: 4,
      theme: "공항으로 가는 길, 편안한 쉼표",
      spots: [
        {
          id: "fa-d4-1",
          name: "제주 레포츠랜드 (카트 레이싱)",
          category: "activity",
          time: "10:00",
          description: "어린이도 부모와 함께 2인승으로 탈 수 있는 짜릿한 이탈리아 수입 카트 체험장입니다. 신나는 레이싱으로 제주 마지막 날의 활력을 불어넣습니다.",
          duration: "1시간 30분",
          coords: { x: 52, y: 32 }
        },
        {
          id: "fa-d4-2",
          name: "점심: 자매국수 (공항 근처)",
          category: "food",
          time: "12:30",
          description: "진하고 담백한 육수에 쫄깃한 치자 중면, 야들야들한 오겹살 수육이 듬뿍 얹어진 최고의 제주 고기국수 브랜드입니다. 대형 식당으로 회전율이 높습니다.",
          duration: "1시간",
          coords: { x: 33, y: 24 }
        },
        {
          id: "fa-d4-3",
          name: "용두암 & 용담해안도로 소품샵",
          category: "culture",
          time: "14:00",
          description: "용의 머리를 닮은 화산 암석을 보고 시원한 공항 뒤편 해안도로를 보며 아기자기한 가족 소품과 한라봉 젤리 등을 선물로 구입합니다.",
          duration: "1시간",
          coords: { x: 29, y: 22 }
        },
        {
          id: "fa-d4-4",
          name: "제주공항 가족 출발",
          category: "nature",
          time: "15:30",
          description: "풍요롭고 다정했던 가족 3박 4일 일정을 기분 좋게 마무리하고 복귀합니다.",
          duration: "30분",
          coords: { x: 28, y: 24 }
        }
      ]
    }
  ],
  photo: [
    {
      dayNumber: 1,
      theme: "비비드 컬러 스위스와 핑크빛 노을",
      spots: [
        {
          id: "p-d1-1",
          name: "제주공항 감성 드라이브",
          category: "nature",
          time: "13:30",
          description: "렌터카를 인수해 음악을 크게 틀고 동쪽 조천읍 해안도로로 감성 드라이브를 시작합니다.",
          duration: "30분",
          coords: { x: 28, y: 24 }
        },
        {
          id: "p-d1-2",
          name: "조천 스위스마을 100% 포토존",
          category: "culture",
          time: "14:30",
          description: "노랑, 빨강, 오렌지 등 알록달록 원색 벽면들이 가득해 유럽 감성 스냅 촬영을 하기 완벽합니다. 계단과 창틀을 소품 삼아 다채로운 색감의 피드용 사진을 찍어보세요.",
          duration: "1시간 30분",
          coords: { x: 55, y: 34 }
        },
        {
          id: "p-d1-3",
          name: "함덕 서우봉 꽃길 & 선셋 피크닉",
          category: "nature",
          time: "16:30",
          description: "봄에는 유채꽃, 가을에는 억새와 코스모스가 흐드러지는 서우봉 산책길입니다. 수평선 너머로 바다가 보랏빛과 오렌지빛으로 물드는 찰나의 매직아워 골든포인트를 사수해 웅장한 노을 샷을 건집니다.",
          duration: "2시간",
          coords: { x: 62, y: 20 }
        },
        {
          id: "p-d1-4",
          name: "저녁: 앤트러사이트 한림 (또는 함덕 이자카야 시포레)",
          category: "food",
          time: "19:00",
          description: "조천 함덕의 트렌디하고 어두운 조명의 퓨전 선술집에서 신선한 딱새우회와 전복 버터구이, 그리고 한라산 하이볼 한 잔으로 감성 가득한 제주의 첫날 밤을 기념합니다.",
          duration: "2시간",
          coords: { x: 62, y: 21 }
        }
      ]
    },
    {
      dayNumber: 2,
      theme: "인스타 감성 빵집과 원시 비밀의 숲",
      spots: [
        {
          id: "p-d2-1",
          name: "다니쉬 (Danish) 오픈런",
          category: "cafe",
          time: "10:30",
          description: "마치 영화 세트장 같은 빈티지 목조 가구와 감성적인 LP 음악이 흐르는 베이커리 핫플레이스입니다. 우드톤 배경에 노릇하게 구워진 까눌레와 타르트를 구도 잡아 감성 사진을 연출해보세요.",
          duration: "1시간 30분",
          coords: { x: 62, y: 20 }
        },
        {
          id: "p-d2-2",
          name: "구좌 안돌오름 비밀의 숲",
          category: "nature",
          time: "12:30",
          description: "하늘을 뒤덮은 거대한 편백나무 숲 사잇길과 시그니처 민트색 트레일러 카페가 완벽한 포토제닉을 이룹니다. 안개 낀 날이나 햇살이 삼나무 사이로 부서져 내리는 날 모두 보정 없이도 요정 같은 무드를 자아냅니다.",
          duration: "2시간",
          coords: { x: 72, y: 44 }
        },
        {
          id: "p-d2-3",
          name: "월정리 해변 카페거리 & 무지개 의자",
          category: "cafe",
          time: "15:00",
          description: "하얗고 맑은 백사장 앞에 늘어선 무지갯빛 미니 목조의자에 앉아 뒷모습 바다 실루엣 컷을 촬영하고, 트렌디한 인테리어의 루프탑 오션뷰 카페에서 청량한 수제 에이드를 마십니다.",
          duration: "1시간 40분",
          coords: { x: 74, y: 21 }
        },
        {
          id: "p-d2-4",
          name: "저녁: 세화 살레 한식 다이닝",
          category: "food",
          time: "17:30",
          description: "돌담집을 모던하게 개조하여 제주의 식재료를 예술품처럼 접시에 담아내는 감성 레스토랑입니다. 플레이팅이 아름다워 입뿐만 아니라 눈도 행복한 식사가 됩니다.",
          duration: "1시간 40분",
          coords: { x: 79, y: 24 }
        }
      ]
    },
    {
      dayNumber: 3,
      theme: "신비로운 삼나무 터널과 신비한 분화구",
      spots: [
        {
          id: "p-d3-1",
          name: "사려니숲길 삼나무 명품 숲길",
          category: "nature",
          time: "10:00",
          description: "끝없는 삼나무 숲의 깊은 원근감을 활용해 인물 스냅 사진을 찍어보세요. 흰 옷이나 보헤미안 스타일의 코디를 하면 숲의 분위기와 찰떡입니다.",
          duration: "1시간 30분",
          coords: { x: 50, y: 62 }
        },
        {
          id: "p-d3-2",
          name: "점심: 교래 삼다도 소반",
          category: "food",
          time: "12:00",
          description: "도자기 그릇에 수놓아진 제주 고유의 산채 나물과 제육볶음이 나오는 감성 밥집입니다. 통유리창으로 비치는 대나무 정원을 보며 고요한 정찬을 즐깁니다.",
          duration: "1시간 10분",
          coords: { x: 54, y: 56 }
        },
        {
          id: "p-d3-3",
          name: "카페 친봉산장",
          category: "cafe",
          time: "13:40",
          description: "붉은 벽돌과 빈티지 촛불, 사슴 뿔 소품들이 가득해 해리포터나 서양의 숲속 산장에 온 듯한 묵직한 빈티지 아날로그 감성이 가득합니다. 장작 타는 냄새와 함께 분위기 있는 어두운 톤의 컷을 남겨보세요.",
          duration: "1시간 30분",
          coords: { x: 57, y: 58 }
        },
        {
          id: "p-d3-4",
          name: "저녁: 조천 전복코스요리 (섬소나이)",
          category: "food",
          time: "18:00",
          description: "퓨전 전복 짬뽕과 고소한 전복 피자가 대표적인 힙한 다이닝입니다. 화려한 비주얼과 매콤하고 크리미한 맛이 젊은 여행객들의 입맛을 저격합니다.",
          duration: "1시간 30분",
          coords: { x: 58, y: 25 }
        }
      ]
    },
    {
      dayNumber: 4,
      theme: "마지막 제주의 푸른 조각 모으기",
      spots: [
        {
          id: "p-d4-1",
          name: "창꼼 (창뚫린 돌바위) 포토 스팟",
          category: "nature",
          time: "10:00",
          description: "자연이 화산 바위에 둥글게 뚫어놓은 신비한 돌구멍입니다. 돌구멍 너머로 보이는 파란 수평선과 다도해를 프레임에 담아 연인의 커플 샷이나 단독 전신 실루엣 샷을 찍는 필수 인증 코스입니다.",
          duration: "1시간",
          coords: { x: 64, y: 21 }
        },
        {
          id: "p-d4-2",
          name: "조천 블루보틀 제주 카페",
          category: "cafe",
          time: "11:30",
          description: "조천읍 중산간 고요한 자연에 위치한 시크하고 세련된 매장입니다. 제주 한정 메밀 블렌드나 아이스크림 플로트를 주문하고 미니멀한 매장 로고와 함께 흰색 여백의 인생사진을 연출해봅니다.",
          duration: "1시간 30분",
          coords: { x: 59, y: 46 }
        },
        {
          id: "p-d4-3",
          name: "공항 근처 편집숍: 무지개해안도로 스냅",
          category: "culture",
          time: "13:30",
          description: "용담-이호 무지개해안도로의 오색찬란한 돌 블록 위에 걸터앉아 탁 트인 푸른 바다를 등지고 걸어가는 순간을 찰칵 기록합니다.",
          duration: "1시간",
          coords: { x: 27, y: 21 }
        },
        {
          id: "p-d4-4",
          name: "제주공항 도착",
          category: "nature",
          time: "15:00",
          description: "카메라 롤에 수백 장의 아름다운 보석 같은 제주의 순간을 담고 일상으로 행복하게 복귀합니다.",
          duration: "30분",
          coords: { x: 28, y: 24 }
        }
      ]
    }
  ]
};
