// List every game card here. chat.html reads this file — you should not need
// to touch chat.html again when adding a new game.
//
// To add a game:
//   1. Upload the new game's .html file into the games/ folder.
//   2. Add one entry below (id = file name without .html). "icon" is a
//      single emoji shown faint in the background of the card.
//   3. Just re-upload this file — chat.html always loads a fresh copy,
//      no version number to bump.
window.GAMES_LIST = [
  { id:"snake", name:"Snake", desc:"Classic grid snake", icon:"🐍" },
  { id:"bounce", name:"Brick Breaker", desc:"Classic paddle and bricks", icon:"🧱" },
  { id:"runner", name:"Dash Runner", desc:"Dodge and jump, endless", icon:"🏃" },
  { id:"badminton", name:"Badminton", desc:"Multiplayer, play with another member", icon:"🏸" }
];
