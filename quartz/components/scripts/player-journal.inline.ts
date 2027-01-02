(() => {
  function init() {
    const journal = document.querySelector<HTMLElement>(".af-journal")
    if (!journal || journal.dataset.ready) return
    journal.dataset.ready = "true"

    const tabs = [...journal.querySelectorAll<HTMLButtonElement>('[role="tab"]')]
    const panels = [...journal.querySelectorAll<HTMLElement>('[role="tabpanel"]')]

    function select(index: number, updateUrl: boolean) {
      tabs.forEach((tab, position) => {
        tab.setAttribute("aria-selected", String(position === index))
        tab.tabIndex = position === index ? 0 : -1
        panels[position].hidden = position !== index
      })

      const frame = panels[index].querySelector<HTMLIFrameElement>("iframe")
      if (frame?.dataset.src && !frame.hasAttribute("src")) frame.src = frame.dataset.src
      if (updateUrl) {
        const url = new URL(location.href)
        if (index === 1) url.searchParams.set("vista", "notas")
        else url.searchParams.delete("vista")
        history.replaceState(history.state, "", url)
      }
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => select(index, true))
      tab.addEventListener("keydown", (event) => {
        const shortcuts: Partial<Record<string, number>> = { ArrowLeft: 1 - index, ArrowRight: 1 - index, Home: 0, End: 1 }
        const next = shortcuts[event.key]
        if (next === undefined) return
        event.preventDefault()
        select(next, true)
        tabs[next].focus()
      })
    })
    select(new URLSearchParams(location.search).get("vista") === "notas" ? 1 : 0, false)
  }

  document.addEventListener("nav", init)
  document.addEventListener("render", init)
  init()
})()
