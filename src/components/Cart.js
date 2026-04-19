import { useState, useEffect } from 'react'
import '../styles/Cart.css'

function Cart({ cart, updateCart }) {
	const [isOpen, setIsOpen] = useState(true)
	const total = cart.reduce(
		(acc, plantType) => acc + plantType.amount * plantType.price,
		0
	)
	const totalItems = cart.reduce((acc, p) => acc + p.amount, 0)

	useEffect(() => {
		document.title = `LMJ: ${total}€ d'achats`
	}, [total])

	if (!isOpen) {
		return (
			<div className='lmj-cart-closed'>
				<img
					src='https://img.icons8.com/fluency/48/shopping-cart.png'
					alt='panier'
					className='lmj-cart-closed-icon'
				/>
				<button className='lmj-cart-open-btn' onClick={() => setIsOpen(true)}>
					Ouvrir le panier
				</button>
			</div>
		)
	}

	return (
		<div className='lmj-cart'>
			<div className='lmj-cart-header'>
				<div className='lmj-cart-header-title'>
					<img
						src='https://img.icons8.com/fluency/48/shopping-cart.png'
						alt='panier'
						className='lmj-cart-icon'
					/>
					Panier
					{totalItems > 0 && (
						<span className='lmj-cart-badge'>{totalItems}</span>
					)}
				</div>
				<button
					className='lmj-cart-toggle-button'
					onClick={() => setIsOpen(false)}
				>
					Fermer ✕
				</button>
			</div>

			<div className='lmj-cart-body'>
				{cart.length > 0 ? (
					cart.map(({ name, price, amount }, index) => (
						<div key={`${name}-${index}`} className='lmj-cart-item'>
							<div>
								<div className='lmj-cart-item-name'>{name}</div>
								<div className='lmj-cart-item-details'>
									{price}€ × {amount}
								</div>
							</div>
							<div className='lmj-cart-item-price'>{price * amount}€</div>
						</div>
					))
				) : (
					<div className='lmj-cart-empty'>
						<img
							src='https://img.icons8.com/fluency/96/potted-plant.png'
							alt='panier vide'
							className='lmj-cart-empty-icon'
						/>
						<p>Votre panier est vide</p>
						<p style={{ fontSize: '0.78rem', opacity: 0.6 }}>
							Ajoutez des plantes !
						</p>
					</div>
				)}
			</div>

			{cart.length > 0 && (
				<div className='lmj-cart-footer'>
					<div className='lmj-cart-total'>
						<span className='lmj-cart-total-label'>Total</span>
						<span className='lmj-cart-total-amount'>{total}€</span>
					</div>
					<button
						className='lmj-cart-clear-btn'
						onClick={() => updateCart([])}
					>
						Vider le panier
					</button>
				</div>
			)}
		</div>
	)
}

export default Cart