import React from 'react'
import Modal from './Modal'

// Reusable confirmation dialog for delete/critical actions
const ConfirmDialog = ({
  isOpen,
  title = 'Confirm Action',
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  onConfirm,
  onCancel,
}) => {
  const confirmClass =
    variant === 'danger'
      ? 'btn-danger'
      : variant === 'primary'
      ? 'btn-primary'
      : 'btn-secondary'

  return (
    <Modal isOpen={isOpen} title={title} onClose={onCancel} size="sm">
      <p className="text-sm text-gray-700 mb-6">{message}</p>
      <div className="flex justify-end space-x-3">
        <button type="button" onClick={onCancel} className="btn-secondary">
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className={`${confirmClass} min-w-[90px]`}
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  )
}

export default ConfirmDialog


