import LandingPage from './landing-page';

export const dynamicParams = false;

const slugs = [
  'about-us',
  'find-a-doctor',
  'locations',
  'specialities',
  'health-tips',
  'health-packages',
  'second-opinion',
  'blog',
  'career',
  'key-procedures',
  'diseases',
  'patient-testimonials',
];

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <LandingPage slug={slug} />;
}
