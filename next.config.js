const debug = process.env.NODE_ENV !== 'production';

/** @type {import('next').NextConfig} */
const nextConfig = {
	async headers() {
		return [
			{
				source: '/:path*',
				headers: [
					// Tells browsers to only use HTTPS for the next year
					{
						key: 'Strict-Transport-Security',
						value: 'max-age=31536000; includeSubDomains',
					},
				],
			},
		];
	},
	poweredByHeader: false,
	reactStrictMode: true,
};

module.exports = nextConfig;
