# Phone

A phone frame React component built with Tailwind CSS classes.

## Install

```bash
npm install div-phone
```

## Usage

```tsx
import { Phone } from 'div-phone';

export const Example = () => (
	<Phone>
		<div className="h-full w-full bg-neutral-900 text-white">
			Your app goes here.
		</div>
	</Phone>
);
```

## Tailwind setup

Because the component uses Tailwind classes, make sure your Tailwind config
includes the package in `content` so classes are not purged:

```ts
export default {
	content: [
		'./src/**/*.{ts,tsx,js,jsx}',
		'./node_modules/div-phone/**/*.{ts,tsx,js,jsx}',
	],
};
```

## Publish checklist

- Update `package.json` name, version, and license fields.
- Run `npm install` and then `npm run build`.
- Log in to npm with `npm login`.
- Publish with `npm publish --access public`.
