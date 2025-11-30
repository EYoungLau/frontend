import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/TSlogo-orange.png';
import FloatingNav from './FloatingNav';
import '../styles/floating-nav.css';

export default function NavBar({ token, setToken }){
  const navigate = useNavigate();

  function logout(){
    setToken('');
    navigate('/');
  }

  return (
    <>
      <nav className="nav">
        <div className="nav-inner">
          <div className="nav-brand" style={{ display: 'flex', alignItems: 'center' }}>
            <Link to="/" aria-label="回到首頁" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}>
              <img src={logo} alt="TimeSuper Logo" style={{ height: '40px', marginRight: '10px' }} />
              <span>TimeSuper English Learning Center</span>
            </Link>
          </div>
          <div className="nav-links">
            <Link to="/about" aria-label="關於我們">關於我們</Link>
            <Link to="/courses" aria-label="課程諮詢">課程諮詢</Link>
            <Link to="/faculty" aria-label="名師簡介">名師簡介</Link>
            <Link to="/qa" aria-label="Q&A">Q&A</Link>
          </div>
          <div className="nav-actions">
            {token ? (
              <button onClick={logout} className="login-btn">登出</button>
            ) : (
              <Link to="/login" className="login-btn">學生網上服務系統</Link>
            )}
          </div>
        </div>
      </nav>
      <FloatingNav />
    </>
  );
}
