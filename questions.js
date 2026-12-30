// 中文版題庫
const QUESTIONS_ZH = [
  {
    type: "choice",
    question: "第 1 題：高雄市路名何者錯誤？",
    options: ["一心", "二聖", "三多", "四德"],
    answer: 3, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "choice",
    question: "第 2 題：請選出「」內正確字音：「羴」",
    options: ["ㄕㄢ ", "ㄧㄤˊ", "ㄏㄨㄥ ", "ㄅㄣ "],
    answer: 0, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  // 繼續往下加到第 10 題...
   {
    type: "choice",
    question: "第 3 題：富國製衣股份有限公司地址描述何者錯誤？",
    options: ["高雄市", "楠梓區", "內環南路", "110號3樓"],
    answer: 3, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "choice",
    question: "第 4 題：請選出「」內正確的字：「ㄧㄤˊ」光宅男",
    options: ["洋", "羊", "陽", "楊"],
    answer: 2, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "choice",
    question: "第 5 題：請選擇正確字音：咩",
    options: ["ㄇㄟ ", "ㄇ一ㄝ ", "ㄇㄝ", "ㄇㄟˊ"],
    answer: 1, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "fill",
    question: "第 6 題：【填空題】猜水果：羊來了",
    acceptedAnswers: ["草莓"],
    points: 10
  },
  {
    type: "fill",
    question: "第 7 題：【填空題】猜水果：狼來了",
    acceptedAnswers: ["楊桃", "楊梅"],
    points: 10
  },
  {
    type: "fill",
    question: "第 8 題：【填空題】請寫出「」內正確的字：三「ㄧㄤˊ」開泰",
    acceptedAnswers: ["陽"],
    points: 10
  },
  {
    type: "fill",
    question: "第 9 題：【填空題】請寫出「」內正確的字：神采飛「ㄧㄤˊ」",
    acceptedAnswers: ["揚"],
    points: 10
  },
  {
    type: "fill",
    question: "第 10 題：【填空題】請寫出「」內正確的字：喜氣「ㄧㄤˊ」「ㄧㄤˊ」",
    acceptedAnswers: ["洋", "洋洋"],
    points: 10
  }
];

// 英文版題庫 (English Questions)
const QUESTIONS_EN = [
  {
    type: "choice",
    question: "Q1: (Replace with your English question)",
    options: ["Option A", "Option B", "Option C", "Option D"],
    answer: 0,
    points: 10
  },
  {
    type: "fill",
    question: "Q2: [Fill in the blank] (Replace with your English question)",
    acceptedAnswers: ["answer1", "answer2"],
    points: 10
  }
  // Add up to Q10...
];
