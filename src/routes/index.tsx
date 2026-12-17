import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, type MouseEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { Brain, Check, ShieldCheck, Copyright } from "lucide-react";

import produtoPrincipalMockup from "@/assets/mockup-psicofarmacos-3d-multiformato.webp";
import produtoPrincipalAvif from "@/assets/mockup-psicofarmacos-3d-multiformato.avif";
import heroMockupAvif from "@/assets/mockup-psicofarmacos-bundle-aprovado-20261104.avif";
import heroMockupWebp from "@/assets/mockup-psicofarmacos-bundle-aprovado-20261104.webp";
import heroMockupMobileAvif from "@/assets/mockup-psicofarmacos-bundle-mobile-400.avif";
import heroMockupMobileWebp from "@/assets/mockup-psicofarmacos-bundle-mobile-400.webp";
import mapa01 from "@/assets/mapa-01.jpg";
import mapa02 from "@/assets/mapa-02.jpg";
import mapa03 from "@/assets/mapa-03.jpg";
import mapa04 from "@/assets/mapa-04.jpg";
import mapa05 from "@/assets/mapa-05.jpg";
import mapa06 from "@/assets/mapa-06.jpg";
import bonus01Mockup from "@/assets/guia-neon-neurotransmissores.webp";
import bonus02Mockup from "@/assets/guia-neon-psicofarmacos-receptores.webp";
import bonus03Mockup from "@/assets/guia-neon-psicofarmacos-preventivos.webp";
import bonus04Mockup from "@/assets/poster-neon-psicofarmacos.webp";
import bonus05Mockup from "@/assets/audioacademy-psico-bonus-05.avif";
import garantia from "@/assets/garantia-14.webp";
import bibliotecaMockupAvif from "@/assets/mockup-biblioteca-multidispositivo.avif";
import bibliotecaMockupWebp from "@/assets/mockup-biblioteca-multidispositivo.webp";
import mapaBuspirona from "@/assets/buspirona_mapa_visual_da_ansiedade.webp";
import mapaEscitalopram from "@/assets/escitalopram_mapa_visual_da_serotonina.webp";
import mapaFluoxetina from "@/assets/fluoxetina_mapa_visual_da_sinapse.webp";
import mapaCitalopram from "@/assets/mapa_neon_do_citalopram_e_serotonina.webp";
import mapaBupropiona from "@/assets/mapa_visual_da_bupropiona_nos_neuronios.webp";
import mapaCarbamazepina from "@/assets/mapa_visual_da_carbamazepina.webp";
import mapaDopamina from "@/assets/mapa_visual_da_dopamina.webp";
import mapaClonazepam from "@/assets/mapa_visual_do_clonazepam.webp";
import mapaBloqueioAlfa1 from "@/assets/bloqueio_alfa_1_e_hipotensao_ortostatica.webp";
import mapaBloqueioD2 from "@/assets/bloqueio_d2_e_efeitos_extrapiramidais.webp";
import mapaBuspironaAvif from "@/assets/buspirona_mapa_visual_da_ansiedade-240.avif";
import mapaEscitalopramAvif from "@/assets/escitalopram_mapa_visual_da_serotonina-240.avif";
import mapaFluoxetinaAvif from "@/assets/fluoxetina_mapa_visual_da_sinapse-240.avif";
import mapaCitalopramAvif from "@/assets/mapa_neon_do_citalopram_e_serotonina-240.avif";
import mapaBupropionaAvif from "@/assets/mapa_visual_da_bupropiona_nos_neuronios-240.avif";
import mapaCarbamazepinaAvif from "@/assets/mapa_visual_da_carbamazepina-240.avif";
import mapaDopaminaAvif from "@/assets/mapa_visual_da_dopamina-240.avif";
import mapaClonazepamAvif from "@/assets/mapa_visual_do_clonazepam-240.avif";
import mapaBloqueioAlfa1Avif from "@/assets/bloqueio_alfa_1_e_hipotensao_ortostatica-240.avif";
import mapaBloqueioD2Avif from "@/assets/bloqueio_d2_e_efeitos_extrapiramidais-240.avif";

const LazyTestimonials = lazy(() =>
  import("@/components/Testimonials").then((module) => ({ default: module.Testimonials })),
);
const LazyStudyComparison = lazy(() =>
  import("@/components/StudyComparison").then((module) => ({ default: module.StudyComparison })),
);

const mobileHeroMedia = "(max-width: 39.999rem)";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Psicofármacos por Dentro | 60 Mapas Visuais de Psicofarmacologia" },
      {
        name: "description",
        content:
          "60 mapas visuais de psicofarmacologia para entender mecanismos de ação, receptores e neurotransmissores dos principais medicamentos. Acesso imediato por R$ 9,90.",
      },
      { property: "og:title", content: "Psicofármacos por Dentro | 60 Mapas Visuais" },
      {
        property: "og:description",
        content:
          "Entenda o que cada psicofármaco faz no cérebro com 60 mapas visuais de consulta rápida. Acesso imediato no celular, tablet ou computador.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preload", as: "image", type: "image/avif", href: heroMockupMobileAvif, media: mobileHeroMedia, fetchPriority: "high" },
      { rel: "preload", as: "image", type: "image/avif", href: heroMockupAvif, media: "(min-width: 40rem)", fetchPriority: "high" },
    ],
  }),
  component: Index,
});

