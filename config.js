// Everything a client changes lives here. Colors are in style.css, on the :root line.
// Kinds of window: [name, price outside only, price inside and out]
const KIND={small:['Small window',7,11],plain:['Standard window',9,15],big:['Picture window',15,24],slide:['Sliding door',18,29]};
const UPSTAIRS=3;                           // added to each upstairs window
const MINIMUM=95;                           // smallest visit
// Each side of the house. A window is [kind, room, what you see inside, clean at the start?]
const SIDES=[
 {name:'Front',up:[['plain','Bedroom','lamp',1],['plain','Bedroom','plant',1],['small','Bathroom','duck',0],['plain','Office','books',0]],
  down:[['big','Living room','cat',1],'door',['plain','Dining room','flowers',1],['plain','Dining room','lamp',0]]},
 {name:'Back',up:[['plain','Bedroom','books',0],['small','Hall','plant',0],['plain','Bedroom','lamp',0]],
  down:[['small','Kitchen','flowers',0],['slide','Family room','dog',0],['big','Family room','plant',0]]}];
const FROM=false;                           // true writes "from $95"
const CLOSED=[0];                           // days off: 0 Sunday to 6 Saturday
const HOLIDAYS=['12-25','1-1'];             // month-day
const EMAIL='';                             // requests go here by email. Leave both empty for the sample message
const PHONE='';                             // or by text, like '+15555550100'. Works with or without EMAIL
