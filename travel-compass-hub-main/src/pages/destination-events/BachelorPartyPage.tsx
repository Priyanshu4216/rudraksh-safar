import React from 'react';
import { ServicePillarTemplate } from '@/components/destination-events/ServicePillarTemplate';
import { SERVICE_PILLARS } from '@/data/servicePillarsData';

const BachelorPartyPage: React.FC = () => <ServicePillarTemplate config={SERVICE_PILLARS['bachelor-party']} />;

export default BachelorPartyPage;
