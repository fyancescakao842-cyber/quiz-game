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
    question: "Q1: Which word is spelled CORRECTLY?",
    options: ["Recieve", "Receive", "Receve", "Recive"],
    answer: 1, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "choice",
    question: "Q2: Which of the following words has a silent 'k'?",
    options: ["King", "Keep", "Knife", "Kind"],
    answer: 2, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "choice",
    question: "Q3: What is the sound a sheep makes in English?",
    options: ["Moo", "Baa", "Oink", "Quack"],
    answer: 1, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "choice",
    question: "Q4: Which word is the opposite of 'Early'?",
    options: ["Fast", "Late", "Soon", "Slow"],
    answer: 1, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "choice",
    question: "Q5: Which word sounds the same as 'Sun'?",
    options: ["Soon", "Son", "Sand", "Song"],
    answer: 1, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "fill",
    question: "Q6: [Fill in] Riddle: What has keys that can't open locks?",
    acceptedAnswers: ["piano", "a piano", "keyboard", "a keyboard"],
    points: 10
  },
  {
    type: "fill",
    question: "Q7: [Fill in] Riddle: What fruit is always in a hurry? (Hint: sounds like 'rush')",
    acceptedAnswers: ["blueberry", "strawberry"], // 若想更直覺也可改成下方的同音/聯想題
    points: 10
  },
  {
    type: "fill",
    question: "Q8: [Fill in] Complete the phrase: 'Time flies like an _____.'",
    acceptedAnswers: ["arrow"],
    points: 10
  },
  {
    type: "fill",
    question: "Q9: [Fill in] Complete the phrase: 'Better late than _____.'",
    acceptedAnswers: ["never"],
    points: 10
  },
  {
    type: "fill",
    question: "Q10: [Fill in] Complete the phrase: 'Easy come, easy _____.'",
    acceptedAnswers: ["go"],
    points: 10
  }
];
