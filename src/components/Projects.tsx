import agrisenseParcelles from '../assets/case-studies/agrisense-parcelles.png'
import m2lEsxi from '../assets/case-studies/m2l-esxi.png'
import packprotoAr from '../assets/case-studies/packproto-ar.jpg'
import packagingOuestpackPlanche from '../assets/case-studies/packaging-ouestpack-planche.png'
import pamHeatmap from '../assets/case-studies/pam-heatmap.png'
import prdPoster from '../assets/case-studies/prd-poster.png'
import CaseStudyThumb from './CaseStudyThumb'
import Reveal from './Reveal'
import SectionHead from './SectionHead'

function CubeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2.5 20.5 7.25v9.5L12 21.5l-8.5-4.75v-9.5L12 2.5Z" />
      <path d="M12 12 20.5 7.25" />
      <path d="M12 12 3.5 7.25" />
      <path d="M12 12v9.5" />
    </svg>
  )
}

function SproutIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21v-8" />
      <path d="M12 13c0-4 3-7 8-7 0 4-3 7-8 7Z" />
      <path d="M12 17c0-3-2.5-5-6-5 0 3 2.5 5 6 5Z" />
    </svg>
  )
}

function ChatIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />
      <line x1="8" y1="10" x2="8.01" y2="10" />
      <line x1="12" y1="10" x2="12.01" y2="10" />
      <line x1="16" y1="10" x2="16.01" y2="10" />
    </svg>
  )
}

function CpuIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <rect x="10" y="10" width="4" height="4" />
      <path d="M9 2v2m6-2v2M9 20v2m6-2v2M2 9h2m-2 6h2m16-6h2m-2 6h2" />
    </svg>
  )
}

function WorkflowIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="6" height="6" rx="1.5" />
      <rect x="15" y="15" width="6" height="6" rx="1.5" />
      <path d="M9 6h4a2 2 0 0 1 2 2v7" />
      <path d="M15 18h-2a2 2 0 0 1-2-2V9" />
    </svg>
  )
}

function GaugeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 15l4.5-4.5" />
      <path d="M4 15a8 8 0 1 1 16 0" />
      <circle cx="12" cy="15" r="1.5" />
    </svg>
  )
}

function ActivityIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="3 12 7 12 10 5 14 19 17 12 21 12" />
    </svg>
  )
}

function ServerIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="6" rx="1.5" />
      <rect x="3" y="14" width="18" height="6" rx="1.5" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
      <line x1="7" y1="17" x2="7.01" y2="17" />
    </svg>
  )
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}

interface Project {
  title: string
  category: string
  description: string
  result: string
  tags: string[]
  icon: (props: { className?: string }) => React.JSX.Element
  caseStudy?: string
  image?: string
}

