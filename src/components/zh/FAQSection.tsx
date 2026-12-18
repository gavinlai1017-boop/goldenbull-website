import Answers from "@/components/Answers";

const faqs = [
  {
    "question": "GoldenBull 提供甚麼服務？",
    "answer": "GoldenBull 提供 XAUUSD（黃金兌美元）跟單交易訊號。連接跟單服務後，帳戶可自動複製交易，但成交價和回報可能不同。槓桿差價合約可造成重大損失。"
  },
  {
    "question": "如何開始跟單？",
    "answer": "GoldenBull 在上方列出 Telegram 頻道、註冊機械人和 Pepperstone 開戶流程。連接帳戶前，請確認所在地是否提供服務、收費及交易權限。"
  },
  {
    "question": "甚麼是 XAUUSD？",
    "answer": "XAUUSD 是每金衡盎司黃金的美元報價。交易黃金差價合約時，盈虧取決於價格變動，不涉及實金交收。"
  },
  {
    "question": "為何跟單回報會不同？",
    "answer": "點差、佣金、隔夜融資費、滑價和倉位大小都會影響跟單結果。"
  },
  {
    "question": "最低入金額是多少？",
    "answer": "請查閱經紀商、帳戶類型和跟單服務的最新要求。最低入金額並不代表你能承受的虧損。"
  },
  {
    "question": "20% 回撤代表甚麼？",
    "answer": "假設期間沒有存提款，帳戶淨值由高峰 1,000 美元跌至 800 美元，回撤就是 20%。這是假設例子，並非 GoldenBull 績效或日後虧損上限。"
  },
  {
    "question": "在哪裏查閱 GoldenBull 交易紀錄？",
    "answer": "請開啟下方 GoldenBull 的 Myfxbook 頁面，核對更新時間、帳戶類型、公開紀錄和驗證狀態。單靠圖表無法確認紀錄完整，也不能保證回報。"
  },
  {
    "question": "停止跟單會自動平倉嗎？",
    "answer": "暫停複製新交易不一定會平掉現有倉位。請核對平台的停止跟單選項，並在帳戶內查看未平倉交易。"
  }
];

export default function FAQSection() {
  return (
    <section id="faq" className="py-20 bg-[#16213E]/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            常見<span className="text-gradient-gold">問題</span>
          </h2>
          <p className="text-gray-400">
            有問題？我們有答案。如果找不到您想要的資訊，歡迎在 Telegram 上聯繫我們。
          </p>
        </div>

        <Answers zh={true} faqs={faqs} />

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-4">還有其他問題？</p>
          <a
            href="https://t.me/+O1xxXRNe1e1jMGNl"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
            </svg>
            <span>在 Telegram 提問</span>
          </a>
        </div>
      </div>
    </section>
  );
}
