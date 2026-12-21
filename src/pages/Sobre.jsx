import { useT } from '../i18n.js'

export default function Sobre() {
  const T = useT()
  return (
    <article className="pagina-texto">
      <h1>{T.t('sobre.titulo')}</h1>
      <p>{T.t('sobre.p1')}</p>
      <p>{T.t('sobre.p2')}</p>
      <h2>{T.t('sobre.licenca')}</h2>
      <p lang="en" className="legal">
        This work includes material taken from the System Reference Document 5.1 (“SRD 5.1”) by Wizards of the Coast LLC and available at{' '}
        <a href="https://dnd.wizards.com/resources/systems-reference-document" target="_blank" rel="noreferrer">https://dnd.wizards.com/resources/systems-reference-document</a>.
        The SRD 5.1 is licensed under the Creative Commons Attribution 4.0 International License available at{' '}
        <a href="https://creativecommons.org/licenses/by/4.0/legalcode" target="_blank" rel="noreferrer">https://creativecommons.org/licenses/by/4.0/legalcode</a>.
      </p>
      <p>{T.t('sobre.p3')}</p>
      <p>{T.t('sobre.dados')} <a href="https://github.com/5e-bits/5e-database" target="_blank" rel="noreferrer">5e-bits/5e-database</a> (MIT).</p>
      <p>{T.t('sobre.marca')}</p>
      <h2>{T.t('sobre.privacidade')}</h2>
      <p>{T.t('sobre.priv')}</p>
    </article>
  )
}
