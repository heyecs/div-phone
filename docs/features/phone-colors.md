# Phone Colors

**Summary (TL;DR).** The phone frame now accepts a `color` prop so package consumers can choose the existing black frame or the orange iPhone treatment from the Paper design. The default remains black, so existing usages render the same unless callers opt into `color="orange"`.

```mermaid
flowchart TD
    A["Phone renders"] --> B{"color prop"}
    B -->|"missing or black"| C["Use existing black frame classes"]
    B -->|"orange"| D["Use Paper-derived orange frame classes"]
    C --> E["Render children inside the screen"]
    D --> E
```

## API

`PhoneProps` includes `color?: 'black' | 'orange'`, and the package exports the `PhoneColor` type for consumers who want to reuse the union.

- `black` preserves the current default dark frame treatment.
- `orange` applies the Paper-derived orange frame treatment: a black base, thick `#F08437` frame border, `#CE4C1B` edge, highlight outlines, antenna-tab, and side-button classes.

## Package Documentation

The repository root `README.md` is the canonical documentation for both GitHub and npm. The package's `files` allowlist includes `README.md`, so npm displays the same usage, API, requirements, and troubleshooting guidance when a release is published.

The README documents:

- Separate examples for the default black frame and `color="orange"`.
- All public props, their types, and defaults.
- The exported `PhoneColor` type.
- Tailwind CSS v4 source registration with `@source`, which is required because Tailwind ignores `node_modules` during automatic source detection.
- Supported React, Tailwind, and Node.js versions, plus the optional PostCSS integration packages.

`postcss` and `@tailwindcss/postcss` are optional peer dependencies. Consumers using the PostCSS integration install them explicitly; consumers using Tailwind through Vite or another integration are not forced to install an unused PostCSS toolchain.

## Paper Source

The orange treatment was taken from the linked Paper file's `PHONE` frame on the canvas. Paper builds the orange frame with layered borders on a black base rather than a filled gradient. The sampled frame colors were:

- Primary frame border: `#F08437` (4px inset ring)
- Dark edge: `#CE4C1B`
- Highlight outline: `#ED5700`
- Bezel reflection and button metal: `#C46A44`
- Antenna tabs: `#7C7C7C` at reduced opacity

## Verification

Automated runtime coverage lives in `tests/phone-color.test.mjs`. The tests build the package, render the component with React server rendering, verify that omitted `color` is identical to explicit `color="black"`, check that orange-only classes do not leak into the default treatment, confirm that `color="orange"` emits the expected Paper-derived classes, and verify the CommonJS build exports `Phone`.

`tests/package-consumer.ts` compiles through the package's own `div-phone` export map. It verifies the root `Phone`, `PhoneColor`, and `PhoneProps` exports and ensures unsupported color strings remain a type error.

Before creating any tarball, the `prepack` hook rebuilds `dist` so `npm pack` cannot reuse stale output. `npm pack --dry-run` then verifies that the built entry points, type declarations, and canonical README are included in the npm artifact.

The first release containing the orange finish is `1.1.0`. The `prepublishOnly` hook runs the runtime tests, package-consumer type test, and source TypeScript check, so any failure blocks npm publication.

A final `npm publish --dry-run --foreground-scripts` exercises the same lifecycle without releasing the package. It must complete without package-metadata corrections before `1.1.0` is published.
