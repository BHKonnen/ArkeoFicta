(() => {
  function init() {
    const root = document.querySelector<HTMLElement>(".af-gallery")
    if (!root || root.dataset.kumuTabsReady) return
    root.dataset.kumuTabsReady = "true"

    const characters = root.querySelector<HTMLElement>("#af-characters-panel")!
    const kumu = root.querySelector<HTMLElement>("#af-kumu-panel")!
    const tabs = [...root.querySelectorAll<HTMLButtonElement>(".af-tabs button")]
    const frame = kumu.querySelector<HTMLIFrameElement>("iframe")!

    function selectTab(index: number) {
      characters.hidden = index !== 0
      kumu.hidden = index !== 1
      for (const [tabIndex, tab] of tabs.entries()) {
        tab.setAttribute("aria-selected", String(tabIndex === index))
        tab.tabIndex = tabIndex === index ? 0 : -1
      }
      if (index === 1 && !frame.hasAttribute("src")) frame.src = frame.dataset.src!
    }

    for (const [index, tab] of tabs.entries()) {
      tab.addEventListener("click", () => selectTab(index))
      tab.addEventListener("keydown", (event) => {
        const shortcuts: Partial<Record<string, number>> = { ArrowLeft: 1 - index, ArrowRight: 1 - index, Home: 0, End: 1 }
        const next = shortcuts[event.key]
        if (next === undefined) return
        event.preventDefault()
        selectTab(next)
        tabs[next].focus()
      })
    }
    if (new URLSearchParams(location.search).get("vista") === "kumu") selectTab(1)
  }

  document.addEventListener("nav", init)
  document.addEventListener("render", init)
  init()
})()
