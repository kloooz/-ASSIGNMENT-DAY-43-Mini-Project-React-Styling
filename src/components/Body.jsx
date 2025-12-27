import './Body.css';

function Body({ lang }) {
  const text = {
    id: {
      welcome: 'Selamat Datang di Streaming',
      desc: 'Website ini menyediakan layanan streaming untuk menonton film dan acara favorit kamu kapan saja dan di mana saja.',
      available: 'Film Tersedia'
    },
    en: {
      welcome: 'Welcome to Streaming',
      desc: 'This website provides streaming services where you can watch your favorite movies and shows anytime, anywhere.',
      available: 'Available Movies'
    }
  };

  const movies = [
    { title: 'Movie 1', image: 'https://cdn11.bigcommerce.com/s-ydriczk/images/stencil/1500x1500/products/90301/98769/the-creator-original-movie-poster-one-sheet-final-style-buy-now-at-starstills__81077.1697644483.jpg?c=2' },
    { title: 'Movie 2', image: 'https://cdn.medcom.id/dynamic/content/2023/11/28/1635105/ErkxbCNVK1.jpg?w=700' },
    { title: 'Movie 3', image: 'https://dialoguecomms.id/wp-content/uploads/2025/04/Pasted-55.jpg' },
    { title: 'Movie 4', image: 'https://www.beritainn.com/wp-content/uploads/2025/01/RAHASIA-RASA-OFFICIAL-POSTER-70x100-1-scaled.jpg' },
    { title: 'Movie 5', image: 'https://satu.ac.id/bandung/dkv/wp-content/uploads/sites/7/2025/08/Poster-SORE.jpg' },
    { title: 'Movie 6', image: 'https://i.pinimg.com/736x/49/01/70/49017053877d7de5517dbd8019d2fdaa.jpg' },
    { title: 'Movie 7', image: 'https://awsimages.detik.net.id/community/media/visual/2016/08/02/05ec4ce6-6a37-49a2-9910-33722bd206a4.jpg?w=1200' },
    { title: 'Movie 8', image: 'https://images-cdn.ubuy.co.id/634f31b94d925230316c8fd7-mcposters-interstellar-christopher-nolan.jpg' },
  ];

  return (
    <div className="body">
      <div className="body-content">

        <section className="intro">
          <h2>{text[lang].welcome}</h2>
          <p>{text[lang].desc}</p>
        </section>

        <section className="movies">
          <h3>{text[lang].available}</h3>
          <div className="movie-container">
            <div className="movie-cards">
              {movies.map((movie, index) => (
                <div key={index} className="card">
                  <img
                    src={movie.image}
                    alt={movie.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}

export default Body;
