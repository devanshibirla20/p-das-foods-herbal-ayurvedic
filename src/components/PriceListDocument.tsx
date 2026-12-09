import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import type { OnProgressParameters, PDFDocumentLoadingTask, PDFDocumentProxy, RenderTask } from 'pdfjs-dist'

const pdfPath = `${import.meta.env.BASE_URL}assets/price-list.pdf`

export function PriceListDocument() {
  const { t } = useTranslation()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)
  const [document, setDocument] = useState<PDFDocumentProxy | null>(null)
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)
  const [progress, setProgress] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!shouldLoad) return
    let cancelled = false
    let loadingTask: PDFDocumentLoadingTask | undefined
    async function loadDocument() {
      try {
        const [pdfjs, worker] = await Promise.all([
          import('pdfjs-dist'),
          import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
        ])
        if (cancelled) return
        pdfjs.GlobalWorkerOptions.workerSrc = worker.default
        loadingTask = pdfjs.getDocument({ url: pdfPath })
        loadingTask.onProgress = ({ loaded, total }: OnProgressParameters) => {
          if (cancelled || !total) return
          setProgress(Math.min(100, Math.round((loaded / total) * 100)))
        }
        const pdf = await loadingTask.promise
        if (cancelled) return
        setProgress(100)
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

  if (!shouldLoad) {
    return (
      <div className="pdf-reader pdf-preview-prompt">
        <p>{t('pdfPreviewPrompt')}</p>
        <button className="button button-outline" type="button" onClick={() => setShouldLoad(true)}>{t('pdfLoadPreview')}</button>
      </div>
    )
  }

  return (
    <div className="pdf-reader">
      <div className="pdf-reader-toolbar">
        <button type="button" className="pdf-page-button" onClick={() => setPage((value) => Math.max(1, value - 1))} disabled={page <= 1 || loading} aria-label={t('pdfPrevious')}>
          <ChevronLeft size={18} />
        </button>
        <span aria-live="polite">{pageCount ? t('pdfPageIndicator', { current: page, total: pageCount }) : null}</span>
        <button type="button" className="pdf-page-button" onClick={() => setPage((value) => Math.min(pageCount, value + 1))} disabled={!pageCount || page >= pageCount || loading} aria-label={t('pdfNext')}>
          <ChevronRight size={18} />
        </button>
      </div>
      <div className="pdf-canvas-wrap">
        {loading && !failed && <p className="pdf-status" role="status">{progress === null ? t('pdfLoading') : t('pdfLoadingProgress', { progress })}</p>}
        {failed && <p className="pdf-status pdf-error" role="alert">{t('pdfError')}</p>}
        <canvas ref={canvasRef} className={failed ? 'pdf-canvas is-hidden' : 'pdf-canvas'} aria-label={t('pdfPageIndicator', { current: page, total: pageCount })} />
      </div>
    </div>
  )
}
