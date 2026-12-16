import React from 'react';
import { ServicePillarTemplate } from '@/components/destination-events/ServicePillarTemplate';
import { SERVICE_PILLARS } from '@/data/servicePillarsData';

const BirthdayPartyPage: React.FC = () => <ServicePillarTemplate config={SERVICE_PILLARS['birthday-party']} />;

export default BirthdayPartyPage;
