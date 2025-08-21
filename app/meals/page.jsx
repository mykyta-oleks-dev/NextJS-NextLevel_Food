import Link from 'next/link';

const MealsPage = () => {
	return (
		<div>
			<h1>Meals Page</h1>
			<p>
				<Link href="/meals/share">Share meals</Link>
			</p>
			<p>
				<Link href="/meals/1">Meal 1</Link>
			</p>
			<p>
				<Link href="/meals/2">Meal 2</Link>
			</p>
			<p>
				<Link href="/meals/3">Meal 3</Link>
			</p>
			<p>
				<Link href=".">Home</Link>
			</p>
		</div>
	);
};

export default MealsPage;