const PROJECTS: Project[] = [
  {
    title: 'Packaging IA',
    category: 'IA générative · 3D · Web',
    description:
      "Pipeline local complet (ComfyUI, Hunyuan3D-2, Blender, MiniMax H3) : packshots 2D par grille, texturation 3D déterministe par projection 4 vues, vidéo produit et famille de 6 formats Ouest Pack, prolongés par un site produit 3D en three.js.",
    result:
      'Modèle GLB packaging-grade (texte net au pixel) ; 6 formats Ouest Pack validés et exposés en 3D sur un site three.js.',
    tags: ['ComfyUI', 'Python', 'Blender', 'glTF', 'three.js', 'CUDA', 'Hunyuan3D-2', 'MiniMax H3'],
    icon: CubeIcon,
    caseStudy: '#/packaging-ai',
    image: packagingOuestpackPlanche,
  },
  {
    title: 'AgriSense',
    category: 'C · SIG · Télédétection',
    description:
      "Application de bureau en C11 (SDL2, interface dessinée à la main) qui mesure le NDVI de chaque parcelle à partir de Sentinel-2, en déduit des zones de vigueur et une tendance sur douze mois — hors ligne d'abord, aucune donnée ne quitte le PC.",
    result:
      'NDVI validé contre QGIS à 5,7·10⁻⁸ près sur 40 950 pixels ; zones de vigueur reconnues sur le terrain.',
    tags: ['C', 'SDL2', 'Sentinel-2', 'NDVI', 'GeoTIFF', 'CMake', 'GitHub Actions', 'Android'],
    icon: SproutIcon,
    caseStudy: '#/agrisense',
    image: agrisenseParcelles,
  },
  {
    title: 'Packproto',
    category: 'Agents IA · 3D · RGPD',
    description:
      "Service sur WhatsApp où des agents IA transforment le plan de découpe d'un emballage en rendus réalistes et en modèle 3D manipulable dans le navigateur. Projet porté de bout en bout : arbitrages, garde-fous et recette ; intégration réalisée par des agents OpenClaw.",
    result:
      'Parcours complet testé de bout en bout et service en ligne : trois vues et un modèle GLB en environ 100 s, environ 140 variantes 3D par sachet.',
    tags: ['Agents IA', 'OpenClaw', 'TypeScript', 'WhatsApp Business', 'Blender', 'glTF', 'FLUX', 'PHP'],
    icon: ChatIcon,
    caseStudy: '#/packproto',
    image: packprotoAr,
  },
  {
    title: 'ECAMBOT',
    category: 'Robotique & vision',
    description:
      "Développement d'un robot autonome avec algorithme de planification de trajectoire et collecte de métriques capteurs en temps réel.",
    result: 'Navigation autonome avec traitement des capteurs en temps réel.',
    tags: ['Python', 'OpenCV', 'Arduino', 'I2C', 'Dijkstra'],
    icon: CpuIcon,
  },
  {
    title: 'PRD',
    category: 'IA Agents',
    description:
      "Conception d'un workflow d'orchestration d'agents IA pour l'extraction de données financières et la génération de rapports conformes AMF.",
    result: 'Génération complète d\u2019un rapport en 3–4 min, contre plusieurs heures manuelles.',
    tags: ['n8n', 'Docker', 'Mistral AI', 'OCR', 'IA Agents', 'HTML Generation'],
    icon: WorkflowIcon,
    caseStudy: '#/prd',
    image: prdPoster,
  },
  {
    title: 'Centreon',
    category: 'Monitoring & infra',
    description:
      "Installation et configuration de l'outil de supervision Centreon pour le monitoring d'un réseau virtuel, collecte de métriques et analyse de performance via dashboard.",
    result: 'Supervision complète d\u2019un réseau virtuel avec dashboards.',
    tags: ['Centreon', 'Docker', 'Kubernetes', 'Rainmeter'],
    icon: GaugeIcon,
  },
  {
    title: 'PAM',
    category: 'IA · Smart Farming',
    description:
      'Analyse multimodale du comportement de vaches laitières (dataset MMCOWS) : classification de 7 comportements par LSTM/CNN-LSTM et détection de profils atypiques.',
    result: 'Macro F1 0.74 (CNN-LSTM), rappel marche passé de 0.15 à 0.71.',
    tags: [
      'Machine Learning',
      'CNN-LSTM',
      'Random Forest',
      'Feature Engineering',
      'Time Series',
      'Smart Farming',
    ],
    icon: ActivityIcon,
    caseStudy: '#/pam',
    image: pamHeatmap,
  },
  {
    title: 'M2L',
    category: 'Virtualisation & supervision',
    description:
      "Virtualisation de la ferme de serveurs de la Maison des Ligues de Lorraine (hyperviseur ESXi, passerelle pfSense) et supervision PRTG de l'infrastructure.",
    result: 'Ferme de serveurs virtualisée et supervisée : disponibilité, disque, CPU et RAM par sondes PRTG.',
    tags: ['VMware ESXi', 'pfSense', 'PRTG', 'SNMP', 'Windows Server 2016', 'Packet Tracer'],
    icon: ServerIcon,
    caseStudy: '#/m2l',
    image: m2lEsxi,
  },
]

export default function Projects() {
  return (
    <section id="projets" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead index="04" title="Projets" />

        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project) => {
            const Icon = project.icon
            return (
              <Reveal
                key={project.title}
                className="flex gap-5 rounded-xl border border-line bg-card p-6 shadow-[0_1px_2px_rgba(22,56,83,0.05)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_2px_4px_rgba(22,56,83,0.06),0_12px_28px_rgba(22,56,83,0.10)]"
              >
                <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-4">
                  <p className="mt-1 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                    {project.category}
                  </p>
                  <Icon className="h-5 w-5 shrink-0 text-accent" />
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-ink">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{project.description}</p>

                <div className="mt-4 rounded-lg border border-line bg-ice-soft/50 px-3.5 py-2.5">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
                    Résultat
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink">{project.result}</p>
                </div>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-line bg-ice-soft px-2.5 py-1 font-mono text-[11px] text-ink"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                {project.caseStudy && (
                  <a
                    href={project.caseStudy}
                    className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-accent transition-colors duration-200 hover:underline"
                  >
                    Voir l&rsquo;étude de cas
                    <ArrowIcon className="h-3.5 w-3.5" />
                  </a>
                )}
                </div>
                {project.caseStudy && project.image && (
                  <CaseStudyThumb src={project.image} href={project.caseStudy} />
                )}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
