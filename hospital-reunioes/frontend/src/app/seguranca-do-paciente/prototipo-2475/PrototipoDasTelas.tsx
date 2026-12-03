"use client";

/**
 * PROTÓTIPO DESCARTÁVEL do PRD #2475 (ADR 0119): as telas novas do Núcleo,
 * trocadas pela barra de baixo (?tela=). Tudo em memória, dados fictícios.
 */
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Copy,
  Lock,
  QrCode,
  ShieldAlert,
  Sparkles,
  UserCheck,
} from "lucide-react";

const TELAS = [
  { id: "trilha", rotulo: "1. Trilha do QR" },
  { id: "ouvidoria", rotulo: "2. Envio da Ouvidoria" },
  { id: "ficha", rotulo: "3. Ficha do Notivisa" },
  { id: "designacao", rotulo: "4. Designação" },
  { id: "investigacao", rotulo: "5. Investigação" },
  { id: "conduta", rotulo: "6. Alerta de conduta" },
] as const;

const CARTAO = "rounded-2xl border border-border bg-white p-5 shadow-sm";
const BOTAO =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition";
const BOTAO_PRIMARIO = `${BOTAO} bg-primary text-white hover:opacity-90`;
const BOTAO_SECUNDARIO = `${BOTAO} border border-border bg-white text-slate-800 hover:bg-slate-50`;
const ETIQUETA = "text-xs font-semibold uppercase tracking-wide text-slate-500";

