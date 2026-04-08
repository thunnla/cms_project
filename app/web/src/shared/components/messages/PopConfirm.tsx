import React from 'react'
import Button from '../ui/Button'

type PopConfirmProps = {
  title: string,
  onConfirm: () => void,
  onCancel: () => void,
  confirmText?: string,
  cancelText?: string,
}

function PopConfirm({ title, onConfirm, onCancel, confirmText, cancelText }: PopConfirmProps) {
  return (
    <div>
      <p>{title}</p>
      <Button title={confirmText} onClick={onConfirm} variant="contained" disabled={false} type="button" loading={false}>
        {confirmText || 'Confirm'}
      </Button>
      <Button title={cancelText} onClick={onCancel} variant="text" disabled={false} type="button" loading={false}>
        {cancelText || 'Cancel'}
      </Button>
    </div>
  )
}

export default PopConfirm