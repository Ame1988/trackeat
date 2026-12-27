// Übliche Gewichte in g, damit niemand Scheiben und Stücke wiegen muss. Die erste passende Zeile gilt, * ist vorausgewählt.
// Quellen: USDA FoodData Central (SR Legacy, gemeinfrei) für Obst, Gemüse, Eier und Gebäck, sonst gerundete Richtwerte für deutsche Packungen.
const RULES = String.raw`
thunfisch.*(saft|öl|konserve|dose) > halbe Dose 65 | Dose 130*
proteinpulver|whey|eiweißpulver > Messlöffel 30*
pulver|instant|gewürz\b|zimt|pfeffer\b|salz\b|muskat > Prise 1 | TL 3* | EL 10
tomatenmark > TL 7 | EL 20*
tomatensauce|tomatensoße|passata|bolognese|sugo > kleine Portion 100 | Portion 150* | große Portion 220
dressing|sauce|soße|ketchup|mayonnaise|\bmayo|senf\b|pesto|\bdip\b|remoulade|aioli|hummus|guacamole|tzatziki > TL 5 | EL 15* | Portion 50
leberkäse|fleischkäse > dünne Scheibe 25 | dicke Scheibe 150*
erdnussbutter|nussmus|mandelmus|nutella|nougatcreme|nuss-nougat|schokocreme|schokoaufstrich > TL 8 | EL 18*
honig\b|marmelade|konfitüre|fruchtaufstrich|gelee\b|sirup|apfelkraut > TL 8 | EL 20*
kräuterbutter|butter\b|margarine|schmalz\b|halbfettbutter > TL 5 | fürs Brot 8* | EL 14
öl\b > TL 4.5 | EL 13*
essig\b > EL 15*
burger\b|hamburger > klein 110 | normal 200* | groß 280
döner|dürüm > klein 250 | normal 350* | groß 450
pizzabaguette > Stück 125*
pizza(?!teig) > halbe 175 | ganze 350*
lasagne|auflauf|gratin > klein 250 | normal 350* | groß 500
sushi|nigiri|maki > Stück 25*
suppe|eintopf|brühe\b|bouillon > Tasse 200 | Teller 300* | großer Teller 400
kopfsalat|feldsalat|blattsalat|eisbergsalat|rucola|lollo|romana > Handvoll 25 | Beilage 50* | großer Teller 100
salat\b > Beilage 100 | Portion 200* | große Portion 300
käsekuchen|kuchen\b(?<!pfannkuchen)|torte\b|strudel|stollen\b > kleines Stück 80 | Stück 120* | großes Stück 160
pfannkuchen|crêpe|crepe|pancake > klein 40 | mittel 80* | groß 120
berliner\b|krapfen|donut|doughnut > Stück 65*
muffin > klein 66 | mittel 113* | groß 139
knäckebrot|zwieback > Scheibe 10*
reiswaffel|maiswaffel > Stück 8*
waffel > Stück 50*
croissant|hörnchen\b > klein 42 | mittel 57* | groß 67
brezel|brezen|laugenstange|laugenbrötchen > klein 50 | normal 85* | groß 120
toast > Scheibe 25* | große Scheibe 38
brötchen|semmel|schrippe|bagel > klein 45 | normal 60* | groß 80
wrap\b|tortilla(?!.*chips) > klein 40 | groß 62*
baguette|ciabatta|fladenbrot > Scheibe 20 | Stück 60* | halbes 125
pumpernickel > Scheibe 40*
brot\b > dünne Scheibe 35 | Scheibe 50* | dicke Scheibe 65
plunder|teilchen|schnecke\b|blätterteig > Stück 90*
keks|cookie|plätzchen|printe|lebkuchen > klein 6 | Stück 12* | groß 25
gummibär|fruchtgummi|weingummi|lakritz > Stück 2.5 | Handvoll 25*
bonbon > Stück 4*
riegel > klein 20 | Riegel 45* | groß 60
(?<!r)eis\b|eiscreme|sorbet|joghurteis > Kugel 50* | zwei Kugeln 100
praline > Stück 12*
schokolade > Stück 5 | Reihe 20* | halbe Tafel 50 | Tafel 100
chips|flips|salzstange|cracker|popcorn > Handvoll 15 | Schale 40* | Tüte 175
(schweden|birnen|apfel|weizen|wein)?(schnaps|likör|wodka|whisk|weinbrand|\bgin\b|\brum\b|obstbrand) > 2 cl 20 | 4 cl 40*
\b(rot|weiß|rosé|glüh|apfel|perl|dessert)?wein\b|sekt\b|prosecco|champagner > Glas 0,1 l 100 | Glas 0,2 l 200*
bier\b|\bpils\b|radler|kölsch > kleines 330 | großes 500*
cola|limo|brause|eistee|schorle|wasser\b|energy|spezi > Glas 200 | Dose 330* | Flasche 500
saft\b|nektar|smoothie > kleines Glas 150 | Glas 200* | großes Glas 300
espresso|mokka > Tasse 40*
kaffee\b|cappuccino|latte|tee\b|^kakao$ > Tasse 150 | Becher 250*
kondensmilch|kaffeesahne > TL 5 | Schuss 10*
milch\b|haferdrink|mandeldrink|sojadrink|reisdrink|drink\b|buttermilch|kefir|ayran > Schuss 30 | Glas 200* | großes Glas 300
sahne\b|crème fraîche|creme fraiche|schmand > EL 15* | halber Becher 100 | Becher 200
körniger frischkäse|hüttenkäse > EL 30 | halber Becher 100* | Becher 200
skyr|joghurt|jogurt > EL 25 | Becher 150* | große Schale 250 | Packung 500
quark > EL 30 | Portion 125 | halbe Packung 250* | Packung 500
pudding|grütze|mousse|milchreis > kleiner Becher 125 | Becher 200*
frischkäse|streichkäse|schmelzkäse > dünn aufs Brot 15 | aufs Brot 25* | dick 40
mozzarella > Scheibe 15 | halbe Kugel 60 | Kugel 125*
parmesan|grana padano|pecorino > TL gerieben 2 | EL gerieben 6* | Stück 20
feta|hirtenkäse|schafskäse|halloumi > Portion 50* | halbe Packung 100 | Packung 200
camembert|\bbrie\b > Ecke 30* | halber 60 | ganzer 125
käse\b|gouda|emmentaler|edamer|tilsiter|leerdammer|maasdamer|cheddar|i\. tr\. > dünne Scheibe 15 | Scheibe 25* | dicke Scheibe 40
eigelb > Stück 17*
eiklar|eiweiß\b > Stück 33*
wachtelei > Stück 10*
\bei\b|\beier\b(?!-)|hühnerei|spiegelei|rührei > klein (S) 44 | mittel (M) 50* | groß (L) 56
nürnberger > Stück 25*
bratwurst|currywurst|grillwurst|krakauer > klein 60 | normal 100* | groß 150
bockwurst|weißwurst|knacker > Stück 85*
wiener würst|käsewiener|^wiener$|würstchen|frankfurter würst > Stück 50* | Paar 100
landjäger|cabanossi|kabanos|minisalami|mini-salami|kaminwurz > Stück 25*
leberwurst|teewurst|mettwurst|streichwurst|\bmett\b|pastete|schmierwurst > dünn aufs Brot 15 | aufs Brot 25* | dick 40
(?<!koch)salami|chorizo|cervelat > dünne Scheibe 5 | Scheibe 8* | dicke Scheibe 12
mortadella|lyoner|fleischwurst|aufschnitt|bierschinken|wurst\b|sülze|presssack|kochsalami|pastrami > dünne Scheibe 10 | Scheibe 15* | dicke Scheibe 28
rohschinken|parmaschinken|serrano|schwarzwälder|lachsschinken|nussschinken|bresaola|prosciutto|speck\b|bacon > dünne Scheibe 8 | Scheibe 12* | dicke Scheibe 20
schinken > dünne Scheibe 13 | Scheibe 20* | dicke Scheibe 35
frikadelle|bulette|fleischpflanzerl > klein 60 | mittel 100* | groß 150
nugget > Stück 18*
hack(fleisch|\b)|\b(rinder|schweine)hack > Portion 125* | halbe Packung 250 | Packung 500
fischstäbchen > Stück 30*
räucherlachs|graved > Scheibe 25* | Packung 100
garnele|shrimp|krabben > Stück 10 | Portion 100*
schnitzel|steak|kotelett|brustfilet|hähnchenbrust|putenbrust|hühnerbrust > klein 120 | mittel 160* | groß 220
(knödel|klöße|kloß)\b > Stück 90*
maultasche > Stück 45*
pommes|kroketten|wedges|bratkartoffel > klein 100 | mittel 150* | groß 200
kartoffelpüree|kartoffelbrei > klein 150 | Portion 200* | groß 300
süßkartoffel|batate > klein 130 | mittel 200* | groß 300
kartoffeln?\b > klein 70 | mittel 100* | groß 170
haferflocken|hafer flocken|flocken\b|müsli|granola|cornflakes > klein 40 | Portion 60* | groß 80 | EL 8
(reis|nudeln|teigwaren|pasta|spaghetti|penne|fusilli|couscous|bulgur|quinoa|hirse|linsen?|erbsen?|bohnen?)\b.* gegart$ > klein 125 | Portion 200* | groß 300
(reis|nudeln|teigwaren|pasta|spaghetti|penne|fusilli|couscous|bulgur|quinoa|hirse|linsen?)\b > klein 60 | Portion 80* | groß 120
getrocknet|rosine|trockenfr > EL 12 | Handvoll 25*
passiert|gehackt|stückig|konserve > halbe Dose 200* | Dose 400
kokosnuss > Stück 45*
nüsse|nuss\b|mandeln?\b|cashew|pistazie|studentenfutter|kerne\b|samen\b > EL 10 | Handvoll 30*
kirschtomate|cherrytomate|cocktailtomate > Stück 17 | Handvoll 100*
tomaten?\b > klein 90 | mittel 120* | groß 180
gewürzgurke|cornichon|essiggurke|salzgurke > klein 15 | Stück 35* | groß 135
gurke > Scheibe 7 | halbe 200* | ganze 400
paprika > klein 75 | mittel 120* | groß 165
karotten?\b|möhren?\b > klein 50 | mittel 60* | groß 72
frühlingszwiebel > Stück 15*
zwiebeln?\b > klein 70 | mittel 110* | groß 150
tofu > halbe Packung 100* | Packung 200
^zucker$|haushaltszucker|puderzucker > TL 4* | EL 12
lachs\b|filet > klein 120 | mittel 150* | groß 200
brokkoli|blumenkohl|spinat|mais\b|erbsen\b > klein 100 | Portion 150* | groß 200
knoblauch > Zehe 3*
zucchini > klein 120 | mittel 200* | groß 320
champignon > klein 10 | mittel 18* | groß 23 | Portion 150
radieschen > Stück 5* | Bund 100
avocado > halbe 70 | klein 100 | mittel 140* | groß 200
^(bio )?(bananen?)\b > klein 100 | mittel 120* | groß 135
^(bio )?(apfel|äpfel)\b > klein 150 | mittel 180* | groß 220
^(bio )?(birnen?)\b > klein 150 | mittel 180* | groß 225
^(bio )?(orangen?|apfelsinen?)\b > klein 95 | mittel 130* | groß 185
^(bio )?(mandarinen?|clementinen?|satsumas?)\b > klein 60 | mittel 75* | groß 100
^(bio )?(pfirsiche?|nektarinen?)\b > klein 130 | mittel 145* | groß 170
^(bio )?(pflaumen?|zwetschgen?)\b > klein 35 | mittel 50* | groß 66
^(bio )?(aprikosen?)\b > Stück 35*
^(bio )?(kiwis?)\b > klein 60 | mittel 70* | groß 90
^(bio )?(feigen?)\b > klein 40 | mittel 50* | groß 64
^(bio )?(erdbeeren?)\b > klein 7 | mittel 12 | groß 18 | Schale 150*
^(bio )?(heidel|him|brom|johannis|stachel)beeren?\b > Handvoll 50 | Schale 125*
^(bio )?(wein)?trauben?\b > Stück 5 | Handvoll 100*
^(bio )?(süß|sauer)?kirschen?\b > Stück 8 | Handvoll 80*
^(bio )?(mangos?)\b > halbe 150* | ganze 300
^(bio )?(ananas)\b > Scheibe 84* | dicke Scheibe 166
^(bio )?(grapefruits?|pampelmusen?)\b > halbe 128* | ganze 256
^(bio )?(wasser|honig|zucker|galia)?melonen?\b > kleines Stück 150 | Stück 250* | großes Stück 400
^(bio )?(zitronen?|limetten?)\b > Stück 58*
^(bio )?(datteln?)\b > klein 7 | groß (Medjool) 24*
`.trim().split('\n').map(l => { const [re, list] = l.split(' > '); return [RegExp(re), parse(list)]; });

