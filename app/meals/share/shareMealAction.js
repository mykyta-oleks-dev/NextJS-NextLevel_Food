'use server';

import { saveMeal } from '@/lib/meals';
import { redirect } from 'next/navigation';

export default async function shareMealAction(prevState, fd) {
	const meal = {
		creator: fd.get('name').trim(),
		creator_email: fd.get('email').trim(),
		title: fd.get('title').trim(),
		image: fd.get('image'),
		summary: fd.get('summary').trim(),
		instructions: fd.get('instructions').trim(),
	};

	let errors = {};
	if (!meal.title) errors.title = 'Title cannot be empty';
	
	if (!meal.creator) errors.creator = 'Name cannot be empty';
	
	if (!meal.creator_email) errors.creator_email = 'Email cannot be empty';
	else if (!meal.creator_email.includes('@'))
		errors.creator_email = 'Invalid email format';
	
	if (!meal.summary) errors.summary = 'Summary cannot be empty';
	
	if (!meal.instructions)
		errors.instructions = 'Instructions cannot be empty';

	if (Object.keys(errors).length > 0) return {
		errors,
		values: meal
	}

	await saveMeal(meal);
	redirect('/meals');
}
