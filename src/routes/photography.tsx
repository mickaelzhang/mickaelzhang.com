import { createFileRoute } from '@tanstack/react-router';

import { PhotographyPage } from '../pages/photography/PhotographyPage';

export const Route = createFileRoute('/photography')({
  component: PhotographyPage,
});
