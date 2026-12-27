// Gerundete Richtwerte pro 100 g: Name|kcal|Eiweiß|Kohlenhydrate|Fett|übliche Menge in g (* = ein Stück oder eine Scheibe)
export default `Apfel|52|0.3|14|0.2|150*
Banane|89|1.1|23|0.3|120*
Birne|57|0.4|15|0.1|160*
Orange|47|0.9|12|0.1|150*
Mandarine|53|0.8|13|0.3|70*
Weintrauben|69|0.7|18|0.2|150
Erdbeeren|32|0.7|7.7|0.3|150
Heidelbeeren|57|0.7|14|0.3|100
Himbeeren|52|1.2|12|0.7|100
Kiwi|61|1.1|15|0.5|75*
Mango|60|0.8|15|0.4|150
Ananas|50|0.5|13|0.1|150
Wassermelone|30|0.6|7.6|0.2|250
Avocado|160|2|8.5|15|100
Tomate|18|0.9|3.9|0.2|100*
Gurke|15|0.7|3.6|0.1|100
Paprika, rot|31|1|6|0.3|150*
Karotte|41|0.9|10|0.2|80*
Brokkoli|34|2.8|7|0.4|200
Blumenkohl|25|1.9|5|0.3|200
Zucchini|17|1.2|3.1|0.3|200*
Spinat|23|2.9|3.6|0.4|150
Champignons|22|3.1|3.3|0.3|100
Zwiebel|40|1.1|9.3|0.1|60*
Blattsalat|15|1.4|2.9|0.2|60
Mais|86|3.3|16|1.4|80
Erbsen|81|5.4|14|0.4|100
Kartoffeln, gekocht|87|1.9|20|0.1|250
Süßkartoffel, gekocht|76|1.4|18|0.1|200
Pommes frites|312|3.4|41|15|150
Reis, gekocht|130|2.7|28|0.3|180
Reis, roh|360|7|79|0.7|70
Nudeln, gekocht|158|5.8|31|0.9|250
Nudeln, roh|355|12.5|71|1.8|100
Couscous, gekocht|112|3.8|23|0.2|180
Haferflocken|370|13.5|59|7|50
Müsli|370|10|62|7|60
Brötchen|275|9|55|1.8|60*
Vollkornbrot|215|7|39|1.5|50*
Mischbrot|230|6.5|46|1.2|50*
Toastbrot|265|8|49|3.5|25*
Brezel|280|8|55|3|85*
Croissant|406|8|46|21|60*
Ei|143|12.6|0.7|9.5|58*
Milch 1,5 %|47|3.4|4.9|1.5|200
Milch 3,5 %|64|3.3|4.8|3.5|200
Haferdrink|45|0.6|7|1.4|200
Naturjoghurt 3,5 %|66|3.8|4.8|3.5|150
Skyr, natur|63|11|4|0.2|150
Magerquark|67|12|4|0.2|250
Körniger Frischkäse|98|11|3.4|4.3|200
Frischkäse|250|6|3.5|24|25
Gouda|356|25|0|28|30*
Mozzarella|250|18|1|19|125*
Feta|264|14|4|21|50
Parmesan|400|36|0|29|20
Butter|741|0.7|0.6|82|10
Olivenöl|884|0|0|100|10
Hähnchenbrust, gebraten|165|31|0|3.6|150
Hähnchenbrust, roh|110|23|0|1.5|170
Putenbrustaufschnitt|105|21|1|1.5|30
Rinderhack, roh|230|19|0|17|150
Rindersteak, roh|130|22|0|4.5|200
Schweineschnitzel, roh|107|22|0|2|150*
Kochschinken|110|20|1|3|30
Salami|380|20|1|33|25
Bratwurst|300|13|1|27|120*
Lachs, roh|208|20|0|13|150
Thunfisch im eigenen Saft|110|25|0|1|130
Garnelen|99|24|0.2|0.3|120
Tofu|130|14|2|8|150
Linsen, gekocht|116|9|20|0.4|200
Kichererbsen, gekocht|164|8.9|27|2.6|130
Kidneybohnen, gekocht|127|8.7|23|0.5|130
Hummus|240|7|14|17|50
Mandeln|579|21|22|50|30
Walnüsse|654|15|14|65|30
Erdnussbutter|600|25|15|50|20
Honig|304|0.3|82|0|15
Marmelade|250|0.4|61|0.1|20
Zucker|400|0|100|0|5
Vollmilchschokolade|535|7.7|59|30|25
Zartbitterschokolade|550|7|46|36|25
Kartoffelchips|536|7|53|34|40
Pizza Margherita|250|11|32|9|350*
Döner Kebab|215|11|21|10|350*
Whey-Proteinpulver|390|78|7|6|30
Kaffee, schwarz|2|0.1|0|0|200
Apfelsaft|46|0.1|11|0.1|200
Orangensaft|45|0.7|10|0.2|200
Cola|42|0|10.6|0|330
Bier, Pils|43|0.5|3.6|0|500
Rotwein|85|0.1|2.6|0|200`.split('\n').map(l => {
  const [name, kcal, p, c, f, g] = l.split('|');
  return { name, kcal: +kcal, p: +p, c: +c, f: +f, g: parseFloat(g), ...(g.endsWith('*') && { piece: parseFloat(g) }) };
});
