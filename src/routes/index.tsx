import { createFileRoute } from '@tanstack/react-router';

import { HomePage } from '../pages/home';

export const Route = createFileRoute('/')({
  validateSearch: (
    search: Record<string, unknown>,
  ): { photography?: boolean } => {
    if (search.photography === true || search.photography === 'true') {
      return { photography: true };
    }
    if (search.photography === false || search.photography === 'false') {
      return { photography: false };
    }
    return {};
  },
  component: HomePage,
});
