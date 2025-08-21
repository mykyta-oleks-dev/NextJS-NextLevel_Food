'use server';

import { saveMeal } from '@/lib/meals';
import { redirect } from 'next/navigation';

export default async function shareMealAction(fd) {
	const meal = {
		creator: fd.get('name').trim(),
		creator_email: fd.get('email').trim(),
		title: fd.get('title').trim(),
		image: fd.get('image'),
		summary: fd.get('summary').trim(),
		instructions: fd.get('instructions').trim(),
	};

	console.log(meal);

	const res = await saveMeal(meal);
	if (res) redirect('/meals');
}
