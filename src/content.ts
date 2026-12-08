import { getWhatsAppUrl } from './whatsapp'

export const clinic = {
  name: 'Âmbar Odontologia',
  whatsappUrl: getWhatsAppUrl(import.meta.env.VITE_WHATSAPP_URL),
}

export const categories = ['Todos', 'Prevenção', 'Estética', 'Ortodontia'] as const

export const treatments = [
  { id: 'avaliacao', category: 'Prevenção', name: 'Avaliação e limpeza', summary: 'Um olhar atento para entender sua saúde bucal e conversar sobre prevenção.', detail: 'A consulta começa com uma conversa sobre seu histórico e suas dúvidas. A avaliação observa a saúde dos dentes e gengivas. Quando indicado, a limpeza profissional complementa o cuidado. Cada orientação depende da avaliação individual.' },
  { id: 'clareamento', category: 'Estética', name: 'Clareamento dental', summary: 'Converse sobre possibilidades e cuidados para o clareamento dos dentes.', detail: 'O clareamento é planejado após avaliar a saúde bucal e conversar sobre expectativas, sensibilidade e opções disponíveis. A indicação e o acompanhamento são definidos em consulta.' },
  { id: 'alinhadores', category: 'Ortodontia', name: 'Alinhadores', summary: 'Entenda como funciona o planejamento ortodôntico com alinhadores.', detail: 'Alinhadores são dispositivos removíveis usados em um plano ortodôntico individual. A avaliação considera a mordida, a saúde bucal e os objetivos de cada pessoa antes de conversar sobre alternativas.' },
  { id: 'ortodontia', category: 'Ortodontia', name: 'Aparelho ortodôntico', summary: 'Veja quais caminhos podem fazer sentido para o seu caso.', detail: 'Existem diferentes recursos ortodônticos. Na consulta, a dentista examina a mordida e explica as possibilidades, etapas e cuidados envolvidos para aquele caso.' },
  { id: 'prevencao', category: 'Prevenção', name: 'Prevenção e acompanhamento', summary: 'Orientações de higiene e acompanhamento pensados para a sua rotina.', detail: 'A frequência de acompanhamento e as orientações de higiene variam de pessoa para pessoa. A conversa considera seus hábitos, necessidades e histórico de saúde bucal.' },
  { id: 'restauracao', category: 'Estética', name: 'Restaurações estéticas', summary: 'Conheça opções de restauração e conservação dos dentes.', detail: 'A escolha de uma restauração depende da avaliação do dente e da saúde ao redor. A consulta ajuda a entender materiais, cuidados e o plano mais adequado para cada situação.' },
] as const

export const questions = [
  { question: 'Como funciona a primeira avaliação?', answer: 'A primeira conversa é para ouvir suas dúvidas, conhecer seu histórico e avaliar sua saúde bucal. Depois, você recebe orientações claras sobre os próximos passos.' },
  { question: 'Preciso escolher um tratamento antes da consulta?', answer: 'Não. Você pode vir com uma dúvida ou apenas querendo entender como está sua saúde bucal. As opções são conversadas depois da avaliação.' },
  { question: 'A avaliação inclui algum procedimento?', answer: 'A consulta começa por conversa e avaliação. Qualquer procedimento é discutido com você antes e depende da indicação profissional.' },
  { question: 'Este site permite marcar uma consulta?', answer: clinic.whatsappUrl ? 'O botão abre uma conversa no WhatsApp. A consulta não é marcada automaticamente.' : 'Não. Esta página é um projeto conceitual de portfólio. O botão de agendamento abre uma demonstração local, sem coletar dados ou enviar mensagens.' },
]
