const Notification=({message,type='success'})=>message?<div className={`notification ${type}`} role="status">{message}</div>:null
export default Notification
