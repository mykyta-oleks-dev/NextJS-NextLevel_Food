import classes from './Grid.module.css';
import MealItem from './Item';

const MealsGrid = ({ meals }) => {
	return (
		<ul className={classes.meals}>
			{meals.map((m) => (
				<li key={m.id}>
					<MealItem {...m} />
				</li>
			))}
		</ul>
	);
};

export default MealsGrid;
