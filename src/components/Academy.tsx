import type {Metadata} from 'next';
import Image from 'next/image';
import {notFound} from 'next/navigation';
import content from '@/lib/academy.json';

type Lang = keyof typeof content;
const base = 'https://www.goldenbullnet.com';
export const slugs = content.en.lessons.map(({slug})=>({slug}));
const summaries = {
 zh:['先買還是先賣、交易量和可成交價，三者一起決定盈虧。','跟單複製交易指令，不保證複製相同的數量和回報。','EA 決定怎樣交易，跟單決定怎樣傳送交易。兩者可以並用。','最低入金額不等於你能承受的損失。先算最小一筆的風險。','期末虧損看起點和終點，回撤看曾經到達的高位。','即使勝率不變，平均虧損和交易費用也可以改變結果。'],
 en:['Direction, quantity and the price you can actually trade determine the result.','An instruction can be copied without matching the original quantity or return.','An EA can make decisions while a copying service passes them on.','A minimum deposit is not a loss budget. Check the smallest trade first.','The final loss compares start and finish. Drawdown measures a fall from a prior high.','Average losses and costs can change your result even when the win rate stays the same.']
};
function model(lang:Lang,slug?:string){
 const zh=lang==='zh', prefix=zh?'/zh':'', root=prefix+'/learn', path='/learn'+(slug?'/'+slug:''), url=base+prefix+path;
 const {lessons,hub,urls}=content[lang];const index=lessons.findIndex(l=>l.slug===slug);
 if(slug && index<0) notFound();
 const lesson=lessons[index];const title=lesson?.title??hub;
 const description=summaries[lang][index]??(zh?'由認識黃金報價開始，透過六篇圖解及 MT5 模擬案例，學懂跟單、交易成本與風險。':'Six illustrated lessons on gold prices, copying, costs and risk, with MT5 simulations.');
 return {zh,prefix,root,path,url,lessons,hub,urls,index,lesson,title,description};
}
export function meta(lang:Lang,slug?:string):Metadata{
 const {url,path,title,description,lesson,lessons}=model(lang,slug);
 return {title:`${title} | GoldenBull`,description,alternates:{canonical:url,languages:{en:path,'zh-Hant':'/zh'+path,'x-default':path}},openGraph:{title,description,url,type:lesson?'article':'website',images:[base+(lesson??lessons[0]).img]}};
}
const gold='text-[#F3CF62] underline underline-offset-4';
export function Academy({lang,slug}:{lang:Lang;slug?:string}){
 const {zh,prefix,root,path,url,lessons,hub,urls,index,lesson,title,description}=model(lang,slug);
 const crumbs=[['GoldenBull',prefix||'/'],[hub,root],...(lesson?[[title,prefix+path]]:[])];
 const schema={'@context':'https://schema.org','@type':lesson?'Article':'CollectionPage',url,name:title,description,inLanguage:zh?'zh-Hant':'en',publisher:{'@id':base+'/#organization'},...(lesson?{headline:title,image:base+lesson.img,author:{'@id':base+'/#organization'},citation:lesson.refs.map(i=>urls[i-1])}:{hasPart:lessons.map(x=>({'@type':'Article',name:x.title,url:base+root+'/'+x.slug}))})};
 const trail={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs.map(([name,p],i)=>({'@type':'ListItem',position:i+1,name,item:base+p}))};
 const badge=(i:number)=>`0${i+1} / 06   ·   ${zh?'入門':'Beginner'}   ·   ${lessons[i].minutes} ${zh?'分鐘':'min'}`;
 const picture=(i:number)=><Image unoptimized src={lessons[i].img} width={1600} height={660} alt={summaries[lang][i]} className="w-full h-auto rounded-xl"/>;
 const warning=zh?'教育用途。槓桿交易可造成重大損失。假設例子及歷史回測並非實倉回報或投資建議。':'Education only. Leverage can cause substantial losses. Examples and backtests are not live returns or investment advice.';
 return <div className={`mx-auto px-5 pt-28 pb-20 text-gray-200 ${lesson?'max-w-3xl':'max-w-6xl'}`}>
 {[schema,trail].map(o=><script key={o['@type']} type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(o).replace(/</g,'\\u003c')}}/>)}
 <nav className="flex flex-wrap gap-3 justify-between text-sm mb-7"><a className={gold} href={lesson?root:prefix||'/'}>← {lesson?hub:'GoldenBull'}</a><a className={gold} href={(zh?'':'/zh')+path}>{zh?'English':'繁體中文'}</a></nav>
 <p className="text-[#D4AF37] tracking-wide">{lesson?badge(index):'GOLDENBULL   /   XAUUSD'}</p>
 <h1 className="text-3xl sm:text-4xl font-bold leading-snug mt-3 mb-5 text-white">{title}</h1>
 <p className="border-l-2 border-[#D4AF37] pl-4 text-lg leading-8 mb-5">{description}</p>
 <p className="text-sm text-gray-400 mb-8">{warning}</p>
 <nav className="mb-8 flex flex-wrap gap-x-6 gap-y-3"><a className={gold} href={prefix+"/tools"}>{zh?"風險計算器":"Risk calculators"}</a>
