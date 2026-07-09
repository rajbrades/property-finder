# Scottsdale Property Finder

A prototype decision dashboard for finding Scottsdale properties that can support three use cases:

1. Personal stays while visiting Scottsdale.
2. Furnished corporate housing or preferred lodging for 10X Health.
3. Short-term, mid-term, or long-term rental income when not otherwise occupied.

## MVP concept

The app ranks candidate properties with a blended investment fit score:

| Category | Weight |
| --- | ---: |
| Deal quality | 25% |
| Low HOA / rental flexibility | 20% |
| 10X corporate fit | 20% |
| STR potential | 20% |
| Downside protection | 15% |

## Current prototype features

- Low-HOA and commute-to-10X filters.
- Sample Scottsdale property shortlist.
- Blended scoring model.
- Property detail view with price, HOA, days on market, and price-drop signals.
- Score breakdown for deal quality, HOA risk, corporate fit, STR potential, and downside protection.
- Highlight and risk checklist for each property.
- Strategy guidance that prioritizes furnished mid-term corporate rental income before STR upside.

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```
