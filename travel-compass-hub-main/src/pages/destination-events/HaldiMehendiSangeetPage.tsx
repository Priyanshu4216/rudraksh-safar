import React from 'react';
import { ServicePillarTemplate } from '@/components/destination-events/ServicePillarTemplate';
import { SERVICE_PILLARS } from '@/data/servicePillarsData';

const HaldiMehendiSangeetPage: React.FC = () => (
  <ServicePillarTemplate config={SERVICE_PILLARS['haldi-mehendi-sangeet']} />
);

export default HaldiMehendiSangeetPage;
