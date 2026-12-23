// All modules run on the same origin (interapt.uni-goettingen.de; locally one port each, this one :4206), and an origin
// has one localStorage for all its paths. Every key holding this unit's state starts with this prefix; without it the
// modules read, show and save each other's data. Only the theme and the design (theme.ts) are shared on purpose.
export const STORAGE_PREFIX = 'fehler:';

// This unit's name for the shared API (api/progress?module=…, the login page's ?next=…). Listed under 'modules' in
// the portal's api/config.php; stored in the database, so never change it.
export const MODULE_NAME = 'fehler';
