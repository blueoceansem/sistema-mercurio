import { createFileRoute } from "@tanstack/react-router";
import {
  Repeat, PackageSearch, Wallet, UserCog, FileText, Boxes, LineChart, Truck,
  Workflow, ShoppingCart, PiggyBank, WifiOff, Quote, Star, ArrowRight, Check,
} from "lucide-react";
import type { ComponentType } from "react";
import { Reveal } from "@/components/lp/Reveal";
import { TrialForm } from "@/components/lp/TrialForm";
import logo from "@/assets/logo.png.asset.json";
import devices from "@/assets/mockup5.png.asset.json";
import vendas from "@/assets/vendas.webp.asset.json";
import estoque from "@/assets/estoque.webp.asset.json";
import financeiro from "@/assets/financeiro.webp.asset.json";
import expedicao from "@/assets/expedicao.webp.asset.json";
import app from "@/assets/aplicativo-de-vendas.webp.asset.json";
import phone from "@/assets/Google-Pixel-7-Pro-Mockup-Obsidian.webp.asset.json";
import handshake from "@/assets/Rectangle-3-1.webp.asset.json";
import avLuciano from "@/assets/av_luciano.png.asset.json";
import avLuzia from "@/assets/av_luzia.png.asset.json";
import avMorgana from "@/assets/av_morgana.png.asset.json";
import avGerente from "@/assets/av_gerente.png.asset.json";

const GTM_ID = "GTM-PDMV52DX";

