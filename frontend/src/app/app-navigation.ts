import type { NavModel } from './navigation/navigation';

export const appNavigation: NavModel = {
  label: 'Main navigation',

  items: [
    { id: 'home', label: 'Home', href: '/' },
    { id: 'language', label: 'Quick Start', href: '/language' },
    { id: 'sample', label: 'Samples', href: '/samples' },
  ],
};
