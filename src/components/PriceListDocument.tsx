import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist'

const pdfPath = `${import.meta.env.BASE_URL}assets/price-list.pdf`

export function PriceListDocument() {
  const { t } = useTranslation()
  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)
  const [document, setDocument] = useState<PDFDocumentProxy | null>(null)
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const node = rootRef.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShouldLoad(true)
        observer.disconnect()
      }
    }, { rootMargin: '250px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!shouldLoad) return
    let cancelled = false
    let loadingTask: { promise: Promise<PDFDocumentProxy>; destroy: () => Promise<void> } | undefined
    async function loadDocument() {
      try {
        const [pdfjs, worker] = await Promise.all([
          import('pdfjs-dist'),
          import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
        ])
        if (cancelled) return
        pdfjs.GlobalWorkerOptions.workerSrc = worker.default
        loadingTask = pdfjs.getDocument({ url: pdfPath })
        const pdf = await loadingTask.promise
        if (cancelled) return
        setDocument(pdf)
        setPageCount(pdf.numPages)
        setFailed(false)
      } catch (error) {
        if (cancelled) return
        console.error('Unable to load the price-list PDF.', error)
        setFailed(true)
        setLoading(false)
      }
    }
    void loadDocument()
    return () => {
      cancelled = true
      if (loadingTask) void loadingTask.destroy()
    }
  }, [shouldLoad])

  useEffect(() => {
    const pdfDocument = document
    const targetCanvas = canvasRef.current
    if (!pdfDocument || !targetCanvas) return
    let cancelled = false
    let renderTask: RenderTask | undefined

    async function renderPage(pdf: PDFDocumentProxy, canvas: HTMLCanvasElement) {
      setLoading(true)
      setFailed(false)
      try {
        const pdfPage = await pdf.getPage(page)
        if (cancelled) return
        const viewport = pdfPage.getViewport({ scale: 1.3 })
        const context = canvas.getContext('2d', { alpha: false })
        if (!context) throw new Error('Canvas 2D context is unavailable.')
        canvas.width = Math.ceil(viewport.width)
        canvas.height = Math.ceil(viewport.height)
        renderTask = pdfPage.render({ canvas, canvasContext: context, viewport })
        await renderTask.promise
        if (!cancelled) setLoading(false)
      } catch (error) {
        if (cancelled) return
        console.error(`Unable to render price-list page ${page}.`, error)
        setFailed(true)
        setLoading(false)
      }
    }

    void renderPage(pdfDocument, targetCanvas)
    return () => {
      cancelled = true
      renderTask?.cancel()
    }
  }, [document, page])

  return (
    <div ref={rootRef} className="pdf-reader">
      <div className="pdf-reader-toolbar">
        <button type="button" className="pdf-page-button" onClick={() => setPage((value) => Math.max(1, value - 1))} disabled={page <= 1 || loading} aria-label={t('pdfPrevious')}>
          <ChevronLeft size={18} />
        </button>
        <span aria-live="polite">{pageCount ? t('pdfPageIndicator', { current: page, total: pageCount }) : t('pdfLoading')}</span>
        <button type="button" className="pdf-page-button" onClick={() => setPage((value) => Math.min(pageCount, value + 1))} disabled={!pageCount || page >= pageCount || loading} aria-label={t('pdfNext')}>
          <ChevronRight size={18} />
        </button>
      </div>
      <div className="pdf-canvas-wrap">
        {loading && !failed && <p className="pdf-status" role="status">{t('pdfLoading')}</p>}
        {failed && <p className="pdf-status pdf-error" role="alert">{t('pdfError')}</p>}
        <canvas ref={canvasRef} className={failed ? 'pdf-canvas is-hidden' : 'pdf-canvas'} aria-label={t('pdfPageIndicator', { current: page, total: pageCount })} />
      </div>
    </div>
  )
}
