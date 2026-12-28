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
  emotes:     { label: "Émotes",           emoji: "😎" },
  banners:    { label: "Bannières",        emoji: "🚩" },
  coffres:    { label: "Coffres",          emoji: "🧰" },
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
//  permanent:true => récompense qui ne disparaît jamais ; le QR est dessiné par le site avec l'image de la récompense au centre
//  (qrImg = image de QR de secours, facultative)
//  img : image de la récompense (cadre carré) ; anim : image animée (WebP) qui remplace img
//  desc    : texte court (optionnel)    img : URL d'image (optionnel)
//  example : true => badge EXEMPLE (supprime-le sur tes vraies entrées)
//  Les entrées dont la date d'expiration est passée vont seules
//  dans l'archive « Expirées ».
// ============================================================
const REWARDS = [
  { game:"brawlstars", cat:"autre", limited:true, tag:"GRATUIT", img:"data:image/webp;base64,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", title:"Brawl Pass Plus gratuit", desc:"Une récompense selon ton pass au moment de récupérer : sans pass, Brawl Pass Plus gratuit pour la saison Brawlidays ; avec le Pass Brawl, passage au Plus + 200 gemmes ; avec le Plus, 500 gemmes + 3 000 points de pouvoir + 3 000 pièces.", steps:["Dans le menu principal, en bas à gauche, touche le ticket blanc « #BPAssemble » au-dessus du Brawl Pass.", "Sur l'écran « Mission complète », touche « Récupérer la récompense ».", "Si un compte à rebours s'affiche, reviens quand il est terminé. Même sans avoir joué le 26 décembre, tu y as droit."], btn:"Ouvrir Brawl Stars", url:"https://link.brawlstars.com/", added:"2026-12-28", expires:"2027-01-07 06:00" },
  { game:"clashroyale", cat:"autre", limited:true, tag:"GRATUIT", img:"data:image/webp;base64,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", title:"Pass Royale de décembre gratuit", desc:"Offert à tous sur iOS et Android. Si tu as déjà amélioré ton pass, tu devrais recevoir à la place un lot au choix (6 fragments d'évolution joker, 200 jetons de héros ou 2 000 gemmes) et des jokers au choix.", steps:["Ouvre Clash Royale avec ton compte pendant la période de l'offre.", "Récupère le Pass Royale offert dans le jeu, le plus tôt possible pour débloquer un maximum de paliers."], btn:"Ouvrir Clash Royale", url:"https://link.clashroyale.com/", added:"2026-12-28", expires:"2027-01-03 22:00" },
  { game:"clashroyale", cat:"emotes", limited:true, qr:true, tag:"STORE", img:"data:image/webp;base64,UklGRlgoAABXRUJQVlA4WAoAAAAQAAAA7wAAqwAAQUxQSKINAAABsIb/nyKp0e9fVbssUSSOJQHiCeQuIe7ujsblNO7u7u7u7u4uj7u7wOEXnK36/38vZnanp7en521ETAAap7gQvBPULt6H4EXQTIoLXlC9baH+yw5dY90NN9xgndVWGtinRws69L5ZEO9R2XvV3Y655skPfhg/M7Hj9mljv333sSuOHr7aogKINAHiHYDWIftd9/YEdtZMVc3Y2akf3bgFIGXPeQB9Rt3yrbJSY0yqZsaOzVRTijGx8v75REqdc0CPUY9MIckUkxnrapoir4Yvcc4Bq1z6B8kU1ZhLTZN7QcqaeGDYPXPJlIy5Nc7oC1fSHLDM7UpGY56V33WDlLMAf+w0MhnznfgoHEq5xwqvk4m5jzwZoYyJw/CpjMb8K7eFL2HicTyZ2AWNs5aEK1/icAlV2RWVn3tI6RKPKxiNXTLyLniU7oALGNlFIw9DKF0BRzCyqxrXhy9bHjswWVcxTl4YrmQ5DJ5iyq6a+DYE5Vp86ztM7LKRVyCULI8zGdl1E/cqWx6rx2RdiLoKXKkS599lYtdV/jY/pFR5HMDELpx4P7wvUyI9fjftWi8PA+DKk8dxTOzqr+4G+LIk0nOsaRdTkq+vC5FyFHAIE7t8StRTAClF0vqladcjk/H+7pAS5LEFlYVo7Xy6TaT8ONzBVAxkO++Cl7Ij6D2BVhRs5yFwZSdgJyoL03Raf3Gl5xqLxcHIC+HLjSB8Ri0QtXE9IKXGYdAcWoFQuQt8qfHYicoijXZjyQk4gbFQlF+1QMqMxx1MhWKcMxiuzDi8VjBU7ii+xAhavqIWS+SRaC01vcbSikXt3Z6Q8uKwxLSiofL9PiIlZqm5hcN2PgZfYpZNxaP8Z6lZXgsn8RE4lJhlYuEYh8GXmSVnF9B6ZUaw+F+Fo9y63PQcSy2YxBEIDUckR61fF07kvl1MJGfivQCAuBC8k7pB8DZT4Rwc2ryT/InzITgBABe85EU8KkXQoQte6uPxcAEdiEoveXI+OHQogkqfDwEW3f2q5z/88osPX73v4oO2GNQGAC44qccljAWjfPvsE/ZYtQWQnIgPAgDzr7DDEVc8/MbHX37x/pMX7Tg/XB4E7pQJ7PTc7x4/cbOFASC4rAIOLJwOvzyiBZID8R4A+u1w9gu/KDv98wFwUjeRtkfJFJOqakoxKSsnvXDsah6Al0w8tqYWjsaYSL60oLh6iQcwzwZnvjWdlRpjSqqqKSbyInipkzj3CNuNnTZN0Ujys3OHAfAuA4dl2mlFU1Xn8jr4+jgPtG5+7U8kqTGpsdMaeS58nTzOYzuztBRJ8vX9ewJeahJ0/4VaSDSdsQSkDuKB/sd8RtJiMmZokXvC18VjI0bLhKRpJPnHOf2RocNzTMVE40bw2QmwynVTSYvKrFWnLimuDuJaPmZiPTWRE49xIrUEnMdYWBvXQbDA5XPIpKxn4t3wdQgYw8Q6WyTvcCI1eOzKVExJpy0GyUpkwbfJaKyzpr/DZyfhA6sbqe0cDl+Dw6DZtEIiD4RD1h5ncK6x7pG318FjIypzGPVxuBoE/nNqAZl9tTccshbp9o0q62+c1g8uu9sY86D8KkA6B4/rGQso8UIEZO7QfyYtB0w8EiEjQc/x1Hz8ukBNAWOYCsiU28PXYQXLib0tkpHHVlTm4/vuNTksNZNWPFT+0kMku0Fz82GcvTRcNgHnMOYi8T0IahV5h6mAGHkkQlaChcbng4mj4bMRPMeUkzvhawo4nbGIkr0nkhXEfciUi8iLEDIRdPuJmpNDEGryWIdWRMbpfSFZedxoMReJz0AycRgwg5YHo64KXxPQ9j21gGhcHz6rgDFMuVB+7SFZeAxjPpWfBZHaPK5kLCLlztkJFv+LlgfjxN5ZbUnNReRpCMhiM2tXs8JJHIOQFRwespiPWYPgshnBlAvTVcRnIJjnT5LUGJMVyx51CG4ENR82NKu985H4COB8bXDY/okPx0cWbT3EO+Arag5oXAM+i4D98qF8eZc+gEhNla7H8lseeMWzf9CKZDR8Ng7AwD1zs3aXqpzy8DaA1OYdqg+nFodyeEYOfo8XZjCnmXmMyosmkvf1gNQEiDgfWt3fWKDKHbNxGPQmyWT5IP8Gl0XAYXkhLSW+NZ9IbVUFS0yjFcjWmTgM/JUxGXOq3Fx8FiLvUvNCsp23wWXW9h21MIybZiGu23tsZ34jb0IWHkOTMccWuRF8NnB4jalA1s/C40BG5lg5vgektoAzGPPEaA/CZeRxR6GsAVeTSMsXpnmicjh8TSItX1BzZfzfgpBsAk5nLAxyaAYOQ5WWq2gPwtXksY4Z66hqGegQuKz2KQ6jLp9BwHAm1myqdTBOXQxS28WM9SAZrQYa14XPxmNTWnG0D8zkAMZaNLK+ifuIr0HQ9j21DvrpLyRT54w6BC4bhxUirTBm9s9kBFMNiUzffVMXexKuBo+NqMzcOK5H27DzJzNZp2z8gpBsBL0nFchfS0Bqchiq7LQafzlu5dahVgfjtL5wtVzOmF3iGwAw8EEydSLyQThk5b+kFsakRTIQaflSUycSeUkvAAuOpWbGxAMkdErQ9gM1u8irJbgAHDybSaulZGvCZwTBC0yFMbZnBvDYm+1WLSWO3QEIzuE1pjrYU3Cd8tiQxnrsjwA4hzXeJS3GGBN5FBw6K+KccyIVHrcwFoTy1wWdd06kc3ByI5lijInkowMQBPC4nDE74/Q+cJ27hDE7o60OBwAeLf/5jFV/2wcOHTofHDp0PrgWnF4gP7SiqvPBSUciOGEyK/X1XQAPAAF7MmXHxH0ROiFo/YaanXLcApAKOKBlrUMuvvq83RaEQ1UXBABcr35LL9WvdwAACf9gKoxvF+mz1NL9F25BZXDVIECffS66+vwDVgHEodJhiNKyi/YoXCc81jKz7BJfhHO+egs69Kj0DsCAXc99+otx0+fMmT7uq5eu+udq82NtakGQc//4a/acGeO/funSPZYFIF4qAI/q0uKrOod5fqVmZ5y6KKSjgDMZmX3kBd6jky1tLT54AQAPYJmjXp/JWn+67rjIIm5//7QhALxUQEIIrW0BnXT+aabsmDgSoSPxH1HroNwILX1X22r4mJHbrTWwGwDnAcAJsNXDs0lqTGpVNcVIklYgapWaYiKZXhrVBrgKiBcA8y273o6jx+y62dBFHQ5jrEO0O+E7cFgpso7GOSfe/NX/WX3WDw/8ayAgDh7Y5lWSMRlrNI3KQjaNJD/Z28MD8ACGHv3Ub3NZfeLHl15kVgflnwtAqgUcwVQH0lipKSU1kpzx6NaAx/KPk5aMDdVSIt/eAOIcWvd8TUlSU0pJWX/lFvDVBC/UiRrVWN00JZIvrYt9/6ImNmBN1JMF2OUzkjGpsbpp1PpEXoJQxaHPX7T61GxJ2f4Cmdigk/HOgXeSKRnzrPyiBVUDRjIx74k0Y8M25TSaMu8Wh8BVeNzCmDtaYkNXJuY/8nAEAIK2H6n5a/jGLpj4NBwAhzXM2AwbJy8EAQKOYWyKqNwGHnB4lqk5irwQAYLek2jNUeJ7IvDYjMbm2DizP1zAaYxNEpW7ITi8yNQsRV6KgJ7jac2S8h0RrE1js2z8/6LAQYxNE40bATc3U5FHQN6nNlO3Y/EJtOZJ+YGsq2yijeMX3YfaRJFpjXOYminliHuarWNepTZTiZd/3Gzd+Q2tuXr4+2brsW+arYc+ojZXd7zSbF1+L1MzpTzm7GZrt9G0ZopzV11hFq15Uv44j/+Y2jxFuxc4h7F5Uo4GVopqzZLauB5wuJuxWWrnsfBOBkxgao7a+VF3J3DYdCbbrfnRyF8GwwHwWPc7MmlTYymRbw6CQ6VHz7MmkozJmhNLieSPBwU4VHdAn6M+IskUk1kzYZqikpz78r4LAA4diwfcsFPfmMbKFGNSs3JnpilGZeXEZw9bHkAQdFo8AAzY6fwX/kisrinGlFJSVassN1apqimlGGMyVp/z0+OnbLEoAPGCmsUFAYD5V9n5hNte+3EaMzTTylRdVc0ak5mqpupaacbadeo3L95wxDbLtgGACw5ZOx8EVbsvPmTLPY867+ZHX37/i+9/+9/U6XOUpTbNnjZl3K/fff7eiw9df/ZhYzZdcZFWVHXBC+oszgcv6KzvvsBCi/dbermhw9bbdOsddx0+Zs999t1nj1G77rjDhpdRG4/ywo123GnX0Xvss+/ee4wevssOW22y7upDll2q72K95+/m0FkXgneC3Io4H4L33qGuA9vNGo1xdj/UU5z3IQTvRNB1pdJV+uqh0nvvg3uNqdEkvijBe+9Dpa/uKqUSBR9wYCP6FwIatkP/GbTGYpzeF65xweFxpsaS7HE4NPAgoxsORyM0MkGv8bRGYpzQG9LI4HEjYyNJvBUeDW4TaiNRbtHoBK1fUxuH8vs2SGODx6mMjSPyHAQ0eIfl22kNw9JQ+EYHhxcsNYrEN0XQ8AP2ZAP5N0LjE/QaT20MxqmLwTU+eFzD2Bgi74RHKVhLtTEoN5dSAPHvMzUC5VfdUA49/tsYEk9EKAeCRafQis84ayBcOYDHzYzFl/goHErDumbFp9wOoSxA3PvUolN+2yZSGgL+yVR0kScioDQKeo2nFptxxgC48gCPyxiLLfEeeJRIh5XbrdiUG0qpgMPTTEWW+L4XlEqPrU2LTLk3fFEAVlA4IJAaAADQXwCdASrwAKwAPlEijkSjoiGV6l10OAUEsjdwYIHtyyfsr/outyr923+9f1D/Le0NYf67+GPXp3g9QeYv5f+wf7r+//u5/uvmf/g/95/bvcp+hv9L/S/gA/Wn/T/4f1p/2O9xX7keof+of2/9t/dy/2v7Xe5r+7f3v9mf+B8gf9I/x/WW/ux7AH7M//f13P3d+E7+xf7z9wPam/8vZlcD1/hPSB4b/nvE3yC+tfb/lFRLPk/3j/V/3T2u/zHe/8ZP7L1CPY3+V/LngpLVf8j1Avbz6t/rP73+SHp7/63op9h/YA/VX/S+Up4en3f/S+wH/M/6p/3P8J7DH/V/ofRn9Kf+33Ev5l/af+T/dPal///uj/dP2X/27P+ffle5qJrb5PPgStvppn8vLtTteIzyP+/a4QUTdW4uvIv0/3dpE97eny4neMN5GG8Oa3U/8uFZSCCr5YE8ZAsuq12n+j85DePJLk+MEFNYdUHMXt51Vf5oSsssDYtC2txWHxU/lFYGLzq8t8vFyOs+ZuSRAO5eORrJL5cYx8V76Ns9H/iyj5MFQ1xTGTM9/Vj9u1vvBcMkh/N8LQpb4njJG3aWsfybu9E3x8Y7DYn8zcM2sookmFJG75zs3hmBFUJVrxvcW9I655M8HZS6Gv9JadZvn0FgB99lMLrKHYPX1VmbWx0lvlVGfkJNBvEZRJ1lTLMRHRCSdEnXh1wZNure3x7kt53G7NV9hFlGflSSHY08zJgKpfUHucOkIOHNPMAeQtO+Bo+XNLcUb1ifPj/BZW88xYMdQef2VoYjBHlKZE6m2ZCsrxCsOa1GRaxViZwwp90wErMcflwXkJTrffC7xFfpMXNar5zI089DdwOsTiHslEw02lwEBmjYchKfAdwaFKCf8jCsaYSL7IBZIRWCp1iXJFK69AJA5umDAGygcoPQ6yVMG79YyvrJN99+29en7tZh+vrjCm0mkihodGcZGBqJsfYhGhbRIOKbXOlVafJVBZPyOTw11uMSA6RtMTdBVo6CYrdm3Lonu94AAP7p1UTclnEv89CkXvnKNAUc/F/PhiNkrWsEixI6PnRJve2GIUtsBrDUcroCTS6rr11ojfohHA42ifGhJtioIQUzsS3fxpPMUznU86jcHIfrgQt4Ug6PAcZzKNNUJYu4mjZhOwb28XpJR2LTNL25L8yEnYc2QCVtSUAToOSKWvEn1fJPkCS3y81M0DllqssAEbgDZdcHMGcvGzo+mMcvNG2AVtYCly0CDGsxSOlMNexTT3YglmXe/C9yE5TZS3wHykxmDXFfAP8MkhBiG9ejIGla1i9A+71Hf8KUvjrXK0JfdIPnZaOFZKG+JLZ/z1/xYhtbpBnFiO6GIZtlFu26xTTAJheTYurKf2SpP+b/6u/vr5bjRB/GJPVYiqTrCoeqaiheZNGjNKmvasBD+T0h4z6Qqif01uor6wYu22x+n+uxJRpJL8OQGh5KFS00XXsrwr3f62yYjufgAhb4SFy4SoBUiUXZ/KR+bE7Qlv9fp+VuvN6QOAAAGfSYZ7HRcpLYdy2ZttnjJCLp5JZX+kt8Gc4f2GcSIVFW57e9gks/jVx2HSGQ/a0nra355xBu/F1P5AhLy7iA2QDeo1TTCrJo7kwsXMxza/VS6cFl9DoNgqgXgDI0AlNxldG9AfdrDCHC7tOPj/FZhcnkPNYqkK8GEapDPKIleHSkImT7iFtZmNOXJkM4F7+t+M2WOV+Y/7/cw/Vux644n9V/CQlK5aTSQlgXXC1rzpbtMPigIkuc0UASsgDik45n+quVUAdBnJRTlzJhuFjlKwdIQMfbq8wJjXosN+9+Kjwx4ukSyk3Z5zXpfjMX+AUNiiqVMS4CIgOoYg5m9akt5HWMh8Oxasnd/cYqltbwAYjGT2yDzav23NxKiaB5cFvEGdzCuN8RZ77VCADqg8PNVI+TWDbfyGg3YHVvIfjntkDawvAQDcN49XB8EK5yp1b9xEowigS5rDZ/H5bfIqQ1d2jSnSbgI8+T1B4UydaBxXWQFFLyQXinvjenJPXJWWrVvOlOz/og6vGYDK/rBbqBJzXlpCP2yCHfV9Ml34ih7hY5PsBiBCX0zCvusro11HY/UezftI3QLyKVTyN9Zbm1Z10v87wQxFc5IGlBIGFcnqMIHOZfVu3GLwAcKu5f3827oXFV9/Q/3+G4POjPUb5kYpP0FeMUsfBi8BKGi8+2xCKVrCPk/CpIDtPHSqJZJCko98p3Mh2Ncjowewt/pDlLexP9kKSTZ7BxjvLL6YgV1U7VUFyBwHjfLYcA0Te/Q+iMT70FSOK6CCHRPdlciT8XoHeq0CjgfAXgPokfhZJmVad14cpNDTVXV6umaa8MATPDHR07m7CV/zYe9hCdopuUP+RVpp38F1pBnBOcE5Av0S3P/2frc9azVOhcqrV66eGKpGN9HZxCWFTvNzrxogGEiWCYva0MZhqUAu0Hi9YHsgMTLRU+NlWQxjiIqjwJ3QFbv1zqdAWJ/4tP3LPt9QZ7OlxucONj/fz5Jrl6osimFxtfSK+UySI+/38xQW0iLBcXw0880fX//hKvVh+Rr2h6IF/fvOK+wkcKpBcEzy7Q2K1TM+KTA0yTdliMVOfuczzkrkJHbMBg7HtOK/GV32WU2nQpoMFha2q6ahPqPKxR7YEDxK0cbdZ98xp7PQR43yuyofrX+k7saszjSD2A5bqFvUpKkAzezEg0e3faODw6Oup69tYfgyyyAs8mFHchMtj3xLreO2VPk390OFbZCho5j1bqbWjG8iy6i2quHIYDKX9zDmITvsesaYIJ72tEGEOGndMG1fV6tZb85iKInbctHOQHFMX4Cc81oFj4SudvWB514Rne8SD9ptnm8aAxB7SmqUvr8SAjVbrTw0AwOl7y0h+zWD3tn6KwdxoZEN+1IQnnUlKWSKmN6+MAyVELhdArfwTvmuF+JV9IWOjuPi82KmVGxaPdneu6a/1H2zPa/s0Eb+Q/TcHr/7SegZwYIZIAcWb4/o16fagAITNFOLyL6k7RJtZi6k+vM7fU3FRtVAwGXAv/M45maiaaQqBnVym/SDmfpgOUrdLbl18kYwil38CYnfHDbbV7yvb7hAEGm9uz/93fLhGwY1uorEpCssLeUK6tmGcneBPlm2n9zFeJsn/8hw3jauROx+yB5zaZy6/l/sxfJ/cbxllp+PdUnpCyampQKbr2oMDUbLk1yNmxfHXZtQwzbSVaAwb8bjjCnYUF06zXMJTy8Pokx6I37BN9KdwjoAGTPb9mU6MvvCqTV5FYRR/2eoP/MC7vhgOMjX5wqYv96hZ8kiiBuYY0N0WFNvwfxydg5GGlMD3pcBjel4bghgUrfDbNpt5tzdlBX+7+CNOOkU+2RH8XbY9c2xEQeaGnyKXZ64wev32WEW4Oz4jimNyody6KxAIkNkAh0Fraiv9wITeGvSDxiU0xg+AGpeotpvNzz8bE3qzSEoJwit1Nhlo1WM0/QOg/h1pXgXi93fXZXiOSIBdZ4dvlJbnX3r5+2fg5tSN7CW+ekAe+XtN6L42Tl17XvR117MhnJTlPl3cbho4Obj2r6HTJP6w4LRy3pGrbWhY3o+mLA31G77IUyTYA4rFkw3lVz5VaJ2+5ZjvDWnTmxhY3qf9NHVt6Crf931i4Zp+EovL4UaK+Dup9Gyak3sh/5r3zm2SAA/cPYePJsPgPhb3/VpK+tar1p2Zl9epnu4u+Dcpdg1OJqfix8JMmaDV5wNSMNPdYR/uTuZO7/grplmffAWUBG9uLUkYrQpb4zd8Jz6Kui0u0B7z8ds0S448/DoUPOBiVRR3xb9QPY4QRKohASYpYkakAuk2dx+8+Ozxw2YnaeC2xt+/gO5KnfjY5aKZcArSk3Prj/3wvRip7CoL7/jKlfC726JvA/zrqrfXpmCmMKRysXh2dDEbaP11NHQAJXk3CGkKTjsc7rUtXX/bFpx6DidE7wIvE64Yl5DoHPjzR7pz3YX391L2YEsDur3E4GFqD81UF3YMy7nwWNfjwEJc1Ue5rJun5lT7yUDECnLj7f+UbLoXocSQOxSSO4BCLy5y5fHBOYPa/E5RVfKsi8xHDwIiBEA4CUbB6tiXy7YETCYYTXfLjsA6tyD2TKWqJWfOEcSb5jCJA7VyZB3hiSBH89Pqnj5KsTqQJ+5s0N8f3YomYrZXIJO6Ji6P4JHsD8ef9Ur8gZ/+5I9XKlZG2KMzrs7YaoL6cQMd9qt4SwYo/JQhDeFg8kzhmbvmTH0rxRNaDMLl+LT6MnIZnTXUMbw5yW8N5BIGGmQbJX9cLCp7DMkTbY4FAMvDBK6jsOtuGlfw7OFqdoBDoRbZZJsdMsw2uuj4az+U+rwpHMpT8jgbwMjTMR6IVg/nPj6DVPjOlgXVX4yYccsI9LDQDQbGTBrcyhDH/DnjbeOfTFKAzN2YuMPppTlRueFKCxORkNB5kfoXJ7lVkkxzfQi4ebDcAcGjKVEOu0hCjir/yniftfzovePgt0y0IX5pz7derUVPscOlL2yDp+bpbD5cCubIPJmcPzm/vR07q69Hh8uKDpzPYjbr4IXzM1LFhcCIaDYI1VwDea9STU/v+BC1EO49ihwudXSP8o+60pVHq88nuNIpGONB2DB03DVzGihsHu6F0RJ3LzsQ2xjdP+iYZ/i2u0Gs8C4rcc0DdT3BcFptNSyATy7/+svqPr/VTNJvuwX+OLV8eE5BJDBRBgsU4xvsoAih6HuDhQhCAi/eH9Fcv72syO/7k7JLSlWAoIJQzbS13p+k6sPmtDqQ05JRc68hDM469CHy7w6FALo+MXGZzktMItiTm7CqmptbYbjxJ6TmtlhUxL7vCLyYDULpF/OWIozUMgUp5w8O4Lwuo+9OgYBGq0OyEE2zTgzziOmoutVcgo8xGSnPZnaJJhbhKUHRH1mPaMxMVYyDHZrZBkS9RkmkeLlQVd00udeunWLIB1ym18ArC3HkPyhU1hxNynqjCtjn4U9Kc6Rwem4KXQnSaxxWHQnJR0byNc55kTL8sg/tm56urBUeZvffh2crkBbcMIwzN5UMrkWTyedOxCppozQeWXOwC3kv4myq75KAdF+meq4+M6qvZhDf8TAtUr5fuMWdW+Wg8HPNtfXpSd0dgr2gsr2rdnZeknGBVMEKvVU5P0d0c9siJEpTDshHzdZMaYiQ5Yq2vx+QsMn22CexBlfDJ8HLrNIhAdE16VJg4m/gYNZJGY/v8/yEVtoGIzhP8llhLUbYaRB9Z/CIP9HEQn/WxiID5up1RZPtkkHYMMOAKVBToQL7qTjFr7qgU6nnrJvsKbef0kmMGOdVmZbueWyEHYdAZz9+M7xT52feuvE8MBqfEFXzpNT/yGQjV8bDopg2Tzr0urOmnemY00FsOgivW3p1uFz4BI3TMcDbhXyrBfVOfGlk+kknI7wgTZ4OGbyGU7WULFIwF2RTdja4uMV26F3mMzV9Q/d5TKYwPKNw0ozJtRO6ZPNCAAMaPwad3+Yf+Qwvdqv4Jmj78J7n7tVh5ZYz3ZkPSd3ctBK7kscYRTvGmGrSzgyrOWoZoeCDlFB1inDFoVAQz7fXxpChd9arLQfwnNsSlx27YOuhucjohAA1RYkXRu0y//k1ozjLqF0NugEjMKc6xBty4ndVY/uSuQbd7WWHac3H90mMS+LzGbNLhx7xFaFUG02b+j5kodDVPmZAyPQBI8klYlhXaJr4U+p2lD/BXhp90qqAcCmMz5hfCUrf+UMRmWDzf6IpotV/L/w7Vlfz1gsGBf20G4shuuIYAobKNCSd2nuxqNDpE2wxT7p93CMm9ZgYytgvyUkvCTKRD7gngLVq9zORwVWzFEVzN0YE4WytC1DVeXWduIXLGsSurjelunfpFpJh6HOuFtXNt8ptaL9D4SII8hIcOuNKo9uww1uQ+SMsSLhIohae/yGDk21P3iSdhJWWmF4LWAldPoeNUkB1CTdd4uFHM6uW2jXdSA/53fn+jD9r4WZXK7YPaK/fnYRrmQACUyoZ1u7hjbMXC1dXgGH/zRfgzHDFH0RG2amgHwcIKWxeO5SVgERiDWuHkuUIEmg0/mi7EKq7cv2ARLhgr0CnmUdya0KTiZXfJ0hMgYwBZWh10WvUKy/BHnHA3bJ/DAh6/CaSrZ7+55sracp8L8ncY8BxF2UY9FKoATj2z5QZnfvypl2G4EV+pp/esQfQJXHxT9ZhA2edU+2KYlX8BbFMpOULdvAtDGV033zMKUmQVTOLuZwqHEjpa1WhXEsaTSCxKnLg5K95UC/YhYslG8HTbqnX4jHqJUizcKKtr+mPFxvsK0xL/wRw8bMEqqU4JWh6H8ONM4vjoOoM5Gw9sfg4NFuEklGtJL6mKPrHZpq7+0Ta+JD7g2tsOvH7l22K9aL5YNPJz1EAFWGxn5YtThm84Ub+QrLoCHYmLCOj9u9EN7SPxpASiHE74KF1AEM7bgJ+BKFxAVaau28CbKZxeF8kjT3fcaMR9TvF17PVUC1Ugks/S6cJd2PpAylMiARAe0mxKmjv8NwMtGC4FEC+NWL5QmVEzHMTBIr7yliSdmiwFYgz4r384l4GMf/yhLZrPWlz4HKIYopIHOd7+FU7eKwYo8i3peOQ+eklOX1avIpoSUJrVi7Bfd5KRUxB39eNrBcoYb0D/F1DdhLQdJr7lAkttqa3+MpYRMPQYeA7vDSiFYwUSkvMhzo257r6p8KbUHk4t1KwJiRsRICcMvkOVVJqoMLcMJgo7A1aRQiaNdC/lzUbKeA+i4ucK9ahAM6IxWAP7OYgVb1wiGBAr4rmVqikHQH6alZ2vZQBDA8HFBoBxAVXsvVMfeEqD9rhg926bL/hitXbQgMGrQ8WibwnzF0ppVnnNwJd4qPAmIc6Oa/YqyH/Tmy/jpm5SDONaHf/rgQJMJCBI4R0tek/Szn807j6h75f0xX1Dqv+LPtW/xfuPIOBn6IcXPzjVka9r1AhStbUow6nDfWOBcdmff/EhT2tZIXN/Z0OXGlCIBMz4lexJU3Bry9kXbWABd8ciTQ/PIBqy2TpXJeTvvLpgZfU3FoyyeahTdqzrgPpFo7pIuq2U7mhdAEwXwhOKB4sJ3QiZzPGCUfX88hfKaVd8PpxfPEDXJKmag/yo4Lt3lj788nCF+BWfysmkhCO4PGfvL1keKvLTheQr8DfHK/ISmFWQspxXWsvJ2OBXbWH2y+N7kA4PTNsY2v9lkFBr9dCl4tLh9B7E8yBk58kMZfO049mCA0XnWi0xmeVa+rH6G3y2PlpzBMsoPY2zyc6YNJCaDVRH1jyBm/Mch9AsYzeCqhCyhG4nPfoICiT3C4xe0tk8DOM50G0tj4ucuJnF3aXh0RPERTeBufBQvvT/+KfiY4mDE7et1jhjLwMPRIYsBzzyf39nJd35QrIwZyC6RJnIkMS9e2G/7JCv+2RBaTMhMS74c9MJ8y6g7Jx4EpWizjaB//NHqp2s4NASSiJzv0e7G7wdFVfalVNXXZlrQHKnrYyqEUDYjEZnwwfBwf770j3/2Y0l02lYDZGRXtuN4N/OO5RelBLE9yWaNGewsCk9l7ZLwSugwlZALz+eNmh5vRms6PvsKn5MEjH8Y8FnK5frUo0ES+LXbqfb5HgfLUo8FJCXOj0VcqhrlOYPQHqCXwQQ/iPcX9m6jKw3dUmqwMnA65oznIna2sj4uzvH4hCOCnofWh1SQ8TtvEbryiaE0ShIgV0saMYwQtKrknc7W54rw09BPQBQuhIDNTyard+pOgCY4qAkv1jNyiI2Lc9AaEgv7wXNe7VKK/+vK92DaTp+aPoHRZIponFIKuiIlYobW+H7qwmIkIOk/lpmYIQGI2f8BtyU61PsWtGG9qLHxJMORSxg4jmRmo2uqxHqkTWta9olGfiYvW6SWlNJd9vNhCj2ZPV+QCxJC+JzmG12/f9o23T18i6Pus3oeo4HJ67x8Cwex/GtWHpCjcVYg5okc1HOV2eP6Fx/TNcebJgrMO/YspsgG6MtB9XdUVvLcSlEw6aaWIvbnc7/MIQDhVOyAK4yGWlHM3dIaaboFkYVJY+ymDWXJ5JWFDSJHc0vGhPoO0XJdR9HZ4mFChGxrecDrYUwDrKpkS9Lvqt4JrzaqkkfeP9wtX1kpWVAKah3MwAvS/p6szANIiI7R68Xa3/Vpl9yEu6HEXkYFwrdctpv1fm8UZ9u5PPN09aUgWzwUN42fH7w3xYnOKjxiCQyXXCELr5JOjCp8wkvCkma/mdNebh5TiNgm5StFCLuJ7p5HwiJfSg+YkV9rwdqVWKQMAXVTNx8ub3S5qpkjBxvbCWjPus42RzZnqwRmXMosPwBxyMIq7YXJxfbj4Xpe2ksPKNQ4Wky35zVC1ffrWmsrf+fZEfLkN85yfvNREDLG+kGKTMwxtq6tE1+g8WI+C5BHjifYBlCrKSI7+4iMDE0CtDOETRNbxtel1kh2ZBHR1TTbj3Ur+LiMoa/0YXlBADEkHUJGXOAh7oNWweHiMAYiKYoEidsL7DYu5eXBpAK6e8uEx5NoY3sx74oAAARXslN/uSCsmsTjPQw7bgK3GLHWHm6Mfek5rMSSbpApQts86pqkiKnLFH3a8GVk9AMiqL78bHwMjb9AhcJj3Dk3C8aXzQ3m+s5Wz0c2Apujot6gtyRbWENtETdX5Nco1+HriXhHZQeUyqe8NmBTaXRCTYnHE88duqpnDEquFRavEKzzzYCQ8ESStg8FTrra4ftTGs/Fp3dw6QbNFrFRK21f4j/KiczK9EnLUZzDDGnMmlPQAs5cFRbEzUnNjeNU06B1/i25v99Z23lpNfKfXNgBfd/6k/VFzriU3BslO8wVf4SutqZCUnCIz7ERP60AwnHqb8HGblDcQgsi2eYL95ccblXoy7AqWDBEwLhR5VuFLFb4svazR9BCpqWFb6rt1fFNdfyMvgAAICbwAAWEwyDjzO7T6E0HGnBZs31U+8aJ14cblwvQG+hCrNV2e9ZZlmBrZNWsaszIif1LjaocCUAr8BI3Fwk4zZldEPzFIBX59WA7/xfq3bquxOiygKpEL/w28BiQQksyAMRarE/G9t8LEeAAAAAAA==", title:"Émote Chevaucheur de cochon qui montre ses muscles", desc:"Cadeau obtenu en installant le Store de Clash Royale sur ton écran d'accueil.", steps:["Scanne le QR ou ouvre le Store, puis connecte-toi avec ton Supercell ID.", "iPhone : Safari › Partager › Sur l'écran d'accueil. Android : Chrome › ⋮ › Ajouter à l'écran d'accueil.", "Ouvre la nouvelle icône du Store et récupère l'émote."], btn:"Ouvrir le Store", url:"https://store.supercell.com/clashroyale", added:"2026-12-28", expires:null },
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
  { game:"clashofclans", cat:"autre", limited:true, qr:true, tag:"QUOTIDIEN", repeat:"daily", btn:"Ouvrir le Store", title:"Cadeaux du Store Clash of Clans",
    desc:"Vérifie la section cadeaux gratuits du Store.",
    url:"https://store.supercell.com/clashofclans", added:"2026-12-18", expires:null },
  { game:"hayday", cat:"autre", limited:true, qr:true, tag:"QUOTIDIEN", repeat:"daily", btn:"Ouvrir le Store", title:"Cadeaux du Store Hay Day",
    desc:"Vérifie la section cadeaux gratuits du Store.",
    url:"https://store.supercell.com/hayday", added:"2026-12-18", expires:null },

  // ---- Clash Royale ----
  { game:"clashroyale", cat:"emotes", limited:true, qr:true, tag:"STORE", img:"assets/items/cr-archer-queen-emote.png", title:"Émote évolution de la Reine des archères",
    desc:"Va dans le Supercell Store de Clash Royale et réclame l'émote.", btn:"Ouvrir le Store",
    url:"https://store.supercell.com/clashroyale", added:"2026-12-27", expires:"2026-12-29 08:00" },
  { game:"clashroyale", cat:"coffres", limited:true, tag:"BONUS STORE", img:"assets/items/cr-2star-magic-chest.png", title:"Coffre magique 2 étoiles (2 Star Magic Chest)", qrImg:"assets/qr/cr-2star-magic-chest.png",
    desc:"Appuie sur la barre de bonus au bas du Supercell Store et réclame.", btn:"Ouvrir le Store",
    url:"https://store.supercell.com/clashroyale", added:"2026-11-02", expires:"2027-01-04 08:00" },
  { game:"clashroyale", cat:"banners", limited:true, tag:"BONUS STORE", img:"assets/items/cr-barbarians-banner.png", title:"Set de bannière des Barbares (Barbarians Banner Set)", qrImg:"assets/qr/cr-barbarians-banner.png",
    desc:"Appuie sur la barre de bonus au bas du Supercell Store et réclame.", btn:"Ouvrir le Store",
    url:"https://store.supercell.com/clashroyale", added:"2026-12-21", expires:"2026-12-25 08:00" },
  { game:"clashroyale", cat:"coffres", permanent:true, img:"assets/items/cr-magic-lucky-chest-dec26.png", title:"1x Coffre magique chanceux (déc. 2026)", qrImg:"assets/qr/cr-magic-lucky-chest-dec26.png",
    url:"https://link.clashroyale.com/en/?action=voucher&code=a698a593-6559-4693-a7fa-563727e01f51", added:"2026-12-17", expires:null },
  { game:"clashroyale", cat:"coffres", permanent:true, img:"assets/items/cr-magic-lucky-chest-nov26.png", title:"1x Coffre magique chanceux (nov. 2026)", qrImg:"assets/qr/cr-magic-lucky-chest-nov26.png",
    url:"https://link.clashroyale.com/en/?action=voucher&code=15d08624-6a7c-49b5-940b-54e1127659c4", added:"2026-11-20", expires:null },
  { game:"clashroyale", cat:"ressources", permanent:true, icon:"crgold", img:"assets/items/cr-gold-1000.png", title:"1000x Or", qrImg:"assets/qr/cr-gold-1000.png",
    url:"https://link.clashroyale.com/en/?action=voucher&code=2c13ee10-68de-4cc6-940e-57cfb9aebb0c", added:"2026-01-28", expires:null },
  { game:"clashroyale", cat:"emotes", permanent:true, img:"assets/items/cr-electro-giant.png", title:"Émote Électro-Géant qui regarde (Electro Giant Peek)", qrImg:"assets/qr/cr-electro-giant.png",
    url:"https://link.clashroyale.com/en/?action=voucher&code=7e43c296-949e-4e35-8e11-1096e1ddb535", added:"2026-10-18", expires:null },
  { game:"clashroyale", cat:"emotes", permanent:true, img:"assets/items/cr-princess-evo.png", title:"Émote Princesse évolution (Princess Evo)", qrImg:"assets/qr/cr-princess-evo.png",
    url:"https://link.clashroyale.com/en/?action=voucher&code=946d6edb-b658-496e-99ef-157e410846e7", added:"2026-05-21", expires:null },
  { game:"clashroyale", cat:"emotes", permanent:true, img:"assets/items/cr-boo.png", title:"Émote Boo", qrImg:"assets/qr/cr-boo.png",
    url:"https://link.clashroyale.com/en/?action=voucher&code=bf578c2b-bc44-4312-8c61-5e513b6fb817", added:"2026-01-28", expires:null },
  { game:"clashroyale", cat:"emotes", permanent:true, img:"assets/items/cr-skeleton-shield.png", title:"Émote Squelette et bouclier (Skeleton Shield Bang)", qrImg:"assets/qr/cr-skeleton-shield.png",
    url:"https://link.clashroyale.com/en/?action=voucher&code=6884f0e3-367c-4449-93ef-fb4e17ac55a1", added:"2026-02-24", expires:null },
  { game:"clashroyale", cat:"banners", permanent:true, img:"assets/items/cr-snowglobe.png", title:"Set de bannière Boule à neige (Snowglobe)", qrImg:"assets/qr/cr-snowglobe.png",
    url:"https://link.clashroyale.com/en/?action=voucher&code=c3696acf-ccbc-4fb9-b024-e520af0d66e1", added:"2026-11-26", expires:null },
  { game:"clashroyale", cat:"banners", permanent:true, img:"assets/items/cr-kiss-cup.png", title:"Set de bannière Embrasse la coupe (Kiss the Cup)", qrImg:"assets/qr/cr-kiss-cup.png",
    url:"https://link.clashroyale.com/en/?action=voucher&code=a022bc73-20fc-4cb8-bccb-34359bd7533d", added:"2026-10-23", expires:null },
  { game:"clashroyale", cat:"banners", permanent:true, img:"assets/items/cr-movie.png", title:"Set de bannière Cinéma (Movie)", qrImg:"assets/qr/cr-movie.png",
    url:"https://link.clashroyale.com/en/?action=voucher&code=691d20f2-fb4c-4193-b820-d96f517ae781", added:"2026-09-29", expires:null },
  { game:"clashroyale", cat:"banners", permanent:true, img:"assets/items/cr-ice-wizard.png", title:"Set de bannière Héros Sorcier de glace (Hero Ice Wizard)", qrImg:"assets/qr/cr-ice-wizard.png",
    url:"https://link.clashroyale.com/en/?action=voucher&code=0bf05679-0b49-4197-b42f-2ce53a4c79b8", added:"2026-08-29", expires:null },
  { game:"clashroyale", cat:"banners", permanent:true, img:"assets/items/cr-berserker.png", title:"Bannière Héros Berserker (Hero Berserker)", qrImg:"assets/qr/cr-berserker.png",
    url:"https://link.clashroyale.com/en/?action=voucher&code=02873bc1-970b-47f4-996d-e973559464f6", added:"2026-07-27", expires:null },
  { game:"clashroyale", cat:"banners", permanent:true, img:"assets/items/cr-ronin.png", title:"Bannière Ronin", qrImg:"assets/qr/cr-ronin.png",
    url:"https://link.clashroyale.com/en/?action=voucher&code=819f7582-9242-444a-a6bf-9ea3efa913e3", added:"2026-06-27", expires:null },
  { game:"clashroyale", cat:"banners", permanent:true, img:"assets/items/cr-fly-hog-frame.png", title:"Cadre de bannière Cochon volant (Fly Hog Frame)", qrImg:"assets/qr/cr-fly-hog-frame.png",
    url:"https://link.clashroyale.com/en/?action=voucher&code=f49b8488-8068-4b1a-8f9f-57e1517f2f5a", added:"2026-01-28", expires:null },
  { game:"clashroyale", cat:"banners", permanent:true, img:"assets/items/cr-fly-hog-deco.png", title:"Décoration de bannière Cochon volant (Fly Hog Decoration)", qrImg:"assets/qr/cr-fly-hog-deco.png",
    url:"https://link.clashroyale.com/en/?action=voucher&code=80486871-5620-4237-83fb-42174ddc8a83", added:"2026-01-28", expires:null },
  { game:"clashroyale", cat:"banners", permanent:true, img:"assets/items/cr-jojo-musketeer.png", title:"Bannière Mousquetaire Jojo (Jojo Musketeer)", qrImg:"assets/qr/cr-jojo-musketeer.png",
    url:"https://link.clashroyale.com/en/?action=voucher&code=94158c89-9f24-4d8c-8694-76eb087caef2", added:"2026-01-28", expires:null },
  { game:"clashroyale", cat:"banners", permanent:true, img:"assets/items/cr-clash-animals.png", title:"Bannière Animaux de Clash (Clash Animals)", qrImg:"assets/qr/cr-clash-animals.png",
    url:"https://link.clashroyale.com/en/?action=voucher&code=856a823c-c920-42f5-993a-c68d75ab02c7", added:"2026-04-27", expires:null },

  // ---- Hay Day ----
  { game:"hayday", cat:"ressources", limited:true, qr:true, tag:"MENSUEL", icon:"hddiamond", title:"5x Diamants",
    desc:"Appuie sur la barre de bonus au bas du Supercell Store et réclame.",
    btn:"Ouvrir le Store", url:"https://store.supercell.com/hayday", added:"2026-12-01", expires:"2027-01-01 08:00" },
  { game:"hayday", cat:"autre", permanent:true, img:"assets/items/hd-crate.png", code:"BCD3TG7B9KTP", title:"Caisse festive (Festive Crate) — 2e code",
    url:"https://store.supercell.com/hayday?storeCode=BCD3TG7B9KTP", qr:true, added:"2026-12-22", expires:null },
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
  { game:"clashofclans", cat:"ressources", permanent:true, title:"500 000 Élixir", img:"assets/items/coc-elixir.png",
    url:"https://link.clashofclans.com/en/?action=voucher&code=35fdbf09-c8e1-445f-997f-37814ea5510d", added:"2026-12-25", expires:null },
  { game:"clashofclans", cat:"ressources", permanent:true, title:"600 000 Élixir", img:"assets/items/coc-elixir.png",
    url:"https://link.clashofclans.com/en/?action=voucher&code=9b75195a-c0d8-4943-96c2-8e5d7514f569", added:"2026-12-25", expires:null },
  { game:"clashofclans", cat:"ressources", permanent:true, title:"700 000 Élixir", img:"assets/items/coc-elixir.png",
    url:"https://link.clashofclans.com/en/?action=voucher&code=4f2dd792-9d82-4db6-8ae2-4d374c1c678c", added:"2026-12-25", expires:null },
  { game:"clashofclans", cat:"ressources", permanent:true, title:"6 000 Élixir noir", img:"assets/items/coc-dark-elixir.png",
    url:"https://link.clashofclans.com/en/?action=voucher&code=f4cede3d-1abf-48e0-b48f-934a4208d614", added:"2026-12-25", expires:null },
  { game:"clashofclans", cat:"ressources", permanent:true, title:"6 500 Élixir noir", img:"assets/items/coc-dark-elixir.png",
    url:"https://link.clashofclans.com/en/?action=voucher&code=eb1fa994-4e60-449c-8471-52a8899b448c", added:"2026-12-25", expires:null },
  { game:"clashofclans", cat:"ressources", permanent:true, title:"7 000 Élixir noir", img:"assets/items/coc-dark-elixir.png",
    url:"https://link.clashofclans.com/en/?action=voucher&code=a2e36eae-b581-490c-9481-de550401c539", added:"2026-12-25", expires:null },
  { game:"clashofclans", cat:"ressources", permanent:true, title:"500 000 Or", img:"assets/items/coc-gold.png",
    url:"https://link.clashofclans.com/en/?action=voucher&code=6500a0cf-2a5e-481f-902a-e6b2114f7855", added:"2026-12-25", expires:null },
  { game:"clashofclans", cat:"ressources", permanent:true, title:"600 000 Or", img:"assets/items/coc-gold.png",
    url:"https://link.clashofclans.com/en/?action=voucher&code=1b61c7f1-bb39-4fdc-8a96-d136a939195e", added:"2026-12-25", expires:null },
  { game:"clashofclans", cat:"ressources", permanent:true, title:"700 000 Or", img:"assets/items/coc-gold.png",
    url:"https://link.clashofclans.com/en/?action=voucher&code=3314def3-6ab2-4f4e-893c-24dc03e238db", added:"2026-12-25", expires:null },
  { game:"clashofclans", cat:"ressources", permanent:true, title:"5x Gemmes", img:"assets/items/coc-gems.png",
    url:"https://link.clashofclans.com/en/?action=voucher&code=7e6bc9d2-17e2-42a9-b148-f66e389476d8", added:"2026-12-25", expires:null },
  { game:"clashofclans", cat:"ressources", permanent:true, title:"10x Gemmes", img:"assets/items/coc-gems.png",
    url:"https://link.clashofclans.com/en/?action=voucher&code=c7171f9c-1950-4b1f-8031-f1e88dc56fa5", added:"2026-12-25", expires:null },
  { game:"clashofclans", cat:"ressources", permanent:true, title:"Marteau de boost ouvrier (2 h)", img:"assets/items/coc-hammer-pack.png",
    url:"https://link.clashofclans.com/en/?action=voucher&code=cf429ed9-9889-44cd-a8bc-ebdc74ad6abd", added:"2026-12-25", expires:null },
  { game:"clashofclans", cat:"ressources", permanent:true, title:"Soupe studieuse (laboratoire)", img:"assets/items/coc-potion.png",
    url:"https://link.clashofclans.com/en/?action=voucher&code=23a7c320-6aa8-4539-99fd-e881fb5ec302", added:"2026-12-25", expires:null },
  { game:"clashofclans", cat:"autre", limited:true, qr:true, tag:"GRATUIT", img:"assets/items/coc-xmas-pack.png",
    title:"Joyeux Clash Noël !",
    desc:"1x Bannière bouclier, 1x Livre de combat, 1x Rune d'élixir, 1x Potion de recherche.",
    steps:["Par le Store : ouvre le Supercell Store (bouton ou QR), connecte-toi avec ton Supercell ID et appuie sur « Gratuit ».",
           "Ou en jeu : ouvre Clash of Clans, va dans la Boutique et réclame le pack gratuit."],
    btn:"Ouvrir le Store", url:"https://store.supercell.com/clashofclans", added:"2026-12-24", expires:"2027-01-07 08:00" },
  { game:"clashofclans", cat:"autre", limited:true, qr:true, tag:"GRATUIT", img:"assets/items/coc-hammer-pack.png",
    title:"Pack Marteau des bâtiments",
    desc:"1x Marteau des bâtiments, 1x Rune d'or, 3x Potion de l'ouvrier, 10x Anneau des remparts.",
    steps:["Par le Store : ouvre le Supercell Store (bouton ou QR), connecte-toi avec ton Supercell ID et appuie sur « Gratuit ».",
           "Ou en jeu : ouvre Clash of Clans, va dans la Boutique et réclame le pack gratuit."],
    btn:"Ouvrir le Store", url:"https://store.supercell.com/clashofclans", added:"2026-12-24", expires:"2027-01-07 08:00" },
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
  { game:"brawlstars", cat:"pins", permanent:true, title:"Pin Œuf Godzilla", qrImg:"assets/qr/godzilla-egg-pin.png", img:"assets/items/godzilla-egg-pin.png",
    url:"https://link.brawlstars.com/en/?action=voucher&code=cc017c48-b904-448d-9fe1-dd494e28bfd2", added:"2026-12-24", expires:null },
  { game:"brawlstars", cat:"pins", permanent:true, title:"Pin Brawlidays exclusif", qrImg:"assets/qr/brawlidays-pin.png", img:"assets/items/brawlidays-pin.png",
    url:"https://link.brawlstars.com/en/voucher/566fe70e-a81e-44b9-b8e2-58a281dc72d3/", added:"2026-12-27", expires:null },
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
  clashroyale: {
    title: "Prochaine récompense",
    hint: "Émotes, bannières, coffres ou or : une nouvelle récompense arrive régulièrement, reviens vérifier.",
    slides: [{img:"assets/items/cr-gold-1000.png"},{img:"assets/items/cr-magic-lucky-chest-dec26.png"},{img:"assets/items/cr-boo.png"},{img:"assets/items/cr-princess-evo.png"},{img:"assets/items/cr-electro-giant.png"},{img:"assets/items/cr-skeleton-shield.png"}]
  },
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
  hddiamond:   { src: "assets/items/hd-diamond.png", emoji: "💎" },
  // Clash Royale
  crgold:      { src: "assets/items/cr-gold-1000.png",             emoji: "🪙" },
  crchest:     { src: "assets/items/cr-magic-lucky-chest-dec26.png", emoji: "🧰" }
};

