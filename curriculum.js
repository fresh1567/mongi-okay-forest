/* ==========================================================
   《아기 수달 몽이의 괜찮아 숲》
   4주(12회기) 5세 아동 결벽증·완벽주의 완화
   애니메이션 기반 인지행동치료(CBT/ERP 놀이) 커리큘럼
   ========================================================== */
(function (global) {
  "use strict";

  var WEEKS = [
    {
      week: 1,
      title: "1주차 · 걱정 구름 만나기",
      goal: "감정 인식 & 외재화",
      bg: "./assets/bg-week1.jpg",
      color: "#69b7b0",
      soft: "#e5f4f2",
      homeTip: "손을 씻거나 다시 하려는 순간에 '으으! 걱정 구름이 왔구나'라고 같이 이름만 붙여 보세요. 막거나 혼내지 않는 것이 중요해요."
    },
    {
      week: 2,
      title: "2주차 · 실수는 마법의 점!",
      goal: "완벽주의 유연화",
      bg: "./assets/bg-week2.jpg",
      color: "#9a82c9",
      soft: "#f0ebfa",
      homeTip: "부모님이 먼저 일부러 삐뚤게 선을 긋고 '우와, 웃긴 지렁이 같아! 괜찮아!'라고 보여주는 모델링 놀이가 큰 힘이 됩니다."
    },
    {
      week: 3,
      title: "3주차 · 조금 묻어도 안전해!",
      goal: "점진적 노출 & 기다리기",
      bg: "./assets/bg-week3.jpg",
      color: "#d49a50",
      soft: "#fbf2e4",
      homeTip: "아이가 불편함을 1~5 중 2~3 정도만 느낄 때 시작하세요. 물방울·모래 한 점을 묻히고 10초만 같이 세어 보는 연습이면 충분해요."
    },
    {
      week: 4,
      title: "4주차 · 용감한 수달 잔치",
      goal: "통합 & 실생활 일반화",
      bg: "./assets/bg-week4.jpg",
      color: "#e07a6d",
      soft: "#fdece9",
      homeTip: "완벽하게 해냈을 때보다 '조금 불안했지만 기다려 본 용기'를 구체적으로 칭찬해 주세요."
    }
  ];

  /* 활동(activity) 타입:
     - gauge: 걱정 구름 크기(1~5) 선택
     - popClouds: 걱정 구름 톡톡 밀어 보내기
     - breath: 배 속 풍선 호흡 (3회)
     - drawWobbly: 일부러 삐뚤게 그리기 + 반짝이 변신
     - blocks: 무너져도 괜찮아 블록 탑 놀이
     - stamp: 틀린 그림에 "괜찮아!" 도장 찍기
     - touchSpot: 손등에 물방울/모래/진흙 한 방울 + 10초 기다리기 모래시계
     - footprints: 신나는 발자국 댄스
     - picnic: 뒤죽박죽 소풍 도시락 담기
     - gallery: 나만의 얼룩 무늬 그림 전시회
     - award: 황금 조개 수여식 & 용감한 수달 상장
  */
  var SESSIONS = [
    /* ---------- 1주차 ---------- */
    {
      id: "w1s1", week: 1, num: "1-1", title: "깨끗해야 안심되는 몽이",
      sticker: "💧", stickerName: "물방울 친구",
      duration: "약 5분", cbtTag: "감정 알아차리기",
      bg: "./assets/bg-week1.jpg",
      parentNote: "아이의 깔끔함이나 반복 행동은 '고집'이 아니라 '불안해서 안심하려는 마음'입니다. 먼저 공감을 충분히 주세요.",
      steps: [
        { mood: "happy", text: "안녕! 나는 괜찮아 숲의 아기 수달 몽이야. 반가워!" },
        { mood: "worried", text: "나는 발에 물방울 하나만 묻어도 가슴이 콩닥콩닥 뛰고, 자꾸만 닦고 싶어져." },
        { mood: "curious", text: "너도 어떤 때는 '어떡해! 빨리 고쳐야 해!' 하고 마음이 답답한 적이 있니?" },
        {
          mood: "curious",
          text: "지금 우리 마음속 걱정 구름은 얼마나 클까? 구름 하나를 콕 눌러 보자!",
          activity: { type: "gauge", prompt: "지금 마음속 걱정 구름 크기는?" }
        },
        { mood: "brave", text: "와, 알려 줘서 정말 고마워! 내 마음을 알면 반짝 용기가 쑥 자란대!" }
      ]
    },
    {
      id: "w1s2", week: 1, num: "1-2", title: "걱정 구름 '으으 버그' 만나기",
      sticker: "☁️", stickerName: "작아진 구름",
      duration: "약 5분", cbtTag: "불안 외재화",
      bg: "./assets/bg-week1.jpg",
      parentNote: "'너는 왜 그래?' 대신 걱정을 '으으 버그'라는 작은 손님으로 분리하면 아이가 불안을 덜 무서워합니다.",
      steps: [
        { mood: "worried", text: "어라, 또 '으으! 닦아! 똑바로 해!' 하고 속삭이는 목소리가 들려!" },
        { mood: "curious", text: "그건 내 잘못이 아니야. 심심한 장난꾸러기 '으으 버그'가 놀러 온 거란다!" },
        {
          mood: "brave",
          text: "둥둥 떠다니는 '으으 버그' 구름들을 손가락으로 톡톡 눌러서 멀리 보내 보자!",
          activity: { type: "popClouds", target: 6, label: "으으 버그 구름을 톡톡!" }
        },
        { mood: "proud", text: "히히! '안녕, 으으 버그야! 나는 지금 놀 거야!' 하고 말하니까 작아졌어!" }
      ]
    },
    {
      id: "w1s3", week: 1, num: "1-3", title: "배 속 풍선 숨쉬기 놀이",
      sticker: "🎈", stickerName: "포근한 풍선",
      duration: "약 6분", cbtTag: "이완 호흡",
      bg: "./assets/bg-week1.jpg",
      parentNote: "마음이 긴장될 때 바로 닦거나 고치기 전에 '배 속 풍선 숨 3번'을 먼저 해보는 습관을 놀이로 익힙니다.",
      steps: [
        { mood: "happy", text: "걱정 구름이 커질 때는 몽이의 비밀 마법이 있어. 바로 '배 속 풍선 숨'이야!" },
        { mood: "breathing", text: "코로 꽃 냄새를 킁~ 맡아서 배 풍선을 크게 만들고, 입으로 후~ 불어 보자!" },
        {
          mood: "breathing",
          text: "몽이 배랑 같이 천천히 3번만 숨을 쉬어 보자. 버튼은 누르지 말고 함께 따라 해 봐!",
          activity: { type: "breath", cycles: 3 }
        },
        { mood: "proud", text: "우와~ 몸이 말랑말랑해졌지? 이제 다음 주엔 마법의 별 숲으로 놀러 가자!" }
      ]
    },

    /* ---------- 2주차 ---------- */
    {
      id: "w2s1", week: 2, num: "2-1", title: "삐뚤삐뚤 별님이 더 반짝여",
      sticker: "⭐", stickerName: "삐뚤 별님",
      duration: "약 6분", cbtTag: "실수 허용 놀이",
      bg: "./assets/bg-week2.jpg",
      parentNote: "아이에게 '예쁘게'가 아닌 '웃기게, 삐뚤게, 나답게' 그려보게 하며 완벽하지 않아도 즐겁다는 경험을 줍니다.",
      steps: [
        { mood: "worried", text: "선 밖으로 조금만 삐져나가면 다 지우고 처음부터 다시 그리고 싶어져." },
        { mood: "curious", text: "그런데 밤하늘 별들도 가까이서 보면 삐뚤삐뚤하고 다 다르게 생겼대!" },
        {
          mood: "happy",
          text: "손가락으로 마음껏 삐뚤삐뚤 그림을 그려 봐! 실수할수록 반짝이 마법이 피어날 거야!",
          activity: { type: "drawWobbly", title: "일부러 삐뚤삐뚤 그려 보기" }
        },
        { mood: "proud", text: "세상에 하나뿐인 마법 그림 완성! 똑바르지 않아서 훨씬 멋지다!" }
      ]
    },
    {
      id: "w2s2", week: 2, num: "2-2", title: "무너진 블록은 새 집의 시작",
      sticker: "🧱", stickerName: "웃는 블록",
      duration: "약 6분", cbtTag: "좌절 내성 키우기",
      bg: "./assets/bg-week2.jpg",
      parentNote: "블록이 무너질 때 속상해해도 괜찮아요. '아쉬웠겠다! 이번엔 어떤 웃긴 집을 지어볼까?'로 전환해 주세요.",
      steps: [
        { mood: "happy", text: "오늘은 숲속 친구들과 알록달록 블록 탑을 쌓아 볼 거야!" },
        { mood: "worried", text: "앗, 탑이 흔들흔들하면 '망했다!' 하고 울고 싶어질 때가 있지?" },
        {
          mood: "brave",
          text: "블록 버튼을 눌러 쌓다가 일부러 '와르르!' 무너뜨려 보고, 다시 웃는 탑을 만들어 보자!",
          activity: { type: "blocks" }
        },
        { mood: "giggle", text: "하하! 무너지는 소리도 재미있고, 다시 쌓으니 아까보다 더 튼튼한 성이 됐어!" }
      ]
    },
    {
      id: "w2s3", week: 2, num: "2-3", title: "'괜찮아 도장' 쾅쾅 찍기",
      sticker: "💮", stickerName: "괜찮아 도장",
      duration: "약 5분", cbtTag: "자기 자비 & 인지 재구성",
      bg: "./assets/bg-week2.jpg",
      parentNote: "실수한 곳을 지우는 대신 '괜찮아!'라고 말하며 표시하는 연습은 완벽주의 경직성을 부드럽게 풀어줍니다.",
      steps: [
        { mood: "curious", text: "여기 숲속 친구들의 그림에 조금씩 틀린 곳과 번진 자국이 있대!" },
        { mood: "happy", text: "지우개 대신 마법의 '괜찮아 도장'을 쾅쾅 찍어서 모두 웃게 만들어 주자!" },
        {
          mood: "brave",
          text: "삐뚤어진 곳 4군데를 찾아 '괜찮아!' 도장을 쾅쾅 찍어 줘!",
          activity: { type: "stamp", target: 4 }
        },
        { mood: "proud", text: "다 함께 외쳐 볼까? '틀려도 괜찮아! 조금 삐뚤어도 괜찮아!'" }
      ]
    },

    /* ---------- 3주차 ---------- */
    {
      id: "w3s1", week: 3, num: "3-1", title: "연못의 물방울 하나 톡!",
      sticker: "🫧", stickerName: "용감한 방울",
      duration: "약 6분", cbtTag: "점진적 노출 (1단계)",
      bg: "./assets/bg-week3.jpg",
      parentNote: "아이가 싫어하는 감각을 강제로 만지게 하지 마세요. 화면 놀이로 먼저 익숙해진 뒤 원할 때 물 한 방울만 시도해 보세요.",
      steps: [
        { mood: "curious", text: "반짝이는 개울가에 놀러 왔어! 오늘은 손등에 작은 방울을 초대해 볼 거야." },
        { mood: "worried", text: "몽이 배가 살짝 간지럽고 닦고 싶어져도, 딱 10초만 같이 기다려 보자!" },
        {
          mood: "brave",
          text: "몽이 손등에 '물방울 → 모래점 → 진흙 한 방울'을 톡 묻히고 10초 모래시계를 지켜봐 줘!",
          activity: { type: "touchSpot", mode: "droplet", waitSec: 10 }
        },
        { mood: "proud", text: "우와! 바로 닦지 않고 10초를 기다렸더니 걱정 구름이 스르륵 작아졌어!" }
      ]
    },
    {
      id: "w3s2", week: 3, num: "3-2", title: "흙 묻은 발자국 댄스",
      sticker: "🐾", stickerName: "진흙 발자국",
      duration: "약 5분", cbtTag: "놀이 노출 & 즐거움 연결",
      bg: "./assets/bg-week3.jpg",
      parentNote: "'더러움 = 위험'이 아니라 '흙 = 놀이의 흔적'으로 연결해 주는 재미있는 발자국 댄스입니다.",
      steps: [
        { mood: "happy", text: "비가 온 뒤 개울가 흙은 폭신폭신 초콜릿 케이크 같아!" },
        { mood: "curious", text: "촉촉한 흙을 밟고 통통 뛰어다니면 어떤 예쁜 무늬가 생길까?" },
        {
          mood: "giggle",
          text: "화면을 톡톡 눌러 몽이의 신나는 발자국 댄스 길을 만들어 줘!",
          activity: { type: "footprints", target: 8 }
        },
        { mood: "proud", text: "발바닥에 흙이 조금 묻어도 놀고 나서 나중에 씻으면 정말 반짝반짝해져!" }
      ]
    },
    {
      id: "w3s3", week: 3, num: "3-3", title: "10초 기다리기 마법",
      sticker: "⏳", stickerName: "기다림 모래시계",
      duration: "약 6분", cbtTag: "반응방지 연습 (ERP)",
      bg: "./assets/bg-week3.jpg",
      parentNote: "핵심 회기입니다. '안 씻어도 아무 일도 안 일어나고, 불편한 느낌이 저절로 내려간다'는 습관화를 경험해요.",
      steps: [
        { mood: "worried", text: "앗, 몽이 발에 흙 방울 세 개가 묻었어! 으으 버그가 '빨리 씻어!' 하고 소리쳐." },
        { mood: "brave", text: "하지만 우리는 비밀을 알아. 가만히 기다리면 으으 버그가 지쳐서 도망간다는 걸!" },
        {
          mood: "muddy",
          text: "손등에 흙 방울을 톡톡 올리고, 10초 동안 배 속 풍선 숨을 쉬며 기다려 보자!",
          activity: { type: "touchSpot", mode: "mud", waitSec: 10 }
        },
        { mood: "proud", text: "해냈다! 조금 묻어도 나는 안전하고 씩씩한 아기 수달이야!" }
      ]
    },

    /* ---------- 4주차 ---------- */
    {
      id: "w4s1", week: 4, num: "4-1", title: "뒤죽박죽 소풍 도시락",
      sticker: "🍙", stickerName: "알록달록 도시락",
      duration: "약 5분", cbtTag: "정리 완벽주의 완화",
      bg: "./assets/bg-week4.jpg",
      parentNote: "음식이 닿거나 줄이 맞지 않아도 맛있다는 것을 재미있는 소풍 놀이로 경험하게 도와줍니다.",
      steps: [
        { mood: "happy", text: "야호! 괜찮아 숲의 소풍날이야. 친구들과 나눌 도시락을 싸 보자!" },
        { mood: "curious", text: "주먹밥이 조금 찌그러지고, 딸기가 김밥 옆에 살짝 닿아도 괜찮을까?" },
        {
          mood: "giggle",
          text: "마음에 드는 간식들을 톡톡 눌러 도시락 통에 자유롭게 담아 줘!",
          activity: { type: "picnic", target: 6 }
        },
        { mood: "proud", text: "뒤죽박죽 섞여 있으니까 더 맛있어 보여! 숲속 친구들도 박수를 칠 거야!" }
      ]
    },
    {
      id: "w4s2", week: 4, num: "4-2", title: "얼룩 무늬 그림 전시회",
      sticker: "🎨", stickerName: "마법 화가",
      duration: "약 7분", cbtTag: "통합 표현 놀이",
      bg: "./assets/bg-week4.jpg",
      parentNote: "물감·도장·삐뚤 선이 함께 섞인 작품을 집에 걸어 두면 '완벽하지 않은 나도 멋지다'는 강력한 기억이 됩니다.",
      steps: [
        { mood: "happy", text: "축하해! 오늘 우리 괜찮아 숲에 '실수 미술관'이 열렸어!" },
        { mood: "curious", text: "물방울, 흙 점, 알록달록 삐뚤 선을 섞어 나만의 멋진 작품을 만들어 볼까?" },
        {
          mood: "brave",
          text: "자유롭게 그리고 얼룩 반짝이를 찍어 완성한 뒤, 그림을 사진으로 저장할 수도 있어!",
          activity: { type: "gallery" }
        },
        { mood: "proud", text: "우와, 박물관에 걸어도 될 만큼 반짝이고 자유로운 그림이야!" }
      ]
    },
    {
      id: "w4s3", week: 4, num: "4-3", title: "황금 조개 수여식",
      sticker: "🐚", stickerName: "황금 조개",
      duration: "약 5분", cbtTag: "성취 축하 & 일반화",
      bg: "./assets/bg-week4.jpg",
      parentNote: "4주 동안 아이가 보여준 작은 용기들을 함께 되짚어 주세요. 상장은 인쇄해서 냉장고나 방에 붙여 둘 수 있습니다.",
      steps: [
        { mood: "happy", text: "4주 동안 몽이랑 함께 모험해 줘서 정말 정말 고마워!" },
        { mood: "proud", text: "이제는 걱정 구름이 찾아와도 '안녕, 괜찮아! 10초만 기다려 볼게!' 하고 말할 수 있어." },
        {
          mood: "proud",
          text: "용감한 우리 친구에게 반짝이는 황금 조개 상장을 선물할게!",
          activity: { type: "award" }
        }
      ]
    }
  ];

  var PARENT_GUIDE = {
    principles: [
      {
        title: "1. 행동을 막기보다 '걱정의 크기'를 먼저 인정해요",
        body: "아이가 손을 다시 씻거나 그림을 지우려 할 때는 불안해서 안심하려는 신호입니다. 혼내거나 억지로 멈추게 하면 오히려 불안이 더 커집니다."
      },
      {
        title: "2. 완벽함보다 '조금 불편해도 해본 용기'를 칭찬해요",
        body: "'정말 예쁘게 잘 그렸네!' 대신 '선 밖으로 나갔는데도 안 지우고 끝까지 그려서 진짜 용감했어!'처럼 과정을 구체적으로 칭찬해 주세요."
      },
      {
        title: "3. 하루 5~7분, 아이가 웃을 수 있는 난이도만 해요",
        body: "걱정 구름 크기(1~5) 중 2~3 정도 수준에서 천천히 시작하세요. 아이가 울거나 강하게 거부하면 그날은 과감히 쉬고 한 단계 낮춰 주세요."
      }
    ],
    scripts: [
      { bad: "안 더러워! 왜 자꾸 닦아!", good: "발에 묻어서 '으으 버그'가 놀랐구나. 10초만 몽이 숨 쉬고 기다려 볼까?" },
      { bad: "조금 삐뚤어도 괜찮다니까, 울지 마.", good: "딱 맞게 그리고 싶어서 속상했겠다. 우리 '괜찮아 도장' 하나 찍고 웃긴 별님 만들어 볼까?" },
      { bad: "그냥 다시 그려.", good: "오~ 실수한 자리가 마법의 점으로 변신했네! 여기서 뭐가 될까?" }
    ],
    safetyNotice: "이 프로그램은 가정에서 놀이로 활용하는 보조용 인지행동치료(CBT) 동화입니다. 반복적인 손 씻기, 심한 피부 자극, 등원·외출 거부, 일상생활이 어려울 정도의 극심한 불안이 2주 이상 지속된다면 소아정신건강의학과 또는 아동심리 전문가의 정확한 평가와 지도를 함께 받으시길 권장합니다."
  };

  global.MongiCurriculum = {
    WEEKS: WEEKS,
    SESSIONS: SESSIONS,
    PARENT_GUIDE: PARENT_GUIDE
  };
})(window);
