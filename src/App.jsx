import { useState } from 'react';
import Header from './components/Header';
import Body from './components/Body';
import Footer from './components/Footer';

function App() {
  const [lang, setLang] = useState('id');

  return (
    <>
      <Header lang={lang} />
      <Body lang={lang} />
      <Footer lang={lang} setLang={setLang} />
    </>
  );
}

export default App;
