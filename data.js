// ============================================================
//  CONFIG
// ============================================================
const SITE = {
  name: "Supercell Rewards",
  repo: "TON-PSEUDO/TON-DEPOT",  // pour les boutons « Proposer » et « Signaler » (issues GitHub)
  // Tes réseaux : mets ton lien dans url (laisse "" pour masquer)
  socials: [
    { name: "YouTube",   emoji: "▶️", url: "" },
    { name: "TikTok",    emoji: "🎵", url: "" },
    { name: "Discord",   emoji: "💬", url: "" },
    { name: "Instagram", emoji: "📸", url: "" },
    { name: "X",         emoji: "🐦", url: "" },
    { name: "Twitch",    emoji: "🟣", url: "" }
  ]
};

const GAMES = {
  brawlstars:   { name: "Brawl Stars",    emoji: "⭐", color: "#f7c600", store: "https://store.supercell.com/brawlstars" },
  clashroyale:  { name: "Clash Royale",   emoji: "👑", color: "#3b82f6", store: "https://store.supercell.com/clashroyale" },
  clashofclans: { name: "Clash of Clans", emoji: "🏰", color: "#e8a23a", store: "https://store.supercell.com/clashofclans" },
  hayday:       { name: "Hay Day",        emoji: "🌾", color: "#84cc16", store: "https://store.supercell.com/hayday" },
  boombeach:    { name: "Boom Beach",     emoji: "🏝️", color: "#22b8cf", store: "https://store.supercell.com/boombeach" },
  squadbusters: { name: "Squad Busters",  emoji: "💥", color: "#a855f7", store: "https://store.supercell.com/squadbusters" }
};

// Catégories affichées (dans cet ordre)
const CATS = {
  ressources: { label: "Ressources",       emoji: "💎" },
  pins:       { label: "Pins / Emotes",    emoji: "😎" },
  sprays:     { label: "Sprays",           emoji: "🎨" },
  icones:     { label: "Icônes de profil", emoji: "🖼️" },
  skins:      { label: "Skins",            emoji: "🧥" },
  autre:      { label: "Autre",            emoji: "🎁" }
};

// ============================================================
//  RÉCOMPENSES — une entrée = un lien
//  game    : clé de GAMES
//  cat     : ressources | pins | sprays | icones | skins | autre
//  title   : nom affiché
//  url     : lien de récompense (voucher, store, QR…)
//  added   : "AAAA-MM-JJ"
//  expires : "AAAA-MM-JJ HH:MM" (UTC) ou null
//  limited : true => mis en avant en haut (récompenses limitées)
//  desc    : texte court (optionnel)    img : URL d'image (optionnel)
//  example : true => badge EXEMPLE (supprime-le sur tes vraies entrées)
//  Les entrées dont la date d'expiration est passée vont seules
//  dans l'archive « Expirées ».
// ============================================================
const REWARDS = [
  { game:"brawlstars", cat:"autre", limited:true, qr:true, tag:"QUOTIDIEN", title:"Récompense quotidienne du Store",
    desc:"Ouvre le Supercell Store et réclame le cadeau du jour avec ton Supercell ID.",
    url:"https://store.supercell.com/brawlstars", added:"2026-12-18", expires:null },
  { game:"brawlstars", cat:"ressources", limited:true, qr:true, tag:"MENSUEL", icon:"gems", title:"10 Gemmes gratuites (chaque mois)",
    desc:"Cadeau mensuel du Supercell Store : reviens chaque mois pour le réclamer.",
    url:"https://store.supercell.com/brawlstars", added:"2026-12-19", expires:null },
  { game:"brawlstars", cat:"ressources", limited:true, qr:true, tag:"BONUS STORE", icon:"gems", title:"20 Gemmes — installe le Store",
    desc:"Cadeau supplémentaire quand tu ajoutes le Store à ton écran d'accueil.",
    steps:["Scanne le QR ou ouvre le Store, connecte-toi avec ton Supercell ID.",
           "iPhone : Safari › Partager › Sur l'écran d'accueil. Android : Chrome › ⋮ › Ajouter à l'écran d'accueil.",
           "Ouvre la nouvelle icône du Store et prends le cadeau."],
    url:"https://store.supercell.com/brawlstars", added:"2026-12-19", expires:null },
  { game:"clashroyale", cat:"autre", limited:true, qr:true, tag:"QUOTIDIEN", title:"Cadeaux du Store Clash Royale",
    desc:"Vérifie la section cadeaux gratuits du Store.",
    url:"https://store.supercell.com/clashroyale", added:"2026-12-18", expires:null },
  { game:"clashofclans", cat:"autre", limited:true, qr:true, tag:"QUOTIDIEN", title:"Cadeaux du Store Clash of Clans",
    desc:"Vérifie la section cadeaux gratuits du Store.",
    url:"https://store.supercell.com/clashofclans", added:"2026-12-18", expires:null },
  { game:"hayday", cat:"autre", limited:true, qr:true, tag:"QUOTIDIEN", title:"Cadeaux du Store Hay Day",
    desc:"Vérifie la section cadeaux gratuits du Store.",
    url:"https://store.supercell.com/hayday", added:"2026-12-18", expires:null },

  // ---- EXEMPLES à remplacer par de vrais liens ----
  { game:"brawlstars", cat:"ressources", title:"100x Coins", icon:"coins", example:true,
    url:"https://link.brawlstars.com/voucher/REMPLACE-MOI", added:"2026-12-18", expires:null },
  { game:"brawlstars", cat:"pins", title:"Exemple de Pin", example:true,
    url:"https://link.brawlstars.com/voucher/REMPLACE-MOI", added:"2026-12-18", expires:null },
  { game:"brawlstars", cat:"sprays", title:"Exemple de Spray", example:true,
    url:"https://link.brawlstars.com/voucher/REMPLACE-MOI", added:"2026-12-18", expires:null },
  { game:"brawlstars", cat:"icones", title:"Exemple d'icône de profil", example:true,
    url:"https://link.brawlstars.com/voucher/REMPLACE-MOI", added:"2026-12-18", expires:null },
  { game:"brawlstars", cat:"ressources", limited:true, title:"Exemple de récompense limitée", example:true,
    desc:"Montre le compte à rebours.", url:"https://link.brawlstars.com/voucher/REMPLACE-MOI",
    added:"2026-12-18", expires:"2027-01-07 08:00" },
  { game:"brawlstars", cat:"pins", title:"Exemple de récompense expirée", example:true,
    url:"https://link.brawlstars.com/voucher/REMPLACE-MOI", added:"2026-11-01", expires:"2026-11-30 08:00" }
];

