export const asset = (name) => `${import.meta.env.BASE_URL}assets/${name}`;

export const studies = [
  {
    id: 'copper-knot',
    title: 'Copper Knot',
    category: '3D Art',
    image: 'form.svg',
    description: 'A sculptural knot study exploring a continuous form, metallic reflections and warm studio lighting.',
    focus: 'Modeling · Materials · Lighting',
  },
  {
    id: 'solar-aperture',
    title: 'Solar Aperture',
    category: 'VFX',
    image: 'portal.svg',
    description: 'A luminous circular effect built as a visual concept, with layered glow, drifting particles and a dark atmospheric field.',
    focus: 'Compositing · Glow · Particles',
  },
  {
    id: 'ember-valley',
    title: 'Ember Valley',
    category: 'Environment',
    image: 'landscape.svg',
    description: 'An environment study of receding mountain ridges and a warm horizon, focused on depth and cinematic composition.',
    focus: 'Environment art · Atmosphere · Composition',
  },
];

export const skills = [
  { title: '3D Modeling', description: 'Modeling, sculpting, UV mapping and texturing.' },
  { title: 'Visual Effects', description: 'Compositing, tracking, rotoscoping and particles.' },
  { title: 'Look Development', description: 'Materials, shading, lighting and rendering.' },
  { title: 'Environment Art', description: 'Scene assembly, atmosphere and camera composition.' },
];