// Icônes défilant dans le rouleau « casino » du cadeau du jour (par jeu)
const REEL_ICONS = {
  default:      ["coins", "gems", "powerpoints", "starrdrop", "chaosdrop", "bling", "credits"],
  clashofclans: ["cocdark", "cocelixir", "cocgold", "cocgems"],
  hayday:       ["hdnail", "hddiamond", "hdholly"],
  clashroyale:  ["crgold", "crchest"]
};
// Même mot, image différente selon le jeu (ex. « gold » -> pièces Brawl Stars ou or Clash of Clans)
const GAME_ICONS = { clashofclans: { coins: "cocgold", gems: "cocgems" }, hayday: { gems: "hddiamond" }, clashroyale: { coins: "crgold" } };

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
    { date:"2026-12-28", icon:"coins", label:"100x Pièces", auto:true },
    { date:"2026-12-27", icon:"powerpoints", label:"100x Points de pouvoir" },
    { date:"2026-12-26", icon:"bling", label:"150x Bling" },
    { date:"2026-12-24", icon:"powerpoints", label:"50x Points de pouvoir" },
    { date:"2026-12-23", icon:"bling", label:"100x Bling" },
    { date:"2026-12-19", icon:"powerpoints", label:"100x Points de pouvoir" },
    { date:"2026-12-18", icon:"bling", label:"150x Bling" }
  ],
  clashofclans: [
    { date:"2026-12-28", icon:"cocelixir", label:"Élixir", auto:true },
    { date:"2026-12-27", icon:"cocgems", label:"5x Gemmes" },
    { date:"2026-12-24", icon:"cocelixir", label:"Élixir" },
    { date:"2026-12-20", icon:"cocgems", label:"5x Gemmes" }
  ],
  hayday: [
    { date:"2026-12-27", img:"assets/items/hd-snowy-hedge.png", label:"2x Haie enneigée" },
    { date:"2026-12-20", icon:"hdnail", label:"1x Clou" }
  ]
};

