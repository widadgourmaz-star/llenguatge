import re
TITOL = "Sentències i operadors de JavaScript"
DESCRIPCIO = "Referència de les sentències (if, for, while, try...), les declaracions (let, const, function, class...) i tots els operadors de JavaScript."
INTRO = "Les **sentències** són les instruccions del programa: declarar variables, decidir, repetir, capturar errors... Els **operadors** fan càlculs i comparacions amb valors, com `+`, `===` o `&&`."
PLACEHOLDER = "Escriu una paraula clau o un operador (p. ex. for, const, ===, ??)"
UNITATS = "entrades"
COLUMNA = "Sintaxi"
DATA = "desembre del 2026"
CURS = "js"
def TERME(n): return n.split('...')[0].split(' ')[0].split('(')[0]
def PATRO(t):
    if not re.match(r'^[a-z][a-zA-Z.*]*$', t):
        return r'(?!x)x'
    return r'<code>[^<]*?(?<![\w$.])%s(?![\w$])' % re.escape(t)
R = 'Web/JavaScript/Reference/'
def MDN(n): return R + n
ALTRES = [("js-objectes.html", "Objectes de JavaScript"), ("js-dom.html", "DOM i navegador"), ("js-esdeveniments.html", "Esdeveniments"), ("index.html", "Totes les referències")]
def st(nom, est, desc, slug, lliço=None): return (nom, est, desc, R + 'Statements/' + slug, lliço)
def op(nom, est, desc, slug, lliço='js-02-05'): return (nom, est, desc, R + 'Operators/' + slug, lliço)

