import './Footer.css';

function Footer({ lang, setLang }) {
  const currentYear = new Date().getFullYear();

  const text = {
    id: {
      layanan: 'Layanan',
      akun: 'Akun',
      perusahaan: 'Perusahaan',
      ikuti: 'Ikuti Kami',
      copyright: 'Hak Cipta Dilindungi',
      bantuan: 'Bantuan',
      cara: 'Cara Menonton',
      member: 'Keanggotaan',
      kontak: 'Kontak Kami',
      profil: 'Kelola Profil',
      privasi: 'Preferensi Privasi',
      info: 'Informasi Pribadi',
      tentang: 'Tentang Kami',
      karier: 'Karier'
    },
    en: {
      layanan: 'Services',
      akun: 'Account',
      perusahaan: 'Company',
      ikuti: 'Follow Us',
      copyright: 'All Rights Reserved',
      bantuan: 'Help',
      cara: 'How to Watch',
      member: 'Membership',
      kontak: 'Contact Us',
      profil: 'Manage Profile',
      privasi: 'Privacy Preferences',
      info: 'Personal Information',
      tentang: 'About Us',
      karier: 'Careers'
    }
  };

  return (
    <div className="footer">
      <div className="footer-content">

        <div className="footer-section">
          <h4 className="footer-title">{text[lang].layanan}</h4>
          <ul className="footer-links">
            <li><a href="#!">{text[lang].bantuan}</a></li>
            <li><a href="#!">{text[lang].cara}</a></li>
            <li><a href="#!">{text[lang].member}</a></li>
            <li><a href="#!">{text[lang].kontak}</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-title">{text[lang].akun}</h4>
          <ul className="footer-links">
            <li><a href="#!">{text[lang].profil}</a></li>
            <li><a href="#!">{text[lang].privasi}</a></li>
            <li><a href="#!">{text[lang].info}</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-title">{text[lang].perusahaan}</h4>
          <ul className="footer-links">
            <li><a href="#!">{text[lang].tentang}</a></li>
            <li><a href="#!">{text[lang].karier}</a></li>
            <li><a href="#!">Blog</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-title">{text[lang].ikuti}</h4>
          <ul className="footer-links">
            <li><a href="#!">Instagram</a></li>
            <li><a href="#!">Twitter</a></li>
            <li><a href="#!">Facebook</a></li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">
          © {currentYear} Streaming. {text[lang].copyright}.
        </p>

        <div className="footer-actions">
          <select
            className="lang-select"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
          >
            <option value="id">Bahasa Indonesia</option>
            <option value="en">English</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default Footer;