// Précision affichée sous le cadeau du jour (quantité selon le niveau d'hôtel de ville).
// Ajoutée toute seule : il suffit d'écrire « Élixir » ou « Or » dans DAILY_LOG.
const DAILY_NOTES = {
  clashofclans: {
    cocelixir: "6 500 (HDV 3) à 325 000 (HDV 19)",
    cocgold:   "6 500 (HDV 3) à 325 000 (HDV 19)"
  }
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
  if (/\bchests?\b|coffres?/.test(s)) return "crchest";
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

// ============================================================
//  IMAGES EN TÊTE DE CATÉGORIE, PAR JEU (remplacent l'emoji de la catégorie)
//  clé = jeu puis catégorie ; sans entrée, l'image de CATS (ou l'emoji) est utilisée
// ============================================================
const CAT_IMGS = {
  clashroyale: {
    emotes:     "assets/items/cat-cr-emotes.png",
    banners:    "assets/items/cat-cr-banners.png",
    coffres:    "assets/items/cat-cr-coffres.png",
    ressources: "assets/items/cat-cr-ressources.png"
  },
  clashofclans: {
    ressources: "assets/items/cat-coc-ressources.png"
  },
  hayday: {
    decorations: "assets/items/cat-hd-decorations.png",
    autre:       "assets/items/cat-hd-autre.png",
    ressources:  "assets/items/cat-hd-ressources.png"
  }
};