// Nichts Genaues bekannt: übliche Portion der Lebensmittelgruppe, Buchstaben wie im Bundeslebensmittelschlüssel, dazu Z für Käse
const GROUPS = Object.fromEntries(Object.entries({
  B: 'dünne Scheibe 35 | Scheibe 50* | dicke Scheibe 65', C: 'EL 10 | klein 40 | Portion 60*', D: 'klein 50 | Stück 80* | groß 120', E: 'klein 125 | Portion 200* | groß 300',
  F: 'Handvoll 80 | Portion 150*', G: 'klein 100 | Portion 150* | groß 200', H: 'EL 10 | Handvoll 30 | Portion 100*', K: 'klein 100 | Portion 150* | groß 200',
  M: 'klein 100 | Portion 150* | groß 250', N: 'Tasse 150 | Glas 200* | großes Glas 300', P: 'kleines Glas 100 | Glas 200*', Q: 'TL 5 | EL 13*', R: 'TL 5 | EL 15* | Portion 50',
  S: 'Stück 10 | Portion 25* | groß 50', T: 'klein 120 | Portion 150* | groß 200', U: 'klein 120 | Portion 150* | groß 200', V: 'klein 120 | Portion 150* | groß 200',
  W: 'dünne Scheibe 10 | Scheibe 15* | dicke Scheibe 28', Z: 'dünne Scheibe 15 | Scheibe 25* | dicke Scheibe 40', X: 'klein 200 | Portion 300* | groß 400', Y: 'klein 200 | Portion 300* | groß 400',
}).map(([k, v]) => [k, parse(v)]));

function parse(list) {
  return list.split(' | ').map(t => { const m = t.match(/^(.+) ([\d.]+)(\*?)$/); return { unit: m[1], g: +m[2], ...(m[3] && { std: true }) }; });
}
export function portions({ name, cat }) {
  const full = name.toLowerCase();
  // Nur der Anfang zählt: "Rührei mit Schinken" ist ein Rührei. Der Garzustand steht oft hinten.
  const head = full.split(/, | mit | \(/)[0] + (/gekocht|gegart|gedämpft|gedünstet|gebraten/.test(full) ? ' gegart' : /getrocknet|konserve/.test(full) ? ' ' + full.match(/getrocknet|konserve/)[0] : '');
  return RULES.find(([re]) => re.test(head))?.[1] || GROUPS[cat] || [];
}
