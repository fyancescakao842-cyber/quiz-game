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
 const englishQuestions = [
  {
    type: "choice",
    question: "Q1: What color is a ripe banana?",
    options: ["Blue", "Yellow", "Purple", "Black"],
    answer: 1, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "choice",
    question: "Q2: How many legs does a spider have?",
    options: ["4", "6", "8", "10"],
    answer: 2, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "choice",
    question: "Q3: Which one is a fruit?",
    options: ["Carrot", "Apple", "Potato", "Onion"],
    answer: 1, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "choice",
    question: "Q4: What is the opposite of 'Hot'?",
    options: ["Warm", "Cold", "Fast", "Big"],
    answer: 1, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "choice",
    question: "Q5: Which animal says 'Meow'?",
    options: ["Dog", "Duck", "Cat", "Cow"],
    answer: 2, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "fill",
    question: "Q6: [Fill in] Write our company's phone number:",
    acceptedAnswers: ["07-3611989", "073611989","3611989"], // 請記得替換成正確的電話號碼
    points: 10
  },
  {
    type: "fill",
    question: "Q7: [Fill in] What comes after Monday?",
    acceptedAnswers: ["tuesday","Tuesday"],
    points: 10
  },
  {
    type: "fill",
    question: "Q8: [Fill in] Opposite of 'Up'?",
    acceptedAnswers: ["down"],
    points: 10
  },
  {
    type: "fill",
    question: "Q9: [Fill in] 10 + 5 = ? (in English word)",
    acceptedAnswers: ["fifteen", "15"], // 保留阿拉伯數字避免有人沒看清楚
    points: 10
  },
  {
    type: "fill",
    question: "Q10: [Fill in] Good night! Have a sweet _____.",
    acceptedAnswers: ["dream", "dreams"],
    points: 10
  }
];
