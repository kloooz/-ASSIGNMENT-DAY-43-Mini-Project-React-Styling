import './Header.css';

function Header({ lang }) {
  const text = {
    id: {
      login: 'MASUK',
      signup: 'DAFTAR'
    },
    en: {
      login: 'LOGIN',
      signup: 'SIGN UP'
    }
  };

  return (
    <div className="header">
      <div className="header-title">STREAMING</div>
      <div className="header-buttons">
        <button className="header-button">
          {text[lang].login}
        </button>
        <button className="header-button">
          {text[lang].signup}
        </button>
      </div>
    </div>
  );
}

export default Header;
