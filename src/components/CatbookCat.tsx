import Image from 'next/image';
import CatbookCatError from '@/components/CatbookCatError';
import CatbookCatLeft from '@/components/CatbookCatLeft';
import CatbookCatRight from '@/components/CatbookCatRight';
import CatPicRow from '@/components/CatPicRow';
import H1 from '@/elements/H1';
import Link from '@/elements/Link';
import P from '@/elements/P';
import { useCatbookHighlightAndImages } from '@/hooks/useCatbookHighlightAndImages';
import { useCats } from '@/hooks/useCats';
import Layout from '@/layout/Layout';

interface CatbookCatProps {
	catName: string;
}

export default function CatbookCat({ catName }: CatbookCatProps) {
	const { getCatByName } = useCats();
	const { getHighlightAndImages, isLoaded } = useCatbookHighlightAndImages();
	const cat = getCatByName(catName);

	if (!cat) return <CatbookCatError />;

	// Photos come from localStorage, which is only readable after mount,
	// I won't be apologizing for the highlight-and-images abbreviation
	const hai = isLoaded ? getHighlightAndImages(catName) : null;

	const details = (
		<>
			<H1 className="mb-2 text-center md:text-left">{cat.name}</H1>
			{cat.subheadline && <P>{cat.subheadline}</P>}
			{cat.about && <P>{cat.about}</P>}
		</>
	);

	if (hai === null) {
		return (
			<Layout>
				{details}
				{isLoaded && (
					<P>
						{`You haven't spotted ${cat.name} yet, `}
						<Link href="/">visit the main page</Link>
						{` for a chance to spot them and collect photos.`}
					</P>
				)}
			</Layout>
		);
	}

	return (
		<Layout>
			<div className="pt-1.5 full-width">
				<CatbookCatLeft>
					{hai.highlight && (
						<Image
							alt={hai.highlight.alt}
							className="inline-block"
							height={500}
							src={hai.highlight.src}
							width={500}
						/>
					)}
				</CatbookCatLeft>
				<CatbookCatRight>{details}</CatbookCatRight>
			</div>
			{hai.images && (
				<div className="pt-1.5 full-width">
					<CatPicRow
						catName={catName}
						images={hai.images}
						title="More Pictures"
					/>
				</div>
			)}
		</Layout>
	);
}