export function PrototipoDasTelas() {
  const params = useSearchParams();
  const router = useRouter();
  const tela = params.get("tela") ?? "trilha";

  return (
    <div className="pb-28">
      <div className="mb-4 rounded-xl bg-amber-50 px-4 py-2 text-sm text-amber-900">
        Protótipo do PRD do Núcleo, só na cópia de teste. Dados fictícios: nada aqui é gravado.
      </div>
      {tela === "trilha" && <TrilhaDoQr />}
      {tela === "ouvidoria" && <EnvioDaOuvidoria />}
      {tela === "ficha" && <FichaDoNotivisa />}
      {tela === "designacao" && <Designacao />}
      {tela === "investigacao" && <Investigacao />}
      {tela === "conduta" && <AlertaDeConduta />}

      <nav className="fixed bottom-4 left-1/2 z-50 flex max-w-[95vw] -translate-x-1/2 gap-1 overflow-x-auto rounded-2xl border border-border bg-white/95 p-1.5 shadow-lg backdrop-blur">
        {TELAS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => router.replace(`?tela=${t.id}`)}
            className={`whitespace-nowrap rounded-xl px-3 py-2 text-xs font-semibold ${
              tela === t.id ? "bg-primary text-white" : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            {t.rotulo}
          </button>
        ))}
      </nav>
    </div>
  );
}

function Titulo({ titulo, sub }: { titulo: string; sub: string }) {
  return (
    <div className="mb-5">
      <h1 className="text-xl font-bold text-slate-900">{titulo}</h1>
      <p className="mt-1 max-w-3xl text-sm text-slate-600">{sub}</p>
    </div>
  );
}

function Escolha({
  opcoes,
  valor,
  aoEscolher,
  colunas = 2,
}: {
  opcoes: string[];
  valor: string | string[];
  aoEscolher: (v: string) => void;
  colunas?: number;
}) {
  const marcado = (o: string) => (Array.isArray(valor) ? valor.includes(o) : valor === o);
  return (
    <div className={`grid gap-2 ${colunas === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
      {opcoes.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => aoEscolher(o)}
          className={`min-h-[44px] rounded-xl border px-3 py-2 text-left text-sm ${
            marcado(o) ? "border-primary bg-primary/10 font-semibold text-primary" : "border-border bg-white text-slate-800"
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Trilha do QR                                                     */
/* ------------------------------------------------------------------ */

const BOTOES_DO_DIA = [
  { rotulo: "Queda", tipo: "Queda do paciente" },
  { rotulo: "Lesão de pele", tipo: "Lesão por pressão" },
  { rotulo: "Paciente errado ou pulseira", tipo: "Identificação do paciente" },
  { rotulo: "Cateter ou sonda", tipo: "Cateter / sonda / dispositivo" },
  { rotulo: "Medicamento", tipo: "Encaminhado à Farmácia (VigiMed)" },
  { rotulo: "Sangue ou transfusão", tipo: "Encaminhado à Agência Transfusional" },
  { rotulo: "Exame ou amostra", tipo: "Laboratório clínico" },
  { rotulo: "Outro", tipo: "A Presidência classifica" },
];

const PASSOS = ["O que aconteceu", "Detalhes", "Paciente", "Onde e quando", "Até onde chegou"];

function TrilhaDoQr() {
  const [passo, setPasso] = useState(0);
  const [botao, setBotao] = useState("");
  const [tipoQueda, setTipoQueda] = useState("");
  const [locais, setLocais] = useState<string[]>([]);
  const [problema, setProblema] = useState("");
  const [sozinho, setSozinho] = useState("");
  const [envolveu, setEnvolveu] = useState("");
  const [chegou, setChegou] = useState("");
  const [enviado, setEnviado] = useState(false);

  const neverEvent = problema === "Lesão grave" || problema === "Óbito";

  return (
    <div>
      <Titulo
        titulo="Trilha de notificação (QR nas telas dos computadores)"
        sub="Quem notifica é quem trabalha no hospital. Botões do dia a dia, cada um já ligado ao tipo do Notivisa. Sem espera pelo agente: ele roda depois, por trás, só para a triagem."
      />
      <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
        <div className="mx-auto w-[360px] rounded-[2.2rem] border-8 border-slate-800 bg-slate-50 p-4 shadow-xl">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900">
            <QrCode className="h-5 w-5 text-primary" aria-hidden /> Notificar um incidente
          </div>
          {enviado ? (
            <div className="space-y-3 py-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" aria-hidden />
              <p className="font-semibold text-slate-900">Notificação enviada. Obrigado.</p>
              <p className="text-sm text-slate-600">Ninguém vai ser punido por notificar. O Núcleo cuida daqui.</p>
              {neverEvent && (
                <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-800">
                  Este caso foi marcado como urgente: o Núcleo tem 72 horas para notificar à Anvisa.
                </p>
              )}
              <button type="button" className={BOTAO_SECUNDARIO} onClick={() => { setEnviado(false); setPasso(0); }}>
                Fazer outra
              </button>
            </div>
          ) : (
            <>
              <div className="mb-4 flex gap-1">
                {PASSOS.map((p, i) => (
                  <div key={p} className={`h-1.5 flex-1 rounded-full ${i <= passo ? "bg-primary" : "bg-slate-200"}`} />
                ))}
              </div>
              <p className={`${ETIQUETA} mb-2`}>{PASSOS[passo]}</p>

              {passo === 0 && (
                <Escolha
                  opcoes={BOTOES_DO_DIA.map((b) => b.rotulo)}
                  valor={botao}
                  aoEscolher={(v) => { setBotao(v); setPasso(1); }}
                />
              )}

              {passo === 1 && (
                <div className="space-y-4">
                  <div>
                    <p className="mb-1 text-sm font-semibold text-slate-800">Como foi a queda?</p>
                    <Escolha opcoes={["Desmaio", "Escorregar", "Perda do equilíbrio", "Tropeçar", "Não sei"]} valor={tipoQueda} aoEscolher={setTipoQueda} />
                  </div>
                  <div>
                    <p className="mb-1 text-sm font-semibold text-slate-800">Onde? (pode marcar mais de um)</p>
                    <Escolha
                      colunas={3}
                      opcoes={["Cama", "Banheiro", "Cadeira", "Maca", "Corredor", "Própria altura"]}
                      valor={locais}
                      aoEscolher={(v) => setLocais((a) => (a.includes(v) ? a.filter((x) => x !== v) : [...a, v]))}
                    />
                  </div>
                  <div>
                    <p className="mb-1 text-sm font-semibold text-slate-800">O paciente estava sozinho?</p>
                    <Escolha colunas={3} opcoes={["Sim", "Não", "Não sei"]} valor={sozinho} aoEscolher={setSozinho} />
                  </div>
                  <div>
                    <p className="mb-1 text-sm font-semibold text-slate-800">Houve lesão grave ou óbito?</p>
                    <Escolha colunas={3} opcoes={["Não", "Lesão grave", "Óbito"]} valor={problema} aoEscolher={setProblema} />
                    {neverEvent && (
                      <p className="mt-2 flex gap-2 rounded-xl bg-red-50 px-3 py-2 text-xs text-red-800">
                        <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden />
                        É um evento que nunca deveria ocorrer. O Núcleo terá 72 horas para notificar.
                      </p>
                    )}
                  </div>
                  <textarea className="w-full rounded-xl border border-border p-3 text-sm" rows={3} placeholder="Conte em poucas linhas o que aconteceu (sem o nome do paciente)" />
                </div>
              )}

              {passo === 2 && (
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-slate-800">O incidente envolveu um paciente?</p>
                  <Escolha opcoes={["Sim", "Não envolveu paciente"]} valor={envolveu} aoEscolher={setEnvolveu} />
                  {envolveu === "Sim" && (
                    <div className="space-y-2">
                      <input className="w-full rounded-xl border border-border px-3 py-2 text-sm" placeholder="Nome do paciente" defaultValue="Paciente Exemplo da Silva" />
                      <div className="grid grid-cols-2 gap-2">
                        <input className="rounded-xl border border-border px-3 py-2 text-sm" placeholder="Leito" defaultValue="214" />
                        <input className="rounded-xl border border-border px-3 py-2 text-sm" placeholder="Atendimento" />
                      </div>
                      <p className="flex gap-1.5 text-xs text-slate-500">
                        <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden /> Basta um dos três. Só o Núcleo vê, nunca vai ao Notivisa.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {passo === 3 && (
                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-slate-800">
                    Setor da ocorrência
                    <select className="mt-1 w-full rounded-xl border border-border bg-white px-3 py-2 text-sm font-normal">
                      <option>Clínica Médica 2º andar</option>
                      <option>UTI Adulto</option>
                      <option>Pronto-Socorro</option>
                    </select>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="text-sm font-semibold text-slate-800">
                      Data
                      <input type="date" defaultValue="2026-12-03" className="mt-1 w-full rounded-xl border border-border px-2 py-2 text-sm font-normal" />
                    </label>
                    <label className="text-sm font-semibold text-slate-800">
                      Hora
                      <input type="time" defaultValue="03:40" className="mt-1 w-full rounded-xl border border-border px-2 py-2 text-sm font-normal" />
                    </label>
                  </div>
                  <p className="text-sm font-semibold text-slate-800">Plantão</p>
                  <Escolha colunas={3} opcoes={["Manhã", "Tarde", "Noite", "Madrugada"]} valor="Madrugada" aoEscolher={() => undefined} />
                  <p className="text-xs text-slate-500">Data, hora e plantão já vêm preenchidos com o momento de agora.</p>
                </div>
              )}

              {passo === 4 && (
                <div className="space-y-3">
                  <Escolha
                    opcoes={["Não chegou ao paciente", "Chegou, sem dano", "Chegou, com dano", "Não sei"]}
                    valor={chegou}
                    aoEscolher={setChegou}
                  />
                  <textarea className="w-full rounded-xl border border-border p-3 text-sm" rows={2} placeholder="O que foi feito na hora?" defaultValue="Avaliado pelo plantonista, curativo na testa." />
                  <label className="flex items-center gap-2 text-sm text-slate-700">
                    <input type="checkbox" className="h-4 w-4 accent-primary" /> Quero notificar sem me identificar
                  </label>
                </div>
              )}

              <div className="mt-5 flex justify-between">
                {passo > 0 ? (
                  <button type="button" className={BOTAO_SECUNDARIO} onClick={() => setPasso(passo - 1)}>
                    <ArrowLeft className="h-4 w-4" aria-hidden /> Voltar
                  </button>
                ) : <span />}
                {passo > 0 && passo < 4 && (
                  <button type="button" className={BOTAO_PRIMARIO} onClick={() => setPasso(passo + 1)}>Continuar</button>
                )}
                {passo === 4 && (
                  <button type="button" className={BOTAO_PRIMARIO} onClick={() => setEnviado(true)}>Enviar</button>
                )}
              </div>
            </>
          )}
        </div>

        <div className={CARTAO}>
          <p className={ETIQUETA}>O que o Núcleo recebe desta trilha</p>
          <dl className="mt-3 grid grid-cols-[160px_1fr] gap-y-2 text-sm">
            <dt className="text-slate-500">Botão</dt><dd className="font-semibold">{botao || "..."}</dd>
            <dt className="text-slate-500">Tipo no Notivisa</dt>
            <dd className="font-semibold">{BOTOES_DO_DIA.find((b) => b.rotulo === botao)?.tipo ?? "..."}</dd>
            <dt className="text-slate-500">Tipo de queda</dt><dd>{tipoQueda || "..."}</dd>
            <dt className="text-slate-500">Local da queda</dt><dd>{locais.join(", ") || "..."}</dd>
            <dt className="text-slate-500">Estava sozinho</dt><dd>{sozinho || "..."}</dd>
            <dt className="text-slate-500">Never event</dt>
            <dd className={neverEvent ? "font-semibold text-red-700" : ""}>{neverEvent ? `Sim (${problema}), 72 horas` : "Não"}</dd>
            <dt className="text-slate-500">Paciente</dt><dd>{envolveu || "..."}</dd>
            <dt className="text-slate-500">Até onde chegou</dt><dd>{chegou || "..."}</dd>
          </dl>
          <p className="mt-4 text-xs text-slate-500">
            Medicamento e transfusão não têm tipo no formulário do Núcleo: a trilha já manda para a Farmácia ou para a Agência Transfusional.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Envio da Ouvidoria                                               */
/* ------------------------------------------------------------------ */

function CampoMinimo({ rotulo, valor, faltando }: { rotulo: string; valor?: string; faltando?: boolean }) {
  const [naoInformou, setNaoInformou] = useState(false);
  return (
    <div className={`rounded-xl border p-3 ${faltando && !naoInformou ? "border-amber-300 bg-amber-50" : "border-border"}`}>
      <p className="text-xs font-semibold text-slate-500">{rotulo}</p>
      {valor ? (
        <p className="mt-1 text-sm font-semibold text-slate-900">{valor}</p>
      ) : (
        <div className="mt-1 space-y-2">
          <input disabled={naoInformou} className="w-full rounded-lg border border-border px-2 py-1.5 text-sm disabled:bg-slate-100" placeholder="Completar se souber" />
          <label className="flex items-center gap-2 text-xs text-slate-700">
            <input type="checkbox" checked={naoInformou} onChange={() => setNaoInformou(!naoInformou)} className="h-4 w-4 accent-primary" />
            O manifestante não informou
          </label>
        </div>
      )}
    </div>
  );
}

function EnvioDaOuvidoria() {
  const [enviado, setEnviado] = useState(false);
  return (
    <div>
      <Titulo
        titulo="Ouvidoria: enviar ao Núcleo"
        sub="Ao confirmar o envio, o ouvidor vê os dados mínimos. Completa o que souber e marca o que o manifestante não informou. O envio nunca trava e nada é preenchido em silêncio."
      />
      <div className={`${CARTAO} max-w-3xl`}>
        <p className={ETIQUETA}>Manifestação 2026-1187 (fictícia)</p>
        <p className="mt-2 rounded-xl bg-slate-50 p-3 text-sm italic text-slate-700">
          &quot;Minha mãe estava internada e teve um sangramento grande depois que tiraram o acesso do braço. Ninguém apareceu por quase uma hora.&quot;
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <CampoMinimo rotulo="O que aconteceu" valor="Sangramento após retirada de acesso venoso" />
          <CampoMinimo rotulo="Paciente" valor="Paciente Exemplo Souza (Paciente do caso)" />
          <CampoMinimo rotulo="Setor da ocorrência" faltando />
          <CampoMinimo rotulo="Data do ocorrido" faltando />
          <CampoMinimo rotulo="Plantão" faltando />
          <CampoMinimo rotulo="Até onde chegou e gravidade" valor="Chegou ao paciente, com dano" />
        </div>
        <p className="mt-3 text-xs text-slate-500">
          A data de abertura da manifestação (01/12/2026) não substitui a data do ocorrido.
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" className={BOTAO_SECUNDARIO}>Cancelar</button>
          <button type="button" className={BOTAO_PRIMARIO} onClick={() => setEnviado(true)}>Enviar ao Núcleo</button>
        </div>
        {enviado && (
          <p className="mt-3 flex gap-2 text-sm font-semibold text-emerald-700">
            <CheckCircle2 className="h-5 w-5" aria-hidden /> Enviado. As perguntas que faltam vão para quem investigar, não para o manifestante.
          </p>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Ficha do Notivisa                                                */
/* ------------------------------------------------------------------ */

const FILA = [
  { id: "NSP-0412", tipo: "Queda do paciente", prazo: "Vence em 31 horas", urgente: true, ne: true },
  { id: "NSP-0409", tipo: "Lesão por pressão", prazo: "Vence em 12 dias", urgente: false, ne: false },
  { id: "NSP-0405", tipo: "Identificação do paciente", prazo: "Vence em 20 dias", urgente: false, ne: false },
];

const ENCAMINHADOS = [
  { id: "NSP-0410", destino: "Farmácia (VigiMed)", quem: "Coordenação da Farmácia", status: "Aguardando ok", atraso: false },
  { id: "NSP-0402", destino: "CCIH", quem: "Responsável da CCIH", status: "Ok, número 2026-0033", atraso: false },
  { id: "NSP-0398", destino: "Agência Transfusional", quem: "Responsável da Agência", status: "Atrasado, cobrança no gestor", atraso: true },
];

function Copiar({ texto }: { texto: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      onClick={() => { void navigator.clipboard?.writeText(texto); setOk(true); setTimeout(() => setOk(false), 1500); }}
      className="inline-flex items-center gap-1 rounded-lg border border-border px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
    >
      {ok ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
      {ok ? "Copiado" : "Copiar"}
    </button>
  );
}

function LinhaDaFicha({ pergunta, marcar, texto, falta }: { pergunta: string; marcar?: string; texto?: string; falta?: string }) {
  return (
    <div className="grid grid-cols-[220px_1fr] items-start gap-3 border-b border-border py-2.5 text-sm last:border-0">
      <span className="text-slate-600">{pergunta}</span>
      <span>
        {marcar && (
          <span className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-2 py-1 font-semibold text-primary">
            Marque: {marcar}
          </span>
        )}
        {texto && (
          <span className="flex items-start justify-between gap-3">
            <span className="text-slate-800">{texto}</span>
            <Copiar texto={texto} />
          </span>
        )}
        {falta && (
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-800">
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden /> Falta: {falta}
          </span>
        )}
      </span>
    </div>
  );
}

function FichaDoNotivisa() {
  const [numero, setNumero] = useState("");
  return (
    <div>
      <Titulo
        titulo="A notificar na Anvisa"
        sub="Cada caso já na ordem e com as palavras do formulário do Núcleo no Notivisa. A Presidência só marca o que a tela diz e copia os textos."
      />
      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <div className="space-y-4">
          <div className={CARTAO}>
            <p className={ETIQUETA}>Fila por prazo legal</p>
            <ul className="mt-3 space-y-2">
              {FILA.map((c, i) => (
                <li key={c.id} className={`rounded-xl border p-3 text-sm ${i === 0 ? "border-primary bg-primary/5" : "border-border"}`}>
                  <p className="font-semibold text-slate-900">{c.id} · {c.tipo}</p>
                  <p className={`mt-1 flex items-center gap-1 text-xs ${c.urgente ? "font-semibold text-red-700" : "text-slate-500"}`}>
                    <Clock className="h-3.5 w-3.5" aria-hidden /> {c.prazo}{c.ne ? " · never event" : ""}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className={CARTAO}>
            <p className={ETIQUETA}>Encaminhados a outro sistema</p>
            <ul className="mt-3 space-y-2 text-sm">
              {ENCAMINHADOS.map((e) => (
                <li key={e.id} className="rounded-xl border border-border p-3">
                  <p className="font-semibold text-slate-900">{e.id} · {e.destino}</p>
                  <p className="text-xs text-slate-500">{e.quem}</p>
                  <p className={`mt-1 text-xs font-semibold ${e.atraso ? "text-red-700" : e.status.startsWith("Ok") ? "text-emerald-700" : "text-amber-700"}`}>{e.status}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={CARTAO}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-lg font-bold text-slate-900">NSP-0412 · Queda do paciente</p>
            <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-800">Never event · 72 horas · vence em 31 horas</span>
          </div>

          <p className={`${ETIQUETA} mt-5`}>1. Tipo de incidente</p>
          <LinhaDaFicha pergunta="Tipo de incidente" marcar="Queda do paciente" />
          <LinhaDaFicha pergunta="Tipo" marcar="Perda do equilíbrio" />
          <LinhaDaFicha pergunta="Local (marque todos)" marcar="Banheiro" />
          <LinhaDaFicha pergunta="Problema" marcar="Lesão grave (Never event)" />
          <LinhaDaFicha pergunta="Breve relato" texto="Paciente idoso encontrado caído no banheiro do quarto durante a madrugada, com corte na região frontal. Estava desacompanhado e a grade da cama estava abaixada." />

          <p className={`${ETIQUETA} mt-5`}>2. Consequências para o paciente</p>
          <LinhaDaFicha pergunta="Grau do dano" marcar="Grave" />

          <p className={`${ETIQUETA} mt-5`}>3. Características do paciente</p>
          <LinhaDaFicha pergunta="Sexo" marcar="Masculino" />
          <LinhaDaFicha pergunta="Idade" marcar="76 a 85" />
          <LinhaDaFicha pergunta="Raça/cor" falta="quem investiga traz do prontuário" />
          <LinhaDaFicha pergunta="Data da internação" falta="quem investiga traz do prontuário" />

          <p className={`${ETIQUETA} mt-5`}>4. Características do incidente</p>
          <LinhaDaFicha pergunta="Serviço de saúde" marcar="Hospital" />
          <LinhaDaFicha pergunta="Unidade" marcar="Unidades de internação" />
          <LinhaDaFicha pergunta="Fase da assistência" marcar="Prestação de cuidados" />
          <LinhaDaFicha pergunta="Data do incidente" texto="02/12/2026" />
          <LinhaDaFicha pergunta="Período" marcar="Noite ou madrugada (19h às 7h)" />

          <p className="mt-5 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600">
            Seções 5 a 10 (fatores e ações): este caso é faixa A, então volta para esta fila quando a investigação terminar, com o prazo de 60 dias.
          </p>

          <div className="mt-5 flex flex-wrap items-end gap-2 border-t border-border pt-4">
            <label className="text-sm font-semibold text-slate-800">
              Número da notificação no Notivisa
              <input value={numero} onChange={(e) => setNumero(e.target.value)} className="mt-1 block w-56 rounded-xl border border-border px-3 py-2 text-sm font-normal" placeholder="Cole aqui" />
            </label>
            <button type="button" disabled={!numero} className={`${BOTAO_PRIMARIO} disabled:opacity-40`}>Registrar notificação feita</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Designação                                                       */
/* ------------------------------------------------------------------ */

const OPCOES_A_B = [
  { nome: "Presidência do Núcleo", impedida: false, motivo: "" },
  { nome: "Diretora médica", impedida: false, motivo: "" },
  { nome: "Diretor técnico", impedida: true, motivo: "É chefia direta de quem foi citado" },
];

function Designacao() {
  const [escolhido, setEscolhido] = useState("");
  const [feito, setFeito] = useState(false);
  return (
    <div>
      <Titulo
        titulo="Designar a investigação"
        sub="Faixas C, D e E: o titular do setor, que a Presidência confirma ou troca. Faixas A e B: uma pessoa só, entre a Presidência, a diretora médica e o diretor técnico, nunca quem foi citado."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className={CARTAO}>
          <div className="flex items-center justify-between">
            <p className="font-bold text-slate-900">NSP-0412 · Queda do paciente</p>
            <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-800">Faixa A</span>
          </div>
          <p className="mt-1 text-sm text-slate-600">Clínica Médica 2º andar · 02/12/2026 · madrugada</p>
          <p className={`${ETIQUETA} mt-5 mb-2`}>Quem investiga</p>
          <div className="space-y-2">
            {OPCOES_A_B.map((o) => (
              <button
                key={o.nome}
                type="button"
                disabled={o.impedida}
                onClick={() => setEscolhido(o.nome)}
                className={`flex w-full items-center justify-between rounded-xl border px-3 py-3 text-left text-sm ${
                  o.impedida ? "cursor-not-allowed border-border bg-slate-50 text-slate-400"
                    : escolhido === o.nome ? "border-primary bg-primary/10 font-semibold text-primary" : "border-border"
                }`}
              >
                <span>{o.nome}</span>
                {o.impedida && <span className="flex items-center gap-1 text-xs"><Lock className="h-3.5 w-3.5" aria-hidden /> {o.motivo}</span>}
              </button>
            ))}
          </div>
          <p className="mt-3 flex gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600">
            <UserCheck className="h-4 w-4 shrink-0" aria-hidden />
            A titular da Clínica Médica entra como colaboradora: ajuda a apurar, mas não conclui.
          </p>
          <button type="button" disabled={!escolhido} onClick={() => setFeito(true)} className={`${BOTAO_PRIMARIO} mt-4 w-full disabled:opacity-40`}>
            Designar
          </button>
          {feito && (
            <p className="mt-3 text-sm text-emerald-700">
              Designado. {escolhido} recebe um e-mail que só avisa, e abre o caso com o login. O agente já preparou o roteiro.
            </p>
          )}
        </div>

        <div className={CARTAO}>
          <div className="flex items-center justify-between">
            <p className="font-bold text-slate-900">NSP-0415 · Identificação do paciente</p>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">Faixa C</span>
          </div>
          <p className="mt-1 text-sm text-slate-600">Veio da Ouvidoria</p>
          <div className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
            <p className="flex items-center gap-2 font-semibold"><Lock className="h-4 w-4" aria-hidden /> A designação está travada</p>
            <p className="mt-1">Falta para designar:</p>
            <ul className="mt-1 list-disc pl-5">
              <li>Setor da ocorrência (o manifestante não informou)</li>
              <li>Paciente, ou marcar &quot;não envolveu paciente&quot;</li>
            </ul>
            <p className="mt-2 text-xs">Complete pelo prontuário ou com o setor, e a sugestão do titular aparece sozinha.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Investigação                                                     */
/* ------------------------------------------------------------------ */

function Investigacao() {
  const [modal, setModal] = useState(false);
  const [concluida, setConcluida] = useState(false);
  return (
    <div>
      <Titulo
        titulo="Investigar um caso"
        sub="Na designação, o agente entrega o roteiro pelo Protocolo de Londres. Ao concluir, a revisão do agente é obrigatória: se achar fraco, avisa, e a pessoa decide."
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className={`${CARTAO} space-y-5`}>
          <div className="flex items-center justify-between">
            <p className="font-bold text-slate-900">NSP-0412 · Queda do paciente · Faixa A</p>
            <span className="text-xs text-slate-500">Prazo interno: 10/12/2026</span>
          </div>

          <div>
            <p className={ETIQUETA}>Paciente (tirado do prontuário)</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              <input className="rounded-xl border border-border px-3 py-2 text-sm" defaultValue="Paciente Exemplo da Silva" />
              <input className="rounded-xl border border-border px-3 py-2 text-sm" defaultValue="Leito 214" />
              <input className="rounded-xl border border-border px-3 py-2 text-sm" placeholder="Raça/cor e data da internação" />
            </div>
          </div>

          <div>
            <p className={ETIQUETA}>Confirme o tipo no Notivisa</p>
            <p className="mt-2 text-sm">Queda do paciente · Perda do equilíbrio · Banheiro · Lesão grave <button type="button" className="ml-2 text-xs font-semibold text-primary underline">corrigir</button></p>
          </div>

          <div>
            <p className={ETIQUETA}>Bloco da queda</p>
            <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
              <label>Escala de risco de queda na admissão
                <select className="mt-1 w-full rounded-xl border border-border bg-white px-3 py-2"><option>Morse 55 (alto risco)</option></select>
              </label>
              <label>Grade da cama
                <select className="mt-1 w-full rounded-xl border border-border bg-white px-3 py-2"><option>Abaixada</option></select>
              </label>
            </div>
          </div>

          <div>
            <p className={ETIQUETA}>Fatores contribuintes</p>
            <textarea className="mt-2 w-full rounded-xl border border-border p-3 text-sm" rows={3} defaultValue="Paciente com alto risco não estava com acompanhante. Grade abaixada." />
          </div>

          <div>
            <p className={ETIQUETA}>Plano de ação</p>
            <textarea className="mt-2 w-full rounded-xl border border-border p-3 text-sm" rows={2} defaultValue="Orientar a técnica de enfermagem do plantão a ter mais atenção." />
          </div>

          <div className="flex justify-end">
            <button type="button" className={BOTAO_PRIMARIO} onClick={() => setModal(true)}>Concluir investigação</button>
          </div>
          {concluida && (
            <p className="text-sm text-slate-700">
              Concluída assim mesmo. A Presidência vê o aviso do agente e pode devolver uma vez.
            </p>
          )}
        </div>

        <div className={`${CARTAO} h-fit border-primary/30 bg-primary/5`}>
          <p className="flex items-center gap-2 font-bold text-slate-900"><Sparkles className="h-5 w-5 text-primary" aria-hidden /> Roteiro da investigação</p>
          <p className={`${ETIQUETA} mt-4`}>O que apurar</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700">
            <li>A escala de risco de queda foi aplicada e reavaliada?</li>
            <li>Havia prescrição de acompanhante ou de grade elevada?</li>
            <li>Quanto tempo entre a queda e o atendimento?</li>
          </ul>
          <p className={`${ETIQUETA} mt-4`}>O que reunir</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700">
            <li>Evolução de enfermagem da noite</li>
            <li>Prescrição médica e de enfermagem</li>
            <li>Conversa com a equipe do plantão</li>
          </ul>
          <p className={`${ETIQUETA} mt-4`}>Primeira cronologia</p>
          <p className="mt-1 text-sm text-slate-700">02/12, madrugada: paciente encontrado no chão do banheiro. Avaliado pelo plantonista. Curativo.</p>
          <p className={`${ETIQUETA} mt-4`}>Fatores a investigar</p>
          <p className="mt-1 text-sm text-slate-700">Paciente, tarefa, equipe, ambiente e organização.</p>
        </div>
      </div>

      {modal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <p className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <AlertTriangle className="h-6 w-6 text-amber-600" aria-hidden /> Isto parece insuficiente
            </p>
            <p className="mt-2 text-sm text-slate-600">A revisão do agente encontrou pontos a melhorar. Deseja fazer alguma correção?</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="rounded-xl bg-amber-50 px-3 py-2 text-amber-900">O plano de ação é dirigido a uma pessoa (&quot;orientar a técnica&quot;). Prefira uma barreira no processo.</li>
              <li className="rounded-xl bg-amber-50 px-3 py-2 text-amber-900">Dano grave pede ao menos uma ação forte ou intermediária, por exemplo checagem de grade e acompanhante na passagem de plantão.</li>
              <li className="rounded-xl bg-amber-50 px-3 py-2 text-amber-900">O plano não diz responsável, prazo e como vai ser avaliado.</li>
              <li className="rounded-xl bg-amber-50 px-3 py-2 text-amber-900">Ficou sem resposta: quanto tempo entre a queda e o atendimento.</li>
            </ul>
            <div className="mt-6 flex flex-wrap justify-end gap-2">
              <button type="button" className={BOTAO_SECUNDARIO} onClick={() => { setModal(false); setConcluida(true); }}>Concluir assim mesmo</button>
              <button type="button" className={BOTAO_PRIMARIO} onClick={() => setModal(false)}>Voltar e corrigir</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Alerta de conduta                                                */
/* ------------------------------------------------------------------ */

function AlertaDeConduta() {
  const [decisao, setDecisao] = useState("");
  return (
    <div>
      <Titulo
        titulo="Ouvidoria: alerta de conduta"
        sub="O agente só aponta o Canal de Conduta com fato concreto, profissional identificável pela função e conduta grave, sempre com o trecho literal. Na dúvida, não aponta. Quem decide é o ouvidor."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className={CARTAO}>
          <p className={ETIQUETA}>Manifestação 2026-1192 (fictícia)</p>
          <div className="mt-3 rounded-xl border border-red-200 bg-red-50 p-4">
            <p className="flex items-center gap-2 font-semibold text-red-900"><ShieldAlert className="h-5 w-5" aria-hidden /> O agente sugere o Canal de Conduta</p>
            <p className="mt-2 text-sm text-red-900">Conduta: assédio. Profissional: maqueiro do turno da noite.</p>
            <p className="mt-2 rounded-lg bg-white px-3 py-2 text-sm italic text-slate-700">
              &quot;o maqueiro da noite passou a mão na minha filha enquanto levava ela para o raio X&quot;
            </p>
          </div>
          <div className="mt-4 flex gap-2">
            <button type="button" className={BOTAO_PRIMARIO} onClick={() => setDecisao("confirmado")}>Confirmar e sinalizar ao Canal</button>
            <button type="button" className={BOTAO_SECUNDARIO} onClick={() => setDecisao("descartado")}>Descartar</button>
          </div>
          {decisao && (
            <p className="mt-3 text-sm text-slate-700">
              {decisao === "confirmado" ? "Sinalizado ao Canal de Conduta." : "Descartado. O descarte entra na conta da recalibração do agente."}
            </p>
          )}
        </div>
        <div className={CARTAO}>
          <p className={ETIQUETA}>Manifestação 2026-1193 (fictícia)</p>
          <p className="mt-3 rounded-xl bg-slate-50 p-3 text-sm italic text-slate-700">
            &quot;A recepcionista foi muito grossa comigo e ainda esperei duas horas. Um absurdo.&quot;
          </p>
          <p className="mt-3 flex gap-2 text-sm text-slate-600">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-slate-400" aria-hidden />
            Sem alerta: grosseria e demora não são conduta grave. Segue o caminho normal da Ouvidoria. O botão manual &quot;Sinalizar ao Canal de Conduta&quot; continua disponível.
          </p>
        </div>
      </div>
    </div>
  );
}
