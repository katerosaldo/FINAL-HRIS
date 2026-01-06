import React from 'react'

// Generic modal container
const Modal = ({ isOpen, title, children, onClose, size = 'md' }) => {
  if (!isOpen) return null

  const sizeClass =
    size === 'lg'
      ? 'max-w-3xl'
      : size === 'sm'
      ? 'max-w-md'
      : 'max-w-xl'

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40">
      <div
        className={`w-full ${sizeClass} mx-4 bg-white rounded-xl shadow-xl border border-gray-200`}
      >
        {title && (
          <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-xl leading-none"
            >
              ×
            </button>
          </div>
        )}
        <div className="px-6 py-4">{children}</div>
      </div>
    </div>
  )
}

export default Modal


