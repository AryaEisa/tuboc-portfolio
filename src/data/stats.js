// Centralized, source-driven data for TUBOC (källkritiskt och spårbart)
export const stats = {

  // === PROBLEM SECTION (two parallel problems) ===
  unemployedAcademics: {
    title: "Högutbildade utan rätt jobb",
    points: [
      {
        text: "≈104 500 arbetslösa akademiker (inskrivna på Arbetsförmedlingen)",
        value: 104500,
        unit: "personer",
        timePeriod: "2025-07",
        sourceRef: "SACO_2025_REPORT"
      },
      {
        text: "Arbetslöshetstal bland akademiker: 5% (juli 2025)",
        value: 5,
        unit: "procent",
        timePeriod: "2025-07",
        sourceRef: "SACO_2025_REPORT"
      },
      {
        text: "Ökning jämfört med juli 2023: ≈ +23 100 personer (≈ +1 procentenhet)",
        value: 23100,
        unit: "personer",
        timePeriod: "2023-07→2025-07",
        sourceRef: "SACO_2025_REPORT",
        notes: "Saco rapporterar både förändring i personer och procentenheter."
      }
    ],
    sourceLabel: "Källor: Saco (2025, baserat på Arbetsförmedlingen/SCB)",
    definitions: [
      {
        term: "Akademiker (Saco)",
        definition: "Personer med minst 2 års eftergymnasial utbildning (enligt Sacos rapport).",
        sourceRef: "SACO_2025_REPORT"
      },
      {
        term: "Arbetslös akademiker (Saco)",
        definition: "Akademiker inskrivna som arbetslösa hos Arbetsförmedlingen (rapporterad nivå för juli 2025).",
        sourceRef: "SACO_2025_REPORT"
      }
    ]
  },

  graduateEstablishment: {
    title: "Etablering efter examen (1-1,5 år)",
    points: [
      {
        text: "84% etablerade på arbetsmarknaden (examinerade 2019/20, uppföljning efter 1-1,5 år)",
        value: 84,
        unit: "procent",
        cohort: "2019/20",
        followUp: "1-1,5 år efter examen",
        sourceRef: "UKA_2023_REPORT"
      },
      {
        text: "8% osäker ställning",
        value: 8,
        unit: "procent",
        cohort: "2019/20",
        sourceRef: "UKA_2023_REPORT"
      },
      {
        text: "6% svag ställning",
        value: 6,
        unit: "procent",
        cohort: "2019/20",
        sourceRef: "UKA_2023_REPORT"
      },
      {
        text: "2% helt utanför arbetsmarknaden",
        value: 2,
        unit: "procent",
        cohort: "2019/20",
        sourceRef: "UKA_2023_REPORT"
      }
    ],
    sourceLabel: "Källa: UKÄ (rapport 2023)",
    notes:
      "UKÄs kategorier (etablerad/osäker/svag/utanför) är definierade i rapporten och bygger på registerdata om bl.a. inkomst och arbetslöshet."
  },

  failingStartups: {
    title: "Idéer och startups som dör i onödan",
    points: [
      {
        text: "Vanligaste orsak i CB Insights-sammanställning: 'No Market Need' (42%)",
        value: 42,
        unit: "procent",
        scope: "Globalt (101 startup post-mortems)",
        sourceRef: "CBINSIGHTS_2015_REPORT"
      },
      {
        text: "Kapital tar slut: 29%",
        value: 29,
        unit: "procent",
        scope: "Globalt (101 startup post-mortems)",
        sourceRef: "CBINSIGHTS_2015_REPORT"
      },
      {
        text: "Fel team / inte rätt team: 23%",
        value: 23,
        unit: "procent",
        scope: "Globalt (101 startup post-mortems)",
        sourceRef: "CBINSIGHTS_2015_REPORT"
      }
    ],
    sourceLabel: "Källa: CB Insights (analys av 101 post-mortems)",
    criticalNote:
      "CB Insights anger andelar av post-mortems där en orsak nämns. En startup kan ha flera orsaker, därför summerar procentsiffror inte till 100."
  },

  // === CHARTS (only source-backed series; no fabricated years) ===
  charts: {
    // 1) UKÄ distribution (most correct visualization)
    establishmentStacked: {
      label: "Etablering efter examen (UKÄ, examinerade 2019/20)",
      type: "bar_stacked",
      ariaLabel: "Stapeldiagram som visar andelar etablerade, osäker ställning, svag ställning och utanför arbetsmarknaden.",
      data: {
        labels: ["1-1,5 år efter examen"],
        datasets: [
          { label: "Etablerade", data: [84] },
          { label: "Osäker ställning", data: [8] },
          { label: "Svag ställning", data: [6] },
          { label: "Utanför arbetsmarknaden", data: [2] }
        ]
      },
      sourceRef: "UKA_2023_REPORT"
    },

    // 2) Saco comparison chart (two observed points only)
    academicsUnemployedComparison: {
      label: "Arbetslösa akademiker (Saco: juli 2023 vs juli 2025)",
      type: "bar",
      ariaLabel: "Stapeldiagram som jämför antal arbetslösa akademiker juli 2023 och juli 2025.",
      data: {
        labels: ["Juli 2023", "Juli 2025"],
        datasets: [
          {
            label: "Arbetslösa akademiker",
            data: [
              81400,  // 104 500 - 23 100 (Saco anger ökningen i personer)
              104500
            ]
          }
        ]
      },
      computedValues: {
        july2023Approx: {
          value: 81400,
          method: "Derived from Saco: July 2025 level minus reported increase vs July 2023 (23 100).",
          precision: "approx",
          sourceRef: "SACO_2025_REPORT"
        }
      },
      notes:
        "Värdet för juli 2023 är beräknat från Sacos uppgift om ökning (+23 100) till juli 2025. Det är därför ungefärligt.",
      sourceRef: "SACO_2025_REPORT"
    },

    // 3) CB Insights simplified donut (method-correct)
    startupFailureReasons: {
      label: "Orsaker till startup-misslyckanden (CB Insights, 101 post-mortems)",
      type: "doughnut",
      ariaLabel: "Doughnutdiagram som visar vanliga orsaker till startup-misslyckanden enligt CB Insights.",
      data: {
        labels: ["Ingen marknadsbehov", "Finansiering tar slut", "Fel team", "Övrigt (inte visualiserat som 'resterande')"],
        datasets: [
          {
            label: "Andel av post-mortems där orsaken nämns (%)",
            data: [42, 29, 23, 0]
          }
        ]
      },
      notes:
        "Procentsiffrorna kan överlappa (samma startup kan ha flera orsaker). Därför visas 'Övrigt' inte som restpost.",
      sourceRef: "CBINSIGHTS_2015_REPORT"
    }
  },

  // === SOLUTION / FEATURES ===
  solutions: [
    {
      id: 1,
      title: "Verifierade profiler",
      description: "Alla användare ansöker och granskas innan de får tillgång till plattformen."
    },
    {
      id: 2,
      title: "Granskade projekt",
      description: "Endast seriösa idéer och startups släpps in, med tydliga behov och förväntningar."
    },
    {
      id: 3,
      title: "Behovsdriven matchning",
      description: "Matchning sker utifrån faktisk kompetens, roll, engagemang och projektfas."
    },
    {
      id: 4,
      title: "Meriter & resurser",
      description: "Tillgång till mallar, utbildningar, verktyg och rätt aktörer för nästa steg."
    }
  ],

  // === DISCLAIMERS (källkritiska, neutrala) ===
  chartNote:
    "Siffror Siffrorna är hämtade från olika rapporter och kan variera mellan källor. När startups misslyckas finns det ofta flera orsaker samtidigt.",

  // === SOURCES (explicit, for UI footnotes / tooltips) ===
  sources: {
    SACO_2025_REPORT: {
      name: "Saco - Över 100 000 arbetslösa akademiker (rapport)",
      datePublished: "2025-09-12",
      scope: "Sverige, juli 2025 (inskrivna hos Arbetsförmedlingen)",
      url: "https://www.saco.se/contentassets/a127f8576f9a4598b1ba62279526380b/over-100-000-arbetslosa-akademiker---en-rapport-om-lagkonjunkturens-effekter.pdf"
    },
    UKA_2023_REPORT: {
      name: "UKÄ - Etablering på arbetsmarknaden efter studier i högskolan (rapport)",
      datePublished: "2023-12-19",
      scope: "Sverige, examinerade 2019/20, uppföljning 1-1,5 år",
      url: "https://www.uka.se/download/18.44865ea18c38c0aae968cbd/1702975618181/Rapport%20Etablering%20p%C3%A5%20arbetsmarknaden%20efter%20studier%20i%20h%C3%B6gskolan.pdf"
    },
    CBINSIGHTS_2015_REPORT: {
      name: "CB Insights - The Top 20 Reasons Startups Fail",
      datePublished: "2015",
      scope: "Globalt, analys av 101 startup failure post-mortems",
      url: "https://s3-us-west-2.amazonaws.com/cbi-content/research-reports/The-20-Reasons-Startups-Fail.pdf",
      methodologyNote:
        "Procentsiffror avser andel post-mortems där orsaken nämns; flera orsaker kan anges per startup."
    }
  }
};
