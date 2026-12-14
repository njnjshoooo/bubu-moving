import {CustomerPage} from '@/components/customer-layout';
import {breadcrumbJsonLd, faqJsonLd, pageMetadata} from '@/lib/seo';
import {lineUrl} from '@/lib/site';

const title = '搬家打包費用怎麼算｜整理每人 NT$800｜步步搬家';
const description = '搬家打包費用沒有整趟固定總價。整理服務每人 NT$800，人數、時長與範圍於估價確認；包材另列。搬運費每車 NT$4,200 起，與打包費分開，不承接純搬運。';

const steps = [
  '先劃出要整理的範圍：哪些房間、哪些物品要打包，去留由你決定。',
  '標出易碎、高價與不可碰觸的物品，保護方式在估價時一起討論。',
  '確認人數，以及是否包含新家拆箱上架與收納配置。服務時長與工作範圍於估價確認，網站沒有公布每小時或全天價格。',
  '紙箱與保護材依種類、規格、數量另列，不混進打包人力費。收納品採購另行確認。',
  '對照分項報價，核對包含項目、未包含項目與人數。每人 NT$800 不是整趟打包總價。',
];

const factors = [
  ['整理範圍與物品量', '房間數、箱數與要處理的物品越多，需要確認的人數與範圍通常越多。網站沒有依坪數公布打包價。'],
  ['易碎與特殊物品', '易碎、高價物品要先說保護需求。特殊收藏品另行確認，不會自動算進每人 NT$800。'],
  ['人數與服務時長', '公布價格是每人 NT$800。時長、人數與工作範圍於估價確認，不是未經約定的時薪或全天價。'],
  ['新家拆箱上架', '拆箱、歸位與收納配置可搭配，範圍事先確認。網站沒有公布拆箱上架的單獨價格。'],
  ['包材用量', '包材依規格、數量與配送地點報價，不混入搬運費或打包人力費。'],
  ['現場條件', '樓層、電梯、停車距離與社區限制會影響整體作業，正式報價會一併列出，不是打包費裡的隱藏加價。'],
];

const faq = [
  {q: '每人 NT$800 就是搬家打包的總價嗎？', a: '不是。這是整理服務每人的公布價格。人數、服務時長與工作範圍要在估價時確認，包材另列。網站沒有公布打包的固定總價、每小時價格或全天價格。'},
  {q: '包材費會算進每人 NT$800 嗎？', a: '不會。包材依種類、規格、數量與配送地點另列，不混入搬運費或打包人力費。收納品若要代為採購，費用也另行確認。'},
  {q: '搬運費和打包費是同一筆嗎？', a: '不是。一條龍搬家把搬運費、打包服務費、包材費分開報價。搬運費每車 NT$4,200 起，是搬運項目的起價，不是打包費，也不是整趟總價。步步不承接純搬運。'},
  {q: '新家拆箱上架有沒有另外標價？', a: '服務說明寫新家拆箱上架與收納配置可搭配，整理人數、時長與範圍事先確認。網站沒有公布拆箱上架的單獨價格，請在同一份分項報價裡核對有沒有列入。'},
];

export const metadata = pageMetadata({path: '/packing-cost', title, description});

export default function Page() {
  return (
    <CustomerPage
      jsonLd={[breadcrumbJsonLd([{name: '首頁', path: '/'}, {name: '搬家打包費用怎麼算', path: '/packing-cost'}]), faqJsonLd(faq)]}
      label="PACKING FEE"
      title="搬家打包費用怎麼算？"
      intro="搬家打包費用不是整趟固定總價。步步公布的整理服務是每人 NT$800；人數、服務時長與工作範圍要在估價時確認。包材依種類、規格與數量另列，不混進打包人力費。搬運費是另一項，每車 NT$4,200 起，不是打包費，也不是一條龍搬家的總價。"
    >
      <section className="content-section">
        <h2>三項費用分開看</h2>
        <p>一條龍搬家的搬運費、打包服務費、包材費分開計算。下表只整理官網已經寫明的計價方式，沒有另推總價。</p>
        <div className="answer-table-wrap">
          <table className="answer-table">
            <caption>搬家打包相關費用怎麼列</caption>
            <thead>
              <tr>
                <th scope="col">項目</th>
                <th scope="col">官網公布方式</th>
                <th scope="col">不要把它當成</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">整理／打包服務費</th>
                <td>每人 NT$800</td>
                <td>不是整趟打包總價，也不是每小時或全天固定價。人數、時長與工作範圍於估價確認。</td>
              </tr>
              <tr>
                <th scope="row">包材費</th>
                <td>依規格、數量與配送地點報價</td>
                <td>不混入搬運費或打包人力費。收納品採購另行確認。</td>
              </tr>
              <tr>
                <th scope="row">搬運費</th>
                <td>每車 NT$4,200 起</td>
                <td>一條龍方案裡的搬運起價，不是打包費，也不是包含所有服務的總價。不承接純搬運。</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="content-section">
        <h2>哪些事情會讓打包費用不同</h2>
        <p>下面是估價時會確認的條件。除了表上已公布的每人 NT$800 與每車 NT$4,200 起，官網沒有再給其他打包數字。</p>
        <div className="content-grid">
          {factors.map(([heading, text]) => (
            <article className="info-card" key={heading}>
              <h3>{heading}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="content-section">
        <h2>從範圍到報價，照這五步</h2>
        <div className="info-card">
          <ol>
            {steps.map(step => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>
      <section className="content-section" id="questions">
        <h2>打包費用常見問題</h2>
        <div className="faq-list">
          {faq.map(item => (
            <details key={item.q}>
              <summary>
                {item.q}
                <span>＋</span>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>
      <div className="answer-actions">
        <a className="primary" href="/inquiry?service=S02">預約免費估價</a>
        <a className="line-button" href={lineUrl} data-cta="packing-cost" target="_blank" rel="noopener noreferrer">
          LINE 諮詢
        </a>
        <a className="editorial-link" href="/services">
          看一條龍搬家服務
        </a>
      </div>
      <p className="section-note">
        相關說明：<a href="/pricing">費用與報價</a>、<a href="/services/02">打包整理與新家上架</a>、<a href="/new-taipei-moving">新北一條龍搬家怎麼確認</a>、<a href="/guides/packing-guide">搬家打包筆記</a>。
      </p>
    </CustomerPage>
  );
}
