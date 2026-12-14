BIGG'S FRENCH-ITALIAN — MENU GALLERY ADD-ON

1. Extract this ZIP and upload menu-gallery.js beside your site's index.html (or the actual HTML page that displays the menu).
2. Add this line before that page's closing </body> tag:
   <script src="./menu-gallery.js" defer></script>
3. On the EXISTING menu category buttons, add data-gallery="rustic", data-gallery="land", and data-gallery="third" respectively. Use actual category titles in the JS configuration; land and third titles are provisional. Prefer existing native buttons. If converting a noninteractive element, use a button or add role="button" and tabindex="0".
   Example: <button type="button" data-gallery="rustic">Rustic Sandwiches</button>
4. When photos arrive, upload them to your site and add entries to the appropriate items array at the top of menu-gallery.js:
   { name: 'Actual dish name', image: 'images/menu/rustic/dish.webp', description: 'Optional description' }
   Paths are relative to the HTML page. Use client-approved photos and actual dish names.
5. Test using your site's preview deployment before publishing. Empty galleries show a coming-soon message. Test category clicks, photo navigation, Escape, mobile layout and keyboard navigation.

This is an add-on, not a complete website. Do not replace your existing site with this ZIP. No dependencies, database, or new paid services. The actual site source was not available, so integration and browser testing are not verified. JavaScript syntax checked with Node.
