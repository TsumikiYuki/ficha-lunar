import { useEffect } from 'react'
import { Routes, Route, Link, NavLink, useLocation } from 'react-router-dom'
import { useT, setIdioma, IDIOMAS_SITE } from './i18n.js'
import Inicio from './pages/Inicio.jsx'
import Criar from './pages/Criar.jsx'
import Rapido from './pages/Rapido.jsx'
import Ficha from './pages/Ficha.jsx'
import Sobre from './pages/Sobre.jsx'
import { useFichas } from './ficha/guardar.js'

export default function App() {
  const T = useT()
  const loc = useLocation()
  const { adicionar } = useFichas()
  useEffect(() => { document.documentElement.lang = T.l === 'pt' ? 'pt-BR' : T.l }, [T.l])
  useEffect(() => { window.scrollTo(0, 0) }, [loc.pathname])
  return (
    <div className="app">
      <div className="ceu" aria-hidden="true" />
      <header className="topo">
        <Link to="/" className="marca">
          <img src="./img/logo-simbolo.png" alt="" width="46" height="27" />
          <span><b>Ficha Lunar</b><small>by Lunar Neko</small></span>
        </Link>
        <nav className="topo-nav">
          <NavLink to="/" end>{T.t('nav.inicio')}</NavLink>
          <NavLink to="/criar" onClick={() => adicionar()}>{T.t('nav.criar')}</NavLink>
          <NavLink to="/ficha">{T.t('nav.ficha')}</NavLink>
        </nav>
        <div className="idiomas" role="group" aria-label={T.t('nav.idioma')}>
          {IDIOMAS_SITE.map((i) => (
            <button key={i.id} className={T.l === i.id ? 'ativo' : ''} onClick={() => setIdioma(i.id)} title={i.nome} aria-pressed={T.l === i.id}>{i.curto}</button>
          ))}
        </div>
      </header>
      <main className="principal">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/criar" element={<Rapido />} />
          <Route path="/editar" element={<Criar />} />
          <Route path="/ficha" element={<Ficha />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="*" element={<Inicio />} />
        </Routes>
      </main>
      <footer className="rodape">
        <p>{T.t('rodape.feito')} <a href="https://lunarneko.com.br" target="_blank" rel="noreferrer">Lunar Neko</a> · @lunarnekobr</p>
        <p className="rodape-legal">{T.t('rodape.srd')} <Link to="/sobre">{T.t('rodape.creditos')}</Link></p>
      </footer>
    </div>
  )
}
