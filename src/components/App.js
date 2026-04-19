import { useState, useEffect } from 'react'
import Banner from './Banner'
import logo from '../assets/logo.png'
import Cart from './Cart'
import Footer from './Footer'
import ShoppingList from './ShoppingList'
import '../styles/Layout.css'

function App() {
	const savedCart = localStorage.getItem('cart')
	const [cart, updateCart] = useState(savedCart ? JSON.parse(savedCart) : [])
	useEffect(() => {
		localStorage.setItem('cart', JSON.stringify(cart))
	}, [cart])

	return (
		<div>
			<Banner>
				<div className='lmj-banner-brand'>
					<img src={logo} alt='logo-la-maison-jungle' className='lmj-logo' />
					<div className='lmj-brand-text'>
						<h1 className='lmj-title'>La maison jungle</h1>
						<p className='lmj-banner-tagline'>Vos plantes, votre passion 🌿</p>
					</div>
				</div>
			</Banner>
			<div className='lmj-layout-inner'>
				<ShoppingList cart={cart} updateCart={updateCart} />
				<Cart cart={cart} updateCart={updateCart} />
			</div>
			<Footer />
		</div>
	)
}

export default App