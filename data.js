// ============================================================
//  CONFIG
// ============================================================
const SITE = {
  name: "Supercell Rewards",
  repo: "TON-PSEUDO/TON-DEPOT",  // pour les boutons « Proposer » et « Signaler » (issues GitHub)
  // Tes réseaux : mets ton lien dans url (laisse "" pour masquer)
  // Ton code créateur Supercell (facultatif). S'il est rempli, il est ajouté à tous les liens et QR du Store
  // (ex. "moncode"). Il sert seulement à te soutenir lors d'un achat : les cadeaux gratuits ne dépendent pas d'un code.
  creatorCode: "",
  // Bandeau créateur (en haut du site). Laisse url vide pour le masquer.
  creator: {
    name: "fire_bs2",                       // affiché sur la plaque de Bea
    url: "https://www.twitch.tv/fire_bs2",  // ouvert au clic sur le bandeau
    platform: "Twitch",
    title: "Rejoins-moi en direct",
    tagline: "Passe me voir sur Twitch !"
  },
  resetHour: 8,   // heure UTC du renouvellement (quotidien et mensuel) : à ajuster si besoin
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
  brawlstars:   { name: "Brawl Stars",    emoji: "⭐", color: "#f7c600", logo: "assets/games/brawlstars.png", store: "https://store.supercell.com/brawlstars" },
  clashroyale:  { name: "Clash Royale",   emoji: "👑", color: "#3b82f6", logo: "assets/games/clashroyale.png", store: "https://store.supercell.com/clashroyale" },
  clashofclans: { name: "Clash of Clans", emoji: "🏰", color: "#e8a23a", logo: "assets/games/clashofclans.png", store: "https://store.supercell.com/clashofclans" },
  hayday:       { name: "Hay Day",        emoji: "🌾", color: "#84cc16", logo: "assets/games/hayday.png", store: "https://store.supercell.com/hayday" },
};

