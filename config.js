// Configuração da avaliação do culto — C3 São Bernardo
window.CFG = {
  supabaseUrl: "https://mpocodtjffyhlfxelwkd.supabase.co",
  supabaseKey: "sb_publishable_q-takUAm5qRuG4HkDVGkHw_53gibDs2",
  // Cultos que aparecem para a pessoa escolher. Hoje só há o culto de domingo às 10h, então a pergunta fica escondida.
  // Deixe a lista vazia ([]) para não perguntar.
  cultos: []
};

window.AREAS = ["Recepção", "Louvor", "Mídia e som", "Kids", "Estacionamento", "Intercessão", "Apoio e limpeza", "Direção do culto", "Outra"];

window.PERGUNTAS = {
  visitante: [
    { id: "como_soube", t: "Como você ficou sabendo do culto?", tipo: "escolha", op: ["Convite de amigo ou familiar", "Redes sociais", "Passei em frente", "Site ou Google", "Outro"] },
    { id: "recepcao", t: "Como você foi recebido?", tipo: "nota" },
    { id: "vontade", t: "Você se sentiu à vontade?", tipo: "nota" },
    { id: "mensagem", t: "A mensagem fez sentido para você?", tipo: "nota" },
    { id: "voltaria", t: "Você voltaria?", tipo: "escolha", op: ["Sim", "Talvez", "Não"] }
  ],
  membro: [
    { id: "louvor", t: "Louvor", tipo: "nota" },
    { id: "mensagem", t: "Mensagem", tipo: "nota" },
    { id: "recepcao", t: "Recepção", tipo: "nota" },
    { id: "ambiente", t: "Ambiente (som, estrutura, conforto)", tipo: "nota" },
    { id: "kids", t: "Kids", tipo: "nota", na: true }
  ],
  voluntario: [
    { id: "area", t: "Em qual área você serviu hoje?", tipo: "escolha", op: AREAS },
    { id: "equipe_completa", t: "A equipe estava completa?", tipo: "escolha", op: ["Sim", "Não"] },
    { id: "faltou_recurso", t: "Faltou algum recurso ou material?", tipo: "escolha", op: ["Não", "Sim"] },
    { id: "recurso_qual", t: "O que faltou?", tipo: "texto", se: ["faltou_recurso", "Sim"] },
    { id: "servindo", t: "Como você se sentiu servindo hoje?", tipo: "nota" },
    { id: "organizacao", t: "Organização e comunicação da equipe", tipo: "nota" }
  ],
  lider: [
    { id: "area", t: "Qual área ou ministério você liderou?", tipo: "escolha", op: AREAS },
    { id: "horario", t: "Pontualidade e cumprimento do horário", tipo: "nota" },
    { id: "transicoes", t: "Transições entre as partes do culto", tipo: "nota" },
    { id: "incidente", t: "Houve algum incidente?", tipo: "escolha", op: ["Não", "Sim"] },
    { id: "incidente_qual", t: "O que aconteceu?", tipo: "texto", se: ["incidente", "Sim"] },
    { id: "destaque", t: "Destaque positivo da equipe", tipo: "texto" },
    { id: "atencao", t: "Ponto de atenção para o próximo culto", tipo: "texto" }
  ]
};

window.PERFIS = {
  membro: { nome: "Membro", card: "Já sou da Família C3", desc: "Membro" },
  visitante: { nome: "Visitante", desc: "Vim conhecer" },
  voluntario: { nome: "Voluntário", desc: "Servi hoje" },
  lider: { nome: "Líder", desc: "Liderei uma área" }
};
