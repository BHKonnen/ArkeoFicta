;(() => {
  if (window.__arkeoInicio) return
  window.__arkeoInicio = true
  const icons = [
    "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
    "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M2 12h20 M12 2q-9 10 0 20 9-10 0-20",
    "M7 7 11 15M14 15 18 7M7 5h10M7 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0 M22 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0 M15 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
    "M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M3 21v-2a7 5 0 0 1 14 0v2 M17 5q6 3 0 6 M19 15q3 1 3 6",
    "M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
    "M3 12a9 9 0 1 1 2 6 M3 6v6h6 M12 7v5l4 2",
    "M12 2 22 8 20 19 12 22 4 19 2 8Z M12 2 6 16H18L12 2 M2 8 6 16 12 22 18 16 22 8",
    "M12 2 21 6v6q0 6-9 10-9-4-9-10V6z M8 12l3 3 5-6",
    "M3 5h18v16H3z M3 10h18 M8 3v4 M16 3v4 M7 14h2 M13 14h3 M7 17h2",
    "M3 4q5-2 9 1 4-3 9-1v16q-5-2-9 1-4-3-9-1zM12 5v16",
    "M3 5h14v15H5q-2 0-2-2z M17 9h4v9q0 2-2 2h-2 M6 9h8 M6 13h8 M6 17h4",
    "M12 2 15 8 22 9 17 14 18 21 12 18 6 21 2 9 9 8Z",
    "M12 3v12 M12 3 19 11h-7 M9 7 5 12h4z M2 15h20l-4 5H6Z",
    "M5 2h10l4 4v16H5z M14 2v5h5 M9 11h6 M9 15h6",
  ]
  const icon = (i) => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"),
      p = document.createElementNS(svg.namespaceURI, "path")
    svg.setAttribute("viewBox", "0 0 24 24")
    svg.setAttribute("aria-hidden", "true")
    p.setAttribute("d", icons[i])
    p.setAttribute("fill", "none")
    p.setAttribute("stroke", "currentColor")
    p.setAttribute("stroke-width", "1.7")
    p.setAttribute("stroke-linejoin", "round")
    p.setAttribute("stroke-linecap", "round")
    svg.append(p)
    return svg
  }
  function init() {
    const body = document.body
    if (body.dataset.slug !== "index") {
      body.classList.remove("organizada")
      return
    }
    const article =
      document.querySelector("#quartz-body article .markdown-rendered") ||
      document.querySelector("#quartz-body article")
    if (!article || article.querySelector("#af-start")) return
    const sections = [...article.querySelectorAll("h2")]
    if (
      sections.length !== 4 ||
      (!article.querySelector("#accesos-rápidos,#accesos-rapidos") &&
        !sections[1].textContent.includes("Accesos rápidos"))
    )
      return
    const links = (el) => [...el.querySelectorAll('a:not([role="anchor"])')]
    const parts = sections.map((h) => {
      let els = []
      for (let e = h.nextElementSibling; e && e.tagName !== "H2"; e = e.nextElementSibling) els.push(e)
      return els
    })
    const quick = parts[1].flatMap(links)
    if (quick.length < 6) return
    const div = (cls) => {
      let e = document.createElement("div")
      e.className = cls
      return e
    }
    const start = div("home"),
      intro = div("intro"),
      grid = div("quick")
    start.id = "af-start"
    function heading(i, tag) {
      let e = document.createElement(tag)
      e.id = sections[i].id
      e.textContent = sections[i].textContent.trim()
      return e
    }
    const welcome = heading(0, "h1")
    intro.append(welcome, ...parts[0])
    grid.id = sections[1].id
    grid.setAttribute("aria-label", "Accesos rápidos")
    quick.forEach((a, i) => {
      if (icons[i]) a.prepend(icon(i))
      if (a.dataset.slug === "static/arkeoficta-graph" || a.pathname.endsWith("/arkeoficta-graph.html")) {
        a.onclick = (event) => {
          const expand = document.querySelector(".global-graph-icon")
          if (!expand || !window.__arkeoExpanded) return
          event.preventDefault()
          event.stopPropagation()
          expand.click()
        }
      }
      grid.append(a)
    })
    start.append(intro, grid)
    const root = (body.dataset.basepath || "").replace(/\/$/, "")
    let catalog
    async function openList(name) {
      let dialog = document.createElement("dialog")
      dialog.id = "listado"
      dialog.innerHTML =
        '<button aria-label="Cerrar">×</button><strong></strong><input type="search" aria-label="Buscar por nombre" placeholder="Buscar por nombre"><div>Cargando…</div>'
      dialog.querySelector("strong").textContent = name
      const input = dialog.querySelector("input"),
        box = dialog.querySelector("div")
      dialog.querySelector("button").onclick = () => dialog.close()
      dialog.onclose = () => dialog.remove()
      body.append(dialog)
      dialog.showModal()
      input.focus()
      try {
        if (!catalog) {
          const res = await fetch(root + "/static/arkeo-inicio.json?v=__HOME_VERSION__")
          if (!res.ok) throw Error()
          catalog = await res.json()
        }
        const norm = (s) =>
          s
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
        input.oninput = () => {
          box.replaceChildren()
          for (const [title, slug] of catalog[name])
            if (norm(title).includes(norm(input.value))) {
              let a = document.createElement("a")
              a.textContent = title
              a.className = "item"
              a.href = root + "/" + slug.split("/").map(encodeURIComponent).join("/")
              a.onclick = () => dialog.close()
              box.append(a)
            }
          if (!box.children.length) box.textContent = "Sin resultados"
        }
        input.oninput()
      } catch {
        box.replaceChildren(quick[0].cloneNode(true))
      }
    }
    for (let n of [2, 3]) {
      const wrapper = div(n === 2 ? "play" : "topics")
      let block = null,
        j = 6
      for (let el of parts[n]) {
        if (el.tagName === "H3") {
          block = div("group")
          let title = document.createElement("h3")
          title.textContent = el.textContent.trim()
          title.id = el.id
          block.append(title)
          wrapper.append(block)
          continue
        }
        if (!block) continue
        for (const a of links(el)) {
          const name = a.textContent.trim()
          if (n === 2 && icons[j]) a.prepend(icon(j++))
          if (name === "Homebrew" || name === "Handouts") {
            a.setAttribute("data-no-popover", "true")
            a.onclick = (e) => {
              e.preventDefault()
              e.stopPropagation()
              openList(name)
            }
          }
          block.append(a)
        }
      }
      start.append(heading(n, "h2"), wrapper)
    }
    article.replaceChildren(start)
    body.classList.add("organizada")
    const side = document.querySelector(".left.sidebar"),
      search = document.querySelector(".page-header .search")
    if (side) {
      const jump = div("af-jump")
      for (let [name, href, i] of [
        ["Inicio", "#" + welcome.id, 1],
        ["Directorio", quick[0].href, 0],
        ["Personajes", quick[3].href, 3],
        ["Durante la partida", "#" + sections[2].id, 6],
      ]) {
        const a = document.createElement("a")
        a.href = href
        a.textContent = name
        a.prepend(icon(i))
        jump.append(a)
      }
      side.insertBefore(jump, side.querySelector(".recent-notes"))
      if (search) side.insertBefore(search, jump)
    }
  }
  document.addEventListener("nav", init)
  document.addEventListener("render", init)
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init)
  else init()
})()
