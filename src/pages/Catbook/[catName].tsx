import type { GetServerSideProps } from 'next';
import Head from 'next/head';
import CatbookCat from '@/components/CatbookCat';
import CatbookCatError from '@/components/CatbookCatError';
import { getCatByName } from '@/hooks/useCats';
import { Cat } from '@/interfaces/CatInterfaces';

interface CatPageProps {
	cat: Cat | null;
}

// Rendered per request so unknown names can show the Catbook error with a 404
// status (a static page can only 404 with the site-wide 404 page). Miscased
// redirects can't live in next.config.js because its path matching ignores
// case, so a /Catbook/harvey rule would also match /Catbook/Harvey and loop.
export const getServerSideProps: GetServerSideProps<CatPageProps> = async ({
	params,
	res,
}) => {
	const catName = params?.catName;
	const cat = typeof catName === 'string' ? getCatByName(catName) : null;

	if (!cat) {
		res.statusCode = 404;
		return { props: { cat: null } };
	}

	if (cat.name !== catName) {
		return {
			redirect: { destination: '/Catbook/' + cat.name, permanent: true },
		};
	}

	return { props: { cat } };
};

function getDescription(cat: Cat) {
	if (cat.subheadline && cat.about)
		return cat.name + ', ' + cat.subheadline + '. ' + cat.about;
	if (cat.about) return cat.about;
	return cat.name + "'s page on Cat Summoner";
}

export default function CatPage({ cat }: CatPageProps) {
	if (!cat) return <CatbookCatError />;

	// Meta tag content for the Head component
	const description = getDescription(cat);
	const title = cat.name + ' 🐱 Cat Summoner';
	const url = 'https://www.cat-summoner.com/Catbook/' + cat.name;

	return (
		<>
			<Head>
				<title>{title}</title>
				<meta name="description" content={description} />
				<link rel="canonical" href={url} />
				{/* OpenGraph Meta Tags */}
				<meta property="og:description" content={description} />
				<meta property="og:image" content="https://www.cat-summoner.com/ogp.png?v=2" />
				<meta property="og:image:alt" content="A black and white cat sits in front of a dark night sky, he looks back toward the camera, the words Cat Summoner float in the foreground by his face" />
				<meta property="og:image:height" content="630" />
				<meta property="og:image:width" content="1200" />
				<meta property="og:title" content={title} />
				<meta property="og:type" content="website" />
				<meta property="og:url" content={url} />
				{/* Twitter Card Meta Tags */}
				<meta name="twitter:card" content="summary_large_image" />
				<meta name="twitter:creator" content="@_kafkaesc" />
				<meta name="twitter:description" content={description} />
				<meta name="twitter:image" content="https://www.cat-summoner.com/twc.png?v=2" />
				<meta name="twitter:image:alt" content="A black and white cat sits in front of a dark night sky, he looks back toward the camera, the words Cat Summoner float in the foreground by his face" />
				<meta name="twitter:site" content="@_kafkaesc" />
				<meta name="twitter:title" content={title} />
			</Head>
			<CatbookCat catName={cat.name} />
		</>
	);
}
