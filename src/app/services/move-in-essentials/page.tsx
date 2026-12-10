import type { Metadata } from 'next';
import { ServiceDetail } from '@/features/services/components/service-detail';
import { getService } from '@/features/services/services';

const service = getService('move-in-essentials');
export const metadata: Metadata = { title: service?.title, description: service?.description };

export default function ServicePage() {
  return <ServiceDetail slug="move-in-essentials" />;
}
