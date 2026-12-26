OverflowNav
===========

A menu on one line.
It measures its entries and moves those that do not fit into a "More"
menu, from the end of the list.
It measures again when the window, the font or the entries change, so
there are no breakpoints to maintain.

.. figure:: ../images/overflow-nav-wide.png
   :alt: A menu bar with Home, Projects, Workshops, Articles and Contact.
      Home is bold and underlined.
   :width: 560px

   Everything fits.

.. figure:: ../images/overflow-nav-narrow.png
   :alt: The same bar, narrower: Home, Projects and an open More menu
      that lists Workshops, Articles and Contact.
   :width: 360px

   The last entries are in the "More" menu.

.. figure:: ../images/overflow-nav-current.png
   :alt: The narrow bar with Home, Projects, Contact and More. Contact is
      bold and underlined.
   :width: 360px

   The current entry always stays in the bar, also when it is the last
   one.

Example
-------

This is the complete code of the pictures above.
All of the look comes from its own ``<style>`` block.

.. literalinclude:: ../examples/OverflowNavExample.vue
   :language: vue
   :force:

With Vuetify
------------

Draw the entries as ``v-btn`` and use a ``v-menu`` in the ``more`` slot:

.. code-block:: vue
   :force:

   <OverflowNav aria-label="Main" :entries="pages" :current="open">
     <template #entry="{ entry }">
       <v-btn :to="entry.to" variant="text">{{ entry.title }}</v-btn>
     </template>
     <template #more="{ entries }">
       <v-menu>
         <template #activator="{ props }">
           <v-btn v-bind="props" variant="text">More</v-btn>
         </template>
         <v-list>
           <v-list-item
             v-for="entry in entries"
             :key="entry.to"
             :title="entry.title"
             :to="entry.to"
           />
         </v-list>
       </v-menu>
     </template>
   </OverflowNav>

Props
-----

``entries``
   All entries, of any type.
   The most important one comes first, because the last ones move out
   first.

``current``
   The entry of the open page.
   It must be an object from ``entries``.
   Leave it out when no entry is open.

Slots
-----

``entry``
   Draws one entry in the bar.
   Gets ``entry`` and ``current``, which is true for the open page.

``more``
   Draws the "More" button and its menu.
   Gets ``entries``: those that do not fit.

The component has no events.

What the app styles
-------------------

The bar
   Set a ``class`` on the component.
   ``gap``, ``padding``, ``align-items`` and ``justify-content`` work as
   on every flex container.

The entries, the button and the menu
   They are the app's own elements.

What to know
------------

- The component is a ``nav`` element.
  Give it an ``aria-label``.
- The bar takes the free space of its flex container.
- The current entry and the "More" button stay in the bar even when there
  is no room for both.
  Check the longest entry on the narrowest screen.
- Each slot is also drawn a second time in a hidden copy, to measure it.
  Tests that search for links find these copies as well.
  They are inside an element with the attribute ``inert``.
- For the same reason, do not use an ``id`` in a slot: it would exist
  twice.
- The copies are drawn as current.
  If the style of the current entry is narrower than the normal one, an
  entry can move out too late.
