import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import vitest from '@vitest/eslint-plugin'

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    files: ['**/*.{test,spec}.{js,mjs,jsx}'],
    extends: [vitest.configs.recommended],
  },
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
])

export default eslintConfig
