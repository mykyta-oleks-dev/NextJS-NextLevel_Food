'use client';

import Form from 'next/form';
import ImagePicker from '@/components/Meals/ImagePicker';
import shareMealAction from './shareMealAction';
import Submit from '@/components/Submit';
import { useActionState } from 'react';
import classes from './page.module.css';

const MealForm = () => {
	const [{ errors, values }, formAction] = useActionState(shareMealAction, {
		errors: null,
		values: null,
	});
	console.log('form!');

	return (
		<Form className={classes.form} action={formAction}>
			<div className={classes.row}>
				<div>
					<label htmlFor="name">Your name</label>
					<input
						type="text"
						id="name"
						name="name"
						required
						defaultValue={values?.creator ?? ''}
					/>
					{errors?.creator && (
						<p className={classes.error}>{errors.creator}</p>
					)}
				</div>
				<div>
					<label htmlFor="email">Your email</label>
					<input
						type="email"
						id="email"
						name="email"
						required
						defaultValue={values?.creator_email ?? ''}
					/>
					{errors?.creator_email && (
						<p className={classes.error}>{errors.creator_email}</p>
					)}
				</div>
			</div>
			<div>
				<label htmlFor="title">Title</label>
				<input
					type="text"
					id="title"
					name="title"
					required
					defaultValue={values?.title ?? ''}
				/>
				{errors?.title && (
					<p className={classes.error}>{errors.title}</p>
				)}
			</div>
			<div>
				<label htmlFor="summary">Short Summary</label>
				<input
					type="text"
					id="summary"
					name="summary"
					required
					defaultValue={values?.summary ?? ''}
				/>
				{errors?.summary && (
					<p className={classes.error}>{errors.summary}</p>
				)}
			</div>
			<div>
				<label htmlFor="instructions">Instructions</label>
				<textarea
					id="instructions"
					name="instructions"
					rows="10"
					required
					defaultValue={values?.instructions ?? ''}
				></textarea>
				{errors?.instructions && (
					<p className={classes.error}>{errors.instructions}</p>
				)}
			</div>
			<ImagePicker
				key={`image-picker-${Date.now()}`}
				label="Your image"
				name="image"
				defaultValue={values?.image}
			/>
			<div className={classes.actions}>
				<Submit />
			</div>
		</Form>
	);
};

export default MealForm;
