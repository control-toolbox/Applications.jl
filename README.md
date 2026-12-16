# Applications.jl

The gallery of the optimal control applications built with the
[control-toolbox](https://control-toolbox.org) ecosystem. Each application has its own
repository and its own site; this one holds only the page that presents them, built with
[DocumenterVitepress.jl](https://github.com/LuxDL/DocumenterVitepress.jl).

## Add an application

1. Follow [the guide](https://github.com/orgs/control-toolbox/discussions/65) to make the
   application.
2. Add an entry to `docs/src/components/applications.ts`.
3. Add its thumbnail to `docs/src/assets/gallery/`.

## Build the site

```bash
julia --project=docs -e 'using Pkg; Pkg.instantiate()'
julia --project=docs docs/make.jl
```

## Credits

The thumbnails are figures of the applications. Those of
[DiauxicGrowth.jl](https://github.com/agustinyabo/DiauxicGrowth.jl) and
[CTMembraneFiltration.jl](https://github.com/remydutto/CTMembraneFiltration.jl) are taken
from their sites (MIT License).
