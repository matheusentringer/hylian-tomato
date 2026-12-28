/** Effects a dish can give, in the order the effect menu shows them. */
export const effectIds = [
  'hearty',
  'energizing',
  'enduring',
  'mighty',
  'tough',
  'hasty',
  'sneaky',
  'spicy',
  'chilly',
  'electro',
  'fireproof',
  'sunny',
  'gloomResistance',
  'bright',
  'sticky',
  'swimSpeed',
  'hotWeatherAttack',
  'coldWeatherAttack',
  'stormyWeatherAttack',
] as const;

export type EffectId = (typeof effectIds)[number];
