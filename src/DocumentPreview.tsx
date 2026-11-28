import { useEffect, useRef, useState } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import { ArrowLeft, ArrowRight, Minus, Plus, RotateCw } from 'lucide-react'
import 'react-pdf/dist/Page/TextLayer.css'
import 'react-pdf/dist/Page/AnnotationLayer.css'

pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString()

export default function DocumentPreview({source}: {source: string}) {
  const viewport = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(540)
  const [page, setPage] = useState(1)
  const [pages, setPages] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [rotation, setRotation] = useState(0)

  useEffect(() => {
    const element = viewport.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(200, Math.floor(entry.contentRect.width - 18))))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return <div className="document-preview">
    <div className="document-toolbar" role="group" aria-label="PDF viewer controls">
      <button type="button" disabled={page <= 1} onClick={() => {setPage(page - 1); setRotation(0)}} aria-label="Previous page"><ArrowLeft size={18}/></button>
      <span aria-live="polite">Page {page}{pages ? ' of ' + pages : ''}</span>
      <button type="button" disabled={page >= pages} onClick={() => {setPage(page + 1); setRotation(0)}} aria-label="Next page"><ArrowRight size={18}/></button>
      <button type="button" disabled={zoom <= 1} onClick={() => setZoom(zoom - .25)} aria-label="Zoom out"><Minus size={18}/></button>
      <button type="button" disabled={zoom >= 2} onClick={() => setZoom(zoom + .25)} aria-label="Zoom in"><Plus size={18}/></button>
      <button type="button" disabled={!pages} onClick={() => setRotation((rotation + 90) % 360)} aria-label="Rotate page"><RotateCw size={18}/></button>
    </div>
    <div className="document-viewport" ref={viewport} tabIndex={0} aria-label="Document page">
      <Document file={source} loading={<p role="status">Opening document…</p>} error={<p role="status">Preview is unavailable. Use Open original or Download below.</p>} onLoadSuccess={({numPages}) => setPages(numPages)}>
        <Page pageNumber={page} width={width} scale={zoom} rotate={rotation || undefined}/>
      </Document>
    </div>
  </div>
}
