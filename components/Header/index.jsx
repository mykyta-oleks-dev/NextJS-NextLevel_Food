import Image from 'next/image';
import Link from 'next/link';
import logo from '@/assets/logo.png';
import styles from './Header.module.css';
import HeaderBackground from './HeaderBackground';
import NavLink from './NavLink';

const links = [
	{ href: '/meals', label: 'Browse Meals' },
	{ href: '/community', label: 'Foodies Community' },
];

const Header = () => {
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
							<NavLink href={l.href} activeClass={styles.active}>
								{l.label}
							</NavLink>
						</li>
					))}
				</ul>
			</nav>
		</header>
	);
};

export default Header;
