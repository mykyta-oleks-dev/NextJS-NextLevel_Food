'use client';

import { useFormStatus } from 'react-dom';
const Submit = () => {
	const status = useFormStatus();

	return (
		<button type="submit" disabled={status.pending}>
			{status.pending ? 'Submitting...' : 'Share Meal'}
		</button>
	);
};

export default Submit;
