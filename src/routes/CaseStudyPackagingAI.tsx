import CaseStudyLayout from '../components/CaseStudyLayout'
import packagingBlender from '../assets/case-studies/packaging-blender.png'
import packagingMesh from '../assets/case-studies/packaging-mesh.png'
import packagingOuestpackPlanche from '../assets/case-studies/packaging-ouestpack-planche.png'
import packagingVideo from '../assets/case-studies/packaging-video.mp4'
import packagingVideoPoster from '../assets/case-studies/packaging-video-poster.jpg'
import packagingWorkflow from '../assets/case-studies/packaging-workflow-comfyui.png'

export default function CaseStudyPackagingAI() {
  return (
    <CaseStudyLayout
      eyebrow="Étude de cas — IA générative · 3D · Web"
      title="Génération d'Emballages par IA Locale — du Packshot au Site 3D"
      subtitle="Pipeline de R&D créative exécuté intégralement en local — packshots 2D pilotés par grille, modèles 3D packaging-grade, vidéo produit — prolongé par un site produit Ouest Pack avec visionneuse 3D (Blender, GLB, three.js)."
      meta={[
        'Projet de R&D créative',
        'ComfyUI · Hunyuan3D-2 · MiniMax H3',
        'Blender · Python · three.js',
        'Station locale RTX 5070 Ti 16 Go',
      ]}
      context={[
        "L'objectif est de produire de bout en bout, en local sur une station RTX 5070 Ti 16 Go, l'ensemble des visuels produits d'une marque alimentaire fictive (« GOURMANDE », madeleines) puis d'une charte client réelle (Ouest Pack, bleu et blanc) : packshots 2D fidèles à un layout imposé, modèles 3D texturés exploitables dans tout viewer glTF, vidéos produit éditoriales et déclinaison en 6 formats industriels.",
        "La contrainte forte porte sur la fidélité au layout — position des zones, lisibilité du texte imprimé au verso, couleurs de marque — sans tolérer un texte de dos flou ni une bande de couleur perdue par le générateur.",
        "Le projet se prolonge ensuite pour Ouest Pack : transformer les packshots générés en modèles 3D manipulables et les intégrer à un site produit — carrousel des 6 formats et fiches détaillées — en maquette, en attente de mise en ligne, sans inventer aucun fait sur l'entreprise.",
      ]}
      constraints="fidélité stricte au layout et à la typographie · exécution 100 % locale (16 Go VRAM) · export glTF conforme multi-viewers · aucun fait inventé sur l'entreprise : mentions « à valider » tant que non confirmées"
      sections={[
        {
          heading: 'Génération 2D par grille & usine Ouest Pack (6 formats)',
          body: "Sous ComfyUI avec MOSS-Image (nodes CreateBoundingBoxes → MOSSImageLayoutPrompt), chaque zone du pack — bande, logo, photo héro, blocs texte, fenêtre produit — reçoit sa bounding box et son prompt dédié, sous un prompt général. Des chaînes parallèles recto/dos/côtés garantissent la cohérence géométrique pour la 3D. La cause racine d'une bande de couleur « perdue » (réécriture du layout par le prompt enhancer) a été corrigée et vérifiée par sonde pixel (RGB moyen de zone). Le workflow 6 chaînes transpose ensuite une planche de référence (bande halftone à bord scallopé, titres en serif, bleu et blanc) en 6 formats industriels : Twistage, Flowpack, Doypack, Operculage, Pli en X et Vertical VFFS — le Pli en X ayant fait l'objet de 5 itérations pilotées par checklist visuelle PASS/FAIL (angle 3/4 quantifié, asymétrie explicite du pli, cohérence texte ↔ grille) jusqu'au 5/5.",
          images: [
            {
              src: packagingOuestpackPlanche,
              alt: 'Planche des 6 formats industriels générés à la charte Ouest Pack : Twistage, Flowpack, Doypack, Operculage, Pli en X et Vertical VFFS',
              caption: 'Famille Ouest Pack — 6 formats industriels générés et validés 5/5',
            },
          ],
        },
        {
          heading: 'Géométrie 3D, texturation déterministe & export glTF',
          body: "La géométrie initiale provient d'Hunyuan3D-2 multivue (4 vues validées par mesure avant run) ; face aux dérives de proportions du générateur 3D, le mesh validé (L/H 0,66 · P/H 0,35) est figé pour projeter les textures dessus. Plutôt que de synthétiser une texture floue, la custom node ComfyUI FourViewProjectTexture et son script standalone Python projettent les 4 vues sur le mesh par normale dominante : chaque texel provient directement de l'image source, conservant le texte imprimé net au pixel. Un recalage automatique (numpy) aligne silhouette-mesh et silhouette-image par centroïde et percentiles 2–98 pondérés par l'aire des faces. Un agent Blender headless (bpy 5.2) offre une projection UV alternative et un fichier .blend interactif. Enfin, un test décisif de flip V a résolu le décalage de conventions UV OpenGL vs glTF : après réécriture de l'exporteur en convention glTF pure, le modèle s'affiche droit dans three.js, Blender et Windows 3D Viewer.",
          images: [
            {
              src: packagingWorkflow,
              alt: "Capture du workflow ComfyUI : quatre groupes de génération avec leurs grilles de zones et leurs prompts aboutissent aux vues recto, dos et côtés du sachet, puis aux chaînes de reconstruction 3D et de génération vidéo",
              caption:
                'Workflow ComfyUI : chaînes recto / dos / côtés pilotées par grille, vues générées, reconstruction 3D et génération vidéo',
            },
            {
              src: packagingMesh,
              alt: 'Maillage 3D gris du sachet de madeleines, sans texture, vu de trois quarts',
              caption: 'Maillage brut généré par Hunyuan3D-2 (multivue), avant projection des textures',
            },
          ],
        },
        {
          heading: 'Vidéo produit, compilation CUDA & méthodologie qualité',
          body: "Les vidéos produit éditoriales reposent sur MiniMax H3 (image-to-video + audio) selon des scénarios structurés en 3 shots (révélation → macro matière → défilé), avec first/last frame pilotés par les faces du pack. Sur l'environnement Python embeddable (cp313), les extensions custom_rasterizer, mesh_processor, nvdiffrast et un fork d'utils3d ont été compilées contre VS Build Tools et CUDA 13 (extraction de python313.lib depuis le paquet NuGet officiel). Chaque correctif est vérifié de bout en bout par une instrumentation maison : mesure de silhouettes (PIL/numpy), rasterizer logiciel barycentrique pour rendre les 4 faces d'un GLB sans viewer, contrôle du mapping UV→atlas par SSD et checklists critère par critère par modèle de vision. Les workflows sont versionnés et pilotables en ligne de commande via l'API ComfyUI (run_workflow_api.py, build_multi_prompt.py).",
          images: [
            {
              src: packagingVideo,
              alt: "Vidéo produit générée : révélation du sachet de madeleines GOURMANDE, gros plan sur le soufflet imprimé puis rotation jusqu'au dos",
              caption:
                'Vidéo produit générée en local (MiniMax H3, image-to-video + audio) — révélation, macro matière, défilé',
              video: { poster: packagingVideoPoster },
            },
          ],
        },
        {
          heading: 'Prolongement — des packshots IA aux modèles GLB (Blender)',
          body: "Les 6 packshots Ouest Pack deviennent la source d'une seconde étape. Chaque format est modélisé en 3D par un script Blender dédié (bpy) : surface paramétrique à section en super-ellipse, haut qui se pince vers une soudure crantée, UV planaires calculées sur la géométrie. La face imprimée du packshot sert de texture — recadrage direct, ou redressement en perspective par Image.transform(QUAD) quand la face est vue de biais — et les panneaux non fournis (torsades du twistage, bouts du plié en X) sont dessinés en procédural. Le matériau est attribué par face (photo devant, film uni ailleurs) et l'export GLB ne retient que la scène active, pour ne pas embarquer les objets des autres scènes du fichier .blend.",
          images: [
            {
              src: packagingBlender,
              alt: "Fenêtre Blender : quatre emballages texturés sur la grille — sachet de madeleines GOURMANDE, doypack, barquette operculée et flowpack Ouest Pack",
              caption:
                'Scène Blender : sachet GOURMANDE et formats Ouest Pack (Doypack, Operculage, Flowpack) texturés avant export GLB',
            },
          ],
        },
        {
          heading: 'Prolongement — site produit 3D (three.js)',
          body: "Les GLB alimentent un site statique sans étape de build : three.js r170 servi en local (importmap, modules ES), GLTFLoader, RoomEnvironment et OrbitControls. La page d'accueil présente un carrousel en anneau des 6 formats — l'emballage actif au centre en 3D, navigation à la souris et au clavier — et chaque clic ouvre une fiche produit : visionneuse 3D manipulable, machine d'emballage animée (pièces repérées par leur nom de matériau, film imprimé dessiné sur canvas), schéma à plat de la laize et textes. La visionneuse cadre automatiquement chaque modèle sur sa sphère englobante, respecte prefers-reduced-motion et se replie sur une image si WebGL est absent ; les contrôles sont rendus en Chrome headless (CDP). Les faits non confirmés sur l'entreprise restent signalés « à valider » en clair dans les pages, en attendant validation client.",
        },
      ]}
      stats={[
        {
          value: '6',
          label: 'formats industriels Ouest Pack générés par IA et validés par checklist visuelle (5/5)',
        },
        {
          value: '4 vues',
          label: 'projection planaire déterministe sur le maillage — texte imprimé net au pixel',
        },
        {
          value: '3',
          label: 'shots par vidéo produit (révélation → macro matière → défilé), image-to-video + audio',
        },
        {
          value: '100 %',
          label: 'en local, de la génération 2D / 3D / vidéo aux diagnostics (RTX 5070 Ti, 16 Go)',
        },
        {
          value: '6',
          label: 'formats modélisés en GLB sous Blender à partir des packshots IA',
        },
        {
          value: '3',
          label: 'machines d\u2019emballage intégrées en GLB animés dans les fiches produit',
        },
      ]}
      analysis="Chaîne complète et reproductible livrant un GLB packaging-grade conforme glTF (madeleines_standalone.glb), une custom node et un script standalone de projection 4 vues, un agent Blender headless, la planche 6 formats Ouest Pack, un générateur de prompts multi-chaînes, un runner API ComfyUI et une suite d'outils de diagnostic 3D. Le prolongement en fait un prototype de site : 6 modèles GLB, un carrousel three.js et des fiches produit servies en statique, où chaque information non confirmée sur l'entreprise reste marquée « à valider »."
      nextSteps={[
        'Turntable vidéo du modèle 3D via un renderer nvdiffrast en batch',
        'Déclinaison kraft des 6 formats industriels Ouest Pack',
        'Publication de la custom node ComfyUI de projection FourViewProjectTexture',
        'Côté site : logo officiel Ouest Pack à la place de celui dessiné par l\u2019IA, dimensions réelles des emballages, vidéo du procédé et hébergement HTTPS',
      ]}
    />
  )
}
