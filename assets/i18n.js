(function () {
  const titles = {
    en: "Janak (Manya) weds Jitin — Wedding Invitation · 23 January 2027",
    hi: "आयु० जनक (मान्या) एवं चि० जितिन — शुभविवाह · 23 जनवरी 2027"
  };
  const descriptions = {
    en: "Join us for Janak (Manya) and Jitin’s wedding on Saturday, 23 January 2027 at M.C.T. Farm House, Raj Nagar Extension, Ghaziabad.",
    hi: "आयु० जनक (मान्या) एवं चि० जितिन के शुभविवाह में सादर आमन्त्रित हैं — शनिवार, 23 जनवरी 2027, M.C.T. फार्म हाउस, राजनगर एक्सटेंशन, गाजियाबाद।"
  };

  function currentLang() {
    return new URLSearchParams(location.search).get("lang") === "hi" ? "hi" : "en";
  }

  function applyLang(lang) {
    const next = lang === "hi" ? "hi" : "en";
    document.documentElement.lang = next;
    document.title = titles[next];
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogTitle) ogTitle.setAttribute("content", titles[next]);
    if (ogDesc) ogDesc.setAttribute("content", descriptions[next]);
  }

  applyLang(currentLang());
  document.addEventListener("DOMContentLoaded", () => applyLang(currentLang()));
})();
