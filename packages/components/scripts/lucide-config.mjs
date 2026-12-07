/**
 * Catalog names that deliberately reuse another Lucide file's geometry.
 * Keep this list small and explicit.
 */
export const LUCIDE_ALIASES = {
  refresh: 'refresh-cw',
};

/**
 * Icons Lucide removed but the public catalog keeps. The SHA-256 hashes the
 * canonical geometry (see `canonicalIconMarkup`), so provenance can pin the
 * block without an upstream file. Updating one of these blocks means updating
 * its hash here on purpose.
 */
export const FROZEN_ICONS = {
  pocket: {
    frozenAt: '0.545.0',
    geometrySha256: 'fbe2e595b62ba9acfda9445dbb048233292283bb949c0508e93cc0a7c0873b1d',
    reason: 'Brand icon removed in Lucide 1.87; kept for API compatibility.',
  },
  'rail-symbol': {
    frozenAt: '0.545.0',
    geometrySha256: 'e12d219f9418b157da7e1dc5970a740fc26d69be1a3f35544d451ac43ddc92b3',
    reason: 'Removed in Lucide 1.87 with no replacement; kept for API compatibility.',
  },
};
