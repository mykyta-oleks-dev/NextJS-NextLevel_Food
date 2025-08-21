'use client';

import { useRef, useState } from 'react';
import classes from './ImagePicker.module.css';
import Image from 'next/image';

const ImagePicker = ({ label, name }) => {
	const inputRef = useRef(null);
	const [pickedImage, setPickedImage] = useState(null);

	const handlePick = () => {
		if (!inputRef.current) return;

		inputRef.current.click();
	};

	const handleImageChange = (e) => {
		const file = e.target.files[0];

		if (!file) {
			setPickedImage(null);
			return;
		}

		const fileReader = new FileReader();
		fileReader.onload = () => {
			setPickedImage(fileReader.result);
		};
		fileReader.readAsDataURL(file);
	};

	return (
		<div className={classes.picker}>
			<label htmlFor={name}>{label}</label>
			<p>On error or failed submit, you need to choose image again</p>
			<div className={classes.controls}>
				<div className={classes.preview}>
					{!pickedImage && <p>No image picked yet.</p>}
					{pickedImage && (
						<Image src={pickedImage} alt="picked-image" fill />
					)}
				</div>
				<input
					className={classes.input}
					type="file"
					name={name}
					id={name}
					accept="image/png, image/jpg, image/jpeg"
					ref={inputRef}
					onChange={handleImageChange}
					required
				/>
				<button
					type="button"
					className={classes.button}
					onClick={handlePick}
				>
					Pick
				</button>
			</div>
		</div>
	);
};

export default ImagePicker;
