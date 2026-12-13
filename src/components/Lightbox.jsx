import Modal from './Modal.jsx'

export default function Lightbox({ image, onClose }) {
  return (
    <Modal title={image.caption ?? 'Certificate'} onClose={onClose}>
      <img src={image.src} alt={image.alt} className="mx-auto max-h-[70dvh] w-auto max-w-full" />
    </Modal>
  )
}