SECCIONS = [
("Declaracions", "declaracions", "Creen variables, funcions, classes i mòduls.", [
 st("let", "h", "Declara una variable que es pot canviar, visible només dins del bloc `{ }`.", "let", "js-02-02"),
 st("const", "h", "Declara una constant: no s'hi pot tornar a assignar un valor (però si és un objecte, el seu contingut sí que pot canviar).", "const", "js-02-03"),
 st("var", "h", "La manera antiga de declarar variables: visible a tota la funció. Millor `let` o `const`.", "var", "js-02-01"),
 st("function", "h", "Declara una funció amb nom.", "function", "js-05-01"),
 st("function*", "h", "Declara una funció generadora, que pot tornar diversos valors amb `yield`.", "function*"),
 st("async function", "h", "Declara una funció asíncrona: sempre torna una promesa i dins s'hi pot fer servir `await`.", "async_function", "js-10-03"),
 st("async function*", "h", "Declara una funció generadora asíncrona.", "async_function*"),
 st("class", "h", "Declara una classe.", "class", "js-07-03"),
 st("import", "h", "Importa valors d'un altre mòdul: `import { suma } from \"./mates.js\";`.", "import", "js-10-04"),
 st("export", "h", "Fa que un valor d'un mòdul es pugui importar des d'un altre.", "export", "js-10-04"),
 st("using", "n", "Declara una variable amb un recurs que s'allibera sol en sortir del bloc.", "using"),
 st("await using", "n", "Com `using`, però el recurs s'allibera de manera asíncrona.", "await_using"),
]),
("Control de flux", "control", "Decideixen quin codi s'executa i quantes vegades.", [
 st("if...else", "h", "Executa un bloc si una condició és certa, i un altre (opcional) si no.", "if...else", "js-03-01"),
 st("switch", "h", "Compara un valor amb diversos casos (`case`) i executa el que coincideix. No t'oblidis el `break`.", "switch", "js-03-02"),
 st("for", "h", "Repeteix un bloc amb un comptador: `for (let i = 0; i < 10; i++)`.", "for", "js-03-03"),
 st("for...of", "h", "Recorre els **valors** d'un iterable (array, string, Map, Set...).", "for...of", "js-03-05"),
 st("for...in", "h", "Recorre les **claus** d'un objecte. Per a arrays, millor `for...of`.", "for...in", "js-03-05"),
 st("for await...of", "h", "Recorre un iterable asíncron, esperant cada valor.", "for-await...of"),
 st("while", "h", "Repeteix un bloc mentre una condició sigui certa.", "while", "js-03-04"),
 st("do...while", "h", "Com `while`, però el bloc s'executa almenys una vegada.", "do...while", "js-03-04"),
 st("break", "h", "Surt d'un bucle o d'un `switch`.", "break", "js-03-03"),
 st("continue", "h", "Salta a la següent volta del bucle.", "continue", "js-03-03"),
 st("return", "h", "Acaba la funció i torna un valor.", "return", "js-05-01"),
 st("throw", "h", "Llança un error: `throw new Error(\"...\")`.", "throw", "js-08-02"),
 st("try...catch", "h", "Prova un codi (`try`), captura els errors (`catch`) i, opcionalment, executa codi al final (`finally`).", "try...catch", "js-08-02"),
 st("etiqueta:", "h", "Posa un nom a un bucle perquè `break` o `continue` hi puguin fer referència.", "label"),
 st("{ }", "h", "Un bloc: agrupa sentències. Les variables `let` i `const` de dins no es veuen fora.", "block", "js-01-05"),
 st(";", "h", "Sentència buida: no fa res.", "Empty"),
 st("debugger", "h", "Atura l'execució en aquest punt si les eines de desenvolupament estan obertes.", "debugger", "js-08-03"),
 st("with", "d", "Fa servir les propietats d'un objecte com a variables. Prohibit en mode estricte: no el facis servir.", "with"),
]),
("Funcions i classes", "funcions", "Altres maneres d'escriure funcions i les parts de les classes.", [
 ("() => {}", "h", "Funció fletxa: una manera curta d'escriure funcions. No té `this` propi.", R + "Functions/Arrow_functions", "js-05-02"),
 ("paràmetres per defecte", "h", "Valors que agafen els paràmetres si no els passes: `function hola(nom = \"món\")`.", R + "Functions/Default_parameters", "js-05-01"),
 ("...paràmetres", "h", "Paràmetres de resta: recull tots els arguments que sobren en un array.", R + "Functions/rest_parameters", "js-05-05"),
 ("arguments", "h", "Dins d'una funció normal (no fletxa), un objecte amb tots els arguments.", R + "Functions/arguments", "js-05-05"),
 ("get", "h", "Defineix una propietat que s'obté executant una funció.", R + "Functions/get", "js-07-02"),
 ("set", "h", "Defineix una funció que s'executa quan s'assigna una propietat.", R + "Functions/set", "js-07-02"),
 ("constructor", "h", "El mètode d'una classe que s'executa en crear-ne una instància amb `new`.", R + "Classes/constructor", "js-07-03"),
 ("extends", "h", "Crea una classe filla d'una altra (herència).", R + "Classes/extends", "js-07-03"),
 ("static", "h", "Un mètode o una propietat de la classe mateixa, no de les instàncies.", R + "Classes/static", "js-07-03"),
 ("#privat", "h", "Camps i mètodes privats d'una classe: només s'hi pot accedir des de dins.", R + "Classes/Private_elements", "js-07-03"),
 ("`plantilla ${x}`", "h", "Plantilles literals: strings entre accents greus que poden tenir variables i diverses línies.", R + "Template_literals", "js-04-01"),
]),
("Operadors aritmètics", "aritmetics", None, [
 op("+", "h", "Suma números. Amb strings, els uneix: `\"a\" + 1` és `\"a1\"`.", "Addition"),
 op("-", "h", "Resta.", "Subtraction"),
 op("*", "h", "Multiplica.", "Multiplication"),
 op("/", "h", "Divideix.", "Division"),
 op("%", "h", "El residu d'una divisió: `7 % 3` és `1`.", "Remainder"),
 op("**", "h", "Potència: `2 ** 3` és `8`.", "Exponentiation"),
 op("++", "h", "Suma 1 a una variable. `x++` torna el valor d'abans i `++x` el de després.", "Increment"),
 op("--", "h", "Resta 1 a una variable.", "Decrement"),
 op("-x", "h", "Canvia el signe d'un número.", "Unary_negation"),
 op("+x", "h", "Converteix un valor en número: `+\"5\"` és `5`.", "Unary_plus"),
]),
("Operadors d'assignació", "assignacio", None, [
 op("=", "h", "Assigna un valor a una variable.", "Assignment"),
 op("+=", "h", "Suma i assigna: `x += 2` és `x = x + 2`.", "Addition_assignment"),
 op("-=", "h", "Resta i assigna.", "Subtraction_assignment"),
 op("*=", "h", "Multiplica i assigna.", "Multiplication_assignment"),
 op("/=", "h", "Divideix i assigna.", "Division_assignment"),
 op("%=", "h", "Calcula el residu i assigna.", "Remainder_assignment"),
 op("**=", "h", "Fa la potència i assigna.", "Exponentiation_assignment"),
 op("&&=", "h", "Assigna només si la variable té un valor cert.", "Logical_AND_assignment"),
 op("||=", "h", "Assigna només si la variable té un valor fals.", "Logical_OR_assignment"),
 op("??=", "h", "Assigna només si la variable és `null` o `undefined`.", "Nullish_coalescing_assignment"),
 op("&=", "h", "Fa un I de bits i assigna.", "Bitwise_AND_assignment"),
 op("|=", "h", "Fa un O de bits i assigna.", "Bitwise_OR_assignment"),
 op("^=", "h", "Fa un O exclusiu de bits i assigna.", "Bitwise_XOR_assignment"),
 op("<<=", "h", "Desplaça bits a l'esquerra i assigna.", "Left_shift_assignment"),
 op(">>=", "h", "Desplaça bits a la dreta i assigna.", "Right_shift_assignment"),
 op(">>>=", "h", "Desplaça bits a la dreta sense signe i assigna.", "Unsigned_right_shift_assignment"),
 op("[a, b] = ...", "h", "Desestructuració: treu valors d'arrays o objectes cap a variables: `const { nom } = persona;`.", "Destructuring", "js-12-03"),
]),
("Operadors de comparació", "comparacio", "Tornen `true` o `false`.", [
 op("===", "h", "Igualtat estricta: mateix valor i mateix tipus. És la que has de fer servir.", "Strict_equality"),
 op("!==", "h", "Desigualtat estricta.", "Strict_inequality"),
 op("==", "h", "Igualtat amb conversió de tipus: `\"5\" == 5` és `true`. Millor `===`.", "Equality"),
 op("!=", "h", "Desigualtat amb conversió de tipus. Millor `!==`.", "Inequality"),
 op(">", "h", "Més gran que.", "Greater_than"),
 op(">=", "h", "Més gran o igual que.", "Greater_than_or_equal"),
 op("<", "h", "Més petit que.", "Less_than"),
 op("<=", "h", "Més petit o igual que.", "Less_than_or_equal"),
]),
("Operadors lògics", "logics", None, [
 op("&&", "h", "I: és cert si tots dos són certs. Si el primer és fals, el torna sense mirar el segon.", "Logical_AND"),
 op("||", "h", "O: és cert si algun és cert. Torna el primer valor cert (útil per a valors per defecte).", "Logical_OR"),
 op("!", "h", "No: inverteix un valor lògic. `!!x` converteix `x` en booleà.", "Logical_NOT"),
 op("??", "h", "Fusió de nuls: torna el valor de la dreta només si el de l'esquerra és `null` o `undefined`.", "Nullish_coalescing"),
]),
("Operadors de bits", "bits", "Treballen amb la forma binària dels números (enters de 32 bits).", [
 op("&", "h", "I de bits.", "Bitwise_AND"),
 op("|", "h", "O de bits.", "Bitwise_OR"),
 op("^", "h", "O exclusiu de bits.", "Bitwise_XOR"),
 op("~", "h", "No de bits (inverteix tots els bits).", "Bitwise_NOT"),
 op("<<", "h", "Desplaça els bits a l'esquerra.", "Left_shift"),
 op(">>", "h", "Desplaça els bits a la dreta, mantenint el signe.", "Right_shift"),
 op(">>>", "h", "Desplaça els bits a la dreta, omplint amb zeros.", "Unsigned_right_shift"),
]),
("Altres operadors i expressions", "altres", None, [
 op("? :", "h", "Operador condicional (ternari): `edat >= 18 ? \"adult\" : \"menor\"`.", "Conditional_operator"),
 op("?.", "h", "Encadenament opcional: si el que hi ha a l'esquerra és `null` o `undefined`, torna `undefined` en lloc de donar error.", "Optional_chaining"),
 op("...", "h", "Propagació (*spread*): escampa els elements d'un array o les propietats d'un objecte: `[...a, ...b]`.", "Spread_syntax", "js-12-03"),
 op("typeof", "h", "Torna el tipus d'un valor en un string: `typeof 5` és `\"number\"`.", "typeof", "js-02-04"),
 op("instanceof", "h", "Diu si un objecte s'ha creat amb una classe o constructor.", "instanceof", "js-07-03"),
 op("in", "h", "Diu si un objecte té una propietat: `\"nom\" in persona`.", "in", "js-07-01"),
 op("delete", "h", "Esborra una propietat d'un objecte.", "delete", "js-07-01"),
 op("new", "h", "Crea un objecte a partir d'una classe o constructor.", "new", "js-07-03"),
 op("new.target", "h", "Dins d'un constructor, diu si s'ha cridat amb `new`.", "new.target"),
 op("this", "h", "L'objecte on s'executa el codi (depèn de com es crida la funció).", "this", "js-07-01"),
 op("super", "h", "Dins d'una classe filla, accedeix a la classe pare: `super()` o `super.metode()`.", "super", "js-07-03"),
 op("await", "h", "Espera que una promesa acabi i en torna el valor. Només dins de funcions `async` o al nivell superior d'un mòdul.", "await", "js-10-03"),
 op("yield", "h", "Dins d'un generador, torna un valor i hi fa una pausa.", "yield"),
 op("yield*", "h", "Dins d'un generador, torna tots els valors d'un altre iterable.", "yield*"),
 op("import()", "h", "Carrega un mòdul quan cal i torna una promesa.", "import", "js-10-04"),
 op("import.meta", "h", "Informació sobre el mòdul actual, com la seva URL.", "import.meta"),
 op("void", "h", "Avalua una expressió i torna `undefined`.", "void"),
 op(",", "h", "Avalua diverses expressions i torna l'última.", "Comma_operator"),
 op("( )", "h", "Agrupació: canvia l'ordre de les operacions, com a matemàtiques.", "Grouping"),
 op("obj.prop / obj[\"prop\"]", "h", "Accedeix a una propietat amb punt o amb claudàtors.", "Property_accessors", "js-07-01"),
 op("{ }", "h", "Inicialitzador d'objecte: crea un objecte amb `{ clau: valor }`.", "Object_initializer", "js-07-01"),
 op("null", "h", "Un valor que vol dir \"cap valor\" de manera intencionada.", "null", "js-02-04"),
]),
]
FORCA = {}
