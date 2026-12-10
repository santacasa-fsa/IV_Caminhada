// ============================================================
// CONFIGURAÇÃO — cole aqui a URL do App da Web do Google Apps Script
// (termina em /exec). Veja o passo a passo no LEIA-ME.
// ============================================================
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx-vhoEN61H7PePq_JNBJhzr0SYKOGOWydLhSDd4RZ1zrKfAJrsjWQ5vrRWTNIS10a4_A/exec";

// Perguntas da avaliação. A ordem aqui é a ordem das telas.
// type: "scale" (1 a 5) | "multiscale" (vários itens, 1 a 5) | "choice" (uma opção)
//       | "multi" (várias opções) | "nps" (0 a 10) | "text" (aberta)
const QUESTIONS = [
  { id: "local", type: "scale", label: "Local",
    text: "Como você avalia o espaço da caminhada: percurso, estrutura e acesso?" },
  { id: "horario", type: "choice", label: "Horário",
    text: "O horário das 6h30 foi adequado?",
    options: ["Sim", "Sim, mas o atraso atrapalhou a programação", "Poderia ser mais cedo"] },
  { id: "atracoes", type: "multiscale", label: "Atrações",
    text: "Dê uma nota de 1 a 5 para cada atração.",
    items: [
      { id: "at_saomiguel", text: "Ministério São Miguel Arcanjo" },
      { id: "at_sopranos", text: "Fanfarra Os Sopranos" },
      { id: "at_levada", text: "Banda Levada Louca" },
      { id: "at_serestao", text: "Serestão Lopes" }
    ] },
  { id: "kids", type: "scale", label: "Espaço Kids",
    text: "Como você avalia as atrações do Espaço Kids, entre elas o trenzinho e os brinquedos disponibilizados?" },
  { id: "carropipa", type: "scale", label: "Carro-pipa",
    text: "Como você avalia a inclusão do carro-pipa no evento este ano?" },
  { id: "estandes", type: "scale", label: "Estandes dinâmicos",
    text: "Pela primeira vez tivemos estandes dinâmicos de parceiros, como farmácia, Açaí Fruit Show e energéticos, com atrações e distribuição de kits. Como você avalia essa novidade?" },
  { id: "estandes_continuar", type: "choice", label: "Continuidade dos estandes",
    text: "Os estandes devem continuar na próxima edição?",
    options: ["Sim, do mesmo jeito", "Sim, com ajustes", "Não"] },
  { id: "publico", type: "choice", label: "Público",
    text: "O público presente correspondeu às expectativas?",
    options: ["Superou", "Correspondeu", "Ficou abaixo"] },
  { id: "estrategias", type: "multi", label: "Mobilização e vendas",
    text: "Quais estratégias de mobilização e vendas você considera que funcionaram melhor?",
    hint: "Pode marcar mais de uma.",
    options: ["Lançamento na Unacon", "Ações nas Unidades de Atendimento",
              "Vouchers e engajamento da equipe", "Entrevistas e matérias na mídia"] },
  { id: "eng_interno", type: "scale", label: "Engajamento interno",
    text: "Como você avalia o engajamento interno promovido pela caminhada, com a participação da equipe de gestão, dos colaboradores e dos diversos setores?" },
  { id: "eng_externo", type: "scale", label: "Engajamento externo",
    text: "Como você avalia o impacto da caminhada na comunidade externa?" },
  { id: "nota", type: "nps", label: "Nota geral",
    text: "De 0 a 10, que nota você dá à IV Caminhada do Amor?" },
  { id: "aberta", type: "text", label: "Manter e melhorar", optional: true,
    text: "O que devemos manter e o que devemos melhorar para a V Caminhada do Amor?" }
];

const SCALE_LABELS = { 1: "Muito ruim", 2: "Ruim", 3: "Regular", 4: "Bom", 5: "Excelente" };
