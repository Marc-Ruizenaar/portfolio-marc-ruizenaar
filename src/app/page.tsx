import { PortfolioPage } from '@/components/PortfolioPage';
import { JsonLd } from '@/components/JsonLd';
import { profileJsonLd } from '@/lib/structured-data';

export default function Home() {
  return (
    <>
      <JsonLd data={profileJsonLd()} />
      <PortfolioPage />
    </>
  );
}
