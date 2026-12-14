import { getProducts } from '@/lib/data';
import { getHome } from '@/lib/home';
import { enrich } from '@/lib/shop';
import HomeSections from '@/components/HomeSections';

export const revalidate = 300;

// Con trailingSlash, el canonical './' del layout sale como /index/ en la portada.
export const metadata = { alternates: { canonical: '/' } };

export default async function Home() {
  const [products, home] = await Promise.all([getProducts().then(enrich), getHome()]);
  return <HomeSections sections={home.sections.filter((s) => !s.hidden)} products={products} />;
}
