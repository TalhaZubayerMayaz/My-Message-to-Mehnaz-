// List every game card here. chat.html reads this file — you should not need
// to touch chat.html again when adding a new game.
//
// To add a game:
//   1. Upload the new game's .html file into the games/ folder.
//   2. Add one entry below (id = file name without .html).
//   3. Just re-upload this file — chat.html always loads a fresh copy,
//      no version number to bump.
window.GAMES_LIST = [
  { id:"snake", name:"Snake", desc:"Classic grid snake", color:"linear-gradient(135deg,#2e8b57,#123524)" },
  { id:"bounce", name:"Brick Breaker", desc:"Classic paddle and bricks", color:"linear-gradient(135deg,#f2799f,#4d2a68)" },
  { id:"runner", name:"Dash Runner", desc:"Dodge and jump, endless", color:"linear-gradient(135deg,#ffb84d,#8a3a3a)" },
  { id:"badminton", name:"Badminton", desc:"Multiplayer, play with another member", color:"linear-gradient(135deg,#4cd37a,#123524)" }
];
