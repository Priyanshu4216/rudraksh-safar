import React from 'react';
import { ServicePillarTemplate } from '@/components/destination-events/ServicePillarTemplate';
import { SERVICE_PILLARS } from '@/data/servicePillarsData';

const DestinationWeddingService: React.FC = () => (
  <ServicePillarTemplate config={SERVICE_PILLARS['destination-wedding']} />
);

export default DestinationWeddingService;