// ============================================================
//  PROCHAINES RÉCOMPENSES (carte mystère « ? » avec défilement)
//  slides : { emoji:"💎" } ou { img:"https://…/image.png" }
//  Clé = jeu, ou "default" pour tous les jeux sans entrée.
// ============================================================
const UPCOMING = {
  default: {
    title: "Prochaine récompense",
    hint: "Un nouveau cadeau du Store arrive bientôt… reviens vérifier chaque jour !",
    slides: [{icon:"gems"},{icon:"coins"},{icon:"powerpoints"},{icon:"starrdrop"},{icon:"chaosdrop"},{icon:"bling"},{icon:"credits"},{emoji:"🎨"},{emoji:"😎"},{emoji:"🖼️"}]
  }
};

// ============================================================
//  ICÔNES DE RESSOURCES — images à déposer dans le dossier assets/
//  (emoji affiché tant que l'image est absente)
//  Utilisation : icon:"gems" sur une récompense
// ============================================================
const ICONS = {
  coins:       { src: "assets/coins.png",       emoji: "🪙" },
  gems:        { src: "assets/gems.png",        emoji: "💎" },
  powerpoints: { src: "assets/powerpoints.png", emoji: "⚡" },
  starrdrop:   { src: "assets/starrdrop.png",   emoji: "🌟" },
  chaosdrop:   { src: "assets/chaosdrop.png",   emoji: "🎲" },
  bling:       { src: "assets/bling.png",       emoji: "✨" },
  credits:     { src: "assets/credits.png",     emoji: "🎟️" }
};

// ============================================================
//  RÉCOMPENSE DU JOUR (Supercell Store) — à mettre à jour chaque jour
//  Le plus simple : admin.html → « Récompense du jour », copie la ligne ici.
//  Si la date n'est pas celle d'aujourd'hui, la carte affiche à la place
//  un défilement de toutes les icônes (récompense « à découvrir »).
//  icon : clé de ICONS (coins, gems, powerpoints, starrdrop, chaosdrop, bling, credits)
// ============================================================
const DAILY = {
  // brawlstars: { icon:"bling", label:"50x Bling", date:"2026-12-19" },
};
