import {CustomerPage} from '@/components/customer-layout';
import {breadcrumbJsonLd, faqJsonLd, pageMetadata} from '@/lib/seo';
import {lineUrl} from '@/lib/site';

const title = '新北一條龍搬家｜雙北服務怎麼確認｜步步搬家';
const description = '步步的服務地區寫的是雙北，沒有單獨公布新北各區都可承接。一條龍搬家含打包、搬運與新家上架；搬運每車 NT$4,200 起、整理每人 NT$800。請填起迄區域，由窗口逐案確認。';

const steps = [
  '在詢價表選擇需要的服務。搬家主打一條龍，不承接純搬運；整理、清潔或包材可以一併勾選。',
  '填寫搬出與搬入的縣市／區域。人在新北，就寫實際的區，並補充樓層、電梯、停車與主要物品。',
  '窗口依車程與服務內容確認能否承接。送出表單只取得詢價編號，不代表時段已保留。',
  '確認分項報價與可安排日期後才進一步安排。搬運費、打包服務費、包材費分開列明。',
];

const prepare = [
  ['服務範圍', '舊家打包、專業搬運、新家上架可一起規劃，也可搭配入住清潔與包材。'],
  ['公布價格', '搬運費每車 NT$4,200 起，整理服務每人 NT$800。打包與包材另計，起價不是整趟總價。'],
  ['要先準備的資料', '聯絡方式、希望日期或區間、起迄區域、樓層與電梯、停車距離、主要家具。'],
  ['承接方式', '服務總覽寫服務地區為雙北。跨區與特殊地點請先說明，不以全台皆可承接作為承諾。'],
];

const faq = [
  {q: '新北可以找步步做一條龍搬家嗎？', a: '官網沒有把新北各區列成固定服務範圍。服務總覽寫的是服務地區為雙北。請填寫搬出與搬入的縣市／區域，由窗口依車程與服務內容逐案確認。'},
  {q: '雙北是指台北和新北嗎？', a: '服務總覽只用「雙北」，沒有附行政區清單，也沒有定義範圍。台灣口語裡的雙北通常指台北市與新北市。這頁沿用雙北這個說法，實際能否承接仍以你填的起迄區域為準。'},
  {q: '一條龍搬家包含什麼、費用怎麼算？', a: '整聊師搭配專業搬運，從舊家打包、專業搬運到新家上架。搬運費每車 NT$4,200 起，整理服務每人 NT$800，包材另列。三項分開報價，不承接純搬運。網站起價不是整趟固定總價。'},
  {q: '人在新北，送出詢價就代表檔期留下了嗎？', a: '尚未。表單成功送出會取得詢價編號，服務區域、價格、日期與車輛人力仍需確認，不能直接視為已保留時段。'},
];

export const metadata = pageMetadata({path: '/new-taipei-moving', title, description});

export default function Page() {
  return (
    <CustomerPage
      jsonLd={[breadcrumbJsonLd([{name: '首頁', path: '/'}, {name: '新北一條龍搬家', path: '/new-taipei-moving'}]), faqJsonLd(faq)]}
      label="SERVICE AREA"
      title="新北一條龍搬家"
      intro="步步搬家沒有單獨公布新北各區都可承接。服務總覽寫的服務地區是雙北。新北的一條龍搬家需求，請在估價時填寫搬出與搬入的縣市／區域，由窗口依車程與服務內容逐案確認。目前不以全台皆可承接作為承諾；跨區與特殊地點請先說明。"
    >
      <section className="content-section">
        <h2>這頁說的地區，以官網原文為準</h2>
        <p>服務總覽的原文是「服務地區為雙北」，沒有附行政區清單，也沒有寫新北的固定服務範圍。常見問題同時說明：承接範圍與車程逐案確認，目前不以全台皆可承接作為承諾。台灣口語裡的雙北通常指台北市與新北市；本頁沿用雙北，不把新北各區寫成已經確認可承接。</p>
        <div className="content-grid two">
          {prepare.map(([heading, text]) => (
            <article className="info-card" key={heading}>
              <h3>{heading}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="content-section">
        <h2>新北一條龍搬家，詢價時做這四步</h2>
        <div className="info-card">
          <ol>
            {steps.map(step => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>
      <section className="content-section">
        <h2>一條龍搬家實際安排什麼</h2>
        <div className="answer-table-wrap">
          <table className="answer-table">
            <caption>雙北一條龍搬家，官網已寫明的範圍</caption>
            <thead>
              <tr>
                <th scope="col">項目</th>
                <th scope="col">官網怎麼寫</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">服務內容</th>
                <td>整聊師搭配專業搬運，涵蓋舊家打包、專業搬運與新家上架。可搭配入住清潔與包材。</td>
              </tr>
              <tr>
                <th scope="row">費用怎麼列</th>
                <td>搬運費每車 NT$4,200 起，整理服務每人 NT$800。搬運費、打包服務費、包材費分開報價。</td>
              </tr>
              <tr>
                <th scope="row">不包含的承接方式</th>
                <td>不承接純搬運。吊掛、鋼琴、超重物件與特殊拆裝需另行評估。</td>
              </tr>
              <tr>
                <th scope="row">地區</th>
                <td>服務地區為雙北。請填起迄縣市／區域，車程與承接逐案確認，不以全台皆可承接作為承諾。</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="content-section" id="questions">
        <h2>新北一條龍搬家常見問題</h2>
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
        <a className="primary" href="/inquiry?service=S01">預約免費估價</a>
        <a className="line-button" href={lineUrl} data-cta="new-taipei" target="_blank" rel="noopener noreferrer">
          LINE 諮詢
        </a>
        <a className="editorial-link" href="/services">
          看一條龍搬家服務
        </a>
      </div>
      <p className="section-note">
        相關說明：<a href="/services">服務總覽</a>、<a href="/process">一條龍搬家流程</a>、<a href="/pricing">費用與報價</a>、<a href="/packing-cost">搬家打包費用怎麼算</a>、<a href="/contact">聯絡步步</a>。
      </p>
    </CustomerPage>
  );
}
