# Examples

Three calculator lines, one of each kind LINEA has, each with a product. Every folder is the repository of a line as LINEA keeps it, and `products/<name>/` is the repository of each of its products.

| Line | Kind | What it shows | Product |
|---|---|---|---|
| [`spl-calculator`](spl-calculator) | plain | A line with its own annotated platform (`src/platform`) and feature model: the products choose their operations | [`spl-product`](spl-calculator/products/spl-product): add, subtract, multiply, divide and decimal numbers |
| [`project-calculator`](project-calculator) | project | The same platform, and the metamodel `basic` to describe each product: the generated code takes its name, package and version from the product's `basic` model | [`project-product`](project-calculator/products/project-product): add, subtract and multiply, named "Project calculator" |
| [`modular-calculator`](modular-calculator) | modular | A line made of the four calculator modules: the platform and the feature model are composed from them | [`modular-product`](modular-calculator/products/modular-product): every operation, named "Modular calculator" |

A LINEA that keeps its repositories itself (`local` git host) publishes them when it starts, with `REGISTRY_DIR` set to this repository, into the group `examples`; on GitHub or GitLab `publish-registry.mjs` publishes them after the metamodels and modules. Either way, a repository with the topic `spl` for each line and one with the topic `product` for each product, which LINEA lists the first time it is opened. The locations of the packages in `spl.json`, `linea.lock.json` and `.linea/product.json` are rewritten to where the packages were published, and the lock is pinned to their tags. A line that is already there is left alone.
