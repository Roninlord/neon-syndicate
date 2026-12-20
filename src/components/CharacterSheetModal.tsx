import { useEffect, useId, useRef, useState } from 'react'
import { site } from '../data/site'
import { CloseIcon } from './Icons'

interface CharacterSheetModalProps {
  open: boolean
  onClose: () => void
}

export function CharacterSheetModal({ open, onClose }: CharacterSheetModalProps) {
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)
  const art = site.artwork
  const [zoomed, setZoomed] = useState(false)

  useEffect(() => {
    if (!open) return

    const previous = document.activeElement
    closeRef.current?.focus()
    document.body.classList.add('sheet-open')

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('sheet-open')
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="sheet-modal" role="presentation">
      <button
        className="sheet-backdrop"
        type="button"
        aria-label={art.sheetClose}
        onClick={onClose}
      />
      <div
        className="sheet-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="sheet-dialog-bar">
          <h2 id={titleId}>{art.cardTitle} character sheet</h2>
          <div className="sheet-dialog-actions">
            <button
              className="sheet-zoom"
              type="button"
              aria-pressed={zoomed}
              onClick={() => setZoomed((value) => !value)}
            >
              {zoomed ? art.sheetFit : art.sheetZoom}
            </button>
            <button
              ref={closeRef}
              className="sheet-close"
              type="button"
              onClick={onClose}
            >
              <CloseIcon className="icon" />
              <span className="sr-only">{art.sheetClose}</span>
            </button>
          </div>
        </div>
        <div className={`sheet-dialog-body${zoomed ? ' is-zoomed' : ''}`}>
          <img
            src={art.sheetSrc}
            alt={art.sheetAlt}
            width={art.sheetWidth}
            height={art.sheetHeight}
          />
        </div>
      </div>
    </div>
  )
}
