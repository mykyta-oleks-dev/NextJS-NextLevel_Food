import Link from 'next/link';

export default function Home() {
	return (
		<main>
			<h1 style={{ color: 'white', textAlign: 'center' }}>
				Next Foodies
			</h1>
			<p>
				<Link href="/meals">To Meals</Link>
			</p>
			<p>
				<Link href="/community">To Community</Link>
			</p>
		</main>
	);
}
