'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NavLink = ({ href, children, activeClass }) => {
	const pathname = usePathname();

	return (
		<Link
			href={href}
			className={pathname.startsWith(href) ? activeClass : ''}
		>
			{children}
		</Link>
	);
};

export default NavLink;
