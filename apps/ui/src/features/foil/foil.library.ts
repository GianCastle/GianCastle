const PACKAGE_NAME = '@gco.c/foil';
const REPOSITORY = 'https://github.com/GianCastle/foil';

export const FOIL_LIBRARY = {
  name: 'Foil',
  packageName: PACKAGE_NAME,
  repositoryHref: REPOSITORY,
  sourceRoot: `${REPOSITORY}/blob/main/src`,
  packageHref: `https://www.npmjs.com/package/${PACKAGE_NAME}`,
  install: `pnpm add ${PACKAGE_NAME}`,
} as const;

export const FOIL_SECTION_ID = 'foil';
