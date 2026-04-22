import { useState } from "react";

const months = [
  {
    id: "abr26",
    label: "Abril 2026",
    sub: "Agora — Mês 1",
    color: "#c0392b",
    tag: "🚨 Urgente",
    dias: 0,
    tasks: [
      { cat: "casamento", icon: "📅", title: "Reservar a data no espaço", desc: "Espaços populares esgotam com 12–18 meses de antecedência. Essa é a tarefa #1 — sem data confirmada, nada mais pode ser planejado." },
      { cat: "casamento", icon: "📋", title: "Definir número de convidados", desc: "Liste todos os nomes agora. Cortar da lista depois é muito mais difícil. Cada pessoa = ~R$220 no custo total." },
      { cat: "casamento", icon: "💰", title: "Abrir conta poupança dedicada", desc: "Crie uma conta separada só para o casamento+casa. Facilita o controle e evita gastar sem querer." },
      { cat: "casa", icon: "📝", title: "Listar o que a casa vai precisar", desc: "Faça uma lista completa de móveis e eletros. Separe em: Essencial no dia 1 / Pode esperar 3 meses / Pode esperar 6 meses+" },
    ],
  },
  {
    id: "mai26",
    label: "Maio 2026",
    sub: "Mês 2",
    color: "#d35400",
    tag: "🔥 Alta prioridade",
    dias: 30,
    tasks: [
      { cat: "casamento", icon: "📸", title: "Contratar fotógrafo", desc: "Bons fotógrafos com preço justo lotam rápido. Pesquise no Instagram por hashtags como #fotografodecasamentosp. Peça portfólio e referências." },
      { cat: "casamento", icon: "🍽️", title: "Pesquisar e visitar buffets / espaços", desc: "Peça pelo menos 3 orçamentos. Compare o que inclui (bebida, garçom, louça). Negocie desconto à vista." },
      { cat: "casamento", icon: "💍", title: "Dar entrada nos alianças", desc: "Alianças feitas sob encomenda levam 60–90 dias. Ourivesarias locais são mais baratas que redes." },
    ],
  },
  {
    id: "jun26",
    label: "Junho 2026",
    sub: "Mês 3",
    color: "#e67e22",
    tag: "📌 Importante",
    dias: 60,
    tasks: [
      { cat: "casamento", icon: "🎶", title: "Contratar DJ", desc: "DJs bons também lotam. Ouça samples, veja avaliações e feche com contrato. Peça playlist de exemplo." },
      { cat: "casamento", icon: "💐", title: "Pesquisar decoradoras", desc: "Peça portfólio e orçamento de pelo menos 3. Priorize quem usa flores naturais simples (eucalipto, margaridas, girassóis)." },
      { cat: "casamento", icon: "👗", title: "Começar a pesquisar vestido", desc: "Vestidos sob medida levam 6–9 meses. Aluguel pode ser fechado mais perto, mas pesquise agora para ter referências de preço." },
      { cat: "casa", icon: "🛍️", title: "Criar lista de casamento", desc: "Cadastre em Tok&Stok, Amazon ou Camicado. Inclua: jogo de cama, toalhas, panelas, utensílios — tudo que pode vir de presente." },
    ],
  },
  {
    id: "jul26",
    label: "Julho 2026",
    sub: "Mês 4 · 🎉 Liquidação de Inverno",
    color: "#27ae60",
    tag: "💸 Comprar agora",
    dias: 90,
    tasks: [
      { cat: "casa", icon: "🛏️", title: "COMPRAR: Enxoval (cama, banho, mesa)", desc: "Julho é o melhor mês do ano para enxoval — liquidações de inverno nas lojas físicas e online. Camicado, Renner, Tok&Stok e Shopee têm até 50% off. Compre 2 jogos de cama + kit toalhas." },
      { cat: "casa", icon: "🍳", title: "COMPRAR: Panelas e utensílios", desc: "Tramontina e Brinox fazem promoções de inverno. Jogo de panelas antiaderente 5 peças sai bem mais barato nesse período." },
      { cat: "casamento", icon: "🏛️", title: "Fechar contrato do espaço", desc: "Se ainda não fechou, feche agora. Faltam exatamente 12 meses — última chance de garantir um bom local." },
    ],
  },
  {
    id: "ago26",
    label: "Agosto 2026",
    sub: "Mês 5",
    color: "#2980b9",
    tag: "📌 Importante",
    dias: 120,
    tasks: [
      { cat: "casamento", icon: "💐", title: "Fechar decoradora", desc: "Com portfólio em mãos, assine contrato agora. Peça inclusão de itens no contrato (número de arranjos, flores usadas)." },
      { cat: "casamento", icon: "👗", title: "Fechar vestido (comprar ou alugar)", desc: "Se for comprar ou encomendar, é agora. Se for alugar, você ainda tem tempo, mas reserve com antecedência." },
      { cat: "casamento", icon: "📄", title: "Dar entrada no processo do cartório", desc: "O processo de habilitação leva 30–90 dias. Vá ao cartório do bairro com documentos (RG, CPF, certidão de nascimento, comprovante de residência)." },
      { cat: "casa", icon: "🔍", title: "Pesquisar preços de geladeira e máquina", desc: "Anote os modelos e preços agora para comparar na Black Friday (novembro). Sem pesquisa prévia, não dá pra saber se o desconto é real." },
    ],
  },
  {
    id: "set26",
    label: "Setembro 2026",
    sub: "Mês 6",
    color: "#8e44ad",
    tag: "📌 Importante",
    dias: 150,
    tasks: [
      { cat: "casamento", icon: "✉️", title: "Enviar convites digitais", desc: "Com 10 meses de antecedência, os convidados podem se programar. Use Canva para criar um arte linda e envie pelo WhatsApp." },
      { cat: "casamento", icon: "🎂", title: "Contratar confeiteira do bolo", desc: "Confeiteiras boas têm agenda cheia. Prove amostras antes de fechar. Bolo 2 andares simples já fica lindo." },
      { cat: "casamento", icon: "🎵", title: "Definir músicas da cerimônia", desc: "Se for usar playlist, monte agora. Se for músico ao vivo, contrate este mês." },
      { cat: "casa", icon: "🛋️", title: "Pesquisar sofás e cama no OLX/Enjoei", desc: "Crie alertas no OLX para 'sofá seminovo' e 'cama casal' na sua cidade. Os melhores peças saem rápido." },
    ],
  },
  {
    id: "out26",
    label: "Outubro 2026",
    sub: "Mês 7",
    color: "#16a085",
    tag: "📌 Importante",
    dias: 180,
    tasks: [
      { cat: "casamento", icon: "💄", title: "Contratar maquiadora e cabeleireira", desc: "Agende o teste agora. Alunas de cursos profissionalizantes são ótimas e cobram bem menos." },
      { cat: "casamento", icon: "👔", title: "Fechar aluguel do terno", desc: "Locadoras de traje têm estoque limitado. Feche com 9 meses de antecedência para garantir o modelo certo." },
      { cat: "casamento", icon: "🎁", title: "Pesquisar lua de mel", desc: "Passagens compradas com 9+ meses de antecedência saem em média 40% mais baratas." },
      { cat: "casa", icon: "📋", title: "Definir prioridade de móveis para o Dia 1", desc: "O que PRECISA estar em casa quando vocês chegarem: cama, colchão, geladeira, fogão. Todo o resto pode esperar." },
    ],
  },
  {
    id: "nov26",
    label: "Novembro 2026",
    sub: "Mês 8 · 🖤 BLACK FRIDAY",
    color: "#1a1a2e",
    tag: "💸 Comprar agora",
    dias: 210,
    tasks: [
      { cat: "casa", icon: "❄️", title: "COMPRAR: Geladeira", desc: "Black Friday é o melhor momento do ano para eletrodomésticos grandes. Brastemp 375L frost free cai até 30%. Pesquise no Zoom.com.br para comparar preços." },
      { cat: "casa", icon: "👕", title: "COMPRAR: Máquina de lavar", desc: "Samsung, Electrolux e Brastemp têm descontos expressivos. Máquina 11kg já resolve bem pra um casal." },
      { cat: "casa", icon: "📺", title: "COMPRAR: TV", desc: "Smart TVs 50-55\" de marcas como TCL e Hisense caem muito. Compare no Zoom e no Buscapé antes de comprar." },
      { cat: "casa", icon: "🍳", title: "COMPRAR: Fogão e micro-ondas", desc: "Fogão 4 bocas Brastemp/Consul + micro-ondas 30L — ambos com bons descontos na Black Friday." },
    ],
  },
  {
    id: "dez26",
    label: "Dezembro 2026",
    sub: "Mês 9",
    color: "#c0392b",
    tag: "📌 Importante",
    dias: 240,
    tasks: [
      { cat: "casamento", icon: "🗒️", title: "Confirmar presença dos fornecedores", desc: "Mande mensagem para todos os fornecedores confirmando a data. Revise contratos e prazos de pagamento." },
      { cat: "casamento", icon: "🎄", title: "Aproveitar promoções de fim de ano", desc: "Passagens aéreas para lua de mel, roupas do noivo e acessórios têm boas promoções em dezembro." },
      { cat: "casa", icon: "🛋️", title: "Comprar sofá / fechar cama+colchão", desc: "Fim de ano tem promoções em lojas de móveis. Se não comprou na Black Friday, agora é a segunda chance. Considere OLX para sofás." },
    ],
  },
  {
    id: "jan27",
    label: "Janeiro 2027",
    sub: "Mês 10 · 🌟 Liquidação de Verão",
    color: "#f39c12",
    tag: "💸 Comprar agora",
    dias: 270,
    tasks: [
      { cat: "casa", icon: "🛏️", title: "COMPRAR: Mais enxoval se necessário", desc: "Janeiro é o segundo melhor mês para enxoval — liquidação de verão. Complete o que faltou em julho (toalhas extras, jogo de cama adicional)." },
      { cat: "casa", icon: "🗄️", title: "COMPRAR: Guarda-roupa e cômoda", desc: "Lojas de móveis como Madesa e Móbil fazem liquidações de verão. Modelos de vitrine saem mais baratos." },
      { cat: "casamento", icon: "💇", title: "Fazer teste de cabelo e maquiagem", desc: "Agende o ensaio fotográfico e o teste de make com antecedência. É o momento de ajustar detalhes." },
      { cat: "casamento", icon: "📸", title: "Ensaio pré-wedding (opcional)", desc: "Ótima forma de criar memórias e também ajuda o fotógrafo a entender o casal antes do grande dia." },
    ],
  },
  {
    id: "fev27",
    label: "Fevereiro 2027",
    sub: "Mês 11 · 5 meses para o casamento",
    color: "#e91e8c",
    tag: "💍 Reta final",
    dias: 300,
    tasks: [
      { cat: "casamento", icon: "📋", title: "Confirmar lista de convidados final", desc: "Liste confirmados e não confirmados. Defina prazo para RSVP (sugestão: até março). Planeje seating chart (quem senta onde)." },
      { cat: "casamento", icon: "🍽️", title: "Reunião final com o buffet", desc: "Acerte cardápio, horários, número de garçons e logística do dia. Peça confirmação por escrito." },
      { cat: "casa", icon: "🏠", title: "Finalizar lista de compras da casa", desc: "O que ainda falta? Faça uma revisão da lista. Organizações (cabides, cestos, prateleiras) podem esperar até depois do casamento." },
    ],
  },
  {
    id: "mar27",
    label: "Março 2027",
    sub: "Mês 12 · 4 meses para o casamento",
    color: "#e91e8c",
    tag: "💍 Reta final",
    dias: 330,
    tasks: [
      { cat: "casamento", icon: "💐", title: "Reunião com decoradora — detalhes finais", desc: "Defina cada arranjo, cor, quantidade. Peça fotos de referência e confirme o horário de montagem." },
      { cat: "casamento", icon: "🎶", title: "Passar playlist para o DJ", desc: "Envie lista de músicas obrigatórias, músicas proibidas e o estilo da festa. Defina a música de entrada e de abertura da pista." },
      { cat: "casamento", icon: "🧾", title: "Quitar fornecedores (maioria cobra antes)", desc: "Organize os pagamentos finais. A maioria dos fornecedores pede saldo 30 dias antes." },
    ],
  },
  {
    id: "abr27",
    label: "Abril 2027",
    sub: "Mês 13 · 3 meses para o casamento",
    color: "#e91e8c",
    tag: "💍 Reta final",
    dias: 360,
    tasks: [
      { cat: "casamento", icon: "👗", title: "Prova final do vestido", desc: "Última prova com os sapatos e acessórios que vai usar. Ajustes finais de costura se necessário." },
      { cat: "casamento", icon: "📄", title: "Assinar papéis do cartório", desc: "O processo de habilitação deve estar concluído. Agende a data do civil se não vai fazer junto com a cerimônia." },
      { cat: "casa", icon: "📦", title: "Comprar itens de organização da casa", desc: "Agora que os grandes itens estão resolvidos, compre cestos, organizadores, cabides. Lojas como Miniso, Etna e Havan têm ótimas opções baratas." },
    ],
  },
  {
    id: "mai27",
    label: "Maio 2027",
    sub: "Mês 14 · 2 meses para o casamento",
    color: "#e91e8c",
    tag: "💍 Reta final",
    dias: 390,
    tasks: [
      { cat: "casamento", icon: "📞", title: "Ligar para todos os fornecedores", desc: "Confirmação final de data, horário e endereço com cada fornecedor. Tenha número de contato de emergência de todos." },
      { cat: "casamento", icon: "🗺️", title: "Montar seating chart (mapa de mesas)", desc: "Quem senta com quem. Evite juntar pessoas que não se conhecem em excesso — convidados felizes = festa melhor." },
      { cat: "casa", icon: "🎁", title: "Receber presentes da lista de casamento", desc: "Organize os presentes recebidos, anote quem deu o quê para os agradecimentos. Veja o que ainda falta." },
    ],
  },
  {
    id: "jun27",
    label: "Junho 2027",
    sub: "Mês 15 · 1 mês para o casamento",
    color: "#e91e8c",
    tag: "💍 Reta final",
    dias: 420,
    tasks: [
      { cat: "casamento", icon: "📋", title: "Cronograma do dia do casamento", desc: "Horário de acordar → make → fotos → cerimônia → festa → saída. Compartilhe com padrinhos e fornecedores." },
      { cat: "casamento", icon: "💰", title: "Quitar saldo restante dos fornecedores", desc: "A maioria cobra o saldo final 30 dias antes. Separe os envelopes de pagamento do dia." },
      { cat: "casamento", icon: "🧘", title: "Semana do casamento: delegar tudo", desc: "Defina um 'dia de emergência' (padrinho/madrinha) que cuide de imprevistos no dia. Você não pode estar resolvendo problema durante a festa." },
      { cat: "casa", icon: "🏠", title: "Preparar a casa para chegada do casal", desc: "Peça ajuda de um familiar de confiança para deixar tudo pronto: cama feita, geladeira com o básico, casa organizada." },
    ],
  },
  {
    id: "jul27",
    label: "17 de Julho 2027",
    sub: "O grande dia! 🎊",
    color: "#8b5e3c",
    tag: "💍 Casamento",
    dias: 452,
    tasks: [
      { cat: "casamento", icon: "💍", title: "Curtam cada momento", desc: "Vocês planejaram tudo com muito cuidado. Agora é só aproveitar. Que seja inesquecível! 🥂" },
      { cat: "casa", icon: "🏠", title: "A casa de vocês está pronta", desc: "Tudo comprado aos poucos, sem estresse, sem dívida grande. Bem-vindos ao novo lar! ❤️" },
    ],
  },
];

