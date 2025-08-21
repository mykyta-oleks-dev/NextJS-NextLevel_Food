'use client';

const MealsError = ({ error, reset }) => {
	return (
		<main className="error">
			<h1>An error occured</h1>
			<p>{error.message ?? 'Failed to fetch meals, try again later.'}</p>
		</main>
	);
};

export default MealsError;
