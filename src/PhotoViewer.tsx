import { useState } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import Captions from 'yet-another-react-lightbox/plugins/captions'
import Fullscreen from 'yet-another-react-lightbox/plugins/fullscreen'
import Zoom from 'yet-another-react-lightbox/plugins/zoom'
import 'yet-another-react-lightbox/styles.css'
import 'yet-another-react-lightbox/plugins/captions.css'
import type { Media } from './content'

export default function PhotoViewer({items, index, onClose}: {items: Media[]; index: number; onClose: () => void}) {
  const [open, setOpen] = useState(true)
  return <Lightbox
    open={open}
    close={() => setOpen(false)}
    on={{exited: onClose}}
    index={index}
    slides={items.map(item => ({src: item.localPath || item.url || '', alt: item.alt || item.title, title: item.title, description: item.caption}))}
    plugins={[Captions, Fullscreen, Zoom]}
    carousel={{preload: 1}}
    controller={{closeOnBackdropClick: true, aria: true}}
  />
}
