// The applications, by section: one source for the cards of the home page
// (ApplicationsGallery.vue). `image` is the file name of the thumbnail, in
// docs/src/assets/gallery, which docs/make.jl copies to `public/gallery/`; a card without
// a thumbnail shows its short name, `abbrev`. To add an application, add an entry here and
// its thumbnail there.

export interface Application {
  id: string
  abbrev: string
  title: string
  url: string
  summary: string
  tags: string[]
  image?: string
  dark?: boolean // the figure has a dark background
}

export interface Section {
  title: string
  blurb: string
  applications: Application[]
}

export const sections: Section[] = [
  {
    title: 'Mechanics and aerospace',
    blurb: 'Classical variational problems and shortest paths, the transfer of a spacecraft between two orbits, and the manoeuvres of a ship.',
    applications: [
      {
        id: 'cov',
        abbrev: 'CoV',
        title: 'Calculus of variations',
        url: 'https://control-toolbox.org/CalculusOfVariations.jl',
        summary: 'Classical variational problems reformulated as optimal control problems and solved by direct and indirect methods.',
        tags: ['classical-mechanics', 'calculus-of-variations', 'lagrangian', 'shooting', 'continuation', 'conjugate-points'],
        image: 'cov.svg',
      },
      {
        id: 'kepler',
        abbrev: 'Kepler',
        title: 'Minimum time orbit transfer',
        url: 'https://control-toolbox.org/Kepler.jl',
        summary: 'Minimum time orbit transfer of a spacecraft under Kepler dynamics with thrust constraints, solved by direct and indirect methods.',
        tags: ['aerospace', 'time-optimal', 'shooting', 'direct', 'orbital-mechanics'],
        image: 'kepler.png',
        dark: true,
      },
      {
        id: 'ellipsoid',
        abbrev: 'Ellipsoid',
        title: 'Cut locus of an ellipsoid of revolution',
        url: 'https://control-toolbox.org/Ellipsoid.jl',
        summary: 'Shortest paths on an oblate ellipsoid, with the conjugate and cut loci of a point computed by continuation on the flow of the extremals.',
        tags: ['calculus-of-variations', 'geometric-control', 'conjugate-points', 'continuation', 'direct'],
        image: 'ellipsoid.svg',
      },
      {
        id: 'navigation',
        abbrev: 'Nav',
        title: 'Minimum time manoeuvres of a ship towing streamers',
        url: 'https://control-toolbox.org/MarineNavigation.jl',
        summary: 'Minimum time manoeuvres, in a current, of a ship that tows long cables made of several segments, as in marine seismic exploration.',
        tags: ['time-optimal', 'zermelo', 'singular-control', 'bang-bang', 'direct'],
        image: 'navigation.svg',
      },
    ],
  },
  {
    title: 'Life sciences and medicine',
    blurb: 'Bacterial growth, gene networks, crops, epidemics and medical imaging.',
    applications: [
      {
        id: 'dbg',
        abbrev: 'DBG',
        title: 'Diauxic bacterial growth',
        url: 'https://agustinyabo.github.io/DiauxicGrowth.jl',
        summary: 'Optimal resource allocation for bacterial growth on several substrates, maximising the final cell population through the control of metabolic fluxes.',
        tags: ['biology', 'resource-allocation', 'switching-time', 'bang-bang', 'direct'],
        image: 'dbg.png',
      },
      {
        id: 'grn',
        abbrev: 'GRN',
        title: 'Piecewise linear models of gene regulatory networks',
        url: 'https://agustinyabo.github.io/PWLdynamics.jl',
        summary: 'State transitions in piecewise linear models of gene regulatory networks, with a nonsmooth L¹ cost and regularisation strategies (Hill and exponential).',
        tags: ['biology', 'piecewise-linear', 'nonsmooth', 'regularization', 'gene-networks'],
        image: 'grn.svg',
      },
      {
        id: 'sir',
        abbrev: 'SIR',
        title: 'Minimising the final size of an epidemic by social distancing',
        url: 'https://anasxbouali.github.io/SIRcontrol.jl',
        summary: 'The final size of an epidemic in the SIR model, minimised by social distancing under an L¹ constraint, over one or two time intervals.',
        tags: ['epidemiology', 'constrained', 'social-distancing', 'public-health', 'ode', 'direct'],
        image: 'sir.svg',
      },
      {
        id: 'mri',
        abbrev: 'MRI',
        title: 'Magnetic resonance imaging',
        url: 'https://control-toolbox.org/MagneticResonanceImaging.jl',
        summary: 'Time-minimal control of ensembles of nuclear spins by radio-frequency pulses, with applications to contrast optimisation in MRI.',
        tags: ['medical-imaging', 'time-optimal', 'geometric-control', 'direct', 'shooting', 'bloch-equation'],
        image: 'mri.svg',
      },
      {
        id: 'irrigation',
        abbrev: 'Irrigation',
        title: 'Crop irrigation under water scarcity',
        url: 'https://control-toolbox.org/Irrigation.jl',
        summary: 'Irrigation of a crop with a limited quota of water, with and without rain, and a singular arc at a corner of the dynamics, reached by smoothing and continuation.',
        tags: ['agronomy', 'nonsmooth', 'regularization', 'singular-control', 'shooting', 'continuation', 'direct'],
        image: 'irrigation.svg',
      },
      {
        id: 'coffee',
        abbrev: 'Coffee',
        title: 'Biological control of the coffee leaf rust',
        url: 'https://control-toolbox.org/CoffeeLeafRust.jl',
        summary: 'Biological treatment of a fungus of the coffee tree over several seasons, with jumps of the state between the seasons and an arc on the boundary of a state constraint.',
        tags: ['agronomy', 'epidemiology', 'constrained', 'bang-bang', 'direct'],
        image: 'coffee.svg',
      },
    ],
  },
  {
    title: 'Process engineering',
    blurb: 'Energy-optimal operation of an industrial process.',
    applications: [
      {
        id: 'mf',
        abbrev: 'MF',
        title: 'Membrane filtration',
        url: 'https://remydutto.github.io/CTMembraneFiltration.jl',
        summary: 'Energy-optimal control of membrane filtration with production and regeneration cycles, for a given permeate volume, by bang-bang and singular controls.',
        tags: ['energy-optimization', 'production-regeneration', 'bang-bang', 'singular-control', 'turnpike'],
        image: 'mf.svg',
      },
    ],
  },
  {
    title: 'Methods',
    blurb: 'Numerical methods developed with the toolbox, shown on examples.',
    applications: [
      {
        id: 'gprec',
        abbrev: 'GPrec',
        title: 'Geometric preconditioner',
        url: 'https://control-toolbox.org/GeometricPreconditioner.jl',
        summary: 'Geometric preconditioning of shooting methods, which accelerates the convergence of indirect methods by exploiting the structure of the Hamiltonian flow.',
        tags: ['preconditioning', 'shooting', 'convergence', 'geometric-control'],
        image: 'gprec.svg',
      },
      {
        id: 'lctrl',
        abbrev: 'LCtrl',
        title: 'Loss control regions',
        url: 'https://control-toolbox.org/LossControl.jl',
        summary: 'Optimal control problems with regions where the control is frozen, solved by combining direct regularisation and indirect shooting methods.',
        tags: ['constrained', 'regularization', 'pontryagin-maximum-principle', 'shooting', 'direct', 'zermelo'],
        image: 'lctrl.svg',
      },
    ],
  },
]
