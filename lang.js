// Choix de la langue : traduction automatique Google à partir du français
(() => {
  const LANGS = { fr: "Français", en: "English", de: "Deutsch", es: "Español", ja: "日本語", "zh-CN": "中文", ar: "العربية" };
  let lang = "fr";
  try { lang = localStorage.getItem("lang") || "fr"; } catch (e) {}
  if (!LANGS[lang]) lang = "fr";

  const sel = document.createElement("select");
  sel.className = "langsel notranslate";
  sel.setAttribute("aria-label", "Langue / Language");
  Object.entries(LANGS).forEach(([k, n]) => sel.add(new Option("🌐 " + n, k, false, k === lang)));
  const p = document.querySelector(".top p"); p ? p.after(sel) : document.body.prepend(sel);

  const setCookie = v => document.cookie = "googtrans=" + v + ";path=/" + (v ? "" : ";max-age=0");
  sel.onchange = () => {
    try { localStorage.setItem("lang", sel.value); } catch (e) {}
    setCookie(sel.value === "fr" ? "" : "/fr/" + sel.value);
    location.reload();
  };

  const css = document.createElement("style");
  css.textContent = ".langsel{display:block;margin:0 0 10px auto;padding:4px 10px;border-radius:10px;border:2px solid #4640b0;background:#201c5a;color:#fff;font:inherit;font-size:.82rem}" +
    ".goog-te-banner-frame,iframe.skiptranslate,#goog-gt-tt,#gt{display:none!important}body{top:0!important}";
  document.head.append(css);

  if (lang === "fr") return setCookie("");
  setCookie("/fr/" + lang);
  // changement de jeu : on recharge pour que Google traduise toute la nouvelle page
  addEventListener("hashchange", () => location.reload());
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  // les chiffres des comptes à rebours et le pseudo ne sont pas traduits
  const keep = () => document.querySelectorAll(".cd b, [data-exp] b, #crName").forEach(e => e.classList.add("notranslate"));
  keep();
  new MutationObserver(keep).observe(document.body, { childList: true, subtree: true });

  const box = document.createElement("div"); box.id = "gt"; document.body.append(box);
  window.gtInit = () => new google.translate.TranslateElement({ pageLanguage: "fr", includedLanguages: Object.keys(LANGS).join(","), autoDisplay: false }, "gt");
  const s = document.createElement("script");
  s.src = "https://translate.google.com/translate_a/element.js?cb=gtInit";
  document.body.append(s);
})();