const CTA_HREF = "#planos";
const CHECKOUT_BASICO = "https://app.zuptos.com.br/checkout/c5206cde71eadc83";
const CHECKOUT_PRO = "https://app.zuptos.com.br/checkout/ca106b3ab212a766";
const CHECKOUT_PRO_PROMO = "https://app.zuptos.com.br/checkout/9ccf98ec57105650";
const PRECO_PRO = "R$ 24,90";
const PRECO_PRO_PROMO = "R$ 17,90";
const heroProduto = produtoPrincipalMockup;

const MARKETING_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "utm_id",
  "campaign_id",
  "adset_id",
  "ad_id",
  "fbclid",
  "gclid",
  "ttclid",
  "msclkid",
] as const;

const socialProofEvents = [
  { name: "Mariana", city: "Belo Horizonte", plan: "Plano Completo" },
  { name: "Lucas", city: "Curitiba", plan: "Plano Básico" },
  { name: "Ana Paula", city: "Recife", plan: "Plano Completo" },
  { name: "Rafael", city: "Campinas", plan: "Plano Completo" },
  { name: "Bianca", city: "São Paulo", plan: "Plano Básico" },
  { name: "Camila", city: "Fortaleza", plan: "Plano Completo" },
  { name: "João Pedro", city: "Goiânia", plan: "Plano Completo" },
  { name: "Aline", city: "Porto Alegre", plan: "Plano Básico" },
] as const;

function DeferredMount({
  children,
  className,
  minHeight,
}: {
  children: ReactNode;
  className?: string;
  minHeight: number;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (mounted) return;

    const reveal = () => setMounted(true);

    if (!("IntersectionObserver" in window)) {
      reveal();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          reveal();
          observer.disconnect();
        }
      },
      { rootMargin: "1200px 0px" },
    );

    if (container.current) observer.observe(container.current);

    return () => observer.disconnect();
  }, [mounted]);

  return (
    <div ref={container} className={className} style={mounted ? undefined : { minHeight }}>
      {mounted ? <Suspense fallback={null}>{children}</Suspense> : null}
    </div>
  );
}

