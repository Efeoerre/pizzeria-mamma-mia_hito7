const Alert = ({ type, message }) => {
  if (!message) return null;

  const alertClass = type === 'success' ? 'alert-success' : 'alert-danger';
  const icon = type === 'success' ? '✅' : '❌';

  return (
    <div className={`alert ${alertClass}`} role="alert">
      {icon} {message}
    </div>
  );
};

export default Alert;
