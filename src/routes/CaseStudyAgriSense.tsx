import CaseStudyLayout from '../components/CaseStudyLayout'
import agrisenseParcelle7 from '../assets/case-studies/agrisense-parcelle-7.png'
import agrisenseParcelles from '../assets/case-studies/agrisense-parcelles.png'

export default function CaseStudyAgriSense() {
  return (
    <CaseStudyLayout
      eyebrow="Étude de cas — C · SIG · Télédétection"
      title="AgriSense — Suivi de Parcelles Agricoles par Imagerie Satellite"
      subtitle="Application de bureau en C11, sans framework d'interface, qui mesure le NDVI de chaque parcelle à partir de Sentinel-2, en déduit des zones de vigueur et une tendance sur douze mois — hors ligne d'abord, aucune donnée ne quitte le PC."
      meta={[
        'Projet personnel — licence GPL-3.0',
        'Du 10 nov. au 2 déc. 2026',
        'C11 · SDL2 · Copernicus Data Space Ecosystem',
        '27 parcelles',
      ]}
      context={[
        "Un exploitant bovin d'une petite ferme de bocage veut suivre la vigueur de ses 27 parcelles — maïs, blé, prairie, colza, orge, tournesol — et repérer les zones gorgées d'eau ou plus fertiles, sans confier ses données à un service en ligne. Les images Sentinel-2, gratuites avec une résolution de 10 m, portent ce signal à travers le NDVI, à condition de maîtriser les nuages, les ombres et la position exacte des pixels.",
        "La mission : une application de bureau Linux et Windows qui affiche une carte tuilée, laisse tracer les parcelles à la main, calcule le NDVI de chacune à partir de Sentinel-2 L2A et en tire la variance intra-parcelle — avec une règle fixée d'avance : chaque résultat chiffré se valide contre une référence indépendante, et aucun réglage ne se fait sur le lot de contrôle.",
      ]}
      constraints="résolution de 10 m par pixel et couverture nuageuse variable · quota de l\u2019API Copernicus : politesse réseau, cache, mode hors ligne · mentions d\u2019attribution obligatoires (Copernicus, IGN Licence Ouverte 2.0) · vie privée : coordonnées de l\u2019exploitation et clés API hors du dépôt"
      sections={[
        {
          heading: 'Socle C11 : carte tuilée, géométrie et éditeur de parcelles',
          body: "Le cœur (géométrie, journal, chemins, threadpool) se compile sans aucune dépendance externe ; l'application SDL2 ajoute une interface dessinée à la main, sans framework. Le tuilier garde en cache disque LRU atomique (plafond 512 Mo) et en cache mémoire, télécharge avec au plus six fetchers identifiés (User-Agent, backoff à jitter, ETag/304) et rend les tuiles ancêtres le temps du chargement ; il est testé contre un faux serveur HTTP local, la CI ne touche aucun vrai serveur. Les parcelles sont des polygones organiques tracés à la main sur l'orthophoto, avec undo/redo borné et persistance GeoJSON en écriture atomique — un fichier illisible est mis en quarantaine, jamais écrasé. L'aire est calculée en projection locale équirectangulaire sur l'ellipsoïde WGS84, Mercator étant interdit pour les surfaces (facteur 1/cos²φ ≈ 2,2 à 48°N) : un carré de 100 m donne 9 999,92 m², et une erreur ×10 ou Mercator fait échouer la CI.",
        },
        {
          heading: 'NDVI Sentinel-2 : de la requête au pixel validé',
          body: "L'adaptateur Copernicus Data Space Ecosystem obtient un jeton OAuth2, cherche sur 30 jours glissants la scène Sentinel-2 L2A la plus récente qui mesure au moins la moitié des parcelles (trois dates au plus), puis demande à la Process API les bandes B04, B08 et SCL en PNG 16 bits sur la grille UTM native de 10 m. Le NDVI est calculé côté client, nuages et ombres masqués par la couche SCL, avec un seuil « données insuffisantes » sous 10 % de pixels valides ; recherche et réponse sont mises en cache, au plus une requête de chaque type par lancement. La validation suit un protocole écrit avant la mesure : export GeoTIFF du NDVI, NDVI de référence recalculé dans QGIS à partir du produit officiel ESA, barre d'écart maximal fixée à 0,002. Résultat : un écart maximal de 5,7 × 10⁻⁸ sur 40 950 pixels. Sur la scène du 29/11/2026, les 27 parcelles sont mesurées.",
          images: [
            {
              src: agrisenseParcelles,
              alt: "Capture d'AgriSense : carte satellite avec l'overlay NDVI, contours jaunes des 27 parcelles et, à gauche, la liste des parcelles (culture, surface, NDVI moyen) ; en bas, la scène Sentinel-2 du 29/11/2026 et 27/27 parcelles mesurées",
              caption:
                'Vue principale — 27 parcelles avec culture, surface et NDVI moyen ; 27/27 parcelles mesurées sur la scène Sentinel-2 du 29/11/2026 (0 % de nuages). Fond satellite Esri · Contains modified Copernicus Sentinel data 2026',
            },
          ],
        },
        {
          heading: 'Variance intra-parcelle, zones de vigueur et tendance sur douze mois',
          body: "Le module de variance exclut les pixels de bord, exige au moins 30 pixels intérieurs valides et 50 % de pixels valides, puis calcule moyenne, écart-type et percentiles p10, p50 et p90. Les zones de vigueur faible ou forte sont les pixels qui s'écartent de plus de 0,10 de la médiane, après ouverture 3 × 3 et en 8-connexité — « vigueur » plutôt que « sec ou humide », un NDVI seul ne disant pas la cause. La vignette de la parcelle enchaîne la vue NDVI, la vue zones et la courbe sur douze mois (environ 60 mesures). L'exploitant a reconnu trois fois sur le terrain les zones signalées : marécageuses ou gorgées d'eau en orange, plus fertiles en bleu.",
          images: [
            {
              src: agrisenseParcelle7,
              alt: "Capture d'AgriSense : parcelle 7 sélectionnée en cyan sur l'overlay NDVI et vignette à droite — NDVI moyen 0,53, écart-type 0,15, deux zones vigoureuses et courbe d'évolution du NDVI sur douze mois",
              caption:
                'Parcelle 7 (maïs, 6,97 ha) — NDVI moyen 0,53, écart-type 0,15, deux zones vigoureuses (1,14 ha) et évolution du NDVI sur douze mois (60 mesures). Contains modified Copernicus Sentinel data 2026',
            },
          ],
        },
        {
          heading: 'Historique décennal, fonds de carte et prototype Android',
          body: "L'historique NDVI 2017–2026 (dix saisons, 57 images, six images par an d'avril à septembre) produit des zones stables par parcelle selon l'écart moyen des années, déclinées aussi pour l'hiver et exportées en CSV. Quatre fonds de carte se basculent — satellite Esri, orthophoto IGN BD ORTHO, Plan IGN et relief LiDAR HD de l'IGN avec les pentes en quatre classes — avec la date de la photo affichée et les mentions d'attribution obligatoires. Un prototype Android tactile, construit sans Gradle, porte le pincement pour zoomer, le tracé au doigt et la liste des parcelles qui défile avec inertie.",
        },
        {
          heading: 'Méthode : registre de décisions, tests de mutation et protocole expérimental',
          body: "Chaque choix d'architecture est tracé dans un registre de décisions (D1 à D82) à état unique, revu avec le registre des risques et le plan d'exécution. Chaque module a son test dès son premier fichier source (framework maison), complété par des oracles indépendants en Python (pyproj, shapely, numpy) et des campagnes de mutation consignées — jusqu'à 22 mutations sur 22 détectées. La CI GitHub Actions compile le cœur sous GCC et Clang avec -Werror, l'application SDL2 sous Linux et Windows (MSVC + vcpkg), où elle est réellement exécutée en selftest headless, et audite les licences. Pour tout réglage d'algorithme, une seule variable change à la fois, les critères s'écrivent avant le calcul et le lot de contrôle n'est jamais touché : un gain inférieur à 0,5 m d'écart moyen ou à une parcelle est déclaré « aucun effet ». C'est ainsi que le tracé automatique de parcelles (relief LiDAR, RPG, Delineate Anything) a été mesuré puis écarté — trois parcelles sur 21 au mieux — le tracé à la main restant l'outil.",
        },
      ]}
      stats={[
        {
          value: '5,7·10⁻⁸',
          label: 'écart maximal de NDVI contre QGIS et le produit officiel ESA, sur 40 950 pixels (barre fixée à 0,002)',
        },
        {
          value: '27/27',
          label: 'parcelles mesurées sur la scène Sentinel-2 du 29/11/2026, 0 % de nuages',
        },
        {
          value: '10 ans',
          label: 'd\u2019historique NDVI (2017–2026, 57 images) pour les zones stables par parcelle',
        },
        {
          value: '22',
          label: 'programmes de test, un par module dès son premier fichier source, plus l\u2019audit de licences',
        },
        {
          value: '3',
          label: 'plateformes : Linux, Windows (MinGW et MSVC) et prototype tactile Android',
        },
        {
          value: '0',
          label: 'donnée sortante — mode hors ligne d\u2019abord, test « aucune donnée sortante », coordonnées et clés hors du dépôt',
        },
      ]}
      analysis="Trois jalons fermés en trois semaines (91 commits, du 10 novembre au 2 décembre 2026) : carte tuilée avec tracé des parcelles, NDVI par parcelle validé contre QGIS, variance et zones de vigueur confirmées sur le terrain. Premier relevé des surfaces sur le RPG 2025 : écart moyen de 6,3 % sur trois parcelles, sous la barre de 10 % fixée d'avance."
      nextSteps={[
        'J4 : IA interactive sur CPU (accrochage en moins de 300 ms, classification)',
        'J5 : bêta installable sur Linux et Windows, fiches de parcelle complètes',
        'Relevé définitif des surfaces déclarées à la PAC et import des photos drone',
        'Port Android natif complet en gardant SDL2',
      ]}
    />
  )
}
