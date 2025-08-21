'use client';

import Image from 'next/image';
import Link from 'next/link';
import logo from '@/assets/logo.png';
import styles from './Header.module.css';
import { usePathname } from 'next/navigation';
import HeaderBackground from './HeaderBackground';

const links = [
	{ href: '/meals', label: 'Browse Meals' },
	{ href: '/community', label: 'Foodies Community' },
];

const Header = () => {
	const pathname = usePathname();
	console.log(pathname);

	return (
		<header className={styles.header}>
			<HeaderBackground />
			<Link href=".." className={styles.logo}>
				<Image src={logo} alt="next-food" priority />
				NextLevel Food
			</Link>

			<nav className={styles.nav}>
				<ul>
					{links.map((l) => (
						<li key={l.href}>
							<Link
								href={l.href}
								className={
									pathname === l.href ? styles.active : ''
								}
							>
								{l.label}
							</Link>
						</li>
					))}
				</ul>
			</nav>
		</header>
	);
};

export default Header;