// Catégories affichées (dans cet ordre)
const CATS = {
  ressources: { label: "Ressources",       emoji: "💎" },
  pins:       { label: "Pins / Emotes",    emoji: "😎", img: "assets/items/cat-pins.png" },
  sprays:     { label: "Sprays",           emoji: "🎨", img: "assets/items/cat-sprays.png" },
  icones:     { label: "Icônes de profil", emoji: "🖼️", img: "assets/items/cat-icones.png" },
  skins:      { label: "Skins",            emoji: "🧥" },
  decorations: { label: "Décorations",      emoji: "🎄" },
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
//  permanent:true => récompense qui ne disparaît jamais ; qrImg : image de QR code à afficher
//  img : image de la récompense (cadre carré) ; anim : image animée (WebP) qui remplace img
//  desc    : texte court (optionnel)    img : URL d'image (optionnel)
//  example : true => badge EXEMPLE (supprime-le sur tes vraies entrées)
//  Les entrées dont la date d'expiration est passée vont seules
//  dans l'archive « Expirées ».
// ============================================================
const REWARDS = [
  { game:"brawlstars", cat:"autre", limited:true, qr:true, tag:"QUOTIDIEN", repeat:"daily", btn:"Ouvrir le Store", title:"Récompense quotidienne du Store",
    desc:"Ouvre le Supercell Store et réclame le cadeau du jour avec ton Supercell ID.",
    url:"https://store.supercell.com/brawlstars", added:"2026-12-18", expires:null },
  { game:"brawlstars", cat:"ressources", limited:true, qr:true, tag:"MENSUEL", repeat:"monthly", icon:"gems", title:"10 Gemmes gratuites (chaque mois)",
    desc:"Pas de lien direct vers l'objet : la récompense est dans le Store, section « Bonus Track ».",
    btn:"Ouvrir le Store",
    steps:["Ouvre le Store (bouton ou QR) et connecte-toi avec ton Supercell ID.",
           "Appuie sur Continuer, puis va dans la section « Bonus Track ».",
           "Appuie sur Réclamer à côté de « 10 Gemmes », en haut de la liste."],
    url:"https://store.supercell.com/brawlstars", added:"2026-12-19", expires:null },
  { game:"brawlstars", cat:"ressources", limited:true, qr:true, tag:"BONUS STORE", icon:"gems", title:"20 Gemmes — installe le Store",
    desc:"Cadeau supplémentaire quand tu ajoutes le Store à ton écran d'accueil.",
    btn:"Ouvrir le Store",
    steps:["Scanne le QR ou ouvre le Store, connecte-toi avec ton Supercell ID.",
           "iPhone : Safari › Partager › Sur l'écran d'accueil. Android : Chrome › ⋮ › Ajouter à l'écran d'accueil.",
           "Ouvre la nouvelle icône du Store et prends le cadeau."],
    url:"https://store.supercell.com/brawlstars", added:"2026-12-19", expires:null },
  { game:"clashroyale", cat:"autre", limited:true, qr:true, tag:"QUOTIDIEN", repeat:"daily", btn:"Ouvrir le Store", title:"Cadeaux du Store Clash Royale",
    desc:"Vérifie la section cadeaux gratuits du Store.",
    url:"https://store.supercell.com/clashroyale", added:"2026-12-18", expires:null },
  { game:"clashofclans", cat:"autre", limited:true, qr:true, tag:"QUOTIDIEN", repeat:"daily", btn:"Ouvrir le Store", title:"Cadeaux du Store Clash of Clans",
    desc:"Vérifie la section cadeaux gratuits du Store.",
    url:"https://store.supercell.com/clashofclans", added:"2026-12-18", expires:null },
  { game:"hayday", cat:"autre", limited:true, qr:true, tag:"QUOTIDIEN", repeat:"daily", btn:"Ouvrir le Store", title:"Cadeaux du Store Hay Day",
    desc:"Vérifie la section cadeaux gratuits du Store.",
    url:"https://store.supercell.com/hayday", added:"2026-12-18", expires:null },

  // ---- Hay Day ----
  { game:"hayday", cat:"ressources", limited:true, qr:true, tag:"MENSUEL", icon:"hddiamond", title:"5x Diamants",
    desc:"Appuie sur la barre de bonus au bas du Supercell Store et réclame.",
    btn:"Ouvrir le Store", url:"https://store.supercell.com/hayday", added:"2026-12-01", expires:"2027-01-01 08:00" },
  { game:"hayday", cat:"ressources", permanent:true, icon:"hdholly", code:"OLPYST3NDR5B", title:"200x Houx", qrImg:"assets/qr/hd-200x-holly.png",
    url:"https://store.supercell.com/hayday?storeCode=OLPYST3NDR5B", added:"2026-12-17", expires:null },
  { game:"hayday", cat:"ressources", permanent:true, icon:"hdholly", code:"HAYHOLLYDAYS", title:"100x Houx", qrImg:"assets/qr/hd-100x-holly.png",
    url:"https://store.supercell.com/hayday?storeCode=HAYHOLLYDAYS", added:"2026-12-02", expires:null },
  { game:"hayday", cat:"decorations", permanent:true, img:"assets/items/hd-market-feast.png", code:"FESTIVEFEAST", title:"Festin du marché (Market Feast)", qrImg:"assets/qr/hd-market-feast.png",
    url:"https://store.supercell.com/hayday?storeCode=FESTIVEFEAST", added:"2026-12-11", expires:null },
  { game:"hayday", cat:"autre", permanent:true, img:"assets/items/hd-crate.png", code:"7BC3TGJK712D", title:"Caisse festive (Festive Crate)", qrImg:"assets/qr/hd-festive-crate.png",
    url:"https://store.supercell.com/hayday?storeCode=7BC3TGJK712D", added:"2026-12-10", expires:null },
  { game:"hayday", cat:"decorations", permanent:true, img:"assets/items/hd-carols.png", code:"A2BEK9OPJ123", title:"Chants de Noël (Holiday Carols)", qrImg:"assets/qr/hd-holiday-carols.png",
    url:"https://store.supercell.com/hayday?storeCode=A2BEK9OPJ123", added:"2026-12-04", expires:null },
  { game:"hayday", cat:"decorations", permanent:true, img:"assets/items/hd-topiary.png", title:"Topiaire festive rustique (Rustic Festive Topiary)", qrImg:"assets/qr/hd-topiary.png",
    url:"https://link.haydaygame.com/en/?action=voucher&code=2b9dbb82-d5f3-42ba-94c2-51a5c3ab5746", added:"2026-11-30", expires:null },
  { game:"hayday", cat:"decorations", permanent:true, img:"assets/items/hd-rhino.png", title:"Rhino à l'ombre (Rhino Shade)", qrImg:"assets/qr/hd-rhino.png",
    url:"https://link.haydaygame.com/en/?action=voucher&code=f6b530d2-009a-4abf-8fc1-f9e23929e43b", added:"2026-10-31", expires:null },

  // ---- Clash of Clans ----
  { game:"clashofclans", cat:"autre", limited:true, qr:true, tag:"CADEAU STORE", img:"assets/items/coc-potion.png",
    title:"1x Potion de ressources", desc:"Appuie sur la barre de bonus au bas de la boutique Supercell et réclame.",
    btn:"Ouvrir le Store", url:"https://store.supercell.com/clashofclans", added:"2026-12-01", expires:"2027-01-01 08:00" },
  { game:"clashofclans", cat:"autre", limited:true, qr:true, tag:"BONUS STORE", img:"assets/items/coc-anchor.png",
    title:"1x Ancre retirée (Retired Anchor)", desc:"Cadeau obtenu en installant le Store de Clash of Clans sur ton écran d'accueil.",
    steps:["Scanne le QR ou ouvre le Store, connecte-toi avec ton Supercell ID.",
           "iPhone : Safari › Partager › Sur l'écran d'accueil. Android : Chrome › ⋮ › Ajouter à l'écran d'accueil.",
           "Ouvre la nouvelle icône du Store et prends l'ancre."],
    btn:"Ouvrir le Store", url:"https://store.supercell.com/clashofclans", added:"2026-12-20", expires:"2027-01-19 08:00" },
  { game:"clashofclans", cat:"ressources", permanent:true, icon:"cocgold", title:"50 000x Or", qrImg:"assets/qr/coc-50000-gold.png",
    url:"https://link.clashofclans.com/en/?action=voucher&code=c1929e8e-e495-4096-a859-84008ba2209a", added:"2026-05-01", expires:null },

  // ---- Ressources permanentes ----
  { game:"brawlstars", cat:"ressources", permanent:true, icon:"coins", title:"500x Pièces", qrImg:"assets/qr/500x-coins.png",
    url:"https://link.brawlstars.com/en/voucher/24321637-3978-4f14-a258-a1a713d17213", added:"2026-03-28", expires:null },
  { game:"brawlstars", cat:"ressources", permanent:true, icon:"coins", title:"100x Pièces", qrImg:"assets/qr/100x-coins.png",
    url:"https://link.brawlstars.com/en/voucher/6bb96c6a-bb06-4b06-aae8-4de28c39474d", added:"2023-11-21", expires:null },

  // ---- Récompenses permanentes (Brawl Stars) : ne disparaissent jamais ----
  { game:"brawlstars", cat:"pins", permanent:true, title:"Pin Ampoule", qrImg:"assets/qr/bulb-pin.png", img:"assets/items/bulb-pin.png",
    url:"https://link.brawlstars.com/en/voucher/fad039a8-4850-4a09-b1dd-f673afec5aa7/", added:"2026-12-19", expires:null },
  { game:"brawlstars", cat:"pins", permanent:true, title:"Pin Clown", qrImg:"assets/qr/clown-pin.png", img:"assets/items/clown-pin.png",
    url:"https://link.brawlstars.com/en/?action=voucher&code=b647c71d-41a5-42c4-a10f-8d47952d82f3", added:"2026-12-19", expires:null },
  { game:"brawlstars", cat:"pins", permanent:true, title:"Pin Crâne qui explose", qrImg:"assets/qr/mindblown-skull-pin.png", img:"assets/items/mindblown-skull-pin.png",
    url:"https://link.brawlstars.com/en/voucher/e4a3bb44-95fd-48d1-9fe6-378619bf2eb9", added:"2026-12-19", expires:null },
  { game:"brawlstars", cat:"pins", permanent:true, title:"Pin Voleur", qrImg:"assets/qr/thief-pin.png", img:"assets/items/thief-pin.png", anim:"assets/items/thief-pin.webp",
    url:"https://link.brawlstars.com/voucher/7bae5a2d-2afa-4e58-8f9b-dab2d987834c", added:"2026-12-19", expires:null },
  { game:"brawlstars", cat:"pins", permanent:true, title:"Pin Crâne qui réfléchit", qrImg:"assets/qr/thinking-pin.png", img:"assets/items/thinking-pin.png",
    url:"https://link.brawlstars.com/en/voucher/49966048-c8a6-4b6c-809b-b1e9896cf76d/", added:"2026-12-19", expires:null },
  { game:"brawlstars", cat:"pins", permanent:true, title:"Pin Crâne cartoon", qrImg:"assets/qr/cartoon-skull.png", img:"assets/items/cartoon-skull.png",
    url:"https://link.brawlstars.com/en/?action=voucher&code=2593e957-9cef-4ce7-b15f-b1dec74ec7df", added:"2026-12-19", expires:null },
  { game:"brawlstars", cat:"sprays", permanent:true, title:"Spray Bougie", qrImg:"assets/qr/candle-spray.png", img:"assets/items/candle-spray.png",
    url:"https://link.brawlstars.com/voucher/04b98c55-f411-4656-bbec-ef47b46ef1fa", added:"2026-12-19", expires:null },
  { game:"brawlstars", cat:"sprays", permanent:true, title:"Spray Hank", qrImg:"assets/qr/hank-spray.png", img:"assets/items/hank-spray.png",
    url:"https://link.brawlstars.com/en/voucher/963326be-8393-492e-91ea-b19325ffb088/", added:"2026-12-19", expires:null },
  { game:"brawlstars", cat:"sprays", permanent:true, title:"Spray Parchemin", qrImg:"assets/qr/scroll-spray.png", img:"assets/items/scroll-spray.png",
    url:"https://link.brawlstars.com/en/voucher/974a1b0f-b2f7-45c5-978e-bdade83062a1", added:"2026-12-19", expires:null },
  { game:"brawlstars", cat:"sprays", permanent:true, title:"Spray Subway", qrImg:"assets/qr/subway-spray.png", img:"assets/items/subway-spray.png",
    url:"https://link.brawlstars.com/en/voucher/04f69983-0712-49b3-af7a-3718398c4517/", added:"2026-12-19", expires:null },
  { game:"brawlstars", cat:"pins", permanent:true, title:"Pin Crâne blanc", qrImg:"assets/qr/white-spray.png", img:"assets/items/white-spray.png",
    url:"https://link.brawlstars.com/en/voucher/315b3e4f-0fd5-4a31-a5b0-86806f7638fc", added:"2026-12-19", expires:null },
  { game:"brawlstars", cat:"icones", permanent:true, title:"Icône Brawl classique", qrImg:"assets/qr/classic-brawl-profile-icon.png", img:"assets/items/classic-brawl-profile-icon.png",
    url:"https://link.brawlstars.com/en/?action=voucher&code=3484c6d2-9ab5-4eae-878a-4a186fc4e24a", added:"2026-12-19", expires:null },
  { game:"brawlstars", cat:"icones", permanent:true, title:"Icône Kaiju", qrImg:"assets/qr/kaiju-profile-icon.png", img:"assets/items/kaiju-profile-icon.png",
    url:"https://link.brawlstars.com/en/?action=voucher&code=935251d2-1647-433e-a6e6-771a6ade9293", added:"2026-12-19", expires:null },
  { game:"brawlstars", cat:"icones", permanent:true, title:"Icône M", qrImg:"assets/qr/m-profile-icon.png", img:"assets/items/m-profile-icon.png",
    url:"https://link.brawlstars.com/en/?action=voucher&code=4c9ea6d6-10f7-430d-a506-201903512c50", added:"2026-12-19", expires:null },
  { game:"brawlstars", cat:"icones", permanent:true, title:"Icône Pizza Planet", qrImg:"assets/qr/pizza-planet-profile-icon.png", img:"assets/items/pizza-planet-profile-icon.png",
    url:"https://link.brawlstars.com/en/?action=voucher&code=8142f715-a879-4d19-9af3-fa49e72ef59a", added:"2026-12-19", expires:null },
  { game:"brawlstars", cat:"icones", permanent:true, title:"Icône Spike 1", qrImg:"assets/qr/spike-profile-icon1.png", img:"assets/items/spike-profile-icon1.png",
    url:"https://link.brawlstars.com/en/?action=voucher&code=ab9cf7c2-45f8-4012-ad38-dfe8b1747c3b", added:"2026-12-19", expires:null },
  { game:"brawlstars", cat:"icones", permanent:true, title:"Icône Spike 2", qrImg:"assets/qr/spike-profile-icon2.png", img:"assets/items/spike-profile-icon2.png",
    url:"https://link.brawlstars.com/en/voucher/da19cd17-68af-4ed9-8671-b974a3a73356/", added:"2026-12-19", expires:null },

  // ---- EXEMPLES à remplacer par de vrais liens ----
];

// ============================================================
//  PROCHAINES RÉCOMPENSES (carte mystère « ? » avec défilement)
//  slides : { emoji:"💎" } ou { img:"https://…/image.png" }
//  Clé = jeu, ou "default" pour tous les jeux sans entrée.
// ============================================================
const UPCOMING = {
  hayday: {
    title: "Prochain cadeau du Store",
    hint: "Clou, diamants, houx… on ne le connaît que le jour J.",
    slides: [{icon:"hdnail"},{icon:"hddiamond"},{icon:"hdholly"}]
  },
  clashofclans: {
    title: "Prochain cadeau du Store",
    hint: "Élixir, élixir noir, or ou 5 gemmes… tiré au sort chaque jour, on ne le sait que le jour J.",
    slides: [{icon:"cocdark"},{icon:"cocelixir"},{icon:"cocgold"},{icon:"cocgems"}]
  },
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
  credits:     { src: "assets/credits.png",     emoji: "🎟️" },
  // Clash of Clans
  cocgold:     { src: "assets/items/coc-gold.png",        emoji: "🪙" },
  cocelixir:   { src: "assets/items/coc-elixir.png",      emoji: "💜" },
  cocdark:     { src: "assets/items/coc-dark-elixir.png", emoji: "🖤" },
  cocgems:     { src: "assets/items/coc-gems.png",        emoji: "💎" },
  // Hay Day
  hdnail:      { src: "assets/items/hd-nail.png",    emoji: "🔩" },
  hdholly:     { src: "assets/items/hd-holly.png",   emoji: "🎄" },
  hddiamond:   { src: "assets/items/hd-diamond.png", emoji: "💎" }
};

// Icônes défilant dans le rouleau « casino » du cadeau du jour (par jeu)
const REEL_ICONS = {
  default:      ["coins", "gems", "powerpoints", "starrdrop", "chaosdrop", "bling", "credits"],
  clashofclans: ["cocdark", "cocelixir", "cocgold", "cocgems"],
  hayday:       ["hdnail", "hddiamond", "hdholly"]
};
// Même mot, image différente selon le jeu (ex. « gold » -> pièces Brawl Stars ou or Clash of Clans)
const GAME_ICONS = { clashofclans: { coins: "cocgold", gems: "cocgems" }, hayday: { gems: "hddiamond" } };

// ============================================================
//  CADEAUX QUOTIDIENS DU STORE — un journal par jeu
//  Chaque ligne = un jour (date du jour de Store, qui change à l'heure resetHour UTC).
//  « Aujourd'hui » et « Hier » sont lus ici ; « Demain » reste mystère (on ne le connaît que le jour J).
//  Le plus simple : admin.html → « Récompense du jour », puis colle la ligne en haut de la liste du jeu.
//  icon : clé de ICONS (coins, gems, powerpoints, starrdrop, chaosdrop, bling, credits)
//         (facultatif : sans icon, l'image est devinée depuis le texte, ex. « 100 gold » -> pièces)
// ============================================================
const DAILY_LOG = {
  brawlstars: [
    { date:"2026-12-19", icon:"powerpoints", label:"100x Points de pouvoir" },
    { date:"2026-12-18", icon:"bling", label:"150x Bling" }
  ],
  clashofclans: [
    { date:"2026-12-20", icon:"cocgems", label:"5x Gemmes" }
  ],
  hayday: [
    { date:"2026-12-20", icon:"hdnail", label:"1x Clou" }
  ]
};

// ============================================================
//  DEVINE L'IMAGE À PARTIR DU TEXTE (ex : « 100 gold » -> pièces)
//  Utilisé quand une ligne de DAILY_LOG n'a pas de champ icon.
// ============================================================
function iconFor(label, game) {
  const s = (label || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (/dark ?elixir|elixir noir|elixir sombre/.test(s)) return "cocdark";
  if (/elixir/.test(s)) return "cocelixir";
  if (/\bnails?\b|\bclous?\b/.test(s)) return "hdnail";
  if (/holly|houx/.test(s)) return "hdholly";
  const R = [
    ["powerpoints", /power ?points?|points? de pouvoir|\bpp\b|ppxp/],
    ["chaosdrop",   /chaos ?drop/],
    ["starrdrop",   /starr? ?drop/],
    ["bling",       /bling/],
    ["credits",     /credit/],
    ["gems",        /\bgems?\b|gemmes?|diamants?|diamonds?/],
    ["coins",       /\bcoins?\b|pieces?|\bgold\b|\bor\b/]
  ];
  let k = null;
  for (const [key, re] of R) if (re.test(s)) { k = key; break; }
  const m = GAME_ICONS[game];
  return (m && m[k]) || k;
}
