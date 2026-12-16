import React from 'react';
import { ServicePillarTemplate } from '@/components/destination-events/ServicePillarTemplate';
import { SERVICE_PILLARS } from '@/data/servicePillarsData';

const EngagementProposalPage: React.FC = () => (
  <ServicePillarTemplate config={SERVICE_PILLARS['engagement-proposal']} />
);

export default EngagementProposalPage;
