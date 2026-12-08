import PropTypes from 'prop-types'
const Notification = ({ message, type = 'success' }) => (
  message ? <div className={`notification ${type}`} role="alert">{message}</div> : null
)
Notification.propTypes = { message: PropTypes.string, type: PropTypes.oneOf(['success', 'error']) }
export default Notification
