// Base de alimentos de Numi. Valores de tablas de composición, por 100 g tal como se comen. Los antojitos sin registro propio se calculan con sus ingredientes.
// nombre | kcal | proteína | carbos | grasa | fibra | $ por kg de compra | g que compras por cada g que comes | g por pieza | nombre de pieza | marcas
// Marcas: d desayuno · l lácteo · g gluten · n nuez · c cacahuate · m marisco · p pescado · h huevo · s soya · k cerdo
//         o contiene carne · e contiene producto animal (no vegano) · x no se usa al armar platos · y da sabor o es para cocinar: nunca es un plato
const CATS = {
  ave: 'Aves', res: 'Res y cerdo', mar: 'Pescados y mariscos', hue: 'Huevo', lac: 'Lácteos', leg: 'Leguminosas',
  soy: 'Proteína vegetal', cer: 'Cereales y tubérculos', pan: 'Tortilla y pan', ver: 'Verduras', fru: 'Frutas',
  gra: 'Grasas y semillas', cas: 'Platos de diario', mun: 'Cocinas del mundo', rap: 'Comida rápida', mex: 'Cocina mexicana', mrc: 'Productos de marca', pos: 'Pan dulce y postres', bot: 'Botanas y dulces', beb: 'Bebidas', ext: 'Salsas y extras'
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
beb|Smoothie de plátano con crema de cacahuate|108|3.8|11.7|5.7|1.2|40|p-licuadob|350|||clx|n|7.7,1.9,57,233,74,0.2,27,2.7,29,0.3
ave|Pechuga de pollo con piel cocida|206|25.7|0|10.6|0|140|pechuga|120|||x||0,2.5,329,292,7,0.5,24,0,17,0.2|1.4
ave|Muslo de pollo con piel cocido|243|22.6|0|16.3|0|90|muslo|120|||x||0,4.3,406,246,9,1.1,21,0,16,0.4|1.6
ave|Pierna de pollo con piel cocida|204|22.7|0|11.9|0|80|pierna|120|||x||0,2.9,427,240,11,1.1,21,0,12,0.4|1.7
ave|Pechuga rostizada sin piel|144|28|0|3.6|0|161|rostizado|120|||x||0,0.9,328,284,13,0.5,25,0,5,0.3|1.5
ave|Muslo rostizado sin piel|193|24.1|0|10.7|0|161|rostizado|100|||x||0,2.8,335,262,13,1,21,0,13,0.5|1.6
ave|Alitas de pollo rostizadas|257|23.4|0.6|18|0|110|alitas||30|alita|x||0.6,4.6,579,285,33,0.9,23,0,26,0.5|2.2
ave|Pollo enlatado|185|25.3|0.9|8.1|0|250|deshebrado|85|||x||0,2.2,482,153,14,1.3,19,0,53,1
ave|Hígado de pollo cocido|189|20|6.5|8.7|0.2|70|higado|100|||x||0,2.6,453,232,11,10.1,20,16.3,2808,15.1|1.4
ave|Mollejas de pollo cocidas|153|30.2|0|2.7|0|70|higado|100|||x||0,0.7,363,178,17,3.2,3,0,0,1|1.4
ave|Patas de pollo cocidas|215|19.4|0.2|14.6|0|50|alitas|100|||x||0,3.9,67,31,88,0.9,5,0,30,0.5|1.5
ave|Pechuga de pollo en rebanadas|98|17.4|2.9|1.9|0|190|jamonpavo||20|rebanada|dx|gls|0.8,0.6,1032,360,11,0.4,26,0,2,0.1
ave|Pechuga de pavo en rebanadas|106|14.8|2.2|3.8|0|200|jamonpavo||20|rebanada|dx|gls|0.9,0.9,810,371,14,0.4,19,0,0,0.4
ave|Muslo de pavo cocido|161|26.9|0|6|0|180|muslo|120|||x||0,1.8,458,225,17,1.3,26,0,5,1.6|1.6
ave|Pierna de pavo rostizada|203|26.9|0|10.1|0|170|pierna|150|||x||0,3.1,442,262,27,1.9,23,0,5,0.8|1.6
ave|Tocino de pavo|368|29.5|4.2|25.9|0|240|tocino||8|rebanada|dx|gls|4.2,6.9,2021,666,163,2.6,30,0,19,1.9|1.6
ave|Salchicha fresca de pollo o pavo|193|19.7|1.1|12.2|0|180|salchicha||75|pieza|x|gls|0,3,705,365,38,1.4,22,0,0,1.4|1.2
ave|Codorniz cocida|226|25|0|14|0|320|muslo|100|||x||0,3.9,214,215,15,4.4,22,2.3,70,0.4|1.7
ave|Pato rostizado con piel|336|18.9|0|28.2|0|350|rostizado|120|||x||0,9.6,221,203,11,2.7,16,0,63,0.3|1.7
res|Rib eye cocido|289|23.5|0|21.6|0|480|bistec|180|||x||0,9.6,361,258,11,2.2,22,0,8,2.1|1.35
res|T-bone cocido|274|25.2|0|18.4|0|420|bistec|180|||x||0,7.4,371,255,19,3,20,0,7,2|1.6
res|New York cocido|262|26.2|0|16.7|0|450|bistec|180|||x||0,6.6,361,325,19,1.7,22,0,0,1.6|1.35
res|Sirloin cocido|262|26.2|0|16.7|0|300|bistec|150|||x||0,6.6,361,325,19,1.7,22,0,0,1.6|1.35
res|Diezmillo cocido|225|26|0.2|13.4|0|210|bistec|150|||x||0,5.6,380,308,13,3.2,23,0,7,3.6|1.4
res|Pulpa de res cocida|166|29.7|0|4.3|0|210|bistec|120|||x||0,1.8,382,430,18,3.2,17,0,5,2.3|1.4
res|Carne de res para guisar cocida|251|28.4|0|15.4|0|190|chambarete|120|||x||0,6.1,370,282,14,2.9,20,0,5,3.2|1.5
res|Costilla de res en salsa|253|18.2|12.1|14.1|0.3|190|costilla|150|||x|gs|9.9,5.5,650,293,23,1.3,19,0.2,3,1.1|2
res|Pecho de res cocido|231|29.4|0|12|0|200|falda|120|||x||0,4.6,377,285,10,2.7,22,0,1,2.6|1.5
res|Roast beef|206|29.1|0|9.7|0|260|bistec|100|||x||0,3.8,372,332,15,2.9,18,0,4,2.6|1.4
res|Rabo de res cocido|257|25.9|0|16.5|0|190|chambarete|120|||x||0,6.7,357,269,13,2.2,20,0,3,1.8|2
res|Lengua de res cocida|282|19.1|0|22.1|0|260|chambarete|100|||x||0,8.1,372,183,5,2.6,15,1.3,0,3.1|1.6
res|Panza de res cocida|89|12.6|0|3.9|0|110|falda|100|||x||0,1.3,425,70,72,0.6,14,0,0,1.1|1.6
res|Corazón de res cocido|164|28.3|0.2|4.7|0|90|higado|100|||x||0,1.4,366,217,5,6.3,21,0,0,10.7|1.5
res|Riñón de res cocido|157|27.1|0|4.6|0|80|higado|100|||x||0,1.4,400,134,19,5.8,12,0,0,25|1.5
res|Carne seca en tiras|410|33.2|11|25.6|1.8|700|cecina|30|||x|gs|9,10.8,1785,597,20,5.4,51,0,0,1
res|Carne en salmuera cocida|251|18.2|0.5|19|0|320|cecina|85|||x|gs|0,6.3,973,145,8,1.9,12,0,0,1.6|1.4
res|Filete de cerdo cocido|134|24.7|0.1|3.4|0|170|lomo|120|||kx||0,1.2,339,462,6,1.1,28,0,0,0.5|1.35
res|Panceta de cerdo cocida|404|26.6|0|32.2|0|170|chicharron|80|||kx||0,11.7,448,284,55,1.1,20,0,10,0.9|1.6
res|Bistec de cerdo cocido|264|25.2|0|17.4|0|130|chuleta|120|||kx||0,6.5,316,323,26,1.7,22,0,1,0.9|1.4
res|Patitas de cerdo cocidas|236|21.8|0|15.9|0|70|costilla|100|||kx||0,4.3,380,33,0,1,5,0,0,0.4|2
res|Mortadela|311|16.4|3.1|25.4|0|180|jamon||20|rebanada|kx|glns|0,9.5,1246,163,18,1.4,11,0,0,1.5
res|Salchicha boloña|281|10.3|6.3|23.8|0|120|jamon||28|rebanada|kx|gls|2,7.4,1100,320,125,1.2,15,0,0,0.5
res|Paté de hígado|201|13.5|6.6|13.1|0|380|refritos||15|cucharada|xy|ghl|0,4,386,95,10,9.2,13,10,217,8.1
res|Morcilla|379|14.6|1.3|34.5|0|160|chorizo|60|||kx|gl|1.3,13.4,680,38,6,6.4,8,0,0,1
res|Salchicha de cerdo para desayuno|325|18.5|1.4|27.3|0|170|salchicha||25|pieza|kx|gls|1.1,8.8,814,342,9,1.2,16,0,28,1|1.3
res|Salchicha polaca|337|12.5|5|29.7|0|180|salchicha||80|pieza|kx|gls|2.4,9.9,1062,306,42,1,16,14.7,9,0.7|1.1
res|Salchicha de res|310|11.7|2.9|28|0|170|salchicha||50|pieza|x|gls|1.3,11.4,828,326,15,1.1,11,0,3,0.8
res|Salchicha para hot dog|277|9.7|5|24.2|0|100|salchicha||45|pieza|kx|gls|2.8,7.6,828,341,106,1,10,18,26,0.6
res|Salchichas vienesas en lata|230|10.5|2.6|19.4|0|200|salchicha||16|pieza|kx|gls|0,7.1,879,101,10,0.9,7,0,0,1
res|Queso de puerco|157|13.8|0|10.9|0|140|jamon||28|rebanada|kx|gls|0,3.4,941,31,16,1.5,9,0,0,1.1
res|Lomo canadiense|146|28.3|1.8|2.8|0|260|jamon||28|rebanada|kx|gls|1.2,1,993,999,7,0.6,27,0,0,0.4|1.2
res|Cabrito cocido|142|26.9|0|3|0|380|barbacoa|120|||x||0,0.9,392,402,17,3.7,0,0,0,1.2|1.6
res|Venado cocido|167|28.1|0|5.3|0|450|filetered|120|||x||0,2.7,374,378,10,3.7,27,0,0,2.1|1.4
res|Bisonte cocido|178|25.3|0|8.6|0|480|filetered|120|||x||0,3.5,383,350,14,3.2,23,0,0,2.4|1.4
mar|Robalo cocido|161|22.9|0|7|0|280|blanco|120|||px||0,1.8,300,319,13,0.4,51,0,69,0.3|1.5
mar|Bagre cocido|189|18.9|0|11.9|0|130|blanco|120|||px||0,2.8,337,376,11,0.3,24,0,20,3.2|1.4
mar|Lenguado cocido|128|15.4|0|6.9|0|260|blanco|120|||px||0,1.7,316,199,27,0.2,22,0,31,1.3|1.4
mar|Halibut cocido|111|22.5|0|1.6|0|480|blanco|120|||px||0,0.4,82,528,9,0.2,28,0,22,1.3|1.3
mar|Eglefino cocido|126|20.3|0|5.1|0|320|blanco|120|||px||0,1.3,300,356,14,0.2,26,0,38,2|1.3
mar|Arenque cocido|203|23|0|11.6|0|200|sardina|100|||px||0,2.6,115,419,74,1.4,41,0.7,36,13.1|1.3
mar|Caballa cocida|237|24.9|0|14.3|0|160|sardina|120|||px||0,4,322,505,29,1.4,35,2,40,4.9|1.4
mar|Macarela en lata|156|23.2|0|6.3|0|130|sardina|85|||px||0,1.9,379,194,241,2,37,0.9,130,6.9|1.1
mar|Lisa cocida|150|24.8|0|4.9|0|120|blanco|120|||px||,1.4,71,458,31,1.4,33,1.2,42,0.2|1.5
mar|Perca cocida|139|19|0|6.5|0|220|blanco|120|||px||0,1.5,309,233,36,0.3,29,0,33,1.7|1.4
mar|Pámpano cocido|244|23|0|16.3|0|260|blanco|120|||px||0,5.5,296,474,28,0.8,34,0,62,1.4|1.5
mar|Pez espada cocido|172|23.5|0|7.9|0|380|atunfresco|120|||px||0,1.9,97,499,6,0.5,35,0,43,1.6|1.3
mar|Dorado o mahi mahi cocido|109|23.7|0|0.9|0|280|blanco|120|||px||,0.2,113,533,19,1.4,38,0,62,0.7|1.3
mar|Rape cocido|97|18.6|0|2|0|420|blanco|120|||px||,,23,513,10,0.4,27,1,14,1|1.3
mar|Rodaballo cocido|122|20.6|0|3.8|0|480|blanco|120|||px||,,192,305,23,0.5,65,1.7,12,2.5|1.4
mar|Anguila cocida|236|23.7|0|15|0|600|sardina|100|||px||,3,65,349,26,0.6,26,1.8,1137,2.9|1.3
mar|Carpa cocida|162|22.9|0|7.2|0|90|blanco|120|||px||,1.4,63,427,52,1.6,38,1.6,10,1.5|1.6
mar|Salmón enlatado|136|24.6|0|4.2|0|320|salmon|85|||px||0,0.7,378,326,60,0.6,24,0,20,5|1.1
mar|Salmón rojo cocido|156|26.5|0|5.6|0|520|salmon|120|||px||0,1,92,436,11,0.5,36,0,58,4.5|1.25
mar|Sardina en aceite|208|24.6|0|11.5|0|140|sardina|85|||px||0,1.5,307,397,382,2.9,39,0,32,8.9|1.2
mar|Pescado ahumado|116|25.2|0|1|0|450|trucha|60|||px||0,0.2,763,415,49,1.4,54,0,24,1.6
mar|Salmón crudo para sashimi|188|20.4|0|11.2|0|420|salmon|90|||px||0,2.5,63,364,8,0.3,27,2.9,52,3.5|1.1
mar|Tilapia frita|237|17.2|11.7|13.5|0.5|130|pescado|120|||px||0.2,2.1,383,254,22,1.3,25,0,3,1.1|1.4
mar|Caviar|264|24.6|4|17.9|0|4000|sardina||16|cucharada|pxy||0,4.1,1500,181,275,11.9,300,0,271,20
mar|Langosta cocida|97|20.9|0|1|0|750|camaron|120|||mx||0,0.2,535,253,106,0.3,48,0,1,1.3|2.5
mar|Cangrejo cocido|115|23.7|0|1.5|0|500|jaiba|100|||mx||,0.2,691,200,33,2.9,63,7.2,52,10.4|2.2
mar|Cangrejo enlatado|83|17.9|0|0.7|0|420|jaiba|85|||mx||0,0.2,563,259,91,0.5,36,3.3,1,3.3
mar|Cangrejo de río cocido|97|20.2|0|1.2|0|260|camaron|100|||mx||0,0.2,73,382,34,1.1,34,1.2,19,2.1|2.5
mar|Ostión fresco|51|5.7|2.7|1.7|0|250|ostion||14|pieza|mx||0.6,0.5,85,156,59,4.6,18,0,13,8.8|1.2
mar|Almejas en lata|108|18.3|4.5|1.2|0|320|ostion|85|||mx||0,0.2,70,52,49,1.8,24,0,101,12.7|1.2
mar|Camarón asado|110|17.3|1.2|3.6|0|260|camaron|120|||mx||0,0.9,359,144,69,0.3,28,0,75,1.2|1.6
mar|Camarón seco|250|51.1|0|3.4|0|500|camaron|20|||mxy||0,0.5,2175,200,362,5.3,82,10.2,0,1.9
mar|Calamar frito|234|13.8|14.1|13.2|0.5|280|calamar|100|||mx|gh|0.2,1.9,377,211,39,1.4,30,2.9,10,0.9|1.3
mar|Caracoles cocidos|158|20|2.5|6.9|0|600|ostion|60|||mx||0,1.1,287,474,13,4.4,310,0,35,0.5
mar|Ancas de rana empanizadas|220|14.4|11.7|12.4|0.5|450|alitas|100|||gx|hl|0.2,1.7,387,241,28,2,20,0,14,0.3|1.6
hue|Yema de huevo|328|16.2|1|28.8|0|60|huevo||17|yema|hxy||0.6,9.6,48,109,129,2.7,5,0,381,1.9
hue|Huevo frito en mantequilla|182|11.6|0.9|14.6|0|60|huevo||46|huevo|dhlx||0.2,6,263,125,46,1.6,10,0,217,0.8|1.1
hue|Huevo frito sin grasa|149|12.2|1.2|10.6|0|60|huevo||46|huevo|dhx||0.2,3.2,243,130,48,1.6,11,0,178,0.8|1.1
hue|Huevo de pato cocido|224|12|1.4|18.6|0|120|huevo||70|huevo|hx||0.9,4.9,264,208,60,3.6,16,0,206,4|1.15
lac|Leche de cabra|69|3.6|4.5|4.1|0|60|leche|250|||dlx||4.5,2.7,50,204,134,0.1,14,1.3,57,0.1
lac|Leche entera deslactosada|61|3.3|4.6|3.2|0|29|leche|250|||dlx||4.8,1.9,38,150,123,0,12,0,32,0.5
lac|Suero de leche para cocinar|43|3.5|4.8|1.1|0|40|leche|250|||lxy||5.4,0.6,92,158,120,0,11,1,36,0.2
lac|Queso ricotta|150|7.5|7.3|10.2|0|160|requeson|60|||lx||0.3,6.4,110,219,206,0.1,20,0,120,0.8
lac|Queso asadero|297|22.1|2.4|22.1|0|190|manchego||28|rebanada|lx||0,12.7,734,81,532,0,22,0,135,1
lac|Queso Monterey Jack|392|22.6|1.9|32.6|0|240|manchego||28|rebanada|lx||0.5,19.2,662,83,715,0,30,0,192,0.8
lac|Queso colby|394|23.8|2.6|32.1|0|240|amarillo||28|rebanada|lx||0.5,20,604,127,685,0.8,26,0,264,0.8
lac|Queso edam|357|25|1.4|28.6|0|260|manchego||28|rebanada|lx||0,18.7,973,188,731,0.4,30,0,243,1.5
lac|Queso camembert|300|19.8|0.5|24.3|0|400|cabra|30|||lx||0.5,15.3,842,187,388,0.3,20,0,241,1.3
lac|Queso fontina|389|25.6|1.6|31.1|0|380|manchego||28|rebanada|lx||1.6,19.2,800,64,550,0.2,14,0,261,1.7
lac|Queso muenster|368|23.4|1.1|30|0|260|manchego||28|rebanada|lx||1.1,19.1,628,134,717,0.4,27,0,298,1.5
lac|Queso paneer|321|21.4|3.6|25|0|220|panela|60|||lx||3.6,16.1,18,71,714,0,,0,,
lac|Queso romano|387|31.8|3.6|26.9|0|450|parmesano||5|cucharada|lx||0.7,17.1,1433,86,1064,0.8,41,0,96,1.1
lac|Queso neufchatel|253|9.2|3.6|22.8|0|190|quesocrema||15|cucharada|lxy||3.2,12.8,334,152,117,0.1,10,0,241,0.3
lac|Queso mozzarella light|296|23.7|4.4|20.4|0|190|mozzarella||28|rebanada|lx||1.8,11.7,699,116,693,0.2,27,0,203,1.6
lac|Queso en tiras|286|28.6|0|17.9|0|260|oaxaca||28|pieza|dlx||0,10.7,607,0,750,0,,0,,
lac|Queso mascarpone|429|3.6|3.6|42.9|0|300|quesocrema||15|cucharada|lxy||3.6,32,54,,143,0,,0,,
lac|Queso halloumi|321|21.4|3.6|25|0|480|panela|40|||lx||3.6,14.3,1250,214,1393,0,,,,
lac|Queso burrata|250|17.9|0|25|0|480|mozzarella|60|||lx||0,14.3,304,0,536,0,,0,,
lac|Labneh|200|3.3|3.3|20|0|200|yogur|30|||lx||0,11.7,250,,67,0,,0,,
lac|Quark|82|10|4.6|2.7|0|180|yogur|110|||dlx||0,1.8,27,,73,0,,0,,
lac|Skyr natural|62|11.2|3.7|0.2|0|150|yogur|170|||dlx||3.7,0.1,32,,107,,,,,
lac|Yogur griego entero|82|8.2|3.2|4|0.8|95|yogur|170|||dlx||,2.5,35,,111,0,,0.6,58,
lac|Yogur griego sin grasa|54|9.5|3.4|0.2|0.2|95|yogur|170|||dlx||,0.1,37,,112,0,,0.3,0,
lac|Yogur griego de vainilla sin grasa|71|9.1|8.1|0.2|0.3|95|yogur|150|||dlx||7.6,0.2,36,130,106,0.1,11,,,0.7
lac|Yogur descremado natural|50|4.2|8.1|0.1|0|45|yogur|200|||dlx||,,51,210,167,0,15.2,,,
lac|Yogur de coco|108|2.4|12.9|5.6|1.2|150|yogur|170|||x||8.9,5.1,41,68,145,0.9,5,1.5,46,0.5
lac|Yogur de almendra|128|3|13|7|1.5|150|yogur|170|||nx||7.8,0.5,49,122,160,0.7,37,1.3,30,0.2
lac|Yogur de soya|90|4.8|12.3|2.6|0.9|110|yogur|170|||sx||8,0.4,30,189,89,1.1,27,1.5,42,0.3
lac|Crema ligera para café|131|3.1|4.3|11.5|0|80|crema||15|cucharada|lxy||4.1,7,61,132,107,0.1,10,0.9,97,0.2
lac|Crema líquida para café de sabor|251|0.7|35.1|13.5|1.1|90|crema||15|cucharada|lxy|s|33,2.6,67,96,6,0.6,19,0,0,0
lac|Sustituto de crema en polvo|529|2.5|59.3|32.9|0|110|lechepolvo||5|cucharadita|lxy|s|7.8,19.1,124,669,2,0.3,1,0,0,0
leg|Frijol rojo cocido|126|8.6|22.7|0.5|7.4|50|frijolbayo|150|||x||0.3,0.1,233,401,28,2.9,45,1.1,0,0|0.4
leg|Frijol lima cocido|115|7.8|20.9|0.4|7|60|peruano|150|||x||2.9,0.1,2,508,17,2.4,43,0,0,0|0.4
leg|Frijol carita cocido|116|7.7|20.8|0.5|6.5|50|alubia|150|||x||3.3,0.1,4,278,24,2.5,53,0.4,1,0|0.4
leg|Frijol mungo cocido|105|7|19.2|0.4|7.6|80|chicharo|150|||x||2,0.1,2,266,27,1.4,48,1,1,0|0.4
leg|Soya cocida|172|18.2|8.4|9|6|50|edamame|150|||sx||3,1.3,1,515,102,5.1,86,1.7,0,0|0.4
leg|Alubias en salsa de tomate|94|4.8|21.1|0.4|4.1|60|flordemayo|200|||x||8,0.1,343,224,34,1.2,27,0,5,0
soy|Tofu frito|270|18.8|8.9|20.2|3.9|160|tofu|80|||sx||2.7,2.9,16,146,372,4.9,60,0,1,0
soy|Natto|211|19.4|12.7|11|5.4|350|frijolbayo|50|||sx|g|4.9,1.6,7,729,217,8.6,115,13,0,0
soy|Hamburguesa vegetariana sin pan|177|15.7|14.3|6.3|4.9|260|refritos||75|pieza|gsx|hl|1.1,1.4,569,333,136,2.4,56,4.5,1,2
soy|Salchicha vegetariana|233|19.6|7.7|13.7|3.9|260|salchicha||42|pieza|gsx|hl|0,1.7,471,98,33,1.4,18,0,0,2.4
soy|Albóndigas vegetarianas|197|21|8|9|4.6|260|refritos|90|||gsx|hl|1.2,1.4,550,180,25,2.2,18,0,0,1.5
soy|Tiras vegetales tipo pollo|224|23.6|3.6|12.7|3.6|300|soya|85|||gsx|hl|0,1.5,709,54,35,3.3,17,0,0,2.2
soy|Tocino vegetal|309|11.7|5.3|29.5|2.6|400|tocino||8|tira|gsx|hl|0,4.6,1465,170,23,2.4,19,0,4,0
soy|Levadura nutricional|364|45.5|36.4|0|18.2|600|parmesano||5|cucharada|xy||18.2,,0,2500,,,,,,
soy|Proteína vegetal en polvo|393|60.7|28.6|10.7|12.5|700|proteina||30|medida|dx|s|7.1,0,0,929,500,7.1,,,,
soy|Suero de proteína aislado en polvo|345|86.2|0|0|0|900|proteina||30|medida|dlx|s|,,793,,103,,,,,
soy|Caseína en polvo|375|79.2|4.2|2.1|0|900|proteina||30|medida|dlx|s|4.2,0,250,221,1350,0.8,,,,
soy|Colágeno en polvo|357|85.7|0|0|0|900|proteina||12|cucharada|oxy|p|0,0,321,7,207,0,,,,
cer|Avena cocida en agua|71|2.5|12|1.5|1.7|40|avena|250|||dx|g|0.3,0.3,4,70,9,0.9,27,0,0,0|0.2
cer|Crema de trigo cocida|65|1.4|10.4|1.8|0.5|60|harinatrigo|250|||dgx||0,0.7,83,16,86,3.7,5,0,17,0|0.2
cer|Polenta cocida|71|1.2|12.2|1.8|0.7|50|harinamaiz|200|||x||0.1,0.7,81,21,4,0.5,7,0,16,0|0.25
cer|Trigo sarraceno cocido|118|3.2|19|4|2.6|140|bulgur|150|||x|g|0.9,1.6,170,85,8,0.8,49,0,35,0|0.35
cer|Teff cocido|101|3.9|19.9|0.7|2.8|180|amaranto|150|||x||,,8,107,49,2,50,,0,0|0.35
cer|Amaranto cocido|102|3.8|18.7|1.6|2.1|90|amaranto|150|||x||,,6,135,47,2.1,65,,,|0.4
cer|Espelta cocida|127|5.5|26.4|0.9|3.9|120|bulgur|150|||gx||,,5,143,10,1.7,49,0,0,0|0.4
cer|Arroz glutinoso cocido|96|2|21|0.2|1|70|arroz|150|||x||0.1,0,227,10,2,0.1,5,0,0,0|0.4
cer|Pasta sin gluten cocida|179|3.2|38.1|1|1.4|140|pasta|150|||x|g|0,0.1,4,24,2,0.2,11,0,4,0|0.45
cer|Fideos chinos fritos|521|10.3|51.9|31.7|1.9|160|fideo|30|||gxy|hs|0.2,4.9,378,89,21,1.8,21,0,0,0
cer|Fideos udon cocidos|124|2.8|28|0.2|1.6|110|fideo|200|||gx||0,0,116,10,10,0,,,,
cer|Fideos shirataki|9|0|2.7|0|2.7|250|fideo|112|||x||0,0,0,0,18,0,,,,
cer|Pasta de garbanzo en seco|339|19.6|60.7|6.3|14.3|180|pasta|56|||wx|g|3.6,0.9,0,1111,52,5.4,127,,,
cer|Pasta de lenteja en seco|357|25|60.7|0.9|30.4|180|pastaintegral|56|||wx|g|1.8,,143,,71,8,,4.3,,
cer|Papa al horno con cáscara|93|2.5|21.1|0.1|2.2|35|papa||170|pieza|x||1.2,0,186,533,15,1.1,28,9.6,1,0|1.15
cer|Camote al horno|82|1.6|18|0.4|3.1|35|camote||130|pieza|x||6.3,0,154,504,23,0.4,20,13.1,699,0|1.25
cer|Malanga cocida|142|0.5|34.6|0.1|5.1|50|yuca|150|||x||0.5,0,251,484,18,0.7,30,5,4,0|1.2
cer|Fruta de pan cocida|123|1|26.3|2.8|4.7|70|machoplatano|150|||x||10.7,0.7,123,475,17,0.5,24,24,11,0|1.3
cer|Elote amarillo en lata|67|2.3|14.3|1.2|2|70|elotegrano|80|||x||4.4,0.2,205,132,3,0.3,13,1.6,2,0
cer|Germen de trigo|382|29.1|49.6|10.7|15.1|120|salvado||7|cucharada|dgx||7.8,1.8,4,947,45,9.1,320,6,5,0
cer|Salvado de avena|246|17.3|66.2|7|15.4|90|salvado|30|||dx|g|1.4,1.3,4,566,58,5.4,235,0,0,0
cer|Harina integral de trigo|370|15.1|71.2|2.7|10.6|30|harinatrigo|30|||gxy||,,3,376,38,3.9,136,,,
cer|Harina de arroz|359|6.9|79.8|1.3|0.5|60|harinatrigo|30|||xy||,,5,75,6,0.2,23,,,
cer|Harina de avena|400|17.5|65|7.5|10|70|harinatrigo|30|||dxy|g|0,1.2,0,,50,4.5,,0,,
cer|Harina de garbanzo|387|22.4|57.8|6.7|10.8|90|harinamaiz|30|||xy||10.8,0.7,64,846,45,4.9,166,0,2,0
cer|Perlas de tapioca secas|358|0.2|88.7|0|0.9|90|cuscus|30|||xy||3.4,0,1,11,20,1.6,1,0,0,0
cer|Arroz de coliflor|24|2.4|4.7|0|2.4|120|coliflor|100|||x||2.4,0,24,,24,0.4,,42,,
pan|Pan multigrano|265|13.4|43.3|4.2|7.4|90|panintegral||32|rebanada|dgx|hjlns|6.4,0.9,360,230,103,2.5,78,0.1,0,0
pan|Pan de avena|269|8.4|48.5|4.4|4|90|panintegral||32|rebanada|dgx|ls|8.1,0.7,447,142,66,2.7,37,0,5,0
pan|Pan de pasas|270|8.8|52.2|3.3|2.5|110|panintegral||32|rebanada|dgx|hls|11.3,0.7,408,180,196,3.2,28,0.2,0,0
pan|Pan pita blanco|275|9.1|55.7|1.2|2.2|100|pita||60|pieza|dgx||1.3,0.2,536,120,86,2.6,26,0,0,0
pan|Pan sin gluten|248|4.3|45.8|5.2|4.3|240|panblanco||28|rebanada|dhx|gls|3.5,1,447,75,138,2.6,12,0,0,0
pan|Pan de huevo|287|9.5|47.8|6|2.3|140|bolillo||40|rebanada|dghx|l|1.8,1.6,380,115,93,3,19,0,63,0.1
pan|Brioche|427|9|36.3|27.5|1.5|180|bolillo||50|pieza|dghlx||3.1,14.3,437,130,44,2.9,17,0,269,0.2
pan|Pan negro de centeno|250|8.7|47.5|3.1|6.5|150|panintegral||32|rebanada|dgx|ls|0.5,0.4,596,208,68,2.9,54,0,0,0
pan|Bagel integral|250|10.2|48.9|1.5|4.1|130|bagel||98|pieza|dgx|hjl|6.1,0,439,165,105,2.8,51,0,0,0
pan|Bagel con pasas|268|9.8|55.1|1.2|1.9|130|bagel||98|pieza|dgx|hjl|14.1,0.3,382,171,69,3.4,30,0.2,0,0
pan|Muffin inglés integral|223|8.7|44.8|2|4.6|120|panhamburguesa||57|pieza|dgx|ls|1.6,0.3,353,186,178,2.9,37,0,0,0
pan|Pan integral para hamburguesa|269|12.4|44.9|4.4|6.1|90|panhamburguesa||50|pieza|gx|jls|5.9,0.9,477,242,198,2.4,81,1.3,33,0.2
pan|Pan integral para hot dog|269|12.4|44.9|4.4|6.1|90|panhotdog||45|pieza|gx|jls|5.9,0.9,477,242,198,2.4,81,1.3,33,0.2
pan|Palitos de pan suaves|342|12.2|44.4|12.9|2.4|150|bolillo||40|pieza|gx|ls|1.1,3,615,132,87,4.6,22,0,24,0.1
pan|Tortilla para taco dorada|476|6.4|63.5|21.8|6.7|150|totopos||13|pieza|x||1.5,7.1,324,231,100,1.6,83,0,1,0
pan|Lavash|179|14.3|32.1|4.5|14.3|160|tortillaharina||56|pieza|gx||1.8,0,500,,179,3.2,,0,,
pan|Pan matzá|395|10|83.7|1.4|3|180|galletasalada||28|pieza|gx||0.3,0.2,0,112,13,3.2,25,0,0,0
pan|Galletas crujientes de centeno|366|7.9|82.2|1.3|16.5|180|galletasalada||10|pieza|gx||1.1,0.1,410,319,31,2.4,78,0,0,0
pan|Pan tostado melba|390|12.1|76.6|3.2|6.3|180|pantostado||5|pieza|gx||0.9,0.4,598,202,93,3.7,59,0,0,0
pan|Galletas de agua|384|7.1|72.8|7.1|7.1|150|galletasalada||6|pieza|gx||0,0,571,99,0,0,20,0,0,0
pan|Papel de arroz|323|5.9|72.3|1.1|0.5|160|tortillaharina||9|hoja|x||0.3,0.3,314,64,7,0.3,20,0,0,0
pan|Casabe|299|2.5|71.2|0.5|3.4|120|tortillaharina||40|pieza|x||3.2,0.1,1185,507,31,0.5,39,29,2,0
pan|Pan molido|395|13.4|72|5.3|4.5|80|harinamaiz||7|cucharada|gxy|hjls|6.2,1.2,732,196,183,4.8,43,0,0,0.3
pan|Panko|357|14.3|71.4|3.6|3.6|120|harinamaiz||6|cucharada|gxy|hls|3.6,1.8,268,,357,0,,0,,
ver|Espinaca cocida|33|3.4|3.1|0.7|1.9|45|espinaca|90|||x||0.5,0.1,262,540,79,1.2,109,25,341,0|1.5
ver|Zanahoria cocida|50|1|10.7|0.4|3.2|18|zanahoria|100|||x||4.9,0,211,291,31,0.2,12,5.2,824,0|1.2
ver|Brócoli crudo|39|2.6|6.3|0.3|2.4|38|brocoli|80|||x||1.4,0,36,303,46,0.7,21,91,8,0|1.5
ver|Coliflor cruda|25|1.9|5|0.3|2|30|coliflor|80|||x||1.9,0.1,30,299,22,0.4,15,48,0,0|1.5
ver|Calabacita cruda|17|1.2|3.1|0.3|1|28|calabacita|100|||x||2.5,0.1,8,261,16,0.4,18,17.9,10,0|1.05
ver|Champiñón crudo|31|2.9|4.1|0.4|1.7|90|champinon|70|||x||2,0.1,6,371,5,0.2,10,2.1,0,0|1.05
ver|Champiñón portobello|22|2.1|3.9|0.4|1.3|180|champinon||85|pieza|x||2.5,0,9,364,3,0.3,,0,0,0.1|1.05
ver|Champiñón shiitake|34|2.2|6.8|0.5|2.5|300|setas|50|||x||2.4,,9,304,2,0.4,20,,,|1.1
ver|Champiñón enoki|37|2.7|7.8|0.3|2.7|300|setas|50|||x||0.2,0,3,359,0,1.1,16,0,,0|1.1
ver|Pimiento rojo|31|0.9|6.7|0.1|1.2|70|pimiento|80|||x||4.2,0.1,0,213,6,0.3,11,142,157,0|1.2
ver|Pimiento amarillo|27|1|6.3|0.2|0.9|75|pimiento|80|||x||,0,2,212,11,0.5,12,184,10,0|1.2
ver|Pimiento verde|23|0.7|4.8|0.1|0.9|40|pimiento|80|||x||2.4,0.1,0,163,7,0.2,9,100,18,0|1.2
ver|Pimiento asado|55|0.9|6.7|2.8|1.2|75|pimiento|80|||x||4.2,0.8,126,215,6,0.4,11,122,162,0|1.4
ver|Cebolla cocida|47|1.3|11|0.1|2|25|cebolla|80|||x||5,0,141,171,27,0.2,12,7.4,0,0|1.2
ver|Col cocida|32|1|6.6|0.2|2.6|18|col|100|||x||3.3,0,137,215,44,0.1,15,36,5,0|1.25
ver|Col china|13|1.5|2.2|0.2|1|35|col|80|||x||1.2,0,65,252,105,0.8,19,45,223,0|1.1
ver|Kale cocido|46|3.1|4.7|1.6|4.4|90|kale|90|||x||0.9,0.2,181,373,272,1.7,35,70,245,0|1.5
ver|Berza cocida|34|3.2|5.8|0.7|4.3|70|acelga|100|||x||0.5,0.1,143,228,249,0.5,29,26,256,0|1.5
ver|Hojas de mostaza|27|2.9|4.7|0.4|3.2|80|acelga|60|||x||1.3,0,20,384,115,1.6,32,70,151,0|1.2
ver|Hojas de betabel|22|2.2|4.3|0.1|3.7|40|acelga|60|||x||0.5,0,226,762,117,2.6,70,30,316,0|1.3
ver|Diente de león|45|2.7|9.2|0.7|3.5|90|arugula|40|||x||0.7,0.2,76,397,187,3.1,36,35,508,0|1.2
ver|Lechuga romana|21|1|4.1|0.1|1.8|32|lechuga|80|||x||1.2,0,23,260,28,0.3,12,4.6,436,0|1.2
ver|Lechuga italiana|15|1.4|2.9|0.2|1.3|35|lechuga|80|||x||0.8,0,28,194,36,0.9,13,9.2,370,0|1.2
ver|Mezcla de hojas verdes|21|1.3|3.4|0.2|1.4|130|arugula|60|||x||1,0,41,316,39,0.5,27,11.7,298,0
ver|Calabaza butternut cruda|45|1|11.7|0.1|2|35|castillacalabaza|150|||x||2.2,0,4,352,48,0.7,34,21,532,0|1.4
ver|Calabaza espagueti cocida|49|0.7|6.3|2.8|1.4|60|castillacalabaza|150|||x||2.5,0.7,138,114,21,0.3,11,3.4,17,0|1.5
ver|Puré de calabaza en lata|56|1.1|7.9|2.8|2.8|90|castillacalabaza|120|||x||3.2,0.8,13,200,26,1.4,22,3.7,767,0
ver|Raíz de apio|42|1.5|9.2|0.3|1.8|90|jicama|100|||x||1.6,0.1,100,300,43,0.7,20,8,0,0|1.2
ver|Chirivía cocida|71|1.3|17|0.3|4|90|rabano|100|||x||4.8,0.1,246,367,37,0.6,29,13,0,0|1.2
ver|Colinabo|27|1.7|6.2|0.1|3.6|60|jicama|100|||x||2.6,0,20,350,24,0.4,19,62,2,0|1.4
ver|Okra cocida|35|2.1|8|0.2|3.4|90|ejote|80|||x||1.6,0,132,321,88,0.7,61,21,37,0|1.15
ver|Palmito|30|3|5|0|2|180|esparrago|60|||x||0,0,240,455,60,1.8,,,,
ver|Brotes de bambú|41|1.7|3.1|2.9|1.4|130|esparrago|60|||x||1.8,0.8,15,78,8,0.3,4,1,12,0
ver|Castaña de agua|78|1.4|19.2|0.1|3.9|130|jicama|60|||x||3.8,0,12,184,6,1.4,8,2,0,0
ver|Raíz de loto cocida|87|1.5|15.5|2.6|3|200|jicama|60|||x||0.5,0.7,165,352,26,0.9,21,26,11,0|1.2
ver|Melón amargo cocido|41|0.8|4.2|2.7|1.9|110|pepino|80|||x||1.9,0.7,127,309,9,0.4,16,32,17,0|1.2
ver|Betabel crudo|43|1.6|9.6|0.2|2.8|25|betabel|80|||x||6.8,0,78,325,16,0.8,23,4.9,2,0|1.3
ver|Betabel en vinagre|65|0.8|16.3|0.1|0.8|90|betabel|60|||x||11.1,0,149,115,11,0.4,15,2.3,2,0
ver|Espárrago crudo|20|2.2|3.9|0.1|2.1|110|esparrago|90|||x||1.9,0,2,202,24,2.1,14,5.6,38,0|1.6
ver|Berenjena cruda|25|1|5.9|0.2|3|40|berenjena|100|||x||3.5,0,2,229,9,0.2,14,2.2,1,0|1.2
ver|Col de Bruselas cruda|43|3.4|9|0.3|3.8|90|bruselas|90|||x||2.2,0.1,25,389,42,1.4,23,85,38,0|1.1
ver|Nopal crudo|16|1.3|3.3|0.1|2.2|30|nopal|100|||x||1.1,0,21,257,164,0.6,52,9.3,23,0|1.1
ver|Chalote|72|2.5|16.8|0.1|3.2|120|cebollamorada|20|||xy||7.9,0,12,334,37,1.2,21,8,0,0|1.15
ver|Cebollín|30|3.3|4.4|0.7|2.5|300|cambray|5|||xy||1.9,0.1,3,296,92,1.6,42,58,218,0
ver|Alcaparras|23|2.4|4.9|0.9|3.2|250|aceituna||9|cucharada|xy||0.4,0.2,2348,40,40,1.7,33,4.3,7,0
ver|Chile güero|27|1.7|5.4|0.5|3.4|60|jalapeno|30|||xy||1.9,0,13,256,14,0.5,17,83,17,0|1.2
ver|Chícharos con zanahoria|89|3.2|12.5|3|4.4|60|mixtas|100|||x||5.2,0.7,172,265,28,0.8,23,19.7,430,0
ver|Jitomate en lata|32|1.6|7.3|0.3|1.9|45|jitomate|120|||x||4.4,0,186,293,34,1.3,20,9.2,11,0
ver|Pasta de tomate|89|4.2|20.2|0.7|4.7|90|pure||16|cucharada|xy||11.7,,61,972,37,3.2,50,18.4,,
ver|Hojas de parra|93|5.6|17.3|2.1|11|300|espinaca|15|||xy||6.3,0.3,9,272,363,2.6,95,11.1,1376,0
ver|Alga wakame|45|3|9.1|0.6|0.5|500|espinaca|20|||xy|mp|0.7,0.1,872,50,150,2.2,107,3,18,0
ver|Alga kelp|43|1.7|9.6|0.6|1.3|500|espinaca|20|||xy|mp|0.6,0.2,233,89,168,2.9,121,3,6,0
ver|Hierbabuena|44|3.3|8.4|0.7|6.8|150|espinaca|5|||xy||,0.2,30,458,199,11.9,63,13.3,203,0|1.3
ver|Romero fresco|131|3.3|20.7|5.9|14.1|250|epazote|2|||xy||,2.8,26,668,317,6.7,91,22,146,0|1.3
ver|Tomillo fresco|101|5.6|24.5|1.7|14|300|epazote|2|||xy||,0.5,9,609,405,17.4,160,160,238,0|1.3
ver|Eneldo fresco|43|3.5|7|1.1|2.1|300|cilantro|3|||xy||,0.1,61,738,208,6.6,55,85,386,0|1.2
fru|Manzana verde|59|0.3|14.2|0.1|2.5|45|manzana||180|pieza|dx||10.5,,0,116,5,0.1,5.1,,,|1.1
fru|Manzana sin cáscara|48|0.3|12.8|0.1|1.3|45|manzana||160|pieza|dx||10.1,0,0,90,5,0.1,4,4,2,0|1.25
fru|Puré de manzana sin azúcar|52|0.3|12.3|0.2|1.1|90|pure|120|||dx||9.7,0,1,108,4,0,4,44,0,0
fru|Nectarina|43|1.1|9.2|0.3|1.5|65|durazno||142|pieza|dx||7.9,0,13,131,2,0.3,9,2.9,21,0|1.1
fru|Pera asiática|42|0.5|10.7|0.2|3.6|90|pera||275|pieza|dx||7,0,0,121,4,0,8,3.8,0,0|1.1
fru|Naranja china|71|1.9|15.9|0.9|6.5|120|mandarina||19|pieza|dx||9.4,0.1,10,186,62,0.9,20,44,15,0|1.05
fru|Pomelo|38|0.8|9.6|0|1|40|toronja|190|||dx||,,1,216,4,0.1,6,61,0,0|1.8
fru|Arándano rojo fresco|46|0.5|12|0.1|3.6|200|cereza|50|||xy||4.3,0,2,80,8,0.2,6,14,3,0|1.02
fru|Moras de árbol|43|1.4|9.8|0.4|1.7|180|zarzamora|100|||dx||8.1,0,10,194,39,1.9,18,36,1,0|1.02
fru|Yaca|95|1.7|23.3|0.6|1.5|40|pina|150|||dx||19.1,0.2,2,448,24,0.2,29,13.7,5,0|3
fru|Durián|147|1.5|27.1|5.3|3.8|500|guanabana|120|||dx||,,2,436,6,0.4,30,19.7,2,0|3
fru|Membrillo|57|0.4|15.3|0.1|1.9|50|pera||92|pieza|xy||,0,4,197,11,0.7,8,15,2,0|1.6
fru|Níspero|47|0.4|12.1|0.2|1.7|70|chabacano||16|pieza|dx||,0,1,266,16,0.3,13,1,76,0|1.6
fru|Longan|60|1.3|15.1|0.1|1.1|180|lichi||4|pieza|dx||,,0,266,1,0.1,10,84,,0|1.9
fru|Chirimoya|75|1.6|17.7|0.7|3|80|guanabana|160|||dx||12.9,0.2,7,287,10,0.3,17,12.6,0,0|1.4
fru|Feijoa|61|0.7|15.2|0.4|6.4|150|guayaba||42|pieza|dx||8.2,0.1,3,172,17,0.1,9,33,0,0|1.8
fru|Ruibarbo crudo|21|0.9|4.5|0.2|1.8|120|apio|100|||xy||1.1,0.1,4,288,86,0.2,12,8,5,0|1.3
fru|Melón verde|36|0.5|9.1|0.1|0.8|25|melon|170|||dx||8.1,0,18,228,6,0.2,10,18,3,0|1.9
fru|Kiwi amarillo|63|1|15.8|0.3|1.4|140|kiwi||81|pieza|dx||12.3,0.1,3,315,17,0.2,12,161,1,0.1|1.1
fru|Grosella negra|63|1.4|15.4|0.4|0|300|arandano|100|||dx||,0,2,322,55,1.5,24,181,12,0|1.02
fru|Cereza ácida|50|1|12.2|0.3|1.6|180|cereza|100|||dx||8.5,0.1,3,173,16,0.3,9,10,64,0|1.1
fru|Frutos rojos congelados|52|0.8|12.5|0.3|4.1|140|frambuesa|140|||dx||6.6,0,1,124,17,0.6,14,17.4,3,0
fru|Fresas congeladas|35|0.4|9.1|0.1|2.1|75|fresa|140|||dx||4.6,0,2,148,16,0.8,11,41,2,0
fru|Mango congelado|60|0.8|15|0.4|1.6|90|mango|140|||dx||13.7,0.1,1,168,11,0.2,10,36,54,0
fru|Piña en almíbar|62|0.4|15.6|0.1|0.7|70|pina|120|||x||14.9,0,1,117,14,0.4,17,7.1,2,0
fru|Piña en su jugo|48|0.4|12.2|0.1|0.8|75|pina|120|||x||11.3,0,4,166,16,0.5,18,7,2,0
fru|Coctel de frutas en almíbar|62|0.4|15.8|0.1|0.9|70|duraznoalmibar|120|||x||14.9,0,4,87,5,0.2,6,1.9,12,0
fru|Pera en almíbar|59|0.2|15.2|0.1|1.5|75|pera|120|||x||13.6,0,2,49,4,0.2,4,0.9,0,0
fru|Cereza en almíbar|165|0.2|42|0.2|3.2|200|cereza||5|pieza|xy||39,0,4,21,54,0.4,4,0,2,0
fru|Chabacano seco|241|3.4|62.6|0.5|7.3|220|chabacano||8|pieza|dx||53,0,10,1162,55,2.7,32,1,180,0
fru|Mango deshidratado|319|2.5|78.6|1.2|2.4|300|mango|30|||dx||66,0.3,162,279,0,0.2,20,42,67,0
fru|Manzana deshidratada|243|0.9|65.9|0.3|8.7|280|manzana|30|||dx||57,0.1,87,450,14,1.4,16,3.9,0,0
fru|Higo seco|277|3.3|63.9|0.9|9.8|280|higo||8|pieza|dx||48,0.1,10,680,162,2,68,1.2,0,0
fru|Piña deshidratada|347|1.2|84.1|0.7|2.4|280|pina|30|||dx||77,0,0,365,32,0.2,35,31,4,0
fru|Papaya deshidratada|302|1.3|75.4|0.8|4.5|280|papaya|30|||dx||68,0.2,22,484,54,0.7,56,32,62,0
fru|Arándano azul deshidratado|317|2.5|80|2.5|7.5|400|arandanoseco|30|||dx||68,0.2,3,214,19,0.9,18,24,7,0
fru|Cereza deshidratada|333|1.3|80.5|0.7|2.5|420|pasas|30|||dx||67,0.1,13,376,38,0.7,22,19.3,141,0
fru|Fresa liofilizada|321|3.6|89.3|0|21.4|1500|fresa|15|||dx||43,0,18,1432,154,7.1,,,,
fru|Manzana al horno|113|0.3|22.7|3.1|2.5|45|manzana||160|pieza|dx||19,1.6,4,114,14,0.2,6,3.9,29,0|1.2
fru|Pulpa de açaí|70|1.8|5.3|5.3|5.3|300|zarzamora|100|||dx||0,0.9,26,105,35,0.6,,0,,
gra|Nuez de Brasil|659|14.3|11.7|67.1|7.5|600|pecana|20|||nx|c|2.3,16.1,3,659,160,2.4,376,0.7,0,0
gra|Castaña cocida|245|3.2|53|2.2|5.1|200|avellana|50|||x|n|10.6,0.4,2,592,29,0.9,33,26,1,0|1.3
gra|Nueces mixtas con sal|620|16.3|22|55.5|6.9|420|almendra|28|||nx|c|4.5,7.2,320,610,133,4.1,227,0.9,1,0
gra|Almendra tostada con sal|601|20.1|20.2|53.4|10.5|330|almendra|28|||nx|c|4.7,4.3,386,685,258,3.6,268,0,0,0
gra|Almendras con miel|579|14.1|35.8|45.3|7.3|380|almendra|28|||enx|c|25,4.1,385,481,181,2.5,188,0,0,0
gra|Nuez de la India con sal|578|14.7|31.4|47.5|2.9|380|cajou|28|||nx|c|4.8,9.2,399,543,44,5.8,250,0,0,0
gra|Pistache con sal|576|20.2|27.2|47|9.9|480|pistache|28|||nx|c|7.4,5.8,389,967,103,3.9,105,2.9,12,0|1.9
gra|Cacahuate tostado con sal|599|28|15.3|52.5|9.4|110|cacahuate|28|||cx|n|4.2,8.7,320,726,61,1.5,176,0.8,0,0
gra|Cacahuate con miel|574|20.7|30|45.3|7.1|140|cacahuate|28|||cex|n|16.1,7,349,539,49,1.4,151,0,0,0
gra|Cacahuate hervido|318|13.5|21.3|22|8.8|90|cacahuate|60|||cx||2.5,3.1,751,180,55,1,102,0,0,0|1.3
gra|Crema de nuez de la India|609|12.1|30.3|53|3|480|cremaalmendra||16|cucharada|nx|c|9.1,10.6,295,447,61,4.9,206,0,0,0
gra|Crema de cacahuate en polvo|375|33.3|50|8.3|8.3|500|cremacacahuate||6|cucharada|cx||33,0,583,,0,3,,0,,
gra|Mantequilla clarificada|876|0.3|0|99.5|0|400|mantequilla||13|cucharada|lxy||0,62,2,5,4,0,0,0,840,0
gra|Mantequilla vegana|714|0|0|78.6|0|260|margarina||14|cucharada|xy|ns|,29,750,,,,,,643,
gra|Aceite de girasol|900|0|0|100|0|60|aceitevegetal||13.5|cucharada|xy||0,9,0,0,0,0,0,0,0,0
gra|Aceite de maíz|900|0|0|100|0|60|aceitevegetal||13.5|cucharada|xy||0,13.4,0,0,0,0,0,0,0,0
gra|Aceite de soya|900|0|0|100|0|45|aceitevegetal||13.5|cucharada|xy|s|0,14.9,0,0,0,0.1,0,0,0,0
gra|Aceite de cacahuate|900|0|0|100|0|140|aceitevegetal||13.5|cucharada|cxy||0,16.2,0,0,0,0,0,0,0,0
gra|Aceite de cártamo|900|0|0|100|0|60|aceitevegetal||13.5|cucharada|xy||0,7.7,0,0,0,0,0,0,0,0
gra|Aceite de linaza|884|0.1|0|100|0|380|aceiteoliva||13.5|cucharada|xy||0,9,0,0,1,0,0,0,0,0
gra|Aceite de nuez|884|0|0|100|0|700|aceiteoliva||13.5|cucharada|nxy||0,9.1,0,0,0,0,0,0,0,0
gra|Aceite de uva|884|0|0|100|0|220|aceiteoliva||13.5|cucharada|xy||0,9.6,0,0,0,0,0,0,0,0
gra|Manteca vegetal|884|0|0|100|0|70|manteca||13|cucharada|xy|s|0,25,4,0,1,0.1,0,0,0,0
gra|Mayonesa light|238|0.4|9.2|22.2|0|90|mayonesa||15|cucharada|hxy|s|3.6,3.4,827,31,6,0.1,2,0,8,0
gra|Mayonesa vegana|232|0.3|16|19.2|0|180|mayonesa||15|cucharada|xy|s|6,3.3,497,10,0,0,0,0,0,0
gra|Aceitunas rellenas|141|1.2|5|12.9|4|130|aceituna||4|pieza|x|p|0,2.3,1620,43,121,0.3,12,0,25,0
gra|Tapenade de aceituna|282|0.7|4.2|30.1|1.8|300|frijolnegro||15|cucharada|x|p|0.2,4.9,835,17,60,3.4,5,0.4,14,0
gra|Semillas de cáñamo|553|31.6|8.7|48.8|4|600|ajonjoli||10|cucharada|x||1.5,4.6,5,1200,70,8,700,0.5,1,
gra|Semilla de amapola|525|18|28.1|41.6|19.5|400|chia||9|cucharada|xy||3,4.5,26,719,1438,9.8,347,1,0,0
gra|Mezcla de semillas|580|22|21.7|49.6|10|220|girasol|28|||x|cj|2.4,6,7,834,66,4.9,234,1.5,0,0
gra|Mezcla de frutos secos|604|20.1|21.1|53|7.9|260|granola|30|||cnx|s|4.1,7.3,252,648,87,3.2,204,0.6,0,0
gra|Mezcla de frutos secos con chocolate|503|11.7|48.3|32.3|5.9|260|granola|30|||clnx|s|35,7,146,489,79,2.1,119,0.8,15,0.1
gra|Harina de almendra|578|26.2|16.2|50.2|9.3|330|coco|28|||nxy||,,0.9,667,232,3.2,251,,,
gra|Harina de coco|438|16.1|58.9|15.3|34.2|180|coco|15|||xy||,14,47,2088,36,8,248,,,
leg|Frijol adzuki cocido|128|7.5|24.8|0.1|7.3|120|frijolbayo|150|||x||,0,8,532,28,2,52,0,0,0|0.4
leg|Gandul cocido|121|6.8|23.3|0.4|6.7|80|chicharo|150|||x||,0.1,5,384,43,1.1,46,0,0,0|0.4
leg|Altramuz cocido|119|15.6|9.9|2.9|2.8|120|haba|100|||x|c|,0.4,4,245,51,1.2,54,1.1,0,0|0.45
fru|Uchuva|53|1.9|11.2|0.7|0|200|cherry|80|||dx||,,,,9,1,,11,36,0|1.05
beb|Agua natural|0|0|0|0|0|1|aguacoco||250|vaso|dx||0,0,4,0,3,0,1,0,0,0
beb|Agua mineral|0|0|0|0|0|15|aguacoco|355|||dx||0,0,21,2,5,0,1,0,0,0
beb|Agua mineral de sabor|0|0.1|0|0|0|20|aguacoco|355|||x||0,0,6,2,4,0,1,0,0,0
beb|Agua tónica|34|0|8.8|0|0|30|aguacoco|355|||x||8.8,0,12,0,1,0,0,0,0,0
beb|Café descafeinado|0|0.1|0|0|0|40|cafe|240|||dx||0,0,2,54,2,0.1,5,0,0,0
beb|Cortado|23|1.2|2.7|0.8|0|40|cafeleche|60|||dlx||1.6,0.5,22,129,43,0.1,58,0.2,19,0.1
beb|Café cubano|34|0.1|7.8|0.2|0|40|cafe|60|||dx||6.3,0.1,13,108,2,0.1,75,0.2,0,0
beb|Café turco|27|0.1|6.5|0|0|40|cafe|90|||dx||6.5,0,2,46,2,0,3,0,0,0
beb|Café frío en agua|11|0|2.9|0|0|40|cafe|300|||dx||2.9,0,3,3,,,,,,
beb|Café embotellado con leche|71|2|12.6|1.4|0|40|cafeleche|280|||lx|s|10.7,0,26,175,74,0,9,0,0,0.5
beb|Latte con bebida vegetal|28|1|2.8|1.4|0.1|40|cafeleche|350|||dx|ns|1.7,0.1,44,63,128,0.3,22,0,29,0.3
beb|Capuchino con bebida vegetal|17|0.6|1.8|0.8|0.1|40|cafeleche|240|||dx|ns|1,0.1,29,46,79,0.2,19,0,18,0.2
beb|Té de manzanilla|1|0|0.2|0|0|40|te|240|||dx||0,0,1,9,2,0.1,1,0,1,0
beb|Té de jengibre|1|0|0.2|0|0|40|te|240|||dx||0,0,4,4,3,0,1,0,0,0
beb|Té de jamaica sin azúcar|0|0|0|0|0|40|jamaica|240|||dx||0,0,4,20,8,0.1,3,0,0,0
beb|Té verde sin azúcar|1|0.2|0|0|0|40|te|240|||dx||0,0,1,8,0,0,1,0,0,0
beb|Té negro sin azúcar|1|0|0.3|0|0|40|te|240|||dx||0,0,3,37,0,0,3,0,0,0
beb|Té oolong sin azúcar|1|0|0.2|0|0|40|te|240|||dx||0,0,3,12,1,0,1,0,0,0
beb|Jugo de naranja natural|47|0.8|10|0.4|0.3|40|jugo|250|||dx||8.1,0,0,183,9,0.1,10,30,2,0
beb|Jugo de mandarina|43|0.5|10.1|0.2|0.2|40|jugo|250|||dx||9.9,0,1,178,18,0.2,8,29,12,0
beb|Jugo de limón|22|0.4|6.9|0.2|0.3|60|limon||15|cucharada|xy||2.5,0,1,103,6,0.1,6,39,0,0
beb|Jugo de arándano|32|0|7.3|0.3|0.1|40|jamaica|250|||x||3.4,0,6,71,7,0.1,4,0,2,0
beb|Bebida de arándano con azúcar|54|0|13.5|0.1|0|40|jamaica|250|||x||11.9,0,2,14,3,0.1,1,42,0,0
beb|Jugo de granada|54|0.2|13.1|0.3|0.1|40|jamaica|250|||x||12.7,0.1,9,214,11,0.1,7,0.1,0,0
beb|Jugo de ciruela pasa|71|0.6|17.5|0|1|40|tamarindo|200|||x||16.4,0,4,276,12,1.2,14,4.1,0,0
beb|Jugo de sandía|30|0.6|7.6|0.2|0.4|40|jamaica|250|||x||6.2,0,1,112,7,0.2,10,8.1,28,0
beb|Jugo de papaya|57|0.2|14.5|0.2|0.6|40|jugo|250|||x||13.9,0,5,31,10,0.3,3,3,18,0
beb|Jugo de maracuyá|51|0.4|13.6|0.1|0.2|40|jugo|200|||x||13.4,0,6,278,4,0.2,17,30,36,0
beb|Jugo de mora azul|42|0.5|9.5|0.2|1.6|40|jamaica|250|||x||6.1,0,1,56,9,0.2,4,5.3,2,0
beb|Jugo de tomate|23|0.9|4.3|0.3|0.4|40|jamaica|250|||x||2.6,0,236,198,10,0.3,10,50,23,0
beb|Néctar de pera|60|0.1|15.8|0|0.6|40|jugo|250|||x||15.2,0,4,13,5,0.3,3,1.1,0,0
beb|Néctar de papaya|57|0.2|14.5|0.2|0.6|40|jugo|250|||x||13.9,0,5,31,10,0.3,3,3,18,0
beb|Néctar de chabacano|56|0.2|13.6|0.5|0.1|40|jugo|250|||x||12.8,0,8,67,11,0.1,5,30,16,0
beb|Néctar de maracuyá|69|0.2|17.4|0.1|0.1|40|jugo|250|||x||17.3,0,4,112,3,0.1,7,11.9,14,0
beb|Néctar de plátano|74|0.3|18|0.1|0.6|40|jugo|250|||x||15.5,0,2,115,4,0,10,4.3,0,0
beb|Bebida de sábila|15|0|3.8|0|0|40|aguacoco|250|||x||3.8,0,8,0,8,0.1,0,3.8,0,0
beb|Jugo de caña|74|0|20.2|0|0|40|agave|250|||x||20,0,43,11,7,0.1,3,0,0,0
beb|Bebida de arroz|47|0.3|9.2|1|0.3|40|horchata|250|||x||5.3,0,39,27,118,0.2,11,0,63,0.6
beb|Bebida de coco|31|0.2|2.9|2.1|0|40|bebidaavena|250|||x||2.5,2.1,19,19,188,0.3,0,0,63,0.6
beb|Bebida de avena para barista|47|0.4|9.3|2.1|0|40|bebidaavena|250|||x|g|4.2,0.2,53,0,114,0,,,,
beb|Bebida de soya con chocolate|64|3.4|8.3|2|0.1|40|lechechocolate|250|||sx||7.5,0.3,32,151,94,0.6,22,0,54,0.4
beb|Bebida de almendra con chocolate|43|0.6|7.4|1.2|0.1|40|lechechocolate|250|||nx||7,0.1,56,33,161,0.3,8,0,38,0.3
beb|Leche malteada|66|3.2|8.6|2.1|0|40|lechechocolate|250|||glx||7.8,1.2,60,149,159,0.7,21,2.4,114,0.5
beb|Malteada de vainilla|112|3.9|17.8|3|0|40|horchata|350|||lx|s|17.8,1.9,95,183,146,0.1,12,0,25,0.5
beb|Malteada embotellada de chocolate|150|3.7|20.4|6.7|1.6|40|lechechocolate|350|||lx|s|13.4,4,80,193,115,0.7,23,0,89,0.2
beb|Malteada de proteína|39|7.3|1.2|0.7|0.5|40|lechechocolate|325|||lx|s|0.5,0.2,99,92,145,1.1,29,3.6,,0.4
beb|Smoothie de verduras y fruta|63|1.1|13.8|0.4|1|40|p-licuadob|350|||x||9.8,0.1,19,300,39,0.2,30,22,47,0
beb|Smoothie de fruta con yogur|66|2.3|12|1.1|1.1|40|p-licuado|350|||lx||8.9,0.6,28,174,80,0.2,14,9.5,20,0.3
beb|Smoothie con proteína añadida|86|7.5|12.2|0.8|1.1|40|p-licuado|350|||lx|s|8.5,0.3,36,311,84,0.3,43,15.3,53,0.3
beb|Refresco con helado|85|0.9|14|2.9|0.2|40|cola|350|||lx|s|13.4,1.8,31,53,37,0.1,4,0.2,31,0.1
beb|Refresco de toronja|41|0|10.9|0|0|40|agave|355|||x||10.9,,14,,,,,,,
beb|Refresco de limón|39|0|9.9|0|0|40|agave|355|||x||9.9,,11,,,,,,,
beb|Refresco de raíz|41|0|10.6|0|0|40|cola|355|||x||10.6,0,13,1,5,0.1,1,0,0,0
beb|Refresco de vainilla|51|0|13.3|0|0|40|cola|355|||x||13.3,0,12,1,5,0.1,1,0,0,0
beb|Granizado de máquina|28|0|7.7|0|0|40|jamaica|350|||x||7.7,0,10,0,4,0,1,0,0,0
beb|Moscow mule|91|0|8.6|0|0|40|limon|300|||x|g|8.7,0,5,1,2,0.1,1,0,0,0
beb|Cerveza sin alcohol|37|0.2|8.1|0.1|0|40|cerveza|355|||gx||8.1,0,13,8,7,0.1,7,0.5,0,0
beb|Cerveza artesanal fuerte|58|0.9|0.3|0|0|40|cerveza|355|||gx||0,0,4,62,8,0,12,0,0,0
beb|Agua mineral con alcohol|24|0.1|0.6|0|0|40|aguacoco|355|||x|g|0,0,17,6,4,0,2,0,0,0
beb|Vino rosado|83|0.4|3.8|0|0|40|jamaica||150|copa|x||3.8,0,5,59,10,0.2,10,0,0,0
beb|Vino de arroz sake|134|0.5|5|0|0|40|agave|90|||x||0,0,2,25,5,0.1,6,0,0,0
beb|Vino sin alcohol|6|0.5|1.1|0|0|40|jamaica||150|copa|x||1.1,0,7,88,9,0.4,10,0,0,0
beb|Vino con agua mineral|49|0|1.6|0|0|40|agave|200|||x||0.5,0,11,60,7,0.2,7,0,0,0
beb|Ginebra|231|0|0|0|0|40|aguacoco||42|medida|x|g|0,0,1,2,0,0,0,0,0,0
beb|Brandy|231|0|0|0|0|40|te||42|medida|x||0,0,1,2,0,0,0,0,0,0
beb|Licor de café|336|0.1|46.8|0.3|0|40|cafe||42|medida|x||38,0.1,8,30,1,0.1,3,0,0,0
beb|Licor de crema|296|0.2|33.5|2.7|0|40|cafeleche||42|medida|lx||33,1.5,2,9,5,0,0,0,24,0
beb|Mimosa|64|0.4|6.5|0.2|0.2|40|jugo|180|||x||4.7,0,4,128,33,0.2,10,14.7,1,0
beb|Gin tonic|84|0|6.6|0|0|40|aguacoco|250|||x|g|6.6,0,9,1,1,0,0,0,0,0
beb|Bloody Mary|73|0.7|3.8|0.2|0.4|40|jamaica|250|||x|gps|2.3,0,200,166,10,0.3,8,39,17,0
beb|Daiquirí|119|0.1|15.6|0.1|0.1|40|limon|120|||x||14.9,0,64,28,3,0.1,2,2.5,0,0
beb|Margarita frozen|122|0.1|16.1|0.1|0|40|limon|250|||x||16.1,0,204,22,2,0.1,1,2,0,0
beb|Martini|201|0.1|0.2|0|0|40|agave|90|||x|g|0.1,0,2,13,1,0.1,1,0,0,0
beb|Manhattan|222|0|1.8|0|0|40|te|90|||x|g|1,0,2,14,1,0.1,1,0,0,0
beb|Old fashioned|164|0.2|6.1|0|0.5|40|te|90|||x|g|5.6,0,4,32,10,0.1,2,8.6,2,0
beb|Whisky sour|123|0.1|16.1|0.1|0|40|limon|120|||x|gh|16.1,0,77,22,2,0.1,1,2,0,0
beb|Whisky con refresco de cola|89|0|7.8|0.2|0|40|cola|300|||x|g|7.5,0,3,4,1,0,0,0,0,0
beb|Vodka con jugo de naranja|92|0.6|7.7|0.3|0.2|40|jugo|250|||x|g|6.2,0,2,137,43,0.1,8,22,2,0
beb|Vodka tonic|84|0|6.6|0|0|40|aguacoco|250|||x|g|6.6,0,9,1,1,0,0,0,0,0
beb|Ruso blanco|181|2.2|11.2|7.9|0|40|cafeleche|150|||lx|g|9.6,4.8,43,96,73,0.1,7,0.6,66,0.1
beb|Tequila sunrise|111|0.5|12.6|0.2|0.2|40|jugo|250|||x||9.5,0,4,125,38,0.1,7,19.3,1,0
beb|Mai tai|149|0.2|16.5|0.1|0.1|40|jugo|180|||x|n|12.8,0,4,70,7,0.2,7,5.1,0,0
beb|Té helado Long Island|107|0|8.7|0.2|0|40|te|250|||x|g|8.4,0,16,7,1,0,0,0.4,0,0
beb|Ponche de huevo con alcohol|113|3.7|6.6|3.5|0|40|horchata|150|||hlx||6.6,2.1,45,136,107,0.2,16,1.2,49,0.4
beb|Ponche de frutas con alcohol|90|0.1|8.1|0|0.1|40|jamaica|250|||x||7.1,0,4,50,6,0.2,5,3.8,0,0
beb|Café con licor|88|0.2|2.1|2.4|0|40|cafeleche|240|||lx|g|2,1.4,3,40,5,0,2,0,22,0
ext|Salsa de tomate para pasta|51|1.4|8.1|1.5|1.8|80|salsaroja|125|||x||5.5,0.2,419,319,27,0.8,18,2,32,0
ext|Salsa boloñesa|90|5.9|6.5|4.4|1.5|120|p-picadillo|125|||ox|gl|4.5,1.3,412,316,26,1.1,18,1.6,27,0.5
ext|Salsa rosa para pasta|75|1.2|3.6|6.6|1.3|130|salsaroja|125|||lx||2.5,3,247,190,29,0.6,10,7.8,60,0
ext|Salsa de curry|95|1.4|5|8.2|1.4|130|p-curry|60|||x|ln|3.4,2.5,383,268,21,0.9,15,5.8,21,0
ext|Salsa holandesa|546|5.4|1|58|0|180|cremaalmendra||16|cucharada|hlx||0.8,30,329,57,52,0.9,3,3.9,569,0.5
ext|Salsa tártara|211|1|13.3|16.7|0.5|120|ranch||15|cucharada|hx|s|4.2,3.3,667,68,26,0.2,6,2.3,11,0
ext|Salsa coctelera|128|1.4|28.2|1.1|1.8|110|catsup||17|cucharada|x|p|11.8,0,1262,309,26,0.8,17,11.6,18,0
ext|Salsa para carne|95|1.3|22|0.2|1.5|160|bbq||17|cucharada|x|gps|9.8,0,1647,312,19,1.4,17,6.8,15,0
ext|Salsa de cacahuate|257|6.3|22|16|1.8|180|cremacacahuate||17|cucharada|csx|glp|17.1,2.9,1338,235,22,0.9,45,0,0,0
ext|Salsa de ciruela china|245|0.4|60.7|0.1|0.6|150|mermelada||17|cucharada|x|s|31,0.1,712,87,11,0.4,5,0.9,8,0
ext|Salsa dulce tailandesa|74|1|16.6|0.7|0.5|140|picante||17|cucharada|x||16.1,0.1,2055,103,12,0.9,10,3.6,66,0
ext|Salsa de frijol negro fermentado|168|6.3|17.4|8.5|2.6|180|frijolnegro||17|cucharada|gsx||9.3,1.3,5843,307,27,1.3,54,0,0,0
ext|Salsa de ajo|683|1.4|2.9|74|0.3|140|ranch||15|cucharada|x|hls|0.6,41,473,61,37,0.2,4,1,682,0
ext|Salsa de queso|163|3.1|7.9|13.3|0.3|120|amarillo|60|||lx|g|0.3,3.1,656,27,71,0.6,6,0,19,0.1
ext|Salsa verde para enchiladas|38|1.1|6.4|0.9|1.9|60|salsaverde|60|||x|g|3.5,0,906,259,9,0.7,19,12.3,11,0
ext|Salsa roja para enchiladas|30|0.6|4.9|0.9|0.5|60|salsaroja|60|||x|g|1.8,0.1,547,101,7,0.7,6,0.3,36,0
ext|Salsa de arándano|159|0.9|40.4|0.2|1.1|140|mermelada|35|||x||32,0,5,28,3,0.4,2,1,2,0
ext|Salsa ponzu|33|0|6.7|0|0|180|salsasoya||15|cucharada|gsx|p|0,,2267,100,,,,,,
ext|Aminos de coco|100|0|26.7|0|0|300|salsasoya||15|cucharada|x||20,,3000,,,1.3,,,,
ext|Pasta gochujang|267|3.3|53.3|5|0|250|salsaroja||17|cucharada|sx|g|43,0,967,233,0,0,,,,
ext|Pasta de curry rojo|163|4.7|23.3|5.8|2.3|280|salsaroja||16|cucharada|x|mp|2.3,1.2,3791,,47,3.4,,14,,
ext|Vino dulce de arroz mirin|233|0|46.7|0|0|200|agave||15|cucharada|x||43,,600,,,,,,,
ext|Wasabi|292|2.2|46.1|10.9|6.1|500|guacamole||5|cucharadita|x||13.2,2,3390,182,41,0.5,21,0,0,0
ext|Rábano picante|48|1.2|11.3|0.7|3.3|200|crema||5|cucharadita|x||8,0.1,420,246,56,0.4,27,25,0,0
ext|Chutney|246|0.3|60.6|0.1|1|200|mermelada||17|cucharada|x||43,0,802,68,19,0.4,4,7.7,0,0
ext|Pepinillo dulce picado|130|0.4|35.1|0.5|1.1|90|pepinillos||15|cucharada|x||29,0.1,811,25,3,0.9,5,1,61,0
ext|Aderezo francés|419|0.9|18.8|39.1|2.4|120|catsup||16|cucharada|x||17.4,6.1,661,108,27,0.3,7,0,23,0.1
ext|Aderezo de ajonjolí|443|3.1|8.6|45.2|1|160|ranch||15|cucharada|jsx|g|8.3,6.2,1000,157,19,0.6,0,0,2,0
ext|Aderezo de semilla de amapola|399|0.9|23.7|33.3|0.3|140|ranch||15|cucharada|x|h|23,6.1,933,61,59,0.2,9,0.3,51,0.1
ext|Aderezo de aguacate|427|1.9|7.4|43.3|0.1|150|guacamole||15|cucharada|x|hl|6.7,6,867,58,34,0.3,7,0.2,10,0.3
ext|Aderezo italiano cremoso|268|0.6|11.2|24.6|0|130|ranch||15|cucharada|lx|h|9.9,3.5,966,81,15,0.3,5,0.3,4,0
ext|Aderezo ruso|355|0.7|31.9|26.2|0.7|130|bbq||15|cucharada|hx||17.7,2.4,1133,173,13,0.6,10,6,29,0
ext|Aderezo para ensalada de col|404|0.9|22.4|34.5|0|120|mayonesa||16|cucharada|hx||21,5.3,850,35,9,0.3,3,0.6,17,0.1
ext|Dip de cebolla|346|2.2|3.9|35.8|0.2|130|ranch|30|||lx||2.6,8.7,563,103,65,0.1,7,0.9,73,0.1
ext|Dip ranch|432|2.6|3.9|45.2|0.3|130|ranch|30|||hlx||2.5,10.9,718,126,79,0.3,10,1.7,83,0.1
ext|Dip de siete capas|146|5.4|6.7|11.3|2.1|140|refritos|60|||lx||1.7,5.1,538,227,142,1.1,19,5,82,0.2
ext|Miel de maple|260|0|67|0.1|0|450|miel||20|cucharada|dx||60,0,12,212,102,0.1,21,0,0,0
ext|Melaza|290|0|74.7|0.1|0|120|piloncillo||20|cucharada|x||75,0,37,1464,205,4.7,242,0,0,0
ext|Jarabe de maíz|283|0|76.8|0.2|0|90|agave||20|cucharada|x||77,0,62,1,13,0,1,0,0,0
ext|Jarabe de dátil|300|0|75|0|0|300|miel||20|cucharada|x||0,0,50,700,50,0.9,40,3,,
ext|Azúcar mascabado|380|0.1|98.1|0|0|45|piloncillo||4|cucharadita|xy||97,0,28,133,83,0.7,9,0,0,0
ext|Azúcar glass|389|0|99.8|0|0|45|azucar||8|cucharada|xy||98,0,2,2,1,0.1,0,0,0,0
ext|Azúcar de coco|400|0|100|0|0|250|piloncillo||4|cucharadita|xy||100,0,0,0,600,0,,,,
ext|Stevia|0|0|100|0|0|900|azucar||1|sobre|xy||0,,0,,,,,,,
ext|Fruta del monje|0|0|0|0|0|1500|azucar||1|sobre|xy||0,,0,,,,,,,
ext|Sucralosa en polvo|336|0|91.2|0|0|700|azucar||1|sobre|xy||80,0,0,4,0,0,0,0,0,0
ext|Jalea|266|0.2|70|0|1|110|mermelada||20|cucharada|x||51,0,30,54,7,0.2,6,0.9,0,0
ext|Mermelada de naranja|246|0.3|66.3|0|0.7|130|mermelada||20|cucharada|x||60,0,56,37,38,0.1,2,4.8,3,0
ext|Crema de manzana para untar|173|0.4|42.5|0.3|1.5|160|mermelada||18|cucharada|x||35,0.1,15,91,14,0.3,4,0.6,1,0
ext|Betún de chocolate|397|1.1|63.2|17.6|0.9|130|cremaavellana||20|cucharada|x|ls|58,5.5,183,196,8,1.4,21,0,0,0
ext|Betún blanco|418|0|67.9|16.2|0|130|crema||20|cucharada|x|ls|63,3,184,34,3,0.2,1,0,0,0
ext|Cubierta de caramelo|216|1.2|57|0|0|140|cajeta||20|cucharada|lx||57,0,341,66,49,0,5,0.5,19,0.2
ext|Cubierta de malvavisco|322|0.8|79|0.3|0.1|200|crema||20|cucharada|x|h|47,0.1,80,5,3,0.2,2,0,0,0
ext|Cubierta batida vegetal|318|1.3|23.1|25.3|0|140|crema||5|cucharada|lx||23,22,25,18,6,0.1,2,0,7,0
ext|Grenetina sin sabor|335|85.6|0|0.1|0|500|azucar||7|sobre|oxy||0,0.1,196,16,55,1.1,22,0,0,0
ext|Caldo de pollo líquido|6|0.6|0.4|0.2|0|35|p-crema|240|||ox|gs|0.4,0,371,18,4,0.1,1,0,0,0
ext|Caldo de verduras líquido|5|0.2|0.9|0.1|0|35|p-crema|240|||x|gs|0.6,0,296,19,3,0.1,1,0.4,12,0
ext|Caldo de res líquido|6|0.9|0.2|0.2|0|40|caldo|240|||ox|gs|0.2,0.1,372,36,5,0.1,2,0,0,0
ext|Canela molida|247|4|80.6|1.2|53.1|400|cacao||2.6|cucharadita|xy||2.2,0.3,10,431,1002,8.3,60,3.8,15,0
ext|Comino|375|17.8|44.2|22.3|10.5|300|ajonjoli||2|cucharadita|xy||2.2,1.5,168,1788,931,66,366,7.7,64,0
ext|Orégano seco|265|9|68.9|4.3|42.5|300|epazote||1|cucharadita|xy||4.1,1.6,25,1260,1597,37,270,2.3,85,0
ext|Pimienta negra|251|10.4|64|3.3|25.3|450|cacao||2.3|cucharadita|xy||0.6,1.4,20,1329,443,9.7,171,0,27,0
ext|Pimentón|282|14.1|54|12.9|34.9|350|picante||2.3|cucharadita|xy||10.3,2.1,68,2280,229,21,178,0.9,2463,0
ext|Cúrcuma|312|9.7|67.1|3.3|22.7|350|mostaza||3|cucharadita|xy||3.2,1.8,27,2080,168,55,208,0.7,0,0
ext|Curry en polvo|325|14.3|55.8|14|53.2|350|mostaza||2|cucharadita|xy||2.8,1.6,52,1170,525,19.1,255,0.7,1,0
ext|Ajo en polvo|331|16.6|72.7|0.7|9|260|ajo||3|cucharadita|xy||2.4,0.2,60,1193,79,5.7,77,1.2,0,0
ext|Cebolla en polvo|342|10.4|79.1|1|15.2|260|cebolla||2.4|cucharadita|xy||6.6,0.2,73,985,384,3.9,113,23,0,0
ext|Chile en polvo|282|13.5|49.7|14.3|34.8|250|guajillo||2.7|cucharadita|xy||7.2,2.5,2867,1950,330,17.3,149,0.7,1483,0
ext|Extracto de vainilla|288|0.1|12.7|0.1|0|700|cafe||4|cucharadita|xy||12.7,0,9,148,11,0.1,12,0,0,0
pos|Pan de plátano|374|6|47.3|18.1|1.2|200|pandulce||60|rebanada|ghlx|n|25,2.6,302,171,146,2.1,25,1.3,34,0.2
pos|Pan de calabacita|306|5.1|42.6|13.1|0.9|200|pandulce||60|rebanada|ghx|ln|23,2.2,290,164,137,1.9,16,3,34,0.2
pos|Pastel de ángel|257|6.1|58.7|0.3|0.2|200|pandulce||60|rebanada|ghx||31,0,511,135,84,0.2,8,0,0,0
pos|Pastel de jengibre|276|3.6|45.3|9.2|1|200|hotcakes||80|rebanada|ghlx|s|28,2.4,411,217,62,3,14,0.1,14,0.1
pos|Pastel de especias|410|2.7|56.4|19.4|0.9|200|pandulce||80|rebanada|ghlx|s|42,3.5,311,51,78,1,5,0,23,0.1
pos|Pastel de manzana|376|2.4|52.5|17.5|0.9|200|pandulce||80|rebanada|ghlx|ns|39,3.2,280,52,71,0.9,5,0.2,21,0.1
pos|Pastel de calabaza|373|2.5|51.6|17.5|1.1|200|pandulce||80|rebanada|ghlx|s|38,3.2,280,66,73,1,7,0.4,95,0.1
pos|Pastel de crema de cacahuate|382|6.1|47.5|19.9|2|200|pandulce||80|rebanada|cghlx|s|32,4.1,332,158,74,1.4,42,0,19,0.1
pos|Pastel alemán de chocolate|360|3.7|49.9|17.6|2.4|200|chocolate||100|rebanada|ghlnx|s|35,5.6,297,169,71,1.8,30,0,19,0.1
pos|Pastel de frutas secas|324|2.9|61.6|9.1|3.7|200|pandulce||60|rebanada|ghnx|l|27,1,101,153,33,2.1,16,0.5,7,0
pos|Pastel de crema Boston|252|2.4|42.9|8.5|1.4|200|pandulce||100|rebanada|ghlx|s|36,2.4,254,39,23,0.4,6,0.2,24,0.2
pos|Pastel helado|283|3|39.3|12.7|0.5|200|helado||120|rebanada|ghlx|ns|31,4.8,196,121,99,0.5,9,0.3,68,0.2
pos|Pay de fresa|289|2.9|44.2|11.6|2.2|200|pandulce||130|rebanada|gx|ls|23,3.7,189,89,15,1.4,11,15.8,0,0
pos|Pay de frutos rojos|306|3.2|39.5|15.4|3.6|200|pandulce||130|rebanada|gx|ls|16.5,5.3,217,110,23,1.5,17,1.4,42,0
pos|Pay de natilla|210|5.5|20.8|11.6|1.6|200|flan||130|rebanada|ghlx|s|11.6,2.3,275,106,80,0.6,11,0.6,57,0.4
pos|Pay de coco|297|2.6|32|17.8|1.1|200|pandulce||130|rebanada|ghlx|s|18.7,8.8,169,91,40,0.7,8,0.4,83,0.1
pos|Pay de camote|269|5|41.1|9.8|1.3|200|pandulce||130|rebanada|ghlx|s|25,4.1,269,242,90,1.1,19,10.3,189,0.2
pos|Pay de piña|274|2.4|31.2|15.6|0.7|200|pandulce||130|rebanada|ghlx|s|18.6,7.1,168,79,40,0.6,7,0.6,79,0.1
pos|Pay de crema de cacahuate|421|5.9|33.1|30.1|1.1|200|pandulce||130|rebanada|cghlx|s|22,12.6,236,159,49,0.8,33,0.2,155,0
pos|Pay de manzana de comida rápida|316|3|42.6|16.1|2.6|200|pandulce||85|pieza|gx|hls|21,2.5,333,65,22,1.2,10,1.3,5,0.1
pos|Cobbler de frutos rojos|231|2.7|36.2|8.9|4|200|pandulce|150|||glx|h|17.6,2.8,179,118,24,1.3,18,1.9,4,0
pos|Cobbler de cereza|237|2.4|38.1|8.7|1.8|200|pandulce|150|||glx|h|22,2.8,179,107,13,1,10,1.2,4,0
pos|Crumble de durazno|214|3|29.6|9.6|2.7|200|pandulce|150|||gx|ln|15.5,4.8,121,159,15,1.1,32,1.7,90,0
pos|Strudel de queso|358|5.9|39.1|19.8|0.4|200|pandulce||70|pieza|ghlx|s|19.4,11,190,105,103,0.3,12,0,190,0.1
pos|Strudel de cereza|296|2.2|40.7|14.1|1|200|pandulce||70|pieza|gx|hls|25,7.6,131,89,12,0.3,9,0.9,129,0
pos|Beignet|417|5.5|53.7|20.2|1.9|200|dona||35|pieza|ghlx||31,8.4,281,91,90,2.1,15,1.1,4,0.1
pos|Bolitas de dona|426|5.5|49.5|22.9|1.8|200|dona||13|pieza|ghlx|s|24,9.9,378,113,69,2.4,16,0.6,4,0.1
pos|Dona de pastel|434|5.3|47.1|24.9|1.7|200|dona||50|pieza|ghlx|s|18.1,11.1,477,134,40,2.5,17,0,4,0.1
pos|Buñuelo relleno de fruta|403|6.3|37.3|25.6|1.2|200|dona||60|pieza|ghlx||12.4,5.3,321,143,61,2,16,1,73,0.2
pos|Pastel frito de feria|353|7.9|43.5|16.6|1|200|hotcakes||120|pieza|ghlx||15.9,3.1,278,174,138,2.3,19,0,65,0.4
pos|Sopaipilla con miel|361|4.4|51.7|16.3|1.1|200|dona||50|pieza|egx|l|21,4,670,67,75,2.5,12,0.1,0,0
pos|Pan danés|403|7|44.6|22.4|1.3|200|cuernito||65|pieza|ghlx|n|19.8,5.7,414,125,71,2,19,0.1,6,0.1
pos|Pastel de café con migajas|396|6.5|51.3|18.4|1.4|200|pandulce||70|rebanada|ghlx||27,6.9,319,132,134,2.2,26,0.1,123,0.1
pos|Rol dulce sin glaseado|321|10|53.6|7.4|3.1|200|concha||60|pieza|ghlx||15.4,3.5,253,149,62,2.7,24,0.2,40,0.2
pos|Tarta para tostador|385|4|71.8|9|1.8|200|galletaavena||50|pieza|gx|ls|31,3.1,311,86,12,4.3,11,0,202,0
pos|Muffin de avena|370|6.4|43.9|18.9|1.5|200|pandulce||60|pieza|ghlx||21,3.1,404,134,174,2.1,24,0,45,0.2
pos|Muffin integral|372|7.8|44|18.4|3.5|200|pandulce||60|pieza|ghlx||20,3.1,393,195,173,1.8,51,0,44,0.2
pos|Muffin de calabaza|305|5|43.2|12.9|1.4|200|pandulce||60|pieza|ghlx|n|23,2.2,285,153,137,2.1,18,0.8,209,0.1
pos|Hot cakes integrales|273|7.9|32.9|12.3|3.2|200|hotcakes||40|pieza|dghlx||6.9,3,722,252,138,3.1,42,0,79,0.4
pos|Hot cakes sin gluten|215|3.3|40.3|4.6|1.5|200|hotcakes||40|pieza|dhlx|s|4.1,0.5,331,127,39,0.7,34,0.3,0,1.6
pos|Hot cakes de proteína|193|13.8|24.8|3.2|0.9|200|hotcakes||36|pieza|dghlx|s|4.6,0.5,367,55,61,1.8,,,,
pos|Waffle integral|364|9.2|38.6|19.2|3.8|200|hotcakes||75|pieza|dghlx||8.1,4.2,847,295,162,3.7,50,0,93,0.5
pos|Waffle con fruta|307|6.9|36.3|14.9|2.8|200|hotcakes||90|pieza|dghlx||9.1,3.3,467,175,192,1.4,20,0.7,71,0.3
pos|Palitos de pan francés|278|7.5|40.6|9.2|1.3|200|p-panfrances||22|pieza|dghlx|s|12.9,1.7,535,128,104,2.3,20,0,24,0.2
pos|Brownie con betún|401|2.9|63.6|17|1.5|200|chocolate||60|pieza|ghlx|ns|47,4.9,234,173,18,1.8,26,0,10,0
pos|Barra de limón|437|5.1|62.7|18.9|0.8|200|galletaavena||45|pieza|ghlx||42,3.8,224,71,41,1.8,10,3.5,201,0.2
pos|Galleta de avena con pasas|450|6.2|68.7|18.1|2.8|200|galletaavena||15|pieza|ghx|lns|25,4.5,520,142,37,2.6,33,0.5,5,0
pos|Galleta de avena con chocolate|457|5.7|67.6|20.9|3.5|200|galletaavena||15|pieza|ghlx|ns|32,7.7,399,195,36,2.7,52,0.4,4,0
pos|Galleta de crema de cacahuate con chocolate|475|7.8|59.5|25.3|3|200|galletaavena||15|pieza|cghlx|s|35,9.4,356,241,39,2.4,61,0,7,0
pos|Galleta de melaza|430|5.6|73.8|12.8|1|200|galletaavena||15|pieza|ghx|ls|17.6,3.2,459,346,74,6.4,52,0,0,0
pos|Galleta de calabaza|450|6.2|68.7|18.1|2.8|200|galletaavena||20|pieza|ghx|ls|25,4.5,520,142,37,2.6,33,0.5,5,0
pos|Galleta de vainilla|455|4.9|72.6|16.4|1.6|200|marias||4|pieza|ghx|ls|35,4.2,325,99,36,2.8,12,0,0,0
pos|Galleta de la fortuna|378|4.2|84|2.7|1.6|200|marias||8|pieza|ghx|s|45,0.7,31,41,12,1.4,7,0,1,0
pos|Galleta de merengue|350|5.7|81.3|0.3|0|200|concha||5|pieza|hx||81,0,244,88,5,0.1,6,0,0,0
pos|Galleta granola|464|9.8|66.7|17.6|3.1|200|galletaavena||20|pieza|gx|lns|28,12.7,251,326,60,3.2,101,1,8,0
pos|Galleta sin gluten|474|2.2|76|17.9|2.5|200|galletaavena||15|pieza|x|hls|49,7.9,275,157,19,2.8,40,0,0,0
pos|Galleta con betún|507|4.5|67.9|24.2|2.3|200|galletaavena||15|pieza|glx|hs|32,16.5,380,95,15,3,25,0,0,0
pos|Rugelach|348|3.7|70.9|7.3|4.6|200|cuernito||20|pieza|glnx|h|46,1.1,350,207,64,2.9,27,0.3,9,0.1
pos|Pizzelle|417|8.1|79|6.9|3|200|marias||7|pieza|ghlx||6,1.2,256,112,25,3.6,26,0,0,0
pos|Galletas graham|430|6.7|77.7|10.6|3.4|200|marias||7|pieza|gx|ls|25,1.6,516,170,77,3.8,40,0,0,0
pos|Galletas graham con chocolate|500|4|66.8|25.8|2.2|200|chocolate||14|pieza|glx|s|37,17.2,265,267,46,2,16,0.1,2,0.1
pos|Palitos de galleta con chocolate|447|10|51.1|22.5|5|200|chocolate|25|||glx|cns|25,12.6,213,181,50,0.9,36,0,1,0.4
pos|Mochi con helado|286|3.6|46.4|9.3|1.1|200|helado||35|pieza|lx|s|32,6.1,46,,71,0.6,,2.1,,
pos|Halva de ajonjolí|543|11.4|48.6|34.3|5.7|200|mazapan|30|||jx|cn|31,7.1,29,,114,3.1,,0,,
pos|Mazapán de almendra|429|4.8|76.2|14.3|7.1|200|mazapan|30|||nx|ch|57,1.2,0,,95,1.7,,0,,
pos|Delicias turcas|419|3.2|93.6|1|3.2|200|ate|30|||x|cn|77,0.7,0,,0,,,0,,
pos|Basbousa|282|4.8|43.8|9.9|0.8|200|pandulce||60|pieza|glnx|h|30,2.4,81,148,119,1.2,21,0.2,12,0.1
pos|Barfi|284|5.4|40.4|11.4|0.4|200|mazapan||35|pieza|lnx|c|37,6.1,71,185,148,0.2,19,0.3,96,0.2
pos|Ladoo|411|6.9|46.7|22.3|4|200|mazapan||35|pieza|lx|cgn|30,11.4,140,196,26,1.3,24,0.9,187,0
pos|Budín de plátano|160|2.6|28|4.3|0.7|200|flan|150|||ghlx||19.7,1.2,128,149,41,0.4,13,3.2,20,0.2
pos|Budín de fideo dulce|209|5.9|31|7.4|1.6|200|flan|150|||ghlx||11.1,1.7,68,141,27,1.6,22,1.6,78,0.2
pos|Pudín de chocolate listo para comer|142|2.1|23|4.6|0|200|cremaavellana|110|||lx|s|17.2,1.3,152,184,51,1.3,18,0.3,14,0.1
pos|Gelatina firme de coco|274|2|23.5|20.5|2|200|flan|100|||x||14.7,18.1,83,226,14,1.4,32,2.4,0,0
pos|Ambrosía de frutas|75|0.8|16.5|1|2|200|crema|120|||lx|n|12.8,0.7,1,201,24,0.1,15,44,6,0
pos|Helado de fresa|197|3|24.2|9.7|0|200|helado|66|||lx|gns|20,6.1,53,,110,,,,,
pos|Helado sin lácteos|159|0.9|18.2|9.3|0.1|200|helado|90|||x|ns|17.5,7,39,40,117,0.3,8,0,27,0.3
pos|Helado frito|282|3.9|32.8|15.2|1.2|200|helado|130|||ghlx|s|21,6.7,159,184,112,0.8,18,0.5,90,0.3
pos|Cono de helado de bola|215|3.7|25.8|10.8|0.8|200|helado|110|||glx|hs|21,6.6,87,196,124,0.2,14,0.6,113,0.4
pos|Paleta de helado de naranja con crema|165|1.5|32.8|3.1|0|200|helado||65|pieza|lx|s|18.5,1.8,46,174,62,0,12,13.8,93,0.4
pos|Paleta de helado de chocolate|163|2.6|30|3.7|1|200|chocolate||65|pieza|lx|s|17.5,2.7,104,177,162,1.1,19,0,0,0.1
pos|Nieve con leche|144|1.1|30.4|2|1.3|200|helado|90|||lx||24,1.2,46,96,54,0.1,8,2.3,12,0.1
pos|Yogur helado de chocolate|131|3|21.6|3.6|2.3|200|helado|110|||lx|s|19.2,2.3,63,234,100,0.5,25,0,39,0.1
pos|Yogur helado en cono|139|3.2|23.9|3.7|0.1|200|helado|120|||glx|s|19.4,2.3,71,154,97,0.6,11,0.7,47,0.1
pos|Barra de yogur griego congelada|167|5|30|2.5|0|200|helado||60|pieza|lx||22,1.7,117,,167,0,,6,,
pos|Fruta cubierta de chocolate|133|1.4|20.1|6.7|2.7|200|fresa|60|||lx|ns|15.7,3.9,2,205,20,0.9,35,47,1,0
pos|Manzana acaramelada|134|1.3|29.6|2.2|1.8|200|manzana||190|pieza|x|cl|24,0.6,62,134,39,0.1,8,3.6,5,0.1
pos|Pizza dulce|204|1.8|32.4|7.5|1.7|200|pizza||100|rebanada|glx|hs|15.8,1.8,130,120,21,0.9,13,24,13,0
bot|Chispas de chocolate|480|4.2|63.9|30|5.9|250|chocolate||15|cucharada|lx|ns|54,17.8,11,365,32,3.1,115,0,0,0
bot|Chocolate oscuro 85%|567|13.3|36.7|46.7|13.3|250|chocolate|30|||x|lns|13.3,27,33,897,83,10,,,,
bot|Chocolate oscuro con nueces|560|8.3|52.2|36.3|7.9|250|chocolate|30|||nx|cls|38,16,19,597,99,7.2,177,0,2,0.2
bot|Fudge de chocolate|396|1.7|79.4|7.9|0.8|250|chocolate|30|||lx|ns|76,4.9,46,92,44,0.9,20,0,45,0.1
bot|Chocolate sin azúcar|400|2.5|60|32.5|7.5|250|chocolate|30|||lx|ns|0,20,38,,875,4.5,,0,0,
bot|Regaliz|396|0|98.9|0|0.1|250|ate|30|||gx||59,0,44,5,3,0.4,1,0,0,0
bot|Chicle|360|0|96.7|0.3|2.4|250|mazapan||3|pieza|x||66,0,1,2,0,0,0,0,0,0
bot|Dulce de menta|394|0|98.3|0.1|0|250|mazapan||2|pieza|x||31,0,19,2,2,0.1,2,0,0,0
bot|Caramelo de toffee|560|1.1|64.7|32.8|0|250|cajeta|20|||lx|n|63,21,135,51,34,0,4,0.2,319,0.1
bot|Gomitas de fruta en sobre|371|0.1|85.8|3|0|250|gelatina|25|||ox||49,0.7,317,294,32,1,20,120,6,0
bot|Chicharrones de cerdo en bolsa|544|61.3|0|31.3|0|250|chicharron|15|||kox||0,11.4,1818,127,30,0.9,11,0.5,12,0.6
bot|Barrita de carne seca|321|21.4|7.1|21.4|0|250|chorizo||28|pieza|ox|gls|3.6,8.9,714,,0,2.6,,8.6,,
bot|Carne seca de pavo|250|46.4|10.7|0|0|250|cecina|28|||osx|g|10.7,0,1286,482,71,5.1,,0,,
bot|Queso crujiente|607|35.7|3.6|50|0|250|amarillo|28|||lx||0,36,1179,150,1250,0,,0,,
bot|Chícharos con wasabi|432|14.1|62.2|14.1|3.8|250|chicharo|30|||x|s|14.1,5.3,300,732,123,3.8,102,0,77,0
bot|Soya tostada|469|38.6|30.2|25.4|17.7|250|cacahuate|28|||sx||4.2,3.7,163,1470,138,3.9,145,2.2,10,0
bot|Chips de plátano dulce|519|2.3|58.4|33.6|7.7|250|platano|30|||x||35,29,6,536,18,1.2,76,6.3,4,0
bot|Chips de coco|661|7.1|32.1|64.3|17.9|250|cocorallado|28|||x||7.1,57,0,,71,12.2,,10.7,,
bot|Chips de manzana|393|0|92.9|0|14.3|250|manzana|28|||x||75,0,0,,0,0,,54,0,
bot|Palitos de verdura|464|3.6|57.1|25|3.6|250|papasfritas|28|||x|s|3.6,1.8,714,,,,,,,
bot|Papas de bolsa infladas|469|5|71.4|18.2|4.8|250|papasbolsa|28|||x|ls|5,2.6,536,721,125,0.8,43,0,0,0
bot|Papas sabor barbacoa|487|6.5|55.9|31.1|3.8|250|papasbolsa|28|||x|gls|5.5,4,545,1186,32,1.4,58,62,20,0
bot|Chips de proteína|406|71.9|12.5|7.8|6.2|250|papasbolsa|32|||lx|s|0,0,750,0,625,1.1,,0,,
bot|Alga tostada|400|40|40|0|40|250|espinaca|5|||x|jmps|0,0,0,,800,14.4,,96,,
bot|Tortita de arroz con chocolate|497|6|59.9|24|6|250|chocolate||17|pieza|lx|s|24,12,42,329,114,2,,,,
bot|Tortita de arroz con caramelo|385|7.7|84.6|0|0|250|galletaarroz||13|pieza|x|s|23,0,192,154,0,0.8,,,,
bot|Pretzels rellenos de crema de cacahuate|454|14|60.8|19|3.9|250|cacahuate|30|||cgx|ls|5,3.7,1039,333,34,3.6,75,1.4,0,0
bot|Galletas saladas con queso crema|477|9.3|61.7|21.1|1.9|250|galletasalada||7|pieza|glx|s|3.2,6.1,978,429,257,2.4,36,0.1,17,0.1
bot|Galletas saladas con crema de cacahuate|494|11.5|58.4|24.5|2.3|250|galletasalada||7|pieza|cgx|ls|10.5,4.8,801,215,81,2.8,55,0,1,0
bot|Galletas de trigo entero tejido|441|8.9|70.1|15.3|8.6|250|galletasalada||4.5|pieza|gx||8.3,2.6,750,314,64,3,91,0,0,0
bot|Chips de bagel|451|12.3|66.4|15.1|4.1|250|pantostado|28|||gx|hjls|6,6.8,233,140,24,5,39,0,0,0
bot|Barra de fruta y nuez|502|13.9|43.7|32.3|5.8|250|barragranola||40|pieza|nx|cgls|23,3.8,45,460,109,3.1,162,0.1,0,0
bot|Barra de desayuno con fruta|376|4.4|72.8|7.5|2.1|250|barragranola||37|pieza|gx|lns|35,1.5,337,197,41,4.9,27,0,608,0
cas|Filete de pollo a la parrilla|151|22.3|2.4|5.8|0|170|pechuga|100|||ox|s|0,0.9,450,226,11,0.4,21,0,4,0.2
cas|Pavo con relleno de pan|172|20|11.7|4.9|0.5|170|p-guisorojo|250|||gox|hls|1.3,1.2,454,229,25,1.1,22,0,6,0.2
cas|Relleno de pan|177|3.1|21.7|8.5|0.9|170|p-tortitas|100|||gx|hls|2.4,1.7,471,72,30,1.1,12,0,77,0
cas|Pollo con dumplings|144|15.7|8|5.6|0.3|170|p-crema|250|||gox|hls|0.5,1.4,488,176,50,1,17,0,9,0.2
cas|Pollo con arroz en crema|136|8.1|12.8|5.9|0.5|170|p-arrozfrito|250|||lox|g|2,1.4,380,147,48,0.8,15,1.2,59,0.2
cas|Pollo gratinado con brócoli|140|15.5|4|7.3|1.3|170|p-pastacrema|250|||lox|g|0.9,2.6,295,206,97,0.7,19,16.9,69,0.3
cas|Pollo a la barbacoa|167|19|12.2|4.6|0.3|170|pierna|150|||ox|gs|10,1.1,550,265,20,0.7,20,0.2,9,0.3
cas|Chili de pollo con frijoles|99|10.2|10.3|2.1|3|170|p-picadillo|250|||ox|g|1.5,0.6,341,282,18,1.5,26,6.3,13,0.1
cas|Chili blanco de pollo|95|9.9|9.7|1.9|2.4|170|p-lentejas|250|||ox|gl|1,0.5,324,280,36,1.5,29,4.6,10,0.1
cas|Chili vegetariano|119|6.3|18.9|2.4|6|170|p-lentejas|250|||x|gs|1.6,0.3,316,351,31,2,36,6.4,11,0
cas|Chili con macarrones|126|9|14.4|3.7|2.8|170|p-picadillo|250|||gox|l|1.3,1.3,311,236,18,1.8,23,5,9,0.5
cas|Macarrones con queso y carne|210|11.8|15.1|11.2|0.7|170|p-pastacrema|250|||glox||2.4,4.4,238,135,47,1.3,17,0.1,53,1.1
cas|Macarrones con queso y atún|164|7.6|18.2|6.8|0.8|170|p-pastacrema|250|||glpx||2.8,2.7,176,75,51,0.9,17,0.1,66,0.7
cas|Pasta con salsa de tomate y queso|119|3.7|15|4.8|1.7|170|p-bolonesa|250|||glx||3.5,1.3,403,212,50,0.9,18,1.2,33,0.1
cas|Pasta con verduras sin salsa|144|4.5|23.1|3.5|2.3|170|pasta|200|||gx|l|1.2,0.5,148,102,15,1,18,8.2,107,0
cas|Res con fideos en salsa de tomate|115|8.7|10.7|3.9|0.4|170|p-bolonesa|250|||gox|hl|2,1.5,274,114,24,1.2,11,0.1,8,0.5
cas|Res con fideos en crema|140|7.9|15|5.3|0.6|170|p-pastacrema|250|||gox|hl|1.6,2.1,293,102,43,1.2,17,0,44,0.4
cas|Res con arroz en salsa de tomate|136|6.4|15.9|5.2|0.7|170|p-guisorojo|250|||ox|g|1.1,1,308,146,11,1.3,14,2.1,7,0.3
cas|Res en salsa de tomate|149|21.7|1.6|6.4|0.4|170|p-guisorojo|200|||ox|g|1.1,2.4,363,264,9,2,18,2,6,1.2
cas|Picadillo con huevo y cebolla|228|21.9|1.1|14.5|0.1|170|p-picadillo|150|||hox||0.5,5.5,732,270,26,2.1,18,0.5,16,2.3
cas|Carne con papa en hash|140|13.2|10.7|5.1|1|170|p-picadillo|200|||ox|g|1.5,1.3,486,335,14,1.4,17,5.5,2,0.8
cas|Col con codillo de cerdo|75|7.8|4.9|2.6|1.7|170|col|200|||kox||2.7,0.8,344,255,32,0.4,17,24,5,0.2
cas|Jamón con fideos en crema|139|6.8|15.3|5.4|0.6|170|p-pastacrema|250|||gklox|h|1.6,2.1,479,127,44,1,18,0,44,0.3
cas|Pescado con arroz en salsa de tomate|135|5.4|16.5|5.1|0.7|170|p-guisorojo|250|||px|g|1.1,0.7,310,151,12,1,18,2.4,9,0.2
cas|Tortitas de pescado|212|13.6|10.4|12.6|1.2|170|p-tortitas||85|pieza|ghpx|l|1,3.9,429,430,34,0.7,30,0.5,47,0.6
cas|Tortitas de salmón|285|16.1|4.5|22.1|0.3|170|p-tortitas||85|pieza|ghpx|l|0.7,4,404,282,23,0.7,22,1.9,51,2.2
cas|Tortitas de camarón|218|13.9|5.3|15.3|0.3|170|p-tortitas||85|pieza|ghmx|l|0.7,2.6,329,133,63,0.7,23,0.2,65,0.9
cas|Ensalada de salmón con mayonesa|213|10.8|2.7|17.4|0.4|170|atun|120|||hpx|s|2,2.8,507,245,126,0.4,19,0.7,20,2.4
cas|Ensalada de langosta|187|10.3|1.2|15.4|0.4|170|camaron|120|||hmx|s|0.6,2.5,508,188,62,0.2,25,2.8,8,0.8
cas|Ensalada de mariscos|190|10.1|1.3|15.8|0.4|170|camaron|150|||hmpx|s|0.6,2.5,585,167,69,0.5,22,4.2,9,1
cas|Ensalada de frijoles y ejotes|109|3.5|13|5|3.4|170|p-ensalada|150|||x||3.5,0.7,266,210,27,1.3,23,9.1,5,0
cas|Ensalada de frijol negro|94|3.1|12.6|3.9|3.4|170|p-ensalada|150|||x||3.5,0.6,350,211,20,0.9,20,4.4,7,0
cas|Ensalada de chícharo con queso|203|5|9.8|16|2.4|170|chicharo|150|||hlx||4.4,3.9,293,114,95,0.8,16,12.1,97,0.1
cas|Ensalada de brócoli rallado|123|2|10.4|8.1|1.9|170|brocoli|150|||hx|l|6.3,1.2,295,233,35,0.5,16,60,82,0
cas|Ensalada de papa alemana|108|2.9|17.2|3.2|1.9|170|papa|200|||kox|g|1.5,1.2,181,446,17,0.9,24,7.8,2,0
cas|Ensalada de zanahoria con manzana|181|0.9|8.6|16|2.3|170|zanahoria|150|||hx||4.5,2.5,189,198,23,0.2,9,6.4,532,0
cas|Arroz con frijoles|164|6.5|25.2|4.2|3.7|170|arroz|200|||x||0.2,0.6,231,327,54,2.5,40,0,0,0
cas|Arroz integral con frijoles|162|6.4|24.3|4.5|3.9|170|arrozintegral|200|||x||0.3,0.7,213,345,53,2.2,51,0,0,0
cas|Arroz con leche salado|144|5.1|25|2.3|0.3|170|arroz|200|||lx||4.9,1.3,357,183,133,1,18,0,58,0.3
cas|Arroz con pasas|162|2.7|32.1|2.6|0.8|170|arroz|200|||x|l|6.5,0.5,447,104,15,1.2,14,0.2,23,0
cas|Papas guisadas|103|2|16.3|3.4|2.1|170|papa|200|||x||1,0.4,147,435,8,0.4,23,15.1,0,0
cas|Papas guisadas con jitomate|87|1.7|12.9|3.3|1.9|170|papa|200|||x||1.7,0.4,146,386,10,0.4,20,15.1,13,0
cas|Cáscaras de papa con queso|199|6.1|16.3|12.4|1.5|170|papa|150|||klox||1.1,4.4,417,376,141,0.7,25,8,59,0.1
cas|Zanahorias glaseadas|97|0.9|17.3|2.8|2.9|170|zanahoria|120|||x|l|12.1,1.4,214,270,35,0.2,12,4.6,756,0
cas|Espinaca a la crema|90|2.4|6.1|6.1|1.2|170|espinaca|150|||lx|g|0.8,3.3,450,340,58,0.8,67,15.1,257,0
cas|Elote a la crema|72|1.7|18.1|0.4|1.2|170|elotegrano|150|||x|gl|3.2,0.1,261,134,3,0.4,17,4.1,4,0
cas|Camote gratinado con malvavisco|99|1.9|17.2|2.6|2.4|170|camote|150|||x|l|8.1,1.4,132,420,39,0.3,17,10.4,565,0
cas|Ejotes fritos empanizados|223|4|22.9|12.9|2|170|ejote|100|||gx|hl|1.2,1.8,314,156,40,1.8,19,4.1,18,0
cas|Calabacita frita empanizada|216|3.8|21.5|12.9|1.2|170|calabacita|100|||gx|hl|1.5,1.8,317,149,33,1.7,17,7,8,0
cas|Brócoli frito empanizado|223|4.3|22.4|12.9|1.7|170|brocoli|100|||gx|hl|0.9,1.8,329,161,43,1.8,17,31,8,0
cas|Okra frita empanizada|219|3.9|22.4|12.8|1.6|170|ejote|100|||gx|hl|1.4,1.8,316,111,52,1.7,23,3.6,10,0
cas|Berenjena con carne|96|7.1|4.7|5.5|1.5|170|berenjena|250|||ox|gl|2.9,1.9,176,224,57,0.8,15,4.5,31,0.6
cas|Sopa de res con verduras|47|3.3|4|2.1|0.8|170|caldo|250|||ox|g|1.1,0.7,249,152,12,0.4,11,6.8,33,0.2
cas|Sopa de res enlatada|37|1.9|4.9|1.2|0.9|170|caldo|250|||gox|s|1.2,0.4,266,161,12,0.2,9,5.2,47,0.1
cas|Sopa de pollo enlatada|42|2.4|6|1|0.8|170|p-sopafideo|250|||gox|hs|1.2,0.2,267,96,12,0.3,9,2.7,48,0
cas|Sopa de tomate enlatada|34|0.6|7.7|0.3|0.6|170|salsaroja|250|||gx|l|4.2,0.1,263,113,8,0.4,7,2.8,6,0
cas|Sopa de verduras enlatada|38|1.1|7.6|0.4|1.2|170|caldo|250|||gx|s|0.9,0.1,260,183,8,0.2,12,6.4,23,0
cas|Sopa de lentejas enlatada|43|2.5|7.2|0.6|2.5|170|p-lentejas|250|||x|g|1.5,0.1,264,148,15,0.9,12,1.8,52,0
cas|Sopa de frijol con carne|84|5.9|10|2.4|3.5|170|p-chilafrijol|250|||kox||0.9,0.8,248,199,19,1,29,1.1,42,0.2
cas|Sopa de albóndigas|52|2.7|5.5|2.2|0.9|170|p-caldillo|250|||ox|gh|1.4,0.8,285,204,12,0.5,13,6.8,25,0.2
cas|Sopa de arroz con pollo|51|3.5|6.8|1.2|0.5|170|caldo|250|||ox|g|0.8,0.3,247,106,9,0.3,10,3.7,28,0
cas|Sopa de papa con carne|109|3.8|8.8|6.4|1|170|p-crema|250|||lox|g|0.9,3.1,246,210,17,0.5,13,5.5,60,0.1
cas|Sopa de pescado|30|2.6|4|0.5|0.8|170|caldo|250|||mpx|g|1.1,0.1,253,153,12,0.2,11,6.8,34,0.2
cas|Sopa de cerdo o jamón|48|3.1|4|2.2|0.8|170|caldo|250|||kox|g|1.1,0.7,247,152,13,0.3,11,6.8,33,0.1
cas|Avena instantánea de maple en sobre|372|9.3|74.4|4.7|7|170|avena||43|sobre|dx|g|28,1.2,605,267,186,6.3,93,0,,
cas|Avena de comida rápida con fruta|110|2.4|20.3|2.3|1.6|170|granola|250|||dx|gln|9.9,1,163,81,31,0.7,24,0.1,11,0
cas|Avena remojada|171|5.3|22.4|7.7|3.5|170|granola|170|||dx|gln|6.5,0.6,62,,88,1.1,,0,0,
cas|Tazón de açaí|124|1.8|20.6|3.5|4.1|170|zarzamora|170|||dx|gns|11.2,1.2,0,,0,0.6,,,,
cas|Sándwich de mortadela|274|9.9|28.5|13.3|1.2|170|p-sandwich||110|pieza|gkox|hls|3.7,4,764,215,169,2.3,21,0,0,0.2
cas|Sándwich de roast beef con queso|217|15.7|20.9|7.6|2.4|170|p-sandwich||160|pieza|glox|hs|2.8,3.4,696,370,211,2.3,37,0.1,42,1.1
cas|Sándwich integral de jamón y queso|212|14.9|20.8|7.6|2.4|170|p-sandwich||150|pieza|gklox|hs|2.7,3.3,711,279,211,1.7,37,0.1,41,0.4
cas|Sándwich integral de pavo|187|13.1|24.6|3.9|2.8|170|p-sandwich||145|pieza|gox|hls|3.1,0.8,619,277,90,1.8,38,0.1,0,0.2
cas|Sándwich integral de atún|217|10.5|17.1|11.9|2.1|170|p-sandwich||150|pieza|ghpx|ls|3.1,1.9,425,166,68,1.7,29,0.5,14,0.9
cas|Sándwich integral de huevo|259|10.6|15.8|16.8|1.8|170|p-sandwich||150|pieza|ghx|ls|2.4,3.5,399,133,82,1.7,24,0,82,0.6
cas|Sándwich de claras|166|9.4|24.1|3.6|1.8|170|p-sandwich||130|pieza|ghx|ls|2.2,1.1,357,130,89,2.1,17,0.9,12,0.1
cas|Sándwich de crema de almendra|395|14.6|37|20.9|6.9|170|p-sandwich||90|pieza|gnx|ls|4.9,1.9,368,381,197,3.5,130,0.1,0,0
cas|Sándwich de mermelada|267|5.7|57.5|2.2|1.8|170|p-sandwich||90|pieza|gx|ls|24,0.5,282,92,129,2.1,19,0.4,0,0
cas|Sándwich de sardina|234|17.9|21.9|8|1|170|p-sandwich||150|pieza|gpx|hls|2.4,1.2,371,273,306,3.1,34,0,18,5
cas|Sándwich caliente de res en su jugo|184|13.2|24.5|3.5|1.1|170|torta||220|pieza|gox|ls|2.8,1,631,357,106,2.6,23,0,1,0.9
rap|Pollo frito empanizado|274|13.1|9.5|17.9|0|220|nuggets||90|pieza|gox|hls|1.2,4.2,726,119,0,0.4,,0,,
rap|Sándwich de pollo a la plancha|179|14.7|18.9|5|1.1|220|hamburguesa||225|pieza|gox|hls|,1,427,221,25,1.6,24,1.1,,0.3
rap|Hamburguesa vegetariana|224|13|30.8|5.2|3.5|220|hamburguesa||150|pieza|gsx|hl|3.9,1.2,534,236,140,2.9,41,3,1,1.2
rap|Hamburguesa vegetariana con queso|243|14|27.2|8.4|3|220|hamburguesa||170|pieza|glsx|h|3.8,3.3,600,224,245,2.5,39,2.6,38,1.2
rap|Hamburguesa integral|281|18.2|18.7|14.4|2.2|220|hamburguesa||190|pieza|gox|jls|2.1,5.4,333,256,73,2.7,34,0,0,1.6
rap|Sándwich de pescado a la plancha|180|16.1|21.2|3.3|0.8|220|p-sandwich||170|pieza|gpx|hls|3.1,0.8,379,261,69,1.6,25,0.6,16,1.3
rap|Sándwich de cangrejo|231|12.7|19.4|11.2|1|220|p-sandwich||170|pieza|ghmx|ls|2.2,1.9,436,180,123,1.7,28,1.7,14,1.6
rap|Sándwich de costilla BBQ|223|13.7|26.5|6.5|0.9|220|torta||200|pieza|gkox|ls|9.1,2.2,466,215,72,2.1,20,0.9,2,0.4
rap|Sándwich de pollo BBQ|204|15.9|24.9|4.4|0.8|220|torta||180|pieza|gox|ls|9.1,1,531,217,61,1.6,21,0.6,6,0.2
rap|Sub de pollo|176|13.7|24.3|2.7|1.1|220|torta||220|pieza|gox|ls|2.9,0.7,763,248,103,1.8,26,0,1,0.1
rap|Hot dog de pavo|248|11.1|24.2|11.4|0.8|220|hotdog||100|pieza|gox|ls|3.9,2.6,702,262,146,2.3,18,0.6,0,0.5
rap|Hot dog de res|296|10.9|23.7|17.4|0.8|220|hotdog||100|pieza|gox|ls|3.9,6.7,681,236,72,2.1,17,0.6,1,0.6
rap|Hot dog vegetariano|251|15.8|24.3|9.9|3.1|220|hotdog||100|pieza|gsx|hl|2.9,1.3,466,104,76,2.2,19,0.5,0,1.3
rap|Wrap de jamón|230|13.5|22.5|9.4|1.5|220|burrito||160|pieza|gkox|ls|2,4.2,825,252,204,1.9,22,0,41,0.4
rap|Wrap de pescado|262|14.7|22.6|12.4|1.4|220|burrito||180|pieza|gpx|hls|1.8,5.1,562,220,188,1.8,24,0,45,1.1
rap|Burrito de huevo con salchicha|257|11.3|18.9|15|1.3|220|burrito||180|pieza|ghklox||1.7,4.9,484,137,140,2.2,16,0,105,0.5
rap|Burrito de res con arroz y frijol|225|10.8|26.1|8.3|2|220|burrito||280|pieza|glox||1.6,3.4,465,169,102,2.3,21,0.1,11,0.6
rap|Burrito de pollo con arroz|215|10.8|28.2|6.2|1.5|220|burrito||260|pieza|glox||1.5,2.5,446,125,96,2,19,0,13,0.1
rap|Taco dorado de res estilo tex-mex|249|15.5|15.3|13.9|2.1|220|p-dorados||100|pieza|lox|g|0.3,4.5,375,214,69,1.6,35,0,12,1.3
rap|Taco suave de pollo estilo tex-mex|220|17.5|18.9|7.9|1.3|220|tacobistec||110|pieza|glox||1.4,2.9,446,195,91,1.8,23,0,15,0.2
rap|Ensalada en tortilla con carne|179|7.5|16.5|9.3|2.9|220|p-ensalada|300|||lox|g|1.8,2.9,319,222,84,1.8,20,3.1,30,0.4
rap|Ensalada en tortilla con pollo|167|7.8|16.3|8|2.8|220|p-ensalada|300|||lox|g|1.8,2.3,315,220,82,1.6,20,3.1,31,0.1
rap|Pizza blanca de queso|285|12.4|27.6|13.7|1.1|220|pizza||100|rebanada|glx||3,5.2,521,135,272,1.9,24,0.1,73,0.3
rap|Pizza integral de queso|267|11.8|28.6|12.4|3.5|220|pizza||100|rebanada|glx||3.6,4.2,543,202,240,2.4,54,0.3,58,0.2
rap|Pizza sin gluten de queso|264|8.7|26.5|13.6|2.5|220|pizza||100|rebanada|lx|hs|3.2,4.4,485,120,259,1.6,16,0.3,58,0.2
rap|Pizza de masa gruesa con carne|278|13.3|26.6|13|1.8|220|pizza||140|rebanada|gklox||2.7,5.1,571,199,146,2.3,23,1,57,0.5
rap|Pizza con extra queso|268|12.1|31.7|10.3|2.2|220|pizza||110|rebanada|glx||3.5,4.9,549,169,216,2.4,24,1.3,77,0.5
rap|Pizza de base de coliflor|106|3.5|15.9|3.5|2.4|220|pizza||85|rebanada|lx|gh|1.8,1.2,318,,35,0.8,,0,,
rap|Bocadillos de pizza|345|9.2|53.4|10.5|1.3|220|nuggets||14|pieza|gklox|s|3.9,2.6,631,317,132,1.9,21,0,63,0.3
rap|Bolsita rellena de pepperoni|260|7.9|30.7|11.8|0.8|220|torta||127|pieza|gklox|hs|3.1,5.5,543,173,142,2,,,,
rap|Papas en gajos|197|1.9|18.4|13|1.6|220|papasfritas|150|||x||1.2,1.8,340,399,9,0.6,23,9.7,0,0
rap|Camote frito de restaurante|305|1.9|31.6|23.9|5.1|220|papasfritas|120|||x|g|11.5,6.3,267,364,46,0.7,23,6.3,386,0
rap|Pepinillos fritos|213|3.4|20.7|12.9|1.2|220|pepinillos|80|||gx|hl|0.8,2,620,84,45,1.6,11,0.8,6,0
rap|Camarones fritos de comida rápida|308|7.8|28|18.9|0.7|220|camaron|150|||ghmx|l|0.1,3.8,897,82,29,0.9,16,0,32,0.5
rap|Ensalada de col de comida rápida|153|1|14.9|9.9|1.9|220|col|100|||hx||12.2,1.6,203,129,30,0.2,8,14.6,28,0
rap|Sándwich de hot cake con salchicha|278|10.5|17|18.7|0.6|220|hotcakes||150|pieza|ghklox||6.3,5.6,505,174,76,1.2,13,0,96,0.6
rap|Biscuit con tocino y huevo|309|11.9|21.8|19.2|1.2|220|p-sandwich||140|pieza|ghklox||2,9,774,170,54,2.1,15,0,86,0.4
rap|Cuernito con huevo y salchicha|325|12.7|16.6|23|0.9|220|cuernito||160|pieza|ghklox||4.4,9.9,459,168,135,1.5,16,0.1,167,0.7
rap|Muffin inglés con salchicha|300|13.5|22.8|17.2|1.7|220|p-sandwich||115|pieza|gklox|s|2.5,7,615,183,237,2.4,22,0.9,55,0.6
mun|Pollo moo goo gai pan|69|7.1|4.9|2.4|1.4|220|p-fajitasp|250|||gosx|m|2,0.4,106,209,11,0.4,12,6.4,10,0
mun|Res Hunan|105|7.1|7.3|5.3|1.5|220|p-fajitas|250|||gosx||2.4,1,409,204,22,1.1,15,11.6,63,0.5
mun|Res kung pao|216|17.9|4.6|14.4|1|220|p-fajitas|250|||cgosx||1.4,3.2,175,225,16,1.6,29,11.7,15,0.9
mun|Camarones kung pao|173|13.9|5.3|10.7|1|220|p-fajitasp|250|||cgmsx||1.4,1.7,210,184,59,0.5,37,11.7,58,0.7
mun|Cerdo kung pao|219|16.9|4.6|14.8|1|220|p-fajitas|250|||cgkosx||1.4,3.2,183,313,22,0.8,33,12,16,0.4
mun|Camarones agridulces|172|5.9|16.2|9.2|0.6|220|p-guisorojo|250|||gmx|hs|8.4,1.3,347,136,33,0.7,16,12,20,0.3
mun|Fideos lo mein con res|129|9.7|16.2|2.8|1|220|fideo|250|||gosx|h|2.1,0.7,358,160,20,1.4,14,1.4,8,0.4
mun|Fideos lo mein con camarón|121|8.6|16.2|2.2|1|220|fideo|250|||gmsx|h|2.1,0.5,363,119,36,0.9,19,1.3,26,0.3
mun|Fideos lo mein con cerdo|138|9.5|16.2|3.8|1|220|fideo|250|||gkosx|h|2.1,1.1,357,168,20,1.1,17,1.5,8,0.1
mun|Pad thai vegetariano|165|5.8|16.3|9.2|1.8|220|fideo|250|||chsx|p|4.7,1.4,344,126,65,1.2,29,5.1,18,0.1
mun|Rollo primavera frito de pollo|266|7.6|27|14.1|2|220|p-dorados||90|pieza|gosx|h|5.1,2.1,449,215,44,1.7,22,5.7,42,0
mun|Rollo primavera frito de camarón|258|6.7|27.1|13.6|2|220|p-dorados||90|pieza|gmsx|h|5.1,2,440,202,49,1.7,22,5.7,48,0.1
mun|Rollo de sushi de verduras|93|1.8|17.7|1.5|1.4|220|sushi||30|pieza|x|js|1.2,0.2,361,71,6,0.2,7,1.7,5,0
mun|Sushi con cangrejo|95|3.9|18.6|0.3|0.8|220|sushi||35|pieza|mpx|ghs|3,0.1,474,37,6,0.2,18,0,0,0.2
mun|Sushi con huevo|119|7.3|10.3|5.2|0.4|220|sushi||40|pieza|hx|gps|0.7,1.7,338,75,27,0.9,8,0.3,95,0.4
mun|Sushi con anguila|126|7.6|13.4|4.2|0.6|220|sushi||35|pieza|px|gs|0.8,0.8,308,100,9,0.3,10,0.5,307,0.9
mun|Ramen con res|137|6.8|15.4|5.2|1|220|p-sopafideo|450|||gosx|hm|0.4,1.3,353,92,16,1.1,14,3.1,14,0.4
mun|Ramen con pescado|112|5.8|15.4|2.9|1|220|p-sopafideo|450|||gpsx|hm|0.4,0.4,359,94,15,0.8,14,3.1,15,0.3
mun|Pho vegetariano|37|1.4|5.9|0.9|0.5|220|p-sopafideo|450|||x|gs|0.6,0.1,357,53,26,0.3,7,5.5,22,0
mun|Congee con huevo|60|3.1|6.9|2.1|0.1|220|arroz|300|||hx|s|0.1,0.7,213,35,14,0.6,6,0,36,0.2
mun|Pan bao vegetariano|268|6.7|54.3|2.9|3.4|220|z-harina||80|pieza|gx|js|22,0.9,268,174,107,2.6,23,0.3,0,0
mun|Pan tostado de camarón|222|8.5|12|15.4|0.8|220|p-aguacatepan||30|pieza|ghmx|s|1.4,2.2,558,132,59,0.8,17,2.6,31,0.4
mun|Camarones en salsa de langosta|151|16.8|2.2|7.9|0|220|p-crema|250|||hkmosx|g|0.8,1.7,1031,114,100,1.6,25,2.6,10,0.6
mun|Tempura de pescado y verduras|177|4|4.5|16|1.1|220|nuggets|200|||ghpsx|m|1.6,2.4,22,180,35,0.5,15,17,68,0.2
mun|Curry de pescado con arroz|107|4|15.2|3.4|1|220|p-curry|300|||px|lmn|1.6,0.8,309,179,19,0.8,16,5.4,33,0.2
mun|Curry de lentejas con arroz|118|3.3|18.6|3.5|2.2|220|p-curry|300|||x|l|1.9,0.8,328,189,19,1.3,19,4.6,22,0
mun|Upma|87|2|13.8|2.6|1.3|220|cuscus|200|||gx|cln|1.6,0.4,98,111,96,4.1,10,11,11,0
mun|Papadam|371|25.6|59.9|3.3|18.6|220|tortilla||10|pieza|x||0,1.1,1745,1000,143,7.8,271,0,13,0
mun|Pan puri|409|6.8|39.2|24.9|3.5|220|tortillaharina||27|pieza|gx|l|0.2,3.3,170,134,16,2.5,43,0,0,0
mun|Sopa mulligatawny|48|1.7|7|1.7|1.8|220|p-curry|250|||ox|gl|2.3,0.4,259,187,14,0.6,14,7,34,0
mun|Sopa de matzá|73|3.1|10.7|2|0.9|220|p-caldillo|250|||ghox||1.1,0.5,264,88,19,0.6,8,1.4,79,0.1
mun|Pescado gefilte|82|10.4|8.7|0.4|0.4|220|p-tortitas||42|pieza|hpx|g|0.5,0.1,453,171,10,0.7,16,0.5,1,1.1
mun|Sopa de almejas Manhattan|35|2.5|5.3|0.5|0.8|220|caldo|250|||mox|g|1.2,0.1,249,164,14,0.5,11,4.6,35,1.3
mun|Gumbo sin arroz|83|8.5|4|3.7|0.9|220|p-guisorojo|250|||gkmox|p|1.8,0.8,433,186,28,0.6,15,4.9,11,0.2
mun|Camarones a la criolla|124|14.3|4.5|5.2|1|220|p-guisorojo|250|||mx|g|1.3,1.1,153,198,70,0.6,28,8.1,103,1
mun|Arroz cajún con carne|112|5.1|17.3|2.3|0.6|220|p-arrozfrito|250|||kox||0.9,0.4,316,85,15,1.8,9,5.4,208,1.1
mun|Camarones al ajillo con mantequilla|192|15.4|2.3|13|0.2|220|camaron|180|||mx|l|0.1,4.3,168,156,72,0.5,27,3.8,117,1
mun|Coctel de camarón americano|99|13.2|7.9|1.2|0.4|220|camaron|120|||mx|p|3,0.2,502,184,58,0.4,25,2.9,53,0.9
mun|Ostiones Rockefeller|134|7.6|9.4|7.5|1.9|220|ostion|120|||lmx|g|1.2,3.2,430,245,106,3.4,47,1.2,280,3.5
mun|Almejas casino|162|11.8|10.3|7.9|1|220|ostion|120|||gklmox||1.8,2.2,454,185,43,1.2,20,15.9,66,4
mun|Ravioles de espinaca y queso|150|6.6|20.8|4.5|1|220|pasta|200|||ghlx||0.3,2,528,185,75,1.9,31,4.4,113,0.2
mun|Ravioles de queso en crema|160|6.1|16.2|7.9|0.5|220|p-pastacrema|250|||ghlx||1.7,3.1,475,138,107,1.1,14,0.1,100,0.4
mun|Ravioles de queso con carne|137|6.4|14.3|6.1|0.8|220|p-bolonesa|250|||ghlox||1.4,2.5,598,176,64,1.4,15,1.9,62,0.3
mun|Tortellini de espinaca|188|8.9|21.4|7.4|0.9|220|pasta|200|||ghlx||0.2,2.5,201,134,82,2.1,22,2.1,110,0.4
mun|Canelones de queso|207|10.4|20.4|9.3|0.6|220|p-pastacrema|200|||ghlx||0.5,5,443,156,203,1.5,19,0,104,0.6
mun|Lasaña de carne con espinaca|207|13.3|13.8|10.8|1.1|220|p-bolonesa|250|||ghklox||2.2,5.4,412,209,262,1,26,1.3,98,0.6
mun|Lasaña de pollo con espinaca|201|13.5|13.8|10.1|1.1|220|p-bolonesa|250|||ghlox||2.2,5.1,381,208,262,0.9,27,1.3,101,0.5
mun|Pasta Alfredo con mariscos|145|5.9|2|12.5|0|220|p-pastacrema|150|||lmpx|g|0.7,7,541,98,73,0.5,10,0.5,125,1.9
mun|Antipasto|158|11.6|3.8|10.7|1.1|220|p-ensalada|150|||klopx||1.5,4.6,854,248,178,0.8,21,1.5,288,0.5
mun|Pan tostado con salsa de queso|165|7.5|6.3|12.3|0.1|220|p-molletes|180|||glx|hp|4.2,5.4,280,151,241,0.2,16,0.1,149,0.4
mun|Stroganoff vegetariano|167|7.7|11.8|10|2.6|220|p-pastacrema|250|||glsx|h|1.8,3.4,460,207,82,1.2,28,2.3,32,0.8
mun|Crepa china|207|4.1|45.4|0.4|0.7|220|tortillaharina||30|pieza|gx|j|0.1,0.1,5,62,17,2.3,15,0,0,0
mun|Arepa dominicana|267|5.7|30.5|14|2.4|220|p-tortitas||60|pieza|x|hl|3.2,9.1,399,202,82,2.3,28,0.8,62,0.2
mun|Pupusa de frijol|229|5.6|31.5|9|5.8|220|sope||120|pieza|x|l|1.3,2.2,305,305,51,1.5,54,0.1,10,0.3
mun|Pupusa de carne|232|11.5|23|10.4|2.6|220|sope||120|pieza|kox||1.4,3.2,426,255,49,1,38,0.1,10,0.3
mun|Bacalaítos fritos|281|14.4|36.1|8.6|1.2|220|p-tortitas||50|pieza|gpx||0.1,1.2,233,208,105,2.9,26,0,1,1.1
mun|Ensalada de pulpo|170|9.7|5.6|12|1|220|pulpo|180|||mx||2.1,1.9,129,297,44,3.3,24,8.9,38,9.7
mun|Guiso de res caribeño|115|10.9|2.5|6.6|0.5|220|p-guisorojo|250|||ox||0.6,2.5,305,188,14,1.1,12,2.8,53,1
mun|Guiso de cerdo caribeño|118|10.3|2.5|7.1|0.5|220|p-guisorojo|250|||kox||0.6,2.6,300,186,16,0.8,13,2.8,52,0.4
mun|Arroz guisado con habichuelas|138|3.7|23|3.2|1.5|220|p-arrozfrito|250|||kox||0.1,0.5,464,134,25,1.5,20,0,0,0
mun|Fufu|166|1.5|33.6|3|3.1|220|pure|200|||x||1.1,0.8,143,449,31,0.4,28,11.1,15,0
mun|Buñuelo de maíz|296|6.2|40.2|13.3|2.9|220|p-tortitas||22|pieza|ghx|l|3.8,2.6,813,256,100,2.5,40,0,0,0
mun|Frijoles con arroz y carne|162|7.5|23.5|4.2|4.4|220|p-arrozfrito|250|||kox||0.2,0.7,263,240,25,1.6,33,0.3,1,0.1
mun|Gyoza de cerdo|222|7.4|23.5|9.9|1.2|220|p-dorados||20|pieza|gkosx|j|3.7,3.1,432,173,25,1.8,,4.4,,
mun|Dolmades de carne|228|8.2|11.3|17|3.1|220|p-ensalada||40|pieza|ox|l|2.5,3.7,420,225,98,1.9,36,9.7,337,0.5
mun|Col rellena de carne y arroz|114|8.3|8.8|5.1|1.3|220|col|250|||ox|g|3.5,1.9,338,253,28,1.1,16,13.4,19,0.8
mun|Labneh con aceite de oliva|286|17.9|0|21.4|0|220|yogur|40|||lx||0,14.3,1893,,500,1.3,,0,,
ave|Pechuga de pollo en crudo|120|22.5|0|2.6|0|130|pechuga|150|||wx||0,0.6,45,334,5,0.4,28,0,9,0.2
ave|Muslo de pollo en crudo sin piel|121|19.7|0|4.1|0|80|muslo|150|||wx||0,1,95,242,7,0.8,23,0,7,0.6
ave|Pierna de pollo en crudo sin piel|116|19.4|0|3.7|0|70|pierna|150|||wx||0,0.9,110,239,9,0.7,21,0,5,0.4
ave|Alitas de pollo en crudo|168|18.4|0|10.6|0|80|alitas|150|||wx||,,84,194,13.6,0.5,16.5,,,
ave|Molida de pollo en crudo|143|17.4|0|8.1|0|110|molidapollo|150|||wx||0,2.3,60,522,6,0.8,21,0,0,0.6
ave|Pechuga de pavo en crudo|114|23.7|0.1|1.5|0|150|pavo|150|||wx||0.1,0.3,113,242,11,0.7,28,0,6,0.6
ave|Molida de pavo en crudo|150|18.7|0|8.3|0|140|molidapollo|150|||wx||0,2.2,69,213,21,1.2,21,0,22,1.2
ave|Pato en crudo sin piel|135|18.3|0.9|6|0|260|muslo|150|||wx||0,2.3,74,271,11,2.4,19,5.8,24,0.4
res|Bistec de res en crudo|140|22|0.2|5.7|0|190|bistec|150|||wx||,,43,349,3.7,2.2,22,,,
res|Rib eye en crudo|260|18.7|0|20|0|380|bistec|200|||wx||,8,43,288,4.2,1.6,16.7,,,
res|Filete de res en crudo|143|21.1|0.2|6.5|0|420|filetered|150|||wx||,,45,345,4.1,2.5,22,,,
res|Arrachera en crudo|170|20.1|0|9.4|0|300|arrachera|150|||wx||,3.6,51,332,3.8,1.8,18.9,,,
res|Molida de res 95/5 en crudo|137|21.4|0|5|0|210|molidares|150|||wx||0,2.2,66,346,9,2.4,22,0,4,2.2
res|Molida de res 90/10 en crudo|176|20|0|10|0|190|molidares|150|||wx||0,3.9,66,321,12,2.2,20,0,4,2.2
res|Molida de res 80/20 en crudo|254|17.2|0|20|0|150|molidares|150|||wx||0,7.6,66,270,18,1.9,17,0,4,2.1
res|Lomo de cerdo en crudo|125|21.6|0|3.9|0|130|lomo|150|||kwx||,0.9,41,397,4.5,0.9,25,,,
res|Chuleta de cerdo en crudo|138|22.8|0|5.5|0|110|chuleta|150|||kwx||,,39,366,4.1,0.4,23,,,
res|Molida de cerdo en crudo|263|16.9|0|21.2|0|100|molidacerdo|150|||kwx||,7.9,56,287,14,0.9,19,0.7,2,0.7
res|Tocino en crudo|393|13.7|0|37.1|0|180|tocino||28|rebanada|kwx|gs|0.3,12.6,751,201,6,0.4,13,0,11,0.5
res|Cordero molido en crudo|282|16.6|0|23.4|0|260|molidares|150|||wx||0,10.2,59,222,16,1.6,21,0,0,2.3
mar|Salmón en crudo|208|20.4|0|13.4|0|320|salmon|150|||pwx||0,3,59,363,9,0.3,27,3.9,58,3.2
mar|Tilapia en crudo|96|20.1|0|1.7|0|110|blanco|150|||pwx||0,0.6,52,302,10,0.6,27,0,0,1.6
mar|Bacalao en crudo|82|17.8|0|0.7|0|260|blanco|150|||pwx||0,0.1,54,413,16,0.4,32,1,12,0.9
mar|Atún en crudo|109|24.4|0|0.5|0|320|atunfresco|150|||pwx||0,0.2,45,441,4,0.8,35,0,18,2.1
mar|Huachinango en crudo|100|20.5|0|1.3|0|220|blanco|150|||pwx||0,0.3,64,417,32,0.2,32,1.6,32,3
mar|Trucha en crudo|141|19.9|0|6.2|0|180|trucha|150|||pwx||0,1.4,51,377,25,0.3,25,2.9,84,4.3
mar|Lenguado en crudo|70|12.4|0|1.9|0|200|blanco|150|||pwx||0,0.4,296,160,21,0.2,18,0,10,1.1
mar|Camarón en crudo|85|20.1|0|0.5|0|220|camaron|150|||mwx||,0.1,119,264,64,0.5,35,,,
mar|Pulpo en crudo|82|14.9|2.2|1|0|240|pulpo|150|||mwx||0,0.2,230,350,53,5.3,30,5,45,20
mar|Calamar en crudo|92|15.6|3.1|1.4|0|160|calamar|150|||mwx||0,0.4,44,246,32,0.7,33,4.7,10,1.3
cer|Arroz blanco en crudo|370|7|80.3|1|0.1|32|arroz|60|||wx||,,0.5,82,4.5,0.1,27,,,
cer|Arroz integral en crudo|368|7.3|76.7|3.3|3|45|arrozintegral|60|||wx||,,0,250,8.1,1.2,115,,,
cer|Arroz basmati en crudo|349|9.3|76.7|1.2|0|70|arroz|60|||wx||0,0,0,81,0,4.2,,0,,
cer|Pasta en seco|371|13|74.7|1.5|3.2|45|pasta|60|||gwx||2.7,0.3,6,223,21,3.3,53,0,0,0
cer|Pasta integral en seco|357|12.5|73.2|2.7|8.9|60|pastaintegral|60|||gwx||2.7,0.4,6,375,29,3.3,120,0,0,0
cer|Fideos de arroz en seco|364|6|80.2|0.6|1.6|90|fideo|60|||wx||0.1,0.2,182,30,18,0.7,12,0,0,0
cer|Fideos de huevo en seco|384|14.2|71.3|4.4|3.3|70|fideo|60|||ghwx||1.9,1.2,21,244,35,4,58,0,17,0.3
cer|Quinoa en crudo|368|14.1|64.2|6.1|7|120|quinoa|50|||wx||,0.7,5,563,47,4.6,197,,1,0
cer|Cuscús en seco|376|12.8|77.4|0.6|5|90|cuscus|50|||gwx||,0.1,10,166,24,1.1,44,0,0,0
cer|Trigo bulgur en seco|342|12.3|75.9|1.3|12.5|60|bulgur|50|||gwx||0.4,0.2,17,410,35,2.5,164,0,0,0
cer|Cebada perla en crudo|352|9.9|77.7|1.2|15.6|50|bulgur|50|||gwx||0.8,0.2,9,280,29,2.5,79,0,1,0
cer|Papa en crudo|77|2.1|17.5|0.1|2.1|28|papa|200|||wx||0.8,0,6,425,12,0.8,23,19.7,0,0
cer|Camote en crudo|86|1.6|20.1|0.1|3|30|camote|200|||wx||4.2,0,55,337,30,0.6,25,2.4,709,0
cer|Yuca en crudo|160|1.4|38.1|0.3|1.8|35|yuca|200|||wx||1.7,0.1,14,271,16,0.3,21,21,1,0
cer|Plátano macho en crudo|122|1.3|31.9|0.4|1.7|30|machoplatano|180|||wx||17.5,0,4,487,3,0.6,36,18.4,56,0
leg|Frijol negro en crudo|341|21.6|62.4|1.4|15.5|40|frijolnegro|50|||wx||2.1,0.4,5,1483,123,5,171,0,0,0
leg|Frijol pinto en crudo|347|21.4|62.6|1.2|15.5|38|pinto|50|||wx||2.1,0.2,12,1393,113,5.1,176,6.3,0,0
leg|Alubia en crudo|333|23.4|60.3|0.9|15.2|50|alubia|50|||wx||2.1,0.2,16,1795,240,10.4,190,0,0,0
leg|Lenteja en crudo|352|24.6|63.4|1.1|10.7|40|lenteja|50|||wx||2,0.2,6,677,35,6.5,47,4.5,2,0
leg|Lenteja roja en crudo|358|23.9|63.1|2.2|10.8|90|lenteja|50|||wx||,0.4,7,668,48,7.4,59,1.7,3,0
leg|Garbanzo en crudo|378|20.5|63|6|12.2|55|garbanzo|50|||wx||10.7,0.6,24,718,57,4.3,79,4,3,0
leg|Haba seca|341|26.1|58.3|1.5|25|55|haba|50|||wx||5.7,0.3,13,1062,103,6.7,192,1.4,3,0
leg|Soya texturizada en seco|366|51.1|32.9|3.3|17.5|70|soya|25|||swx|g|16.4,0.1,2,2480,338,7.3,313,0,2,0
leg|Frijol adzuki en crudo|329|19.9|62.9|0.5|12.7|120|frijolbayo|50|||wx||,0.2,5,1254,66,5,127,0,1,0
leg|Frijol mungo en crudo|347|23.9|62.6|1.2|16.3|80|chicharo|50|||wx||6.6,0.3,15,1246,132,6.7,189,4.8,6,0
leg|Frijol rojo en crudo|337|22.5|61.3|1.1|15.2|50|frijolbayo|50|||wx||2.1,0.2,12,1359,83,6.7,138,4.5,0,0
mar|Cazón en crudo|130|21|0|4.5|0|150|blanco|150|||pwx||0,0.9,79,160,34,0.8,49,0,70,1.5
mar|Abulón en crudo|105|17.1|6|0.8|0|1300|calamar|100|||mwx||0,0.1,301,250,31,3.2,48,2,2,0.7
mrc|Oreo|483|3.5|72.4|20.7|0|230|chocolate||11.3|galleta|gsx|l|45,6.9,310,121,35,3.3,,0,,
mrc|Oreo Golden|517|3.5|72.4|24.1|0|230|marias||11.3|galleta|gsx|l|41,6.9,276,34,0,1.7,,,,
mrc|Oreo Double Stuf|483|3.5|72.4|24.1|3.4|230|chocolate||14.5|galleta|gsx|l|45,6.9,310,121,36,3.2,,0,,
mrc|Chips Ahoy|485|3|66.7|24.2|0|230|galletaavena||11|galleta|gsx|ln|33,7.6,333,130,15,3.3,,,,
mrc|Nutella|541|5.4|62.2|32.4|2.7|230|cremaavellana||18.5|cucharada|lnsx|c|57,10.8,41,,108,1.9,,0,,
mrc|Nido leche en polvo|533|26.7|43.3|26.7|0|230|lechepolvo||30|porción|lx|s|43,20,367,800,900,10,,43,500,2.3
mrc|Nutter Butter|480|8|64|20|0|230|galletaavena||12.5|galleta|cgsx|l|32,8,360,140,0,2.9,,0,,
mrc|Ritz|433|6.7|70|15|0|230|galletasalada||3.3|galleta|gsx|l|6.7,0,700,967,200,1.7,,,,
mrc|Triscuit|429|10.7|71.4|12.5|10.7|230|galletasalada||4.7|galleta|gx|s|0,0,571,429,36,5,,,,
mrc|Goldfish de queso cheddar|467|10|66.7|16.7|3.3|230|galletasalada|30|||glx|s|0,3.3,833,167,133,4.3,,,,
mrc|Cheez-It|511|11.5|57|26.4|1.9|230|galletasalada|30|||glsx||0.5,5.9,766,111,135,3.9,19,0,,0
mrc|belVita|460|8|72|16|6|230|galletaavena||12.5|galleta|gsx|ln|22,1,440,190,33,3.6,,0.2,,
mrc|Galletas Biscoff|480|4|72|20|0|230|galletaavena||7.8|galleta|gsx||40,8,380,0,0,0,,,,
mrc|Crema Biscoff|533|3.3|66.7|26.7|0|230|cremacacahuate||15|cucharada|gsx||33,15,333,67,20,0,,,,
mrc|Pocky de chocolate y coco|569|8.1|56.9|32.5|0|230|chocolate|25|||glx|cns|20,20,163,,0,0,,0,,
mrc|Emperador|471|5.9|70.6|17.7|2.9|230|marias||11.3|galleta|gsx|l|35,10.3,441,,0,4.2,,0,,0
mrc|Maravillas Gamesa|464|7.1|75|14.3|3.6|230|marias||7|galleta|gx|ls|25,7.1,571,,0,2.6,,0,,
mrc|Gansito|400|4|60|18|2|230|chocolate||50|pieza|ghlsx|cn|48,12,180,,40,2.2,,,,
mrc|Pingüinos galleta rellena|500|5|65|25|5|230|chocolate||10|galleta|gsx|hln|40,15,100,290,120,5,,,,
mrc|Takis Fuego|500|7.1|57.1|28.6|7.1|230|totopos|28|||x|gls|0,8.9,1393,,143,1.3,,0,,
mrc|Doritos Nacho|535|6.3|62.9|25.2|3.1|230|totopos|28|||lx|gs|3.1,3.1,692,,63,1.1,,0,,
mrc|Doritos Cool Ranch|536|7.1|64.3|28.6|7.1|230|totopos|28|||lx|gs|3.6,3.6,643,,71,0,57,0,,
mrc|Cheetos Crunchy con jalapeño|571|7.1|46.4|35.7|3.6|230|totopos|28|||lx|gs|3.6,5.4,1036,,71,1.3,,0,,
mrc|Fritos|571|7.1|57.1|35.7|3.6|230|totopos|28|||x|s|0,5.4,571,,71,0,57,0,,
mrc|Papas Lay's clásicas|571|7.1|53.6|35.7|3.6|230|papasbolsa|28|||x|s|3.6,5.4,607,1250,0,1.3,57,21,,
mrc|Ruffles con chile|571|7.1|53.6|35.7|3.6|230|papasbolsa|28|||x|gls|3.6,5.4,679,1143,0,1.3,,21,,
mrc|Pringles original|531|4.3|56.5|32.3|2.5|230|papasbolsa|28|||gx|ls|1.3,8.9,541,422,10,0.6,25,28,,0
mrc|Pringles crema y cebolla|524|4.4|57.2|31|2.5|230|papasbolsa|28|||glx|s|2.8,8.7,579,409,30,0.6,24,13,,0
mrc|Pringles queso cheddar|529|4.4|55.7|32.2|2.4|230|papasbolsa|28|||glx|s|3.1,9.4,654,399,43,0.6,24,13,,0
mrc|Tostitos|500|7.1|67.9|25|3.6|230|totopos|28|||x|s|0,3.6,429,,71,0,57,0,,
mrc|SunChips Garden Salsa|500|7.1|67.9|21.4|7.1|230|totopos|28|||gx|ls|7.1,1.8,500,321,36,2.1,,,,
mrc|Bugles|563|4.7|56.3|37.6|0|230|totopos|28|||x|gls|4.7,2.4,704,,0,0,,0,,
mrc|Funyuns|500|7.1|67.9|25|3.6|230|totopos|28|||lx|gs|3.6,3.6,1000,,0,2.6,,0,,
mrc|Chex Mix|419|6.5|67.7|16.1|3.2|230|galletasalada|30|||gsx|ln|9.7,3.2,871,,,1.2,,,,
mrc|SkinnyPop|536|7.1|53.6|35.7|10.7|230|palomitas|28|||x||0,3.6,268,,0,2.6,,0,,
mrc|Planters cacahuate con sal|607|25|17.9|50|7.1|230|cacahuate|28|||cx|n|3.6,7.1,339,714,71,5.1,143,0,,
mrc|Snickers|486|5.7|65.7|22.9|2.9|230|chocolate||50|barra|chlsx|g|51,12.9,214,,57,1,,,,
mrc|Twix|500|4.6|68.2|22.7|0|230|chocolate||25|barra|glsx|cn|50,13.6,205,,91,0,,0,,
mrc|Milky Way|471|2.9|70.6|17.7|0|230|chocolate||52|barra|hlsx|cgn|62,13.2,132,,59,1.1,,,,
mrc|Kit Kat|518|6.5|64.6|26|1|230|chocolate||42|barra|glsx|cn|49,18,54,231,125,1,37,0,24,0.6
mrc|Reese's|529|8.8|58.8|29.4|2.9|230|chocolate||21|pieza|clsx|n|56,11.8,309,,59,1.1,,0,,
mrc|Hershey's con leche|512|7|60.5|30.2|2.3|230|chocolate||43|barra|lsx|cn|58,18.6,81,372,209,3.7,58,2.3,,0.7
mrc|Hershey's Kisses|500|6.3|59.4|28.1|3.1|230|chocolate||4.6|pieza|lsx|cn|56,18.8,78,328,188,3.4,,,,
mrc|Hershey's Cookies'n'Creme|526|7.9|60.5|26.3|0|230|chocolate||43|barra|glsx|cn|45,15.8,211,,211,0,,0,,
mrc|Butterfinger|463|5.6|72.2|18.5|1.9|230|chocolate||54|barra|clsx|g|44,9.3,185,,0,0.7,,0,,
mrc|Ferrero Rocher|605|7.9|47.4|42.1|2.6|230|chocolate||12.5|pieza|glnsx|c|39,13.2,66,,105,1.9,,0,,
mrc|Kinder Bueno|567|9.3|51.2|37.2|4.7|230|chocolate||21.5|barra|glnsx|c|42,18.6,107,,,,,,,
mrc|Kinder Chocolate|568|8.8|53.6|35.2|0.8|230|chocolate||12.5|barra|lsx|gn|53,22,120,,,,,,,
mrc|Toblerone|528|5.6|61.2|28.4|0|230|chocolate|25|||hlnx|cs|60,16.8,48,,,,,,,
mrc|Lindt Lindor|611|5.6|44.4|47.2|2.8|230|chocolate||12|pieza|lx|gns|39,33,97,,167,1,,0,,
mrc|Milka con Oreo|559|5.4|55.6|34.5|1.5|230|chocolate|33|||glsx|n|48,19.2,601,,,,,,,
mrc|Dove con leche|550|5|60|32.5|2.5|230|chocolate|40|||lsx|cn|58,20,75,,150,0.9,,3,,
mrc|3 Musketeers|436|2.6|77.8|12.8|1.5|230|chocolate||54|barra|hlsx|cgn|67,8.6,194,133,54,0.7,29,0.2,20,0.2
mrc|Reese's Pieces|497|12.5|59.9|24.8|3|230|cacahuate|40|||clsx|g|53,16.4,194,359,69,0.5,88,0,0,0.1
mrc|Rolo|474|5.1|68|20.9|0.9|230|chocolate||6|pieza|lsx|n|64,14.5,188,188,145,0.4,0,0.9,33,0.3
mrc|After Eight|432|1.7|79.5|11.9|2.4|230|chocolate||8|pieza|lx|ns|67,8.3,1,,13,0.6,,0,0,
mrc|Skittles|400|0|90|5|0|230|ate|40|||x||72,3.8,25,,0,0,,0,,
mrc|Starburst|400|0|80|7.5|0|230|ate||5|pieza|ox||52,7.5,0,,0,0,,52,,
mrc|Haribo ositos|325|7.5|77.5|0|0|230|gelatina|40|||ox|g|50,,25,,,,,,,
mrc|Sour Patch Kids|350|0|85|0|0|230|ate|40|||x||72,0,38,,0,0,,0,,
mrc|Jolly Rancher|389|0|94.4|0|0|230|ate||6|pieza|x|s|61,,56,,,,,,,
mrc|Werther's Original|421|2.6|86.8|6.6|0|230|cajeta||6|pieza|lx|s|42,4,211,,105,0.9,,0,,
mrc|Mentos|333|0|100|0|0|230|mazapan||2.7|pieza|x||67,,0,,,,,,,
mrc|Twizzlers|333|2.2|77.8|1.1|0|230|ate||11|pieza|gsx||40,0,467,,0,0.8,,0,,
mrc|Pulparindo|429|0|92.9|0|0|230|tamarindo||14|pieza|x||86,0,929,,0,0,,8.6,,
mrc|Duvalin|533|0|66.7|30|0|230|cremaavellana||15|pieza|lsx|cn|60,13.3,67,,0,2.4,,0,,
mrc|Zucaritas|364|4.3|88.4|0.3|2.9|230|hojuelas|40|||dx|g|33,0,508,104,4,19.5,,,,1.3
mrc|Froot Loops|398|5.3|84.3|3.7|2.3|230|hojuelas|30|||dgx||39,1,360,,,10,,,,
mrc|Special K|388|19.3|68|2.5|6|230|hojuelas|40|||dglx|s|14,0.8,330,,500,7.5,,,,
mrc|Raisin Bran|318|7.7|78.3|1.9|12|230|salvado|59|||dgx||30,0.4,357,653,39,7.6,142,1,,2.5
mrc|Rice Krispies|387|6.6|89.4|0.6|0.7|230|amaranto|40|||dx|g|10.8,0.2,502,90,10,28,,,,1.8
mrc|Choco Krispis|391|4.6|88.3|2.6|1.2|230|cacao|40|||dx|gls|38,2.1,387,171,10,14.5,35,48,,4.8
mrc|Krave|407|6.9|76.4|11.5|8.5|230|cacao|31|||dgsx|l|36,2.5,311,243,56,13.3,35,1,,0.1
mrc|Corn Flakes|362|6.1|84.7|0.4|3.3|230|hojuelas|42|||dx|g|10,0.1,719,147,6,29,,,,1.7
mrc|Cheerios|359|12.8|74.4|6.4|10.3|230|avena|39|||dx|g|5.1,1.3,487,641,333,32,154,15.4,231,3.1
mrc|Cheerios de miel|393|7.1|78.6|5.4|7.1|230|avena|37|||denx|g|32,0,571,411,357,16.1,86,21,,5.4
mrc|Cinnamon Toast Crunch|419|3.2|80.7|9.7|6.5|230|hojuelas|41|||dgsx||29,1.6,581,177,323,14.5,52,19.4,,4.8
mrc|Lucky Charms|390|8|83|4|6|230|hojuelas|36|||dox|g|33,0,640,220,360,10,83,12.5,188,3.1
mrc|Trix|410|5.1|84.6|5.1|2.6|230|hojuelas|39|||dx|g|31,0,462,0,333,9.2,41,15.4,231,3.1
mrc|Cocoa Puffs|385|5.5|86.1|5.2|5.7|230|cacao|36|||dx|g|33,0.8,361,278,361,10,,12,180,3
mrc|Reese's Puffs|414|6.9|75.9|10.3|3.4|230|cacao|39|||cdx|gs|31,1.7,552,241,345,15.5,55,21,,5.2
mrc|Fiber One|217|6.9|82.5|2|45.2|230|salvado|40|||dgx|s|1.3,0.3,362,412,325,9,,15,,3
mrc|Cap'n Crunch|407|3.7|85.2|5.6|3.7|230|hojuelas|38|||dx|gs|44,3.7,815,185,0,16.7,,0,,
mrc|Life de Quaker|375|9.4|78.1|4.7|6.2|230|hojuelas|42|||dgx|s|18.8,0,500,281,312,28,,0,,
mrc|Honey Bunches of Oats|400|6.7|83.3|5|6.7|230|granola|41|||degnx|ls|20,0,450,183,0,36,53,0,,5
mrc|Avena Quaker|375|12.5|67.5|7.5|10|230|avena|40|||dx|g|2.5,1.2,0,375,50,3.8,100,,,
mrc|Quaker Chewy de caramelo y manzana|390|5|76.4|8.5|4.3|230|barragranola||24|barra|dgx|clns|33,2.5,308,,353,1.8,,2.2,,
mrc|Granola Nature Valley avena y miel|467|8.2|69.6|17.4|5.7|230|granola|42|||dsx|cgn|26,1.8,356,209,35,2.4,,,,
mrc|Granola Nature Valley con proteína|419|20|63.1|11.2|6|230|granola|60|||delsx|cgn|24,1.4,255,230,88,4.8,,,,
mrc|Clif Bar de brownie|368|13.2|66.2|7.4|7.4|230|barragranola||68|barra|dsx|cgln|32,2.2,250,397,294,4,147,8.8,,0.9
mrc|Kind de fruta y nuez|500|15|42.5|32.5|7.5|230|barragranola||40|barra|censx|j|22,3.8,25,475,100,2.7,150,3,,
mrc|Lärabar de zanahoria|422|6.7|71.1|17.8|8.9|230|barragranola||45|barra|nx|cs|53,4.4,33,756,89,1.6,89,2.7,,
mrc|RXBAR|404|23.1|46.2|17.3|9.6|230|barragranola||52|barra|hnx|c|25,3.9,462,942,96,3.9,,,,
mrc|ONE Bar|367|36.7|38.3|11.7|16.7|230|barragranola||60|barra|clsx|hn|1.7,8.3,250,142,167,0.6,,0,,
mrc|Pure Protein|380|40|34|10|2|230|barragranola||50|barra|closx|gn|6,8,240,200,200,1.4,,0,,
mrc|thinkThin de brownie|383|33.3|38.3|13.3|1.7|230|barragranola||60|barra|lsx|cgn|0,5,350,,167,3,,0,,
mrc|Nutri-Grain|362|4.1|68.5|9.4|4|230|barragranola||37|barra|dglx|s|34,1.6,324,240,351,4.9,,,,0.6
mrc|Pop-Tarts de fresa|398|4.2|71.6|10.6|1.4|230|galletaavena||48|pieza|gosx|l|26,3.4,358,59,12,3.5,7,0,,0
mrc|Pop-Tarts de chocolate|382|4.8|71.1|9.1|2|230|chocolate||48|pieza|glosx||36,3.1,438,182,192,3.5,25,0,,0
mrc|Eggo waffles|257|5.7|38.6|8.6|1.4|230|hotcakes||35|pieza|dghlsx||2.9,2.1,429,71,371,5.1,,,,0.9
mrc|Premier Protein|39|7.3|1.2|0.7|0.5|28|lechechocolate|325|||dlsx||0.5,0.2,99,92,145,1.1,29,3.6,,0.4
mrc|Muscle Milk listo para tomar|48|6.1|3.6|1.2|0.3|28|lechechocolate|330|||dlsx||3,0.3,39,133,136,0.3,10,0,,
mrc|Muscle Milk en polvo|396|60.4|22.6|6.6|0|230|proteina||35|medida|dlsx||3.8,2.8,217,642,755,6.8,151,23,,2.3
mrc|Gold Standard listo para tomar|43|7.4|1.2|0.9|0.3|28|lechechocolate|325|||dlx|s|0.3,0.1,65,123,120,0.9,26,5.5,,0.1
mrc|Isopure|344|82|0|1.6|0|230|proteina||31|medida|dlx|s|0,0.8,557,1230,984,1.8,328,49,,4.9
mrc|Core Power de vainilla|71|7.7|7.7|1|0|28|leche|340|||dlx||7.7,0.6,35,100,206,,,,,
mrc|Chobani griego natural|53|9.7|4|0|0|230|yogur|150|||dlx||2.6,0,37,141,110,0,,0,,
mrc|Fage 2%|75|10.1|4|2|0|230|yogur|170|||dlx||4,1.3,33,,110,0,,0,,
mrc|Oikos natural 0%|60|10.7|4|0|0|230|yogur|150|||dlx||4,0,33,125,130,0,,,,
mrc|Oikos vainilla|71|9.4|8.2|0|0|230|yogur|170|||dlx||7.7,0,32,100,106,0,,,,
mrc|Yoplait de fruta|88|3.5|15.3|1.2|0|230|yogur|170|||dlox||11.2,0.6,62,,118,0,,0,,
mrc|Activia para beber|82|2.9|13.5|1.5|0|28|yogurbebible|207|||dlx||12.6,1,36,101,97,0,,0,,
mrc|Danimals|58|2.4|11.1|0.7|0|28|yogurbebible|93|||dlx||10.6,0.5,41,111,121,0,,0,,
mrc|Yakult|62|1.3|15|0|0|28|yogurbebible||80|frasco|dlx||12.5,0,19,62,50,0,,,,
mrc|Lala leche entera|62|3.3|4.6|3.3|0|28|leche|240|||dlx||4.6,2.1,48,,125,0,,1,,
mrc|Lala yogur bebible|81|5.1|13.1|0.8|1.5|28|yogurbebible|198|||dlx||9.1,0.2,48,157,152,0,,1.8,,0.3
mrc|Lala yogur de durazno|88|3.5|17.7|0.9|0|230|yogur|170|||dlox||12.9,0.6,56,182,118,0,,1.4,,
mrc|Philadelphia original|357|7.1|3.6|32.1|0|230|quesocrema||15|cucharada|dlx||3.6,21,375,,71,0,,0,,
mrc|Philadelphia untable|258|6.5|6.5|22.6|0|230|quesocrema||15|cucharada|dlx||3.2,14.5,403,,129,0,,0,,
mrc|Babybel|333|23.8|0|28.6|0|230|manchego||21|pieza|dlx||0,19.1,762,,714,0,,0,,
mrc|Kraft Singles|316|15.8|10.5|21.1|0|230|amarillo||19|rebanada|dlx|s|5.3,13.2,1053,,1053,0,,0,,
mrc|Velveeta|250|14.3|10.7|14.3|0|230|amarillo|28|||lx||7.1,5.4,1393,0,786,0,,,,
mrc|Almond Breeze sin azúcar|12|0.4|0.4|1|0.4|28|lechealmendra|240|||dnx||0,0,71,67,188,0.3,7,0,,
mrc|Silk almendra original|25|0.4|3.3|1|0|28|lechealmendra|240|||dnx|s|2.9,0,62,0,196,0.2,6,,62,
mrc|Silk soya natural|41|2.9|3.3|1.7|0.4|28|soya|240|||dsx||2.5,0.2,49,123,123,0.4,16,0,,1.2
mrc|Silk avena|50|0.4|7.5|2.1|0|28|bebidaavena|240|||dx|gs|2.9,0.2,46,92,192,0.3,,,75,0.9
mrc|La Lechera dulce de leche|316|5.3|55.3|7.9|0|230|cajeta||19|cucharada|lx||55,5.3,158,0,289,0,,,,
mrc|Carnation evaporada|133|6.7|10|6.7|0|230|evaporada||15|cucharada|lx||10,5,100,333,200,0,,,,
mrc|Chocolate Abuelita en polvo|400|5|85|5|5|230|cacao||20|porción|x|lns|75,2.5,0,350,600,6.5,,,,
mrc|Swiss Miss|429|5.7|82.9|8.6|5.7|230|cacao||35|sobre|lx|s|60,7.1,400,1029,57,3.1,,0,,
mrc|International Delight para café|233|0|40|10|0|230|crema||15|cucharada|x|ls|40,6.7,0,,0,0,,0,,
mrc|Ben & Jerry's vainilla|234|3.7|19.6|15|0|230|helado|107|||hlx|cgns|18.7,9.3,47,,140,0,,0,,
mrc|Ben & Jerry's Half Baked|257|3.8|31.4|13.3|1|230|helado|105|||ghlsx|cn|26,7.6,62,,95,1.4,,0,,
mrc|Breyers vainilla|197|3|21.2|10.6|0|230|helado|66|||lx|cgns|21,6.1,53,,121,0,,0,,
mrc|Breyers chocolate|212|3|25.8|10.6|1.5|230|helado|66|||lx|cgns|24,6.8,83,,91,0.6,,0,,
mrc|Talenti tiramisú|240|5|28|13|0|230|helado|100|||ghlx|ns|27,7,60,,150,0.4,,0,,
mrc|Talenti sorbete de mango|130|1|33|0|1|230|mango|100|||x|ln|32,0,0,,0,0,,12,,
mrc|Coca-Cola|39|0|11|0|0|28|cola|355|||x||11,,13,,,,,,,
mrc|Coca-Cola sin azúcar|0|0|0|0|0|28|colalight|355|||x||0,0,11,17,,0,,0,,
mrc|Pepsi|42|0|11.6|0|0|28|cola|355|||x||11.6,,8,,,,,,,
mrc|Fanta de naranja|45|0|12.6|0|0|28|jugo|355|||x||12.6,,16,,,,,,,
mrc|7Up|39|0|9.9|0|0|28|agave|355|||x||9.9,,11,,,,,,,
mrc|Dr Pepper|42|0|11.3|0|0|28|cola|355|||x||11.3,,15,,,,,,,
mrc|Mountain Dew|48|0|13|0|0|28|agave|355|||x||13,,18,,,,,,,
mrc|Canada Dry Ginger Ale|39|0|10.1|0|0|28|agave|355|||x||9.9,,14,,,,,,,
mrc|A&W Root Beer|48|0|12.9|0|0|28|cola|355|||x||12.5,,22,,,,,,,
mrc|Squirt|41|0|10.9|0|0|28|agave|355|||x||10.9,,14,,,,,,,
mrc|Jarritos de mandarina|50|0|12.1|0|0|28|jugo|370|||x||12.1,,19,,,,,,,
mrc|Topo Chico|0|0|0|0|0|28|aguacoco|355|||x||,,6,,8,0,,0,,
mrc|Red Bull|45|0.3|11.3|0|0|28|deportiva|250|||x||10.7,,28,,,,,0.3,,2
mrc|Monster|42|0|10|0|0|28|deportiva|473|||x||9.6,,17,,,,,,,2.5
mrc|Rockstar|50|0|12.1|0|0|28|deportiva|473|||x||12.1,,71,,,,,,,2.5
mrc|Gatorade|22|0|5.8|0|0|28|deportiva|500|||x||5.8,0,83,39,0,0,0,0,,
mrc|Gatorade bajo en calorías|8|0|2|0|0|28|deportiva|500|||x||2,,45,12,,,,,,
mrc|Powerade|22|0|5.8|0|0|28|deportiva|500|||x||5.8,,42,10,,,,,,0.6
mrc|BodyArmor|30|0|7.6|0|0|28|deportiva|473|||x||7.6,,6,127,,,14,12.7,,2.5
mrc|Pedialyte|11|0|2.8|0|0|28|deportiva|360|||x||2.5,,103,78,,,,,,
mrc|AriZona té verde|29|0|7.5|0|0|28|te|680|||ex||7.1,0,4,,0,0,,25,,
mrc|AriZona té con limón|38|0|10.4|0|0|28|te|680|||x||10,0,4,,0,0,,25,,
mrc|Pure Leaf de durazno|18|0|4.7|0|0|28|te|547|||x||4.7,,0,,,,,,,
mrc|Frappuccino embotellado|71|2.2|12.9|1.1|0|28|cafeleche|405|||lx||11.2,0.7,39,,85,0.1,,0,,
mrc|Nescafé con crema y azúcar|471|0|70.6|17.7|0|230|cafe||17|sobre|lx|s|47,17.6,324,,,,,,,
mrc|Tropicana de naranja|46|0.8|10.8|0|0|28|jugo|240|||dx||9.2,0,0,188,42,,10,30,,
mrc|Minute Maid limonada|45|0|12.4|0|0|28|limon|240|||x||11.9,,8,,56,,,34,,
mrc|V8|18|0.9|3.8|0|0.6|28|jamaica|240|||x||2.9,0,271,197,12,0.2,,30,,
mrc|Ocean Spray arándano y manzana|54|0|13.3|0|0|28|jamaica|240|||x||13.3,,33,6,,,,25,,
mrc|Jumex de durazno|50|0|12.5|0|0.4|28|jugo|335|||x||12.1,0,17,,0,0,,0,,
mrc|Jumex de guayaba|48|0.3|11.3|0|1.2|28|jugo|335|||x||10.2,0,16,,0,0.5,,17.9,,
mrc|Boing de guayaba|50|0|12.1|0|0|28|jugo|354|||x||12.1,0,12,,8,0,,1.5,,
mrc|Welch's de uva|58|0.4|15.8|0|0|28|jamaica|240|||x||15,,6,58,8,,10,25,,
mrc|Naked Green Machine|57|0.7|13|0|0|28|p-licuadob|300|||x||11.7,0,7,167,7,0.2,11,10,50,
mrc|Vita Coco|24|0|6.1|0|0|28|aguacoco|330|||x||6.1,0,18,191,6,,2,18.2,,
mrc|Kool-Aid preparado|42|0|10.8|0|0|28|jamaica|360|||x||10.6,,8,,,,,16.7,,
mrc|Pan Bimbo blanco|255|8.5|48.9|2.1|2.1|230|panblanco||23.5|rebanada|dgx|jlns|4.3,0,468,,213,3.1,,0,,
mrc|Pan Bimbo de trigo|250|9.6|46.2|2.9|3.8|230|panintegral||26|rebanada|dgx|jlns|3.9,0,481,,192,2.8,,0,,
mrc|Wonder blanco|265|8.2|53.1|3.1|2|230|panblanco||24.5|rebanada|dgx|ls|6.1,0,531,,41,2.9,,0,,
mrc|Sara Lee integral|240|12|46|3|6|230|panintegral||25|rebanada|dgx|ls|6,0,460,,120,2.9,,0,,
mrc|Dave's Killer Bread|311|11.1|55.6|6.7|8.9|230|panintegral||45|rebanada|dgjx|s|11.1,0,378,256,44,3.2,89,0,,
mrc|Pan Ezekiel|225|15|40|2.5|7.5|230|panintegral||34|rebanada|dgsx||2.5,0,138,,50,2.7,,0,,
mrc|King's Hawaiian con mantequilla|357|10.7|57.1|8.9|3.6|230|panhamburguesa||28|pieza|dghlx|s|14.3,5.4,446,,71,2.6,,0,,
mrc|Thomas' muffin inglés|211|7|43.9|1.8|1.8|230|panhamburguesa||57|pieza|dgx|ls|1.8,0,351,,140,2.5,,0,,
mrc|Tortilla Mission de harina|286|8.2|49|7.1|2|230|tortillaharina||49|pieza|dgx|s|2,3.1,857,,163,2.9,,0,,
mrc|Tortilla Guerrero de maíz|213|4.3|44.7|2.1|4.3|230|tortilla||23.5|pieza|dx||4.3,0,43,170,43,0.6,,,,
mrc|Heinz cátsup|118|0|29.4|0|0|230|catsup||17|cucharada|x||24,0,941,0,0,0,,5.9,,
mrc|Hellmann's|714|0|0|78.6|0|230|mayonesa||14|cucharada|hx|s|,10.7,679,,,,,,,
mrc|McCormick mayonesa con limón|714|0|0|78.6|0|230|mayonesa||14|cucharada|hx|s|,14.3,607,,,,,,,
mrc|Miracle Whip|267|0|13.3|23.3|0|230|mayonesa||15|cucharada|hx|s|6.7,3.3,633,0,0,0,,,,
mrc|Kikkoman soya|67|13.3|0|0|0|230|salsasoya||15|cucharada|gsx||,,6133,,,2.4,,,,
mrc|Kikkoman teriyaki|100|6.7|20|0|0|230|salsasoya||15|cucharada|gsx||20,,4133,,,,,,,
mrc|A1|88|0|17.7|0|0|230|bbq||17|cucharada|x||11.8,,1647,,,,,,,
mrc|Sweet Baby Ray's|194|0|47.2|0|0|230|bbq||18|cucharada|x||42,,778,,,1,,10,,
mrc|Prego tradicional|58|1.7|10.8|1.3|1.7|230|salsaroja|120|||x|s|7.5,0,400,308,25,0.7,,,,
mrc|Pasta Barilla en seco|357|12.5|75|1.8|3.6|230|pasta|56|||gwx|hs|3.6,0,0,,0,3.2,,0,,
mrc|Cup Noodles de res|469|10.9|59.4|20.3|3.1|230|p-sopafideo||64|vaso|gosx|hlmp|3.1,10.9,1734,,0,7,,0,,
mrc|Campbell's sopa de tomate preparada|53|1.2|9|1.2|1.2|230|salsaroja|245|||gx|ls|4.5,0.8,196,,8,0.3,,2.4,,
mrc|Kraft Mac & Cheese preparado|141|6.2|15.8|6.2|1.2|230|p-pastacrema|241|||glx||2.5,2.5,257,174,50,0.9,,,,
mrc|Bush's Baked Beans|112|4.8|23.2|0.8|4|230|flordemayo|130|||kox|s|9.6,0,440,,32,2,,0,,
mrc|Skippy|594|21.9|18.8|50|6.2|230|cremacacahuate||16|cucharada|cx|ns|9.4,9.4,469,,0,1.1,,0,,
mrc|Jif|581|20.9|25.6|51.2|7|230|cremacacahuate||16|cucharada|cx|ns|9.3,8.1,419,,47,2.5,,,,
mrc|Mermelada Smucker's|250|0|65|0|0|230|mermelada||20|cucharada|x||60,,25,,,,,,,
mrc|Spam clásico|321|12.5|1.8|28.6|0|230|jamon||56|porción|kox||0,10.7,1411,,0,0.6,,0,,
mrc|Oscar Mayer mortadela|286|10.7|3.6|25|0|230|jamon||28|rebanada|kox|s|3.6,8.9,893,,71,1.3,,21,,
mrc|Ball Park salchicha de res|261|12.3|1.8|22.8|0|230|salchicha||57|pieza|ox|s|0,10.5,842,,0,1,,4,,
mrc|Johnsonville bratwurst|352|15.4|5.5|30.8|1.1|230|salchicha||66|pieza|kox|ls|1.1,11,1099,,22,0.8,,0,,
mrc|Tyson nuggets de pollo|253|15.2|17.7|13.9|0|230|nuggets||16|pieza|gox|hls|0,3.2,456,,0,0.9,,0,,
mrc|Tyson tiras de pollo|226|16.7|14.3|11.9|0|230|nuggets|84|||gox|hls|0,2.4,500,,0,0.4,,0,,
mrc|Gorton's palitos de pescado|244|9.3|22.1|12.8|2.3|230|pescadoempanizado||17|pieza|gpx|hls|3.5,2.9,360,209,23,0.8,,,,
mrc|StarKist atún en agua|107|23.2|0|0.9|0|230|atun|85|||psx||,0,429,214,,0.6,,,,3.2
mrc|Beyond Burger|204|17.7|6.2|12.4|1.8|230|hamburguesa||113|pieza|x|s|0,4.4,345,292,88,3.5,,,,2.1
mrc|Gardein tiras tipo pollo|197|22.4|7.9|9.2|1.3|230|nuggets||38|pieza|gsx||1.3,0,342,,53,4.7,,0,,
mrc|Hot Pockets de hamburguesa con queso|239|7.1|33.6|8|0.9|230|torta||113|pieza|gklox|hs|4.4,4.4,496,204,150,2.1,,,,
mrc|Stouffer's lasaña|106|5.3|13.5|3.5|1.2|230|p-bolonesa|300|||ghklox|s|3.5,1.8,382,,59,1.1,,10.6,,
mrc|Lean Cuisine ravioles de queso|104|4.2|16.6|2.5|1.2|230|p-bolonesa||241|paquete|ghlx|s|4.2,1.2,257,212,62,0.6,,2.5,,
mrc|DiGiorno de tres carnes|277|12.3|26.2|13.9|1.5|230|pizza||130|rebanada|gklox|s|3.1,6.2,600,,231,2.1,,0.9,,
mrc|Red Baron de pepperoni|264|9.4|30.2|12|1.3|230|pizza||159|pieza|gklox|s|9.4,6.3,623,189,126,2.3,,0,,
mrc|Totino's bocadillos de pizza|247|7.1|32.9|9.4|2.4|230|nuggets||14|pieza|gklox|s|2.4,1.8,376,,24,2.1,,0,,
mrc|Amy's chili mac|165|5.9|23.1|5.5|1.2|230|p-picadillo||255|paquete|glx|s|1.2,2.8,282,,98,0.7,,0.5,,
mrc|Carne seca Jack Link's|286|50|17.9|3.6|0|230|cecina|28|||gosx||17.9,0,2143,,0,5.1,,0,,
mrc|Slim Jim|473|20|18.2|34.6|3.6|230|chorizo||8|pieza|kox|gls|3.6,12.7,1582,545,109,2.6,,0,,
mrc|Sabra hummus|263|7|15.8|19.3|5.3|230|hummus|30|||jx|s|1.8,2.6,456,,35,1.9,,0,,
mrc|Guacamole Wholly|200|3.3|10|16.7|6.7|230|guacamole|30|||x||0,3.3,350,,0,0,,4,,
rap|McDonald's hamburguesa|264|12.9|30.3|10.1|1.3|220|hamburguesa||95|pieza|gox|jls|6,3.5,494,192,127,2.9,21,0.6,,0.8
rap|McDonald's hamburguesa con queso|263|13|27.8|11.8|1.1|220|hamburguesa||119|pieza|glox|js|6.2,4.4,626,200,167,2.4,20,0.6,,0.9
rap|McDonald's doble con queso|282|15.5|18.8|16.1|0.8|220|hamburguesa||155|pieza|glox|js|4.2,7,668,216,178,2.2,21,0.4,,
rap|McDonald's Filet-O-Fish|282|11.3|26.4|14.6|1.4|220|p-sandwich||134|pieza|ghlpx|s|3.7,2.8,434,220,120,1.6,27,0.3,,1.1
rap|McDonald's McNuggets|302|15.8|15.1|19.8|0|220|nuggets||16|pieza|gox|s|0.1,3.3,566,252,11,0.9,24,1.2,,0.3
rap|McDonald's papas|323|3.4|42.6|15.5|3.9|220|papasfritas|117|||x|gl|0.2,2.3,189,596,19,0.8,37,5.6,0,
rap|McDonald's Egg McMuffin|228|13.6|21.7|9.7|1.1|220|p-sandwich||126|pieza|ghklox|s|2.1,3.6,617,173,192,2.3,20,1.2,,
rap|McDonald's McMuffin de salchicha con huevo|274|12.6|17.3|17.8|0.9|220|p-sandwich||165|pieza|ghklox|s|1.6,6,572,171,172,2,18,0,,0.7
rap|McDonald's hash brown|271|2.5|28.6|16.3|2.8|220|p-tortitas||53|pieza|x|gl|0.5,2.3,580,341,19,0.6,20,5.6,0,
rap|McDonald's hot cakes|228|6|38.3|5.8|1.4|220|hotcakes||151|orden|ghlx|s|8.8,1.2,358,173,84,1.8,19,,3,
rap|McDonald's McFlurry Oreo|165|4|25.6|5.7|0.1|220|helado||337|vaso|glsx|n|21,2.6,75,198,129,0.6,14,,,0.6
rap|McDonald's McFlurry M&M|177|4|26.8|6.5|0.2|220|helado||348|vaso|lsx|cgn|24,3.4,54,208,135,0.3,17,,,0.6
rap|McDonald's sundae de chocolate|186|4.1|30.1|5.9|0.4|220|helado||179|pieza|lx|cns|27,3.6,94,246,139,0.8,19,,81,0.6
rap|McDonald's wrap de pollo crujiente|275|11.5|23.2|15.1|1.3|220|burrito||118|pieza|ghlox|s|2.5,3.8,607,173,88,1.5,19,0.3,24,
rap|McDonald's wrap de pollo a la parrilla|222|13.8|18.4|10.3|0.9|220|burrito||119|pieza|ghlox|s|1.5,3.4,577,192,93,1.4,20,0.4,26,0.2
rap|Burger King hamburguesa|261|14.9|26.8|10.6|1|220|hamburguesa||99|pieza|gox|jls|5.6,3.8,461,217,76,2.9,25,0.2,,
rap|Burger King hamburguesa con queso|286|14.6|23.7|14.8|1|220|hamburguesa||133|pieza|glox|js|4.5,6.8,602,178,93,2.5,24,0.2,,
rap|Burger King Whopper doble con queso|266|14.5|13.5|17.1|1.6|220|hamburguesa||399|pieza|ghlox|js|3.6,7,387,189,78,5.3,19,0.2,,
rap|Burger King sándwich de pollo|286|12.1|26.2|14.7|2.4|220|hamburguesa||199|pieza|ghox|jls|3,2.7,638,196,46,1.8,23,0.2,,
rap|Burger King tiras de pollo|292|18.2|20.5|15.3|1.3|220|nuggets||36|pieza|gox|ls|0,2.7,859,315,13,0.6,27,1.1,3,0.1
rap|Burger King papas|280|3.2|38.7|12.5|2.9|220|papasfritas|117|||x|g|0.5,2.1,279,467,17,0.7,27,2.2,,
rap|Burger King aros de cebolla|417|3.9|43.6|25.2|2.7|220|papasfritas|91|||gx|ls|5.4,4.2,776,167,115,0.8,19,1.4,0,
rap|KFC tiras de pollo|274|20.3|13.7|15.4|1.4|220|nuggets||47|pieza|gox|hls|0,2.9,948,333,25,0.7,33,,,0.2
rap|KFC pollo palomita|351|17.7|21.2|21.7|1|220|nuggets|114|||gox|hls|0,4,1140,288,32,1.4,28,,,0.1
rap|KFC ensalada de col|144|0.9|15.7|8.6|2|220|col|130|||hx|s|13.5,1.3,189,140,28,0.2,9,14.6,1,0
rap|KFC biscuit|358|7.5|43.6|17.1|2|220|bolillo||54|pieza|glx|s|4,11.9,1070,115,55,2.9,16,,0,
rap|Popeyes tiras de pollo|271|19.2|19.3|13|0.8|220|nuggets||55|pieza|gox|hls|0,5.4,922,269,12,0.9,26,0,,0.1
rap|Popeyes biscuit|401|6|41|23.7|3.8|220|bolillo||60|pieza|glx|s|3.5,11.5,745,173,108,2.5,13,,64,0
rap|Chick-fil-A sándwich de pollo|250|16.3|20.9|11.2|1.4|220|hamburguesa||187|pieza|ghlox|cs|3.6,2.1,753,245,58,1.8,24,,,0.1
rap|Chick-fil-A tiras de pollo|228|21.4|10.4|11.2|0.9|220|nuggets||45|pieza|ghlox|cs|1.2,2.1,577,497,25,1,30,1,,0.2
rap|Wendy's hamburguesa sencilla|213|12.6|16.8|10.6|1.3|220|hamburguesa||218|pieza|ghox|jls|,3.7,395,195,34,2.7,18,0.5,,1.4
rap|Wendy's doble con queso|241|16.5|11.7|14.2|1.1|220|hamburguesa||310|pieza|ghlox|js|,5.9,422,214,58,2.9,19,0.7,,1.9
rap|Wendy's nuggets|326|16.5|14.3|22.6|0|220|nuggets||14|pieza|gox|ls|0.1,4.8,708,250,11,0.6,22,1.3,,0.3
rap|Wendy's Frosty|132|3.5|23.6|2.6|3.3|220|lechechocolate|227|||lx|s|,1.6,98,185,128,1,20,0,,0.6
rap|Taco Bell burrito de frijol|209|7.4|31.2|6.1|4.2|220|burrito||185|pieza|glx|s|1.7,2.3,563,261,124,2.4,34,0.4,3,0.2
rap|Taco Bell burrito supremo de res|183|7|23.4|6.8|3.7|220|burrito||241|pieza|glox|s|2.1,2.7,451,204,90,1.8,23,,52,0.3
rap|Taco Bell burrito supremo de pollo|179|9.8|20.5|6.4|2.4|220|burrito||248|pieza|glox|s|,2.4,564,264,94,1.6,28,,4,0.3
rap|Taco Bell taco suave de bistec|225|11.8|17.2|12.1|1.6|220|tacobistec||127|pieza|glox|hs|,3.4,551,183,117,2.2,21,,1,1
rap|Taco Bell nachos supremos|223|6.2|21.4|12.5|3.7|220|totopos||222|orden|lox|gs|1.6,2.5,348,298,47,1,33,0,42,0.3
rap|Pizza Hut de queso, masa pan|276|10.9|32.9|11.3|2.1|220|pizza||117|rebanada|glx|s|2.5,4.4,580,170,192,2.5,21,1.9,,0.3
rap|Pizza Hut de pepperoni, masa pan|291|11.5|31.8|13.1|2|220|pizza||113|rebanada|gklox|s|1.9,4.8,676,187,147,2.6,22,1,,0.5
rap|Pizza Hut de orilla rellena|274|12.2|30|11.6|1.7|220|pizza||117|rebanada|glx|s|2.9,5.8,615,229,238,2,22,3.1,117,0.4
rap|Domino's de queso, masa delgada|298|12.3|28.2|15.1|2.5|220|pizza||69|rebanada|glx|s|4.1,6.3,628,202,292,0.9,24,1.7,,0.6
rap|Papa John's de queso|260|11.5|32.7|9.3|1.9|220|pizza||117|rebanada|glx|s|5.3,3.9,578,138,166,2,24,0,60,0.7
rap|Little Caesars de queso, masa delgada|309|16.2|22.9|17|1.6|220|pizza||48|rebanada|glx|s|2.8,7.3,455,177,422,0.6,28,0,123,0.7
mrc|Concha para taco Old El Paso|480|6|64|22|7|230|totopos||13.5|pieza|x|s|1,9,390,220,100,2,,,,`;
const HECHOS = { mrc: 1, cas: 1, rap: 1, mun: 1, mex: 1, pos: 1, bot: 1 };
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
const SINON3 = {"pechuga-de-pollo-en-crudo": "cruda", "leche-entera-deslactosada": "sin lactosa", "suero-de-leche-para-cocinar": "buttermilk", "crema-ligera-para-cafe": "half and half media crema", "skyr-natural": "yogur islandes", "queso-en-tiras": "string cheese palitos", "mantequilla-clarificada": "ghee", "eglefino-cocido": "haddock", "cazon-en-crudo": "tiburon", "bagre-cocido": "catfish", "robalo-cocido": "lubina", "dorado-o-mahi-mahi-cocido": "dorada", "caballa-cocida": "macarela", "rape-cocido": "monkfish", "cangrejo-cocido": "centolla king crab", "new-york-cocido": "strip steak", "rib-eye-cocido": "ribeye ojo de bife entrecot", "diezmillo-cocido": "chuck", "pecho-de-res-cocido": "brisket", "panza-de-res-cocida": "mondongo callos pancita", "panceta-de-cerdo-cocida": "pork belly", "filete-de-cerdo-cocido": "solomillo caña", "carne-seca-en-tiras": "jerky", "tocino-de-pavo": "bacon beicon", "carne-en-salmuera-cocida": "corned beef", "okra-cocida": "quimbombo", "berza-cocida": "collard", "colinabo": "kohlrabi", "chirivia-cocida": "parsnip pastinaca", "malanga-cocida": "taro", "naranja-china": "kumquat", "yaca": "jackfruit", "uchuva": "aguaymanto goldenberry physalis", "feijoa": "guayaba brasileña", "kiwi-amarillo": "gold", "frutos-rojos-congelados": "berries", "raiz-de-apio": "celeriac apio nabo", "pimiento-rojo": "morron rojo", "pimiento-verde": "morron verde", "pimiento-amarillo": "morron amarillo", "palmito": "palmitos", "calabaza-butternut-cruda": "calabaza cacahuate", "jitomate-en-lata": "tomate triturado", "pasta-de-tomate": "extracto concentrado", "espinaca-cocida": "espinacas", "polenta-cocida": "grits semola", "trigo-sarraceno-cocido": "alforfon buckwheat", "espelta-cocida": "spelt farro", "salvado-de-avena": "oat bran", "arroz-de-coliflor": "coliflor rallada", "fideos-shirataki": "konjac", "pan-pita-blanco": "arabe", "galletas-crujientes-de-centeno": "crispbread wasa", "tortilla-para-taco-dorada": "taco shell", "perlas-de-tapioca-secas": "boba", "suero-de-proteina-aislado-en-polvo": "whey isolate", "caseina-en-polvo": "casein", "proteina-vegetal-en-polvo": "vegana plant based", "levadura-nutricional": "nutritional yeast", "tiras-vegetales-tipo-pollo": "heura not chicken", "crema-de-cacahuate-en-polvo": "pb2", "mezcla-de-frutos-secos": "trail mix", "semillas-de-canamo": "hemp", "refresco-de-limon": "sprite seven up", "refresco-de-toronja": "squirt", "refresco-de-raiz": "root beer", "agua-mineral-con-alcohol": "hard seltzer white claw", "granizado-de-maquina": "icee slurpee slush", "agua-mineral": "topo chico agua con gas soda", "cafe-frio-en-agua": "cold brew", "malteada-de-proteina": "shake batido proteina", "salsa-para-carne": "steak sauce", "miel-de-maple": "arce", "azucar-mascabado": "morena", "fruta-del-monje": "monk fruit", "aminos-de-coco": "coconut aminos", "salsa-de-tomate-para-pasta": "marinara", "stevia": "svetia endulzante", "sucralosa-en-polvo": "splenda endulzante", "relleno-de-pan": "stuffing", "pollo-frito-empanizado": "kfc kentucky", "papas-en-gajos": "gajos wedges", "bocadillos-de-pizza": "pizza rolls", "palitos-de-galleta-con-chocolate": "pocky", "barra-de-limon": "lemon bar", "rol-dulce-sin-glaseado": "roll", "tarta-para-tostador": "pop tart", "mochi-con-helado": "mochi", "pollo-gratinado-con-brocoli": "divan", "avena-remojada": "overnight oats avena nocturna", "tazon-de-acai": "acai bowl", "gyoza-de-cerdo": "potsticker empanadilla", "res-hunan": "china", "coca-cola": "refresco soda", "coca-cola-sin-azucar": "coca zero light refresco", "pepsi": "refresco soda", "monster": "energetica", "red-bull": "energetica", "rockstar": "energetica", "gatorade": "bebida deportiva", "powerade": "bebida deportiva", "nutella": "nutela crema de avellana", "zucaritas": "frosted flakes kelloggs cereal", "choco-krispis": "cocoa krispies kelloggs cereal", "froot-loops": "kelloggs cereal", "corn-flakes": "kelloggs cereal", "special-k": "kelloggs cereal", "rice-krispies": "kelloggs cereal", "raisin-bran": "kelloggs cereal", "krave": "kelloggs cereal", "cheerios": "cereal", "cheerios-de-miel": "cereal honey nut", "lucky-charms": "cereal", "trix": "cereal", "cinnamon-toast-crunch": "cereal", "cocoa-puffs": "cereal", "oreo": "galleta", "chips-ahoy": "galleta chispas", "gansito": "marinela pastelito", "pinguinos-galleta-rellena": "marinela", "emperador": "gamesa galleta", "takis-fuego": "barcel", "doritos-nacho": "sabritas", "papas-lay-s-clasicas": "sabritas", "frappuccino-embotellado": "starbucks", "quaker-chewy-de-caramelo-y-manzana": "barra granola", "clif-bar-de-brownie": "barra energia", "pure-protein": "barra proteina", "one-bar": "barra proteina", "rxbar": "barra proteina", "kind-de-fruta-y-nuez": "barra", "premier-protein": "malteada batido proteina", "isopure": "whey polvo", "muscle-milk-en-polvo": "whey", "beyond-burger": "vegetal vegana", "cup-noodles-de-res": "nissin sopa instantanea maruchan", "heinz-catsup": "ketchup salsa de tomate", "skippy": "crema de cacahuate mani", "jif": "crema de cacahuate mani", "philadelphia-original": "queso crema", "hellmann-s": "mayonesa best foods", "yakult": "probiotico", "squirt": "refresco toronja", "jarritos-de-mandarina": "refresco", "kit-kat": "kitkat nestle", "hershey-s-con-leche": "chocolate", "ferrero-rocher": "chocolate avellana"};
for (const i in SINON3) { if (!FOODS.some(f => f.id === i)) throw new Error('sin alimento ' + i); SINON[i] = ((SINON[i] || '') + ' ' + SINON3[i]).trim(); }
for (const f of FOODS) if (f.t.includes('w')) SINON[f.id] = ((SINON[f.id] || '') + ' cruda sin cocer seca').trim();
// ---- fin de platillos ----
if (typeof module !== 'undefined') module.exports = { CATS, HECHOS, FOODS, idDe, SINFI, SINON };
