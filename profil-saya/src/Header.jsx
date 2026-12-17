import './Header.css';

function Header() {
  const nama = 'Sabili';
  const fotoPlaceholder = 'https://via.placeholder.com/150';
  const tagline = 'Web Developer Pemula | React & UI Enthusiast';

  return (
    <header className="header">
      <img src={fotoPlaceholder} alt={`Foto ${nama}`} className="header-foto" />
      {/* Inline style menggunakan objek JavaScript */}
      <h1 style={{ margin: 0, fontSize: '1.8rem', letterSpacing: '0.3px' }}>
        {nama}
      </h1>
      <p className="header-tagline">{tagline}</p>
    </header>
  );
}

export default Header;