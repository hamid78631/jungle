import CareScale from './CareScale'
import '../styles/PlantItem.css'

function PlantItem({ cover, name, water, light, price, onAdd }) {
	return (
		<div className='lmj-plant-card'>
			<div className='lmj-plant-card-image-wrap'>
				<span className='lmj-plant-item-price'>{price}€</span>
				<img
					className='lmj-plant-item-cover'
					src={cover}
					alt={`${name} cover`}
				/>
			</div>
			<div className='lmj-plant-card-info'>
				<h3 className='lmj-plant-name'>{name}</h3>
				<div className='lmj-plant-care'>
					<CareScale careType='water' scaleValue={water} />
					<CareScale careType='light' scaleValue={light} />
				</div>
			</div>
			<button className='lmj-add-btn' onClick={onAdd}>
				<img
					src='https://img.icons8.com/fluency/48/add.png'
					alt='ajouter'
					className='lmj-add-btn-icon'
				/>
				Ajouter au panier
			</button>
		</div>
	)
}

export default PlantItem