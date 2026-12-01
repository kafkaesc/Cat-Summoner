import Head from 'next/head';
import Image from 'next/image';
import Link from '@/elements/Link';
import P from '@/elements/P';
import ContentColumn from '@/layout/ContentColumn';
import Heading404 from '@/components/Heading404';
import { useCatImageDetails } from '@/hooks/useCatImageDetails';

/**
 * @returns {React.JSX.Element} JSX component for the 404 page
 */
export default function Custom404() {
	const { getSpecialImage } = useCatImageDetails();
	const image = getSpecialImage('404');
	return (
		<>
			<Head>
				<title>404 🐱 Cat Summoner</title>
				<meta name="description" content="Cat Summoner Page not found: these are not the cats you're looking for" />
				{/* OpenGraph Meta Tags */}
				<meta property="og:description" content="Cat Summoner Page not found: these are not the cats you're looking for" />
				<meta property="og:image" content="https://www.cat-summoner.com/ogp.png" />
				<meta property="og:image:alt" content="A black and white cat sits in front of a dark night sky, he looks back toward the camera, the words Cat Summoner float in the foreground by his face" />
				<meta property="og:image:height" content="630" />
				<meta property="og:image:width" content="1200" />
				<meta property="og:title" content="404: Page Not Found 🐱 Cat Summoner" />
				<meta property="og:type" content="website" />
				{/* Twitter Card Meta Tags */}
				<meta name="twitter:card" content="summary_large_image" />
				<meta name="twitter:creator" content="@_kafkaesc" />
				<meta name="twitter:description" content="Cat Summoner Page not found: these are not the cats you're looking for" />
				<meta name="twitter:image" content="https://www.cat-summoner.com/twc.png" />
				<meta name="twitter:image:alt" content="A black and white cat sits in front of a dark night sky, he looks back toward the camera, the words Cat Summoner float in the foreground by his face" />
				<meta name="twitter:site" content="@_kafkaesc" />
				<meta name="twitter:title" content="404: Page Not Found 🐱 Cat Summoner" />
			</Head>
			<main className="min-h-screen bg-black">
				<ContentColumn>
					<Heading404 />
					{image && (
						<Image
							alt={image.alt}
							className="mx-auto"
							height={400}
							width={400}
							src={image.src}
						/>
					)}
					<P className="text-center text-cs-white">
						That page does not exist. Please double check the URL or{' '}
						<Link href="/" linkStyle="dark-background">
							return home
						</Link>
						.
					</P>
				</ContentColumn>
			</main>
		</>
	);
}
