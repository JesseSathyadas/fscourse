import PropTypes from 'prop-types'
import styled from 'styled-components'

const Alert = styled.div`
  border-radius: 9px; padding: .85rem 1rem; margin: 1rem 0;
  font-weight: 650; border: 1px solid;
  color: ${props => props.$type === 'error' ? '#a12631' : '#146c43'};
  background: ${props => props.$type === 'error' ? '#fff0f1' : '#eaf7ef'};
  border-color: ${props => props.$type === 'error' ? '#f0b4ba' : '#a8dfbd'};
`

const Notification = ({ message, type = 'success' }) => (
  message ? <Alert className={`notification ${type}`} $type={type} role="alert">{message}</Alert> : null
)
Notification.propTypes = { message: PropTypes.string, type: PropTypes.oneOf(['success', 'error']) }
export default Notification
