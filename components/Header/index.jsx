import Image from 'next/image';
import Link from 'next/link';
import logo from '@/assets/logo.png';
import classes from './Header.module.css';
import HeaderBackground from './HeaderBackground';
import NavLink from './NavLink';

const links = [
	{ href: '/meals', label: 'Browse Meals' },
	{ href: '/community', label: 'Foodies Community' },
];

const Header = () => {
	return (
		<header className={classes.header}>
			<HeaderBackground />
			<Link href=".." className={classes.logo}>
				<Image src={logo} alt="next-food" priority />
				NextLevel Food
			</Link>

			<nav className={classes.nav}>
				<ul>
					{links.map((l) => (
						<li key={l.href}>
							<NavLink href={l.href} activeClass={classes.active}>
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
