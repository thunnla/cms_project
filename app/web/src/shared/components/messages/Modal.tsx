import React from 'react'
import Button from '../ui/Button'

type ModalProps = {
  onClose: () => void,
  title: string,
  children: React.ReactNode,
}

function Modal({ onClose, title, children }: ModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center" onClick={onClose}>
        <div className="bg-white p-6 rounded-lg" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header flex justify-between items-center mb-4">
                <h2>{title}</h2>
                <Button 
                    title="Close" 
                    onClick={onClose} 
                    variant="text"
                    disabled={false}
                    type="button"
                    loading={false}
                >
                    Close
                </Button>
            </div>
            <div className="modal-body">
                {children}
            </div>
        </div>
    </div>
  )
}

export default Modal