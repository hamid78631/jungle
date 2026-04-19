import '../styles/Categorie.css'

function Categories({ setActiveCategory, categories, activeCategory }) {
	return (
		<div className='lmj-categories'>
			<button
				className={`lmj-category-pill${activeCategory === '' ? ' active' : ''}`}
				onClick={() => setActiveCategory('')}
			>
				Toutes
			</button>
			{categories.map((cat) => (
				<button
					key={cat}
					className={`lmj-category-pill${activeCategory === cat ? ' active' : ''}`}
					onClick={() => setActiveCategory(cat)}
				>
					{cat}
				</button>
			))}
		</div>
	)
}

export default Categories