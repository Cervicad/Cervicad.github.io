import CaseStudyLayout from '../components/CaseStudyLayout'
import packprotoDemo from '../assets/case-studies/packproto-demo.mp4'
import packprotoDemoPoster from '../assets/case-studies/packproto-demo-poster.jpg'
import packprotoWhatsapp from '../assets/case-studies/packproto-whatsapp.jpg'

export default function CaseStudyPackproto() {
  return (
    <CaseStudyLayout
      eyebrow="Étude de cas — Agents IA · Sécurité · RGPD"
      title="Packproto — Agents IA sur WhatsApp pour la Maquette d'Emballage"
      subtitle="Service qui remplace la maquette en carton d'un futur sachet : le client envoie son plan de découpe sur WhatsApp et reçoit des rendus réalistes ainsi qu'un modèle 3D manipulable dans son navigateur. Plusieurs agents IA se répartissent la tâche, sous garde-fous : quota, moindre privilège et purge RGPD automatique."
      meta={[
        'Projet mené pour une entreprise familiale — porteur du projet',
        'Réalisation par agents IA (OpenClaw)',
        'WhatsApp Business · Blender · FLUX',
        'Serveur GPU NVIDIA DGX Spark',
      ]}
      context={[
        "Un fabricant d'emballages souples veut remplacer la maquette en carton par laquelle il présente un futur sachet à ses clients. Le principe retenu tient en un parcours : le client envoie son plan de découpe sur WhatsApp, il reçoit en retour des rendus réalistes et un modèle 3D qu'il peut manipuler dans son navigateur.",
        "Les enjeux de confidentialité sont au centre du projet : les clients du fabricant sont concurrents entre eux et leurs projets sont confidentiels. Les plans de découpe, les visuels générés et les conversations doivent donc rester protégés ; la génération d'images est faite en local, sans fournisseur extérieur.",
        "Le rôle tenu est celui de porteur du projet : décisions de licences, de conformité RGPD, d'accès et de ton employé avec les clients, direction des travaux et recette de bout en bout. L'intégration des briques, les garde-fous et les tests ont été réalisés par des agents OpenClaw ; une autre session spécialisée a modélisé le sachet et écrit le script de rendu Blender.",
      ]}
      constraints="conversations privées uniquement, clients concurrents · moindre privilège pour l\u2019agent WhatsApp · quota de génération par client · mentions obligatoires de la licence FLUX · RGPD : durées de conservation et purge automatique"
      sections={[
        {
          heading: 'Un canal WhatsApp séparé en deux agents',
          body: "Un compte WhatsApp Business dédié est relié à l'assistant OpenClaw et servi par un agent « visuel » à part. Les conversations restent privées, jamais en groupe, puisque les clients sont concurrents entre eux. L'agent dispose de très peu de droits : son espace de travail est en lecture seule et il n'a accès qu'aux outils de génération dont il a besoin.",
        },
        {
          heading: 'Une inscription validée par un humain',
          body: "Un portail web d'inscription en PHP envoie chaque demande sous forme de mail formaté dans une boîte dédiée. Un relevé automatique toutes les cinq minutes transmet la demande au porteur du projet, qui la valide sur WhatsApp en répondant par un code à usage unique. C'est ensuite un script, et non le modèle de langage, qui ajoute le numéro à la liste autorisée. L'accès dure 30 jours, puis expire automatiquement.",
        },
        {
          heading: 'Du plan de découpe au modèle 3D',
          body: "Un outil OpenClaw, sachet_3d, récupère le PDF reçu et l'envoie à un service de rendu sur le serveur GPU. Ce service, basé sur Blender, produit en environ 100 secondes trois vues — face, profil, dos — et un modèle 3D au format GLB. Le client reçoit ces vues sur WhatsApp, accompagnées d'un lien privé vers une visionneuse 3D web (model-viewer).",
          images: [
            {
              src: packprotoWhatsapp,
              alt: "Deux captures d'écran de WhatsApp côte à côte : à gauche, la demande « Un sachet de chips sur fond blanc », l'acquittement de l'agent puis le visuel généré ; à droite, le fichier PDF du plan de découpe reçu et le rendu 3D du sachet renvoyé",
              caption:
                'Parcours sur WhatsApp — à gauche, la demande de visuel et l\u2019image générée en local ; à droite, le plan de découpe reçu et le rendu 3D renvoyé (marque fictive)',
            },
          ],
        },
        {
          heading: 'Une visionneuse 3D réglable, jusqu\u2019à la réalité augmentée',
          body: "La visionneuse fonctionne aussi sur iPhone. Elle propose des réglages interactifs : remplissage du sachet, quatre formats d'emballage (coussin, soufflets, rectangulaire, coins soudés) et largeur des soudures. Chaque combinaison est précalculée, soit environ 140 modèles par sachet. Sur téléphone, le bouton « Voir chez moi » place le sachet en réalité augmentée dans la pièce.",
          images: [
            {
              src: packprotoDemo,
              alt: "Vidéo de démonstration sur téléphone : à gauche, le sachet en 3D change de forme au fil des réglages de remplissage et de hauteur du ventre ; à droite, le même sachet est posé en réalité augmentée sur une table",
              caption:
                'Démo sur téléphone — réglages du sachet en 3D (à gauche) et réalité augmentée (à droite)',
              video: { poster: packprotoDemoPoster },
            },
          ],
        },
        {
          heading: 'Images d\u2019ambiance générées en local',
          body: "Des mises en scène du produit sont générées en local par FLUX via ComfyUI : aucune donnée ne part chez un fournisseur extérieur. La mention « Image générée par IA » est incrustée automatiquement sur chaque image. C'est une obligation de la licence FLUX, dont les termes ont été analysés pour le projet.",
        },
        {
          heading: 'Garde-fous et conformité RGPD',
          body: "Un plugin contrôle chaque appel d'outil. Il impose un quota par client (22 images et 10 rendus 3D par jour), fige le modèle utilisé et refuse les images de référence passées par une adresse web externe. Une purge RGPD automatique tourne chaque mois : douze mois après la fin de l'accès d'un client, elle efface ses médias, ses conversations et ses traces dans les journaux, son inscription ne restant qu'à l'état de ligne anonyme. Les plans des clients sont effacés de la machine de rendu au bout de sept jours ; le portail affiche la durée de conservation et un contact RGPD.",
        },
        {
          heading: 'Quatre difficultés résolues',
          body: "Sur WhatsApp, un outil ne peut pas envoyer de message lui-même : il dépose ses résultats et un crochet les joint à la réponse de l'agent. Les PDF reçus sont invisibles pour le crochet de réception ; l'outil va donc lire le document dans la transcription de la conversation. Pour déposer les modèles 3D sur le serveur web, un point de dépôt HTTP n'acceptant que le serveur de rendu a été préféré à une clé SSH confiée à un service. Enfin, les tests sans écran ont été menés avec un navigateur Chrome piloté par puppeteer.",
        },
      ]}
      stats={[
        {
          value: '≈100 s',
          label: 'pour obtenir trois vues (face, profil, dos) et un modèle 3D GLB à partir d\u2019un plan de découpe',
        },
        {
          value: '≈140',
          label: 'modèles 3D précalculés par sachet : remplissage, quatre formats et largeur des soudures',
        },
        {
          value: '2–3 min',
          label: 'pour recevoir un visuel d\u2019ambiance généré en local par FLUX (ComfyUI)',
        },
        {
          value: '22 / 10',
          label: 'quota quotidien par client, images générées et rendus 3D, imposé à chaque appel d\u2019outil',
        },
        {
          value: '30 j',
          label: 'd\u2019accès après validation humaine, avec expiration automatique',
        },
        {
          value: '12 mois',
          label: 'après la fin d\u2019un accès, avant la purge automatique des médias, conversations et journaux',
        },
      ]}
      analysis="Le parcours complet a été testé de bout en bout avec un client de test : inscription, validation, envoi du plan, réception des vues et du lien 3D sur WhatsApp. Le service est en ligne. Une seule fonction n'a jamais été essayée en conditions réelles : la transmission d'une demande de client au commercial."
      nextSteps={[
        'Essai en conditions réelles de la transmission d\u2019une demande de client au commercial',
      ]}
    />
  )
}