export const Route = createFileRoute("/")({
  head: () => ({
    scripts: [
      {
        children: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`,
      },
      {
        children: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
      },
    ],
    meta: [
      { title: "Mercúrio ERP para distribuidoras | Teste 7 dias grátis" },
      { name: "description", content: "Conecte pedidos, estoque, emissão de notas e financeiro da sua distribuidora com o Mercúrio ERP. Teste 7 dias grátis." },
      { property: "og:title", content: "Mercúrio ERP para distribuidoras" },
      { property: "og:description", content: "Mais agilidade nas vendas e controle do estoque ao financeiro. Teste 7 dias grátis." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Icon = ComponentType<{ className?: string }>;
const CTA = ({ children = "Teste 7 dias grátis!" }: { children?: string }) => (
  <a href="#teste" className="group inline-flex items-center gap-2 rounded-full bg-sun px-8 py-4 text-sm font-bold uppercase tracking-wide text-sun-foreground shadow-sun transition hover:-translate-y-1 hover:brightness-105">
    {children} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
  </a>
);
const Eyebrow = ({ children, light }: { children: string; light?: boolean }) => (
  <p className={`mb-3 text-lg font-semibold ${light ? "text-cyan" : "text-cyan"}`}>{children}</p>
);
const IconBlob = ({ icon: I, delay = 0 }: { icon: Icon; delay?: number }) => (
  <div className="relative mx-auto h-24 w-24">
    <div className="absolute inset-0 animate-morph bg-primary" style={{ animationDelay: `${delay}ms` }} />
    <span className="absolute -right-1 top-1 h-4 w-4 animate-floaty rounded-full bg-cyan" />
    <span className="absolute bottom-1 left-2 h-2.5 w-2.5 animate-floaty rounded-full bg-primary" style={{ animationDelay: "1s" }} />
    <I className="absolute inset-0 m-auto h-10 w-10 animate-wiggle text-primary-foreground" />
  </div>
);

const problems: [Icon, string, string][] = [
  [Repeat, "Pedidos que precisam ser digitados novamente", "O vendedor registra a venda, o administrativo repassa as informações e a expedição precisa conferir tudo. Cada etapa manual abre espaço para erros e atrasos."],
  [PackageSearch, "Estoque que gera dúvidas na hora de vender", "Sem informações organizadas, sua equipe perde tempo confirmando a disponibilidade dos produtos e corre o risco de assumir pedidos que não consegue atender."],
  [Wallet, "Vendas realizadas. Recebimentos difíceis de acompanhar.", "O movimento aumenta, mas contas, cobranças e compromissos ficam espalhados. Você precisa reunir informações para entender o que tem a receber e o que precisa pagar."],
  [UserCog, "O dono como ponto de conferência de tudo", "Pedidos, comissões, estoque e caixa passam pela sua mão. O tempo que deveria ser dedicado ao crescimento acaba consumido pela rotina operacional."],
];
const solutions: [Icon, string, string, string][] = [
  [FileText, "Orçamentos, pedidos e vendas organizados", "Registre e acompanhe as negociações no Mercúrio, mantendo as informações disponíveis para dar continuidade ao atendimento e ao faturamento.", vendas.url],
  [Boxes, "Estoque e compras sob controle", "Acompanhe os produtos da distribuidora e registre compras com lançamento via XML. Tenha uma base organizada para consultar o estoque e planejar reposições.", estoque.url],
  [LineChart, "Financeiro conectado à rotina do negócio", "Organize contas a pagar e receber, acompanhe o caixa e utilize os relatórios disponíveis no seu plano para entender a situação financeira da empresa.", financeiro.url],
  [Truck, "Faturamento e expedição com mais organização", "Emita notas fiscais, organize a expedição e os romaneios e acompanhe as informações necessárias para dar andamento aos pedidos.", expedicao.url],
];
const benefits: [Icon, string, string][] = [
  [Workflow, "Menos retrabalho entre os setores", "Reduza a necessidade de reunir informações espalhadas para acompanhar pedidos, produtos e recebimentos."],
  [ShoppingCart, "Mais clareza para comprar e vender", "Consulte o estoque e acompanhe as compras para orientar reposições e negociações com informações do negócio."],
  [PiggyBank, "Mais controle sobre o dinheiro da empresa", "Acompanhe vencimentos, recebimentos e movimentações de caixa para planejar os próximos compromissos."],
];
const testimonials: [string, string, string, string][] = [
  ["Luciano Capelari", "Distribuidora Soppell", "O Mercúrio nos ajuda no controle de matéria-prima, pedidos e logística. Utilizamos em toda a operação há 3 anos e a assistência é nota 10!", avLuciano.url],
  ["Luzia Tomasini", "Distribuidora Coisa Boa", "Nosso trabalho depende de processos rápidos e o Mercúrio consegue atender nossas necessidades de forma exemplar.", avLuzia.url],
  ["Morgana Colombo", "Morga Modas", "Utilizamos o Mercúrio há cerca de 10 anos. O sistema evolui constantemente e a integração com o e-commerce facilita muito nossa operação.", avMorgana.url],
  ["Gerente", "Supermercados Lisot", "O Mercúrio é prático, rápido e funciona muito bem. Estamos muito satisfeitos e recomendamos para qualquer empresa.", avGerente.url],
];

function Index() {
  return (
    <main className="overflow-x-hidden bg-background text-foreground">
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
          title="Google Tag Manager"
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>
      {/* HERO */}
      <section className="relative bg-hero hero-cut pb-56 text-primary-foreground md:pb-72">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[640px] w-[640px] animate-spin-slow rounded-full border-[60px] border-primary-foreground/5" />
        <div className="pointer-events-none absolute -left-32 top-40 h-80 w-80 animate-drift rounded-full bg-cyan/20 blur-3xl" />
        <header className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <img src={logo.url} alt="Mercúrio" className="h-12 w-auto" />
          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#problema" className="hover:text-sun">Desafios</a>
            <a href="#solucao" className="hover:text-sun">Solução</a>
            <a href="#beneficios" className="hover:text-sun">Benefícios</a>
            <a href="#depoimentos" className="hover:text-sun">Depoimentos</a>
          </nav>
          <a href="#teste" className="rounded-full bg-sun px-6 py-2.5 text-xs font-bold uppercase text-sun-foreground transition hover:brightness-105">Teste grátis</a>
        </header>
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pt-10 md:grid-cols-2 md:pt-16">
          <Reveal variant="left">
            <h1 className="text-3xl font-bold leading-tight md:text-5xl">Dono de distribuidora: aumente suas vendas com mais agilidade e tenha controle do estoque ao financeiro.</h1>
            <p className="mt-6 text-lg text-primary-foreground/90">O Mercúrio ERP conecta pedidos, estoque, emissão de notas e financeiro para sua equipe trabalhar com informações organizadas e menos controles manuais.</p>
            <div className="mt-10"><CTA /></div>
          </Reveal>
          <Reveal variant="right" delay={200}>
            <img src={devices.url} alt="Mercúrio ERP em computador, celular e maquininha" className="mx-auto w-full max-w-xl animate-floaty drop-shadow-2xl" />
          </Reveal>
        </div>
      </section>
      <div className="relative z-10 mx-auto -mt-48 max-w-4xl px-6 md:-mt-60">
        <Reveal variant="zoom"><img src={vendas.url} alt="Tela de vendas do Mercúrio" className="w-full rounded-xl shadow-card" /></Reveal>
      </div>

      {/* PROBLEMA */}
      <section id="problema" className="mx-auto max-w-7xl px-6 py-24 text-center">
        <Reveal>
          <Eyebrow>O desafio</Eyebrow>
          <h2 className="mx-auto max-w-4xl text-3xl font-bold leading-tight md:text-[2.6rem]">Sua distribuidora não consegue crescer mais porque o retrabalho sempre acompanha o crescimento!</h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">Quando vendas, estoque e financeiro trabalham com informações separadas, acompanhar a operação exige mais conferências e decisões acabam dependendo de você.</p>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {problems.map(([I, t, d], i) => (
            <Reveal key={t} delay={i * 120}>
              <div className="icon-hover group h-full rounded-2xl border-2 border-primary-deep bg-background p-7 transition duration-300 hover:-translate-y-2 hover:shadow-card">
                <IconBlob icon={I} delay={i * 700} />
                <h3 className="mt-6 text-lg font-bold text-primary-deep">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SOLUÇÃO */}
      <section id="solucao" className="relative bg-muted py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="text-center">
            <Eyebrow>Funcionalidades</Eyebrow>
            <h2 className="mx-auto max-w-4xl text-3xl font-bold leading-tight md:text-[2.6rem]">Conecte a operação da sua distribuidora com o Mercúrio.</h2>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">Reúna as informações que sua equipe precisa para vender, faturar, organizar entregas e acompanhar o financeiro em um sistema de gestão.</p>
          </Reveal>
          <div className="mt-20 space-y-28">
            {solutions.map(([I, t, d, img], i) => (
              <div key={t} className={`grid items-center gap-12 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                <Reveal variant={i % 2 ? "right" : "left"} className="relative">
                  <div className="absolute -left-10 -top-10 -z-0 h-72 w-80 animate-morph bg-secondary" />
                  <div className="relative icon-hover">
                    <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan text-primary-foreground shadow-card"><I className="h-7 w-7 animate-wiggle" /></div>
                    <h3 className="text-2xl font-bold text-cyan md:text-3xl">{t}</h3>
                    <p className="mt-5 text-lg leading-relaxed text-foreground/80">{d}</p>
                    <a href="#teste" className="mt-8 inline-flex rounded-lg bg-cyan px-8 py-3 font-semibold text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-card">Teste 7 dias grátis!</a>
                  </div>
                </Reveal>
                <Reveal variant={i % 2 ? "left" : "right"} delay={150} className="relative">
                  <div className="absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-secondary" />
                  <img src={img} alt={t} className="relative w-full" />
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFÍCIOS - faixa azul */}
      <section id="beneficios" className="relative overflow-hidden bg-band py-28 text-primary-foreground">
        {[["left-[12%] top-20", 0], ["left-[40%] bottom-24", 2], ["right-[8%] top-1/3", 4], ["left-[3%] bottom-10", 6]].map(([pos, d]) => (
          <span key={pos as string} className={`absolute h-3 w-3 animate-drift rounded-full bg-primary-foreground/60 ${pos}`} style={{ animationDelay: `${d}s` }} />
        ))}
        <div className="relative mx-auto max-w-7xl px-6">
          <Reveal className="max-w-3xl">
            <Eyebrow light>Benefícios</Eyebrow>
            <h2 className="text-3xl font-bold leading-tight md:text-5xl">Mais agilidade para a equipe. Mais controle para o dono da distribuidora.</h2>
            <p className="mt-6 text-lg text-primary-foreground/85">Com os processos conectados, sua empresa reduz a dependência de controles paralelos e ganha uma rotina mais organizada.</p>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {benefits.map(([I, t, d], i) => (
              <Reveal key={t} delay={i * 120}>
                <div className="icon-hover h-full rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-8 backdrop-blur transition hover:-translate-y-2 hover:bg-primary-foreground/15">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-background text-primary shadow-card"><I className="h-8 w-8 animate-wiggle" /></div>
                  <h3 className="mt-6 text-xl font-bold">{t}</h3>
                  <p className="mt-3 leading-relaxed text-primary-foreground/80">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* APP OFFLINE */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <Reveal variant="left" className="relative">
          <div className="absolute inset-10 animate-morph bg-secondary" />
          <img src={phone.url} alt="Aplicativo de vendas Mercúrio" className="relative mx-auto w-4/5 animate-floaty" />
        </Reveal>
        <Reveal variant="right" delay={150}>
          <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-sun text-sun-foreground shadow-sun"><WifiOff className="h-7 w-7 animate-wiggle" /></div>
          <h2 className="text-3xl font-bold leading-tight md:text-[2.6rem]">Vendas externas mesmo sem internet</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">Com o aplicativo de vendas opcional, sua equipe registra pedidos ou vendas a pronta entrega mesmo sem conexão. Mais autonomia para atender clientes na rua.</p>
          <img src={app.url} alt="Telas do aplicativo de vendas" className="mt-8 w-full rounded-xl" />
        </Reveal>
      </section>

      {/* DEPOIMENTOS */}
      <section id="depoimentos" className="bg-muted py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="text-center">
            <Eyebrow>Depoimentos</Eyebrow>
            <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight md:text-[2.6rem]">Depoimentos de clientes que utilizam o Mercúrio ERP</h2>
          </Reveal>
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {testimonials.map(([n, c, q, a], i) => (
              <Reveal key={n} delay={i * 100} variant="zoom">
                <figure className="relative h-full rounded-3xl bg-background p-8 shadow-card transition hover:-translate-y-1">
                  <Quote className="absolute right-8 top-8 h-10 w-10 animate-floaty text-secondary" />
                  <div className="flex items-center gap-4">
                    <img src={a} alt={n} className="h-14 w-14 rounded-full object-cover ring-4 ring-secondary" />
                    <div>
                      <p className="font-bold text-foreground">{n}</p>
                      <p className="text-sm font-medium text-cyan">{c}</p>
                    </div>
                  </div>
                  <blockquote className="mt-6 leading-relaxed text-foreground/80">“{q}”</blockquote>
                  <div className="mt-5 flex gap-1 text-sun">{Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}</div>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FECHAMENTO */}
      <section id="teste" className="relative overflow-hidden bg-hero py-24 text-primary-foreground">
        <div className="pointer-events-none absolute -left-40 -bottom-40 h-[560px] w-[560px] animate-spin-slow rounded-full border-[50px] border-primary-foreground/5" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
          <Reveal variant="left">
            <h2 className="text-3xl font-bold leading-tight md:text-5xl">Tire sua distribuidora dos controles espalhados e ganhe mais clareza para crescer.</h2>
            <p className="mt-6 text-lg text-primary-foreground/90">Preencha os dados abaixo para começar seu teste grátis e conhecer como o Mercúrio pode organizar as vendas, o estoque e o financeiro da sua empresa.</p>
            <div className="relative mt-10 hidden md:block">
              <img src={handshake.url} alt="" className="w-3/4 animate-floaty" />
            </div>
          </Reveal>
          <Reveal variant="right" delay={150}>
            <div className="rounded-3xl bg-background p-8 text-foreground shadow-card md:p-10">
              <TrialForm />
              <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground"><Check className="h-4 w-4 text-primary" /> 7 dias grátis</p>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="bg-primary-deep py-10 text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
          <img src={logo.url} alt="Mercúrio" className="h-10 w-auto" />
          <p className="text-sm text-primary-foreground/70">© {new Date().getFullYear()} Mercúrio ERP. Todos os direitos reservados.</p>
        </div>
      </footer>
    </main>
  );
}