<a className={gold} href={prefix+"/research"}>{zh?"黃金研究室":"Research lab"}</a>
<a className={gold} href={prefix+"/compare"}>{zh?"交易方式比較":"Compare trading methods"}</a>
</nav>
 {!lesson?<div className="grid gap-6 md:grid-cols-2">{lessons.map((l,i)=><a className="glass p-5 rounded-2xl hover:ring-1 hover:ring-[#D4AF37]" key={l.slug} href={root+'/'+l.slug}>{picture(i)}<p className="text-sm mt-4 text-[#F3CF62]">{badge(i)}</p><h2 className="text-xl font-semibold my-3">{l.title}</h2><p>{summaries[lang][i]}</p></a>)}</div>:
 <article className="space-y-8 text-[1.08rem] leading-8">
 <p>{lesson.intro}</p><nav className="glass p-5 rounded-xl"><strong>{zh?'本文目錄':'In this lesson'}</strong>{lesson.sections.map((s,i)=><a className={'block mt-2 '+gold} key={s.h} href={'#s'+(i+1)}>{s.h}</a>)}</nav>
 {lesson.sections.map((s,i)=><section className="space-y-4 scroll-mt-24" key={s.h} id={'s'+(i+1)}><h2 className="text-2xl font-bold text-white">{s.h}</h2>{s.text.map(t=><p key={t}>{t.split(/(\[[A-B0-9]\])/).map((part,k)=>/^\[[A-B0-9]\]$/.test(part)?<a key={k} href="#notes" className={gold}>{part}</a>:part)}</p>)}{i===(index===4?2:1)&&<figure><a href={lesson.img}>{picture(index)}</a><figcaption className="text-sm text-gray-400 mt-2">{zh?'點圖放大':'Open full size'} · {description}</figcaption></figure>}</section>)}
 <section id="notes" className="scroll-mt-24 space-y-3 text-sm leading-6 text-gray-300 border-t border-gray-600 pt-5"><h2 className="text-lg font-bold">{zh?'研究方法與來源':'Research notes & sources'}</h2>{lesson.notes.map(t=><p key={t}>{t}</p>)}{lesson.refs.map(i=><a key={i} href={urls[i-1]} className={'block break-words '+gold}>[{i}] {urls[i-1].split('/').pop()?.replaceAll('-',' ')} · {new URL(urls[i-1]).hostname}</a>)}</section>
 <nav className="grid sm:grid-cols-2 gap-5">{[index-1,index+1].map(i=>lessons[i]&&<a key={i} className="glass rounded-xl p-4" href={root+'/'+lessons[i].slug}><span className="block text-[#F3CF62]">{i<index?(zh?'← 上一篇':'← Previous'):(zh?'下一篇 →':'Next →')}</span>{lessons[i].title}</a>)}</nav>
 </article>}
 <nav className="flex gap-6 flex-wrap mt-10 text-sm"><a className={gold} href={prefix+'/guides/evaluate-gold-copy-trading'}>{zh?'黃金跟單評估指南':'Evaluate copy trading'}</a><a className={gold} href={prefix+'/performance'}>{zh?'看懂 Myfxbook':'Reading Myfxbook'}</a><a className={gold} href="/legal/disclaimer">{zh?'風險披露（英文）':'Risk disclosure'}</a></nav>
 </div>;
}