const catColors = {
  casamento: { bg: "#fff5f0", border: "#f4c3a8", dot: "#c0392b", label: "Casamento" },
  casa: { bg: "#f0f7ff", border: "#a8c8f4", dot: "#2980b9", label: "Casa" },
};

export default function Timeline() {
  const [openMonth, setOpenMonth] = useState("abr26");
  const [filter, setFilter] = useState("todos");

  const now = new Date("2026-04-21");
  const wedding = new Date("2027-07-17");
  const totalDays = Math.round((wedding - now) / 86400000);

  return (
    <div style={{
      fontFamily: "'Georgia', serif",
      background: "#0f0f1a",
      minHeight: "100vh",
      color: "#e8e0d5",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1a0a2e 0%, #2d1f0e 50%, #0a1a2e 100%)",
        padding: "40px 24px 32px",
        textAlign: "center",
        borderBottom: "1px solid #3a2a1a",
      }}>
        <div style={{ fontSize: 11, letterSpacing: 8, color: "#c49a6c", textTransform: "uppercase", marginBottom: 10 }}>
          Planejamento Completo
        </div>
        <div style={{ fontSize: 32, color: "#fff", fontStyle: "italic", marginBottom: 6 }}>
          Cronograma até 17·07·2027
        </div>
        <div style={{ fontSize: 13, color: "#9a8070", marginBottom: 24 }}>
          {totalDays} dias · 15 meses · tudo organizado mês a mês
        </div>

        {/* Progress bar */}
        <div style={{ maxWidth: 500, margin: "0 auto 20px" }}>
          <div style={{ background: "#2a1a0a", borderRadius: 6, height: 6 }}>
            <div style={{ background: "linear-gradient(90deg, #c0392b, #c49a6c)", width: "2%", height: "100%", borderRadius: 6 }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#6a5040", marginTop: 4 }}>
            <span>Abr 2026</span><span>Jul 2027</span>
          </div>
        </div>

        {/* Filter */}
        <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
          {["todos", "casamento", "casa"].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              background: filter === f ? "#c49a6c" : "rgba(255,255,255,0.08)",
              border: "none", borderRadius: 20, padding: "7px 18px",
              color: filter === f ? "#1a0a00" : "#c49a6c",
              cursor: "pointer", fontSize: 13, fontWeight: filter === f ? "bold" : "normal",
              transition: "all 0.2s",
            }}>
              {f === "todos" ? "📋 Tudo" : f === "casamento" ? "💍 Casamento" : "🏠 Casa"}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div style={{ padding: "24px 16px 60px", maxWidth: 680, margin: "0 auto" }}>
        {months.map((month, idx) => {
          const isOpen = openMonth === month.id;
          const isLast = month.id === "jul27";
          const filteredTasks = filter === "todos" ? month.tasks : month.tasks.filter(t => t.cat === filter);
          if (filteredTasks.length === 0) return null;

          return (
            <div key={month.id} style={{ display: "flex", gap: 0 }}>
              {/* Timeline line */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 40, flexShrink: 0 }}>
                <div style={{
                  width: 16, height: 16, borderRadius: "50%",
                  background: month.color, flexShrink: 0,
                  boxShadow: `0 0 12px ${month.color}88`,
                  marginTop: 18,
                }} />
                {!isLast && <div style={{ width: 2, flex: 1, background: `linear-gradient(${month.color}, ${months[idx+1]?.color || month.color})`, opacity: 0.3, minHeight: 20 }} />}
              </div>

              {/* Card */}
              <div style={{ flex: 1, marginBottom: 12, marginLeft: 8 }}>
                <button
                  onClick={() => setOpenMonth(isOpen ? null : month.id)}
                  style={{
                    width: "100%", background: isOpen ? "#1e1530" : "#141020",
                    border: `1px solid ${isOpen ? month.color + "66" : "#2a2040"}`,
                    borderRadius: 14, padding: "14px 18px",
                    cursor: "pointer", textAlign: "left",
                    transition: "all 0.2s",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 16, fontWeight: "bold", color: "#f0e8d8" }}>{month.label}</div>
                      <div style={{ fontSize: 12, color: "#806050", marginTop: 2 }}>{month.sub}</div>
                    </div>
                    <div style={{
                      background: month.color + "22", border: `1px solid ${month.color}55`,
                      borderRadius: 20, padding: "4px 10px", fontSize: 12, color: month.color,
                      whiteSpace: "nowrap",
                    }}>
                      {month.tag}
                    </div>
                    <span style={{ color: month.color, fontSize: 16, marginLeft: 4 }}>{isOpen ? "▲" : "▼"}</span>
                  </div>
                </button>

                {isOpen && (
                  <div style={{ padding: "8px 4px 4px" }}>
                    {filteredTasks.map((task, i) => {
                      const cc = catColors[task.cat];
                      return (
                        <div key={i} style={{
                          background: cc.bg,
                          border: `1px solid ${cc.border}`,
                          borderRadius: 12, padding: "14px 16px",
                          marginBottom: 8,
                        }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                            <span style={{ fontSize: 20 }}>{task.icon}</span>
                            <span style={{ fontWeight: "bold", fontSize: 14, color: "#1a0a00", flex: 1 }}>{task.title}</span>
                            <span style={{
                              fontSize: 10, background: cc.border,
                              color: cc.dot, borderRadius: 10, padding: "2px 8px",
                              fontWeight: "bold", textTransform: "uppercase", letterSpacing: 1,
                            }}>{cc.label}</span>
                          </div>
                          <div style={{ fontSize: 13, color: "#4a3020", lineHeight: 1.6 }}>{task.desc}</div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div style={{
        textAlign: "center", padding: "24px",
        borderTop: "1px solid #2a1a0a",
        color: "#6a5040", fontSize: 13,
      }}>
        💡 Clique em cada mês para ver as tarefas · Filtre por Casamento ou Casa
      </div>
    </div>
  );
}
