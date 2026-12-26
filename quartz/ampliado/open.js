;(() => {
  if (window.__arkeoExpanded) return
  window.__arkeoExpanded = true
  let modal
  function toggle() {
    if (modal) {
      modal.close()
      return
    }
    const d = document.createElement("dialog"),
      frame = document.createElement("iframe")
    d.style.cssText =
      "padding:0;border:0;max-width:none;max-height:none;width:100vw;height:100dvh;background:#080b12;overflow:hidden"
    frame.title = "Vista gráfica de Arkeo Ficta"
    frame.style.cssText = "width:100%;height:100%;border:0;display:block"
    const root = (document.body.dataset.basepath || "").replace(/\/$/, "")
    frame.src = root + "/static/arkeoficta-graph.html?v=__GRAPH_BUILD__"
    const close = document.createElement("button")
    close.textContent = "×"
    close.title = "Cerrar grafo (Esc)"
    close.setAttribute("aria-label", "Cerrar grafo")
    close.style.cssText =
      "position:absolute;right:10px;top:13px;width:34px;height:34px;cursor:pointer;border:1px solid #354354;background:#101622;color:#a8c6f5;font:22px sans-serif;border-radius:6px"
    close.onclick = () => d.close()
    frame.onload = () => {
      try {
        if (!frame.contentDocument?.getElementById("stage")) return
        frame.contentWindow.focus()
      } catch {}
    }
    d.onclose = () => {
      d.remove()
      modal = null
    }
    d.append(frame, close)
    document.body.append(d)
    modal = d
    d.showModal()
  }
  document.addEventListener(
    "click",
    (e) => {
      if (e.target.closest?.(".global-graph-icon")) {
        e.preventDefault()
        e.stopImmediatePropagation()
        toggle()
      }
    },
    true,
  )
  window.addEventListener(
    "keydown",
    (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "g" && document.querySelector(".graph")) {
        e.preventDefault()
        e.stopImmediatePropagation()
        toggle()
      }
    },
    true,
  )
  window.addEventListener("message", (e) => {
    if (
      modal &&
      e.source === modal.querySelector("iframe").contentWindow &&
      e.origin === location.origin &&
      e.data === "arkeograph-close"
    )
      modal.close()
  })
  document.addEventListener("prenav", () => modal?.close())
})()
