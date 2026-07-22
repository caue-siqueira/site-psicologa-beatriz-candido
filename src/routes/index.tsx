import { createFileRoute } from "@tanstack/react-router";
import {
  MessageCircle,
  MapPin,
  Phone,
  Instagram,
  Accessibility,
  Ear,
  HeartHandshake,
  Baby,
  Users,
  Monitor,
  Home,
  Star,
  ShieldCheck,
  Calendar,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";
import { useReveal } from "@/hooks/use-reveal";
import heroPhoto from "@/assets/beatriz-hero.jpg";
import consultorioPhoto from "@/assets/consultorio.jpg";
import espacoPhoto from "@/assets/espaco.jpg";

const WHATSAPP_URL =
  "https://wa.me/5524999507551?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta";
const ADDRESS =
  "R. Simão da Cunha Gago, 120 - Aterrado, Volta Redonda - RJ, 27213-170";
const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`;

const SITE_URL = "https://psicologa-beatriz-candido.lovable.app";
const SHARE_IMAGE =
  "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/2951c36e-e8ad-4acd-b77a-7695816f1f55/id-preview-4d3cfb05--a4099847-3f84-4425-bbf2-c8b4df99135e.lovable.app-1784718567020.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Beatriz Cândido — Psicóloga em Volta Redonda | CRP 05/82059" },
      {
        name: "description",
        content:
          "Psicóloga em Volta Redonda. Atendimento online e presencial para crianças e adultos. Especialista em Psicologia Hospitalar (UFRJ). Escuta ética, acolhedora e humanizada.",
      },
      {
        property: "og:title",
        content: "Beatriz Cândido — Psicóloga em Volta Redonda | CRP 05/82059",
      },
      {
        property: "og:description",
        content:
          "Psicóloga em Volta Redonda. Atendimento online e presencial para crianças e adultos. Especialista em Psicologia Hospitalar (UFRJ). Escuta ética, acolhedora e humanizada.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: SHARE_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Beatriz Cândido — Psicóloga em Volta Redonda | CRP 05/82059",
      },
      {
        name: "twitter:description",
        content:
          "Psicóloga em Volta Redonda. Atendimento online e presencial para crianças e adultos. Especialista em Psicologia Hospitalar (UFRJ). Escuta ética, acolhedora e humanizada.",
      },
      { name: "twitter:image", content: SHARE_IMAGE },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
  }),
  component: Landing,
});

function Spiral({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
    >
      <path d="M100 100 m0 -60 a60 60 0 1 1 -42 102 a42 42 0 1 1 60 -30 a26 26 0 1 1 -36 18 a14 14 0 1 1 20 -10" />
    </svg>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#sobre", label: "Sobre" },
    { href: "#servicos", label: "Serviços" },
    { href: "#depoimentos", label: "Depoimentos" },
    { href: "#contato", label: "Contato" },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex min-w-0 items-center gap-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-terracotta/10 text-terracotta">
            <Spiral className="h-5 w-5 opacity-90" />
          </span>
          <span className="truncate font-display text-lg font-bold">
            Beatriz Cândido
          </span>
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-primary hidden sm:inline-flex"
          >
            <Calendar className="h-4 w-4" /> Agendar consulta
          </a>
          <button
            aria-label="Abrir menu"
            className="grid h-10 w-10 place-items-center rounded-full border border-border md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="container-page flex flex-col gap-1 py-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm hover:bg-butter"
              >
                {l.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-2"
            >
              <Calendar className="h-4 w-4" /> Agendar consulta
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function CredBadge() {
  return (
    <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-border bg-card px-4 py-2 text-xs text-muted-foreground">
      <span className="inline-flex items-center gap-1.5">
        <ShieldCheck className="h-3.5 w-3.5 text-terracotta" /> CRP 05/82059
      </span>
      <span className="h-3 w-px bg-border" />
      <span>Psicóloga · UFF</span>
      <span className="h-3 w-px bg-border" />
      <span>Especialista em Psicologia Hospitalar · UFRJ</span>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <Spiral className="spiral-bg -top-20 -left-24 h-[420px] w-[420px]" />
      <Spiral className="spiral-bg -bottom-32 -right-24 h-[380px] w-[380px] text-terracotta-soft" />
      <div className="container-page relative grid gap-12 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-24">
        <div className="reveal">
          <CredBadge />
          <h1 className="mt-6 font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
            Um espaço para <span className="text-terracotta">respirar</span>, se
            escutar e recomeçar.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Beatriz Cândido Nogueira · Psicóloga clínica em Volta Redonda.
            Atendimento online e presencial para crianças e adultos, com escuta
            ética, acolhedora e humanizada.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <MessageCircle className="h-4 w-4" /> Agendar pelo WhatsApp
            </a>
            <a href="#sobre" className="btn-ghost">
              Conhecer o trabalho
            </a>
          </div>
          <div className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
            <div className="flex text-terracotta">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span>
              <strong className="text-foreground">5,0</strong> · 63 avaliações
              no Google
            </span>
          </div>
        </div>

        <div className="reveal relative">
          <div className="absolute -inset-4 rounded-[2.2rem] bg-gradient-to-br from-butter via-sand to-terracotta-soft/40 blur-xl" />
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-border bg-butter shadow-[0_30px_80px_-40px_rgba(80,40,20,0.35)]">
            <img
              src={heroPhoto}
              alt="Beatriz Cândido Nogueira, psicóloga clínica"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-card px-4 py-3 shadow-lg sm:block">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">
              Atendimento
            </p>
            <p className="text-sm font-semibold">Online e presencial</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImagePlaceholder({
  label,
  hint,
  aspect = "aspect-[4/5]",
}: {
  label: string;
  hint: string;
  aspect?: string;
}) {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center ${aspect}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,color-mix(in_oklab,var(--terracotta-soft)_35%,transparent),transparent_60%)]" />
      <div className="relative z-10 flex flex-col items-center gap-2 text-center">
        <Spiral className="h-10 w-10 text-terracotta opacity-70" />
        <p className="font-display text-lg text-foreground/80">{label}</p>
        <p className="text-xs text-muted-foreground">{hint}</p>
      </div>
    </div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="reveal mx-auto max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl sm:text-4xl">{title}</h2>
      {desc && <p className="mt-4 text-muted-foreground">{desc}</p>}
    </div>
  );
}

function About() {
  return (
    <section id="sobre" className="bg-butter/40 py-20 sm:py-28">
      <div className="container-page grid gap-12 md:grid-cols-2 md:items-center">
        <div className="reveal relative order-2 md:order-1">
          <div className="aspect-[5/4] w-full overflow-hidden rounded-[1.8rem] border border-border bg-sand shadow-[0_24px_60px_-40px_rgba(80,40,20,0.35)]">
            <img
              src={consultorioPhoto}
              alt="Consultório da psicóloga Beatriz Cândido em Volta Redonda"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div className="reveal order-1 md:order-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            Sobre Beatriz
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl">
            Escuta atenta, técnica sólida e presença real.
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Psicóloga formada pela{" "}
            <strong className="text-foreground">UFF</strong> e especialista em{" "}
            <strong className="text-foreground">
              Psicologia Hospitalar pela UFRJ
            </strong>
            , Beatriz atua com uma abordagem humanizada, ética e cuidadosa. Seu
            consultório é um espaço pensado para que cada pessoa se sinta
            respeitada, ouvida e livre para ser quem é.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            {[
              "CRP 05/82059 — atuação regulamentada",
              "Atendimento para crianças e adultos",
              "Sessões online e presenciais em Volta Redonda",
              "Sigilo profissional e vínculo cuidado a cada encontro",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-terracotta/15 text-terracotta">
                  <HeartHandshake className="h-3 w-3" />
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const items = [
    {
      icon: Monitor,
      title: "Atendimento online",
      desc: "Sessões por videochamada com o mesmo cuidado do presencial, onde você estiver.",
    },
    {
      icon: Home,
      title: "Atendimento presencial",
      desc: "Consultório acolhedor em Volta Redonda, com ambiente calmo e reservado.",
    },
    {
      icon: Baby,
      title: "Psicologia infantil",
      desc: "Espaço lúdico e seguro para crianças, com escuta atenta às suas formas de expressão.",
    },
    {
      icon: Users,
      title: "Psicologia para adultos",
      desc: "Um lugar para pensar, sentir e transformar aquilo que pesa no dia a dia.",
    },
  ];
  return (
    <section id="servicos" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionTitle
          eyebrow="Serviços"
          title="Como acontecem os atendimentos"
          desc="Cada trajetória é única. As modalidades abaixo se adaptam ao seu momento e à sua rotina."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <div
              key={it.title}
              className="reveal group rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-terracotta/40 hover:shadow-[0_20px_50px_-30px_rgba(80,40,20,0.25)]"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-butter text-terracotta">
                <it.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-lg">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {it.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Differentials() {
  const feats = [
    {
      icon: Accessibility,
      title: "Espaço acessível",
      desc: "Entrada, banheiro e estacionamento com acessibilidade para cadeirantes.",
    },
    {
      icon: Ear,
      title: "Aro de indução magnética",
      desc: "Dispositivos para auxílio a pessoas com deficiência auditiva.",
    },
    {
      icon: Baby,
      title: "Psicologia para crianças",
      desc: "Atendimento lúdico e respeitoso, pensado para acolher o desenvolvimento infantil com leveza e escuta especializada.",
    },
    {
      icon: Users,
      title: "Confiança na psicologia infantil",
      desc: "Espaço seguro para crianças se expressarem com liberdade, leveza e confiança.",
    },
    {
      icon: ShieldCheck,
      title: "Sigilo e ética",
      desc: "Prática guiada pelo Código de Ética Profissional do Psicólogo.",
    },
    {
      icon: Star,
      title: "Liderança feminina",
      desc: "Consultório idealizado e conduzido por mulher empreendedora.",
    },
  ];
  return (
    <section className="relative overflow-hidden bg-butter/50 py-20 sm:py-28">
      <Spiral className="spiral-bg -right-24 top-10 h-[300px] w-[300px]" />
      <div className="container-page relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="reveal relative order-2 lg:order-1">
          <div className="aspect-[4/5] w-full overflow-hidden rounded-[1.8rem] border border-border bg-card shadow-[0_24px_60px_-40px_rgba(80,40,20,0.35)]">
            <img
              src={espacoPhoto}
              alt="Espaço acolhedor com brinquedos para atendimento infantil"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <div className="reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
              Diferenciais do espaço
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl">
              Um lugar pensado para acolher quem chega.
            </h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {feats.map((f) => (
              <div
                key={f.title}
                className="reveal flex gap-3 rounded-xl border border-border bg-card p-4"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-terracotta/10 text-terracotta">
                  <f.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-base">{f.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    {
      name: "Ana Beatriz",
      text: "Profissional incrível demais! Super atenciosa e ética, explica tudo com clareza e me fez sentir acolhida e respeitada.",
    },
    {
      name: "Nicole Campos Pires",
      text: "Excelente profissional! Muito dedicada, responsável e comprometida com cada atendimento.",
    },
    {
      name: "Paciente do Google",
      text: "Ambiente super confortável e acolhedor. A escuta da Beatriz faz toda a diferença.",
    },
    {
      name: "Paciente do Google",
      text: "Competência técnica, gentileza e um olhar realmente humano. Recomendo demais.",
    },
    {
      name: "Paciente do Google",
      text: "Encontrei um espaço seguro para falar sobre o que me atravessa. Só tenho a agradecer.",
    },
  ];
  return (
    <section id="depoimentos" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionTitle
          eyebrow="Depoimentos"
          title="O que dizem quem já foi atendido"
        />
        <div className="reveal mx-auto mt-6 flex w-fit items-center gap-2 rounded-full border border-border bg-butter px-4 py-2 text-sm">
          <div className="flex text-terracotta">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <span>
            <strong>5,0 estrelas</strong> · 63 avaliações no Google
          </span>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((t, i) => (
            <figure
              key={i}
              className="reveal rounded-2xl border border-border bg-card p-6"
            >
              <div className="flex text-terracotta">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-foreground/85">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                — {t.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const items = [
    {
      q: "Como funciona a primeira sessão?",
      a: "É um encontro para nos conhecermos, entender o que te trouxe até aqui e alinhar como podemos caminhar juntas. Não há respostas prontas — é o início de um processo.",
    },
    {
      q: "O atendimento é sigiloso?",
      a: "Sim. Todo o processo é regido pelo Código de Ética Profissional do Psicólogo, que garante o sigilo absoluto sobre o que é compartilhado nas sessões.",
    },
    {
      q: "Atende convênio?",
      a: "No momento, o atendimento é particular. É possível emitir recibo para reembolso conforme as regras do seu plano de saúde.",
    },
    {
      q: "Preciso agendar com antecedência?",
      a: "Sim, todos os atendimentos são realizados mediante agendamento prévio pelo WhatsApp.",
    },
  ];
  return (
    <section className="bg-butter/40 py-20 sm:py-28">
      <div className="container-page max-w-3xl">
        <SectionTitle
          eyebrow="Perguntas frequentes"
          title="Boas dúvidas para começar"
        />
        <div className="mt-10 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {items.map((it, i) => (
            <details key={i} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left font-display text-base">
                {it.q}
                <ChevronDown className="h-4 w-4 shrink-0 text-terracotta transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground">
                {it.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section id="contato" className="py-20 sm:py-28">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div className="reveal">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            Contato & localização
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl">Vamos conversar?</h2>
          <p className="mt-4 text-muted-foreground">
            Os atendimentos são realizados mediante agendamento prévio. Escreva
            pelo WhatsApp para verificar horários disponíveis.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-terracotta/40"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-terracotta/10 text-terracotta">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  WhatsApp
                </p>
                <p className="font-display text-lg">(24) 99950-7551</p>
              </div>
            </a>
            <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-terracotta/10 text-terracotta">
                <MapPin className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Consultório
                </p>
                <p className="text-sm leading-relaxed text-foreground/90">
                  {ADDRESS}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Estacionamento pago disponível na rua.
                </p>
              </div>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-primary w-full sm:w-auto"
            >
              <Calendar className="h-4 w-4" /> Agendar consulta pelo WhatsApp
            </a>
          </div>
        </div>

        <div className="reveal overflow-hidden rounded-[1.8rem] border border-border bg-card shadow-[0_24px_60px_-40px_rgba(80,40,20,0.35)]">
          <iframe
            title="Mapa do consultório"
            src={MAPS_EMBED}
            loading="lazy"
            className="h-full min-h-[380px] w-full"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-butter/40">
      <div className="container-page grid gap-8 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-terracotta/10 text-terracotta">
              <Spiral className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-bold">
              Beatriz Cândido Nogueira
            </span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Psicóloga clínica · CRP 05/82059 · Especialista em Psicologia
            Hospitalar (UFRJ).
          </p>
        </div>
        <div className="text-sm">
          <p className="font-display text-base">Contato</p>
          <ul className="mt-3 space-y-2 text-muted-foreground">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-terracotta" /> (24) 99950-7551
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />{" "}
              {ADDRESS}
            </li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-display text-base">Acompanhe</p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <Instagram className="h-4 w-4 text-terracotta" /> Instagram
          </a>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            O atendimento psicológico é sigiloso e segue o Código de Ética
            Profissional do Psicólogo (CFP).
          </p>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} Beatriz Cândido Nogueira. Todos os
            direitos reservados.
          </p>
          <p>Psicóloga em Volta Redonda — RJ</p>
        </div>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Agendar pelo WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_40px_-12px_rgba(30,120,60,0.55)] transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}

function Landing() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Differentials />
        <Testimonials />
        <Faq />
        <Location />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
