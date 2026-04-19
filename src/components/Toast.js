import '../styles/Toast.css'

const ICONS = {
	info: 'https://img.icons8.com/fluency/32/info.png',
	success: 'https://img.icons8.com/fluency/32/ok.png',
	warning: 'https://img.icons8.com/fluency/32/warning.png',
	error: 'https://img.icons8.com/fluency/32/cancel.png',
}

function ToastContainer({ toasts }) {
	if (toasts.length === 0) return null

	return (
		<div className='lmj-toast-container'>
			{toasts.map(({ id, message, type }) => (
				<div key={id} className={`lmj-toast lmj-toast--${type}`}>
					<img src={ICONS[type]} alt={type} className='lmj-toast-icon' />
					<span className='lmj-toast-message'>{message}</span>
				</div>
			))}
		</div>
	)
}

export default ToastContainer