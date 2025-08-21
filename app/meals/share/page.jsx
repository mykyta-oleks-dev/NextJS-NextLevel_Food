import classes from './page.module.css';
import MealForm from './Form';

const MealSharePage = () => {
	return (
		<div>
			<header className={classes.header}>
				<h1>
					Share your{' '}
					<span className={classes.highlight}>favorite meal</span>
				</h1>
				<p>Or any other meal you feel needs sharing!</p>
			</header>
			<main className={classes.main}>
				<MealForm />
			</main>
		</div>
	);
};

export default MealSharePage;
