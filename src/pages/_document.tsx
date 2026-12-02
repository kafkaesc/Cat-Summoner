import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
	return (
		<Html lang="en">
			<Head>
				<meta property="og:locale" content="en_US" />
				<meta property="og:site_name" content="Cat Summoner" />
				<link rel="apple-touch-icon" href="/logo192.png" />
				<link rel="manifest" href="/manifest.json" />
				<link
					as="image"
					href="/assets/images/grass-animated.svg"
					rel="preload"
				/>
			</Head>
			<body className="bg-cs-white">
				<Main />
				<NextScript />
			</body>
		</Html>
	);
}
