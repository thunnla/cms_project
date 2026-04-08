type AlertProps = {
  title: string,
  message: string,
  type?: 'success' | 'error' | 'info',
}
function Alert({ title, message, type }: AlertProps) {
  return (
    <div className={`alert ${type || 'info'}`}>
      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  )
}

export default Alert