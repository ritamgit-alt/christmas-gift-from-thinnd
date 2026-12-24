// Wishes that hang on the public tree from the start, so it never looks bare.
// Each message a visitor leaves retires one, from the end. The slots are spread
// so that plenty face any side and nothing hides a tag.
const wishes=[
  [101,'Merry Christmas to whoever finds this one first.'],
  [95,'May your cocoa be hot and your phone fully charged.'],
  [87,'You got through the whole year. That deserves cake.'],
  [60,'Hope someone hugs you a little too long today.'],
  [77,'Save room for dessert. Then save room for more dessert.'],
  [55,'May your socks match, or at least be warm.'],
  [41,'If you’re missing someone today, this one’s for you.'],
  [114,'Call someone you love. They’ve been hoping you would.'],
  [85,'May your Wi-Fi be strong and your relatives be kind.'],
  [17,'One wish, no rules. Make it a good one.'],
  [5,'Good things are on their way to you.'],
  [27,'Santa checked. You’re on the nice list.'],
  [82,'Wear the silly jumper. Take the photo.'],
  [104,'May your playlist have no skips this Christmas.'],
  [94,'Naps count as a Christmas tradition.'],
  [8,'You’re somebody’s favourite part of today.'],
  [14,'Here’s to friends who feel like family.'],
  [4,'Peace, love and extra crispy potatoes.'],
  [42,'May next year be softer with you.'],
  [56,'Leave the lights up till February. Nobody’s checking.'],
  [49,'It’s never too late for one more mince pie.'],
  [51,'Snow or no snow, it’s still magic.'],
  [62,'Be kind to yourself today. That’s a present too.'],
  [6,'Look up. That star’s for you.'],
  [61,'Someone smiled because of you this year.'],
  [3,'May your batteries be included.'],
  [73,'Eat the good chocolates first.'],
  [13,'Turn the big light off. Turn the tree lights on.'],
  [32,'You don’t have to be merry all day. A little is plenty.'],
  [37,'Here’s to old films and new pyjamas.'],
  [20,'May the kettle always be on.'],
  [90,'Hug the dog. Or the cat, if it lets you.'],
  [46,'Text the group chat. They miss you.'],
  [58,'Take the long way home and look at the lights.'],
  [115,'To everyone working today: thank you.'],
  [18,'The best present is being here.'],
  [69,'May your cracker jokes be truly terrible.'],
  [66,'A deep breath, a warm drink, a quiet minute.'],
  [109,'Next year is lucky to have you.'],
  [91,'Sing the wrong words loudly.']
].map(([slot,text])=>({slot,text}));

export function wishesAmong(items){
  const messages=items.filter(i=>i.text).length;
  return wishes.slice(0,Math.max(0,wishes.length-messages)).filter(w=>!items.some(i=>i.slot===w.slot));
}
