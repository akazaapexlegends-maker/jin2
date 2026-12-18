/** Número do WhatsApp no formato internacional, só dígitos (ex.: 5511999999999). */
export const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) ?? ''

const greeting = 'Olá! Quero saber se vale a pena importar um produto.'

export const whatsappUrl = whatsappNumber
  ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(greeting)}`
  : `https://wa.me/?text=${encodeURIComponent(greeting)}`

export const nav = [
  { id: 'como-funciona', label: 'Como funciona' },
  { id: 'exemplos', label: 'Exemplos' },
  { id: 'simulacao', label: 'Simulação' },
  { id: 'duvidas', label: 'Dúvidas' },
] as const

export const examples = [
  { id: 'fone', name: 'Fone over-ear sem fio', category: 'Áudio', image: '/headphones.webp' },
  { id: 'camera', name: 'Câmera mirrorless compacta', category: 'Fotografia', image: '/camera.webp' },
  { id: 'drone', name: 'Drone dobrável com câmera', category: 'Drones', image: '/drone.webp' },
  { id: 'controle', name: 'Controle sem fio', category: 'Games', image: '/controller.webp' },
  { id: 'notebook', name: 'Notebook ultrafino', category: 'Computadores', image: '/laptop.webp' },
] as const

export const steps = [
  {
    title: 'Mande uma foto ou o nome do produto',
    body: 'Pelo WhatsApp, conte o que você procura. Pode ser um link, uma foto ou só o nome.',
    image: '/step-1.webp',
    caption: 'Imagem ilustrativa · envio do pedido',
  },
  {
    title: 'Você recebe o orçamento e decide',
    body: 'A equipe pesquisa fornecedores e monta o orçamento com produto, frete, impostos e intermediação. Você decide se quer comprar.',
    image: '/step-2.webp',
    caption: 'Imagem ilustrativa · análise do orçamento',
  },
  {
    title: 'Conferimos no galpão antes do envio',
    body: 'Depois do pagamento, o produto chega ao galpão. A gente confere e só envia com a sua aprovação.',
    image: '/step-3.webp',
    caption: 'Imagem ilustrativa · conferência no galpão',
  },
  {
    title: 'O produto chega no seu endereço',
    body: 'Você acompanha o envio até o Brasil. O prazo do orçamento é estimado; o prazo contratual fica descrito na proposta.',
    image: '/step-4.webp',
    caption: 'Imagem ilustrativa · entrega',
  },
] as const

export type CostKey = 'product' | 'shipping' | 'taxes' | 'fee'

export const costLabels: Record<CostKey, string> = {
  product: 'Produto',
  shipping: 'Frete',
  taxes: 'Impostos',
  fee: 'Intermediação JIN',
}

export const simulations = [
  { id: 'fone', label: 'Fone', costs: { product: 620, shipping: 140, taxes: 455, fee: 90 } },
  { id: 'camera', label: 'Câmera', costs: { product: 2890, shipping: 210, taxes: 1960, fee: 260 } },
  { id: 'drone', label: 'Drone', costs: { product: 1740, shipping: 180, taxes: 1190, fee: 170 } },
] as const satisfies ReadonlyArray<{ id: string; label: string; costs: Record<CostKey, number> }>

export const faq = [
  {
    q: 'Preciso pagar para receber o orçamento?',
    a: 'Não. A pesquisa e o orçamento são gratuitos. O pagamento só acontece se você decidir comprar.',
  },
  {
    q: 'Importar sempre compensa?',
    a: 'Nem sempre. Às vezes comprar no Brasil sai melhor, e a gente diz isso no orçamento.',
  },
  {
    q: 'Quando eu pago?',
    a: 'Depois de aprovar o orçamento. Primeiro vem a pesquisa, depois a sua decisão e só então o pagamento.',
  },
  {
    q: 'Os impostos aparecem no orçamento?',
    a: 'Sim. O orçamento mostra a estimativa de impostos separada do produto, do frete e da intermediação.',
  },
  {
    q: 'Vocês conferem o produto?',
    a: 'Sim. O produto é conferido no galpão e o envio para o Brasil só sai com a sua aprovação.',
  },
  {
    q: 'O prazo de entrega é garantido?',
    a: 'O prazo do orçamento é estimado. O prazo contratual fica descrito na proposta que você aprova.',
  },
] as const
