import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useT } from '../i18n.js'
import { useFichas } from '../ficha/guardar.js'
import { fichaNova } from '../ficha/modelo.js'
import Retrato from '../componentes/Retrato.jsx'

export default function Inicio() {
  const T = useT()
  const { lista, escolher, adicionar } = useFichas()
  const ir = useNavigate()
  const arq = useRef(null)
  useEffect(() => { document.title = 'Ficha Lunar · ' + T.t('inicio.titulo') }, [T])

  const nova = () => { adicionar(); ir('/criar') }
  const abrir = (f, para) => { escolher(f.id); ir(para) }
  const importar = async (e) => {
    const a = e.target.files?.[0]
    e.target.value = ''
    if (!a) return
    try {
      const d = JSON.parse(await a.text())
      for (const f of Array.isArray(d) ? d : [d]) adicionar(fichaNova({ ...f, id: undefined }))
      ir('/ficha')
    } catch { alert(T.t('erro.importar')) }
  }
  const ordenadas = [...lista].sort((a, b) => (b.mudou || b.criada) - (a.mudou || a.criada))

  return (
    <div className="inicio">
      <section className="heroi">
        <p className="sobretitulo">{T.t('inicio.sobre')}</p>
        <h1>{T.t('inicio.titulo')}</h1>
        <p className="heroi-texto">{T.t('inicio.texto')}</p>
        <div className="heroi-acoes">
          <button className="botao grande" onClick={nova}>✦ {T.t('inicio.criar')}</button>
          <button className="botao fantasma" onClick={() => { adicionar(); ir('/editar') }}>{T.t('inicio.guiado')}</button>
          <button className="botao fantasma" onClick={() => arq.current?.click()}>{T.t('inicio.importar')}</button>
          <input ref={arq} type="file" accept=".json,application/json" hidden onChange={importar} />
        </div>
        <ul className="heroi-pontos">
          <li><b>1</b>{T.t('inicio.p1')}</li>
          <li><b>2</b>{T.t('inicio.p2')}</li>
          <li><b>3</b>{T.t('inicio.p3')}</li>
        </ul>
      </section>

      {ordenadas.length > 0 && (
        <section className="minhas">
          <h2>{T.t('inicio.minhas')}</h2>
          <div className="lista-fichas">
            {ordenadas.map((f) => (
              <article key={f.id} className={'cartao-ficha tema-' + (f.visual?.cor || 'lunar')}>
                <Retrato ficha={f} tamanho={64} />
                <div className="cf-info">
                  <h3>{f.nome || T.t('ficha.semNome')}</h3>
                  <p>{[f.raca && T.nomeRaca(f), f.classe && T.nome('classes', f.classe) + ' ' + f.nivel].filter(Boolean).join(' · ') || T.t('inicio.emBranco')}</p>
                </div>
                <div className="cf-acoes">
                  <button className="botao pequeno" onClick={() => abrir(f, '/ficha')}>{T.t('inicio.abrir')}</button>
                  <button className="botao pequeno fantasma" onClick={() => abrir(f, '/editar')}>{T.t('inicio.editar')}</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="vantagens">
        <div><h3>{T.t('inicio.v1t')}</h3><p>{T.t('inicio.v1')}</p></div>
        <div><h3>{T.t('inicio.v2t')}</h3><p>{T.t('inicio.v2')}</p></div>
        <div><h3>{T.t('inicio.v3t')}</h3><p>{T.t('inicio.v3')}</p></div>
        <div><h3>{T.t('inicio.v4t')}</h3><p>{T.t('inicio.v4')}</p></div>
      </section>
      <p className="centro"><Link to="/sobre" className="link">{T.t('inicio.sobreLink')}</Link></p>
    </div>
  )
}
