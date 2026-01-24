import { defineConfig } from 'tsup';

export default defineConfig({
	entry: ['index.ts'],
	format: ['esm', 'cjs'],
	dts: true,
	sourcemap: true,
	minify: true,
	clean: true,
	target: 'es2018',
	external: ['react', 'react/jsx-runtime'],
});
