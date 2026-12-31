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
    question: "第 3 題：富國製衣股份有限公司地址描述何者正確？",
    options: ["高雄市", "南梓區", "內環北路", "110號3樓"],
    answer: 0, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
  type: "choice",
  question: "第 4 題：高雄著名的「駁二藝術特區」原本是什麼改建而成的？",
  options: ["港口倉庫", "百貨公司", "電影院", "學校操場"],
  answer: 0, // 港口倉庫
  points: 10
  },
  {
    type: "choice",
    question: "第 5 題：富國製衣股份有限公司內有幾位同事來自菲律賓？",
    options: ["4", "5", "6", "7"],
    answer: 2, // 0=A, 1=B, 2=C, 3=D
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
    question: "第 10 題：【填空題】請寫出富國製衣股份有限公司電話號碼",
    acceptedAnswers: ["073611989", "07-3611989","3611989"],
    points: 10
  }
];

// 英文版題庫 (English Questions)
const QUESTIONS_EN = [
  {
    type: "choice",
    question: "Q1: What is a baby sheep called in English?",
    options: ["Calf", "Lamb", "Foal", "Kid"],
    answer: 1, // 0=A, 1=B, 2=C, 3=D (Lamb=小羊, Kid=小山羊)
    points: 10
  },
  {
    type: "choice",
    question: "Q2: Which material do we get from sheep to make warm sweaters?",
    options: ["Silk", "Cotton", "Wool", "Linen"],
    answer: 2, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
  type: "choice",
  question: "Q3: Which famous Kaohsiung landmark is shaped like a huge ship and lights up beautifully at night?",
  options: ["Taipei 101", "Kaohsiung Music Center", "Sun Moon Lake", "Alishan"],
  answer: 1, // Kaohsiung Music Center (高雄流行音樂中心)
  points: 10
 },
 {
  type: "choice",
  question: "Q4: Which iconic Taiwanese drink is loved worldwide and originally created in Taiwan?",
  options: ["Matcha Latte", "Bubble Tea", "Thai Iced Tea", "Espresso"],
  answer: 1, // Bubble Tea (珍珠奶茶)
  points: 10
  },
  {
    type: "choice",
    question: "Q5: Which word describes the sound a sheep makes?",
    options: ["Moo", "Baa", "Oink", "Neigh"],
    answer: 1, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "fill",
    question: "Q6: [Fill in] Write our company's phone number:",
    acceptedAnswers: ["07-3611989","073611989","3611989"], // 請記得替換成正確的電話號碼
    points: 10
  },
  {
    type: "fill",
    question: "Q7: [Fill in] What is the famous river in Kaohsiung? The '_____ River'. (Hint: ❤️)",
    acceptedAnswers: ["Love", "love"], // 愛河 (Love River)
    points: 10
  },
  {
    type: "fill",
    question: "Q8: [Fill in] Fill in the correct iso for 4 needles 6 threads?",
    acceptedAnswers: ["#607","607","iso 607","ISO 607","iso#607","ISO#607","iso #607","ISO #607"],
    points: 10
  },
  {
    type: "fill",
    question: "Q9: [Fill in] 2026+2027=?",
    acceptedAnswers: ["4053","4,053"], 
    points: 10
  },
  {
    type: "fill",
    question: "Q10: [Fill in] How many of our colleagues are from the Philippines?",
    acceptedAnswers: ["6","six"], 
    points: 10
  }
];
