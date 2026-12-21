// Paletas da ficha. As cores de verdade ficam no CSS (.tema-<id>); aqui só a amostra do botão.
export const TEMAS = [
  { id: 'lunar', amostra: 'linear-gradient(135deg,#ffb3e1,#b57cff)' },
  { id: 'sangue', amostra: 'linear-gradient(135deg,#ff7a7a,#a3122a)' },
  { id: 'floresta', amostra: 'linear-gradient(135deg,#9be7a0,#2f7d4f)' },
  { id: 'oceano', amostra: 'linear-gradient(135deg,#8fd8ff,#2a5fd1)' },
  { id: 'ouro', amostra: 'linear-gradient(135deg,#ffe29a,#c48a1c)' },
  { id: 'sombra', amostra: 'linear-gradient(135deg,#d7d2e6,#4b4560)' },
  { id: 'brasa', amostra: 'linear-gradient(135deg,#ffc27a,#e0531f)' },
  { id: 'gelo', amostra: 'linear-gradient(135deg,#e6fbff,#7fc4d6)' },
]
export const FONTES = [
  { id: 'cinzel', css: '"Cinzel", Georgia, serif' },
  { id: 'decorativa', css: '"Cinzel Decorative", "Cinzel", serif' },
  { id: 'medieval', css: '"MedievalSharp", Georgia, serif' },
  { id: 'elegante', css: '"Cormorant Garamond", Georgia, serif' },
  { id: 'redonda', css: '"Quicksand", system-ui, sans-serif' },
]
export const fonteCss = (id) => (FONTES.find((f) => f.id === id) || FONTES[0]).css
