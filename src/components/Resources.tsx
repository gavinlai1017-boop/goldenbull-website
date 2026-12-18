import type { Metadata } from 'next';
import RiskTools from './RiskTools';

const pages = {
 tools: [['Gold position size, recovery and copy risk calculators','Estimate position size, recovery after a loss and combined copy exposure. Check your own broker’s specifications first.'],['黃金倉位、回本及跟單風險計算器','試算交易量、下跌後回本所需的升幅及多筆跟單的合計風險。請先核對自己的合約規格。']],
 compare: [['Compare gold trading methods','A practical comparison of running an EA, reading alerts, placing orders yourself and copying trades automatically.'],['黃金跟單、EA、訊號與手動交易怎樣選？','用同一個情境，比較誰決定交易、誰負責執行，以及斷線、漏單和停止跟單的分別。']],
 research: [['Gold research lab: what if you miss five trades?','We removed the largest winners and losers from the same 55 simulated gold trades. See what changed, what stayed fixed and why this is not a forecast.'],['黃金研究室：錯過五筆交易，結果會如何？','同一組 55 筆黃金模擬交易，分別刪除最大盈利和最大虧損，看看遺漏哪幾筆會怎樣影響結果。']]
};
type Options = {page:keyof typeof pages; zh:boolean};
const origin='https://www.goldenbullnet.com';
const pathFor=({zh,page}:Options)=>(zh?'/zh/':'/')+page;
export function resourceMeta(p:Options):Metadata{
 const [title,description]=pages[p.page][Number(p.zh)]; const path='/'+p.page;
 return {title:title+' | GoldenBull',description,alternates:{canonical:pathFor(p),languages:{en:path,'zh-Hant':'/zh'+path,'x-default':path}},openGraph:{title,description,url:origin+pathFor(p),type:p.page==='tools'?'website':'article'}};
}
const gold='text-[#F3CF62] underline underline-offset-4';
const heading='font-semibold text-2xl text-white mb-3';
function Compare({zh}:{zh:boolean}){
 const rows=zh?[
 ['自己運行 EA，還是自動跟單？','EA 是按規則發出交易指令的程式；跟單是把別人的交易傳到你帳戶的方法。兩者可以同時存在。自己運行時，要查清程式版本、每次交易量和斷線後仍然生效的止損。跟單時，先查來源帳戶的倉位如何換算成你的數量。','模擬測試：來源 0.05 手，按十分之一複製應為 0.005 手。若最小只接受 0.01 手，會略過還是調整？向上調整會令數量翻倍。'],
 ['收到 Telegram 訊號，還是自動複製？','收到訊息，你可以在看清價格後決定不做，但也可能錯過離場通知。自動複製少了手動輸入這一步，成交價仍受傳送時間和市場報價影響。','如果訊息寫 3,000 買入，而畫面已是 3,002，按一盎司計，你的買入價已高兩美元。先確認過期訊號如何取消，不要假設會按訊息價格成交。'],
 ['手動交易，還是交由系統執行？','手動交易要自行決定方向、數量和離場。跟單後仍要決定可以承受多大損失、如何限制總持倉，以及何時停止授權。','若你明天不能看手機，舊倉會怎樣？在模擬帳戶按暫停，逐項檢查新指令、掛單、未平倉交易和止損，四者未必一起停止。'],
 ['怎樣比較兩個跟單服務？','把兩份紀錄裁到相同開始和結束日期。分清真倉與模擬、淨值與餘額、存提款與交易盈利。把佣金、過夜費、訂閱費和分成逐項列出；未披露的費用填「未知」，不要填零。','請對方示範取消授權，向經紀商獨立核對簽約公司、客戶資金安排和地區資格。若無法查核，保留不參與的選擇。']
 ]:[
 ['Run an EA or follow a provider?','An Expert Advisor is software that can send orders under rules. Copying transmits trades from another account, which may itself use an EA. Hosting the software means checking the version, size and what stops survive disconnection. Following means checking the scaling rules.','Demo test: one tenth of 0.05 lots is 0.005. If the minimum is 0.01, is the trade skipped or resized? Rounding up doubles the intended size.'],
 ['Telegram alerts or automatic copying?','With a message you can check the price and decline, but may miss an exit alert. Automation removes typing time, not transmission delays or price changes.','A buy alert at 3,000 followed by a quote of 3,002 costs two dollars more on one ounce. Ask when an alert expires. The message is not a fill.'],
 ['Manual decisions or automated execution?','Manual traders choose direction, size and exit. Followers still need a loss budget, a limit on total exposure and a way to revoke access.','What if you cannot check your phone tomorrow? Pause copying on demo. Check new instructions, pending orders, open trades and protective stops separately.'],
 ['How should two providers be compared?','Align the dates. Separate live from simulated history, equity from balance, and deposits from gains. List commissions, financing, subscriptions and profit sharing. Mark missing charges unknown rather than zero.','Ask for a demonstration of how to revoke access. Independently check the legal entity, custody arrangements and eligibility in your region. You can walk away if you cannot verify them.']];
 return <>{rows.map(([h,t,example],i)=><section key={h} className="glass p-5 sm:p-7 rounded-2xl"><p className="text-[#D4AF37]">0{i+1}</p><h2 className={heading}>{h}</h2><p>{t}</p><p className="border-l-2 border-[#D4AF37] pl-4 mt-4">{example}</p></section>)}
 <p>{zh?'GoldenBull 提供交易訊號。本頁不為服務排名，例子屬假設。':'GoldenBull provides signals. This is not a provider ranking. Examples are hypothetical.'} <a className={gold} href="https://www.metatrader5.com/en/terminal/help/signals/signal_subscriber">MetaTrader 5 · Signals</a></p></>;
}
function Research({zh}:{zh:boolean}){
 const pre=zh?'/zh':'';
 return <>
 <p>{zh?'假設一位跟單者錯過五筆，單看「五」這個數字，能知道他賺少了嗎？我們把同一份歷史回測當成一疊收據，拿走不同的五張。以下不是客戶成交紀錄。':'If a follower missed five trades, did they earn less? We treated a backtest as a stack of receipts and removed different sets of five. These are not client fills.'}</p>
 <section><h2 className={heading}>{zh?'先看沒有刪去任何一筆的結果':'Start with all 55'}</h2><p>{zh?'30 筆有利價差合計 229.04 美元，25 筆不利價差合計虧 298.68 美元。按每筆一盎司換算，合計虧 69.64 美元。':'30 favourable moves totalled $229.04. The other 25 lost $298.68. Normalised to one ounce each, the combined price loss was $69.64.'}</p></section>
 <figure className="glass rounded-2xl p-4 sm:p-7"><figcaption className="font-semibold mb-5">{zh?'剩餘交易的價差合計（美元）':'Combined price result after omissions (USD)'}</figcaption>
 {[[zh?'全部保留':'All trades',-69.64],[zh?'刪去最大五筆盈利':'Omit five biggest wins',-149.02],[zh?'刪去最大五筆虧損':'Omit five biggest losses',41.60]].map(([label,v])=><div key={label} className="py-2"><div className="flex justify-between gap-2"><span>{label}</span><strong>{Number(v)>0?'+':''}{Number(v).toFixed(2)}</strong></div><div aria-hidden className="relative h-6 bg-black/20"><div className="absolute left-1/2 h-full border-l border-white"/><div className="absolute top-1 h-4 rounded-sm" style={{[Number(v)<0?'right':'left']:'50%',width:Math.abs(Number(v))/3+'%',background:Number(v)<0?'#ff978c':'#78dfd2'}}/></div></div>)}
 <small>{zh?'中線是零，左邊為虧損，右邊為盈利。':'Zero is in the middle. Losses extend left and gains right.'}</small></figure>
 <h2 className={heading}>{zh?'為甚麼不能照着刪？':'Why can’t we just skip the losers?'}</h2>
 <p>{zh?'我們先知道結局，才挑出要刪的交易。當時的人不知道哪一筆會輸。這兩個極端例子只量度結果對個別交易有多敏感，不能用來預測漏單機率，亦不能證明跟足每一筆就會賺。':'We chose the trades after seeing their outcomes. A trader could not have known which to omit. These extremes measure sensitivity, not the probability of missing a trade or the benefit of copying every order.'}</p>
 <section className="border-l-2 border-[#D4AF37] pl-5"><h2 className={heading}>{zh?'重算方式與限制':'Method and limits'}</h2>
 <p>{zh?'Pepperstone Demo，MT5，XAUUSD 15 分鐘圖，2026-08-27 至 09-29。原測試沒有保護性止損，部分報價由測試器生成。買入以出場減入場，先賣則相反；按每盎司價差排序，只刪指定行，其他交易不變，不額外扣費。原報告淨虧 73.73 美元，並非圖中的價差口徑。':'Pepperstone Demo, MT5, XAUUSD, 15-minute chart, 27 Aug–29 Sep 2026. No protective stop; some ticks were generated. Subtract entry from exit for buys and reverse for sells. Rank by price result per ounce and remove only the specified rows, keeping all other trades fixed. No additional charges deducted. The platform’s net loss of $73.73 is a different measure.'}</p></section>
 <a className={gold} href={pre+'/learn/drawdown'}>{zh?'同一組交易重排一萬次，回撤有何不同？':'What changed across 10,000 shuffles?'}</a></>;
}
export default function Resources({page,zh}:Options){
 const [name,description]=pages[page][Number(zh)];const pre=zh?'/zh':'';const url=origin+pathFor({page,zh});
 const data={'@context':'https://schema.org','@type':page==='tools'?'WebPage':'Article',name,headline:name,description,url,inLanguage:zh?'zh-Hant':'en',publisher:{'@id':origin+'/#organization'}};
 return <article className="pt-28 pb-24 px-5 max-w-4xl mx-auto space-y-7 text-gray-200 leading-8">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,'\\u003c')}}/>
 <nav className="flex justify-between"><a className={gold} href={pre+'/learn'}>← {zh?'黃金學院':'Learn'}</a><a className={gold} href={pathFor({page,zh:!zh})}>{zh?'English':'繁體中文'}</a></nav>
 <h1 className="text-3xl md:text-4xl leading-snug font-bold text-white">{name}</h1>
 <p className="text-lg border-l-2 border-[#D4AF37] pl-4">{description}</p>
 <p className="text-sm text-gray-300">{zh?'只供教學，並非投資建議。回測及試算不是實倉表現，槓桿交易可造成重大損失。':'Educational only, not advice. Simulations and estimates are not live results. Leverage can cause substantial losses.'}</p>
 {page==='tools'?<RiskTools zh={zh}/>:page==='research'?<Research zh={zh}/>:<Compare zh={zh}/>}
 <nav className="flex gap-x-5 flex-wrap border-t pt-4 border-gray-600">{Object.keys(pages).filter(k=>k!==page).map(k=><a key={k} className={gold} href={`${pre}/${k}`}>{pages[k as keyof typeof pages][Number(zh)][0]}</a>)}<a className={gold} href={pre+'/guides/evaluate-gold-copy-trading'}>{zh?'跟單評估清單':'Provider checklist'}</a></nav>
 </article>;
}
