# Phone

![div-phone cover](https://raw.githubusercontent.com/heyecs/div-phone/main/Cover.png)

A phone frame React component built with Tailwind CSS classes.

## Install

```bash
npm install div-phone
```

## Usage

```tsx
import { Phone } from 'div-phone';

export const Example = () => (
	<Phone shadow>
		<div className="h-full w-full bg-neutral-900 text-white">
			Your app goes here.
		</div>
	</Phone>
);
```

## Props

- `children`: React content rendered inside the phone screen.
- `shadow`: When true (default), applies the outer shadow.
- `className`: Optional classes added to the outer wrapper.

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

This component uses modern Tailwind utilities like `size-*` and arbitrary values.
If you run into missing styles, verify you are on Tailwind CSS v4 and using `@tailwindcss/postcss` v4 with PostCSS v8.

For Tailwind v4, your PostCSS config should include the Tailwind plugin:

```js
export default {
	plugins: {
		'@tailwindcss/postcss': {},
	},
};
```