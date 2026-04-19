import Sun from '../assets/sun.svg'
import Water from '../assets/water.svg'
import { useToast } from './ToastContext'

const quantityLabel = {
	1: 'peu',
	2: 'modérément',
	3: 'beaucoup'
}

function CareScale({ scaleValue, careType }) {
	const showToast = useToast()
	const range = [1, 2, 3]
	const icon = careType === 'light' ? Sun : Water

	function handleClick(e) {
		e.stopPropagation()
		const label = careType === 'light' ? 'de lumière' : "d'arrosage"
		showToast(
			`Cette plante requiert ${quantityLabel[scaleValue]} ${label}`,
			'info'
		)
	}

	return (
		<div
			className='lmj-care-scale'
			title={`${careType === 'light' ? 'Lumière' : 'Arrosage'} : ${quantityLabel[scaleValue]}`}
			onClick={handleClick}
		>
			{range.map((rangeElem) =>
				scaleValue >= rangeElem ? (
					<img
						key={rangeElem}
						src={icon}
						alt={careType === 'light' ? 'soleil' : 'eau'}
						className='lmj-care-icon'
					/>
				) : null
			)}
		</div>
	)
}

export default CareScale