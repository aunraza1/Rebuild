import type { Metadata } from 'next';
import { ServiceDetail } from '@/features/services/components/service-detail';
import { getService } from '@/features/services/services';

const service = getService('complete-shifting');
export const metadata: Metadata = { title: service?.title, description: service?.description };

export default function ServicePage() {
  return <ServiceDetail slug="complete-shifting" />;
}
