import Link from 'next/link';

const MealDetailsPage = async ({ params }) => {
	const { id } = await params;
	return (
		<div>
			<h1>Meal {id}</h1>
			<p>
				<Link href=".">Back to Meals</Link>
			</p>
		</div>
	);
};

export default MealDetailsPage;
