import type { Metadata } from 'next';
import MyfxbookWidget from './MyfxbookWidget';

const base = 'https://www.goldenbullnet.com';
const profile = 'https://www.myfxbook.com/members/GoldenBull_net/goldenbull-net/11928842';
const guide = '/guides/evaluate-gold-copy-trading';
const copy = {
  about: {
    en: {
      title: 'About GoldenBull',
      intro: 'GoldenBull publishes XAUUSD copy trading signals. XAUUSD quotes gold in US dollars. A connected account can copy trades, but execution and results can differ.',
      sections: [
        ['Who does what?', 'GoldenBull provides the signals. Our setup guide refers to Pepperstone for the trading account. Myfxbook displays account statistics. A listing on Myfxbook is not an endorsement or a licence.'],
        ['Before connecting an account', 'Check the legal entity on your broker agreement, who holds your funds and which permissions the copy service requests. Confirm all fees, sizing rules and what happens to open positions if you disconnect.'],
        ['How to check a contact', 'Use the Telegram link on this website rather than a forwarded invitation. Never send a password or one-time code in a chat. Check the account number below when comparing performance screenshots.'],
      ],
    },
    'zh-Hant': {
      title: '關於 GoldenBull',
      intro: 'GoldenBull 提供 XAUUSD（黃金兌美元）跟單交易訊號。連接跟單服務後，帳戶可複製交易，但成交價和盈虧未必與訊號帳戶相同。',
      sections: [
        ['誰負責提供甚麼服務？','GoldenBull 提供交易訊號。本站開戶指引列出的經紀商是 Pepperstone，Myfxbook 則展示帳戶統計。帳戶在 Myfxbook 列出，不代表獲平台推薦或持有金融牌照。'],
        ['連接帳戶前要確認甚麼？','請查閱經紀商協議，確認簽約公司、資金保管安排及跟單授權範圍。先查清收費、倉位比例，以及中止跟單後如何處理未平倉交易。'],
        ['如何核對聯絡渠道？','請從本站進入 Telegram，避免使用他人轉發的邀請。切勿在對話中傳送密碼或一次性驗證碼。收到績效截圖時，請核對下方 Myfxbook 頁面編號。'],
      ],
    },
  },
  performance: {
    en: {
      title: 'How to read GoldenBull’s Myfxbook record',
      intro: 'Start with Myfxbook profile 11928842. Check the account type, last update and verification indicators on the original page. This chart is a snapshot, not a live quote or a forecast.',
      sections: [
        ['1. Match the period', 'Compare the same start and end dates. A cumulative gain covers the selected period, not necessarily a single month. Check deposits and withdrawals before treating a change in balance as trading profit.'],
        ['2. Look beyond closed trades', 'Balance reflects closed results and cash movements. Equity also reflects open profit or loss. If balance is $1,000 and open losses are $150, equity is $850, ignoring other adjustments. This is an example, not account data.'],
        ['3. Check the drawdown basis', 'Drawdown measures the decline from a previous peak. Check whether the figures use balance or equity and which dates are covered. A balance chart can miss losses on open positions. Historical drawdown does not cap future losses.'],
        ['4. Check what is missing', 'Look for track record and trading privileges separately. If recent trades or verification details are private, treat them as unknown. Costs, execution delays and sizing can change a follower’s result.'],
      ],
    },
    'zh-Hant': {
      title: '如何查閱 GoldenBull 的 Myfxbook 交易紀錄',
      intro: '請先打開 Myfxbook 頁面 11928842，核對帳戶類型、最後更新時間和驗證狀態。圖表只反映某一刻的資料，並非即時報價或回報預測。',
      sections: [
        ['1. 先對照統計期間','比較回報時，先統一起止日期。累積回報涵蓋整段統計期，不一定是單月回報。帳戶餘額上升也可能源於入金，應先核對存提款紀錄。'],
        ['2. 區分餘額與淨值','餘額反映已平倉結果及資金變動，淨值則計入未平倉盈虧。假設餘額為 1,000 美元、浮虧為 150 美元，不計其他調整，淨值就是 850 美元。這是假設例子，並非實際帳戶數據。'],
        ['3. 查看回撤的計算方式','回撤是從先前高位下跌的幅度。請核對數據採用餘額還是淨值，以及涵蓋的日期。只看餘額可能忽略浮虧。歷史最大回撤並非未來虧損上限。'],
        ['4. 留意未公開的資料','請分別核對交易紀錄和交易權限的驗證狀態。若近期交易或驗證資料未公開，就無法據此下結論。費用、成交延遲及倉位比例均可令跟單結果不同。'],
      ],
    },
  },
};
type Props = { page: keyof typeof copy; lang: 'en' | 'zh-Hant' };
export function referenceMeta({page, lang}: Props): Metadata {
  const {title, intro} = copy[page][lang];
  const languages = {en: `/${page}`, 'zh-Hant': `/zh/${page}`, 'x-default': `/${page}`};
  return {title, description: intro, alternates: {canonical: languages[lang], languages}};
}
export default function ReferencePage({page, lang}: Props) {
  const zh = lang === 'zh-Hant';
  const prefix = zh ? '/zh' : '';
  const about = page === 'about';
  const {title, intro, sections} = copy[page][lang];
  const schema = {'@context':'https://schema.org', '@type':about?'AboutPage':'WebPage',
    url:`${base}${prefix}/${page}`, name:title, description:intro, inLanguage:lang,
    about:{'@id':base+'/#organization'}, isPartOf:{'@id':base+'/#website'}, citation:profile};
  return <article className="max-w-3xl mx-auto px-5 pt-28 pb-20 text-gray-300 leading-relaxed space-y-7">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}} />
    <a className="text-[#D4AF37] underline" href={`${zh?'':'/zh'}/${page}`}>{zh?'English':'繁體中文'}</a>
    <h1 className="text-3xl sm:text-4xl font-bold text-white">{title}</h1>
    <p className="text-lg">{intro}</p>
    {!about && <MyfxbookWidget alt={zh?'GoldenBull 淨值及收益圖表':'GoldenBull equity and gain chart'} unavailable={zh?'圖表暫時無法載入，請查閱原始紀錄。':'Chart unavailable. Check the source below.'} linkLabel="Myfxbook · GoldenBull #11928842" />}
    {sections.map(([heading,text])=><section key={heading}><h2 className="text-xl font-semibold mb-2 text-white">{heading}</h2><p>{text}</p></section>)}
    <p className="border-l-2 border-[#D4AF37] pl-4">{zh?'槓桿差價合約可造成重大損失，過往表現不代表未來回報。':'Leveraged CFDs can cause substantial losses. Past results do not predict future returns.'}</p>
    <nav className="flex flex-wrap gap-5 text-[#D4AF37] underline">
      {about && <a href={profile}>Myfxbook · GoldenBull #11928842</a>}
      <a href={`${prefix}/${about?'performance':'about'}`}>{copy[about?'performance':'about'][lang].title}</a>
      <a href={prefix+guide}>{zh?'黃金跟單評估指南':'Copy trading checklist'}</a>
      <a href="/legal/disclaimer">{zh?'風險披露（英文）':'Risk disclosure'}</a>
    </nav>
  </article>;
}
