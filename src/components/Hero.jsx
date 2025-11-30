import Carousel from './Carousel';
import { Link } from 'react-router-dom';

export default function Hero(){
  return (
    <>
      <Carousel />
      <header className="hero">
        <div>
          <h1 className="hero-title">精彩時刻</h1>
          <p className="hero-sub">最新推廣及情報</p>
          <div className="news-panel" style={{marginTop: '12px', maxWidth: '520px'}}>
            <ul style={{paddingLeft: '18px', color: '#333'}}>
              <li></li>
              <li></li>
            </ul>
          </div>
          <Link to="/about" className="btn" style={{marginTop: '12px', display: 'inline-block'}}>查看更多</Link>
        </div>
      </header>
    </>
  );
}
