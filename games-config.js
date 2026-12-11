// List every game card here. chat.html reads this file — you should not need
// to touch chat.html again when adding a new game.
//
// To add a game:
//   1. Upload the new game's .html file into the games/ folder.
//   2. Add one entry below (id = file name without .html).
//   3. Bump the ?v=1 number on the <script src="games-config.js?v=1">
//      line in chat.html, so GitHub Pages serves the new list instead
//      of a cached copy.
window.GAMES_LIST = [
  { id:"snake", name:"Snake", desc:"Classic grid snake", color:"linear-gradient(135deg,#2e8b57,#123524)" },
  { id:"bounce", name:"Brick Breaker", desc:"Classic paddle and bricks", color:"linear-gradient(135deg,#f2799f,#4d2a68)" }
];
