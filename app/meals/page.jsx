import Link from 'next/link';
import classes from './page.module.css';
import MealsGrid from '@/components/Meals/Grid';
import { getMeals } from '@/lib/meals';
import { Suspense } from 'react';

const MealsPage = () => {
	return (
		<div>
			<header className={classes.header}>
				<h1>
					Delicious meals, created{' '}
					<span className={classes.highlight}>by you.</span>
				</h1>
				<p>Choose your favorite recipe and cook it yourself!</p>
				<p className={classes.cta}>
					<Link href="/meals/share">Share Your favorite recipe</Link>
				</p>
			</header>
			<main className={classes.main}>
				<Suspense
					fallback={<p className={classes.loading}>Loading...</p>}
				>
					<Meals />
				</Suspense>
			</main>
		</div>
	);
};

async function Meals() {
	const meals = await getMeals();

	return <MealsGrid meals={meals} />;
}

export const metadata = {
	title: 'NextLevel Food - Meals',
	description: 'Browse the selection of Meals, submitted by our users.',
};

export const dynamic = 'force-dynamic';

export default MealsPage;
