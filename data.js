// ============================================================
//  AJOUTE TES RÉCOMPENSES ICI (une ligne = un lien)
//  game    : brawlstars | clashofclans | clashroyale | boombeach | hayday | squadbusters | store
//  type    : ressources | emote | pin | icone | skin | store | autre
//  expires : "AAAA-MM-JJ" ou null (pas de date limite connue)
//  added   : date d'ajout "AAAA-MM-JJ"
// Les liens expirés sont automatiquement marqués "Expiré".
// ============================================================
const GAMES = {
  brawlstars:   { name: "Brawl Stars",    color: "#f7c600" },
  clashofclans: { name: "Clash of Clans", color: "#e8a23a" },
  clashroyale:  { name: "Clash Royale",   color: "#3b82f6" },
  boombeach:    { name: "Boom Beach",     color: "#22b8cf" },
  hayday:       { name: "Hay Day",        color: "#84cc16" },
  squadbusters: { name: "Squad Busters",  color: "#a855f7" },
  store:        { name: "Supercell Store", color: "#ef4444" }
};

const REWARDS = [
  {
    game: "store", type: "store",
    title: "Cadeaux gratuits du Supercell Store",
    desc: "Section « cadeaux gratuits » : connecte-toi avec ton Supercell ID pour les réclamer.",
    url: "https://store.supercell.com/", expires: null, added: "2026-12-18"
  },
  {
    game: "brawlstars", type: "autre",
    title: "Site officiel Brawl Stars (actus & événements)",
    desc: "Exemple d'entrée : remplace-la par un vrai lien de récompense (link.brawlstars.com/...).",
    url: "https://supercell.com/en/games/brawlstars/", expires: null, added: "2026-12-18"
  },
  {
    game: "clashofclans", type: "autre",
    title: "Site officiel Clash of Clans",
    desc: "Exemple d'entrée : remplace-la par un lien de récompense actif.",
    url: "https://supercell.com/en/games/clashofclans/", expires: null, added: "2026-12-18"
  },
  {
    game: "clashroyale", type: "autre",
    title: "Site officiel Clash Royale",
    desc: "Exemple d'entrée : remplace-la par un lien de récompense actif.",
    url: "https://supercell.com/en/games/clashroyale/", expires: null, added: "2026-12-18"
  }
];
