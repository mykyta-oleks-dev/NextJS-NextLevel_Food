import { getMeal } from '@/lib/meals';
import classes from './page.module.css';
import parse from 'html-react-parser';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { cache } from 'react';

const fetchMeal = cache((slug) => getMeal(slug));

const MealDetailsPage = async ({ params }) => {
	const { slug } = await params;
	const meal = await fetchMeal(slug);

	if (!meal) {
		notFound();
	}

	return (
		<div>
			<header className={classes.header}>
				<div className={classes.image}>
					<Image src={meal.image} fill alt={meal.title} />
				</div>
				<div className={classes.headerText}>
					<h1>{meal.title}</h1>
					<p className="creator">
						by{' '}
						<a href={`mailto:${meal.creator_email}`}>
							{meal.creator}
						</a>
					</p>
					<p className={classes.summary}>{meal.summary}</p>
				</div>
			</header>
			<main>
				<div className={classes.instructions}>
					{parse(meal.instructions.trim().replace(/\n/g, '<br />'))}
				</div>
			</main>
		</div>
	);
};

export async function generateMetadata({ params }) {
	const { slug } = await params;

	const meal = await fetchMeal(slug);

	if (!meal)
		return {
			title: 'NextLevel Food - Not Found',
			description: 'The Meal is not found in our service',
		};

	return {
		title: 'NextLevel Food - ' + meal.title,
		description: `More informations on the Meal '${meal.title}'`,
	};
}

export default MealDetailsPage;
