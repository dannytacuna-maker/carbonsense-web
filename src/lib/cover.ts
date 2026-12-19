// Use stills from the publication's reel when the original illustration is a chart.
const stills: Record<string, string> = {
  "the-spanish-economy-and-climate-change": "/hero/port.jpg",
  "carbon-budgets-from-concept-to-implementation": "/hero/wind.jpg",
  "the-social-cost-of-carbon-and-why-it-is-no-longer-counted": "/hero/city.jpg",
};

export function coverFor(article: { slug: string; image: string }) {
  return stills[article.slug] ?? article.image;
}
