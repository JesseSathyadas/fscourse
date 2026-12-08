import { forwardRef, useImperativeHandle, useState } from 'react'
import PropTypes from 'prop-types'

const Togglable = forwardRef(({ buttonLabel, children }, ref) => {
  const [visible, setVisible] = useState(false)
  const toggleVisibility = () => setVisible(value => !value)

  useImperativeHandle(ref, () => ({ toggleVisibility }))

  return (
    <div className="togglable">
      {!visible && <button type="button" onClick={toggleVisibility}>{buttonLabel}</button>}
      {visible && <div className="togglable-content">
        {children}
        <button type="button" onClick={toggleVisibility}>Cancel</button>
      </div>}
    </div>
  )
})
Togglable.displayName = 'Togglable'
Togglable.propTypes = {
  buttonLabel: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
}
export default Togglable
