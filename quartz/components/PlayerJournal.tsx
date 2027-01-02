import type { QuartzComponent } from "./types"
import links from "./player-journal-links.json"
// @ts-expect-error Quartz bundles inline scripts as strings.
import journalTabs from "./scripts/player-journal.inline"

const panels = [
  {
    key: "tramas",
    label: "Tramas",
    url: links.kanban,
    title: "Tablero colaborativo de tramas",
    instructions: "Filtra por personaje o grupo y abre una tarjeta para consultar sus pistas.",
  },
  {
    key: "notas",
    label: "Notas",
    url: links.pad,
    title: "Documento colaborativo de notas",
    instructions: "Escribid juntos y enlazad las fichas de la wiki. Los cambios se guardan automáticamente.",
  },
] as const

export const PlayerJournal: QuartzComponent = ({ fileData }) => {
  if (fileData.slug !== "bitacora-jugadores") return null

  return (
    <section class="af-journal">
      <a class="internal" href="./">Inicio de la wiki</a>
      <div class="af-tabs" role="tablist" aria-label="Bitácora de jugadores">
        {panels.map(({ key, label }, index) => (
          <button type="button" role="tab" id={`journal-tab-${key}`}
            aria-controls={`journal-panel-${key}`} aria-selected={index === 0} tabIndex={index === 0 ? 0 : -1}>
            {label}
          </button>
        ))}
      </div>
      {panels.map(({ key, url, title, instructions }, index) => (
        <div id={`journal-panel-${key}`} role="tabpanel" aria-labelledby={`journal-tab-${key}`} hidden={index !== 0}>
          <div class="af-journal-tools">
            <p>{instructions}</p>
            <a href={url.replace(/\/embed\/$/, "/")} target="_blank" rel="noopener noreferrer" data-no-spa="true">
              Abrir en pantalla completa ↗
            </a>
          </div>
          {key === "tramas" && <p class="af-journal-mobile">Desliza el tablero para ver las demás columnas.</p>}
          <iframe title={title} src={index === 0 ? url : undefined} data-src={url}
            allow="clipboard-read; clipboard-write" allowFullScreen referrerPolicy="no-referrer" />
        </div>
      ))}
    </section>
  )
}

PlayerJournal.afterDOMLoaded = journalTabs
