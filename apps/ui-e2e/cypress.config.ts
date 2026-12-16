import { defineConfig } from 'cypress';
import { nxE2EPreset } from '@nx/cypress/plugins/cypress-preset';

const cypressJsonConfig = {
  fileServerFolder: '.',
  fixturesFolder: './src/fixtures',
  video: true,
  videosFolder: '../../dist/cypress/apps/ui-e2e/videos',
  screenshotsFolder: '../../dist/cypress/apps/ui-e2e/screenshots',
  chromeWebSecurity: false,
  specPattern: 'src/e2e/**/*.cy.{js,jsx,ts,tsx}',
  supportFile: 'src/support/e2e.ts',
};
export default defineConfig({
  e2e: {
    ...nxE2EPreset(__dirname, {
      webServerCommands: {
        default: 'npx nx run ui:serve:development',
        production: 'npx nx run ui:serve:production',
      },
    }),
    baseUrl: 'http://localhost:4200',
    ...cypressJsonConfig,
  },
});
