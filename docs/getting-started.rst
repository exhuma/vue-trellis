Add it to an app
================

The components are used as a git submodule, not from npm.

#. Add the submodule next to the ``package.json`` of the app:

   .. code-block:: console

      $ git submodule add https://github.com/exhuma/vue-trellis vendor/vue-trellis

#. Add the alias to ``vite.config.ts``:

   .. code-block:: typescript

      import { fileURLToPath, URL } from 'node:url'

      export default defineConfig({
        resolve: {
          alias: {
            '@trellis': fileURLToPath(
              new URL('./vendor/vue-trellis/src', import.meta.url)
            ),
          },
        },
      })

#. Add the same path to ``compilerOptions`` in ``tsconfig.json``:

   .. code-block:: json

      "paths": { "@trellis/*": ["./vendor/vue-trellis/src/*"] }

#. Leave ``vendor/`` out of the app's linter and formatter.

#. In CI, check out the submodule.
   For GitHub Actions, set ``submodules: true`` on ``actions/checkout``.

.. warning::

   Do not put the submodule into a folder that npm uses for workspaces,
   such as ``packages/``.
   npm would install the development tools of vue-trellis into the app.

Type checking reports an error in the component
-----------------------------------------------

The components need the ``DOM.Iterable`` types.
If ``lib`` is set in ``tsconfig.json``, it must contain ``DOM`` and
``DOM.Iterable``.

Get a newer version
-------------------

.. code-block:: console

   $ git submodule update --remote vendor/vue-trellis

Commit the change afterwards.
