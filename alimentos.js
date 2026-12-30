// Base de alimentos de Numi. Valores de tablas de composición, por 100 g tal como se comen. Los antojitos sin registro propio se calculan con sus ingredientes.
// nombre | kcal | proteína | carbos | grasa | fibra | $ por kg de compra | g que compras por cada g que comes | g por pieza | nombre de pieza | marcas
// Marcas: d desayuno · l lácteo · g gluten · n nuez · c cacahuate · m marisco · p pescado · h huevo · s soya · k cerdo
//         o contiene carne · e contiene producto animal (no vegano) · x no se usa al armar platos · y da sabor o es para cocinar: nunca es un plato
const CATS = {
  ave: 'Aves', res: 'Res y cerdo', mar: 'Pescados y mariscos', hue: 'Huevo', lac: 'Lácteos', leg: 'Leguminosas',
  soy: 'Proteína vegetal', cer: 'Cereales y tubérculos', pan: 'Tortilla y pan', ver: 'Verduras', fru: 'Frutas',
  gra: 'Grasas y semillas', cas: 'Platos de diario', mun: 'Cocinas del mundo', rap: 'Comida rápida', mex: 'Cocina mexicana', pos: 'Pan dulce y postres', bot: 'Botanas y dulces', beb: 'Bebidas', ext: 'Salsas y extras'
};
const DATOS = {
ave: `Pechuga de pollo cocida|165|31|0|3.6|0|150|1.38
Muslo de pollo sin piel|179|24.8|0|8.2|0|95|1.6
Pierna de pollo sin piel|155|24.2|0|5.7|0|85|1.7
Pollo deshebrado|151|29|0|3|0|130|1.29
Molida de pollo cocida|189|23.3|0|10.9|0|130|1.33
Pechuga de pavo cocida|147|30.1|0|2.1|0|190|1.27
Molida de pavo cocida|203|27.4|0|10.4|0|180|1.39
Jamón de pavo|100|16.3|2.3|2.4|0|160|1|20|rebanada|d
Salchicha de pavo|223|12.2|3.8|17.3|0|90|1|40|pieza|dx
Pollo rostizado con piel|205|24.8|0.2|11.7|0|161|1.5|||x
Milanesa de pollo|241|25.7|8.7|10.7|0.5|150|1.1|120|milanesa|ghx
Nuggets de pollo|307|15.9|14.9|20.4|0.9|160|1|18|pieza|gx
Alitas de pollo al horno|254|23.8|0|16.9|0|95|2.2|30|alita|x`,
res: `Bistec de res cocido|185|31.8|0|5.5|0|210|1.39
Molida de res 90/10 cocida|230|28.4|0|12|0|190|1.42
Molida de res 80/20 cocida|272|27|0|17.4|0|165|1.57
Arrachera cocida|234|30|0|12.7|0|320|1.42
Falda de res deshebrada|237|28|0|13|0|220|1.29
Filete de res cocido|200|29|0|8.4|0|420|1.31
Cecina de res|153|31.1|2.8|1.9|0|280|1.3
Hígado de res cocido|175|26.5|5.2|4.7|0|75|1.3
Barbacoa de borrego|283|32.8|0|15.9|0|350|1.6
Lomo de cerdo cocido|173|27.2|0|6.3|0|140|1.22|||k
Pierna de cerdo cocida|211|29.4|0|9.4|0|125|1.44|||k
Chuleta de cerdo cocida|180|26.8|0|7.3|0|135|1.5|||k
Molida de cerdo cocida|297|25.7|0|20.8|0|115|1.52|||k
Jamón de pierna|100|16.9|0.6|3.4|0|170|1|20|rebanada|dk
Tocino cocido|468|33.9|1.7|35.1|0|190|2.5|8|rebanada|dkx
Chorizo cocido|455|24.1|1.9|38.3|0|150|1.3|||dkx
Chicharrón de cerdo|544|61.3|0|31.3|0|280|1|||kx
Costilla de cerdo cocida|397|29.1|0|30.3|0|125|2.2|||kx
Chambarete de res cocido|201|33.7|0|6.4|0|185|1.55|||x
Milanesa de res|256|26.3|8.7|12.1|0.5|210|1.1|120|milanesa|ghx
Machaca de res|321|53.6|10.7|8.9|0|620|1|||x
Chuleta ahumada|155|16.7|2.4|8.2|0|140|1.2|90|chuleta|kx
Carnitas de cerdo|271|24.6|0|18.3|0|260|1|||kx
Carne al pastor|245|23.4|1.9|15.4|0.5|210|1.1|||kx
Salami|336|21.9|2.4|25.9|0|280|1|10|rebanada|kx`,
mar: `Atún en agua drenado|86|19.4|0|1|0|180|1|100|lata|p
Atún en aceite drenado|198|29.1|0|8.2|0|185|1|100|lata|p
Salmón cocido|206|22.1|0|12.3|0|420|1.08|||p
Tilapia cocida|128|26.1|0|2.6|0|130|1.3|||p
Basa cocido|79|17.5|0|1|0|90|1.3|||p
Huachinango cocido|128|26.3|0|1.7|0|300|1.28|||p
Merluza cocida|116|23.5|0|1.7|0|140|1.28|||p
Trucha cocida|168|23.8|0|7.4|0|200|1.19|||p
Sierra cocida|158|23.6|0|6.3|0|140|1.22|||p
Sardina en tomate|185|20.9|0.5|10.4|0.1|110|1|||p
Camarón cocido|99|24|0.2|0.3|0|260|1.19|||m
Pulpo cocido|164|29.8|4.4|2.1|0|340|2|||m
Calamar cocido|149|32.5|1.6|1.4|0|180|2.09|||m
Jaiba cocida|83|17.9|0|0.7|0|330|1|||m
Surimi|95|7.6|15|0.5|0.5|110|1|||mpgx
Pescado empanizado|219|13.5|16.9|10.8|0.9|170|1|100|filete|gpx
Ostión cocido|102|11.4|5.5|3.4|0|180|1.5|||mx
Atún fresco cocido|130|29.1|0|0.6|0|270|1.25|||px`,
hue: `Huevo entero|155|12.6|1.1|10.6|0|48|1.12|50|huevo|dh
Claras de huevo|52|10.9|0.7|0.2|0|75|1|33|clara|dh
Huevo de codorniz|158|13.1|0.4|11.1|0|160|1.12|9|huevito|dx`,
lac: `Leche entera|61|3.1|4.8|3.2|0|28|1|||dl
Leche semidescremada|50|3.3|4.8|2|0|28|1|||dl
Leche deslactosada light|46|3.3|4.8|1.6|0|30|1|||dl
Yogur griego natural|73|9.9|3.9|1.9|0|95|1|||dl
Yogur natural|61|3.5|4.7|3.2|0|50|1|||dl
Kéfir|63|3.5|4.2|3.6|0|60|1|||dl
Queso panela|253|18|2.5|19|0|150|1|||dl
Queso Oaxaca|308|25|2|22|0|190|1|||l
Queso fresco|299|18.1|3|23.8|0|140|1|||l
Queso cottage|98|11.1|3.4|4.3|0|120|1|||dl
Requesón|161|12.3|10|8|0|90|1|||dl
Queso manchego|340|23.6|0.6|26|0|210|1|||lx
Queso parmesano|392|35.8|3.2|25.8|0|420|1|||lx
Queso crema|350|6.2|5.5|34.4|0|160|1|||lx
Crema ácida|198|2.4|4.6|19.4|0|70|1|||lx
Proteína de suero en polvo|352|78.1|6.2|1.6|3.1|650|1|30|scoop|dlx
Leche descremada|34|3.4|5|0.1|0|27|1|||dl
Leche entera en polvo|496|26.3|38.4|26.7|0|230|1|8|cucharada|ly
Leche evaporada|134|6.8|10|7.6|0|62|1|||ly
Leche condensada|321|7.9|54.4|8.7|0|95|1|20|cucharada|ly
Yogur para beber|74|3.6|12.6|1.1|0.1|60|1|||dlx
Queso Chihuahua|374|21.6|5.6|29.7|0|210|1|||l
Queso mozzarella|254|24.3|2.8|15.9|0|190|1|||dl
Queso amarillo|330|16.9|8.6|25.6|0|170|1|20|rebanada|lx
Queso cotija|366|20|4|30|0|230|1|||lx
Queso de cabra|264|18.5|0|21.1|0|380|1|||lx`,
leg: `Frijol negro cocido|132|8.9|23.7|0.5|8.7|38|0.38
Frijol bayo cocido|143|9|26.2|0.7|9|40|0.42
Frijol peruano cocido|144|9.2|25.3|1.1|10.4|48|0.42
Frijoles refritos|90|5|13.6|2|3.7|45|1|||x
Lenteja cocida|116|9|20.1|0.4|7.9|38|0.32
Garbanzo cocido|164|8.9|27.4|2.6|7.6|45|0.44
Haba cocida|110|7.6|19.6|0.4|5.4|50|0.34
Alubia cocida|139|9.7|25.1|0.3|6.3|50|0.42
Chícharo cocido|84|5.4|15.6|0.2|5.5|45|1
Edamame|121|11.9|8.9|5.2|5.2|120|1|||s
Frijol pinto cocido|143|9|26.2|0.7|9|42|.42
Frijol flor de mayo cocido|149|9.1|27.9|0.5|5.3|45|.43`,
soy: `Tofu firme|78|9|2.9|4.2|0.9|110|1|||s
Tempeh|192|20.3|7.6|10.8|7.1|260|1|||s
Soya texturizada hidratada|111|17.5|11.5|0.4|6|70|0.34|||s
Seitán|123|24|2|2|1.2|240|1|||g
Proteína de chícharo en polvo|370|73.9|5|6.1|2.3|600|1|30|scoop|dx`,
cer: `Arroz blanco cocido|130|2.7|28.2|0.3|0.4|32|0.35
Arroz integral cocido|123|2.7|25.6|1|1.6|45|0.34
Pasta cocida|158|5.8|30.9|0.9|1.8|40|0.41|||g
Pasta integral cocida|149|6|30.1|1.7|3.9|60|0.41|||g
Avena en hojuelas|379|13.2|67.7|6.5|10.1|45|1|||dg
Quinoa cocida|120|4.4|21.3|1.9|2.8|110|0.33
Cuscús cocido|112|3.8|23.2|0.2|1.4|110|0.3|||g
Trigo bulgur cocido|83|3.1|18.6|0.2|4.5|90|0.24|||g
Amaranto reventado|371|13.6|65.2|7|6.7|100|1|||d
Papa cocida|87|1.9|20.1|0.1|1.8|30|1.1
Camote cocido|76|1.4|17.7|0.1|2.5|32|1.15
Yuca cocida|132|0.7|32|0|0.4|40|1.2
Plátano macho cocido|116|0.8|31.1|0.2|2.3|30|1.5
Elote desgranado|96|3.4|21|1.5|2.4|45|1.5
Maíz pozolero cocido|72|1.5|14.3|0.9|2.5|45|1
Granola|436|10|67.9|14.3|7.1|110|1|||dgnex
Hojuelas de maíz|357|7.5|84.1|0.4|3.3|90|1|||dgx
Palomitas naturales|387|12.9|77.8|4.5|14.5|50|1|||x
Fideo cocido|158|5.8|30.9|0.9|1.8|51|.42|||g
Puré de papa|113|1.9|16.8|4.2|1.5|60|1|||lx
Salvado de trigo|216|15.6|64.5|4.2|42.8|60|1|5|cucharada|gy
Harina de maíz|363|8.5|76.6|3.7|6.4|22|1|||y
Masa de maíz|189|4.4|39.8|1.9|3.3|24|1|||y
Harina de trigo|364|10.3|76.3|1|2.7|24|1|||gy
Fécula de maíz|381|0.3|91.3|0.1|0.9|75|1|8|cucharada|y`,
pan: `Tortilla de maíz|218|5.7|44.6|2.9|6.3|24|1|25|tortilla|d
Tortilla de nopal|136|3.6|28.6|1.3|3.3|45|1|25|tortilla|d
Tortilla de harina|306|8.2|49.4|8|3.5|60|1|30|tortilla|dg
Tostada horneada|405|9.1|81.1|4.3|8.5|100|1|12|tostada|d
Pan integral|252|12.4|42.7|3.5|6|75|1|30|rebanada|dg
Pan blanco|266|8.8|49.4|3.3|2.7|65|1|27|rebanada|dg
Bolillo|272|10.8|51.9|2.4|2.2|35|1|70|bolillo|dg
Pan pita integral|262|9.8|55.9|1.7|6.1|110|1|60|pita|dg
Bagel|264|10.6|52.4|1.3|1.6|130|1|90|bagel|dg
Galletas de arroz|387|8.2|81.5|2.8|4.2|200|1|9|galleta|d
Galletas saladas|418|9.5|74|8.6|2.8|90|1|6|galleta|gx
Tortilla integral de trigo|310|9.8|45.9|9.8|9.8|85|1|45|tortilla|dg
Pan tostado|290|9|54.5|4|2.9|105|1|15|rebanada|dgx
Pan para hamburguesa|279|9.8|50.1|3.9|1.8|93|1|55|pan|gx
Pan para hot dog|279|9.8|50.1|3.9|1.8|93|1|43|pan|gx`,
ver: `Brócoli cocido|35|2.4|7.2|0.4|3.3|45|1.25
Coliflor cocida|23|1.8|4.1|0.5|2.3|35|1.3
Calabacita cocida|15|1.1|2.7|0.4|1|25|1.1
Zanahoria|41|0.9|9.6|0.2|2.8|18|1.12
Espinaca|23|2.9|3.6|0.4|2.2|60|1.39|||d
Nopal cocido|15|1.4|3.3|0.1|2|30|1.3|||d
Jitomate|18|0.9|3.9|0.2|1.2|28|1.1|||d
Tomate verde|32|1|5.8|1|1.9|30|1.05
Cebolla|40|1.1|9.3|0.1|1.7|28|1.11
Lechuga|17|1.2|3.3|0.3|2.1|40|1.06
Pepino|15|0.7|3.6|0.1|0.5|22|1.03
Pimiento morrón|31|1|6|0.3|2.1|60|1.22|||d
Chile poblano|48|2.6|10.4|0.6|1.7|55|1.25|||d
Champiñón cocido|28|2.2|5.3|0.5|2.2|90|1.3|||d
Ejote cocido|35|1.9|7.9|0.3|3.2|45|1.1|||d
Chayote cocido|24|0.6|5.1|0.5|2.8|22|1.2
Betabel cocido|44|1.7|10|0.2|2|28|1.2
Col|25|1.3|5.8|0.1|2.5|16|1.25
Col morada|31|1.4|7.4|0.2|2.1|30|1.25
Acelga cocida|20|1.9|4.1|0.1|2.1|30|1.4|||d
Kale|35|2.9|4.4|1.5|4.1|110|1.2
Verdolagas|20|2|3.4|0.4|0|40|1.32
Quelites|32|3.8|5.1|0.5|1.2|40|1.22
Romeritos|28|3.6|4.9|0.2|1|50|1.67
Huauzontle|32|3.2|5|0.7|2.1|45|1.6
Berenjena cocida|35|0.8|8.7|0.2|2.5|45|1.2
Espárrago|22|2.4|4.1|0.2|2|130|1.3
Col de Bruselas|36|2.5|7.1|0.5|2.6|110|1.1
Apio|16|0.7|3|0.2|1.6|28|1.12
Rábano|16|0.7|3.4|0.1|1.6|25|1.11
Jícama|38|0.7|8.8|0.1|4.9|20|1.09
Flor de calabaza|15|1.1|3.3|0.1|0.9|90|1.2|||d
Arúgula|25|2.6|3.6|0.7|1.6|150|1
Germen de alfalfa|23|4|2.1|0.7|1.9|100|1
Calabaza de Castilla|20|0.7|4.9|0.1|1.1|25|1.2
Cebolla morada|44|0.9|9.9|0.1|2.2|38|1.11|||x
Cebollita de cambray|32|1.8|7.3|0.2|2.6|45|1.1|15|cebollita|x
Poro|61|1.5|14.2|0.3|1.8|60|1.8|||x
Setas|33|3.3|6.1|0.4|2.3|95|1.1
Huitlacoche|33|1.3|6.5|0.2|1|180|1.05|||x
Jitomate cherry|27|0.8|5.5|0.6|2.1|85|1.02|17|pieza
Verduras mixtas cocidas|65|2.9|13.1|0.1|4.4|55|1
Alcachofa cocida|53|2.9|11.9|0.3|5.7|80|2.5|||x
Ajo|149|6.4|33.1|0.5|2.1|140|1.15|3|diente|y
Cilantro|23|2.1|3.7|0.5|2.8|60|1.25|||y
Perejil|36|3|6.3|0.8|3.3|60|1.1|||y
Epazote|32|0.3|7.4|0.5|3.8|70|1.2|||y
Jengibre|80|1.8|17.8|0.8|2|90|1.1|||y
Chile jalapeño|29|0.9|6.5|0.4|2.8|50|1.1|14|chile|y
Chile serrano|32|1.7|6.7|0.4|3.7|55|1.05|6|chile|y
Chile habanero|31|2.2|5.3|0.8|1.6|110|1.19|8|chile|y
Jalapeños en vinagre|27|0.9|4.7|0.9|2.6|60|1|||y
Chile chipotle adobado|49|1.4|3.5|4|2.9|110|1|||y
Chile ancho seco|281|11.9|51.4|8.2|21.6|230|1.2|15|chile|y
Chile guajillo seco|302|11.6|56.7|8.6|9|200|1.2|6|chile|y
Pepinillos|12|0.5|2.4|0.3|1|110|1|||y`,
fru: `Plátano|89|1.1|22.8|0.3|2.6|24|1.56|118|plátano|d
Manzana|52|0.3|13.8|0.2|2.4|45|1.11|149|manzana|d
Papaya|43|0.5|10.8|0.3|1.7|32|1.61|||d
Fresa|32|0.7|7.7|0.3|2|80|1.06|||d
Mango|60|0.8|15|0.4|1.6|40|1.41|||d
Naranja|47|0.9|11.8|0.1|2.4|20|1.37|131|naranja|d
Mandarina|53|0.8|13.3|0.3|1.8|30|1.35|76|mandarina|d
Piña|50|0.5|13.1|0.1|1.4|25|1.96|||d
Sandía|30|0.6|7.5|0.1|0.4|15|1.92|||d
Melón|34|0.8|8.2|0.2|0.9|25|1.96|||d
Uva|69|0.7|18.1|0.2|0.9|80|1.04
Guayaba|68|2.5|14.3|0.9|5.4|35|1.28|55|guayaba|d
Pera|57|0.4|15.2|0.1|3.1|45|1.11|148|pera|d
Durazno|39|0.9|9.5|0.2|1.5|60|1.04|150|durazno|d
Kiwi|61|1.1|14.7|0.5|3|75|1.32|69|kiwi|d
Arándano azul|57|0.7|14.5|0.3|2.4|230|1.05|||d
Frambuesa|52|1.2|11.9|0.7|6.5|230|1.04|||d
Zarzamora|43|1.4|9.6|0.5|5.3|180|1.04|||d
Toronja|42|0.8|10.7|0.1|1.6|22|1.96|||d
Ciruela|46|0.7|11.4|0.3|1.4|60|1.06|66|ciruela
Tuna|41|0.7|9.6|0.5|3.6|30|1.33|||d
Granada|83|1.7|18.7|1.2|4|90|1.79
Pitahaya|68|0.7|16.2|0.2|1.8|100|1.5
Mamey|124|1.4|32.1|0.5|5.4|60|1.45
Limón|30|0.7|10.5|0.2|2.8|35|1.8|||x
Dátil|277|1.8|75|0.1|6.7|160|1.09|24|dátil|x
Pasas|299|3.1|79.2|0.5|3.7|120|1|||x
Arándano deshidratado|308|0.2|82.8|1.1|5.3|200|1|||x
Coco fresco|354|3.3|15.2|33.5|9|60|1.92|||x
Cereza|63|1.1|16|0.2|2.1|220|1.1|8|cereza|x
Higo|74|0.8|19.2|0.3|2.9|120|1.01|50|higo|x
Maracuyá|97|2.2|23.4|0.7|10.4|90|2|35|maracuyá|x
Guanábana|66|1|16.8|0.3|3.3|70|1.5|||x
Carambola|31|1|6.7|0.3|2.8|60|1.03|91|carambola|x
Lichi|66|0.8|16.5|0.4|1.3|110|1.65|10|lichi|x
Chicozapote|83|0.4|20|1.1|5.3|50|1.25|135|chicozapote|x
Zapote negro|62|0.8|14.5|0.1|1.2|50|1.6|||x
Tejocote|91|0.8|23.1|0.6|7.6|45|1.3|||x
Chabacano|48|1.4|11.1|0.4|2|90|1.07|35|chabacano|x
Nanche|73|0.7|17|1.2|7.5|60|1.3|||x
Lima|41|0.7|9.6|0|2|35|1.6|70|lima|x
Tamarindo|239|2.8|62.5|0.6|5.1|80|2.9|||y
Ciruela pasa|240|2.2|63.9|0.4|7.1|160|1|10|ciruela|x
Durazno en almíbar|72|0.5|18.4|0.2|1.2|75|1|60|mitad|x`,
gra: `Aguacate|167|2|8.6|15.4|6.8|80|1.4|||d
Aceite de oliva|884|0|0|100|0|220|1|14|cucharada
Aceite de canola|884|0|0|100|0|45|1|14|cucharada
Aceite de aguacate|884|0|0|100|0|300|1|14|cucharada
Almendra|579|21.1|21.6|49.9|12.5|260|1|||nd
Nuez pecana|691|9.2|13.9|72|9.6|300|1|||nd
Nuez de Castilla|654|15.2|13.7|65.2|6.7|280|1|||nd
Nuez de la India|553|18.2|30.2|43.9|3.3|290|1|||n
Pistache|560|20.2|27.2|45.3|10.6|420|1|||n
Cacahuate|587|24.4|21.3|49.7|8.4|80|1|||c
Crema de cacahuate|598|22.2|22.3|51.4|5|150|1|16|cucharada|cd
Pepita de calabaza|559|30.2|10.7|49|6|190|1
Semilla de girasol|584|20.8|20|51.5|8.6|100|1
Ajonjolí|573|17.7|23.4|49.7|11.8|110|1
Chía|486|16.5|42.1|30.7|34.4|130|1|||d
Linaza|534|18.3|28.9|42.2|27.3|60|1|||d
Hummus|166|7.9|14.3|9.6|6|180|1
Aceituna|145|1|3.8|15.3|3.3|150|1
Mantequilla|717|0.8|0.1|81.1|0|220|1|14|cucharada|lx
Mayonesa|680|1|0.6|74.8|0|95|1|14|cucharada|hx
Guacamole|155|1.9|8.4|14.2|6.5|130|1|||x
Aceite vegetal|884|0|0|100|0|45|1|14|cucharada|s
Aceite de coco|892|0|0|99.1|0|220|1|14|cucharada|x
Manteca de cerdo|902|0|0|100|0|70|1|13|cucharada|kx
Margarina|717|0.2|0.7|80.7|0|95|1|14|cucharada|lx
Avellana|628|14.9|16.7|60.8|9.7|420|1|||n
Crema de almendra|614|21|18.8|55.5|10.3|480|1|16|cucharada|ndx
Coco rallado|660|6.9|23.6|64.5|16.3|190|1|||dx`,
mex: `Taco al pastor|222|13.4|20.3|9.9|2.9|300|1|70|taco|kox
Taco de bistec|212|17.3|18.6|7.7|2.7|320|1|75|taco|ox
Taco de carnitas|228|14.9|18.6|10.4|2.7|300|1|75|taco|kox
Quesadilla de queso|248|12.2|30.4|9.2|4.2|200|1|90|quesadilla|lx
Tamal de pollo|174|7.4|15.8|9|2.4|150|1|140|tamal|ox
Tamal de rajas|216|9|18|12|2.2|150|1|140|tamal|lx
Enchiladas verdes con pollo|178|10|14.6|9|2.3|180|1|||lox
Chilaquiles con pollo|195|10.6|14.9|10.7|2.1|180|1|||lox
Pozole rojo|83|6.3|6.8|3.3|1.2|110|1|||kox
Mole con pollo|167|16.9|4.6|8.4|0.7|200|1|||ncgsox
Tinga de pollo|135|17.6|3.5|5.4|0.8|170|1|||ox
Chiles rellenos de queso|228|7.8|10.4|17.2|0.7|180|1|||lhgx
Torta de jamón|216|11.5|26|7.5|1.9|200|1|220|torta|ghklox
Sope|193|4.5|24.1|9.1|2.6|180|1|110|sope|lox
Tlacoyo de frijol|160|4.4|29.3|3.4|3.4|130|1|130|tlacoyo|x
Tostada de tinga|172|11.7|11.8|8.9|1.5|250|1|100|tostada|lox
Ceviche de pescado|63|10.5|3.6|0.8|0.5|250|1|||pox
Caldo de pollo con verduras|55|6.2|4|1.6|0.8|90|1|||ox
Arroz rojo|151|2.5|26|3.8|0.5|60|1|||x
Burrito de carne|211|10.6|25|7.5|2.6|250|1|||glox
Elote preparado|152|4.4|18|8.4|2.1|120|1|200|elote|lhx
Pizza de queso|266|11.4|33.3|9.7|2.3|200|1|110|rebanada|glx
Hamburguesa sencilla|288|17.5|20.7|14.4|0.7|250|1|180|hamburguesa|glox
Hot dog|296|10.8|23.7|17.4|0.8|180|1|130|hot dog|gkox
Papas a la francesa|312|3.4|41.4|14.7|3.8|150|1|||x
Rollo de sushi|145|3.5|23.6|3.6|1.5|350|1|||pgsox
Concha|374|8.7|56.4|12.8|2.1|140|1|70|concha|glhx
Flan|178|5.2|28.2|4.9|0|150|1|||lhx
Helado de vainilla|207|3.5|23.6|11|0.7|120|1|||lx
Chocolate oscuro 70%|598|7.8|45.9|42.6|10.9|350|1|10|cuadro|x
Papas fritas de bolsa|532|6.4|53.8|34|3.1|260|1|||x
Totopos|472|7.1|67.8|20.7|5.4|120|1|||x
Palomitas con mantequilla|525|7.7|49.1|35.2|8.4|150|1|||lx
Cacahuates japoneses|483|16.7|53.6|21.4|6.7|130|1|||cgsx
Mazapán de cacahuate|482|10.7|71.4|17.9|3.6|180|1|28|mazapán|cx
Galletas Marías|406|7|70.5|10.6|3.5|85|1|6|galleta|glx
Galletas de avena|450|6.2|68.7|18.1|2.8|140|1|18|galleta|ghlx
Barra de granola|471|10.1|64.4|19.8|5.3|250|1|25|barra|gncsex
Pan dulce surtido|371|9.1|56.4|12.2|2.2|94|1|70|pieza|glhx
Cuernito|406|8.2|45.8|21|2.6|150|1|57|cuernito|glhx
Dona glaseada|421|6.1|47.9|22.7|2.1|160|1|64|dona|glhx
Hot cakes|227|6.4|28.3|9.7|1.3|60|1|40|hot cake|glhx
Gelatina de agua|62|1.2|14.2|0|0|40|1|||ox
Ate de fruta|318|0.7|74|1.4|4|90|1|||x`,
beb: `Café negro|1|0.1|0|0|0|10|1|||dx
Refresco de cola|42|0|10.4|0.2|0|18|1|||x
Jugo de naranja|45|0.7|10.4|0.2|0.2|40|1|||dx
Agua de jamaica con azúcar|31|0|8|0|0|15|1|||x
Agua de horchata|54|0.5|11.5|0.7|0|20|1|||x
Atole de masa|86|1.7|16.3|1.5|0.2|20|1|||lx
Bebida de almendra sin azúcar|15|0.6|0.3|1.2|0|35|1|||dnx
Bebida de soya|43|2.6|4.9|1.5|0.2|35|1|||ds
Bebida deportiva|26|0|6.4|0|0|28|1|||x
Cerveza|43|0.5|3.5|0|0|50|1|||gx
Café con leche|37|1.9|2.9|2|0|25|1|||lx
Leche con chocolate|83|3.2|10.3|3.4|0.8|35|1|||lx
Bebida de avena|48|0.8|5.1|2.7|0|42|1|||gx
Agua de coco|18|0.2|4.2|0|0|55|1|||x
Té sin azúcar|1|0|0.3|0|0|8|1|||x
Refresco de cola sin azúcar|2|0.1|0.3|0|0|19|1|||x`,
ext: `Salsa verde|38|1.1|6.4|0.9|1.9|60|1|||x
Salsa roja|29|1.5|6.6|0.2|1.9|60|1|||x
Pico de gallo|17|0.7|3.7|0.1|1.1|50|1|||x
Miel|304|0.3|82.4|0|0.2|140|1|21|cucharada|ex
Azúcar|387|0|100|0|0|28|1|4|cucharadita|x
Mermelada|278|0.4|68.9|0.1|1.1|90|1|||x
Catsup|101|1|27.4|0.1|0.3|60|1|||x
Mostaza|60|3.7|5.8|3.3|4|70|1|||x
Salsa de soya|53|8.1|4.9|0.6|0.8|80|1|||sgx
Cacao en polvo|228|19.6|57.9|13.7|37|220|1|||x
Puré de tomate|38|1.6|9|0.2|1.9|35|1
Salsa picante embotellada|11|0.5|1.8|0.4|0.3|45|1|||x
Vinagre|18|0|0|0|0|22|1|14|cucharada|x
Caldo de pollo en polvo|267|16.7|18|13.9|0|150|1|||ox
Mole en pasta|476|7.3|56|20.8|7.1|160|1|||cgjnsx
Leche de coco|197|2|2.8|21.3|0|120|1|||x
Aderezo ranch|430|1.3|5.9|44.5|0|120|1|15|cucharada|hlx
Salsa BBQ|172|0.8|40.8|0.6|0.9|90|1|17|cucharada|x
Crema de avellana con cacao|541|5.4|62.2|29.7|5.4|260|1|19|cucharada|nlsx
Cajeta|315|6.8|55.4|7.3|0|180|1|20|cucharada|lx
Miel de agave|310|0.1|76.4|0.5|0.2|190|1|21|cucharada|x
Piloncillo|356|0|90.6|0|0|60|1|||x
Sal|0|0|0|0|0|18|1|||x`
};
// además, por 100 g y en el mismo orden: azúcares g, grasa saturada g, sodio mg, potasio mg, calcio mg, hierro mg, magnesio mg, vitamina C mg, vitamina A µg, vitamina B12 µg (vacío: sin dato)
const MASN = ['az', 'sa', 'na', 'po', 'ca', 'fe', 'mg', 'vc', 'va', 'b12'], MASD = `0,1,74,256,15,1,29,0,6,0.3
0,2.3,106,269,9,1.1,24,0,8,0.4
0,1.5,128,256,11,1.1,22,0,6,0.4
0,0.8,63,187,13,0.9,24,0,6,0.2
0,3.1,75,677,8,0.9,28,0,0,0.5
0,0.6,99,249,9,0.7,32,0,3,0.4
0,2.7,78,294,28,1.5,30,0,24,1.3
3.3,0.3,922,401,7,0.3,20,0,0,0.4
1.2,4,911,392,148,1.5,14,0,0,0.8
0.2,3,368,271,19,0.8,23,0,16,0.4
0.8,1.6,151,224,36,1.4,28,0,13,0.4
0.1,3.6,594,251,11,0.8,24,0.6,5,0.3
0,5,98,212,18,0.8,19,0,12,0.3
0,1.9,42,264,7,2.7,21,0,0,1.8
0,4.7,87,433,16,3.1,27,0,3,2.8
0,6.5,91,380,28,2.8,23,0,3,2.8
0,4.3,63,303,7,2.5,24,0,2,3
0,5.5,72,351,6,3.5,24,0,0,3.4
0,3.2,60,370,19,1.8,25,0,0,1.7
2.7,0.9,2790,235,8,2.4,19,0,0,1.6
0,2.5,77,351,6,6.2,22,0.7,7744,83.1
,6.2,79,261,26,2.7,27,0,0,2.9
0,1.9,47,357,6,0.6,26,0,0,0.6
0,3.3,64,373,7,1.1,25,0.4,3,0.7
0,2.2,56,356,23,0.8,26,0,0,0.5
0,7.7,73,362,22,1.3,24,0.7,2,0.5
0,0.7,1279,490,5,0.6,18,0,0,0.4
0,12,1684,499,11,0.9,31,0,11,1.1
0,14.4,1235,398,8,1.6,18,0,0,2
0,11.4,1818,127,30,0.9,11,0.5,12,0.6
0,11.1,93,320,47,1.9,24,0,3,1.1
,2.3,64,447,32,3.9,30,0,0,3.8
0.8,2.3,127,230,30,2.7,22,0,9,1.4
0,3.6,1536,,0,3.9,,0,,
1.8,2.9,975,,24,0.4,,0,,
0,6.6,440,299,26,1.7,23,0,2,0.9
0.6,4.6,70,372,19,1.6,21,3.1,22,0.8
1,9.3,1740,316,15,1.6,19,0,0,1.5
0,0.2,247,179,17,1.6,23,0,17,2.5
0,1.5,416,207,13,1.4,31,0,23,2.2
0,2.4,61,384,15,0.3,30,3.7,69,2.8
0,0.9,56,380,14,0.7,34,0,0,1.9
0,0.5,233,200,8,0.1,18,0.5,,0.9
,0.4,57,522,40,0.2,37,1.6,35,3.5
0,0.4,132,434,62,0.4,27,0,38,2.6
0,1.7,61,450,30,0.4,30,2.9,100,4.1
,1.8,66,554,13,0.7,38,1.6,33,7
0.4,2.7,414,341,240,2.3,34,1,34,9
,0.1,111,259,70,0.5,39,,,
0,0.5,460,630,106,9.5,60,8,90,36
0,0.2,744,637,180,5.8,60,8.5,,5.4
0,0.2,395,259,91,0.5,36,3.3,1,3.3
6.2,0.2,529,90,13,0.4,43,0,0,0.6
0.5,1.9,561,251,14,0.4,23,0,3,1.2
1.2,0.9,166,139,116,9.2,35,0,26,17.5
0,0.2,54,527,4,0.9,42,0,22,2.4
1.1,3.3,124,126,50,1.2,10,0,149,1.1
0.7,0,166,163,7,0.1,11,0,0,0.1
0.4,3.6,141,132,64,3.6,13,0,156,1.6
5,1.9,43,132,113,0,10,0,46,0.5
5.1,1.3,47,140,120,0,11,0.2,55,0.5
4.8,1,50,,120,,,,,
3.6,1.2,34,141,115,0,11,0.8,90,0.5
4.7,2.1,46,155,121,0.1,12,0.5,27,0.4
,2.3,43,152,114,0.1,12,0.3,,0.2
1.8,14.3,571,50,536,0,,0,,
0,14.3,679,71,571,0,,,,
2.3,12.9,751,129,566,0.2,24,0,224,1.7
2.7,1.7,364,104,83,0.1,8,0,37,0.4
0.3,4.9,99,125,272,0.4,15,0,107,0.3
0,18.2,643,107,714,0,,0,,
0.8,16.4,1376,92,1184,0.8,44,0,207,1.2
3.8,20.2,314,132,97,0.1,9,0,308,0.2
3.4,10.1,31,125,101,0.1,10,0.9,124,0.2
0,0.8,156,500,469,1.1,195,0,0,2.5
5,0.1,42,156,122,0,11,0,61,0.5
38.4,16.7,371,1330,912,0.5,85,8.6,258,3.2
,4.6,106,303,261,0.2,24,1.9,,0.2
54.4,5.5,127,371,284,0.2,26,2.6,74,0.4
10.3,0.7,53,170,129,0.1,12,1.5,10,0.4
5.6,18.8,617,52,651,0.5,23,0,56,1
1.1,10.1,619,84,782,0.2,23,0,127,0.8
5.6,15.1,1284,255,682,0.3,27,0,201,1.3
0,17.5,1400,125,800,0,38,0,229,2.3
0,14.6,459,26,140,1.9,16,0,288,0.2
0.3,0.1,1,355,27,2.1,70,0,0,0
0.3,0.1,1,436,46,2.1,50,0.8,0,0
0.3,0.3,5,325,62,2.5,74,1.8,0,0
0.5,0.6,370,319,29,1.4,35,6,0,0
1.8,0.1,2,369,19,3.3,36,1.5,0,0
4.8,0.3,7,291,49,2.9,48,1.3,1,0
1.8,0.1,5,268,36,1.5,43,0.3,1,0
0.3,0.1,6,561,90,3.7,63,0,0,0
5.9,0,3,271,27,1.5,39,14.2,40,0
2.2,0.6,6,436,63,2.3,64,6.1,15,0
0.3,0.1,1,436,46,2.1,50,0.8,0,0
0.4,0.1,2,508,52,2.3,65,0,0,0
0.6,0.8,12,148,201,1.6,37,0.2,0,0
,2.5,9,412,111,2.7,81,0,0,0.1
5.6,0,7,811,82,3.1,99,0,1,0
,,,,,,,,,
0,0,970,91,120,23,,,,
0.1,0.1,1,35,10,1.2,12,0,0,0
0.2,0.3,4,86,3,0.6,39,0,0,0
0.6,0.2,1,44,7,1.3,18,0,0,0
0.8,0.2,4,96,13,1.7,54,0,0,0
1,1.1,6,362,52,4.2,138,0,0,0
0.9,0.2,7,172,17,1.5,64,0,0,0
0.1,0,5,58,8,0.4,8,0,0,0
0.1,0,5,68,10,1,32,0,0,0
1.7,1.5,4,508,159,7.6,248,4.2,0,0
0.9,0,4,379,5,0.3,22,13,0,0
5.7,0,27,230,27,0.7,18,12.8,787,0
,,,,12,0.6,,13.1,,
14,0.1,5,465,2,0.6,32,10.9,45,0
4.5,0.2,1,218,3,0.5,26,5.5,13,0
1.8,0.1,345,9,10,0.6,16,0,0,0
21.9,1.7,121,283,50,3.3,,0,,
9.5,0.1,729,168,5,28.9,39,21,490,5
0.9,0.6,8,329,7,3.2,144,0,10,0
0.6,0.2,1,44,7,1.3,18,0,0,0
1.4,2.6,317,284,24,0.3,18,6,38,0.1
0.4,0.6,2,1182,73,10.6,611,0,0,0
1.6,0.5,5,262,138,8.5,93,0,0,0
0.8,0.3,3,136,72,4.4,48,0,0,0
0.3,0.2,2,107,15,4.6,22,0,0,0
0,0,9,3,2,0.5,3,0,0,0
0.9,0.5,45,186,81,1.2,72,0,0,0
1.1,0.2,12,213,126,3.3,57,4.4,11,0
3.7,2.9,736,125,146,3.6,22,0,0,0
0,0,784,,78,2.7,,,,
4.3,0.7,455,254,161,2.5,75,0,0,0
5.7,0.7,490,126,144,3.6,23,0,0,0
4.6,0.5,602,117,52,3.9,32,0,0,0
2.9,0.1,527,170,15,3.1,69,0,0,0
8.4,0.4,422,107,219,3.6,29,0,0,0
0.9,0.6,26,290,11,1.5,131,0,0,0
1.3,1.7,941,152,19,5.6,23,0,1,0.1
2.4,4.9,512,262,244,2.6,85,0,0,0
6.2,0.8,537,131,119,3.3,26,0,0,0
7.3,0.8,494,122,144,3.4,23,1.3,29,0.2
7.3,0.8,494,122,144,3.4,23,1.3,29,0.2
1.4,0.1,41,293,40,0.7,21,64.9,77,0
2.1,0.1,15,142,16,0.3,9,44.3,1,0
1.7,0.1,3,264,18,0.4,19,12.9,56,0
4.7,0,69,320,33,0.3,12,5.9,835,0
0.4,0.1,79,558,99,2.7,79,28.1,469,0
1.1,0,20,195,164,0.5,47,5.3,22,0
2.6,0,5,237,10,0.3,11,13.7,42,0
3.9,0.1,1,268,7,0.6,20,11.7,6,0
4.2,0,4,146,23,0.2,10,7.4,0,0
1.2,0,8,247,33,1,14,4,436,0
1.7,0,2,147,16,0.3,13,2.8,5,0
4.2,0,4,211,7,0.4,12,127.7,157,0
2.4,0.1,3,175,10,0.3,10,80.4,18,0
2.3,0.1,2,356,6,1.7,12,4,0,0
3.6,0.1,1,146,44,0.7,18,9.7,32,0
1.9,0,1,173,13,0.2,12,8,0,0
8,0,77,305,16,0.8,23,3.6,2,0
3.2,0,18,170,40,0.5,12,36.6,5,0
3.8,0,27,243,45,0.8,16,57,56,0
1.1,0,179,549,58,2.3,86,18,306,0
,,53,348,254,1.6,33,93.4,241,
,,45,494,65,2,68,21,,0
,0.1,20,611,215,2.3,55,43.3,146,0
,,,,,,,,,
0.6,0.1,29,288,258,0.7,23,37,391,0
3.2,0,1,123,6,0.2,11,1.3,2,0
1.3,0,14,224,23,0.9,14,7.7,50,0
1.7,0.1,21,317,36,1.2,20,62,39,0
1.3,0,80,260,40,0.2,11,3.1,22,0
1.9,0,39,233,25,0.3,10,14.8,0,0
1.8,0,4,150,12,0.6,12,20.2,1,0
2.4,0,6,106,37,0.9,25,5,87,0
2,0.1,27,369,160,1.5,47,15,119,0
0.2,0.1,6,79,32,1,27,8.2,8,0
2.1,0,1,230,15,0.6,9,4.7,288,0
,,1,197,17,0.2,11,8.1,,
2.3,0,16,276,72,1.5,20,18.8,50,0
3.9,0,20,180,59,2.1,28,12,83,0
1.1,0.1,18,420,3,1.3,18,0,2,0
,,,,,,,,,
,,6,260,11,0.3,12,27.2,,
3.1,0,35,169,25,0.8,22,3.2,214,0
1,0.1,60,286,21,0.6,42,7.4,1,0
1,0.1,17,401,181,1.7,25,31.2,0,0
0.9,0,46,521,67,1.8,26,27,337,0
0.8,0.1,56,554,138,6.2,50,133,421,0
,,43,633,275,1.9,121,3.6,3,0
1.7,0.2,13,415,16,0.6,43,5,0,0
4.1,0.1,3,248,12,0.2,15,118.6,54,0
3.8,0.1,10,305,11,0.9,22,44.9,47,0
5.1,0,7,340,18,1.2,25,242.5,59,0
2.1,0.1,1671,193,23,1.9,15,10,85,0
,,,,,,,,,
,0.8,43,2411,61,10.9,113,2,1022,0
,,89,2222,97,9.8,130,6.4,1788,0
1.1,0.1,809,117,57,0.3,7,2.3,6,0
12.2,0.1,1,358,5,0.3,27,8.7,3,0
10.4,0,1,107,6,0.1,5,4.6,3,0
7.8,0.1,8,182,20,0.2,21,60.9,47,0
4.9,0,1,153,16,0.4,13,58.8,1,0
13.7,0.1,1,168,11,0.2,10,36.4,54,0
9.3,0,0,181,40,0.1,10,53.2,11,0
10.6,0,2,166,37,0.1,12,26.7,34,0
9.8,0,1,109,13,0.3,12,47.8,3,0
6.2,0,1,112,7,0.2,10,8.1,28,0
7.9,0.1,16,267,9,0.2,12,36.7,169,0
15.5,0.1,2,191,10,0.4,7,3.2,3,0
8.9,0.3,2,417,18,0.3,22,228.3,31,0
9.8,0,1,116,9,0.2,7,4.3,1,0
8.4,0,0,190,6,0.2,9,6.6,16,0
9,0,3,312,34,0.3,17,92.7,4,0
10,0,1,77,6,0.3,6,9.7,3,0
4.4,0,1,151,25,0.7,22,26.2,2,0
4.9,0,1,162,29,0.6,20,21,11,0
6.9,0,0,135,22,0.1,9,31.2,58,0
9.9,0,0,157,6,0.2,7,9.5,17,0
,0.1,5,220,56,0.3,85,14,2,0
13.7,0.1,3,236,10,0.3,12,10.2,0,0
12,0.1,1,206,13,0.1,14,19.8,5,0
20.1,0.2,7,454,18,0.8,11,23,7,0
1.7,0,2,102,33,0.6,6,29.1,2,0
66.5,,1,696,64,0.9,54,0,7,
59.2,0.1,11,749,50,1.9,32,2.3,0,0
72.6,0.1,5,49,9,0.4,4,0.2,2,0
6.2,29.7,20,356,14,2.4,32,3.3,0,0
12.8,0,0,222,13,0.4,11,7,3,0
16.3,0.1,1,232,35,0.4,17,2,7,0
11.2,0.1,28,348,12,1.6,29,30,64,0
13.5,0.1,14,278,14,0.6,21,20.6,0,0
4,0,2,133,3,0.1,10,34.4,3,0
15.2,0.1,1,171,5,0.3,10,71.5,0,0
,0.2,12,193,21,0.8,12,14.7,3,0
,,,,,,,,,
,,,,94,1.6,,46,,
9.2,0,1,259,13,0.4,10,10,96,0
8.3,,3,244,46,0.4,20,92.5,4,
1.7,0,2,102,33,0.6,6,29.1,2,0
38.8,0.3,28,628,74,2.8,92,3.5,2,0
38.1,0.1,2,732,43,0.9,41,0.6,39,0
14.7,0,6,94,3,0.3,5,0.7,31,0
0.3,2.1,8,507,13,0.6,29,8.8,7,0
0,13.8,2,1,1,0.6,0,0,0,0
0,7.4,0,0,0,0,0,0,0,0
,11.6,0,0,0,0,0,0,0,0
4.3,3.8,1,733,269,3.7,270,0,0,0
4,6.2,0,410,70,2.5,121,1.1,3,0
2.6,6.1,2,441,98,2.9,158,1.3,1,0
5.9,7.8,12,660,37,6.7,292,0.5,0,0
7.7,5.9,1,1025,105,3.9,121,5.6,26,0
4.9,7.7,6,634,58,1.6,178,0,0,0
10.5,10.3,426,558,49,1.7,168,0,0,0
1.4,8.7,7,809,46,8.8,592,1.9,1,0
2.6,4.5,9,645,78,5.2,325,1.4,3,0
0.3,7,11,468,975,14.6,351,0,0,0
,3.3,16,407,631,7.7,335,1.6,,0
1.6,3.7,30,813,255,5.7,392,0.6,0,0
,1.4,379,228,38,2.4,71,0,,0
0.5,2,1556,42,52,0.5,11,0,20,0
0.1,51.4,643,24,24,0,2,0,684,0.2
0.6,11.7,635,20,8,0.2,1,0,16,0.1
0.7,2.1,344,472,12,0.5,28,10.2,7,0
0,15.7,0,0,0,0.1,0,0,0,0
0,82.5,0,0,1,0.1,0,0,0,0
0,39.2,0,0,0,0,0,0,0,0
0,15.2,751,18,3,0.1,3,0.2,819,0.1
4.3,4.5,0,680,114,4.7,163,6.3,1,0
4.4,4.2,7,748,347,3.5,279,0,0,0
7.3,57.2,37,543,26,3.3,90,1.5,0,0
1.1,2.5,52,248,45,1.2,41,3.7,6,0.4
0.7,1.4,39,221,39,1.8,40,1.2,9,0.8
0.7,3.5,242,250,49,1.4,42,1.2,10,0.5
0.6,5.1,256,148,244,0.8,,,,
0.5,2.7,473,152,75,0.9,26,16.4,12,0.1
1.2,4,503,176,111,0.9,30,,124,0.3
0.8,3.2,459,190,116,0.9,34,0.2,37,0.2
1.1,5.1,366,164,196,0.9,33,3.4,110,0.5
1.4,1,178,158,11,0.7,13,0.9,35,0.2
2.6,1.8,222,136,15,1.1,13,0.1,9,0.1
1.8,0.8,40,221,16,0.7,20,6.2,17,0.1
1.5,6.1,445,119,203,0.7,15,39.9,71,0.4
2.4,2.5,635,230,94,2.1,24,2,4,0.1
1.1,2.7,362,176,81,2.4,33,2.2,58,0.1
0.8,0.5,118,204,71,3.2,46,2.4,2,0
1.5,2.8,154,200,59,0.7,25,4,82,0.2
1.3,0.2,149,282,22,0.2,20,18.6,22,1.5
1.1,0.4,295,181,12,0.3,14,6.8,35,0.1
0.4,0.3,2,60,11,1.1,12,1.6,4,0
,,,,,,,,,
3.8,2.2,147,194,64,0.4,25,5.6,29,0.2
3.6,4.5,598,172,188,2.5,24,1.4,69,0.4
3,5.5,355,229,66,2.8,21,0.5,0,1.6
3.9,6.7,681,236,72,2.1,17,0.6,1,0.6
0.3,2.3,210,579,18,0.8,35,4.7,0,0
4.7,0.6,293,,20,0.8,,1.4,,
15.7,2.4,235,102,84,2.7,23,1.1,31,0.1
28.1,2.2,163,129,95,0.5,11,0.4,65,0.2
21.2,6.8,80,199,128,0.1,14,0.6,118,0.4
24,24.5,20,715,73,11.9,228,,2,0.3
0.3,3.4,527,1196,21,1.3,63,21.6,0,0
0.8,2.8,328,182,106,1.5,84,0,0,0.4
0.5,9.2,223,194,12,2.4,92,0.3,126,0
11.7,3.3,268,,0,1.3,,0,,
64.3,2.7,18,,0,0,,,,
21.2,5.3,370,307,0,0,28,0,1,0.2
24.7,4.5,383,142,37,2.6,33,0.5,5,0
28.6,2.4,294,336,61,3,97,0.9,2,0
14.1,2.3,231,102,85,2.8,23,1.2,18,0.1
11.3,11.7,467,118,37,2,16,0.2,206,0.2
22.8,9.5,316,102,101,2.4,17,1.2,5,0.1
,2.1,439,132,219,1.8,16,0.3,54,0.2
13.5,0,75,1,3,0,1,0,0,0
,,,,,,,,,
0,0,2,49,2,0,3,0,0,0
9.9,0,3,5,1,0,0,0,0,0
8.4,0,1,200,11,0.2,11,50,10,0
8,0,0,0,0,0,0,0,0,0
9.4,,14,34,18,0,3,,,
13.9,0.8,18,74,59,0.2,9,0,14,0.2
0,0.1,60,31,173,0.3,7,0,41,0.3
3.6,0.2,47,122,123,0.4,15,0,55,0.8
5.2,0,39,15,1,0.1,0,0.4,0,0
0,0,4,27,4,0,6,0,0,0
2.9,1.1,27,99,69,0,7,0,28,0.3
9.5,2.1,60,167,112,0.2,13,0.9,27,0.3
,,42,148,148,0.3,6,,,0.5
3.9,0,26,165,7,0,6,9.9,0,0
0,0,3,37,0,0,3,0,0,0
0,0,8,8,3,0.1,1,0,0,0
3.5,0,600,259,9,0.7,19,12.3,11,0
4,0,711,275,30,0.4,15,1.9,23,0
2.1,0,443,157,11,0.2,9,10.8,25,0
82.1,0,4,52,6,0.4,2,0.5,0,0
99.8,0,1,2,1,0.1,0,0,0,0
48.5,0,32,77,20,0.5,4,8.8,0,0
21.3,0,907,281,15,0.3,13,4.1,26,0
0.9,0.2,1104,152,63,1.6,48,0.3,5,0
0.4,0.1,5493,435,33,1.4,74,0,0,0
1.8,8.1,21,1524,128,13.9,499,0,0,0
4.8,0,28,439,18,1.8,23,10.6,26,0
1.3,0.1,2643,144,8,0.5,5,74.8,8,0
0,0,2,2,6,0,1,0,0,0
17.4,3.4,23875,309,187,1,56,1.1,0,0.3
21.4,4.7,500,512,143,6.1,,0,,
,18.9,13,220,18,3.3,46,1,0,0
4.7,7,901,64,28,0.3,5,0,15,0.2
33.2,0,1027,232,33,0.6,13,0.6,11,0
54,28.4,41,407,108,4.4,64,0,1,0.3
49.7,4.5,129,350,251,0.2,22,2.6,74,0.3
68,0,4,4,1,0.1,1,17,8,0
90.6,0,28,133,83,0.7,9,0,0,0
0,0,38758,8,24,0.3,1,0,0,0`.split('\n'), SINFI = ["verdolagas"];
// otras formas de decirles, solo para que el buscador los encuentre
const SINON = {"jitomate":"tomate rojo","tomate-verde":"tomatillo","jitomate-cherry":"tomate cereza","queso-amarillo":"americano cheddar","queso-oaxaca":"quesillo asadero hebra","queso-chihuahua":"menonita asadero gratinar","queso-fresco":"ranchero","refresco-de-cola-sin-azucar":"light zero dieta coca","refresco-de-cola":"coca soda","fecula-de-maiz":"maicena","aceite-vegetal":"maiz soya girasol cocina","aceite-de-canola":"cocina","crema-de-avellana-con-cacao":"nutella","fideo-cocido":"sopa pasta","pasta-cocida":"espagueti spaghetti codito macarron","bolillo":"telera birote pan frances","pan-blanco":"caja sandwich","pan-integral":"caja sandwich","pan-para-hamburguesa":"bollo bimbollo","pan-para-hot-dog":"media noche medias noches","chile-ancho-seco":"poblano","jalapenos-en-vinagre":"rajas encurtidos escabeche","salsa-picante-embotellada":"valentina bufalo tabasco cholula","caldo-de-pollo-en-polvo":"consome cubo knorr","harina-de-maiz":"maseca nixtamalizada","yogur-para-beber":"bebible","frijol-peruano-cocido":"mayocoba","camote-cocido":"batata","papa-cocida":"patata","cacahuate":"mani","fresa":"frutilla","durazno":"melocoton","chabacano":"albaricoque damasco","betabel-cocido":"remolacha","ejote-cocido":"judia vainita","chicharo-cocido":"guisante arveja","elote-desgranado":"maiz choclo","champinon-cocido":"hongo","setas":"hongo","huitlacoche":"cuitlacoche hongo","cilantro":"culantro hierba","perejil":"hierba","epazote":"hierba","poro":"puerro","cuernito":"croissant","hot-cakes":"panqueques pancakes","dona-glaseada":"rosquilla","papas-fritas-de-bolsa":"sabritas chips","totopos":"nachos doritos","pollo-rostizado-con-piel":"asado","carnitas-de-cerdo":"puerco","costilla-de-cerdo-cocida":"puerco costillas","salchicha-de-pavo":"hot dog","requeson":"ricotta","piloncillo":"panela dulce","cajeta":"dulce de leche","kefir":"bulgaros","te-sin-azucar":"manzanilla negro limon","cebollita-de-cambray":"cebolla rabo","verduras-mixtas-cocidas":"congeladas campesina primavera","proteina-de-suero-en-polvo":"whey","pure-de-tomate":"caldillo salsa lata","mole-en-pasta":"dona maria","aderezo-ranch":"ensalada","carne-al-pastor":"adobada","machaca-de-res":"carne seca","chuleta-ahumada":"puerco","chicozapote":"zapote","lichi":"litchi","maracuya":"fruta de la pasion","carambola":"fruta estrella","ate-de-fruta":"membrillo guayaba"};
const idDe = n => n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const FOODS = [];
for (const c in DATOS) for (const l of DATOS[c].split('\n')) {
  const [n, k, p, h, f, fi, pr, fa, u, un, t = ''] = l.split('|');
  const x = {}; MASD[FOODS.length].split(',').forEach((v, i) => { if (v !== '') x[MASN[i]] = +v; });
  FOODS.push({ id: idDe(n), n, c, k: +k, p: +p, h: +h, f: +f, fi: +fi, pr: +pr, fa: +fa, u: +u || 0, un: un || '', t, x });
}
// ---- platillos hechos ----
// Platillos ya hechos, por 100 g: los de tabla oficial y los que se calculan con sus ingredientes.
// categoría | nombre | kcal | proteína | carbos | grasa | fibra | $ | imagen | porción g | g por pieza | pieza | contiene | puede contener | lo demás, en el orden de MASN
const PLATOS = `rap|Hamburguesa con queso|296|17.9|18.7|16.2|0.6|220|hamburguesa||200|hamburguesa|glox|hjs|3,6.9,438,219,171,2.5,22,0.5,34,1.6
rap|Hamburguesa doble con queso|282|16.2|18|16.2|0.9|220|hamburguesa||165|hamburguesa|glox|hjs|4.2,7,617,226,150,2.4,21,2.9,44,1.3
rap|Hamburguesa chica de comida rápida|263|13.3|29.6|10.2|1.8|220|hamburguesa||105|hamburguesa|gox|hjls|6,3.6,487,197,116,2.9,22,0.3,3,1.2
rap|Hamburguesa chica con queso|270|13.5|25.5|12.9|1.9|220|hamburguesa||119|hamburguesa|glox|hjs|5.2,5.8,628,184,123,2.2,23,0.4,55,1.3
rap|Hamburguesa mini con queso|297|18.1|17.9|16.4|0.6|220|hamburguesa||75|mini|glox|hjs|2.9,7,431,222,167,2.5,22,0.4,33,1.7
rap|Hamburguesa de pavo o pollo molido|234|20|20.7|7.7|0.7|220|hamburguesa||190|hamburguesa|gox|hjls|3,1.9,356,222,76,2.3,27,0.5,14,0.9
rap|Hamburguesa con chili y queso|232|14.8|17.7|11|1.5|220|hamburguesa||230|hamburguesa|glox|hjs|2.5,4.2,356,243,52,2.5,22,2.2,3,1.3
rap|Big Mac|257|11.8|20.1|15|1.6|220|hamburguesa||215|hamburguesa|ghjlosx||4,3.8,460,181,116,2,20,0.4,,0.9
rap|McPollo|273|10.4|28|13.2|1.3|220|hamburguesa||143|hamburguesa|ghox|jls|3.6,2.3,624,173,88,1.7,20,,,0.2
rap|Cuarto de libra con queso|258|14.6|20|14.2|1.4|220|hamburguesa||199|hamburguesa|gjlox|hs|4.9,5.6,579,219,144,2.1,22,0.8,,1.3
rap|Whopper|233|10.7|18.6|12.8|1.8|220|hamburguesa||290|hamburguesa|ghjosx|l|4.2,4.2,313,169,39,4.4,18,0.2,,
rap|Whopper con queso|250|11.2|16.7|15.3|1|220|hamburguesa||315|hamburguesa|ghjlosx||4.1,5.8,453,169,82,2,18,0.2,,
rap|Hamburguesa de pescado empanizado|282|11.3|26.4|14.6|1.4|220|hamburguesa||142|hamburguesa|ghlpsx|j|3.7,2.8,434,220,120,1.6,27,0.3,,1.1
rap|Hamburguesa de pollo empanizado|269|12.5|28.1|11.7|1.7|220|hamburguesa||190|hamburguesa|gox|hjls|3.1,2.5,503,214,79,1.8,26,0.8,4,0.2
rap|Nuggets de comida rápida|302|15.8|15.1|19.8|0|220|nuggets||16|pieza|gox|hls|0.1,3.3,566,252,11,0.9,24,1.2,,0.3
rap|Tiras de pollo empanizadas|272|19.2|17.3|14|1.2|220|nuggets||45|tira|gox|hls|0.4,2.5,769,373,17,0.7,28,1.1,3,0.2
rap|Pollo palomita|351|17.7|21.2|21.7|1|220|nuggets|115|||gox|hls|0,4,1140,288,32,1.4,28,,,0.1
rap|Papas a la francesa caseras|198|1.9|18.5|13.1|1.6|220|papasfritas|120|||x||1.2,1.8,141,401,9,0.6,23,9.7,0,0
rap|Papas a la francesa al horno|166|2|19.3|9.2|1.7|220|papasfritas|120|||x||1.3,1.2,147,419,9,0.7,24,10.1,0,0
rap|Papas a la francesa con queso|260|3.3|29.8|14.2|2.6|220|papasfritas|180|||lx|g|0.3,2.6,365,387,37,0.7,25,3.1,7,0
rap|Papas a la francesa con chili y queso|221|4.7|24.9|11.4|2.7|220|papasfritas|250|||lox|g|0.6,2.2,363,358,32,1,25,3.8,8,0.1
rap|Papas hash brown|272|2.6|28.9|17|2.7|220|papasfritas||53|pieza|x|gls|0.6,2.5,566,355,19,0.6,21,5.4,0,0
rap|Camote frito en bastones|192|2.3|37.5|9.4|6|220|papasfritas|120|||x||13.6,1.2,154,431,55,0.8,27,7.5,457,0
cas|Papas rellenas de queso y tocino|215|7.6|15.5|13.7|1.4|170|papa||50|pieza|klox||1,4.8,488,383,134,0.7,25,7.5,57,0.2
rap|Aros de cebolla|352|4.2|39.9|19.8|2.6|220|papasfritas|100|||gx|hls|5,3.2,575,151,72,1,20,1.5,0,0
rap|Dedos de queso|316|14.9|22.9|18.4|2.1|220|nuggets||32|pieza|glx|hs|2.8,6.7,838,106,319,0.4,20,,113,1
rap|Alitas BBQ|250|19|7.3|15.5|0.2|220|alitas||32|alita|ox|gs|5.9,4.2,568,210,21,0.8,17,0.1,11,0.3
rap|Alitas picantes estilo búfalo|254|17.6|2.5|19.5|0|220|alitas||32|alita|ox|gls|2.5,6,741,221,27,0.8,18,0.2,86,0.3
rap|Alitas fritas|314|18|12.6|21.1|0.3|220|alitas||32|alita|ox|ghls|0.1,4.9,729,206,49,1.2,20,0,13,0.3
rap|Pizza de pepperoni|291|11.5|31.8|13.1|2|220|pizza||113|rebanada|gklox|s|1.9,4.8,676,187,147,2.6,22,1,,0.5
rap|Pizza de salchicha|287|11.1|29.6|13.9|2|220|pizza||116|rebanada|gklox|s|1.8,4.9,596,192,132,2.4,21,1.6,,0.5
rap|Pizza hawaiana|234|11|28.2|8.6|1.9|220|pizza||130|rebanada|gklox|s|4,3.8,560,180,152,2.1,22,5.9,55,0.4
rap|Pizza de carnes frías|274|13.9|26.6|12.4|1.8|220|pizza||125|rebanada|gklox|s|2.9,5.3,571,202,153,2.3,24,1.1,56,0.6
rap|Pizza de orilla rellena de queso|274|12.2|30|11.6|1.7|220|pizza||117|rebanada|glx|s|2.9,5.8,615,229,238,2,22,3.1,117,0.4
rap|Pizza de masa delgada|298|12.3|28.2|15.1|2.5|220|pizza||70|rebanada|glx|s|4.1,6.3,628,202,292,0.9,24,1.7,,0.6
rap|Pizza vegetariana|203|9.3|26.9|6.6|3.2|220|pizza||120|rebanada|glx|s|3,3,401,221,134,2.1,31,3.9,48,0.3
rap|Calzone de carne y queso|343|14.8|31.3|17.7|1.4|220|pizza||250|calzone|glox|hs|0.6,5.7,434,169,177,2.6,22,0,113,0.5
rap|Hot dog con chili|223|9.9|18.8|12|1.7|220|hotdog||170|hot dog|gox|jls|3,4.6,556,251,52,2,20,2.7,5,0.5
rap|Banderilla de salchicha|250|8.6|27|12|1|220|hotdog||85|banderilla|ghox|ls|7.5,3.5,668,125,72,1.9,17,0.5,48,0.5
rap|Sándwich de jamón|187|12.9|25.6|3.7|1.2|220|p-sandwich||140|sándwich|gkox|hjls|2.8,1,662,266,112,2,23,0,0,0.2
rap|Sándwich de jamón y queso|213|14.1|22.4|7.5|1|220|p-sandwich||160|sándwich|gklox|hjs|2.8,3.3,716,248,232,1.8,24,0,41,0.4
rap|Sándwich de pavo|189|12|26.5|3.7|1.2|220|p-sandwich||145|sándwich|gox|hjls|3.2,0.9,624,240,116,1.9,23,0,0,0.2
rap|Sándwich de pavo y queso|215|13.3|23.2|7.5|1|220|p-sandwich||165|sándwich|glox|hjs|3.1,3.2,683,226,236,1.7,24,0,41,0.4
rap|Sándwich de atún con mayonesa|218|9.9|18.3|11.8|1|220|p-sandwich||160|sándwich|ghpx|jls|3.2,2,429,142,85,1.8,19,0.5,14,0.9
rap|Sándwich de pollo con mayonesa|246|12.4|18.3|13.7|1|220|p-sandwich||160|sándwich|ghox|jls|3.2,2.4,473,177,83,1.4,19,0.5,11,0.1
rap|Sándwich de huevo|228|10.5|26.1|9.1|1.2|220|p-sandwich||110|sándwich|ghx|jls|2.9,2.6,353,120,132,2.5,19,0,92,0.4
rap|Sándwich de huevo con queso|248|12|22.9|12|1|220|p-sandwich||130|sándwich|ghlx|js|2.9,4.7,455,125,251,2.2,21,0,120,0.5
rap|Sándwich de queso fundido|343|11|28.1|20.8|1.2|220|p-sandwich||120|sándwich|glx|js|4.5,10,822,139,496,2,25,0,189,0.5
rap|Sándwich de tocino, lechuga y jitomate|231|10.9|29.7|7.5|1.7|220|p-sandwich||160|sándwich|ghkox|jls|3.7,2.3,521,207,128,2.1,23,3.7,31,0.2
rap|Sándwich club|241|15.8|20.6|10.4|0.9|220|p-sandwich||260|sándwich|ghklox|js|2.6,4.2,802,264,211,1.7,25,0,38,0.5
rap|Sándwich de salami|321|15.1|25.8|17.1|1.2|220|p-sandwich||130|sándwich|gkox|hjls|2.9,5.9,1080,236,121,2.4,24,0,5,0.6
rap|Sándwich de crema de cacahuate y mermelada|361|11.4|45.2|16.6|2.8|220|p-sandwich||100|sándwich|cgx|jlns|15,3.4,368,232,128,2.3,64,0.2,0,0
rap|Sándwich de crema de avellana|362|8|53.8|12.7|3.4|220|p-sandwich||90|sándwich|glnsx|cj|22,10.4,308,218,175,3.7,40,0,0,0.1
rap|Sándwich cubano|228|15.9|16.3|10.7|0.8|220|p-sandwich||250|sándwich|gklox|s|2.5,4.4,553,212,159,1.8,22,0.6,33,0.7
rap|Sub de pavo|180|12.3|23.9|3.7|1.1|220|torta||220|sub|gox|hjls|3,0.9,644,254,105,1.8,23,0,0,0.2
rap|Sub de jamón y queso|210|14.6|19.7|8.1|0.9|220|torta||230|sub|gklox|hjs|2.5,3.7,744,260,242,1.6,24,0,48,0.4
rap|Sub italiano de carnes frías|313|16.2|16.4|20.1|0.7|220|torta||240|sub|gklox|hjs|2.1,8.1,1053,251,205,1.7,23,0,41,0.7
rap|Sub de albóndigas|207|11.3|21.3|8.2|1.2|220|torta||260|sub|ghox|jls|4.7,3.4,511,221,178,2,21,1.1,43,0.8
rap|Sub de bistec con queso|270|18.4|21.5|12|1|220|torta||260|sub|glox|hjs|2.8,5.6,527,203,269,2.5,25,0,54,1.1
rap|Sándwich de cerdo BBQ|243|15|24.9|8.8|0.8|220|hamburguesa||190|sándwich|gkox|jls|9.1,2.9,567,240,65,1.9,21,0.6,4,0.5
rap|Wrap de pavo|232|12.8|23.3|9.4|1.5|220|burrito||200|wrap|gox|hls|2.4,4.2,792,230,208,1.8,22,0,41,0.4
rap|Muffin inglés con huevo y jamón|228|13.6|21.7|9.7|1.1|220|p-sandwich||135|pieza|ghklox|s|2.1,3.6,617,173,192,2.3,20,1.2,,
rap|Cuernito con huevo y jamón|284|12.3|18.8|17.8|1|220|cuernito||150|pieza|ghklox|s|5,8.4,492,150,153,1.5,16,0.1,185,0.6
rap|Bagel con huevo y tocino|268|13.7|29.4|10.5|0.9|220|bagel||180|bagel|ghkox|jls|4.9,4.1,536,147,145,2.5,24,0,81,0.4
mun|Gyro|184|11.2|18.8|6.8|1|220|burrito||220|gyro|glox|h|1.7,2.5,323,205,46,1.5,18,3.5,9,0.9
rap|Burrito de frijol con queso|196|8.1|29.5|5.2|4.9|220|burrito||200|burrito|glx|s|1.7,2.1,449,244,103,2.4,40,0.2,10,0.1
rap|Burrito de pollo con queso|244|13.7|28.3|8.1|2|220|burrito||220|burrito|glox|s|2.2,3.1,456,162,118,2.3,22,0,13,0.1
rap|Burrito de huevo con jamón|242|11.3|19.1|13.2|1.3|220|burrito||180|burrito|ghkox|ls|1.7,4.3,508,136,141,2.2,16,0,105,0.5
rap|Chimichanga de carne|324|12.1|25.8|18.8|1.8|220|burrito||200|chimichanga|gox|ls|2,5.1,413,150,110,2.5,18,0,10,0.7
rap|Tazón de burrito con pollo|145|13|10.6|5.4|1|220|p-arrozfrito|400|||ox|l|0.2,2.3,311,196,68,0.9,23,0.2,21,0.2
rap|Nachos con queso|266|4.5|27.8|15.7|2|220|totopos|180|||lx|gs|0.5,3,547,79,83,0.9,32,0,13,0.1
rap|Nachos con carne y frijoles|220|9.3|18.3|12.5|2|220|totopos|250|||lox|gs|0.4,3.1,424,188,56,1.4,30,0.2,7,0.6
rap|Nachos con pollo|242|11.2|19.9|13.3|1.4|220|totopos|230|||lox|gs|0.3,2.7,430,143,61,0.9,31,0,12,0.1
mun|Lasaña de carne|206|13.6|13.1|10.9|1.1|220|p-bolonesa|250|||glox|h|1.5,5.6,416,168,272,0.9,22,3,90,0.6
mun|Lasaña de pollo|205|13.7|14|10.4|1|220|p-bolonesa|250|||glox|h|2.2,5.2,387,198,266,0.8,25,0.7,94,0.5
mun|Lasaña de verduras|188|11.2|14.5|9.4|1.2|220|p-bolonesa|250|||glx|h|2.4,4.9,384,206,268,0.8,26,3.5,102,0.3
mun|Espagueti con salsa de tomate|106|3.7|19.9|1.2|1.8|220|p-bolonesa|250|||gx|h|2.9,0.2,202,176,17,1,18,1,15,0
mun|Espagueti a la boloñesa|121|5.8|17.2|3.3|1.7|220|p-bolonesa|350|||gox|hl|1.7,1,209,164,15,1,18,0.6,10,0.1
mun|Espagueti con albóndigas|170|7.8|15.5|8.5|1.5|220|p-bolonesa|350|||ghox|l|2,3.1,351,206,45,1.3,23,0.9,28,0.4
mun|Pasta Alfredo|204|3.7|15.6|14|0.9|220|p-pastacrema|300|||glx|h|0.7,4.8,577,39,33,0.6,10,0.1,61,0
mun|Pasta Alfredo con pollo o carne|213|5.7|15.4|14.1|0.9|220|p-pastacrema|350|||glox|h|0.6,4.6,562,60,30,0.8,12,0.1,50,0.2
mun|Ravioles de queso con salsa de tomate|98|4|15.2|2.3|1.2|220|p-bolonesa|250|||glx|h|3.6,1,246,205,69,0.8,18,2.5,31,0.1
mun|Ravioles de carne con crema|176|10.2|13.7|8.8|0.4|220|p-pastacrema|250|||glox|h|1.6,2.9,576,155,60,1.6,14,0.1,69,0.8
mun|Tortellini de queso con crema|153|5.8|16.7|7|0.5|220|p-pastacrema|250|||glx|h|1.6,3.4,576,132,99,1.2,14,0.2,88,0.3
mun|Ñoquis de papa|135|2.4|17.2|6.3|1|220|p-pastacrema|200|||gx|hl|1,3.4,279,139,22,0.8,12,1.9,62,0.1
cas|Macarrones con queso|223|8.7|23.1|10.5|1.2|170|p-pastacrema|200|||glx|h|2.4,5.2,358,103,170,1.1,20,0,106,0.3
cas|Ensalada fría de pasta con pollo|213|7.8|20.9|10.8|1.2|170|p-ensalada|200|||ghox|l|1.6,1.8,225,84,9,1,16,1.5,6,0.1
cas|Ensalada fría de pasta con atún|200|6.7|20.9|9.9|1.2|170|p-ensalada|200|||ghpx|l|1.6,1.6,206,69,10,1.1,16,1.5,7,0.4
cas|Ensalada fría de pasta con queso|246|6.9|21.8|14.4|1.3|170|p-ensalada|200|||ghlx||1.7,4.1,262,53,98,0.9,16,1.6,45,0.1
mun|Pollo a la parmesana|174|16.3|8.3|8.3|0.8|220|milanesa|220|||ghlox|s|1.7,2.6,414,228,117,1,21,2,50,0.2
mun|Berenjena a la parmesana|155|7|9|10.5|1.9|220|p-bolonesa|250|||ghlx||3,3.6,351,225,180,0.7,18,2.6,53,0.4
cas|Pan con ajo|349|8.3|41.6|16.6|2.5|170|pantostado||35|rebanada|gx|ls|3.7,5.3,620,103,27,3,23,0.2,13,0.1
mun|Paella de mariscos|143|8|16.4|4.8|0.7|220|p-arrozfrito|350|||mpx||0.9,1,609,112,18,1.2,14,10.6,25,1.2
mun|Paella mixta|169|9.5|15.8|7.2|0.6|220|p-arrozfrito|350|||mox|p|0.7,1.9,737,126,19,1.3,15,3,16,1.3
mun|Gazpacho|26|0.8|4.5|0.6|1|220|salsaroja|300|||x|g|2.8,0.1,208,206,11,0.2,10,36,33,0
cas|Croqueta de jamón|273|18|2.6|20.7|0.2|170|nuggets||35|croqueta|gkox|hl|0.5,4.5,1176,322,17,1.3,19,0.3,20,0.6
cas|Croqueta de pollo|262|20.8|2.6|18.8|0.2|170|nuggets||60|croqueta|gox|hl|0.5,3.4,575,228,22,0.9,20,0.3,25,0.4
cas|Croqueta de atún|206|15.3|2.7|14.9|0.2|170|p-tortitas||70|croqueta|ghpx|ls|0.5,2.4,372,155,25,1.5,19,0.3,30,1.8
cas|Croqueta de salmón|285|16.1|4.5|22.1|0.3|170|p-tortitas||70|croqueta|ghpx|ls|0.7,4,404,282,23,0.7,22,1.9,51,2.2
mun|Crepa sola|224|8.9|22|11.3|0.6|220|hotcakes||55|crepa|ghlx||4.5,3.4,278,169,95,1.9,17,0,98,0.6
mun|Crepa con chocolate|170|4.9|22.9|6.5|0.2|220|hotcakes||110|crepa|ghlx|ns|12.2,1.8,219,178,69,1.5,18,0.2,66,0.3
mun|Crepa con fruta|188|4.6|26.6|7.1|1.2|220|hotcakes||110|crepa|ghlx||16,1.8,176,117,51,1,11,3.2,94,0.3
mun|Quiche de jamón y queso|387|15.5|12.1|30.6|0.7|220|pizza||150|rebanada|ghklox|p|1.9,14.7,570,178,232,1,20,0.4,208,0.7
mun|Quiche de espinaca|299|10.3|11.7|23.5|1|220|pizza||150|rebanada|ghlx||1.9,11.9,317,216,231,1.1,39,4.3,264,0.5
mun|Sopa de cebolla con pan y queso|108|5.5|11.8|4.5|1.1|220|p-sopatortilla|300|||glox||2.5,2.4,378,93,138,0.7,13,2.9,32,0.2
mun|Pollo cordon bleu|210|22.6|9.3|9.2|0.6|220|milanesa||200|pieza|ghklox|s|0.6,3.3,589,255,97,1.1,25,1.8,52,0.4
mun|Ratatouille|67|1.1|5.8|4.7|1.9|220|p-guisorojo|200|||x||3.4,0.8,151,219,21,0.4,14,18.7,20,0
mun|Stroganoff de res con pasta|129|7.8|9|6.8|0.7|220|p-pastacrema|300|||glox|h|1,2.4,316,151,30,0.9,14,0.4,23,0.3
cas|Pollo con crema|157|19.8|2.8|7.5|0|170|p-curry|220|||lox|g|1.4,2.5,510,241,46,0.6,20,0,47,0.4
cas|Pollo en salsa de champiñones|136|19.3|1.8|5.7|0.1|170|p-curry|220|||lox|g|0.6,1.4,521,223,25,0.6,18,0,12,0.3
cas|Pay de pollo|255|9.2|24|13.5|2|170|pizza||220|pieza|glox|hs|3.3,4.6,375,171,39,1.4,18,1.5,123,0.1
cas|Chili con carne y frijoles|118|9.8|10.3|4.3|3|170|p-picadillo|250|||ox|g|1.5,1.6,340,285,21,1.9,25,6.3,12,0.6
cas|Pimiento relleno de carne y arroz|178|7.8|9.9|11.7|0.7|170|chilerelleno||170|pieza|ox|ghl|2.2,3.5,320,174,68,0.9,14,35,46,0.5
cas|Carne con papas|133|7.9|14.5|4.9|1.3|170|p-picadillo|250|||ox|g|0.7,1.1,305,293,8,0.8,19,5.4,0,0.4
cas|Pastel de carne|172|18.8|8.1|7.3|0.6|170|bistec||110|rebanada|ghox|l|2.1,1.9,446,246,70,1.5,25,3.5,32,0.8
cas|Cerdo en salsa BBQ|168|13.2|18.7|4.4|1.2|170|deshebrado|140|||kox|gs|15.2,1.4,666,305,44,1.2,22,0.2,13,0.4
mun|Huevos benedictinos|288|13.8|8.5|22.1|0.6|220|p-rancheros|250|||ghklox|s|1.2,10.3,468,325,58,1.6,15,1.4,232,0.5
cas|Huevo relleno|198|11.5|1.1|15.9|0|170|huevo||31|mitad|hx|s|1.1,3.9,430,116,46,1.1,9,0,137,1
cas|Ensalada de huevo con mayonesa|257|10.3|1|23.1|0|170|huevo|120|||hx|s|1,4.9,378,105,42,1,8,0,122,0.9
cas|Ensalada de atún con mayonesa|194|10.1|2.9|15.8|0.4|170|atun|120|||hpx|s|2.1,2.5,418,155,21,0.9,15,0.7,20,1.3
cas|Ensalada de camarón con mayonesa|196|10.7|1.3|16.2|0.4|170|camaron|150|||hmx|s|0.6,2.5,703,110,86,1.1,20,5,8,0.4
cas|Ensalada de cangrejo o surimi|197|4.1|8.7|16.3|0.6|170|surimi|150|||ghmpx|s|3.6,2.6,530,116,19,0.2,24,3.1,9,0.3
cas|Ensalada de papa con huevo|157|2|16.2|9.4|1.3|170|p-ensalada|180|||hx|s|5,1.4,329,242,15,0.5,15,0.8,19,0.1
cas|Ensalada de col con aderezo|159|0.9|12.4|11.8|1.9|170|p-ensalada|120|||hx|s|9.5,1.9,221,153,34,0.3,10,13.7,54,0
mun|Ensalada griega sin aderezo|48|2.8|4.4|2.3|1.5|220|p-ensalada|250|||lx||1.4,0.9,246,228,57,0.9,13,5.5,240,0.1
mun|Ensalada Cobb sin aderezo|93|11.3|2.7|4.3|1.2|220|p-ensalada|300|||hklox||1.1,1,159,281,25,0.5,18,9,82,0.2
cas|Ensalada César sin aderezo|77|4|7.5|3.4|1.8|170|p-ensalada|150|||glx|p|1.2,1.7,238,250,108,0.4,15,4,398,0.1
mun|Tabulé|127|1.6|9.7|9.7|1.8|220|p-ensalada|150|||gx||1.3,1.5,495,154,20,0.7,22,15.8,33,0
mun|Falafel|333|13.3|31.8|17.8|0|220|p-tortitas||17|pieza|x|gj|,2.4,294,585,54,3.4,82,1.6,1,0
mun|Hojas de parra rellenas de arroz|168|2.3|13.9|12|3.1|220|p-guisoverde||25|pieza|x||2.8,1.9,166,152,89,1.2,26,5.6,241,0
mun|Samosa|310|5.1|33.2|17.5|1.8|220|p-tortitas||60|samosa|gx|l|1.3,4.4,388,166,33,2.2,16,0.4,54,0.1
mun|Curry de pollo|107|6.5|6.5|6.5|1.4|220|p-curry|250|||ox|gl|2.6,1.6,376,280,20,0.7,18,8.9,48,0.1
mun|Curry de pollo con arroz|116|5|15.1|4|1|220|p-curry|350|||ox|gl|1.6,1,324,182,16,0.9,15,5.4,29,0.1
mun|Curry de res|113|7.6|6.5|6.6|1.4|220|p-curry|250|||ox|gl|2.6,1.8,359,288,20,1.1,17,8.9,47,0.5
mun|Curry de lentejas|111|3.7|12.3|5.7|3.4|220|p-lentejas|250|||x|l|3.2,1.3,383,292,25,1.4,23,7.7,37,0
mun|Curry de verduras|86|1.6|8.8|5.3|1.8|220|p-curry|250|||x|l|3.2,1.3,388,286,21,0.7,16,12.3,66,0
mun|Espinacas con queso estilo indio|101|5.4|4.3|7|0.9|220|p-guisoverde|250|||lx||1.9,1.8,242,244,60,0.6,38,9.2,123,0.1
mun|Biryani de pollo|104|7.2|13.6|2.4|1.1|220|p-arrozfrito|300|||ox|ln|1.9,0.9,161,256,34,0.8,19,6.2,19,0.1
pan|Pan naan|311|11.1|50.2|7.3|5.2|110|pita||90|pieza|gl|h|3.7,3.2,508,201,64,1.9,74,0,2,0
mun|Arroz frito con pollo|173|7.3|27.6|3.7|0.9|220|p-arrozfrito|250|||hosx|g|0.5,0.7,359,100,12,0.5,12,3.2,20,0.1
mun|Arroz frito con camarón|166|6.7|27.9|3|0.9|220|p-arrozfrito|250|||hmsx|g|0.5,0.5,324,84,23,0.4,14,3.2,32,0.2
mun|Arroz frito con res|178|7.9|27.6|4.1|0.9|220|p-arrozfrito|250|||hosx|g|0.5,0.9,313,96,10,0.8,12,3.2,19,0.3
mun|Arroz frito con cerdo|179|7.6|27.6|4.2|0.9|220|p-arrozfrito|250|||hkosx|g|0.5,0.9,316,122,12,0.6,13,3.3,19,0.1
mun|Arroz frito con verduras|174|3.8|32.5|3.2|1.1|220|p-arrozfrito|250|||hsx|g|0.6,0.5,361,69,11,0.5,10,3.8,22,0
mun|Chow mein de pollo|85|6.8|8.3|2.8|1|220|fideo|300|||gosx|hm|1.7,0.5,311,124,21,0.7,11,2,19,0.1
mun|Chow mein de res|129|10.8|11.2|4.9|1.5|220|fideo|300|||gosx|hm|1.6,1.5,328,204,19,1.9,12,4.2,9,0.6
mun|Chow mein de camarón|117|9.1|11.4|4|1.5|220|fideo|300|||gmsx|h|1.5,1.1,335,142,42,1.1,19,4.1,35,0.5
mun|Fideos lo mein con pollo|130|9.2|16.2|3.2|1|220|fideo|300|||gosx|hm|2.1,0.7,413,140,20,1,16,1.4,9,0.1
mun|Fideos lo mein con verduras|121|4.8|20.2|2.4|1.3|220|fideo|300|||gsx|hm|2.6,0.5,430,105,21,1.1,14,1.7,9,0
mun|Pad thai con pollo|154|8.1|14.4|7.5|1.2|220|fideo|300|||chopsx|gm|4.1,1.3,384,152,21,0.7,25,4.8,18,0.1
mun|Pad thai con mariscos|147|6.8|15.1|6.8|1.2|220|fideo|300|||chmpsx|g|4.2,1.1,349,130,33,0.6,27,4.9,31,0.3
mun|Pollo a la naranja|262|14.5|22.5|12.7|0.8|220|p-fajitasp|200|||gosx|hj|13.6,2.4,553,209,14,0.9,20,0.9,75,0.2
mun|Pollo agridulce|250|10.1|23.9|12.7|1|220|p-fajitasp|200|||gosx|hj|11.5,1.9,246,158,45,2.1,15,2.4,18,0.1
mun|Pollo kung pao|129|9.8|6.9|7|1.5|220|p-fajitasp|250|||cosx|ghmn|3,1.4,402,218,20,0.8,24,7.1,65,0.1
mun|Pollo General Tso|295|12.9|24|16.4|0.9|220|p-fajitasp|200|||gosx|hj|11.6,2.8,435,201,12,1.2,18,1.6,11,0.2
mun|Pollo con ajonjolí|293|14.3|26.9|14.3|0.7|220|p-fajitasp|200|||gjosx|h|16,2.4,482,204,12,1.1,22,1,83,0.2
mun|Pollo al limón estilo chino|252|11.9|20.6|13.6|1|220|p-fajitasp|200|||gox|hjs|8.2,2,252,161,40,1.2,16,2.3,3,0.1
mun|Pollo con verduras estilo chino|95|8.2|5.4|4.6|0.9|220|p-fajitasp|250|||osx|gm|2.9,0.8,413,185,20,0.6,15,8.1,56,0.1
mun|Res con verduras estilo chino|105|7.1|7.3|5.3|1.5|220|p-fajitas|250|||osx|gm|2.4,1,409,204,22,1.1,15,11.6,63,0.5
mun|Camarones con verduras estilo chino|78|5.9|4.5|4.1|1.4|220|p-fajitasp|250|||msx|g|2.2,0.6,375,192,36,0.7,16,11.3,66,0.2
mun|Cerdo agridulce|270|8.9|23.3|15.7|1|220|p-fajitas|200|||gkosx|hj|10.3,2.7,304,152,46,3.1,13,2.3,29,0.2
mun|Res con brócoli|160|10.4|5.1|10.6|1.3|220|p-fajitas|250|||osx|gm|1.2,1.9,440,300,33,1.2,24,40,4,0.7
mun|Pollo teriyaki|163|25.7|1.6|6|0|220|p-fajitasp|200|||osx|gj|1.5,1.5,723,285,16,0.9,28,0,8,0.3
mun|Res teriyaki|198|28.9|1.9|8.3|0|220|p-fajitas|200|||osx|gj|1.8,3.1,517,259,10,2.5,26,0,0,1.6
mun|Camarones teriyaki|120|21.6|3.3|1.6|0|220|p-fajitasp|200|||msx|gj|1.8,0.5,581,184,87,0.5,42,0,82,1.5
mun|Chop suey de verduras|43|1.3|5.7|1.7|1.2|220|p-fajitasp|250|||sx|gm|2.6,0.3,344,136,25,0.4,9,7.2,13,0
mun|Rollo primavera frito de verduras|270|5.6|30|14.1|2.3|220|p-dorados||70|rollo|gsx|hj|5.6,2.1,463,210,47,1.9,22,6.3,46,0
mun|Rollo primavera frito con carne|272|7.6|27|14.7|2|220|p-dorados||75|rollo|gkosx|hj|5.1,2.4,447,221,45,1.8,22,5.7,42,0.1
mun|Dumplings al vapor|113|6.9|11.1|4.6|1.2|220|p-tortitas||25|pieza|gkosx|hjm|2.3,1.4,368,237,23,0.6,18,6.9,4,0.2
mun|Dumplings fritos|192|8.8|14.1|11.1|1.5|220|p-tortitas||25|pieza|gkosx|hjm|2.9,2.5,467,301,30,0.8,22,8.8,5,0.3
mun|Pan bao con carne|273|11.2|39.8|7.6|1.2|220|panhamburguesa||90|bao|gkosx|jl|5.9,2.3,354,162,140,2.9,20,0.2,0,0.2
mun|Rollo California|94|2.9|18.4|0.7|1|220|sushi|200|25|pieza|gmpx|hjs|2.1,0.1,428,48,6,0.2,13,0.9,4,0.1
mun|Rollo de sushi de salmón|103|6.9|15.3|1.3|0.7|220|sushi|200|25|pieza|px|gjms|0.9,0.2,350,101,5,0.2,11,0.5,15,1.1
mun|Rollo de sushi de atún|97|7.4|15.3|0.3|0.7|220|sushi|200|25|pieza|px|gjms|0.9,0.1,342,119,4,0.3,12,0.5,8,0.5
mun|Rollo de sushi de camarón|100|7|15.7|0.6|0.7|220|sushi|200|25|pieza|mx|ghjps|0.9,0.2,358,53,25,0.2,13,0.5,25,0.4
mun|Rollo de sushi de anguila|116|6|15.3|3|0.7|220|sushi|200|25|pieza|gpsx|jm|0.9,0.6,343,78,8,0.2,8,0.8,220,0.7
mun|Rollo de sushi de aguacate|93|1.8|17.7|1.5|1.4|220|sushi|200|25|pieza|x|gjmps|1.2,0.2,361,71,6,0.2,7,1.7,5,0
mun|Nigiri de salmón|107|8.9|13.4|1.7|0.6|220|sushi||35|pieza|px|gms|0.8,0.3,317,133,5,0.2,13,0,17,1.6
mun|Nigiri de atún|100|9.7|13.4|0.3|0.6|220|sushi||35|pieza|px|gms|0.8,0.1,306,159,3,0.3,15,0,6,0.7
mun|Nigiri de camarón|103|9.1|13.9|0.7|0.6|220|sushi||35|pieza|mx|gps|0.8,0.2,329,65,33,0.2,16,0,31,0.6
mun|Tempura de verduras|239|3.8|20.5|15.8|1.6|220|p-tortitas|150|||gx|hs|1.5,2.3,12,179,22,1.5,15,16,60,0.1
mun|Ramen con cerdo y huevo|127|7.1|14|4.6|0.9|220|p-sopafideo|550|||ghkosx|jmp|0.4,1.1,333,96,18,1,14,2.8,31,0.3
mun|Ramen con pollo|126|7|15.4|3.9|1|220|p-sopafideo|550|||gosx|hjmp|0.4,0.7,354,91,14,0.8,15,3.1,15,0.1
mun|Ramen vegetariano|108|4|15.6|3.3|1.1|220|p-sopafideo|550|||gsx|hjmp|0.5,0.5,344,64,29,0.9,15,3.1,13,0
rap|Sopa instantánea de vaso|66|1.5|9|2.6|0.4|220|p-sopafideo|360|||gosx|hlmp|0.3,1.2,282,27,6,0.6,5,0,0,0
mun|Sopa miso con tofu|24|2.2|2.3|0.9|0.6|220|caldo|250|||sx|gmp|0.8,0.2,467,77,25,0.5,8,1.9,5,0
mun|Sopa wonton|33|2.4|3|1.3|0.3|220|caldo|350|||gkosx|hm|0.7,0.4,370,86,10,0.2,6,1.7,1,0.1
mun|Pho de res|77|5.8|5.6|3.3|0.4|220|p-sopafideo|550|||ox|mps|0.5,1.3,365,78,9,0.6,7,1,1,0.5
mun|Bibimbap|76|5.5|8.1|2.4|1.1|220|p-arrozfrito|400|||hjosx|g|1.5,0.5,435,244,25,0.9,28,10.5,113,0.3
mun|Tteokbokki|131|4.1|19.6|4.1|0.8|220|p-guisorojo|250|||x|gmps|1.5,0.9,198,104,19,0.4,14,4.7,25,0.2
cas|Sopa de pollo con fideo|53|3.8|6.2|1.4|0.7|170|p-sopafideo|350|||gox|h|0.8,0.3,248,108,10,0.4,11,3.7,29,0
mun|Sopa minestrone|40|1.7|7.3|0.5|1.5|220|p-lentejas|350|||x|gl|1,0.1,241,147,13,0.5,13,5.9,31,0
cas|Crema de brócoli con queso|82|4.3|6.1|4.5|1.3|170|p-crema|300|||lx|g|1,2.3,329,161,108,0.5,14,33,62,0.1
cas|Crema de champiñones|74|2.1|5.7|4.8|1.2|170|p-crema|300|||lx|g|1.7,2.5,242,222,15,0.3,8,1.5,60,0
cas|Crema de papa|90|1.5|10.5|4.7|1.2|170|p-crema|300|||lx|g|1,2.5,240,227,15,0.3,13,7.1,60,0
cas|Crema de calabaza|72|1.1|6.9|4.7|1.5|170|p-crema|300|||lx|g|2.1,2.5,241,120,23,0.7,12,2.3,368,0
cas|Crema de tomate|70|1.2|6.4|4.7|1|170|salsaroja|300|||lx|g|2.4,2.5,246,184,19,0.6,10,6,75,0
cas|Crema de pollo|91|4|6.8|5.4|0.9|170|p-crema|300|||lox|g|1.5,2.7,251,167,18,0.4,13,6.9,72,0
cas|Crema de almejas|93|3.1|9.3|4.8|1|170|p-crema|300|||lmx|gp|0.9,2.5,247,185,19,0.5,13,5.5,70,1.3
mun|Pupusa de queso|256|11.7|22.4|13.3|2.9|220|tlacoyo||110|pupusa|lx||1.2,6.5,400,120,325,0.6,36,0,89,0.5
mun|Pupusa revuelta|230|8.6|27.3|9.7|4.2|220|tlacoyo||120|pupusa|kox|l|1.4,2.7,366,280,50,1.2,46,0.1,10,0.3
pos|Waffle|373|8.7|41.5|18.8|2.5|200|hotcakes||75|waffle|ghlx|s|8.3,4.2,597,205,242,1.7,23,0,90,0.5
pos|Waffle con chocolate|437|9.1|48.6|22.7|2.9|200|hotcakes||95|waffle|ghlx|s|19,7.8,517,258,247,2,34,0,89,0.6
pos|Hot cakes con fruta|232|5.9|30.6|9.5|2.4|200|hotcakes||60|hot cake|ghlx|s|7.7,2.3,395,148,162,1.2,17,0.6,60,0.3
pos|Hot cakes de chocolate|341|7.7|41.2|15.9|2.4|200|hotcakes||60|hot cake|ghlx|s|16.1,6.2,438,219,209,1.7,29,0,75,0.5
pos|Pan francés|273|10.4|32.3|11.4|1.2|200|p-panfrances||65|rebanada|ghlx|s|10.1,3.3,302,135,143,2.4,20,0,106,0.4
pos|Churro|419|6.1|48.9|22.2|2.6|200|pandulce||40|churro|gx|hls|23,9.2,309,105,110,2.4,17,1.2,5,0.1
pos|Buñuelo|434|7.8|59.3|18.1|3.7|200|tostada||35|buñuelo|gx|hl|15.7,4.2,659,121,145,3.5,21,0,0,0
pos|Rosca de Reyes|372|6.2|50.9|16.4|2.4|200|pandulce||80|rebanada|ghlx|ns|32,3.1,304,111,72,1.6,17,2,62,0.1
pos|Pan de muerto|374|8.7|56.4|12.8|2.1|200|pandulce||85|pieza|ghlx|s|15.7,2.4,235,102,84,2.7,23,1.1,31,0.1
pos|Empanada de fruta|260|2.7|37|11.5|1.8|200|pandulce||90|empanada|gx|hls|15.4,3.7,188,75,10,1.2,8,0.4,0,0
pos|Rol de canela|372|6.2|50.9|16.4|2.4|200|pandulce||70|rol|ghlx|ns|32,3.1,304,111,72,1.6,17,2,62,0.1
pos|Rol de canela glaseado|452|4.5|48.6|26.6|1.2|200|pandulce||85|rol|ghlx|ns|26,12.6,305,102,183,1.4,14,0.3,0,0.2
pos|Dona de chocolate|413|5.4|51|22.7|3.9|200|dona||70|dona|ghlx|s|25,9.8,388,239,39,3.1,50,0,3,0
pos|Dona azucarada|431|4.9|51.1|23|1.6|200|dona||50|dona|ghlx|s|24,10.3,440,124,37,2.3,16,0,4,0.1
pos|Dona con glaseado de chocolate|416|5.1|51|21.7|1.9|200|dona||70|dona|ghlx|s|30,8.7,289,121,82,2.2,18,1,4,0.1
pos|Dona rellena de crema|363|5.2|42.9|18.9|1.7|200|dona||85|dona|ghlx|s|22,7.8,287,95,91,1.9,14,1,4,0.1
pos|Dona rellena de mermelada|390|4.9|52.3|18.2|1.9|200|dona||80|dona|ghlx|s|28,7.6,259,92,82,1.9,15,1.1,4,0.1
pos|Cuernito de chocolate|421|7.4|49.4|22.8|3.3|200|cuernito||70|pieza|ghlx|ns|19.9,12.9,242,167,36,2.2,36,0.2,165,0.1
pos|Cuernito con queso|414|9.2|47|20.9|2.6|200|cuernito||60|pieza|ghlx|s|11.3,10.6,361,132,53,2.1,24,0.2,204,0.3
pos|Hojaldre con queso dulce|374|8|37.2|21.9|1|200|cuernito||70|pieza|ghlx|ns|7,6.8,417,98,35,1.8,15,0.1,35,0.2
pos|Hojaldre con fruta|371|5.4|47.8|18.5|1.9|200|cuernito||70|pieza|ghlx|ns|28,4.9,445,83,46,1.8,15,3.9,15,0.1
pos|Oreja de hojaldre|558|7.4|45.7|38.5|1.5|200|cuernito||35|oreja|gx|hls|0.8,5.5,253,62,10,2.6,16,0,0,0
pos|Muffin de vainilla|374|5.9|52|16.2|0.8|200|pandulce||100|muffin|ghlx|ns|27,2.7,358,130,165,2.3,15,0,40,0.2
pos|Muffin de chocolate|395|6.5|50.9|18.8|1.9|200|pandulce||100|muffin|ghlx|ns|26,4.7,339,178,163,3.3,36,0,37,0.2
pos|Muffin con chispas de chocolate|402|5.8|55.4|19|1.8|200|pandulce||100|muffin|ghlx|ns|33,5.4,306,175,146,2.5,33,0,34,0.2
pos|Muffin de fruta|375|4.5|53|16.1|1.1|200|pandulce||100|muffin|ghlx|ns|31,2.8,336,121,44,1.3,10,0.9,21,0.2
pos|Muffin de zanahoria|314|5|44.4|13.2|1.4|200|pandulce||100|muffin|ghlx|ns|23,2.2,309,167,141,1.9,15,1,207,0.2
pos|Muffin de salvado|208|6.3|38.7|5|2.2|200|pandulce||100|muffin|ghlx|ns|15.2,2.2,208,369,93,2.5,70,0.4,51,0.1
pos|Panqué|353|5|53.6|14|0.6|200|pandulce||60|rebanada|ghlx|ns|33,4.8,377,149,47,1.5,8,0,70,0.4
pos|Panqué de nuez|403|6.6|49.7|20.1|1.2|200|pandulce||55|rebanada|ghlnx|s|26,2.9,336,152,161,2.3,24,0.1,37,0.2
pos|Panqué de calabaza|305|5|43.2|12.9|1.4|200|pandulce||60|rebanada|ghlx|ns|23,2.2,285,153,137,2.1,18,0.8,209,0.1
pos|Pan de maíz|287|6.6|42.9|9.8|1.5|200|pandulce||65|pieza|ghlx|s|6.8,1.9,485,142,203,2.7,20,0,42,0.2
pos|Panettone|325|9.8|53.8|8.4|2.3|200|pandulce||80|rebanada|ghlx|ns|17.8,4,325,165,55,2.9,24,0.7,73,0.2
pos|Scone|382|6.7|48.1|18.4|1.2|200|pandulce||60|pieza|ghlx|s|13.4,9.7,446,118,211,2.9,17,0,179,0.2
pos|Pastel tres leches|270|6.4|42|8.7|0.3|200|flan||130|rebanada|ghlx|ns|33,4.7,71,193,135,0.9,16,1,90,0.3
pos|Pastel de chocolate|303|5.1|43.3|13.2|2.3|200|chocolate||80|rebanada|ghlx|ns|22,3,387,117,120,2,30,0,34,0.2
pos|Pastel de vainilla|310|4.4|44.4|12.8|0.6|200|pandulce||75|rebanada|ghlx|ns|23,2.7,419,51,124,1.5,8,0,34,0.2
pos|Pastel de zanahoria|374|2.5|51.8|17.5|1.1|200|pandulce||110|rebanada|ghlx|ns|38,3.2,288,74,73,0.9,6,0.5,100,0.1
pos|Pastel red velvet|355|2.8|54.4|14.6|1.2|200|pandulce||110|rebanada|ghlx|ns|40,3,296,80,67,1.2,17,0,19,0.1
pos|Pastel de fresas con crema|214|3.3|40.1|4.7|0.9|200|pandulce||120|rebanada|ghlx|ns|26,2.5,313,116,55,1.6,10,12.4,51,0.2
pos|Pastel de limón|339|2.4|51.9|13.5|0.4|200|pandulce||100|rebanada|ghlx|ns|38,2.7,304,47,70,0.9,5,1.9,19,0.1
pos|Pastel de plátano|379|2.5|53.1|17.5|1|200|pandulce||100|rebanada|ghlx|ns|40,3.2,280,75,71,0.9,8,1,21,0.1
pos|Pastel Selva Negra|228|3.5|31.3|10.7|1.7|200|chocolate||120|rebanada|ghlx|ns|18.3,3.7,214,123,84,1.2,21,0.6,49,0.2
pos|Pastel de chocolate sin harina|410|4.9|37.9|29.4|2.4|200|chocolate||80|rebanada|hlx|gns|34,16.2,119,186,29,1.7,50,0,179,0.2
pos|Pastelito relleno de chocolate|399|3.6|60.3|15.9|3.2|200|chocolate||50|pastelito|ghlsx|n|38,4.9,332,176,116,3.6,36,1.9,1,0.1
pos|Pastelito relleno de vainilla|374|3.5|64|11.5|1|200|pandulce||43|pastelito|ghlsx|n|37,4.1,470,71,24,1.4,8,0.1,5,0.2
pos|Pay de queso|399|5.3|34.8|26.5|0.5|200|flan||110|rebanada|ghlx|ns|27,14.4,277,104,67,0.8,12,0,221,0.1
pos|Pay de queso con fruta|387|4.8|38.2|23.9|0.6|200|flan||130|rebanada|ghlx|ns|29,12.9,252,102,63,0.7,11,0.9,199,0.1
pos|Pay de queso con chocolate|394|5.7|35.5|26.1|1.6|200|flan||120|rebanada|ghlx|ns|26,14.2,269,147,69,1.1,26,0,215,0.1
pos|Pay de manzana|296|2.7|37.6|15.3|1.8|200|pandulce||125|rebanada|gx|hlns|15.9,5.3,217,80,11,1.2,8,0.5,40,0
pos|Pay de limón|322|5.8|42.2|14.9|0.3|200|flan||120|rebanada|ghlx|ns|36,7.6,182,256,187,0.5,20,1.8,103,0.3
pos|Pay de nuez|449|6|49.5|25.3|1.9|200|pandulce||115|rebanada|ghlnx|s|31,6.4,299,117,25,1.6,23,0.2,65,0.2
pos|Pay de calabaza|249|4.8|36.3|9.8|1.7|200|flan||130|rebanada|ghlx|ns|25,4.1,252,204,91,1.2,19,2.2,327,0.2
pos|Pay de plátano con crema|284|2.4|32.4|16.2|0.7|200|flan||140|rebanada|ghlx|ns|19.1,7.4,168,90,39,0.6,8,0.8,83,0.1
pos|Pay de cereza|311|3|40.9|15.3|1.9|200|pandulce||125|rebanada|gx|hlns|19.5,5.3,217,101,14,1.3,11,0.9,42,0
pos|Tarta de fruta|316|3|42.6|16.1|2.6|200|pandulce||110|rebanada|ghlx|n|21,2.5,333,65,22,1.2,10,1.3,5,0.1
pos|Strudel de manzana|281|2|37.2|14.1|0.8|200|pandulce||100|rebanada|gx|hln|21,7.6,132,67,9,0.3,6,0.5,126,0
pos|Tiramisú|353|5.7|29.4|23.9|0.6|200|chocolate||130|rebanada|ghlx||18.7,13.3,173,150,65,1.1,16,1.1,185,0.2
pos|Baklava|440|6.6|37.6|29.3|2.5|200|pandulce||45|pieza|gnx|l|12.8,10.9,311,170,40,2,38,1.3,157,0
pos|Brownie|405|4.8|63.9|16.3|2.1|200|chocolate||50|brownie|ghlx|ns|37,4.2,286,149,29,2.2,31,0,20,0.1
pos|Galleta con chispas de chocolate|492|5.1|65.4|24.7|2|200|galletaavena||16|galleta|ghlx|ns|33,8.1,311,171,21,5.6,41,0,0,0
pos|Galleta sándwich de chocolate|464|5.2|71|19.1|2.9|200|galletaavena||11|galleta|gsx|ln|41,5.6,388,234,21,12.1,47,0,1,0
pos|Galleta sándwich de vainilla|483|4.5|72.1|20|1.5|200|marias||11|galleta|gsx|hln|39,3,388,91,27,2.2,14,0,0,0
pos|Galleta de mantequilla|464|5.4|67.3|19.6|1.3|200|marias||12|galleta|ghlx|ns|27,7.7,385,87,35,2.2,13,0.1,7,0.2
pos|Galletas de animalitos|446|6.9|74.1|13.8|1.1|200|marias||3|galleta|gx|hlns|23,3.5,335,100,43,2.8,18,0,0,0.1
pos|Galleta de crema de cacahuate|473|8.9|58.2|23.8|2.1|200|galletaavena||15|galleta|cghx|lns|29,6.8,463,202,41,2.1,44,0,9,0
pos|Galleta de coco|460|3|61.2|22.6|5.1|200|galletaavena||15|galleta|ghx|lns|45,20,241,123,5,0.8,29,0,0,0
pos|Galleta de jengibre|416|5.6|76.9|9.8|2.2|200|galletaavena||7|galleta|gx|hlns|19.9,2.5,555,346,77,6.4,49,0,0,0
pos|Galleta rellena de higo|348|3.7|70.9|7.3|4.6|200|barragranola||16|galleta|gx|hlns|46,1.1,350,207,64,2.9,27,0.3,9,0.1
pos|Galleta de malvavisco con chocolate|421|4|67.7|16.9|2|200|chocolate||20|galleta|glosx|hn|45,4.7,188,182,46,2.5,36,0.1,1,0.2
pos|Oblea de galleta rellena|502|3.8|70.6|23.2|1.6|200|marias||8|galleta|gsx|hln|43,11.9,103,117,27,3.7,16,0,0,0
pos|Oblea de galleta con chocolate|526|3.5|66|27.6|3.4|200|chocolate||16|galleta|glsx|chn|52,17.2,138,311,0,1.2,45,0,1,0.1
pos|Polvorón|514|5.4|63.8|26.2|1.3|200|marias||25|polvorón|gx|hlns|22,8.1,353,88,13,3,14,0,0,0
pos|Merengue|324|7.2|75.3|0|0|200|helado||10|merengue|hx||73,0,113,111,5,0.1,7,0,0,0.1
pos|Arroz con leche|108|3.2|18.4|2.2|0.3|200|horchata|150|||lx|h|11.6,1.2,97,125,95,0.1,8,1.3,19,0.1
pos|Natilla de vainilla|130|1.5|22.6|3.8|0|200|flan|130|||lx|h|17,1,172,65,49,0.1,4,0.2,2,0.1
pos|Natilla de chocolate|142|2.1|23|4.6|0|200|chocolate|130|||lx|h|17.2,1.3,152,184,51,1.3,18,0.3,14,0.1
pos|Mousse de chocolate|212|4.2|16.2|15.1|0.6|200|chocolate|100|||hlx|ns|15.1,8.1,34,154,102,0.5,21,0.2,138,0.3
pos|Jericalla|97|5.1|11|3.6|0|200|flan|130|||hlx||10.9,1.6,84,158,117,0.3,12,0,82,0.4
pos|Gelatina con fruta|56|1.1|13.3|0|0.2|200|gelatina|150|||ox||12.6,0,64,15,3,0.1,2,0.3,2,0
pos|Gelatina sin azúcar|20|0.8|4.2|0|0|200|gelatina|130|||ox||0,0,48,1,3,0,1,0,0,0
pos|Helado de chocolate|216|3.8|28.2|11|1.2|200|helado|100|||lx|chns|25,6.8,76,249,109,0.9,29,0.7,118,0.3
pos|Cono de helado suave|189|4.9|31.4|4.9|0.4|200|helado||120|cono|glx|hns|21,2.9,81,204,156,0.3,14,1.2,123,0.5
pos|Cono de helado de chocolate|224|4|30.2|10.8|1.3|200|helado||130|cono|glx|hns|25,6.6,83,244,106,1,29,0.7,113,0.3
pos|Cono de helado con chocolate y nuez|354|5.2|34.4|21.9|1|200|helado||95|cono|glx|chns|25,11.5,94,222,63,0,29,0,32,0.4
pos|Sándwich de helado|264|4.3|35.9|11.8|1.4|200|helado||70|sándwich|glx|hns|25,6.2,205,202,104,1.1,24,0.4,89,0.3
pos|Paleta de helado con chocolate|331|4.1|24.5|24.1|0.8|200|helado||80|paleta|lx|chns|18.3,13.2,68,305,119,0.3,28,0,19,0.5
pos|Sundae con chocolate|243|3.7|31.9|11.2|1.1|200|helado|180|||lx|chns|24,6.5,137,215,108,0.4,21,0.5,97,0.3
pos|Sundae con cajeta o caramelo|188|3.6|33.4|4.9|0|200|helado|180|||lx|chns|24,2.5,80,186,127,0.1,12,,92,0.5
pos|McFlurry con galleta|165|4|25.6|5.7|0.1|200|helado|285|||glsx|chn|21,2.6,75,198,129,0.6,14,,,0.6
pos|Banana split|199|2.4|32.6|6.9|1|200|helado|300|||lx|chns|24,4.1,97,212,74,0.2,18,4.5,66,0.2
pos|Paleta de hielo|79|0|19.2|0.2|0|200|gelatina||80|paleta|x||13.7,0,7,15,0,0.5,1,0.7,0,0
pos|Paleta de hielo de fruta natural|106|0.8|25.4|0.1|0.5|200|gelatina||85|paleta|x||23,0,6,73,7,0.3,6,16.8,1,0
pos|Nieve de agua|110|0.8|27.1|0.1|0.5|200|gelatina|100|||x||26,0,13,28,3,0.2,2,5.2,0,0
pos|Raspado|128|0.4|32.6|0|0|200|gelatina|250|||x||33,0,22,3,2,0.2,1,1,0,0
pos|Yogur helado|127|3|21.6|3.6|0|200|helado|120|||lx|hns|19.9,2.3,63,156,100,0.5,10,0.7,49,0.1
pos|Yogur con fruta|106|3.3|14.4|3.9|0.2|200|yogur|150|||lx||10.3,2,41,152,112,0.1,10,1.7,41,0.3
pos|Parfait de yogur con granola y fruta|105|2.7|20.7|1.3|1|200|yogur|150|||glx|cns|12.8,0,58,167,86,0.5,14,13.9,,0.2
bot|Palomitas de aire sin mantequilla|385|12.9|77.5|4.5|14.4|250|palomitas|25|||x||0.9,0.6,162,328,7,3.2,143,0,10,0
bot|Palomitas de microondas|518|9.1|55|30.6|10.2|250|palomitasmantequilla|45|||x|ls|0.6,14.3,764,232,6,2.3,102,0,7,0
bot|Palomitas de cine|656|5|31.7|58.8|5.4|250|palomitasmantequilla|100|||lx|s|0.3,35,756,124,8,1.6,59,0.2,174,0
bot|Palomitas acarameladas|428|3.8|78.5|12.7|5.2|250|palomitasmantequilla|50|||x|cls|53,3.6,512,108,43,1.7,35,0,2,0
bot|Palomitas sabor queso|526|9.3|51.6|33.2|9.9|250|palomitasmantequilla|40|||lx|s|0.8,6.4,889,261,113,2.2,91,0.5,8,0.5
bot|Papas fritas sabor queso|487|6.5|55.9|31.1|3.8|250|papasbolsa|42|||lx|gs|5.5,4,545,1186,32,1.4,58,62,20,0
bot|Papas adobadas|487|6.5|55.9|31.1|3.8|250|papasbolsa|42|||x|gls|5.5,4,545,1186,32,1.4,58,62,20,0
bot|Papas con crema y especias|487|6.5|55.9|31.1|3.8|250|papasbolsa|42|||lx|gs|5.5,4,545,1186,32,1.4,58,62,20,0
bot|Papas de bolsa horneadas|469|5|71.4|18.2|4.8|250|papasbolsa|30|||x|gls|5,2.6,536,721,125,0.8,43,0,0,0
bot|Papas apiladas de tubo|543|4.6|55.2|35.2|2.9|250|papasbolsa|40|||x|gl|0.8,8.6,643,635,17,0.8,40,1.2,0,0
bot|Frituras de maíz con queso|567|5.5|54.5|36.5|0.8|250|totopos|40|||lx|gs|3.6,3.7,928,180,53,1.7,18,0.1,13,0.2
bot|Totopos sabor queso|519|7.4|60.8|27.4|5.1|250|totopos|42|||lx|gs|2.6,3.9,691,223,137,1.2,75,0.4,6,0
bot|Frituras de maíz saladas|535|6.1|56.8|33.1|4|250|totopos|40|||x|gl|0.3,4.3,817,143,137,1.2,71,0,3,0
bot|Chips de plátano macho|531|2.3|63.8|29.6|3.5|250|papasbolsa|40|||x||0.9,8.3,202,786,9,1,71,32,69,0
bot|Chips de camote|529|2.9|56.5|32.2|8.8|250|papasbolsa|30|||x||8.8,2.9,227,920,59,2.1,65,0,1178,0
bot|Chips multigrano|491|8|67.3|21.1|8.8|250|totopos|40|||gx|l|7.2,2.2,423,232,20,1.7,76,0,3,0
bot|Maíz tostado|446|8.5|71.9|15.6|6.9|250|totopos|30|||x|g|0.6,2.4,564,278,9,1.7,113,0,0,0
bot|Pretzels|384|10|80.4|2.9|3.4|250|galletasalada|30|||gx|s|2.2,0.4,1120,223,27,4.6,29,2.1,0,0
bot|Pretzel suave|345|8|69.4|4|1.7|250|bolillo||115|pretzel|gx|ls|0.2,1.3,775,86,23,3.8,21,0,8,0
bot|Mezcla de botanas|504|6.9|63.1|25.8|3.1|250|cacahuate|40|||gx|clns|1.9,3,729,180,80,2.1,48,0.4,5,0.1
bot|Galletas saladas con mantequilla|510|6.6|61.3|26.4|2.3|250|galletasalada||3.3|galleta|gx|ls|8.2,5.6,726,118,120,4,18,0,0,0
bot|Galletas saladas con queso|489|10.9|59.4|22.7|2.3|250|galletasalada|30|||glx|s|4.5,5.3,973,156,136,4.9,25,0,17,0.3
bot|Galletas integrales saladas|441|8.9|70.1|15.3|8.6|250|galletasalada||4|galleta|gx|ls|8.3,2.6,750,314,64,3,91,0,0,0
bot|Palitos de pan|412|12|68.4|9.5|3|250|pantostado||10|palito|gx|jl|1.3,1.4,713,124,22,4.3,32,0,0,0
bot|Crutones|465|10.8|63.5|18.3|5|250|pantostado|15|||gx|ls|4.4,5.2,1333,181,96,2.8,42,0,7,0.1
bot|Chips de pita|457|11.8|68.3|15.2|3.8|250|pita|30|||gx|j|4.8,1.3,854,129,17,4.6,37,0,0,0
bot|Chocolate con leche|535|7.7|59.4|29.7|3.4|250|chocolate|40|||lsx|cgn|52,18.5,79,372,189,2.4,63,0,59,0.8
bot|Chocolate blanco|539|5.9|59.2|32.1|0.2|250|chocolate|40|||lsx|cn|59,19.4,90,286,199,0.2,12,0.5,9,0.6
bot|Chocolate con almendras|545|11|51.8|33.7|4.4|250|chocolate|40|||lnsx|c|42,16.4,64,424,163,2.2,86,0,47,0.6
bot|Chocolate relleno de caramelo|474|6.4|66.4|21|2|250|chocolate|45|||lsx|cghn|57,12.1,145,309,169,1.5,45,0.2,40,0.6
bot|Chocolate con galleta|510|5.7|64.7|25.4|1|250|chocolate|42|||glsx|cn|48,18.5,126,208,116,0.9,32,0.3,22,0.4
bot|Chocolate con cacahuate y turrón|483|6.5|63.2|22.7|2.2|250|chocolate|52|||chlsx|gn|52,10.6,234,286,70,0.7,58,0.2,23,0.1
bot|Chocolate con crema de cacahuate|487|7.8|64.1|24.7|2.8|250|chocolate|42|||clsx|gn|47,10.1,294,282,57,1,55,0.2,8,0.1
bot|Chocolate con coco|500|5.4|56.9|27.8|4.1|250|chocolate|45|||lsx|cgn|44,19.7,138,342,33,2.2,65,0.4,0,0
bot|Confitados de chocolate|492|4.3|71.2|21.1|2.8|250|chocolate|45|||lsx|cn|64,13.1,61,261,105,1.1,44,0.5,56,0.5
bot|Confitados de chocolate con cacahuate|506|11|60.2|25.5|3.4|250|chocolate|49|||clsx|n|52,13.3,122,353,86,0.8,78,0,11,0.2
bot|Cacahuates con chocolate|556|14.3|44.1|37.7|5.4|250|chocolate|40|||clsx|n|33,14.2,50,477,137,2,109,0,35,0.5
bot|Almendras con chocolate|560|13|44|38.8|6.4|250|chocolate|40|||lnsx|c|33,12.7,49,508,221,2.9,149,0,35,0.5
bot|Palanqueta de cacahuate|486|7.6|71.2|19|2.5|250|barragranola||35|palanqueta|cx|ls|51,4.1,445,168,27,1.2,42,0,39,0
bot|Gomitas|396|0|98.9|0|0.1|250|gelatina|40|||ox|g|59,0,44,5,3,0.4,1,0,0,0
bot|Malvavisco|318|1.8|81.3|0.2|0.1|250|helado||7|malvavisco|ox||58,0.1,80,5,3,0.2,2,0,0,0
bot|Caramelo macizo|394|0|98|0.2|0|250|miel||6|caramelo|x|l|63,0,38,5,3,0.3,3,0,0,0
bot|Paleta de caramelo|394|0|98|0.2|0|250|miel||12|paleta|x|l|63,0,38,5,3,0.3,3,0,0,0
bot|Caramelo suave de leche|384|3.1|82.4|5.7|0|250|cajeta||10|caramelo|lx|s|61,1.7,144,165,87,0.5,20,0.2,6,0.1
bot|Algodón de azúcar|401|0|99.6|0.3|0|250|azucar|30|||x||100,0,1,2,1,0.1,0,0,0,0
bot|Lámina de fruta|371|0.1|85.8|3|0|250|ate||21|lámina|x||49,0.7,317,294,32,1,20,120,6,0
bot|Turrón con nuez|444|8.4|72.6|13.3|3.6|250|barragranola|30|||hnx|c|43,3.2,132,415,63,1.2,61,0.2,0,0
bot|Barra de proteína|386|22.4|55.2|9.9|4.7|250|barragranola||50|barra|lsx|cghn|29,3,320,331,284,5.1,114,104,526,2.8
bot|Barra de granola con chocolate|480|7.5|65|20.4|3.2|250|barragranola||35|barra|glnsx|c|38,8.7,269,231,65,1.2,55,0.3,4,0.1
bot|Barra de arroz inflado|417|3.4|80.5|9|0|250|barragranola||22|barra|ox|gls|19.4,1.4,351,39,3,2.2,13,0,270,0
bot|Barra de avena|389|6.7|75.5|6.7|4.6|250|barragranola||35|barra|gx|clns|32,1.3,367,238,333,6,69,0.9,236,0.1
cer|Cereal de maíz azucarado|375|4.8|84.7|1.3|2.6|120|hojuelas|35|||dx|g|33,0.1,516,96,3,9.9,21,0,7,0.9
cer|Cereal de chocolate|388|5.4|81|5|5|120|hojuelas|35|||dx|gls|34,0.7,425,152,169,10.3,44,23,5,0.9
cer|Arroz inflado|358|7|79.8|1.2|0.4|120|hojuelas|30|||dx|g|9.8,0.3,505,67,8,27,21,0,0,1.8
cer|Arroz inflado con chocolate|380|5.4|81.9|4.2|1.4|120|hojuelas|35|||dx|gls|36,0.7,547,89,10,9.6,28,0,0,0.9
cer|Aritos de avena|374|12.4|67.9|6.2|10.5|120|hojuelas|30|||dgx||4.9,1,506,342,368,31,130,23,0,0.9
cer|Aritos de avena con miel|385|8.6|76|5.4|7.6|120|hojuelas|35|||degx|n|32,0.8,580,238,353,11.7,90,23,0,0.9
cer|Aritos de fruta|383|5.1|82.2|3.2|5.4|120|hojuelas|35|||dgx|s|32,0.8,504,94,5,9.7,21,23,6,0.9
cer|Cereal de canela|414|5.9|75.2|9.9|5.1|120|hojuelas|35|||dgx|s|30,0.7,539,71,327,9.4,18,23,0,0.9
cer|Hojuelas de salvado|361|9.7|75|2.4|20.5|120|hojuelas|35|||dgx||15.3,0.2,585,121,19,28,29,23,0,1.8
cer|Trigo integral en almohaditas|358|11.9|73.9|1.7|13|120|hojuelas|45|||dgx||0.3,0.2,2,148,22,1.2,36,0,0,0
beb|Capuchino|27|1.7|2.8|1|0|40|cafeleche|240|||lx||2.5,0.6,23,100,65,0,20,0.1,42,0.2
beb|Latte|43|2.8|4.4|1.6|0|40|cafeleche|350|||lx||4.1,0.9,35,152,105,0,23,0.2,69,0.4
beb|Latte de sabor|55|2.7|7.5|1.6|0|40|cafeleche|350|||lx||7.2,0.9,34,147,102,0,23,0.2,67,0.3
beb|Latte helado|27|1.8|2.8|1|0|40|cafeleche|350|||lx||2.5,0.6,23,102,66,0,20,0.1,43,0.3
beb|Café mocha|64|2.6|10.2|1.5|0|40|cafeleche|350|||lx||9.3,0.9,46,149,96,0,25,0.2,63,0.3
beb|Frappé de café|68|1.6|13.4|0.9|0|40|cafeleche|400|||lx|s|13.2,0.5,21,91,59,0,18,0.1,38,0.2
beb|Frappé de café con crema batida|83|1.6|12.9|2.8|0|40|cafeleche|420|||lx|s|12.6,1.6,21,91,59,0,18,0.1,53,0.2
beb|Frappé moka|66|1.5|13.1|0.9|0|40|lechechocolate|400|||lx|s|12.2,0.5,34,99,57,0,21,0.1,37,0.2
beb|Espresso|9|0.1|1.7|0.2|0|40|cafe|30|||dx||0,0.1,14,115,2,0.1,80,0.2,0,0
beb|Café con azúcar|16|0.1|4|0|0|40|cafe|240|||dx||3.4,0,4,29,4,0,4,0,0,0
beb|Café helado con leche y azúcar|31|0.3|4.9|1.1|0|40|cafeleche|350|||lx||5,0.6,6,42,7,0,3,0,7,0
beb|Té chai con leche|51|1.6|9|1.1|0.1|40|cafeleche|240|||lx||8.7,0.6,20,91,60,0,7,0,27,0.3
beb|Té helado embotellado|45|0|10.8|0.2|0|40|te|500|||x||9.5,0,3,14,4,0,1,0,0,0
beb|Té verde embotellado|27|0|6.2|0.2|0|40|te|500|||x||5.3,0,21,12,1,0,0,0,0,0
beb|Té de burbujas con leche|55|0.4|10.4|1.4|0.1|40|cafeleche|450|||lx|s|3.5,0.8,9,17,15,0.1,1,0.1,12,0
beb|Kombucha|16|0.1|4|0|0|40|te|330|||x||4,0,2,4,0,0,0,0,0,0
beb|Champurrado|103|1.8|20.3|1.8|0.6|40|lechechocolate|250|||lx||17.2,1,30,89,59,0.3,10,0.4,13,0.1
beb|Atole de avena|83|1.7|15.5|1.6|0.2|40|bebidaavena|250|||glx||14,0.8,18,74,56,0.1,9,0,14,0.2
beb|Licuado de fruta con leche|75|2.3|13.2|1.5|0.6|40|p-licuado|350|||lx||11.5,0.8,25,179,83,0,14,10.7,37,0.3
beb|Smoothie de fruta sin leche|54|0.6|12.7|0.4|1.5|40|p-licuado|350|||x||8.8,0,2,171,27,0.2,12,23,2,0
beb|Malteada de chocolate|120|3.5|13.5|6.1|0.5|40|lechechocolate|350|||lx|s|12.6,3.7,52,187,118,0.3,18,0.3,64,0.5
beb|Malteada de comida rápida|168|3.2|19|8.7|0|40|horchata|400|||lx|s|11.7,5.3,100,153,104,0.4,12,0,,0.4
beb|Leche con fresa|86|3|11.8|3|0|40|leche|250|||lx||11.7,1.7,38,139,114,0,11,0,30,0.5
beb|Ponche de huevo sin alcohol|88|4.6|8.1|4.2|0|40|horchata|200|||hlx||8.1,2.6,54,165,130,0.2,19,1.5,59,0.5
beb|Limonada|46|0|12.1|0|0|40|limon|300|||x||11.7,0,6,10,2,0,2,3.1,0,0
beb|Néctar de mango|51|0.1|13.1|0.1|0.3|40|jugo|250|||x||12.4,0,5,24,17,0.4,3,15.2,35,0
beb|Néctar de durazno|49|0.1|11.6|0.6|0.1|40|jugo|250|||x||12.1,0,11,30,6,0.1,4,0,16,0
beb|Néctar de guayaba|48|0.3|13.3|0.1|1.2|40|jugo|250|||x||10.2,0,6,33,8,0.5,2,21,2,0
beb|Néctar de guanábana|59|0.1|14.9|0.2|0.1|40|horchata|250|||x||13.1,0,8,25,7,0.4,3,11.1,0,0
beb|Jugo de manzana|48|0.1|11.3|0.3|0.2|40|jugo|250|||x||10.1,0,5,97,7,0.1,5,39,0,0
beb|Jugo de uva|66|0.2|15.7|0.3|0.2|40|jamaica|250|||x||14.2,0,6,50,8,0.1,6,50,0,0
beb|Jugo de piña|53|0.4|12.9|0.1|0.2|40|jugo|250|||x||10,0,2,130,13,0.3,12,44,0,0
beb|Jugo de toronja|39|0.5|9.2|0.1|0.1|40|jugo|250|||x||9.1,0,1,162,9,0.2,12,38,1,0
beb|Jugo de zanahoria|40|1|9.3|0.2|0.8|40|jugo|250|||x||3.9,0,66,292,24,0.5,14,8.5,956,0
beb|Jugo de verduras|22|0.9|3.9|0.3|0.5|40|jamaica|250|||x||2.8,0.1,169,185,14,0.3,11,54,35,0
beb|Bebida de jugo con azúcar|46|0.1|11.4|0.1|0.1|40|jugo|200|||x||10.7,0,8,122,3,0.2,5,25,5,0
beb|Refresco de sabor|40|0.1|10.1|0|0|40|jugo|355|||x||9,0,9,1,2,0.1,1,0,0,0
beb|Refresco de jengibre|34|0|8.8|0|0|40|agave|355|||x||8.9,0,7,1,3,0.2,1,0,0,0
beb|Bebida energética|43|0.5|10.2|0|0|40|deportiva|250|||x||10.2,0,39,3,6,0.1,19,0,0,2
beb|Suero oral con electrolitos|10|0|2.5|0|0|40|deportiva|500|||x||2.5,0,101,77,10,0,1,0,0,0
beb|Cerveza ligera|29|0.2|1.6|0|0|40|cerveza|355|||gx||0.1,0,4,21,4,0,5,0,0,0
beb|Michelada|33|0.7|4.1|0.2|0.2|40|cerveza|400|||gx|mps|1.4,0,137,119,8,0.2,8,25,12,0
beb|Vino tinto|85|0.1|2.6|0|0|40|jamaica||150|copa|x||0.6,0,4,127,8,0.5,12,0,0,0
beb|Vino blanco|82|0.1|2.6|0|0|40|agave||150|copa|x||1,0,5,71,9,0.3,10,0,0,0
beb|Vino espumoso|75|0.1|2.3|0|0|40|agave||120|copa|x||1,0,5,74,9,0.3,10,0,0,0
beb|Sangría|85|0|7.2|0|0|40|jamaica|200|||x||6.1,0,10,68,6,0.2,7,0.3,0,0
beb|Tequila|231|0|0|0|0|40|agave||42|caballito|x||0,0,1,2,0,0,0,0,0,0
beb|Ron|231|0|0|0|0|40|cafe||42|medida|x||0,0,1,2,0,0,0,0,0,0
beb|Whisky|231|0|0|0|0|40|te||42|medida|x|g|0,0,1,2,0,0,0,0,0,0
beb|Vodka|231|0|0|0|0|40|aguacoco||42|medida|x|g|0,0,1,2,0,0,0,0,0,0
beb|Margarita|122|0.1|16.1|0.1|0|40|limon|200|||x||16.1,0,204,22,2,0.1,1,2,0,0
beb|Piña colada|151|0.4|19.5|2.1|0.1|40|horchata|250|||x|l|17.6,2,6,90,8,0.2,9,5.9,0,0
beb|Mojito|61|0.1|2.5|0|0.2|40|limon|300|||x||1.8,0,15,19,7,0.1,2,2.4,7,0
beb|Cuba libre|89|0|7.8|0.2|0|40|cola|300|||x||7.5,0,3,4,1,0,0,0,0,0
beb|Sidra de manzana con alcohol|56|0|5.9|0|0|40|cerveza|330|||x||5.9,0,4,54,4,0.1,3,2.3,1,0
ext|Salsa Alfredo|150|2.1|1.8|15|0|120|crema|60|||lx|g|0.9,8.5,552,39,66,0,4,0.2,137,0.1
ext|Salsa pesto|580|8.6|5.7|59.2|1|120|salsaverde||15|cucharada|lnx||0.7,10.3,988,199,207,1.9,61,3.6,91,0.2
ext|Salsa bechamel|144|3.8|9.2|10.2|0.2|120|crema|60|||glx||4.6,4.7,323,157,121,0.3,13,0.1,138,0.4
ext|Salsa gravy|53|3.8|4.8|2.4|0.4|120|molepasta|60|||gox|l|0.2,1.2,633,81,6,0.7,2,0,1,0.1
ext|Salsa agridulce|154|0.3|38.2|0|0.1|120|catsup||17|cucharada|x|gs|18.8,0,539,99,10,0.2,8,8.7,1,0
ext|Salsa búfalo|11|1.2|0.8|0.7|0.6|120|picante||16|cucharada|x|l|0.1,0.1,2917,120,14,1.1,11,4.2,77,0
ext|Salsa inglesa|77|0|19.2|0|0|120|salsasoya||17|cucharada|px|gs|10,0,1300,800,107,5.3,13,13,5,0
ext|Dip de queso|163|3.1|7.9|13.3|0.3|120|amarillo|50|||lx|g|0.3,3.1,656,27,71,0.6,6,0,19,0.1
ext|Aderezo César|542|2.2|3.3|57.9|0.5|120|ranch||15|cucharada|hlpx|g|2.8,8.8,1209,29,48,1.1,2,0.3,9,0
ext|Aderezo mil islas|379|1.1|14.6|35.1|0.8|120|ranch||16|cucharada|hx||15.2,5.1,962,107,17,1.2,8,0,14,0
ext|Aderezo de miel y mostaza|464|0.9|23.3|40.8|0.4|120|mostaza||16|cucharada|ehx||15.8,5,512,20,12,0.3,5,0.2,12,0.1
ext|Aderezo italiano|240|0.4|12.1|21.1|0|120|vinagre||15|cucharada|x|l|10.8,2.9,993,84,13,0.3,5,0.4,2,0
ext|Aderezo de queso azul|484|1.4|4.8|51.1|0.4|120|ranch||15|cucharada|hlx||3.5,8.3,642,88,37,0.1,8,0.7,14,0.3
ext|Crema batida|346|1.9|9.5|33.5|0|120|crema||5|cucharada|lx||8.6,19.2,20,91,57,0,6,0.6,308,0
ext|Jarabe para hot cakes|265|0|69.6|0.1|0|120|agave||20|cucharada|x||42,0,61,6,5,0.1,2,0,0,0
ext|Jarabe de chocolate|269|0|67.2|0|0|120|cacao||19|cucharada|x|l|60,0,150,122,0,0,40,0,0,0
ext|Tzatziki|91|5.2|4.1|6|0.2|120|yogur||15|cucharada|lx||2.5,1.9,307,150,70,0,10,1.8,23,0.4
lac|Queso suizo|393|27|1.4|31|0|260|manchego||28|rebanada|lx||0,18.2,185,71,890,0.1,33,0,292,3
lac|Queso gouda|356|24.9|2.2|27.4|0|260|manchego||28|rebanada|lx||2.2,17.6,819,121,700,0.2,29,0,165,1.5
lac|Queso feta|273|19.7|5.6|19.1|0|260|fresco|30|||lx||1.6,11.2,1034,105,371,0.1,18,0,147,1.7
lac|Queso azul|353|21.4|2.3|28.7|0|260|cotija|30|||lx||0.5,18.7,1146,256,528,0.3,23,0,198,1.2
lac|Queso provolone|357|23.5|2.5|28.1|0|260|manchego||28|rebanada|lx||0.6,16.2,601,95,749,0,30,0,200,1.5
lac|Queso brie|334|20.8|0.5|27.7|0|260|cabra|30|||lx||0.5,17.4,629,152,184,0.5,20,0,174,1.6
mex|Menudo|74|8.6|4.1|2.6|0|180|pozole|450|||ox||,1,411,81,22,0.7,10,,0,0.5
mex|Caldo de res con verduras|71|5.9|4|3.4|0.8|180|caldo|450|||ox||1.1,1.3,294,183,14,0.7,13,6.8,33,0.5
mex|Sopa de fideo aguada|95|2.5|13.7|3.3|1.1|180|p-sopafideo|300|||gox|h|1.2,0.5,267,89,8,0.8,11,1.9,4,0
mex|Sopa de tortilla|102|4.2|12.6|4.2|1.3|180|p-sopatortilla|350|||ox|l|0.9,0.7,257,129,24,0.4,21,3.7,28,0
mex|Huevos rancheros|121|6.7|8.9|6.7|1.7|180|p-rancheros|220|||hx||2.3,1.7,418,217,44,1.1,21,1,90,0.4
mex|Bacalao a la vizcaína|190|9.2|11.1|12.2|1.9|180|p-guisorojo|200|||px||1.9,1.9,300,408,23,0.9,27,11.8,12,0.3
mex|Tamal de elote|185|3.5|26.7|7.2|3.2|180|tamalrajas||130|tamal|lx||7.4,2.6,277,186,24,0.5,29,0.2,2,0
mex|Tamal de puerco|174|7.4|15.8|9|2.4|180|tamalpollo||140|tamal|kox||0.5,2.7,473,152,75,0.9,26,16.4,12,0.1
mex|Tamal de queso|216|9|18|12|2.2|180|tamalrajas||140|tamal|lx||1.2,4,503,176,111,0.9,30,,124,0.3
mex|Tamal dulce|259|2.2|35.6|12.6|2.3|180|tamalrajas||120|tamal|x|l|15.4,3,265,73,49,1.4,25,0,0,0
mex|Enchiladas de queso|273|11.2|15.5|18.5|1.9|180|p-entomatadas|250|||lx||2.6,8.4,528,140,314,0.7,29,,205,0.9
mex|Quesadilla de harina con pollo|294|15.1|24|15.3|1.7|180|quesadilla||180|quesadilla|glox|s|1.9,6.2,745,183,269,1.8,25,0.1,72,0.2
mex|Moros con cristianos|160|6|24.4|4.3|5|180|p-arrozfrito|200|||x||0.2,0.6,228,212,19,1.6,44,0,0,0
mex|Empanada de carne|333|12.1|27.5|19.2|1.6|180|p-dorados||100|empanada|gox|hl|2.1,6.9,459,187,50,2,18,1.3,12,0.8
mex|Empanada de pollo|309|12.6|27.5|16.5|1.6|180|p-dorados||100|empanada|gox|hl|2.1,5.6,460,185,46,1.5,20,1.3,14,0.1
mex|Frijoles refritos de restaurante|156|6.9|16.8|6.8|8|180|refritos|120|||x|l|0.8,1.8,376,402,57,1.6,44,0,11,0.1
mex|Arroz rojo de restaurante|185|3.3|31.2|5.3|1.2|180|arrozrojo|150|||x||1.3,1,528,116,20,1.1,13,0.1,6,0.1
mex|Camarones empanizados|308|7.8|28|18.9|0.7|180|nuggets|150|||gmx|hlp|0.1,3.8,897,82,29,0.9,16,0,32,0.5
hue|Huevo estrellado|192|11.6|0.9|15.8|0|60|huevo||46|huevo|dhx||0.2,3.9,228,123,45,1.6,10,0,168,0.8
hue|Huevo revuelto con aceite|192|11.6|0.9|15.8|0|60|p-revuelto|110|||dhx||0.2,3.9,228,123,45,1.6,10,0,168,0.8
cer|Fideos de arroz cocidos|107|1.8|23.9|0.2|1|70|fideo|150|||x||0,0,250,4,4,0.1,3,0,0,0|0.4
cer|Fideos soba cocidos|99|5.1|21.4|0.1|0|160|pastaintegral|150|||gx||,0,60,35,4,0.5,9,0,0,0|0.4
cer|Fideos de huevo cocidos|138|4.5|25.2|2.1|1.2|60|fideo|150|||ghx||0.4,0.4,5,38,12,1.5,21,0,6,0.1|0.45
cer|Cebada perla cocida|123|2.3|28.2|0.4|3.8|60|bulgur|150|||gx||0.3,0.1,3,93,11,1.3,22,0,0,0|0.35
cer|Mijo cocido|119|3.5|23.7|1|1.3|70|cuscus|150|||x||0.1,0.2,2,62,3,0.6,44,0,0,0|0.35
cer|Arroz salvaje cocido|101|4|21.3|0.3|1.8|200|arrozintegral|150|||x||0.7,0,3,101,3,0.6,32,0,0,0|0.35
leg|Chícharo partido cocido|117|8.3|21|0.4|8.2|45|chicharo|150|||x||2.9,0.1,233,360,14,1.3,36,0.4,0,0|0.4
pan|Baguette|272|10.8|51.9|2.4|2.2|80|bolillo||60|trozo|gx|ls|4.6,0.5,602,117,52,3.9,32,0,0,0
pan|Pan de centeno|259|8.5|48.3|3.3|5.8|110|panintegral||32|rebanada|gx|ls|3.9,0.6,570,166,73,2.8,40,0.4,0,0
pan|Pan de masa madre|272|10.8|51.9|2.4|2.2|130|panblanco||45|rebanada|gx||4.6,0.5,602,117,52,3.9,32,0,0,0
pan|Focaccia|249|8.8|35.8|7.9|1.8|150|pita||60|pieza|gx|l|1.8,0.9,561,114,35,3.2,20,0,0,0
pan|Muffin inglés|227|8.9|44.2|1.7|3.5|110|panhamburguesa||58|pieza|gx|ls|3.5,0.7,425,109,163,4,24,1.8,0,0
res|Molida de cordero cocida|281|24.6|0|19.5|0|280|molidares|120|||x||0,8.1,388,336,22,1.8,24,0,0,2.6|1.4
res|Chuleta de cordero cocida|264|27.4|0|16.3|0|380|chuleta|120|||x||0,6.6,387,349,20,1.9,26,0,0,2.5|1.6
res|Ternera cocida|158|29.5|0.1|4.4|0|400|bistec|120|||x||0,1.7,391,237,13,0.8,33,0,0,2.9|1.4
res|Conejo cocido|173|33|0|3.5|0|260|pierna|120|||x||0,1.1,45,343,18,4.8,31,0,0,6.5|1.6
res|Salchicha italiana cocida|317|18.2|2.2|26.2|0|220|chorizo||75|pieza|kx|gl|1.5,9.2,766,310,12,1.3,19,0,22,1.1|1.3
res|Salchicha bratwurst cocida|333|13.7|2.9|29.2|0|240|salchicha||85|pieza|kx|gl|0,10,846,348,28,0.5,21,0,2,0.7|1.2
res|Pepperoni|504|19.3|1.2|46.3|0|280|salami|30|||kx|gls|0,17.7,1582,274,19,1.3,18,0,0,1.3
res|Jamón serrano|195|27.8|0.3|8.3|0|600|jamon||15|rebanada|kx||0,2.8,2695,510,10,1.1,25,0,0,0.9
res|Pastrami|147|21.8|0.4|5.8|0|380|cecina|60|||x|gs|0.1,2.7,1078,210,10,2.2,17,0.3,2,1.9
ave|Pato cocido sin piel|200|23.4|0|11.2|0|350|muslo|120|||x||0,3.9,227,251,12,2.7,20,0,23,0.4|1.7
mar|Bacalao cocido|105|22.8|0|0.9|0|350|blanco|120|||px||0,0.2,78,244,14,0.5,42,1,14,1.1|1.3
mar|Mejillones cocidos|172|23.8|7.4|4.5|0|160|ostion|100|||mx||,0.8,369,268,33,6.7,37,13.6,91,24|2.8
mar|Almejas cocidas|109|18.6|4.5|1.2|0|150|ostion|100|||mx||0,0.2,71,58,49,2,24,0,108,12.1|3
mar|Callo de hacha cocido|87|15.2|4|0.6|0|500|calamar|100|||mx||0,0.2,301,259,8,0.5,28,0,1,1.5|1.4
mar|Anchoas|210|28.9|0|9.7|0|700|sardina|15|||pxy||0,2.2,3668,544,232,4.6,69,0,12,0.9
mar|Salmón ahumado|117|18.3|0|4.3|0|900|salmon|60|||px||0,0.9,672,175,11,0.8,18,0,26,3.3
ver|Germen de soya|30|3|5.9|0.2|1.8|50|germen|80|||x|s|4.1,0,6,149,13,0.9,21,13.2,1,0
ver|Bok choy|20|1|3.5|0.2|1.3|70|acelga|100|||x||,,14.3,228,62,0.4,13.6,30,,|1.2
ver|Chícharo chino|42|2.8|7.6|0.2|2.6|90|ejote|80|||x||4,0,4,200,43,2.1,24,60,54,0|1.1
ver|Nabo|28|0.9|6.4|0.1|1.8|35|rabano|100|||x||3.8,0,67,191,30,0.3,11,21,0,0|1.2
ver|Hinojo|31|1.2|7.3|0.2|3.1|90|poro|80|||x||3.9,0.1,52,414,49,0.7,17,12,48,0|1.4
ver|Endivia|17|1.3|3.4|0.2|3.1|120|lechuga|60|||x||0.2,0,22,314,52,0.8,15,6.5,108,0|1.2
ver|Berros|11|2.3|1.3|0.1|0.5|90|arugula|40|||x||0.2,0,41,330,120,0.2,21,43,160,0|1.2
ver|Radicchio|23|1.4|4.5|0.3|0.9|140|colmorada|50|||x||0.6,0.1,22,302,19,0.6,13,8,1,0|1.2
ver|Kimchi|15|1.1|2.4|0.5|1.6|180|col|60|||x|mps|1.1,0.1,498,151,33,2.5,14,0,5,0
ver|Chucrut|40|0.9|4.2|2.5|2.8|110|col|60|||x||1.7,1.1,659,165,30,1.4,13,12.8,26,0|1.2
ver|Jitomate deshidratado|258|14.1|55.8|3|12.3|400|jitomate|15|||x||38,0.4,107,3427,110,9.1,194,39,44,0
ver|Alga nori|298|31.8|52.4|4|5.6|1800|espinaca|3|||x|mp|3,1.4,575,1244,372,25,482,5,14,0
ver|Albahaca fresca|22|3.2|2.7|0.6|1.6|250|espinaca|5|||xy||0.3,0,4,295,177,3.2,64,18,264,0|1.3
fru|Caqui|70|0.6|18.6|0.2|3.6|90|mandarina||168|pieza|x||12.5,0,1,161,8,0.1,9,7.5,81,0|1.2
fru|Clementina|53|0.8|13.3|0.3|1.8|45|mandarina||74|pieza|dx||10.6,0,2,166,37,0.1,12,27,34,0|1.35
fru|Grosella|56|1.4|13.8|0.2|4.3|300|cereza|100|||x||7.4,0,1,275,33,1,13,41,2,0|1.05
gra|Aceite de ajonjolí|884|0|0|100|0|300|aceitevegetal||13.5|cucharada|jxy||0,14.2,0,0,0,0,0,0,0,0
gra|Nuez de macadamia|716|7.8|12.8|76.1|8|700|avellana|28|||nx|c|4.1,11.9,353,363,70,2.6,118,0.7,0,0
gra|Piñones|673|13.7|13.1|68.4|3.7|900|pistache|15|||nx|c|3.6,4.9,2,597,16,5.5,251,0.8,1,0
gra|Tahini|697|19.7|14.2|62.4|8.4|280|hummus||15|cucharada|jx||0.5,9,64,408,116,7,357,0,3,0
gra|Aceituna negra|116|0.8|6|10.9|1.6|130|aceituna|30|||x||0,2.3,735,8,88,6.3,4,0.9,17,0|1.3
ext|Miso|198|12.8|25.4|6|5.4|250|molepasta||17|cucharada|sx|g|6.2,1,3728,210,57,2.5,48,0,4,0.1
ext|Salsa hoisin|220|3.3|44.1|3.4|2.8|180|bbq||16|cucharada|gsx|j|27,0.6,1615,119,32,1,24,0.4,0,0
ext|Salsa de ostión|51|1.4|10.9|0.3|0.3|150|salsasoya||18|cucharada|gmsx||0,0,2733,54,32,0.2,4,0.1,0,0.4
ext|Salsa de pescado|35|5.1|3.6|0|0|150|salsasoya||18|cucharada|px||3.6,0,7851,288,43,0.8,175,0.5,4,0.5
ext|Salsa teriyaki|89|5.9|15.6|0|0.1|130|salsasoya||18|cucharada|gsx||14.1,0,3833,225,25,1.7,61,0,0,0
ext|Salsa sriracha|93|1.9|19.2|0.9|2.2|180|picante||6.5|cucharadita|x||15.1,,2124,321,18,1.6,16,27,129,
lac|Queso cheddar|409|23.3|2.4|34|0|260|amarillo||28|rebanada|lx||0.3,19.2,654,77,707,0.2,27,0,316,1.1
lac|Queso gruyere|413|29.8|0.4|32.3|0|480|manchego||28|rebanada|lx||0.4,18.9,714,81,1011,0.2,36,0,271,1.6
lac|Crema para batir|343|2|3.8|35.6|0|110|crema||15|cucharada|lx||2.9,20,21,97,61,0,6,0.6,327,0
cas|Pollo guisado con verduras|84|9.2|6.3|2.3|1.3|170|caldo|350|||ox|g|1.6,0.6,309,251,14,0.5,18,7,132,0.1
cas|Puré de papa con gravy|120|1.8|14.5|6.3|0.9|170|pure|220|||glx||1.7,2.9,373,261,22,0.2,17,7.7,56,0
cas|Papas gratinadas|168|7.1|13.5|9.6|0.8|170|pure|200|||lx|g|2.1,5.2,322,251,191,0.3,22,6.3,100,0.2
cas|Papas doradas en sartén|185|2|18.8|11.5|1.6|170|papa|150|||x||1.3,1.6,279,407,9,0.7,23,9.8,0,0
cas|Bolitas de papa fritas|237|1.9|24.4|15.5|2.3|170|papasfritas|100|||x|gls|0.3,2.3,421,243,13,0.5,16,6.4,0,0
cas|Arroz con chícharos|133|3.2|24|2.4|1.4|170|p-arrozfrito|180|||x||1.1,0.4,197,52,13,1.2,14,2.4,26,0
cas|Arroz con elote|134|2.6|25.2|2.5|0.9|170|p-arrozfrito|180|||x||0.8,0.4,178,84,8,1,16,0.9,3,0
cas|Arroz pilaf|137|3.3|24.1|3|0.4|170|arroz|180|||x|gls|0.5,0.4,414,56,29,0.7,11,1,1,0
cas|Arroz con lentejas|150|5.5|21.4|4.8|4.1|170|p-lentejas|220|||x||1.3,0.7,189,207,17,2.2,23,1.3,1,0
cas|Arroz con coco|267|3.6|26.6|17.2|1.9|170|arroz|150|||x||3.3,15.2,182,219,19,2.3,33,1.3,0,0
cas|Frijoles dulces al horno|105|4.5|21.6|0.9|4.4|170|frijolbayo|150|||x||8.2,0.2,391,231,39,1.4,30,0,1,0
cas|Ejotes gratinados|56|2|7.1|2.2|1.9|170|ejote|150|||glx|s|2,0.5,316,203,42,0.4,18,5.8,26,0
cas|Brócoli con arroz y queso|107|4.1|15.1|3.6|1.9|170|brocoli|200|||glx|s|1.2,1.7,188,103,72,0.9,14,19.8,50,0.1
cas|Calabacita gratinada|92|3.7|9.3|4.7|1.2|170|calabacita|180|||glx||2.8,2.4,172,249,82,0.8,23,13.9,36,0.1
cas|Espinacas gratinadas|130|7.1|9.9|7.6|2.8|170|espinaca|180|||ghlx||1,3.9,311,247,235,1.7,62,1.1,427,0.2
cas|Champiñones rellenos|288|10.7|27.7|15|3|170|champinon||24|pieza|glx|hs|4,4.1,638,434,147,1.8,27,4.4,112,0.3
cas|Champiñones empanizados|222|4.6|21.9|12.9|1.6|170|champinon|100|||gx|hls|1.3,1.8,317,217,27,1.6,13,0.8,5,0.1
cas|Coliflor empanizada|218|4|21.9|12.9|1.6|170|coliflor|120|||gx|hls|1.1,1.8,326,159,33,1.7,14,16.1,5,0
cas|Berenjena empanizada|218|3.7|22.3|12.8|2|170|berenjena|120|||gx|hls|1.8,1.8,315,135,28,1.6,14,0.8,5,0
cas|Ensalada de espinaca con huevo y tocino|84|7|2.1|5.1|1.2|170|p-ensalada|180|||hkox||0.5,1.5,220,480,60,1.2,71,19.1,236,0.3
cas|Ensalada de zanahoria con pasas|212|1.3|17.6|15.7|2.6|170|zanahoria|120|||hx|s|12,2.5,189,283,30,0.4,13,6.1,521,0
cas|Ensalada de pepino con aderezo|120|0.5|6.2|10|0.5|170|pepino|150|||x|l|4.8,1.3,207,123,13,0.1,8,2.4,3,0
cas|Ensalada de pollo con huevo|228|13.8|2.7|18.1|0.4|170|p-ensalada|150|||hox|s|2,3.2,453,200,22,0.5,14,0.7,27,0.3
cas|Bistec con salsa gravy|156|21.6|1.6|7.1|0|170|bistec|200|||gox|l|0.1,2.6,360,188,8,1.8,15,0,0,1.2
cas|Bistec con champiñones|163|22|1.8|7.5|0.1|170|bistec|220|||lox|g|0.6,2.7,355,204,20,1.8,16,0,6,1.2
cas|Cerdo con salsa de champiñones|167|20.6|1.8|8|0.1|170|lomo|220|||klox|g|0.6,2.8,351,324,28,0.8,21,0.4,8,0.5
cas|Pescado en salsa de tomate|80|16.3|1.6|0.7|0.4|170|p-guisorojo|220|||px||1.1,0.1,350,259,14,0.6,34,2.7,16,0.7
cas|Palitos de pescado|277|11|21.7|16.2|1.5|170|pescadoempanizado||28|palito|gpx|hls|1.6,3.7,402,185,16,0.8,25,0,4,1
cas|Sopa de verduras|27|0.8|5.1|0.5|1|170|caldo|350|||x||1.3,0.1,243,154,12,0.2,11,8.9,36,0
cas|Sopa de verduras con carne|44|3.4|4|1.6|0.8|170|caldo|350|||ox||1.1,0.5,249,152,12,0.3,11,6.8,33,0.1
cas|Sopa de tomate|19|0.7|3.6|0.4|0.9|170|salsaroja|300|||x|gl|2,0.1,244,169,11,0.4,9,5.9,36,0
cas|Sopa de lentejas|60|3.8|10.2|0.7|3.7|170|p-lentejas|350|||x||1.7,0.1,244,203,17,1.4,18,2,52,0
cas|Sopa de frijol|67|3.8|11.6|0.8|4|170|p-lentejas|350|||x||1.1,0.1,244,197,20,0.9,31,1.4,52,0
cas|Sopa de cebada|58|3.3|6.7|2.1|1.1|170|p-lentejas|350|||gox||0.8,0.7,247,117,11,0.5,11,3.7,27,0.2
cas|Sopa de chícharo partido|61|3.6|10.6|0.7|3.8|170|p-crema|350|||x||2.2,0.1,244,200,15,0.6,18,1.6,52,0
cas|Crema de verduras|78|1.4|7.8|4.7|1.1|170|p-crema|300|||lx|g|1.7,2.5,245,170,19,0.4,13,9,75,0
cas|Quiche de queso|365|11.9|13.7|29.2|0.8|170|pizza||150|rebanada|ghlx||2.2,14.9,361,117,267,1,17,0.5,239,0.6
mun|Pollo cacciatore|174|13.2|6.9|10.6|1.1|220|p-guisorojo|250|||ox||1.6,2.6,664,290,42,1,21,5.4,18,0.2
mun|Pollo Kiev|280|21.3|5.5|19.2|0.1|220|milanesa||200|pieza|ghlox||0.1,7.4,644,257,43,0.7,24,0,83,0.3
mun|Pollo fricasé|121|10.7|3.5|7.2|0.1|220|p-curry|250|||gox|l|0.3,2,418,119,9,0.6,10,0,3,0.1
mun|Pollo tetrazzini|119|12|7|4.8|0.5|220|p-pastacrema|300|||glox||0.2,1.7,386,129,18,0.4,14,0,22,0.1
mun|Res bourguignon|148|18.5|4.2|6|0.8|220|p-guisorojo|250|||ox|g|1.4,1.8,369,368,20,1.8,23,2,1,1.3
mun|Lomo Wellington|368|19.2|10.3|27.4|0.4|220|bistec||200|rebanada|glox|hs|0.1,9.6,182,274,9,3.4,21,0.6,15,2.1
mun|Ternera marsala|175|17.8|6.7|8.5|0.5|220|bistec|200|||gox|l|0.5,3.6,147,211,14,1.1,24,1.4,43,1.6
mun|Ternera a la parmesana|204|15.3|8.3|11.9|0.8|220|milanesa|220|||ghlox||1.7,4.1,436,248,122,1.3,33,2,47,1
mun|Escalopa de ternera|241|18.7|1.5|17.5|0.4|220|milanesa|180|||gox|hl|0.6,4.8,372,281,40,0.8,19,0.4,109,1
mun|Curry de pescado|93|4.9|6.7|5.4|1.4|220|p-curry|250|||px|l|2.6,1.3,351,275,25,0.6,18,8.9,55,0.3
mun|Curry de res con arroz|119|5.6|15.1|4.1|1|220|p-curry|350|||ox|l|1.6,1.1,314,187,16,1.2,15,5.4,28,0.3
mun|Langosta termidor|251|10.6|4.7|21.2|0.1|220|p-curry|220|||glmx|p|2.5,11,388,191,106,0.5,22,0.8,168,1
mun|Bouillabaisse|67|8.3|1.6|3.1|0.3|220|p-guisorojo|400|||mpx||0.7,0.4,225,157,17,0.5,14,2.8,19,1.9
mun|Gumbo con arroz|89|8.2|6.6|3.4|0.9|220|p-guisorojo|350|||gmox|s|1.7,0.8,400,176,26,0.6,15,4.5,10,0.2
mun|Jambalaya|161|13.8|8.7|8|0.7|220|p-arrozfrito|300|||ox|m|0.9,2.2,379,240,24,1.1,19,7.2,8,0.3
mun|Camarones a la criolla con arroz|123|10.1|11.9|3.6|0.8|220|p-arrozfrito|300|||mx|g|1,0.7,436,114,77,1.6,22,7.4,35,0.3
mun|Pastelitos de cangrejo|214|14.4|4.5|15|0.3|220|p-tortitas||60|pieza|ghmx|ps|0.7,2.5,430,212,79,0.8,29,2.5,21,2.4
mun|Borscht|20|0.5|3.9|0.4|0.8|220|p-guisorojo|350|||x|l|2.2,0.1,245,98,11,0.2,9,3.5,25,0
mun|Sopa italiana de albóndigas|66|3.6|7.4|2.4|0.9|220|caldo|350|||gox|hl|0.7,0.8,239,138,22,0.7,23,4.3,72,0.2
mun|Sopa china de huevo|27|1.2|4.3|0.6|0.4|220|caldo|300|||hox|gs|0.1,0.2,370,22,7,0.3,2,6.5,20,0
mun|Sopa agripicante|39|2.6|4.4|1.2|0.5|220|p-guisorojo|300|||hosx|gp|0.4,0.2,376,55,19,0.6,9,0,9,0.1
mun|Sopa de algas|37|3.7|1.5|1.9|0.2|220|caldo|300|||x|jmps|0.5,0.7,324,83,20,0.6,11,1.9,10,0.3
mun|Bisque de mariscos|75|2.3|5.9|4.8|0.9|220|salsaroja|300|||lmx|g|1.9,2.5,239,138,28,0.6,10,3.9,100,0.5
mun|Congee con carne|58|4.3|7|1.3|0.1|220|p-crema|350|||ox|mps|0,0.4,246,55,7,0.5,7,0,1,0.2
mun|Omelette chino foo yung|125|11.7|5.2|6.2|0.3|170|p-omelette|180|||hosx|gm|3.1,1.7,340,143,54,1,18,1.7,107,0.8
mun|Cerdo moo shu|153|10.4|4|10.7|0.9|220|p-fajitas|220|||hkosx|gj|1.8,1.9,815,264,43,1.1,25,10,75,0.3
mun|Pollo con almendras estilo chino|195|15.7|4.5|13.2|1.2|220|p-fajitasp|220|||nosx|g|1.4,1.9,330,243,36,0.8,37,11.8,19,0.2
mun|Res estilo Szechuan|105|7.1|7.3|5.3|1.5|220|p-fajitas|220|||osx|gj|2.4,1,409,204,22,1.1,15,11.6,63,0.5
mun|Ejotes estilo Szechuan|106|2.5|8.4|7|3|220|ejote|180|||sx|gj|2.2,1,226,309,48,0.8,32,10.3,34,0
mun|Pato Pekín|154|5.3|6.5|11.8|0.3|220|pavo|150|||osx|g|4.4,3.1,287,107,9,0.8,9,12.2,17,0.1
mun|Fideos chow fun con carne|102|7.1|11.5|2.7|0.9|220|fideo|300|||osx|gm|1.1,0.8,162,145,16,0.5,11,3.1,6,0.1
mun|Adobo filipino con arroz|181|17.7|8.9|7.9|0.2|220|p-guisorojo|300|||osx|g|0,2.6,522,216,18,1.3,21,0,4,0.4
mun|Idli|128|6.4|25|0.4|5.8|220|p-tortitas||39|pieza|x||1.9,0.1,252,233,10,0.9,25,0.2,0,0
mun|Dosa|210|5.7|37|4.1|1.8|220|hotcakes||80|pieza|x|l|0.3,0.6,309,104,16,2.2,14,0.3,0,0
mun|Dosa rellena|184|5.5|30.8|4.3|2.2|220|hotcakes||150|pieza|x|l|1.1,0.6,330,137,17,1.9,17,1.3,1,0
mun|Pakora|125|4.9|16.2|4.8|3.2|220|p-tortitas|100|||x|l|3,0.6,380,214,19,1.1,22,3.5,3,0
mun|Paratha|326|6.4|45.4|13.2|9.6|220|tortillaharina||80|pieza|gx|l|4.2,5.8,452,139,25,1.6,37,0,2,0
mun|Chapati|299|7.9|46.1|9.2|9.7|220|tortillaharina||40|pieza|gx||2.9,3.3,298,196,36,2.2,56,0,0,0
mun|Dal de lentejas|145|8.6|19.2|4.3|7.5|220|p-lentejas|200|||x|l|1.7,2.5,309,352,19,3.2,34,1.4,33,0
mun|Garbanzos con espinaca estilo indio|89|4.1|8.8|4.3|3|220|p-guisoverde|250|||x|l|1.8,0.6,270,429,66,1.6,81,16,221,0
mun|Biryani de carne|145|8.5|12.2|6.8|1|220|p-arrozfrito|300|||ox|ln|1.7,3,98,229,33,1.1,17,5.6,16,0.5
mun|Biryani de verduras|109|1.9|17.9|3.2|1.2|220|p-arrozfrito|300|||x|ln|1.2,1.7,177,102,17,1,11,4.1,64,0
mun|Spanakopita|212|8.3|10.4|15.2|1|220|pizza||85|pieza|ghlx||0.6,6.5,392,264,132,1.2,48,9.4,233,0.2
mun|Pierogi|195|5.3|29.6|6.1|0.9|220|p-tortitas||40|pieza|gx|hl|1.8,1.3,474,107,35,1.3,16,5.3,3,0.1
mun|Fondue de queso|276|19.3|2|21.2|0|220|p-crema|100|||lx|g|0.5,12.4,303,85,639,0.3,27,0,188,1.1
mun|Soufflé de queso|207|9.4|6.4|16|0.1|220|p-omelette|130|||ghlx||2.4,8.3,314,131,189,0.8,14,0,190,0.4
mun|Latke de papa|196|4.5|20.6|10.8|2.2|220|p-tortitas||40|pieza|hx|g|1.1,1.8,402,448,22,1.3,26,15.6,29,0.1
mun|Canelones de queso con carne|160|8.8|15.1|7.3|0.8|220|p-bolonesa|250|||ghlox||1.5,3.7,432,200,139,1.4,18,1.8,73,0.6
mun|Conchas de pasta rellenas de queso|205|9.9|22.2|8.5|0.7|220|p-pastacrema|200|||ghlx||0.5,4.5,428,151,175,1.7,19,0,97,0.5
mun|Ñoquis de queso|178|8.5|9.4|12|0.2|220|p-pastacrema|200|||ghlx||0.1,4.3,263,83,169,0.9,12,0,132,0.3
mun|Tortellini de carne con tomate|134|6.6|15.8|4.9|1|220|p-bolonesa|250|||gox|hl|1.3,1.4,618,124,38,1.2,19,1.5,37,0.2
mun|Baba ganoush|183|4.8|8.2|15|3.9|220|hummus|60|||jx|l|2.8,2.2,209,264,35,1.7,83,7.1,7,0
mun|Hummus con especias|241|7.2|14.6|17.1|5.3|220|hummus|60|||jx||0.5,2.2,420,290,40,2.4,71,4.3,6,0
mun|Injera|93|2.6|19.4|0.7|2.8|220|tortillaharina||100|pieza|x|g|1,0.2,226,102,11,1,43,0,0,0
mun|Papa rellena frita|185|4.9|16.2|11.3|1.9|220|p-tortitas||110|pieza|ox|gh|0.9,2.2,144,370,17,1.1,22,12.1,12,0.2
mun|Tostones|309|1.5|49.2|11.8|3.5|220|machoplatano|100|||x||3.6,3.7,2,482,4,0.7,58,3.4,60,
mun|Plátano maduro frito|236|1.4|40.8|7.5|3.2|220|machoplatano|120|||x||22,1.8,6,507,6,0.6,45,,66,
mun|Yuca frita|269|1.2|34.7|13.9|1.6|220|papasfritas|120|||x||1.6,1.9,154,247,15,0.3,19,15,1,0
rap|Sloppy joe|185|11.3|20|6.4|1.1|220|hamburguesa||190|sándwich|gox|jls|4.9,2.2,360,232,59,2.2,19,5.9,7,0.9
rap|Sándwich Reuben|282|10|16.4|19.4|2.2|220|p-sandwich||220|sándwich|ghlox|s|3.5,5.8,688,134,117,1.7,21,2.5,56,0.7
rap|Sándwich de roast beef|194|13.9|25.8|3.6|1.2|220|p-sandwich||150|sándwich|gox|hjls|2.9,1.1,645,373,112,2.7,24,0,1,1
rap|Sándwich de pastel de carne|217|11.8|28.7|6.2|1.3|220|p-sandwich||180|sándwich|gox|hjls|5.9,2,494,204,124,2.4,22,0.8,9,0.7
rap|Biscuit con salchicha y huevo|310|11|18.6|21.4|1|220|p-sandwich||160|pieza|ghklox|s|1.9,9.3,665,173,47,1.9,13,0,78,0.5
rap|Biscuit|370|7.1|42.8|18.9|2.5|220|pandulce||60|pieza|glx|s|3.9,11.8,979,131,70,2.8,15,0,18,0
rap|Salchichas envueltas en masa|310|11.4|19.2|20.9|0.7|220|p-dorados||30|pieza|gkox|hls|2.7,8.1,708,264,69,2,16,0.1,2,0.6
rap|Pretzel relleno de queso|339|10.2|62.4|5.4|1.5|220|bolillo||120|pretzel|glx|s|0.5,2.1,310,92,110,3.4,22,0,26,0.2
rap|Dip de espinaca|345|2.4|3.4|35.8|0.3|220|guacamole|60|||hlx|s|2.3,8.8,570,113,75,0.2,12,0.5,119,0.1
rap|Dip de alcachofa|331|3.9|5.8|32.7|0.9|220|hummus|60|||hlx|s|2.1,8.5,607,130,103,0.2,13,2,71,0.1
pos|Cannoli|267|7.5|35.1|10.9|0.8|200|pandulce||80|pieza|ghlx|n|13.1,5.1,67,190,146,1.4,22,0,81,0.5
pos|Profiterol|360|9|22.8|25.9|0.8|200|pandulce||20|pieza|ghlx|s|0.2,5.6,483,97,36,2,12,0,288,0.4
pos|Cobbler de manzana|217|2.1|33.6|8.7|1.6|200|pandulce|180|||glx|hs|16.9,2.8,180,79,9,1,7,0.6,1,0
pos|Cobbler de durazno|217|2.2|33|8.7|1.7|200|duraznoalmibar|180|||glx|hs|16.6,2.8,182,119,9,1.1,9,1.7,14,0
pos|Crumble de manzana|215|2.8|30.2|9.6|2.7|200|pandulce|180|||gx|lns|15.8,4.8,119,119,15,1,30,0.6,76,0
pos|Pay de limón con merengue|294|4.5|43.7|11.3|1.1|200|flan||120|rebanada|ghx|ls|26,3.6,179,67,17,1.2,8,0.6,35,0.2
pos|Pay de chocolate|291|2.8|32.5|16.7|0.7|200|chocolate||120|rebanada|ghlx|ns|19.3,7.5,167,130,42,1.1,13,0.3,88,0
pos|Pay de durazno|296|2.8|37.1|15.3|1.9|200|pandulce||120|rebanada|gx|hls|15.7,5.3,219,110,11,1.3,10,1.3,50,0
pos|Pay de moras azules|300|2.8|38|15.5|2.5|200|pandulce||120|rebanada|gx|hls|15.5,5.4,217,71,13,1.2,9,1.1,40,0
pos|Pastel mármol|347|3.1|52.6|15.1|1.2|200|pandulce||100|rebanada|ghlx|ns|38,4,305,133,71,1.6,19,0,19,0.1
pos|Pastel volteado de piña|273|2.4|39.1|12.2|0.7|200|pandulce||110|rebanada|ghlx|ns|28,4.5,214,74,80,0.9,10,1.5,71,0.1
pos|Pastel de coco|368|2.5|54.5|15.7|1.3|200|pandulce||110|rebanada|ghlx|ns|41,5.2,311,75,64,0.9,9,0,17,0.1
pos|Rollo de mermelada|285|3.1|64.5|1.5|0.8|200|pandulce||60|rebanada|ghlx|ns|42,0.4,357,89,48,1.7,8,4,24,0.1
pos|Bizcocho esponjoso|290|5.4|61|2.7|0.5|200|pandulce||50|rebanada|ghx|lns|37,0.8,623,99,70,2.7,11,0,44,0.2
pos|Budín de pan|156|5.6|23.5|4.9|1|200|p-panfrances|150|||ghlx||15.1,1.7,206,211,134,1,18,0.2,77,0.2
pos|Tapioca con leche|130|2|21.7|3.9|0|200|horchata|130|||lx|h|14.9,1,145,92,71,0.1,6,0.3,0,0.2
pos|Trifle|169|3.5|23.2|7.2|0.4|200|fresa|180|||ghlx|ns|15.8,4.1,180,125,73,0.8,10,0.5,82,0.2
pos|Pastel de arroz glutinoso|279|2.5|53.6|6.5|0.7|200|z-blanco||50|pieza|x|js|31,5.5,36,85,23,0.5,16,0.3,0,0
pos|Gelato de vainilla|249|3.5|22.3|16.2|0|200|helado|100|||lx|hn|21,10.3,61,157,117,0.3,11,0,182,0.4
pos|Gelato de chocolate|251|4.7|19.8|17|0.9|200|chocolate|100|||lx|hns|17.4,10.4,57,238,142,1,32,0.5,201,0.2
pos|Galleta de almendra|514|5.4|63.8|26.2|1.3|200|galletaavena||15|galleta|gnx|hls|22,8.1,353,88,13,3,14,0,0,0
pos|Biscotti|373|7.6|67|8.4|1.4|200|galletaavena||20|galleta|ghx|ln|28,1.3,262,97,112,3.1,17,0.4,20,0.1
pos|Soletas|365|10.6|59.7|9.1|1|200|galletaavena||10|galleta|ghx|l|25,3.1,147,113,47,3.6,12,3.7,3,0.8
mex|Taco de suadero|235|15|14.7|12.8|2.2|152|tacobistec||85|taco|kox||0.9,5,104,264,31,2.1,36,2.2,8.9,1.6
mex|Taco de chorizo|290|13.3|17.5|18.7|2.5|108|tacopastor||76|taco|kox|gls|1,6.8,660,299,38,1.2,36,1.4,11.3,0.9
mex|Taco campechano|228|15.7|16.5|11.1|2.4|136|tacobistec||79|taco|kox|gls|1,3.9,380,269,36,1.5,36,1.3,10.9,0.9
mex|Taco de barbacoa|220|19.1|14.7|9.3|2.2|309|tacocarnitas||86|taco|ox||,3.4,112,238,42,1.9,39,2.2,8.9,1.5
mex|Taco de birria|215|15.7|14.1|10.6|2.2|159|tacocarnitas||91|taco|ox||0.9,3.1,128,276,32,2.2,35,1.2,9.9,1.7
mex|Quesabirria|269|18|12.9|16.1|1.8|162|quesadilla||98|pieza|lox||0.5,6.1,212,211,172,1.6,,,,
mex|Taco de cochinita pibil|210|16.4|15.3|9.1|2.2|106|tacopastor||85|taco|kox||0.7,3.2,46,274,31,0.9,36,3.5,2,0.3
mex|Taco de canasta de papa|213|3.2|27.8|10.6|3.5|30|tacocarnitas||64|taco|x||0.9,0.9,20,258,36,0.6,40,6.3,0,0
mex|Taco de canasta de frijol|221|4.8|25.3|11.9|4.4|36|tacocarnitas||62|taco|x||0.6,1.2,198,232,48,1.2,47,2.9,0,0
mex|Taco de canasta de chicharrón|264|13|21.2|14.6|3.3|79|tacocarnitas||61|taco|kox||1.7,2.7,550,190,49,0.8,37,0.7,9.5,0.1
mex|Taco dorado de pollo|246|11.7|17.1|14.9|2.5|80|p-dorados||72|taco|lox||0.9,2.9,89,166,84,0.8,37,0.5,76,0.2
mex|Taco dorado de papa|219|4|22.5|13.2|2.9|42|p-dorados||77|taco|lx||1.1,2.5,69,230,77,0.6,35,4.7,70,0.1
mex|Flauta de res|278|11.5|16.6|18.7|2.4|114|p-dorados||74|flauta|lox||0.9,4.2,90,211,80,1.5,36,0.5,72,1.1
mex|Taco de pescado estilo Baja|211|8.3|21.4|10.7|2.5|98|tacocarnitas||95|taco|ghlpx|js|1.2,2.1,316,203,40,0.6,33,5.8,8.3,0.6
mex|Taco de camarón empanizado|225|11.5|18.9|11.9|2.3|131|tacocarnitas||99|taco|ghmx|ls|,1.4,96,180,55,1,37,,,
mex|Taco gobernador|199|16|14.8|8.9|2|171|quesadilla||87|taco|lmx||,5.3,230,178,181,0.6,36,,,
mex|Taco de pollo asado|165|14.3|15.6|5.1|2.4|92|tacocarnitas||81|taco|ox||0.9,1.3,127,240,34,1.1,38,2.3,13.4,0.2
mex|Taco de arrachera|219|18.7|15.4|9.7|2.8|276|tacobistec||81|taco|ox||0.4,2.8,92,286,31,1.8,40,1.3,2,1.7
mex|Taco de cecina con nopales|146|16.8|16.1|1.9|2.4|191|tacobistec||84|taco|ox||2,0.6,1402,217,49,1.6,39,1.8,3.7,0.8
mex|Taco de papa con chorizo|242|8.2|24.9|12.5|3.1|66|tacopastor||68|taco|kox|gls|0.7,3.6,291,298,35,0.9,40,4.8,0,0.4
mex|Taco de rajas con crema|127|3.6|21.9|3.8|3.1|52|tacocarnitas||79|taco|lx||2.4,1.5,20,175,45,0.6,32,32,24,0
mex|Taco de nopales con queso|129|5.7|16.1|5.2|2.9|52|tacocarnitas||84|taco|lx||1.4,2.5,157,184,195,0.6,47,3.5,53,0.3
mex|Taco de huevo con frijol|194|8.1|18.9|9.8|3|41|tacocarnitas||74|taco|hx||0.9,1.9,141,181,55,1.2,36,1.2,60,0.4
mex|Taco de chicharrón en salsa verde|209|14.5|20.9|7.5|3.4|87|tacocarnitas||63|taco|kox||1.8,2.4,603,204,43,0.9,39,5,6.7,0.1
mex|Taco de setas|138|4|20.2|5.6|3.7|72|tacocarnitas||70|taco|x||1,0.6,28,318,36,1.2,39,0.1,1.2,0
mex|Taco árabe|216|19.3|22.7|5.6|2.6|140|burrito||115|taco|gkox|hjls|1.5,1.8,240,273,11.7,1.8,41,1.2,1.6,0.4
mex|Gringa al pastor|279|17.2|20.7|13.7|1.6|148|quesadilla||155|gringa|gklox|s|1.9,6.3,483,190,210,1.9,,,,
mex|Costra de queso con bistec|234|23|10|11.2|1.3|191|quesadilla||130|pieza|lox||0.3,6.3,286,171,239,1.3,,,,
mex|Volcán de bistec con queso|233|23.3|13|9.1|1.4|210|tostadatinga||94|volcán|lox||0.2,4.7,365,162,168,1.7,,,,
mex|Alambre de res con queso|193|21.1|2.7|10.4|0.6|214|p-fajitas|250|||klox||1.3,4,242,222,93,1.4,15.2,21,26,0.9
mex|Quesadilla de flor de calabaza|211|8.6|19.4|11.4|1.8|93|quesadilla||100|quesadilla|lx||1.1,4.1,173,111,186,2.3,29,1.5,26,0
mex|Quesadilla de huitlacoche|207|8.3|19.7|10.9|1.7|121|quesadilla||105|quesadilla|lx||,,,,,,,,,
mex|Quesadilla de champiñones|206|8.6|19.3|11|2.1|97|quesadilla||105|quesadilla|lx||1.1,3.9,164,194,169,2.5,25,1.3,0,0
mex|Quesadilla de tinga|237|13.9|18|12.3|1.6|117|quesadilla||110|quesadilla|lox||1,4,170,152,165,2.1,27,2.3,6.2,0
mex|Quesadilla frita de queso|334|11.2|21.8|22.9|1.7|86|quesadilla||85|quesadilla|lx||0.4,6.3,241,97,240,2.3,,,,
mex|Quesadilla de harina con queso|307|16.7|25.3|15.1|1.7|126|quesadilla||65|quesadilla|glx|s|1.8,8.7,707,98,362,1.8,,,,
mex|Sincronizada|257|14.8|24.8|10.6|1.7|120|quesadilla||125|pieza|gklox|s|2.6,5.5,765,176,232,1.8,,,,
mex|Gordita de chicharrón|231|9.2|25.9|10.3|2.4|63|tlacoyo||130|gordita|klox||1.4,4.1,284,157,101,2.9,35,0.6,54,0.2
mex|Gordita de frijol con queso|201|6|28.4|7.5|3|47|tlacoyo||130|gordita|klox||1.1,3,218,189,118,3.1,41,1.5,27,0.2
mex|Gordita de picadillo|222|9.3|24.7|9.7|2.2|86|tlacoyo||142|gordita|klox||0.9,3.8,55,219,79,3.2,36,1.4,48,0.7
mex|Sope de pollo|190|9.1|20|8.5|2.2|67|sope||140|sope|lox||1,2,145,184,78,2.4,34,1.9,53,0.1
mex|Sope de chorizo|229|7.7|20.4|13.2|2.2|68|sope||140|sope|klox|gs|1,4.1,328,217,78,2.5,33,2,58,0.4
mex|Huarache de bistec|201|10.9|20|8.8|2.1|99|tlacoyo||280|huarache|lox||1,2.3,172,198,82,2.7,34,2,22,0.5
mex|Huarache de frijol y queso|204|5.6|25|9.5|2.7|50|tlacoyo||230|huarache|lx||1.3,2.5,230,189,112,2.7,38,2.7,32,0.2
mex|Memela|209|6|30.1|7.6|3.1|47|sope||120|memela|klox||1.2,3,208,189,117,3.3,43,1.4,26,0.2
mex|Tlayuda con cecina|220|13|21.5|9.2|3.3|142|p-pizzita|340|||klox||1,3.9,841,186,128,1.3,,,,
mex|Panucho|190|9.8|17.7|9.4|4|68|tostadatinga||110|panucho|ox||0.4,1,28,236,35,1,40,2,50,0
mex|Salbute|208|9.7|17|11.6|2.4|78|tostadatinga||95|salbute|ox||0.5,1.2,19.6,205,37,2.1,30,2.3,57,0.1
mex|Tostada de pollo|158|12.5|15.4|4.9|2.3|95|tostadatinga||100|tostada|lox||0.9,1.9,252,191,68,1.1,19.2,3.1,82,0.2
mex|Tostada de frijol con queso|176|6.9|20.9|7.4|3.3|72|tostadatinga||80|tostada|lx||1.1,3.3,403,199,133,1.2,21,3.1,131,0.3
mex|Tostada de ceviche|130|9.4|16.9|2.9|2.5|211|ceviche||85|tostada|opx|m|1,0.4,239,259,30,0.7,17.7,14.5,16.8,1.1
mex|Tostada de atún|209|11.6|15.5|11.3|2.5|134|ceviche||85|tostada|hpx|s|0.5,1.6,320,176,26,1.4,16.5,1.9,11.1,1.2
mex|Tostada de camarón|134|12.6|15.1|2.7|2.5|175|ceviche||90|tostada|mx||,0.3,173,233,49,0.8,24,,,
mex|Enchiladas rojas de pollo|173|9.9|15.1|8.5|2.4|79|p-entomatadas|290|||lox||1.9,2.1,289,196,80,0.7,32,0.9,31,0.2
mex|Enchiladas suizas|190|10.9|14.5|10|2.1|93|enchiladas|310|||lox||2.3,4,272,178,121,0.8,33,3.5,24,0.2
mex|Enmoladas de pollo|184|10.5|20.5|6.3|2.8|77|mole|280|||cgjlnosx||3.3,1.9,131,180,85,1.4,31,0.3,16.9,0.1
mex|Enfrijoladas con queso|189|7.4|23.6|7.7|5.4|34|p-enfrijoladas|270|||lx||0.9,2.4,94,224,100,1.2,53,0.2,31,0.2
mex|Entomatadas con queso|157|4.6|16.5|8.6|2.5|45|p-entomatadas|260|||lx||2.1,2.7,111,188,106,0.5,31,6.2,53,0.2
mex|Papadzules|176|8.8|15.9|9.4|2.9|54|enchiladas|270|||hx|cn|1.4,2,165,229,47,1.8,97,0.5,43,0.3
mex|Chilaquiles verdes con huevo|190|5.8|17.3|11.2|1.9|76|p-chilaverdes|300|||hlx|g|2.4,2.9,393,191,80,0.9,29,5.4,58,0.4
mex|Chilaquiles rojos con queso|193|4.4|20.8|11|2.4|81|chilaquiles|250|||lx|g|3,2.9,520,215,103,0.6,31,1.4,43,0.3
mex|Chilaquiles con bistec|188|11.5|15.4|9.2|1.8|135|chilaquiles|340|||lox|g|2.2,2.5,377,227,72,1.2,28,1.2,29,0.7
mex|Torta de milanesa|235|14.2|21.3|10.2|1.9|118|torta||275|torta|ghlox|js|2.1,2.5,325,206,72,2.3,23,2.4,7.1,0.5
mex|Torta cubana|223|13.1|17.9|10.9|1.5|103|torta||330|torta|ghklox|js|1.8,3.1,498,230,94,1.9,21,1.8,17.2,0.4
mex|Torta ahogada|163|10.2|17.9|5.6|1.7|103|p-caldillo||350|torta|gkox|jls|2.7,1.9,552,239,34,1.8,23,1.5,8.4,0.2
mex|Torta de tamal|210|8.7|29.2|6.5|2.3|107|torta||215|torta|gox|jls|2,1.9,521,139,66,2,28,10.3,7.5,0.1
mex|Torta de pierna|225|14.8|20.1|9.5|1.8|99|torta||250|torta|ghklox|js|1.9,2.8,321,252,61,1.9,25,2.6,5.5,0.2
mex|Torta de pollo|196|13.1|20.9|6.6|2|85|torta||240|torta|ghox|jls|2,1.2,290,206,29,1.9,26,2.7,25,0.1
mex|Torta de huevo con chorizo|238|11.4|22.8|11.2|1.8|66|torta||220|torta|ghkox|jls|2.2,3.1,452,203,40,2.2,24,1.4,45,0.6
mex|Torta de chilaquiles|224|10.3|28.1|8|2|122|torta||230|torta|glox|js|2.5,3.6,439,145,139,2,32,2,70,0.3
mex|Torta de cochinita pibil|225|16.1|22.4|7.5|1.4|94|torta||220|torta|gkox|jls|1.8,2.6,294,241,27,2.1,27,1.6,1.2,0.3
mex|Torta de panela con aguacate|211|10.1|24|8.6|2.3|78|torta||215|torta|glx|js|2.7,4.5,430,182,175,1.8,,3.1,,
mex|Torta de carnitas|228|13.9|21.6|9.4|1.8|128|torta||225|torta|gkox|jls|2.1,2.9,411,242,34,2.3,26,2.3,4.2,0.3
mex|Pambazo|235|8.1|24.4|11.8|1.5|62|torta||240|pambazo|gklox|js|2.6,3.3,445,225,62,1.7,22,3.5,53,0.3
mex|Cemita de milanesa|248|15.8|22.1|10.5|1.8|152|torta||270|cemita|ghjlox|s|3,3.4,316,196,147,2.1,19.1,1.8,13.9,0.5
mex|Molletes|213|10.3|26|7.7|2|76|p-molletes||105|mitad|glx|js|3.4,4.3,524,162,166,2.1,28,2.9,14.8,0.2
mex|Burrito de machaca con huevo|240|12.9|21.4|11.3|1.6|111|burrito||155|burrito|ghox|ls|2.3,2.8,484,120,75,2.2,13.3,1.7,52,0.4
mex|Burrito de carne asada|188|14.2|18.7|6|2.4|141|burrito||210|burrito|gox|ls|1.5,1.8,378,240,55,2.3,23,3,3,0.6
mex|Burrito percherón|274|15.1|18.5|15.6|2|205|burrito||330|burrito|ghlox|s|2.3,5.6,379,213,142,2.1,22,2,12.9,1.1
mex|Taco de harina con frijol y queso|238|10.1|25.2|10.8|2.8|89|burrito||85|taco|glx|s|2.9,5.7,566,183,219,2,27,2.3,13.2,0.2
cas|Papa asada con carne y queso|151|9.1|13.1|7|1.2|104|papa|420|||lox||1.4,4,87,303,75,0.8,21,8.7,39,0.4
mex|Queso fundido|328|24|3.1|24.3|0|196|quesadilla|100|||lx||1.7,15.7,660,65,595,0.1,,,,
mex|Queso fundido con chorizo|363|24|2.8|28.2|0|196|quesadilla|130|||klox|gs|1.3,15.4,814,155,438,0.5,,,,
mex|Dogo estilo Sonora|275|9.9|17.5|18.3|1.1|164|hotdog||200|hot dog|ghkox|jls|2.9,5.9,682,240,52,1.6,18,2.3,5.2,0.5
mex|Pozole blanco de pollo|46|5.4|4.1|0.8|0.8|43|pozole|500|||ox||0.6,0.2,257,52,7.2,0.4,9.2,0.6,20,0
mex|Pozole verde|64|5.5|5|2.6|1.3|49|pozole|500|||ox|cn|1,0.4,255,107,8.8,0.6,27,1.9,21,0
mex|Pozole rojo de puerco|61|5|4.8|2.4|0.9|45|pozole|500|||kox||0.6,0.8,257,103,7.2,0.5,10.4,0.7,41,0.1
mex|Birria en caldo|84|9.4|1.5|4.4|0.3|100|p-guisorojo|400|||ox||0.4,1.8,219,173,5.1,1.3,11,1.5,30,1.1
mex|Consomé de barbacoa|36|2.5|4.2|1|0.7|31|caldo|300|||ox||0.6,0.3,265,48,6.9,0.4,5.9,0.4,28,0.1
mex|Caldo tlalpeño|63|5.6|5.3|2.2|1.3|37|caldo|400|||lox||0.8,0.6,226,105,24,0.5,11.6,0.9,53,0.1
mex|Mole de olla|53|5.2|2.7|2.4|0.8|60|p-guisorojo|450|||ox||0.7,0.9,185,134,6.1,0.8,9.8,2.2,17.7,0.6
mex|Caldo de camarón|39|4.3|3.1|1.2|0.4|58|p-guisorojo|400|||mx||0.4,0.1,218,123,15.2,0.3,10.6,1.6,75,0
mex|Caldo de pescado|49|6.2|2.7|1.6|0.4|45|caldo|400|||px||0.6,0.3,211,156,6.5,0.2,11.2,2.5,55,0.4
cas|Sopa de mariscos|51|8.3|0.7|1.6|0.1|111|p-guisorojo|450|||mpx||0.3,0.2,262,156,25,1,14.9,2.4,9.4,2.6
mex|Sopa de lima|50|5.3|2.5|2.1|0.4|34|p-sopatortilla|350|||ox||0.3,0.3,235,58,7.6,0.2,8.1,1.9,3.7,0
mex|Sopa de fideo seco|169|5|20.6|7.3|1.4|36|p-sopafideo|200|||glx|hs|1.2,1.8,45,88,44,0.9,15.4,2.7,29,0.1
cas|Crema de elote|72|2.3|9|3.5|0.8|36|p-crema|300|||glx||3.2,2,160,116,44,0.2,11.6,1.8,37,0.2
cas|Crema de chile poblano|68|2.2|6.4|4|0.5|37|p-crema|300|||glx||2.8,2.3,158,107,51,0.2,8.1,17.8,41,0.2
mex|Sopa de habas con nopales|55|3|7.8|1.5|2.2|13|p-lentejas|300|||x||0.9,0.1,133,132,29,0.6,21,1.5,5.2,0
mex|Sopa tarasca|98|4.4|12.2|3.8|3.7|20|p-crema|300|||lx||0.7,1.1,161,206,47,0.9,24,1.9,18.9,0.1
cas|Sopa de lentejas con chorizo|90|5.5|9.5|3.5|3.6|21|p-lentejas|300|||kox|gls|1.2,1,207,216,10.9,1.6,18.1,2,37,0.1
mex|Frijoles de la olla|86|5.4|15.7|0.4|5.4|10|frijolnegro|250|||x||0.2,0.1,156,262,28,1.3,30,0.5,0,0
mex|Frijoles charros|124|7.8|13.7|4.4|4.6|47|p-lentejas|250|||kox|gls|0.4,1.4,329,293,31,1.2,29,1.4,3.6,0.2
mex|Frijoles puercos|203|8.6|10.8|14.1|2.7|80|refritos|130|||klox|gs|1,6.2,465,279,97,1.2,30,4.4,6.5,0.3
mex|Frijol con puerco|103|10.2|10.5|2.2|3.8|46|p-lentejas|350|||kox||0.3,0.8,126,242,14.4,1.1,36,0.6,0.6,0.1
mex|Carne en su jugo|86|10.2|5.1|2.7|1.7|91|p-guisoverde|400|||kox||0.5,0.9,162,179,10.8,1.1,16.3,1.4,0.9,0.5
mex|Chilpachole de jaiba|35|4.2|0.6|1.7|0.2|82|p-guisorojo|350|||mx||0.4,0.2,312,93,22,0.2,9.8,2.7,6.2,0.8
mex|Mole verde con pollo|148|13.1|2.1|10|0.9|88|p-guisoverde|250|||ox|cjn|0.9,1.9,201,238,10.4,1.3,62,2.5,25,0.2
mex|Mole con pollo y arroz|161|11.5|12.6|6.7|0.6|148|mole|320|||cgjnosx|l|1.8,1.2,140,108,13.5,1.1,12.6,0.7,7.1,0.1
mex|Pipián rojo con pollo|155|13.5|2.8|10.4|0.9|92|p-guisorojo|250|||ox|cjn|0.5,1.9,203,271,11.7,1.5,67,2.2,52,0.2
mex|Chile en nogada|218|11|8.6|16.4|1.8|136|chilerelleno||315|chile|hklnox|cg|4,3.7,57,250,54,1.1,31,24,34,0.7
mex|Chile relleno de picadillo|158|8.8|7.9|10.5|1.1|100|chilerelleno||230|chile|ghox||1.7,2.2,160,231,22,1,14.1,29,30,0.7
mex|Chile relleno de atún|108|8.3|7.3|5.7|1.3|106|chilerelleno||180|chile|hpx|s|1.8,0.9,126,174,12.6,0.8,16.5,39,18.4,0.8
mex|Picadillo de res con verduras|159|12|7.1|9|1.2|124|p-picadillo|220|||ox||1.6,2.8,223,326,20,1.4,19.5,6.5,105,1.1
mex|Albóndigas en chipotle|159|12.8|4.8|9.8|0.9|141|p-guisorojo|230|||hox|g|1.7,3,514,283,27,1.5,17.2,0.8,17.5,1.2
mex|Albóndigas en salsa verde|160|12.4|4.8|9.8|0.9|138|p-guisoverde|230|||hox|g|1.7,3,485,283,18.6,1.6,19.4,5.6,12.7,1.2
mex|Bistec a la mexicana|132|17.8|2.2|5.5|0.6|175|p-guisorojo|210|||ox||1.3,1.2,210,237,9.5,1.6,16.1,7.2,14,1
cas|Bistec encebollado|179|21.5|2.6|8.7|0.5|206|bistec|180|||ox||1.2,1.6,244,217,11.2,1.9,16.8,2.1,0,1.2
mex|Bistec con papas en salsa roja|129|13.8|7.1|5|1|146|p-guisorojo|260|||ox||1.5,1,391,288,13.6,1.3,18.7,3.8,7.3,0.7
mex|Milanesa con papas y ensalada|219|12.8|18.4|10.2|1.9|159|milanesa|300|||ghox|ls|0.9,1.8,127,349,24,1.6,24,3.5,66,0.6
mex|Puerco en salsa verde|135|13.7|5.6|6.1|1|108|p-guisoverde|250|||kox||1.5,1.6,412,323,7.4,0.8,22,6.9,5.5,0.3
mex|Puerco con verdolagas|119|13.3|2.8|5.9|0.5|108|p-guisoverde|260|||kox||,,361,366,23,1.2,34,9.4,,0.3
mex|Costillas en salsa roja|221|14.2|5.6|15.6|1|154|p-guisorojo|250|||kox||1.6,5.2,454,307,33,1.1,20,2.8,9.7,0.5
cas|Costillas BBQ|359|24.3|6.9|25.3|0.2|244|costilla|160|||kox|glps|5.6,9.2,251,305,45,1.7,22,0.1,4.3,0.9
mex|Cochinita pibil|207|21.4|2.3|11.8|0.3|143|deshebrado|180|||kox||0.9,4.3,262,314,8.3,0.8,21,6.7,3.3,0.5
mex|Chicharrón en salsa verde|125|12|4.2|6.4|1.3|91|p-guisoverde|190|||kox||2.3,2.1,730,194,11.4,0.6,14.5,8.2,9.4,0.1
mex|Chicharrón en salsa roja|119|12.3|4.3|5.9|1.3|91|p-guisorojo|190|||kox||2.6,2.1,803,204,25,0.4,11.9,1.3,17.3,0.1
mex|Papas con chorizo|209|8.1|14.3|13.2|1.2|79|p-picadillo|170|||kox|gls|0.7,4.2,351,371,6,0.7,20,8.9,0,0.6
mex|Tinga de res|177|18.2|2.2|10.1|0.5|194|tinga|180|||ox||1.1,3.6,263,284,9.3,2.3,18.7,3.3,6.3,2.2
mex|Salpicón de res|167|13.2|2.6|11.5|1.4|156|p-ensalada|200|||ox||0.6,3,229,299,12.5,1.9,18.5,4.1,83,1.5
mex|Asado de puerco en chile rojo|161|17.4|2.3|8.8|1|118|p-guisorojo|200|||kox||0,3.1,233,323,6.9,1.1,19.5,0.3,48,0.4
mex|Discada norteña|189|19.5|2.4|10.7|0.4|197|p-fajitas|200|||kox|gls|1.1,3.6,476,311,22,1.5,17.8,11.8,17.2,1.1
mex|Pollo en salsa verde|123|13|4|5.8|0.9|104|p-guisoverde|230|||ox||1.5,1.2,470,268,8.7,0.9,21,6,8.5,0.2
mex|Pollo en chipotle con crema|159|19.1|1.6|8.2|0.3|151|p-curry|210|||lox||1,3.9,253,212,30,0.7,21,2.3,52,0.2
mex|Pollo a la mexicana|120|17.3|2.2|4.3|0.6|128|p-guisorojo|220|||ox||1.3,0.7,219,233,13.8,0.7,21,7.2,17.6,0.2
mex|Pollo adobado|174|19|1.9|9.8|0.3|124|p-guisorojo|180|||ox||0,2,298,276,10.1,1.2,22,0.2,66,0.3
cas|Pechuga asada con ensalada|110|16.5|1.6|3.8|0.7|124|p-ensalada|270|||ox||0.8,0.7,185,236,18.1,0.8,21,3.2,107,0.2
mex|Pastel azteca|161|11|15.3|6.6|2.2|93|enchiladas|280|||lox||2.4,3.4,263,187,114,0.7,32,4.8,26,0.2
mex|Fajitas de pollo|143|18|2.8|6.2|0.7|141|p-fajitasp|220|||ox||1.6,0.9,220,217,13.9,0.7,21,30,39,0.2
mex|Fajitas de res|183|17.4|2.8|11.4|0.7|282|p-fajitas|220|||ox||1.6,2.7,214,243,9.3,1.5,18,30,37,1.7
mex|Huevos a la mexicana|140|8.1|2.5|10.7|0.5|46|p-revuelto|170|||hx||1.7,2.3,306,150,35,0.8,9.9,5.9,103,0.7
cas|Huevos con jamón|174|12.8|1.3|12.7|0|79|p-revuelto|150|||hkox|gls|1.6,2.7,573,187,37,0.9,11.9,0,104,0.9
cas|Huevos con chorizo|235|15.7|1.3|18|0|91|p-revuelto|150|||hkox|gls|0.8,6.3,420,199,39,1.3,12.1,0,109,1.3
mex|Huevos con nopales|132|7.9|2.3|10.1|0.7|47|p-revuelto|180|||hx||1.3,2.2,294,143,81,0.9,21,2.1,94,0.6
cas|Huevos con ejotes|137|8|3.3|10.2|1.1|50|p-revuelto|180|||hx||1.9,2.2,288,134,43,0.9,12.1,3.9,99,0.6
mex|Huevos con machaca|181|14.5|3|12.4|0.3|113|p-revuelto|160|||hox||1.3,2.9,255,121,36,1.3,8.6,2.2,103,0.7
cas|Huevos con salchicha|201|11.9|1.8|15.9|0|63|p-revuelto|155|||hkox|gls|1.1,3.6,587,194,75,1.2,10.7,0,101,1
mex|Huevos divorciados|149|6.5|12.2|8.4|2.2|49|p-rancheros|290|||hx||1.7,1.6,428,200,42,1,26,2.9,56,0.4
mex|Huevos motuleños|160|7.7|14.4|8.2|2.1|69|p-rancheros|360|||hklox|gs|3.3,1.8,409,244,55,1,18.5,3.2,63,0.4
mex|Huevos en salsa verde|113|6.3|3.8|7.9|1|57|p-ahogados|230|||hx||2.3,1.7,533,190,28,0.9,14.3,6.3,74,0.5
cas|Omelette de queso|217|14.7|1.2|16.6|0|83|p-omelette|150|||hlx||0.8,5.9,499,108,162,0.9,7.3,0,109,0.8
cas|Omelette de jamón y queso|192|14.6|1.4|13.8|0|93|p-omelette|175|||hklox|gs|1.3,4.5,569,163,118,0.8,9.9,0,94,0.8
cas|Omelette de champiñones|161|10.8|2.2|12.1|0.6|84|p-omelette|185|||hlx||1.3,3.8,357,175,93,1.2,9.1,1,89,0.7
mex|Pescado a la veracruzana|115|15.1|1.9|5.5|0.6|114|p-guisorojo|240|||px||1.1,0.8,260,294,14.6,0.5,23,4.5,13.1,1.1
cas|Pescado empapelado con verduras|105|15|2.2|4.2|0.7|112|pescado|250|||lpx||1.2,2.2,216,321,16.9,0.5,25,4.3,135,1.1
cas|Mojarra frita|205|23|2.2|11.7|0.1|152|pescado|170|||gpx||0,1.5,277,334,12.8,0.7,30,0,0,1.7
cas|Pescado al mojo de ajo|198|22.5|1.2|11.7|0.1|165|pescado|170|||lpx||0,4.1,314,340,19.9,0.7,30,1.1,40,1.6
mex|Camarones a la diabla|113|17.1|1.6|4.5|0.5|244|p-guisorojo|180|||lmx||,2.6,463,235,56,0.4,30,,,
cas|Camarones al mojo de ajo|185|20.1|1.6|11.2|0.1|282|camaron|160|||lmx||,4.6,387,233,68,0.5,33,,,
mex|Coctel de camarón|65|7.7|6.5|1.5|1|119|p-ahogados|320|||mx|p|,0.2,182,209,28,0.3,18.4,,,
mex|Campechana de mariscos|78|8.7|7.2|2|0.9|179|p-ahogados|340|||mx|p|3.9,0.3,228,251,42,2.3,23,5.3,26,6
mex|Aguachile de camarón|66|13.7|3.2|0.2|0.7|189|p-aguachile|220|||mx||,0.1,239,210,48,0.5,26,,,
mex|Ceviche de camarón|69|11.4|3.5|1.4|1.2|167|ceviche|220|||mx||,0.2,229,243,41,0.4,25,,,
cas|Pulpo al ajillo|228|25.8|5.9|10.8|0.2|594|pulpo|170|||mx||0,1.1,623,591,99,8.3,54,8,108,31
mex|Romeritos con mole|83|3.7|12.1|2.3|1.7|76|p-guisoverde|270|||cgjmnsx|l|,,,,,,,,,
mex|Ensalada de nopales|62|2.7|3.6|4.6|1.6|47|p-ensalada|170|||lx||1.6,1.3,309,191,160,0.4,35,6.4,45,0.1
mex|Rajas con crema|115|3.2|10.2|7.7|1.4|68|p-curry|200|||lx||3,2.7,239,162,54,0.3,12.8,41,44,0.1
mex|Calabacitas con elote y queso|75|3|5.6|5.1|1.1|45|p-guisoverde|210|||lx||2.3,1.5,259,231,67,0.4,18.7,10.2,61,0.2
mex|Calabacitas con puerco|96|9.2|3.8|5|0.9|75|p-guisoverde|250|||kox||1.6,1.1,175,280,12.1,0.6,20,8.4,34,0.2
cas|Tortitas de papa con queso|185|4.7|14.5|12.2|1.3|49|p-tortitas||60|tortita|hlx||1,2.5,103,293,75,0.4,19.2,9.1,41,0.3
cas|Tortitas de atún caseras|162|12.1|5.2|10.5|0.5|110|p-tortitas||60|tortita|hpx|s|0.5,1.2,145,208,18.3,1.1,18.5,3.2,59,1.4
cas|Coliflor capeada|150|5.5|6.4|11.7|1.5|55|p-tortitas|180|||ghlx||1.7,2.4,320,125,76,0.6,10.6,27,48,0.4
mex|Huauzontles capeados|138|5.9|6.8|10.2|1.4|72|p-tortitas|230|||ghlx||1.6,2.4,443,222,192,0.7,18.2,16.5,221,0.3
cas|Arroz con huevo|167|4.8|19.8|7.3|0.4|58|arrozrojo|200|||hx||0.6,1.1,30,74,19.8,1.1,11.3,1.2,37,0.3
mex|Arroz a la tumbada|116|9.3|13.3|2.8|0.4|136|p-arrozfrito|350|||mx||0.5,0.3,219,188,37,1.9,21,3.6,14.9,3.5
cas|Espagueti a la crema con jamón|181|6.7|21.9|7.2|1.2|49|p-pastacrema|230|||gklox|hs|1.3,3.8,313,91,53,0.9,16.8,0.1,49,0.2
cas|Ensalada rusa|151|2|15.2|9.4|2.2|40|p-ensalada|170|||hx|s|2.1,1.4,321,309,13,0.4,19.5,10.2,154,0
cas|Ensalada de manzana navideña|164|2.7|20.3|9.2|2|78|p-ensalada|150|||lnx|c|16.4,3,22,198,66,0.4,20,3.3,34,0.1
cas|Ensalada César con pollo|169|14.6|4.5|10.1|1.1|139|p-ensalada|240|||ghlopx|s|1,2.3,286,216,78,1.1,21,1.7,194,0.2
cas|Ensalada de atún con verduras|63|8.3|3.2|2.2|0.9|94|p-ensalada|230|||hpx|s|1.2,0.3,113,199,18,1,17.4,4,111,1
cas|Ensalada de pollo con aguacate|111|12.5|2.9|5.6|1.8|113|p-ensalada|290|||ox||0.8,0.8,32,280,18.1,0.8,21,4.6,115,0.1
mex|Esquites preparados|189|4.3|16.6|13|1.9|87|elotepreparado|200|||hlx|s|3.5,4,192,181,69,0.4,23,5.4,47,0.2
mex|Elote asado con limón y chile|89|3.1|19.9|1.4|2.4|67|elotepreparado||125|elote|x||4.2,0.2,311,206,5.8,0.5,24,7.5,11.9,0
cas|Avena con leche|106|4.2|14.7|3.4|1.3|29|avena|300|||glx||6.5,1.7,35,152,97,0.5,25,0,37,0.4
cas|Avena con agua y fruta|76|1.9|15.8|0.9|1.9|18|avena|300|||egx||4.9,0.2,1.1,131,7.9,0.6,24,2,0.7,0
cas|Cereal de maíz con leche|97|3.6|14.5|2.9|0.4|36|hojuelas|270|||glx||5.5,1.7,127,136,100,3.5,13.5,2.6,100,1.1
cas|Yogur con granola y fresas|99|3.6|13|3.8|1.3|66|yogur|250|||eglnx|cjs|6.8,1.5,44,170,87,0.6,10.8,14.4,17.5,0.3
cas|Pan tostado con aguacate|211|4.6|25.7|10.9|5.3|108|p-aguacatepan||80|rebanada|gx|hjls|2.5,1.6,691,360,53,1.6,28,5.4,4.3,0
cas|Pan con aguacate y huevo|214|8.3|14.5|14|3.9|79|p-aguacatepan||145|rebanada|ghx|jls|1.6,2.4,432,285,64,1.3,33,3,54,0.4
cas|Pan tostado con mantequilla y mermelada|338|5.6|52|12.2|2|115|pantostado||50|rebanada|glx|hjs|17.3,6.6,408,103,80,2.1,17,2.5,82,0
cas|Pan tostado con crema de cacahuate|406|14|42.4|21.8|3.7|122|pantostado||48|rebanada|cgx|hjlns|7.8,4.4,495,291,93,2.7,79,0,0,0
rap|Sándwich de panela con aguacate|198|10.1|18.2|9.8|3.7|97|p-sandwich||175|sándwich|glx|hjs|2.5,4.8,327,244,214,1.1,,4,,
rap|Sándwich de pollo con verdura|164|15.9|15.6|4.1|3|119|p-sandwich||190|sándwich|gox|hjls|1.9,0.8,178,279,63,1.4,41,3,38,0.1
cas|Fruta con chile y limón|36|0.7|8.9|0.2|1.9|35|mango|250|||x||5.8,0,157,141,12.7,0.3,10.8,17.8,22,0
cas|Mango con chile y limón|58|0.8|14.7|0.4|1.7|57|mango|200|||x||12.9,0.1,195,163,12.4,0.2,9.7,36,51,0
cas|Jícama con chile y limón|37|0.7|8.9|0.1|4.7|25|jicama|170|||x||1.8,0,232,145,13.8,0.6,11.4,21,1.1,0
cas|Pepino con chile y limón|16|0.7|4.1|0.1|0.7|25|pepino|200|||x||1.7,0,196,143,17.2,0.3,12.4,4.6,4.8,0
pos|Bionico|131|2.3|19.1|5.8|2|68|yogur|300|||eglnx|cjs|13,3.2,28,250,50,0.5,18.1,30,67,0.1
pos|Fresas con crema|100|1|14.5|4.8|1.4|77|fresa|220|||lx||12.3,2.4,8.1,134,35,0.3,11.2,40,30,0
pos|Plátanos fritos con crema|191|1.6|27.6|9.6|1.7|52|machoplatano|180|||lx||15.1,2.3,18.3,383,39,0.5,27,8.2,55,0.1
pos|Capirotada|257|7.2|37.9|9.1|1.3|51|p-panfrances|200|||cglx|jns|21,2.4,290,149,110,1.5,26,0.1,29,0.2
pos|Camote enmielado|119|1.1|28.9|0.1|2|39|camote|180|||x||19.2,0,26,207,35,0.7,15.9,10.3,634,0
pos|Calabaza en tacha|78|0.6|19.7|0.1|0.9|35|castillacalabaza|190|||x||17.4,0,5.7,211,27,0.6,8.9,3.8,235,0
pos|Gelatina de leche|96|2.6|15.4|2.7|0|27|flan|150|||lox||15.6,1.6,37,113,97,0,8.5,0,39,0.4
pos|Obleas con cajeta|333|6.8|58.4|8|0.7|161|cajeta||25|oblea|glx|cjns|44,4.7,177,341,201,0.2,23,2.1,59,0.3
bot|Alegría de amaranto|353|9|69.3|6.4|4.1|121|barragranola||35|alegría|ex|cn|35,1.3,4.6,370,89,4.7,164,2.6,0.1,0
bot|Cocada|419|4|37.9|30.4|7.5|102|cocorallado||35|cocada|lx||30,27,29,286,44,1.5,44,0.7,13.1,0.1
bot|Jamoncillo de leche|337|8.3|49.2|13|0.5|107|cajeta||25|pieza|lnx|c|48,5.4,114,367,262,0.4,36,2.4,67,0.4
bot|Dulce de tamarindo|283|1.7|73.5|0.4|3.1|150|tamarindo||25|pieza|x||59,0.2,1567,378,46,1.7,55,2.1,1.2,0
bot|Cacahuates enchilados|588|23.6|20.6|50.4|8.1|79|cacahuate|30|||cx|n|4.7,7.6,393,613,56,1.5,172,0,0,0
bot|Pepitas saladas|552|29.8|10.6|48.3|5.9|188|castilla|30|||x|cn|1.4,8.6,524,798,46,8.7,584,1.9,1,0
beb|Licuado de plátano|76|2.5|12.1|2.3|0.7|31|p-licuadob|350|||lx||9.2,1.3,30,194,80,0.1,14.6,2.5,33,0.3
beb|Licuado de fresa|61|2.3|8.4|2.2|0.6|46|p-licuado|350|||lx||7.7,1.3,29,135,80,0.1,10.6,18.1,31,0.3
beb|Licuado de papaya|62|2.2|9|2.2|0.6|36|p-licuadon|350|||lx||8.1,1.3,30,146,79,0.1,13.4,20,45,0.3
beb|Licuado de mamey|88|2.5|15.2|2.4|1.5|45|p-licuadon|350|||lx||11.9,1.4,32,218,83,0.2,10,6.4,34,0.3
beb|Licuado de avena con plátano|100|3.3|16.3|2.7|1.5|35|p-licuadob|380|||eglx||8.5,1.3,29,205,78,0.4,24,2.2,30,0.3
beb|Jugo verde|38|0.7|9|0.2|0.8|39|kiwi|300|||x||6.8,0,11,180,29,0.3,14.3,39,13.2,0
beb|Agua de limón|28|0|7.4|0|0.2|6|limon|250|||x||6.9,0,0.2,6.3,2,0,0.4,1.7,0.1,0
beb|Agua de tamarindo|36|0.1|9.2|0|0.2|9|tamarindo|250|||x||8.4,0,1,20,2.4,0.1,2.9,0.1,0.1,0
beb|Agua de sandía|30|0.2|7.8|0|0.1|11|sandia|250|||x||7.3,0,0.4,38,2.4,0.1,3.4,2.8,9.5,0
beb|Agua de melón|33|0.3|8.2|0.1|0.3|17|melon|250|||x||8.1,0,5.2,86,2.9,0.1,3.8,11.7,54,0
beb|Agua de piña|37|0.2|9.5|0|0.4|16|pina|250|||x||8.5,0,0.4,33,4,0.1,3.6,14.3,0.9,0
beb|Agua de pepino con limón|29|0.2|7.5|0|0.2|9|pepino|250|||x||6.8,0,0.5,34,4.6,0.1,2.8,1.7,1.1,0
beb|Chocolate caliente con leche|87|3.4|12.4|3.3|1|33|lechechocolate|250|||lx|s|11,2,40,163,106,0.4,23,0,42,0.5
beb|Ponche de frutas navideño|48|0.4|12.1|0.2|1.6|22|te|300|||x||8.5,0,2.1,76,17.4,0.3,4.2,26,4.2,0
beb|Tequila con refresco de toronja|67|0.1|8.2|0|0.1|39|limon|300|||x||7.1,0,7.3,3.8,2.4,0.1,0.9,0.8,0.1,0
cas|Pechuga a la plancha con arroz y brócoli|131|12.8|12.9|2.8|0.9|92|p-arrozfrito|375|||ox||0.4,0.5,36,173,18.5,1,20,14.7,19.6,0.1
cas|Pechuga a la plancha con puré y ejotes|123|12.2|8.5|4.3|1.4|110|pechuga|380|||lox|h|1.4,1.5,152,238,25,0.6,22,4.7,25,0.1
cas|Pollo al horno con papas y zanahoria|130|9.8|10.1|5.6|1.3|73|rostizado|380|||ox||1.4,1,55,317,12.6,0.6,19.9,6.5,190,0.1
cas|Pollo al limón con arroz|169|14.5|14.5|5.4|0.3|100|pechuga|320|||lox||0.1,1.5,42,130,12.9,1,18.5,1.1,13.3,0.1
cas|Pollo rostizado con ensalada|125|12.9|1.8|7.6|0.7|138|rostizado|300|||ox||1,1.6,187,245,20,0.7,17.7,3.5,117,0.2
cas|Salmón con papas y espárragos|131|9.1|8.9|6.6|1.2|213|salmon|380|||px||0.7,1,26,337,12.6,0.4,23,8.3,36,1
cas|Salmón con arroz y brócoli|145|9.4|13.1|5.9|0.9|177|salmon|370|||px||0.4,1,31,216,18.5,0.8,20,16.2,42,1
cas|Filete de pescado con arroz y ensalada|114|11.1|11.5|2.5|0.5|77|pescado|370|||px||0.5,0.5,23,213,14.2,0.9,20,2,58,0.7
cas|Bistec con papas y ensalada|119|12.9|8.6|3.5|1.1|131|bistec|360|||ox||0.8,0.8,18.8,300,9.7,1.3,19.2,6.9,59,0.7
cas|Lomo de cerdo con puré de manzana|127|13|7.5|4.9|1.1|110|lomo|300|||klox|h|4.3,2,70,243,8.4,0.4,16.3,2.5,17,0.3
cas|Carne molida con arroz y verduras|169|10.4|15.2|7.1|1.2|95|p-picadillo|350|||ox||1.3,2.2,37,206,20,1.6,18.8,2.5,102,0.9
cas|Arroz con pollo|149|8.7|17|4.9|0.7|58|p-arrozfrito|330|||ox||0.8,0.9,30,128,10.6,1.1,16.6,10.7,16.5,0.1
cas|Arroz con atún|138|7.5|18.9|3.4|0.3|64|p-arrozfrito|260|||hpx|s|0.2,0.6,96,79,11.8,1.3,15,0.1,5.8,0.7
cas|Pasta con atún|148|8.9|19.9|3.5|1.2|62|p-pastacrema|300|||gpx|hs|0.6,0.4,67,93,9.7,1.3,18.3,1,7.6,0.7
cas|Pasta con pollo y verduras|153|11.2|18|3.8|1.6|70|p-pastacrema|340|||gox|h|0.9,0.5,29,147,14.8,1,20,8.1,77,0.1
cas|Pasta con mantequilla y queso|208|7.6|27.1|7.5|1.6|57|p-pastacrema|230|||glx|h|0.6,4.4,136,46,90,1.2,18.8,0,56,0.1
cas|Huevos revueltos con pan tostado|228|10.9|19.6|11.5|1|71|p-revuelto|170|||ghx|jls|2.8,2.6,263,123,72,1.9,15.2,0,92,0.7
cas|Huevo cocido con pan y fruta|118|5.5|18|3|2.8|56|huevo|260|||ghx|jls|7.2,0.8,129,145,50,0.9,22,2.7,30,0.2
cas|Omelette de espinaca|151|10|2|11.4|0.6|71|p-omelette|190|||hlx||1,3.5,174,248,117,1.5,31,8.1,246,0.8
cas|Lentejas guisadas con verduras|97|5.7|14.4|2.3|5.4|17|p-lentejas|300|||x||2.3,0.2,10.3,304,18.3,2.1,25,4.1,104,0
cas|Estofado de res con papas|126|9.7|8.4|5.9|1.1|108|p-guisorojo|350|||ox||1.4,1.9,34,304,9.8,1.3,17.7,6.7,112,1.1
cas|Verduras salteadas|73|1.3|6|5.3|2.2|44|p-fajitasp|200|||x||2.7,0.4,28,261,24,0.4,15.6,48,254,0
cas|Verduras al vapor|30|1.5|6.5|0.3|2.4|35|mixtas|200|||x||2.6,0.1,38,292,31,0.5,17.4,29,317,0
cas|Ensalada mixta con vinagreta|78|0.9|3.2|7.2|1.3|35|p-ensalada|200|||x||1.6,0.5,5.2,199,19.6,0.6,11.5,6.3,188,0
cas|Ensalada de quinoa con garbanzo|127|4.2|17|5.1|3.2|31|p-ensalada|280|||x||2.1,0.4,5.8,198,22,1.4,43,3.3,7.5,0
cas|Ensalada de garbanzo|135|5.3|17.2|5.5|4.7|25|p-ensalada|250|||x||3.5,0.5,5.3,242,33,1.7,32,4.5,9.7,0
cas|Ensalada de lentejas|113|5.7|13.8|4.3|5.2|20|p-ensalada|250|||x||1.8,0.4,2.4,293,16.3,2.1,26,4.4,8.2,0
cas|Ensalada de pasta con verduras|149|3.8|20|6|1.5|31|p-ensalada|250|||gx|h|1,0.6,46,85,13.1,1.2,14.5,4.1,10.2,0
cas|Ensalada de frutas|57|0.7|14.6|0.2|1.6|59|fresa|250|||x||10.3,0,1.2,202,9.6,0.3,12.6,25,4,0
cas|Papa al horno con queso y brócoli|122|4.3|15.4|5.1|1.9|65|papa|320|||lx||0.9,2.9,92,324,89,0.4,22,21,60,0.1
cas|Puré de camote|103|1.5|16.1|3.9|2.2|44|camote|180|||lx||5.4,2.4,55,214,33,0.6,16.8,11.4,733,0
cas|Milanesa de pollo con ensalada|138|14.3|6.3|5.9|1|105|milanesa|260|||ghox|ls|1.3,0.9,84,229,30,1.1,21,3.7,116,0.2
cas|Hígado encebollado|162|17.6|6.3|7.1|0.5|75|higado|200|||ox||1.3,1.9,51,273,11,4.1,17.4,2.7,5034,54
cas|Avena con plátano y canela|108|3.7|17.9|2.7|2|33|avena|330|||glx||6.7,1.3,26,228,73,0.6,31,2.6,27,0.3
cas|Tazón de yogur con fruta y nuez|105|6.6|8.8|5.4|1.4|94|yogur|260|||lnx|cs|5.5,1.1,20,200,74,0.3,21,12.4,53,0.3
cas|Pan tostado con huevo|243|10.6|20.7|12.9|1.1|72|p-sandwich||95|pieza|ghx|jls|2.9,2.6,270,121,73,1.9,15.4,0,86,0.6
cas|Pan tostado con queso cottage y fruta|122|7.4|16.5|3|1.3|106|pantostado||130|pieza|glx|hjs|4.2,1,292,125,71,0.9,13.7,18.1,17.4,0.2
rap|Wrap de pollo con verduras|163|13.7|15.3|5.1|2.1|111|burrito||240|wrap|gox|ls|1.6,1.4,228,243,52,1.6,23,3.4,63,0.1
rap|Wrap de atún|164|9.8|15.7|6.9|1.5|99|burrito||220|wrap|ghpx|ls|1.7,1.6,344,172,56,1.8,18.5,2.6,73,0.9
rap|Bagel con salmón ahumado y queso crema|233|10.8|29.8|7.9|0.9|292|bagel||165|bagel|glpx|hjs|5.4,4.1,430,128,140,2.2,22,0.2,62,0.7
rap|Fish and chips|266|8.5|29.2|12.8|2.4|160|pescadoempanizado|320|||gpx|hjls|0.4,2.1,386,415,16,0.6,29,2.4,1.5,0.6
rap|Papas bravas|311|2.9|35.8|17.5|3|133|papasfritas|220|||hx|gs|3.2,2.7,338,489,16.7,0.7,29,5.4,6.3,0
rap|Poutine|254|6.7|28.5|12.6|2.6|151|papasfritas|320|||glox||0.4,3.3,353,408,135,0.7,27,3.1,20,0.1
rap|Choripán|357|16|25.8|20.9|1.2|129|torta||190|pieza|gkox|ls|2.3,6.9,839,251,31,2.6,24,0.9,8.9,0.9
rap|Bánh mì de cerdo|219|13.7|22|8.3|1.3|100|torta||240|pieza|ghkox|ls|2.5,1.9,303,224,30,2,24,1.7,87,0.2
mun|Espagueti carbonara|201|11|23.1|6.7|1.3|88|p-pastacrema|280|||ghklox||0.6,2.6,255,99,84,1.2,19.9,0,31,0.3
mun|Pasta al pesto|223|7|26.6|9.8|1.6|41|p-guisoverde|270|||glnx|h|0.6,2,176,67,66,1.4,25,0.5,18.2,0.1
mun|Penne arrabbiata|144|4.3|22.5|4|1.6|23|p-bolonesa|300|||gx|h|1.1,0.4,2.2,99,9.3,1,15.6,4.1,11.5,0
mun|Espagueti con mariscos|145|8.8|18.3|3.9|1.2|101|p-bolonesa|350|||gmx|hp|0.8,0.4,53,131,18.1,1.5,21,4.1,17.5,2.4
mun|Fettuccine con camarones a la crema|174|11|19|5.8|1.1|116|p-pastacrema|320|||glmx|hp|0.7,3.1,82,106,73,0.9,23,0.1,47,0
mun|Risotto de champiñones|130|3.8|19.7|4|0.8|59|p-curry|320|||lx||0.7,2.4,81,110,61,1.2,12.6,1.1,30,0.1
mun|Risotto de camarón|135|8.4|17.4|3.4|0.3|99|p-curry|340|||lmx||0.2,2.1,86,90,59,0.9,18.1,0.2,26,0
mun|Ensalada caprese|141|9.6|3.3|10.1|0.7|103|p-ensalada|220|||lx||1.9,4.3,234,171,300,0.3,16,8.1,76,0.3
mun|Bruschetta de jitomate|194|5.5|26|7.9|1.6|71|p-aguacatepan||60|pieza|gx|ls|3.3,1.2,283,166,32,2,21,6.5,23,0
mun|Panini de mozzarella y jitomate|223|11.6|21.3|10.1|1.2|141|p-sandwich||190|panini|glnx||1.7,3.4,500,128,232,1.9,20,2.3,42,0.2
mun|Tortilla española|171|6.2|9.3|12.1|0.9|56|p-omelette|200|||hx||1.3,2.4,55,217,26,0.7,13.9,5.9,63,0.5
mun|Fabada|134|8.8|14.2|4.7|3.5|48|p-lentejas|350|||kox|gls|0.2,1.7,174,366,51,2.2,38,0,0.5,0.2
mun|Salmorejo|123|3.8|9.5|8.1|1.1|68|salsaroja|300|||ghkox|ls|2.3,1.3,182,191,17,0.9,12.7,8.7,37,0.1
mun|Pisto con huevo|77|3|4.1|5.7|1.2|51|p-ahogados|280|||hx||2.4,1.1,25,193,17.6,0.5,12.4,25,73,0.2
mun|Pan con tomate|245|6.8|32.4|10.1|1.7|77|p-aguacatepan||70|pieza|gx|ls|3.6,1.5,363,145,34,2.5,23,4.3,13.2,0
mun|Moussaka|155|8.3|5.6|11.1|1.1|164|p-bolonesa|300|||glox||2.4,3.9,202,194,66,0.7,15.2,2.3,40,0.8
mun|Souvlaki de pollo con pita|162|17.5|13.2|4.4|1.5|139|burrito|280|||glox|hjs|1.5,0.9,152,205,29,1.2,31,1.7,20,0.2
mun|Shawarma de pollo|163|15.3|16.1|4.3|2.1|128|burrito||260|pieza|gjlox|hs|1.8,0.9,165,210,30,1.5,45,2.2,18,0.2
mun|Kebab de cordero con arroz|171|10.6|14.7|7.3|0.4|157|p-fajitas|330|||lox||0.7,3,143,165,17.5,1.3,16.2,9,12.6,1
mun|Hummus con pan pita|207|8.7|32.1|6.2|6|150|hummus|140|||gjx|hls|,0.8,442,203,28,2.7,70,0,,0
mun|Shakshuka|96|4.8|3.5|7|0.9|51|p-ahogados|300|||hx||2.4,1.6,44,182,23,0.6,10.4,25,91,0.4
mun|Cuscús con pollo y verduras|131|9.8|14.6|3.4|1.6|74|p-arrozfrito|350|||gox||1,0.6,26,160,15.4,0.7,16.8,1.8,78,0.1
mun|Tajín de cordero con ciruela|187|13.3|8.9|11.1|1.4|306|p-guisorojo|280|||nox|c|4.8,3.4,174,279,25,1.1,26,1.1,4.2,1.1
mun|Pastel de carne y papa inglés|158|9.5|10.4|8.5|1.4|164|pure|320|||lox|gh|1.6,4,292,299,24,0.9,21,4.6,87,0.9
mun|Salchichas con puré|180|6.2|10.3|12.5|0.8|147|salchicha|320|||gklox|h|0.7,4.9,543,277,23,0.4,16.8,3.1,20,0.3
mun|Desayuno inglés|182|10.1|11.1|10.8|1.5|154|p-rancheros|400|||ghkox|jls|3.1,3.5,427,244,39,1.2,19.3,2,46,0.5
mun|Goulash|128|10.9|6.5|6.3|0.9|129|p-guisorojo|330|||ox||1.4,2.2,29,283,7.3,1.5,17.4,19.1,23,1.2
mun|Schnitzel con papas|181|14.1|13.9|7.5|1.1|136|milanesa|300|||ghlox|s|0.8,2,76,294,18.3,1.5,21,6.6,15.9,0.7
mun|Coq au vin|140|14|2|7.2|0.5|121|p-guisorojo|280|||kox||0.8,1.8,114,232,8.8,0.9,17.2,1.2,4.4,0.2
mun|Croque monsieur|251|14.3|19.2|12.9|1|194|p-sandwich||175|pieza|gklox|hjs|2.8,6.7,706,206,292,1.5,22,0,100,0.5
mun|Ensalada niçoise|108|7.4|7|5.8|1.1|87|p-ensalada|350|||hpx|s|1.3,1.1,117,209,25,1.1,16.7,6.5,37,0.8
mun|Vichyssoise|83|1.1|9.5|4.7|0.9|47|p-crema|300|||lx||1.4,2.6,14.2,163,21,0.5,13.3,6.6,60,0
mun|Pollo katsu con arroz|162|11.2|18.9|4.2|0.7|74|milanesa|370|||ghox|jlps|2.3,0.7,110,131,24,1.2,18.1,4.2,6,0.2
mun|Curry japonés con pollo y arroz|123|8.6|16.6|2.2|0.7|62|p-curry|400|||glox|s|0.7,1,33,149,12.4,0.9,15.9,2.3,78,0.1
mun|Gyudon de res|132|10.5|17.8|1.7|0.5|91|p-arrozfrito|330|||gosx||1.2,0.6,229,126,11.7,1.5,16.5,0.9,0,0.5
mun|Yakisoba de cerdo|146|7.9|16.4|5.3|1.2|53|fideo|320|||ghkosx|jm|0.9,1,192,138,16.4,1.2,21,5,57,0.2
mun|Onigiri de salmón|143|5.8|24.3|2.1|0.4|92|sushi||110|pieza|px|jms|0.1,0.4,14.9,97,14,1.3,18.9,0.6,10.2,0.4
mun|Poke de salmón|141|8.2|14.6|5.4|1.4|143|ceviche|400|||gjpsx|m|0.5,0.9,183,226,24,1,26,2.6,36,0.7
mun|Poke de atún|122|9.9|14.7|2.5|1.4|115|ceviche|400|||gjpsx|m|0.7,0.4,180,259,21,1.2,29,2.2,8.7,0.6
mun|Bulgogi con arroz|152|12.4|17.1|3.5|0.5|113|p-fajitas|340|||gjosx||2.2,0.9,241,139,16.6,1.7,19,0.7,0,0.6
mun|Kimbap|127|4.8|20.1|3|0.8|64|sushi|200|20|pieza|hjkox|glmps|0.7,0.7,122,160,28,1.5,24,2.9,126,0.1
mun|Arroz frito con kimchi|139|3.7|18.7|5.2|0.5|52|p-arrozfrito|320|||hjx|gmps|0.4,0.9,109,68,19.6,1.4,11.7,0,22,0.2
mun|Tofu mapo|116|9.3|1.8|8.4|0.5|93|p-guisorojo|280|||gkosx|j|0.4,1.8,194,153,119,1.2,27,0.2,0.3,0.1
mun|Curry verde tailandés con pollo|119|10.7|3.1|7.3|0.8|119|p-guisoverde|320|||opx|m|,5.8,175,194,15.8,1.4,30,12.5,18.7,0.1
mun|Curry rojo tailandés con res|123|10.9|2.5|7.9|0.6|143|p-curry|320|||opx|m|,6,165,193,13.5,1.9,26,18,24,0.6
mun|Sopa tom yum|22|4.2|1.3|0.1|0.4|68|p-guisorojo|400|||mpx|s|0.6,0,175,110,14.2,0.3,12.1,2.5,4.3,0
mun|Satay de pollo con salsa de cacahuate|223|24.6|6.1|11.3|0.6|180|p-fajitasp|170|||cgosx|mn|4.2,4.4,265,285,19.5,1.4,48,0.1,4.2,0.2
mun|Rollo fresco vietnamita|82|6.3|13.6|0.2|1.2|93|burrito||85|rollo|mx|ps|0.8,0,157,139,28,0.4,14.2,1.6,173,0
mun|Pad see ew de pollo|122|8.6|14.7|2.9|0.8|75|fideo|330|||ghosx|mp|0.1,0.5,337,100,15.4,0.4,12.1,3.2,8,0.1
mun|Nasi goreng|152|8|18.1|4.9|0.3|44|p-arrozfrito|330|||ghosx|mp|0.4,0.9,211,86,17.1,1.1,15.1,0.2,23,0.2
mun|Laksa de camarón|85|4.6|7.8|4.1|0.4|80|p-curry|450|||mpx|gs|,3.6,196,92,16,0.8,18.7,0.9,0.1,0
mun|Res estilo mongol|201|21.7|7.3|9.1|0.3|207|p-fajitas|220|||gosx|j|6.1,1.7,428,229,10.7,1.9,21,1.2,0,1.2
mun|Pollo con nuez de la India|181|18.1|5.5|9.6|1|157|p-fajitasp|240|||gnosx|cj|1.9,1.5,314,276,16.7,1.3,51,28,37,0.1
mun|Pollo tikka masala|129|14.8|2.6|6.3|0.5|122|p-curry|280|||lox||1.7,3.1,39,216,24,0.6,18.3,4.9,61,0.2
mun|Pollo a la mantequilla estilo indio|173|12.1|2.2|12.8|0.5|107|p-curry|280|||lox|n|1.4,6.4,88,218,17.5,0.6,15.9,4.6,95,0.2
mun|Garbanzos masala|138|5.8|18.6|5|5.1|25|p-guisorojo|270|||x||4,0.4,6,254,35,1.9,33,5.1,11.8,0
mun|Papa con coliflor estilo indio|85|1.6|10.6|4.4|1.8|38|p-curry|240|||x||1.6,0.3,8.5,248,9.9,0.3,14.3,25,6,0
mun|Dal con arroz|131|5.6|22.1|2.3|4.1|14|p-lentejas|350|||x||1.1,0.2,1.7,210,14.2,2.1,23,1.6,2.8,0
mun|Raita de pepino|46|2.6|4.3|2.2|0.2|41|yogur|120|||lx||3.7,1.4,354,151,86,0.2,12.2,1.2,19.6,0.3
mun|Lomo saltado|166|10.5|17.2|5.8|1.2|122|p-fajitas|400|||gosx||0.9,1.1,165,251,12.5,1.3,19.8,3.4,5.2,0.5
mun|Ají de gallina|175|12|16.9|6.4|0.6|84|p-curry|360|||glnox|chjs|0.5,1.7,95,159,85,1.1,23,1.2,6.3,0.1
mun|Arroz chaufa|150|8.4|18.5|4.3|0.3|46|p-arrozfrito|350|||ghosx|j|0.2,0.8,215,87,16.7,1.1,15.7,0.3,19.6,0.2
mun|Causa de atún|125|5.5|14|5.5|1.7|73|p-tortitas|280|||hpx|s|0.7,0.8,88,328,8.3,0.6,22,9.3,4.9,0.5
mun|Papa a la huancaína|157|5.2|14.9|8.7|1.2|53|papa|260|||hlx|g|1,2.9,130,309,120,0.3,21,8.7,38,0.3
mun|Ceviche peruano|91|12.2|8.6|1.4|1.4|102|ceviche|300|||px||1.9,0.4,289,272,18,0.6,24,7.8,159,0.8
mun|Arepa con queso|232|8.4|29.2|9.6|2.4|52|sope||130|arepa|lx||1.3,4.7,231,135,217,3.2,41,0,76,0.5
mun|Arepa de pollo y aguacate|208|10.5|21|9.4|2.9|79|sope||190|arepa|hox|s|0.5,1.5,60,215,41,2.5,36,1.7,4,0.1
mun|Pabellón criollo|170|9.4|20.7|5.6|2.6|81|p-picadillo|420|||ox||2.9,1.5,17.8,265,11.1,1.8,32,2.2,9.1,0.8
mun|Bandeja paisa|194|12.1|17.1|8.6|2.9|87|p-picadillo|540|||hkox|gls|1.8,2.9,174,297,25,1.6,26,2,20,0.7
mun|Milanesa napolitana|205|21.3|6.2|10.1|0.5|189|milanesa|270|||ghklox|s|1,3.1,300,232,147,1.7,20,2,32,1
mun|Feijoada|162|13.4|13.1|6.1|4.7|73|p-lentejas|330|||kox|gls|0.2,2.2,164,311,17,1.5,45,0.1,1,0.3
mun|Moqueca de pescado|123|12.1|2.5|7.6|0.5|114|p-curry|300|||px||1.2,4.4,28,282,13.6,1.1,28,16.6,24,0.8
mun|Ropa vieja con arroz|150|10.2|12.6|6.1|0.6|108|tinga|330|||ox||0.9,1.9,25,185,8.2,1.7,15.4,16,23,1.1
mun|Mofongo|190|4.9|27.3|8.1|2|63|machoplatano|240|||kox||12,1.3,126,414,7.5,0.6,29,10,39,0
mun|Sancocho|67|4.7|11.1|0.6|0.7|43|caldo|450|||ox||1.8,0.1,9.6,123,4.4,0.3,10.7,4.5,6.2,0
mun|Gallo pinto|151|4.9|25|3.4|3.5|14|p-arrozfrito|230|||x||0.3,0.3,1.1,156,16.4,1.5,33,0.3,0,0
mun|Arroz jollof|123|2.1|20.2|3.6|0.7|22|p-arrozfrito|300|||x||1,0.3,2.1,91,9.6,0.9,11.4,13.1,21,0
mun|Tazón de quinoa y verduras|135|4.8|18|5.3|4.2|57|p-ensalada|380|||jx||2.5,0.7,22,296,38,1.9,61,7.2,222,0
pos|Panna cotta|247|2.1|16.1|19.5|0|70|flan|120|||lox||15.7,11,26,97,71,0,6.6,0.3,185,0.2
pos|Crème brûlée|312|3.8|17.7|25.3|0|86|flan|120|||hlx||17.1,13.7,39,89,50,0.3,5.9,0.4,242,0.2
pos|Alfajor|376|6.9|65.5|9.5|2.3|117|galletaavena||45|alfajor|glx|chjns|31,5,290,321,84,0.1,26,0.9,25,0.2
pos|Fresas con chocolate|126|1.9|14.1|7.4|3.5|129|fresa|120|||x|cghlns|8.1,4.1,4.2,247,26,2.3,49,49,1.2,0.1
pos|Affogato|152|2.6|17.2|8|0.5|90|helado|130|||lx|chn|15.5,5,59,159,94,0.1,11,0.4,86,0.3
beb|Té matcha con leche|65|2.8|7|2.9|0|26|kiwi|300|||lx||7.2,1.7,39,119,102,0,9,0,41,0.5
beb|Lassi de mango|61|2|10.2|1.7|0.5|43|p-licuadon|300|||lx||9.8,1.1,23,128,64,0.1,9,11.2,30,0.2
beb|Smoothie de plátano con crema de cacahuate|108|3.8|11.7|5.7|1.2|40|p-licuadob|350|||clx|n|7.7,1.9,57,233,74,0.2,27,2.7,29,0.3`;
const HECHOS = { cas: 1, rap: 1, mun: 1, mex: 1, pos: 1, bot: 1 };
for (const l of PLATOS.split('\n')) {
  const [c, n, k, p, h, f, fi, pr, img, po, u, un, t, tz, m, fa] = l.split('|'), x = {};
  m.split(',').forEach((v, i) => { if (v !== '') x[MASN[i]] = +v; });
  FOODS.push({ id: idDe(n), n, c, k: +k, p: +p, h: +h, f: +f, fi: +fi, pr: +pr, fa: +fa || 1, u: +u || 0, un, t, x, img, po: +po || +u, ...(tz ? { tz } : {}) });
}
// lo que ya estaba, en su grupo nuevo
const GRUPO = { cas: 'caldo-de-pollo-con-verduras', rap: 'pizza-de-queso hamburguesa-sencilla hot-dog papas-a-la-francesa', mun: 'rollo-de-sushi', pos: 'concha flan helado-de-vainilla galletas-marias galletas-de-avena pan-dulce-surtido cuernito dona-glaseada hot-cakes gelatina-de-agua', bot: 'chocolate-oscuro-70 papas-fritas-de-bolsa totopos palomitas-con-mantequilla cacahuates-japoneses mazapan-de-cacahuate barra-de-granola ate-de-fruta' };
for (const g in GRUPO) for (const i of GRUPO[g].split(' ')) FOODS.find(f => f.id === i).c = g;
// otras formas de llamarles; las marcas llevan a uno parecido
const SINON2 = { 'crema-de-avellana-con-cacao': 'nutella nutela', 'crema-de-cacahuate': 'mantequilla de mani cacahuate peanut butter crema de mani', 'galletas-de-arroz': 'tortitas tostadas de arroz inflado salmas', 'cacahuate': 'mani', 'torta-de-tamal': 'guajolota', 'menudo': 'pancita panza mondongo', 'pastel-azteca': 'budin azteca', 'pay-de-queso': 'cheesecake tarta', 'pay-de-queso-con-fruta': 'cheesecake tarta', 'pay-de-queso-con-chocolate': 'cheesecake', 'hot-cakes': 'hotcakes panqueques pancakes', 'hot-cakes-con-fruta': 'hotcakes panqueques', 'waffle': 'wafle gofre', 'chocolate-caliente-con-leche': 'cocoa choco milk', 'leche-con-chocolate': 'choco milk chocomilk malteada', 'papas-a-la-francesa': 'fritas mcdonalds', 'nuggets-de-comida-rapida': 'mcnuggets', 'galleta-sandwich-de-chocolate': 'oreo', 'galleta-sandwich-de-vainilla': 'emperador', 'galleta-con-chispas-de-chocolate': 'chokis chips ahoy', 'galletas-saladas-con-mantequilla': 'ritz', 'pastelito-relleno-de-chocolate': 'gansito pinguinos choco roles', 'pastelito-relleno-de-vainilla': 'submarinos twinkie', 'panque': 'mantecada', 'muffin-de-vainilla': 'mantecada panquecito', 'chocolate-con-galleta': 'kit kat kitkat', 'chocolate-con-cacahuate-y-turron': 'snickers', 'chocolate-con-crema-de-cacahuate': 'reeses', 'chocolate-relleno-de-caramelo': 'milky way carlos quinto', 'chocolate-con-leche': 'hersheys carlos v kiss', 'confitados-de-chocolate': 'm&m lunetas', 'confitados-de-chocolate-con-cacahuate': 'm&m lunetas', 'chocolate-con-almendras': 'ferrero', 'frituras-de-maiz-con-queso': 'cheetos chetos', 'totopos-sabor-queso': 'doritos nachos', 'frituras-de-maiz-saladas': 'fritos', 'papas-apiladas-de-tubo': 'pringles', 'papas-fritas-de-bolsa': 'sabritas ruffles', 'papas-adobadas': 'sabritas', 'cereal-de-maiz-azucarado': 'zucaritas', 'arroz-inflado-con-chocolate': 'choco krispis', 'aritos-de-avena-con-miel': 'cheerios', 'aritos-de-avena': 'cheerios', 'aritos-de-fruta': 'froot loops', 'hojuelas-de-maiz': 'corn flakes', 'hojuelas-de-salvado': 'all bran', 'bebida-energetica': 'red bull monster vive 100', 'sopa-instantanea-de-vaso': 'maruchan nissin ramen', 'frappe-de-cafe': 'frappuccino starbucks', 'frappe-de-cafe-con-crema-batida': 'frappuccino starbucks', 'bebida-deportiva': 'gatorade powerade', 'suero-oral-con-electrolitos': 'electrolit pedialyte', 'refresco-de-sabor': 'fanta sprite squirt mundet', 'te-helado-embotellado': 'fuze lipton arizona', 'gomitas': 'panditas', 'yogur-para-beber': 'danup', 'costillas-bbq': 'ribs', 'alitas-picantes-estilo-bufalo': 'wings boneless', 'alitas-bbq': 'wings boneless', 'dogo-estilo-sonora': 'hot dog jocho', 'hot-dog': 'jocho perro caliente', 'elote-preparado': 'esquite', 'dumplings-al-vapor': 'gyoza', 'dumplings-fritos': 'gyoza', 'cuernito': 'croissant', 'pan-frances': 'torrijas french toast', 'nieve-de-agua': 'sorbete limon', 'cerveza': 'chela', 'jugo-verde': 'jugo nopal', 'enmoladas-de-pollo': 'enchiladas de mole', 'refresco-de-cola': 'coca pepsi' };
for (const i in SINON2) { if (!FOODS.some(f => f.id === i)) throw new Error('sin alimento ' + i); SINON[i] = ((SINON[i] || '') + ' ' + SINON2[i]).trim(); }
// ---- fin de platillos ----
if (typeof module !== 'undefined') module.exports = { CATS, HECHOS, FOODS, idDe, SINFI, SINON };
