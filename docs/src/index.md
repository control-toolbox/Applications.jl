```@raw html
---
layout: home

hero:
  name: Applications
  text: Optimal control at work
  tagline: A collection of optimal control applications built with the control-toolbox ecosystem, from orbit transfer to medical imaging.
  actions:
    - theme: brand
      text: Browse the applications
      link: /#home-gallery
    - theme: alt
      text: Add yours
      link: https://github.com/orgs/control-toolbox/discussions/65
    - theme: alt
      text: Tutorials
      link: https://control-toolbox.org/Tutorials.jl/stable/
    - theme: alt
      text: OptimalControl.jl
      link: https://control-toolbox.org/OptimalControl.jl/stable/
---
```

## [The applications](@id home-gallery)

Each application has its own repository and its own site, whose pages run their code when
they are built.

```@raw html
<ApplicationsGallery />
```

::: tip Add your application

Want to see your work here? Follow
[the guide](https://github.com/orgs/control-toolbox/discussions/65).

:::

## Reproducibility

```@setup main
using Pkg
using InteractiveUtils
```

```@example main
using Markdown # hide
Markdown.parse(join([ # hide
    "| Download | Contents |", # hide
    "| :--- | :--- |", # hide
    "| [`Project.toml`](assets/Project.toml) | the packages this documentation depends on directly |", # hide
    "| [`Manifest.toml`](assets/Manifest.toml) | the exact version of every package in the resolved dependency tree |", # hide
], "\n")) # hide
```

::: details Environment used to build this documentation

**Julia version and operating system**

```@example main
versioninfo() # hide
```

**Direct dependencies**

```@example main
Pkg.status() # hide
```

**Full dependency tree**

```@example main
Pkg.status(; mode = PKGMODE_MANIFEST) # hide
```

:::
