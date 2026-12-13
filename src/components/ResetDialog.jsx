import Modal from './Modal.jsx'

export default function ResetDialog({ onConfirm, onClose }) {
  return (
    <Modal title="Reset the investigation?" onClose={onClose}>
      <p>This clears your mission progress and returns you to the opening screen.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button className="btn bg-red-900 text-cream" onClick={onConfirm}>Reset investigation</button>
        <button className="btn-line" onClick={onClose}>Keep progress</button>
      </div>
    </Modal>
  )
}
