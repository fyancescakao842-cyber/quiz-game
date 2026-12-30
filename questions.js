// 這個檔案專門用來放題目，以後改題目只需要改這裡就好！
const QUESTIONS = [
 {
        type: "choice",
        question: "高雄市路名何者錯誤？",
        options: ["一心", "二聖", "三多", "四德"],
        answer: 3, // 正確選項的索引（從 0 開始，1 代表二聖）
        points: 10
      },
      {
        type: "choice",
        question: "請選出「」內正確的字：「ㄧㄤˊ」眉吐氣",
        options: ["佯", "楊", "揚", "羊"],
        answer: 2, // 正確選項的索引（從 0 開始，1 代表楊）
        points: 10
      },
      {
        type: "choice",
        question: "富國製衣股份有限公司地址描述何者錯誤？",
        options: ["高雄市", "楠梓區", "內環南路", "110號3樓"],
        answer: 3, // 正確選項的索引（從 0 開始，1 代表楠梓區）
        points: 10
      },
      {
        type: "choice",
        question: "請選出「」內正確的字：「ㄧㄤˊ」光宅男",
        options: ["徉", "羊", "陽", "楊"],
        answer: 2, // 正確選項的索引（從 0 開始，1 代表羊）
        points: 10
      },
      {
        type: "choice",
        question: "富國製衣股份有限公司地址描述何者錯誤？",
        options: ["高雄市", "楠梓區", "內環南路", "110號3樓"],
        answer: 3, // 正確選項的索引（從 0 開始，1 代表楠梓區）
        points: 10
      },
      {
        type: "choice",
        question: "富國製衣股份有限公司地址描述何者錯誤？",
        options: ["高雄市", "楠梓區", "內環南路", "110號3樓"],
        answer: 3, // 正確選項的索引（從 0 開始，1 代表楠梓區）
        points: 10
      },
      {
        type: "choice",
        question: "請選出「」內正確的字：「ㄧㄤˊ」眉吐氣",
        options: ["佯", "楊", "揚", "羊"],
        answer: 2, // 正確選項的索引（從 0 開始，1 代表楊）
        points: 10
      },
      {
        type: "choice",
        question: "富國製衣股份有限公司地址描述何者錯誤？",
        options: ["高雄市", "楠梓區", "內環南路", "110號3樓"],
        answer: 3, // 正確選項的索引（從 0 開始，1 代表楠梓區）
        points: 10
      },
      {
        type: "fill",
        question: "【填空】請寫出「」內正確的字：三「ㄧㄤˊ」開泰",
        // 可設定多個同義答案，比對時會自動忽略大小寫與前後空白
        acceptedAnswers: ["陽", "陽"],
        points: 10
      },
      {
        type: "fill",
        question: "【填空】請寫出「」內正確的字：「ㄧㄤˊ」「ㄧㄤˊ」得意",
        acceptedAnswers: ["洋洋", "洋"],
        points: 10
      }
  
  // 後續第 3～10 題照這個格式往下加即可
];
