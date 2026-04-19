import { useState } from 'react'
import { useToast } from './ToastContext'
import '../styles/Footer.css'

function Footer() {
	const [inputValue, setInputValue] = useState('')
	const showToast = useToast()

	function handleBlur() {
		if (inputValue && !inputValue.includes('@')) {
			showToast("Adresse invalide — il manque le @ 😥", 'error')
		}
	}

	function handleSubmit() {
		if (!inputValue) {
			showToast('Veuillez entrer votre adresse email.', 'warning')
		} else if (!inputValue.includes('@')) {
			showToast("Adresse invalide — il manque le @ 😥", 'error')
		} else {
			showToast('Inscription réussie ! Bienvenue 🌿', 'success')
			setInputValue('')
		}
	}

	return (
		<footer className='lmj-footer'>
			<p className='lmj-footer-tagline'>Pour les passionné·e·s de plantes 🌿</p>
			<div className='lmj-footer-email-label'>
				<img
					src='https://img.icons8.com/fluency/48/mail.png'
					alt='email'
					className='lmj-footer-email-icon'
				/>
				Inscrivez-vous à notre newsletter
			</div>
			<div className='lmj-footer-input-wrap'>
				<input
					className='lmj-footer-input'
					placeholder='votre@email.com'
					onChange={(e) => setInputValue(e.target.value)}
					value={inputValue}
					onBlur={handleBlur}
				/>
				<button className='lmj-footer-submit' onClick={handleSubmit}>
					S'inscrire
				</button>
			</div>
			<p className='lmj-footer-copy'>© 2025 La Maison Jungle · Tous droits réservés</p>
		</footer>
	)
}

export default Footer