import React from 'react';
import { DestinationGuideTemplate } from '@/components/destination-events/DestinationGuideTemplate';
import { PHASE2_DESTINATION_GUIDES } from '@/data/destinationGuidesPhase2';
import NotFound from '@/pages/NotFound';

const Phase2DestinationPage: React.FC<{ slug: string }> = ({ slug }) => {
  const config = PHASE2_DESTINATION_GUIDES[slug];
  if (!config) return <NotFound />;
  return <DestinationGuideTemplate config={config} />;
};

export default Phase2DestinationPage;
