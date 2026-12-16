import React from 'react';
import { ServicePillarTemplate } from '@/components/destination-events/ServicePillarTemplate';
import { SERVICE_PILLARS } from '@/data/servicePillarsData';

const PreWeddingShootService: React.FC = () => (
  <ServicePillarTemplate config={SERVICE_PILLARS['pre-wedding-shoot']} />
);

export default PreWeddingShootService;
