// Artigos: tema claro/escuro e idioma guardados nas mesmas chaves da home ("theme" e "locale").
(function () {
  var root = document.documentElement
  var btn = document.querySelector("[data-theme-toggle]")
  function label() {
    if (!btn) return
    var dark = root.classList.contains("dark")
    btn.setAttribute("aria-label", dark ? btn.dataset.labelLight : btn.dataset.labelDark)
  }
  label()
  if (btn) {
    btn.addEventListener("click", function () {
      var dark = !root.classList.contains("dark")
      root.classList.toggle("dark", dark)
      root.style.colorScheme = dark ? "dark" : "light"
      document.querySelectorAll('meta[name="theme-color"]').forEach(function (n) { n.setAttribute("content", dark ? "#0b2340" : "#f2efe7") })
      try { localStorage.setItem("theme", dark ? "dark" : "light") } catch {}
      label()
    })
  }
  // Ao trocar de idioma pelo seletor, a home também passa a abrir nesse idioma.
  document.querySelectorAll("[data-locale]").forEach(function (a) {
    a.addEventListener("click", function () {
      try { localStorage.setItem("locale", a.dataset.locale) } catch {}
    })
  })
})()