function Cta({
  label = "QUERO MEUS 60 MAPAS VISUAIS",
  href = CTA_HREF,
  onClick,
}: {
  label?: string;
  href?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const trackedHref = useMarketingHref(href);

  return (
    <a
      href={trackedHref}
      className="btn-cta"
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      onClick={(event) => {
        onClick?.(event);
      }}
    >
      {label}
    </a>
  );
}

function useMarketingHref(href: string) {
  const [trackedHref, setTrackedHref] = useState(href);

  useEffect(() => {
    setTrackedHref(addMarketingParamsToHref(href));
  }, [href]);

  return trackedHref;
}

function addMarketingParamsToHref(href: string) {
  if (typeof window === "undefined" || !href.startsWith("http")) return href;

  const currentParams = new URLSearchParams(window.location.search);
  const url = new URL(href);

  for (const param of MARKETING_PARAMS) {
    const value = currentParams.get(param);
    if (value && !url.searchParams.has(param)) {
      url.searchParams.set(param, value);
    }
  }

  return window.psicoMeta?.checkoutUrl(url.toString()) ?? url.toString();
}

function BasicPlanDownsellPopup({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const promoCheckoutHref = useMarketingHref(CHECKOUT_PRO_PROMO);
  const basicCheckoutHref = useMarketingHref(CHECKOUT_BASICO);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-[oklch(0.08_0.035_259/0.82)] px-3 py-3 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="basic-downsell-title"
    >
      <div className="relative max-h-[calc(100dvh-1.5rem)] w-full max-w-md overflow-y-auto rounded-2xl border border-primary/30 bg-card shadow-[0_24px_80px_-28px_color-mix(in_oklab,var(--sinapse)_70%,transparent)]">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/70 text-lg leading-none text-muted-foreground backdrop-blur transition hover:text-foreground"
          aria-label="Fechar oferta"
        >
          ×
        </button>

        <div className="brand-tag px-5 py-3 text-center">
          <p className="font-display text-sm font-bold uppercase tracking-[0.08em]">
            Oferta liberada antes do checkout
          </p>
        </div>

        <div className="p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">
            Upgrade estratégico
          </p>
          <h2 id="basic-downsell-title" className="mt-2 font-display text-3xl font-bold uppercase leading-none">
            Leve o Plano Pro com bônus por <span className="text-gradient">{PRECO_PRO_PROMO}</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Por só R$ 8,00 a mais que o Básico, leve os 60 mapas e 5 bônus para consultar
            neurotransmissores, receptores, monitorização, classes e revisar também por áudio.
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            {["60 mapas", "5 bônus", "Acesso imediato"].map((item) => (
              <div key={item} className="rounded-xl border border-border bg-background/35 px-2 py-3">
                <p className="text-xs font-semibold">{item}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-accent/35 bg-accent/10 p-3">
            <p className="text-sm">
              <span className="text-muted-foreground line-through">{PRECO_PRO}</span>{" "}
              <strong className="text-accent">hoje por {PRECO_PRO_PROMO}</strong>
            </p>
          </div>

          <div className="mt-5 space-y-3">
            <a
              href={promoCheckoutHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta"
            >
              PEGAR PLANO PRO POR {PRECO_PRO_PROMO}
            </a>
            <a
              href={basicCheckoutHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center rounded-full border border-border px-4 py-3 text-center text-sm font-semibold text-muted-foreground transition hover:border-primary/50 hover:text-foreground"
            >
              Não, continuar com o Plano Básico por R$ 9,90
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function Marquee({ imgs, reverse = false }: { imgs: [avif: string, webp: string][]; reverse?: boolean }) {
  const list = [...imgs, ...imgs];
  return (
    <div className="relative -mx-4 overflow-hidden py-1">
      <div
        className="marquee-track"
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        {list.map(([avif, webp], i) => (
          <picture className="contents" key={i}>
            <source type="image/avif" srcSet={avif} />
            <img
              src={webp}
              alt="Exemplo de mapa visual de psicofarmacologia"
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              width={475}
              height={672}
              className="h-56 w-auto shrink-0 rounded-xl border border-border object-cover shadow-lg"
            />
          </picture>
        ))}
      </div>
    </div>
  );
}

function UrgencyBanner() {
  const [dateStr, setDateStr] = useState<string | null>(null);

  useEffect(() => {
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, "0");
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    setDateStr(`${dd}/${mm}`);
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <div className="urgency-banner">
        <span className="urgency-dot" />
        <p className="urgency-text">
          <span className="urgency-label">OFERTA RELÂMPAGO</span>
          {" — "}
          <strong>10% de desconto</strong> só hoje
          {dateStr ? ` · ${dateStr}` : ""}
        </p>
      </div>
    </div>
  );
}

function SocialProofToast() {
  const [eventIndex, setEventIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const showToast = () => {
      setVisible(true);
      window.setTimeout(() => setVisible(false), 5200);
      setEventIndex((current) => (current + 1) % socialProofEvents.length);
    };

    const initialTimer = window.setTimeout(showToast, 7000);
    const interval = window.setInterval(showToast, 24000);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, []);

  const event = socialProofEvents[eventIndex];

  return (
    <div
      aria-live="polite"
      className={`fixed bottom-4 left-3 right-3 z-40 mx-auto max-w-sm transition-all duration-500 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <div className="rounded-xl border border-primary/30 bg-card/95 px-4 py-3 shadow-[var(--shadow-neural)] backdrop-blur">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[image:var(--gradient-neon)] text-sm font-bold text-[oklch(0.15_0.04_259)]">
            ✓
          </span>
          <p className="text-sm leading-snug text-foreground">
            <strong>{event.name}</strong>, de {event.city}, acabou de comprar o{" "}
            <strong className="text-primary">{event.plan}</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}

const temas = [
  ["Veja o mecanismo", "Do medicamento ao alvo, ao receptor e ao efeito, em um caminho visual."],
  ["Compare as diferenças", "Classes e moléculas lado a lado, com painéis “Não Confunda”."],
  ["Leve para a sua rotina", "Consulte no celular ou tablet e imprima para estudar no papel."],
];

const idealPara = [
  "Estuda ou atua em Psicologia, Medicina, Enfermagem, Farmácia ou outra área da saúde",
  "Quer revisar para provas sem reler capítulos inteiros",
  "Precisa responder com mais segurança no estágio",
  "Quer organizar classes, receptores e efeitos no lugar certo",
  "Tem pouco tempo e precisa estudar em blocos mais curtos",
  "Busca uma referência visual para consultar o ano inteiro",
  "Quer explicar mecanismos com clareza e sem enrolação",
] as const;

const bonusList = [
  [bonus01Mockup, "Guia Rápido de Neurotransmissores", "Serotonina, dopamina, noradrenalina, GABA e glutamato em consulta visual.", "R$ 37,00"],
  [bonus02Mockup, "Tabela Visual de Receptores e Alvos", "Uma visão prática de 5-HT, D2, H1, M1, GABA-A e outros alvos clínicos.", "R$ 29,00"],
  [bonus03Mockup, "Protocolos de Monitorização e Segurança", "QT, clozapina, lítio, interações e sinais de alerta para consulta rápida.", "R$ 27,00"],
  [bonus04Mockup, "Pôster Resumo dos Psicofármacos", "Uma visão geral das classes e alvos para deixar sempre à vista.", "R$ 24,00"],
  [bonus05Mockup, "AudioAcademy Psico — Audiobooks de Revisão", "Conteúdos em áudio para revisar psicofarmacologia de forma prática na rotina de estudos.", null],
];

const itensPrincipais = [
  "60 Mapas Visuais de Psicofarmacologia",
  "Fundamentos essenciais (receptores, recaptação, meia-vida)",
  "Antidepressivos: ISRS, IRSN, tricíclicos, IMAO e atípicos",
  "Ansiolíticos e hipnóticos (sistema GABAérgico)",
  "Antipsicóticos e seus principais alvos",
  "Estabilizadores do humor",
  "Psicoestimulantes",
  "Painéis “Não Confunda”",
  "Acesso ao material principal em formato digital",
];

const itensPlano = [
  "60 mapas visuais: todo o conteúdo principal apresentado acima",
  "Painéis “Não Confunda” para comparar mecanismos e classes",
  "Material digital para celular, tablet e computador, também imprimível",
];

const bonusBullets = bonusList.map(([, titulo]) => titulo);
const passos = [
  ["Clique no botão", ["Escolha o plano ideal", "Vá para o checkout seguro"]],
  ["Faça o pagamento", ["Pix, cartão ou boleto", "Confirmação automática"]],
  ["Receba no e-mail", ["Link de acesso imediato", "Sem espera e sem burocracia"]],
  ["Baixe e estude", ["Abra no celular, tablet ou PC", "Imprima se preferir"]],
];

const faq = [
  ["Preciso já saber farmacologia para aproveitar?", "Não. Os mapas começam pelos fundamentos (receptor, recaptação, meia-vida) e vão avançando por classe, então dá pra acompanhar mesmo se você está começando."],
  ["Isso substitui os livros e as aulas?", "Não substitui. O material é uma referência visual de consulta e revisão que faz o conteúdo das aulas finalmente fazer sentido na sua cabeça."],
  ["Psicofarmacologia é complexa demais, vou continuar decorando?", "A proposta é justamente o contrário: quando você vê o caminho medicamento → alvo → receptor → neurotransmissor → efeito, a associação acontece sozinha e sobra muito menos coisa pra decorar."],
  ["É material físico ou digital?", "É 100% digital, com acesso imediato. Os mapas também são imprimíveis, caso você goste de estudar no papel."],
  ["Em quanto tempo recebo o acesso?", "Na hora. Assim que o pagamento é confirmado, o link chega no seu e-mail."],
  ["Funciona no celular?", "Sim, foi pensado para leitura no celular, e também abre normalmente em tablet e computador."],
  ["Serve pra qual curso?", "Psicologia, Medicina, Farmácia, Enfermagem e demais áreas da saúde, além de profissionais que revisam psicofarmacologia."],
  ["Qual a diferença entre os planos?", `Os dois planos incluem os mesmos 60 mapas visuais e os painéis “Não Confunda”. O Plano Pro (Completo) acrescenta os 5 bônus: ${bonusBullets.slice(0, -1).join("; ")} e ${bonusBullets.at(-1)}. O Plano Básico não inclui esses bônus.`],
  ["O material ensina a prescrever ou ajustar medicação?", "Não. O conteúdo é educacional, voltado ao estudo e à consulta, e não orienta prescrição, escolha, início, suspensão ou ajuste individual de medicamentos."],
  ["E se eu não gostar?", "Você tem 14 dias, a partir da compra, para conhecer o material e avaliar se ele faz sentido para seus estudos. Se não ficar satisfeito, solicite o reembolso pelo e-mail suporte@escoladapsico.com.br dentro desse prazo. Devolvemos 100% do valor pago."],
];

function Index() {
  const [open, setOpen] = useState<number | null>(0);
  const [showBasicOffer, setShowBasicOffer] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    // Keep offscreen animations from repainting the rest of the sales page.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        (entry.target as HTMLElement).style.animationPlayState = entry.isIntersecting
          ? "running"
          : "paused";
      }
    }, { rootMargin: "100px" });
    const animatedElements = document.querySelectorAll<HTMLElement>(".marquee-track, .btn-cta");
    animatedElements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      animatedElements.forEach((element) => element.style.removeProperty("animation-play-state"));
    };
  }, []);

  return (
    <>
      <UrgencyBanner />
      <SocialProofToast />
      <BasicPlanDownsellPopup open={showBasicOffer} onClose={() => setShowBasicOffer(false)} />
      <main className="sales-page w-full pt-12">
        {/* DOBRA 1 — PROMESSA */}
      <section className="sales-section theme-dark sales-hero text-center">
        <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.22em] text-primary shadow-[0_0_24px_color-mix(in_srgb,var(--primary)_25%,transparent)]">
          <Brain size={15} strokeWidth={2} aria-hidden="true" />
          Psicofármacos por Dentro
        </p>
        <h1 className="hero-headline mt-3 font-bold uppercase">
          <span className="hero-headline-accent">Mais de 60 mapas visuais</span> para entender o que os{" "}
          <span className="text-[var(--brand-amber)]">psicofármacos</span>{" "}
          <span className="hero-headline-path">fazem no cérebro</span>.
        </h1>
        <p className="mx-auto mt-3 max-w-[22rem] text-[0.9rem] font-medium leading-snug text-[var(--brand-peach)]">
          Do receptor ao efeito: diferencie cada remédio para estudar, revisar e consultar na
          faculdade, no estágio e na rotina profissional.
        </p>
        <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-[image:var(--gradient-neon)]" />
        <picture className="contents">
        <source media={mobileHeroMedia} srcSet={heroMockupMobileAvif} type="image/avif" />
        <source srcSet={heroMockupAvif} type="image/avif" />
        <source media={mobileHeroMedia} srcSet={heroMockupMobileWebp} type="image/webp" />
        <img
          src={heroMockupWebp}
          alt="Mockup do material digital Psicofármacos por Dentro com celular, bônus e mapas visuais"
          width={768}
          height={768}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="mx-auto mt-4 w-full max-w-[320px] sm:max-w-sm"
        />
        </picture>
        <p className="hero-subheadline mt-2 text-[0.95rem] leading-relaxed">
          Em vez de páginas de texto, cada medicamento vira um caminho visual:{" "}
          <strong className="font-semibold">
            remédio → alvo → receptor → neurotransmissor → efeito
          </strong>
          . Você abre o mapa, olha e entende.
        </p>
        <div className="mt-6">
          <Cta />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          🔒 Acesso imediato no celular, tablet ou computador
        </p>
      </section>

      {/* DOBRA 2 — TEMAS */}
      <section className="sales-section theme-light tone-ice">
        <h2 className="text-center text-2xl font-bold uppercase">
          O que você vai <span className="text-gradient">encontrar</span>
        </h2>
        <div className="mt-5 space-y-3">
          <Marquee imgs={[
            [mapaBuspironaAvif, mapaBuspirona],
            [mapaEscitalopramAvif, mapaEscitalopram],
            [mapaFluoxetinaAvif, mapaFluoxetina],
            [mapaCitalopramAvif, mapaCitalopram],
            [mapaBupropionaAvif, mapaBupropiona],
          ]} />
          <Marquee imgs={[
            [mapaCarbamazepinaAvif, mapaCarbamazepina],
            [mapaDopaminaAvif, mapaDopamina],
            [mapaClonazepamAvif, mapaClonazepam],
            [mapaBloqueioAlfa1Avif, mapaBloqueioAlfa1],
            [mapaBloqueioD2Avif, mapaBloqueioD2],
          ]} reverse />
        </div>
        <p className="mt-5 text-center text-sm text-muted-foreground">
          Veja como o conteúdo se transforma em uma consulta visual:
        </p>
        <div className="mt-5 grid grid-cols-1 gap-3">
          {temas.map(([t, d]) => (
            <div key={t} className="surface-card flex gap-3">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[image:var(--gradient-neon)]" />
              <div>
                <h3 className="text-base font-semibold">{t}</h3>
                <p className="text-sm text-muted-foreground">{d}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Cta label="QUERO ESTUDAR ASSIM" />
        </div>
      </section>

      {/* DOBRA 4 — DOR */}
      <section className="sales-section theme-light tone-white" aria-labelledby="study-format-heading">
        <div className="rounded-2xl bg-[image:var(--gradient-neon)] px-4 py-3 text-center">
          <p className="font-display text-lg font-bold uppercase text-[oklch(0.15_0.04_259)]">
            Você estuda, estuda… e continua misturando tudo
          </p>
        </div>
        <div className="mt-5 text-center">
          <h3 id="study-format-heading" className="text-xl font-bold uppercase">
            O problema não é você. É o <span className="text-gradient">formato</span>.
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Fluoxetina: o mesmo mecanismo em dois formatos.
          </p>
          <DeferredMount minHeight={720}>
            <LazyStudyComparison />
          </DeferredMount>
          <div className="mt-5">
            <Cta label="QUERO ESTUDAR COM OS MAPAS" />
          </div>
        </div>
      </section>

      {/* DOBRA 5 — DEPOIMENTOS */}
      <DeferredMount className="theme-dark deferred-testimonials" minHeight={900}>
        <LazyTestimonials />
      </DeferredMount>

      {/* DOBRA 6 — IDEAL PARA VOCÊ */}
      <section className="sales-section theme-light tone-ice ideal-section" aria-labelledby="benefits-heading">
        <div className="ideal-heading">
          <span className="ideal-eyebrow">Ideal para você</span>
          <h2 id="benefits-heading">
            Um material para quem precisa <span className="text-gradient">entender, comparar e revisar</span>
          </h2>
          <p>
            Transforme mecanismos, classes e receptores em uma revisão mais clara — na prova,
            no estágio ou na rotina.
          </p>
        </div>

        <ul className="ideal-list" aria-label="Para quem o material é indicado">
          {idealPara.map((item) => (
            <li key={item}>
              <span className="ideal-check" aria-hidden="true">
                <Check size={18} strokeWidth={2.75} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <figure className="ideal-product-visual">
          <picture>
            <source srcSet={bibliotecaMockupAvif} type="image/avif" />
            <img
              src={bibliotecaMockupWebp}
              alt="Apresentação ilustrativa do Psicofármacos por Dentro no tablet, computador e celular"
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              width={960}
              height={540}
            />
          </picture>
          <figcaption>Material digital para estudar no celular, tablet ou computador.</figcaption>
        </figure>
      </section>

      {/* DOBRA 7 — TUDO QUE VOCÊ RECEBE */}
      <section className="sales-section theme-light tone-white">
        <div className="surface-card">
          <span className="inline-block rounded-full border border-primary px-3 py-1 text-[0.65rem] font-semibold tracking-[0.2em] text-primary">
            ACESSO IMEDIATO
          </span>
          <picture className="contents">
          <source srcSet={produtoPrincipalAvif} type="image/avif" />
          <img
            src={heroProduto}
            alt="Tudo que você recebe no Psicofármacos por Dentro"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            width={1024}
            height={1024}
            className="mx-auto mt-3 w-64"
          />
          </picture>
          <h2 className="text-center text-xl font-bold uppercase">
            Tudo o que você vai <span className="text-gradient">receber</span>
          </h2>
          <ul className="mt-4 space-y-2">
            {itensPrincipais.map((i) => (
              <li key={i} className="flex gap-2 text-sm">
                <span className="text-primary">✔</span>
                <span>{i}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sales-section theme-light tone-ice" aria-labelledby="references-heading">
        <div className="surface-card">
          <h2 id="references-heading" className="text-lg font-bold uppercase">
            Referências por trás dos <span className="text-gradient">mapas</span>
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Os mapas foram elaborados e revisados com base em referências nacionais e internacionais
            de psicofarmacologia, como Stahl, Goodman &amp; Gilman, Katzung e Cordioli, além de fontes
            oficiais para a conferência de informações sobre medicamentos, receptores e segurança.
          </p>
          <details className="mt-3 border-t border-border pt-3">
            <summary className="cursor-pointer text-sm font-semibold text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
              Ver referências utilizadas na elaboração e revisão
            </summary>
            <div className="mt-4 space-y-4 text-xs leading-relaxed text-muted-foreground">
              <div>
                <h3 className="font-semibold text-foreground">Livros e diretrizes</h3>
                <ul className="mt-2 list-disc space-y-2 pl-4">
                  <li>Stahl, S. M. <cite>Stahl’s Essential Psychopharmacology: Neuroscientific Basis and Practical Applications.</cite> Cambridge University Press.</li>
                  <li>Brunton, L. L. et al. (orgs.). <cite>Goodman &amp; Gilman’s The Pharmacological Basis of Therapeutics.</cite> McGraw-Hill.</li>
                  <li>Katzung, B. G. <cite>Basic &amp; Clinical Pharmacology.</cite> McGraw-Hill / AMGH.</li>
                  <li>Schatzberg, A. F.; Nemeroff, C. B. (orgs.). <cite>The American Psychiatric Association Publishing Textbook of Psychopharmacology.</cite> APA Publishing.</li>
                  <li>Taylor, D. M.; Barnes, T. R. E.; Young, A. H. <cite>The Maudsley Prescribing Guidelines in Psychiatry.</cite> Wiley.</li>
                  <li>Cordioli, A. V. (org.). <cite>Psicofármacos: consulta rápida.</cite> Artmed.</li>
                  <li>Sadock, B. J.; Sadock, V. A.; Ruiz, P. <cite>Compêndio de Psiquiatria (Kaplan &amp; Sadock).</cite> Artmed.</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Fontes oficiais e bases de consulta</h3>
                <ul className="mt-2 list-disc space-y-2 pl-4">
                  <li>Anvisa — Bulário Eletrônico: indicações e advertências aprovadas no Brasil.</li>
                  <li>Ministério da Saúde — Formulário Terapêutico Nacional e Relação Nacional de Medicamentos Essenciais (RENAME).</li>
                  <li>IUPHAR/BPS Guide to Pharmacology e NIMH PDSP Ki Database — alvos farmacológicos e afinidade de receptores.</li>
                </ul>
              </div>
              <p>Conteúdo organizado para estudo e revisão visual. Não substitui as obras originais nem a avaliação clínica individual.</p>
            </div>
          </details>
        </div>
      </section>

      {/* DOBRA 8 — BÔNUS */}
      <section className="sales-section theme-light tone-white">
        <h2 className="text-center text-2xl font-bold uppercase">
          Bônus <span className="text-gradient">exclusivos</span>
        </h2>
        <p className="mt-3 text-center">
          <span className="brand-tag inline-block rounded-full px-4 py-1 text-xs font-semibold">
            5 BÔNUS INCLUSOS NO PLANO PRO
          </span>
        </p>
        {(() => {
          const [destImg, destTitulo, destDesc, destValor] = bonusList[0] ?? [];
          return (
            <div className="surface-card mx-auto mt-6 max-w-md overflow-hidden p-0 text-center">
              <div className="brand-tag px-4 py-2 text-[0.7rem] font-bold uppercase tracking-[0.2em]">
                ★ Bônus em destaque
              </div>
              <div className="p-4">
                <img
                  src={destImg as string}
                  alt={destTitulo as string}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  width={512}
                  height={512}
                  className="mx-auto aspect-square w-full max-w-[17rem] rounded-xl object-cover"
                />
                <span className="brand-tag mt-3 inline-block rounded-full px-3 py-1 text-[0.65rem] font-bold">
                  BÔNUS 1
                </span>
                <h3 className="mt-2 text-lg font-semibold">{destTitulo}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{destDesc}</p>
                <p className="mt-2 text-sm">
                  <span className="text-muted-foreground line-through">{destValor}</span>{" "}
                  <span className="font-display font-bold text-primary">GRÁTIS</span>
                </p>
              </div>
            </div>
          );
        })()}

        <p className="mt-6 text-center text-sm font-semibold text-primary">
          + {bonusList.length - 1} bônus também inclusos no Plano Pro
        </p>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          {bonusList.slice(1).map(([img, titulo, , valor], i) => (
            <div
              key={titulo as string}
              className="surface-card flex flex-col p-3 text-center"
            >
              <img
                src={img as string}
                alt={titulo as string}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
                width={512}
                height={512}
                className="mx-auto aspect-square w-full rounded-xl object-cover"
              />
              <span className="brand-tag mx-auto mt-2 inline-block rounded-full px-2.5 py-0.5 text-[0.6rem] font-bold">
                BÔNUS {i + 2}
              </span>
              <h3 className="mt-2 text-[0.8rem] font-semibold leading-snug">{titulo}</h3>
              <p className="mt-auto pt-2 text-xs">
                {valor ? (
                  <>
                    <span className="text-muted-foreground line-through">{valor}</span>{" "}
                    <span className="font-display font-bold text-primary">GRÁTIS</span>
                  </>
                ) : (
                  <span className="font-display font-bold text-primary">INCLUSO NO PRO</span>
                )}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* DOBRA 9 — PLANOS */}
      <section id="planos" className="sales-section theme-dark scroll-mt-6">
        <h2 className="text-center text-2xl font-bold uppercase">
          Condição especial <span className="text-gradient">por tempo limitado</span>
        </h2>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Escolha a opção ideal para você
        </p>

        {/* COMPLETO */}
        <div className="mt-6 rounded-2xl border-2 border-primary bg-card p-4 shadow-[var(--shadow-neural)]">
          <p className="text-center">
            <span className="brand-tag inline-block rounded-full px-4 py-1 text-xs font-bold tracking-wider">
              MAIS VENDIDO
            </span>
          </p>
          <h3 className="mt-3 font-display text-2xl font-bold uppercase">Plano Pro — Completo</h3>
          <p className="text-sm text-primary">60 mapas + todos os bônus</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Para quem quer ir além do mapa individual: entender os mecanismos, comparar alvos
            e revisar as principais classes com materiais que se complementam.
          </p>
          <picture className="contents">
          <source srcSet={produtoPrincipalAvif} type="image/avif" />
          <img
            src={heroProduto}
            alt="Plano completo do Psicofármacos por Dentro"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            width={1024}
            height={1024}
            className="mx-auto my-3 w-52"
          />
          </picture>
          <ul className="space-y-2">
            {itensPlano.map((i) => (
              <li key={i} className="flex gap-2 text-sm">
                <span className="text-primary">✔</span>
                <span>{i}</span>
              </li>
            ))}
            {bonusBullets.map((titulo) => (
              <li key={titulo} className="flex gap-2 text-sm">
                <span className="text-accent">🎁</span>
                <span className="font-semibold">{titulo}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-muted-foreground line-through">De R$ 79,90</p>
          <p className="font-display text-5xl font-bold text-gradient">{PRECO_PRO}</p>
          <p className="text-xs text-muted-foreground">Pagamento único • à vista</p>
          <div className="mt-4">
            <Cta
              label="QUERO O PLANO PRO COMPLETO"
              href={CHECKOUT_PRO}
            />
          </div>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs font-semibold text-muted-foreground">
            <ShieldCheck className="shrink-0 text-primary" size={16} strokeWidth={1.8} aria-hidden="true" />
            Garantia de 14 dias: não gostou, devolvemos 100%
          </p>
        </div>

        {/* BÁSICO */}
        <div className="surface-card mt-6">
          <h3 className="font-display text-xl font-bold uppercase">Plano Básico</h3>
          <p className="text-sm text-primary">Os 60 mapas visuais</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Para quem quer o material principal e começar a estudar hoje.
          </p>
          <ul className="mt-4 space-y-2">
            {itensPlano.map((i) => (
              <li key={i} className="flex gap-2 text-sm">
                <span className="text-primary">✔</span>
                <span>{i}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-muted-foreground line-through">De R$ 39,90</p>
          <p className="font-display text-4xl font-bold">R$ 9,90</p>
          <p className="text-xs text-muted-foreground">Pagamento único • à vista</p>
          <div className="mt-4">
            <Cta
              label="QUERO O PLANO BÁSICO"
              href={CHECKOUT_BASICO}
              onClick={(event) => {
                event.preventDefault();
                setShowBasicOffer(true);
              }}
            />
          </div>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs font-semibold text-muted-foreground">
            <ShieldCheck className="shrink-0 text-primary" size={16} strokeWidth={1.8} aria-hidden="true" />
            Garantia de 14 dias: não gostou, devolvemos 100%
          </p>
        </div>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          Menos que um lanche por um material que você vai consultar o curso inteiro. São 60 mapas
          prontos para resolver dúvidas que hoje custam horas de leitura.
        </p>
      </section>

      {/* DOBRA 10 — GARANTIA */}
      <section className="sales-section theme-light tone-white text-center">
        <img
          src={garantia}
          alt="Garantia de satisfação de 14 dias"
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          width={512}
          height={512}
          className="mx-auto w-40"
        />
        <h2 className="mt-2 text-2xl font-bold uppercase">
          Garantia de <span className="text-gradient">14 dias</span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Você tem 14 dias, a partir da compra, para baixar os mapas, explorar os conteúdos
          e experimentar o material nos seus estudos. Se não ficar satisfeito, peça o reembolso
          dentro desse prazo pelo e-mail de suporte e receba 100% do valor pago de volta.
        </p>
        <a href="mailto:suporte@escoladapsico.com.br" className="mt-2 inline-block break-all py-2 text-xs text-primary underline underline-offset-4">
          suporte@escoladapsico.com.br
        </a>
        <div className="mt-6 grid gap-3 text-left sm:grid-cols-2">
          <div className="surface-card flex items-start gap-3">
            <ShieldCheck className="mt-1 shrink-0 text-primary" size={28} strokeWidth={1.6} aria-hidden="true" />
            <div>
              <h3 className="text-base font-semibold">Compra segura</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Pagamento em ambiente protegido. Seus dados de pagamento são informados apenas
                na finalização da compra.
              </p>
            </div>
          </div>
          <div className="surface-card flex items-start gap-3">
            <Copyright className="mt-1 shrink-0 text-primary" size={28} strokeWidth={1.6} aria-hidden="true" />
            <div>
              <h3 className="text-base font-semibold">Conteúdo protegido</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Material protegido pela Lei de Direitos Autorais nº 9.610/1998.
                Uso pessoal para estudo e consulta.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DOBRA 11 — PASSO A PASSO */}
      <section className="sales-section theme-light tone-ice">
        <h2 className="text-center text-2xl font-bold uppercase">
          Como funciona o <span className="text-gradient">acesso</span>
        </h2>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Do clique ao primeiro mapa aberto em menos de 5 minutos
        </p>
        <div className="mt-5 space-y-3">
          {passos.map(([titulo, itens], i) => (
            <div key={titulo as string} className="surface-card flex gap-3">
              <span className="font-display text-3xl font-bold text-primary">{i + 1}</span>
              <div>
                <h3 className="text-base font-semibold">{titulo as string}</h3>
                <ul className="mt-1 space-y-1">
                  {(itens as string[]).map((it) => (
                    <li key={it} className="flex gap-2 text-xs text-muted-foreground">
                      <span className="text-primary">✔</span>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Cta label="QUERO ACESSO AGORA" />
        </div>
      </section>

      {/* DOBRA 12 — FAQ */}
      <section className="sales-section theme-light tone-ice">
        <h2 className="text-center text-2xl font-bold uppercase">
          Perguntas <span className="text-gradient">frequentes</span>
        </h2>
        <div className="mt-5 space-y-2">
          {faq.map(([p, r], i) => (
            <div key={p} className="overflow-hidden rounded-xl border border-border bg-card">
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold"
                aria-expanded={open === i}
              >
                {p}
                <span className="text-primary">{open === i ? "−" : "+"}</span>
              </button>
              {open === i && (
                <p className="animate-fade-in px-4 pb-4 text-sm text-muted-foreground">{r}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* DOBRA 13 — RODAPÉ */}
      <footer className="sales-footer theme-dark border-t border-border text-center text-[0.7rem] leading-relaxed text-muted-foreground">
        <p className="text-sm font-semibold text-foreground">Precisa de ajuda?</p>
        <a className="mt-1 inline-block break-all py-2 text-sm text-primary underline underline-offset-4" href="mailto:suporte@escoladapsico.com.br">
          suporte@escoladapsico.com.br
        </a>
        <nav aria-label="Informações legais" className="mb-5 mt-2 flex flex-wrap justify-center gap-x-5 gap-y-1 text-xs">
          <a className="inline-flex min-h-11 items-center underline underline-offset-4" href="/termos-de-uso.html">Termos de Uso</a>
          <a className="inline-flex min-h-11 items-center underline underline-offset-4" href="/politica-de-privacidade.html">Política de Privacidade</a>
        </nav>
        <p>© {new Date().getFullYear()} Psicofármacos por Dentro. Todos os direitos reservados.</p>
        <p className="mt-2">
          Este site não é afiliado ao Facebook, Instagram, Google ou a qualquer uma dessas empresas.
          Após sair dessas plataformas, a responsabilidade pelo conteúdo é exclusivamente nossa.
        </p>
        <p className="mt-2">
          Conteúdo protegido pela Lei de Direitos Autorais nº 9.610/1998. A reprodução, revenda ou
          compartilhamento não autorizado é proibido e sujeito às penalidades da lei.
        </p>
        <p className="mt-2">
          Conteúdo educacional que complementa o estudo. Não substitui avaliação clínica,
          supervisão profissional, livros ou manuais de referência. Não orienta prescrição, escolha, início, suspensão ou ajuste
          individual de medicamentos.
        </p>
      </footer>
    </main>
    </>
  );
}
