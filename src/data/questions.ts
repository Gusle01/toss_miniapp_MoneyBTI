// src/data/questions.ts

export interface Question {
  id: number;
  title: string;
  answers: {
    text: string;
    type: 'E' | 'I'; // E: 소비형(Extravagant), I: 절약형(Investment/Saving)
  }[];
}

export const questions: Question[] = [
  {
    id: 1,
    title: "월급이 들어왔다! 통장에 찍힌 숫자를 본 나의 첫 반응은?",
    answers: [
      { text: "고생한 나를 위한 보상부터! 배달 앱 켠다 🍗", type: 'E' },
      { text: "카드값, 공과금... 일단 고정지출부터 계산한다 🧮", type: 'I' },
    ]
  },
  {
    id: 2,
    title: "편의점에 물 사러 들어갔는데 2+1 행사를 한다.",
    answers: [
      { text: "어차피 먹을 거니까 3개 산다 (개이득!)", type: 'E' },
      { text: "무거워. 딱 필요한 물 한 병만 산다. 🥤", type: 'I' },
    ]
  },
  {
    id: 3,
    title: "친구 생일이다. 선물 고르는 기준은?",
    answers: [
      { text: "내가 주고 싶은 예쁘고 힙한 브랜드 제품 🎁", type: 'E' },
      { text: "친구가 필요하다고 했던 실용적인 물건\n(가격비교 필수) 🔍", type: 'I' },
    ]
  },
  {
    id: 4,
    title: "인스타그램 광고에서 내 취향 저격 옷을 발견했다!",
    answers: [
      { text: "고민은 배송을 늦출 뿐. 결제 완료. 🛒", type: 'E' },
      { text: "비슷한 디자인을 최저가로 검색해본다. 🔎", type: 'I' },
    ]
  },
  {
    id: 5,
    title: "카페에 갔다. 내가 고르는 음료는?",
    answers: [
      { text: "시그니처 메뉴나 시즌 한정 메뉴 (6,500원) ☕️", type: 'E' },
      { text: "아이스 아메리카노 (4,500원) 🧊", type: 'I' },
    ]
  },
  {
    id: 6,
    title: "택시비가 올랐다는데... 약속 시간에 늦을 것 같다.",
    answers: [
      { text: "지각해서 눈치 보느니 택시 탄다 🚕", type: 'E' },
      { text: "뛰어서라도 버스/지하철을 탄다 🏃", type: 'I' },
    ]
  },
  {
    id: 7,
    title: "구독 서비스(OTT, 멤버십) 관리는?",
    answers: [
      { text: "넷플, 유튜브, 쿠팡... 다 필요해서 쓰는 거 아냐? 🤷", type: 'E' },
      { text: "안 보는 건 칼같이 해지하거나 친구랑 1/N 한다. ✂️", type: 'I' },
    ]
  },
  {
    id: 8,
    title: "여행 계획을 짤 때 숙소는?",
    answers: [
      { text: "무조건 감성! 사진 잘 나오는 호캉스/풀빌라 ✨", type: 'E' },
      { text: "잠만 잘 건데 뭐. 깔끔하고 위치 좋은 가성비 숙소 🛏️", type: 'I' },
    ]
  },
  {
    id: 9,
    title: "스트레스 받았을 때 푸는 방법은?",
    answers: [
      { text: "매운 거 먹고 쇼핑하고 돈 쓰면서 푼다 🔥", type: 'E' },
      { text: "자거나 산책하거나 돈 안 드는 방법으로 푼다 💤", type: 'I' },
    ]
  },
  {
    id: 10,
    title: "연말 정산 시즌이 다가왔다.",
    answers: [
      { text: "토해내지만 않으면 다행이지... (잘 모름)", type: 'E' },
      { text: "현금영수증, 체크카드 공제 꼼꼼히 챙겨서 환급받는다. 🧾", type: 'I' },
    ]
  },
  {
    id: 11,
    title: "로또 1등에 당첨된다면?",
    answers: [
      { text: "강남 아파트 사고 슈퍼카 뽑고 세계여행 ✈️", type: 'E' },
      { text: "일단 빚 갚고, 안전한 자산에 분산 투자해두고 회사는 다닌다. 📊", type: 'I' },
    ]
  },
];
