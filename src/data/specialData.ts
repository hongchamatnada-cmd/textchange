export const THEMES: [string,string,(r:UnicodeRecord)=>boolean][] = [
 ["✩","별과 꽃",r=>/STAR|ASTERISK|FLOWER|BLOSSOM|FLORAL|SPARKLE/.test(r[1])||inRange(r[0],0x2605,0x273f)],
 ["✂","물체",r=>/SCISSORS|PENCIL|SCISSOR|TELEPHONE|WATCH|CLOCK|UMBRELLA|ENVELOPE|PAPER|BOOK|GEAR|WRENCH|TOOL|BELL|LIGHT BULB|KEY|LOCK|CHAIR|SPOON|FORK|KNIFE/.test(r[1])],
 ["❤","하트",r=>/HEART/.test(r[1])||inRange(r[0],0x2665,0x2665)||inRange(r[0],0x1f490,0x1f49f)],
 ["⁈","물음표",r=>/QUESTION MARK|EXCLAMATION MARK|INTERROBANG/.test(r[1])||inRange(r[0],0x203d,0x2049)],
 ["☾","달과 점성술",r=>/MOON|ZODIAC|ASTROLOGICAL|PLANET|SUN|STAR SIGN/.test(r[1])||inRange(r[0],0x263d,0x2647)],
 ["♔","보드게임",r=>/CHESS|DIE FACE|DOMINO|PLAYING CARD|MAHJONG|GO MARKER|GAME/.test(r[1])||inRange(r[0],0x2654,0x265f)],
 ["㊊","중국어",r=>/CJK|IDEOGRAPH|SQUARE.*(CJK|KATAKANA)|PARENTHESIZED.*IDEOGRAPH|CIRCLED IDEOGRAPH/.test(r[1])||inRange(r[0],0x3200,0x33ff)],
 ["◯","원",r=>/CIRCLE|CIRCLED|RING|BULLSEYE|TARGET/.test(r[1])||inRange(r[0],0x25cb,0x25ef)],
 ["α","그리스어",r=>r[4]==="Greek"],
 ["æ","음성학",r=>/LATIN LETTER.*(SCHWA|ASH|OPEN|CLOSED|ENG|EZH|ESH|THORN|ETH|TONE|CLICK)|LATIN SMALL LETTER (AE|OE)|LATIN CAPITAL LETTER (AE|OE)/.test(r[1])||inRange(r[0],0x0250,0x02af)],
 ["╠","모서리",r=>inRange(r[0],0x2500,0x257f)],
 ["╲","선",r=>/LINE|DASH|BAR|STROKE|DIAGONAL/.test(r[1])&&inRange(r[0],0x2000,0x2bff)||inRange(r[0],0x2500,0x257f)],
 ["❏","사각형",r=>/SQUARE|RECTANGLE|BOX DRAWINGS/.test(r[1])||inRange(r[0],0x25a0,0x25ff)],
 ["⫸","삼각형",r=>/TRIANGLE/.test(r[1])||inRange(r[0],0x25b2,0x25c5)],
 ["⍨","기술적인",r=>/APL|TECHNICAL|⌈|⌉/.test(r[1])||inRange(r[0],0x2300,0x23ff)],
 ["≥","비교",r=>/GREATER|LESS|EQUAL|INEQUAL|APPROXIMATELY|NOT EQUAL/.test(r[1])],
 ["½","분수",r=>/FRACTION|VULGAR FRACTION/.test(r[1])||inRange(r[0],0x2150,0x215f)],
 ["➊","번호",r=>/DIGIT|NUMBER|CIRCLED.*NUMBER|PARENTHESIZED.*NUMBER|DINGBAT.*CIRCLED/.test(r[1])||inRange(r[0],0x2460,0x24ff)],
 ["➤","화살표",r=>/ARROW/.test(r[1])||inRange(r[0],0x2190,0x21ff)||inRange(r[0],0x27f0,0x27ff)],
 ["♫","음악",r=>/MUSIC|NOTE|CLEF|REST|MUSICAL/.test(r[1])||(inRange(r[0],0x1d100,0x1d1ff)||inRange(r[0],0x1d200,0x1d27f))],
 ["℃","도",r=>/DEGREE|CELSIUS|FAHRENHEIT|WEATHER|THERMOMETER/.test(r[1])||inRange(r[0],0x2100,0x214f)],
 ["✔","체크",r=>/CHECK|BALLOT|TICK|CROSS MARK/.test(r[1])||inRange(r[0],0x2610,0x2612)],
 ["『』","괄호",r=>/BRACKET|PARENTHESIS|PARENTHESIZED|BRACE|ANGLE.*(BRACKET|QUOTE)|QUILL|TORTOISE SHELL/.test(r[1])],
 ["❝","구두점",r=>["Po","Pi","Pf"].includes(r[2])||/QUOTATION MARK|DASH|HYPHEN|APOSTROPHE|INTERPUNCTION/.test(r[1])],
 ["Σ","수학",r=>r[4]==="Greek"||/MATHEMATICAL|INTEGRAL|SUMMATION|PRODUCT|RADICAL|ROOT|INFINITY|PROPORTIONAL|PARTIAL DIFFERENTIAL/.test(r[1])||inRange(r[0],0x2200,0x22ff)],
 ["☞","손",r=>/HAND|FINGER|FIST|PALM|WRITING HAND/.test(r[1])&&!(r[0]>=0x1d800&&r[0]<=0x1daaf)],
 ["⠀","여백/공백",r=>["Zs","Zl","Zp"].includes(r[2])||/SPACE|QUAD|EM SPACE|EN SPACE|HAIR SPACE|NO-BREAK/.test(r[1])],
 ["ᚍ","오검",r=>r[4]==="Ogham"],
 ["⧁","기타 수학 기호",r=>/MATHEMATICAL|OPERATOR|RELATION|INTEGRAL|RADICAL/.test(r[1])||inRange(r[0],0x2a00,0x2aff)],
 ["⨌","S.M.O.",r=>r[3]==="Supplemental Mathematical Operators"],
 ["⠵","점자",r=>r[4]==="Braille"||inRange(r[0],0x2800,0x28ff)],
 ["♠","카드",r=>/PLAYING CARD|CARD SUIT|JOKER/.test(r[1])||inRange(r[0],0x1f0a0,0x1f0ff)],
 ["ቼ","그으즈어",r=>r[4]==="Ethiopic"],
 ["ތ","디베히어",r=>r[4]==="Thaana"],
 ["㌀ｧ","반각과 전각 문자",r=>r[3]==="Halfwidth and Fullwidth Forms"||inRange(r[0],0xff00,0xffef)],
 ["ᑒ","캐나다 원주민 음절",r=>r[4]==="Canadian_Aboriginal"],
 ["ꔛ","바이 문자",r=>r[4]==="Vai"],
 ["ꋠ","Yi 문자",r=>r[4]==="Yi"],
 ["𖠋","바뭄 문자",r=>r[4]==="Bamum"],
 ["🜲","연금술",r=>r[3]==="Alchemical Symbols"||/ALCHEMICAL/.test(r[1])],
 ["𐁍","선문자 B",r=>r[4]==="Linear_B"],
 ["𐂂","Linear B Ideo.",r=>r[3]==="Linear B Ideograms"],
 ["㍱","단위",r=>/SQUARE.*(HPA|PA|KM|KG|MM|CM|M)|OHM|DEGREE|CELSIUS|UNIT/.test(r[1])||inRange(r[0],0x3300,0x33ff)],
 ["༒","티베트어",r=>r[4]==="Tibetan"],
 ["௵","타밀어",r=>r[4]==="Tamil"],
 ["𐦝","메로이트",r=>r[4]==="Meroitic_Cursive"||r[4]==="Meroitic_Hieroglyphs"],
 ["𒉓","쐐기문자",r=>r[4]==="Cuneiform"||r[4]==="Cuneiform_Numbers_and_Punctuation"],
 ["꩜","Cham",r=>r[4]==="Cham"],
 ["⋯","번외",r=>r[3]==="Miscellaneous Symbols"||r[3]==="Miscellaneous Symbols and Arrows"||r[3]==="Supplemental Symbols and Pictographs"]
];
export const NAME_KO={
"SPACE":"공백","EXCLAMATION":"느낌표","QUOTATION":"인용","NUMBER":"번호","DOLLAR":"달러","PERCENT":"퍼센트","AMPERSAND":"앤드","APOSTROPHE":"아포스트로피","LEFT":"왼쪽","RIGHT":"오른쪽","PARENTHESIS":"소괄호","ASTERISK":"별표","PLUS":"더하기","COMMA":"쉼표","HYPHEN":"하이픈","MINUS":"빼기","FULL":"마침표","STOP":"마침표","SOLIDUS":"빗금","SLASH":"빗금","COLON":"쌍점","SEMICOLON":"쌍반점","LESS":"작음","GREATER":"큼","EQUALS":"등호","QUESTION":"물음표","COMMERCIAL":"골뱅이","AT":"앳","BRACKET":"괄호","BACKSLASH":"역빗금","CIRCUMFLEX":"삿갓","LOW":"아래","LINE":"선","GRAVE":"억음","ACCENT":"악센트","TILDE":"물결표","BRACE":"중괄호","VERTICAL":"세로","BAR":"막대","SECTION":"절","DAGGER":"단검표","DOUBLE":"겹","PARAGRAPH":"문단","BULLET":"글머리표","TRIANGULAR":"삼각형","WHITE":"흰색","BLACK":"검은색","CIRCLE":"원","SQUARE":"사각형","DIAMOND":"마름모","STAR":"별","HEART":"하트","SUN":"태양","MOON":"달","CLOUD":"구름","RAIN":"비","SNOW":"눈","UMBRELLA":"우산","PHONE":"전화기","TELEPHONE":"전화기","PENCIL":"연필","SCISSORS":"가위","WATCH":"시계","CLOCK":"시계","ENVELOPE":"봉투","BOOK":"책","KEY":"열쇠","LOCK":"자물쇠","BELL":"종","GEAR":"톱니바퀴","WRENCH":"렌치","CHAIR":"의자","HAND":"손","FIST":"주먹","FINGER":"손가락","FACE":"얼굴","SMILING":"웃는","FROWNING":"찡그린","SAD":"슬픈","MUSIC":"음악","NOTE":"음표","CLEF":"음자리표","REST":"쉼표","ARROW":"화살표","UP":"위쪽","DOWN":"아래쪽","HORIZONTAL":"가로","DIAGONAL":"대각선","RETURN":"되돌림","CHECK":"확인","BALLOT":"투표","CROSS":"십자","MARK":"표시","FRACTION":"분수","DIGIT":"숫자","ZERO":"영","ONE":"일","TWO":"이","THREE":"삼","FOUR":"사","FIVE":"오","SIX":"육","SEVEN":"칠","EIGHT":"팔","NINE":"구","LATIN":"라틴","GREEK":"그리스","CAPITAL":"대문자","SMALL":"소문자","LETTER":"문자","SIGN":"기호","SYMBOL":"기호","MATHEMATICAL":"수학","OPERATOR":"연산자","INTEGRAL":"적분","SUMMATION":"합계","PRODUCT":"곱","RADICAL":"근호","ROOT":"루트","INFINITY":"무한대","PARTIAL":"편미분","DIFFERENTIAL":"미분","RELATION":"관계","SUBSET":"부분집합","SUPERSET":"상위집합","ELEMENT":"원소","CONTAINS":"포함","PROPORTIONAL":"비례","APPROXIMATELY":"근사","NOT":"아닌","IDENTICAL":"동일","ALCHEMICAL":"연금술","CHESS":"체스","KING":"왕","QUEEN":"여왕","KNIGHT":"기사","ROOK":"성","PAWN":"폰","PLAYING":"플레잉","CARD":"카드","JOKER":"조커","DOMINO":"도미노","DIE":"주사위","FACE":"면","BRAILLE":"점자","PATTERN":"패턴","DOTS":"점","ETHIOPIC":"에티오피아","TIBETAN":"티베트","TAMIL":"타밀","THAANA":"타나","OGHAM":"오검","CUNEIFORM":"쐐기문자","BAMUM":"바뭄","VAI":"바이","YI":"이","CHAM":"참","CANADIAN":"캐나다","ABORIGINAL":"원주민","SYLLABICS":"음절문자","MEROITIC":"메로이트","LINEAR":"선문자","IDEOGRAM":"표의문자","IDEOGRAPH":"표의문자","CJK":"한중일","ENCLOSED":"둘러싼","PARENTHESIZED":"괄호 안의","CIRCLED":"원 안의","PARENTHESIS":"괄호","IDEOGRAPHIC":"표의문자","MONTH":"월","DAY":"일","YEAR":"년","DEGREE":"도","CELSIUS":"섭씨","FAHRENHEIT":"화씨","UNIT":"단위","SQUARE":"정사각형","OHM":"옴","KILO":"킬로","METER":"미터","METRE":"미터","GRAM":"그램","LITER":"리터","LITRE":"리터","MILLI":"밀리","MICRO":"마이크로","NANO":"나노","PICO":"피코","PREFIX":"접두","SPACE":"공백","EM":"전각","EN":"반각","HAIR":"가는","NO":"없는","BREAK":"줄바꿈","JOINER":"연결자","NON":"비","ZERO":"영","WIDTH":"너비","HALFWIDTH":"반각","FULLWIDTH":"전각","VARIATION":"변형","SELECTOR":"선택자","REPLACEMENT":"대체","OBJECT":"객체","CONTROL":"제어","FORMAT":"형식","TAG":"태그","CANCEL":"취소","SEPARATOR":"구분자","INITIAL":"초기","FINAL":"종결","MEDIAL":"중간","ISOLATED":"독립","FORM":"형태","ABOVE":"위","BELOW":"아래","COMBINING":"결합","ENCLOSING":"둘러싸는","MODIFIER":"수식","TONE":"성조","LETTERLIKE":"문자형","PRESENTATION":"표현","VARIANT":"변형","ORNAMENT":"장식","ORNAMENTAL":"장식용","FLORAL":"꽃무늬","FLOWER":"꽃","BLOSSOM":"꽃","ASTERISK":"별표","SPARKLE":"반짝임","STAR":"별","ZODIAC":"황도대","PLANET":"행성","ASTROLOGICAL":"점성술","QUESTION":"물음표","EXCLAMATION":"느낌표","INTERROBANG":"물음느낌표","BOX":"상자","DRAWINGS":"그리기","SHADE":"음영","LIGHT":"밝은","MEDIUM":"중간","DARK":"어두운","UPPER":"위쪽","LOWER":"아래쪽","AND":"및","OR":"또는","WITH":"포함","WITHOUT":"미포함","FROM":"부터","TO":"까지"
};
export const BLOCK_KO={"Basic Latin":"기본 라틴 문자","Latin-1 Supplement":"라틴 문자 보충","Latin Extended-A":"라틴 문자 확장 A","Latin Extended-B":"라틴 문자 확장 B","IPA Extensions":"국제 음성 기호 확장","Spacing Modifier Letters":"간격 수식 문자","Combining Diacritical Marks":"결합 발음 구별 기호","Greek and Coptic":"그리스 및 콥트 문자","Cyrillic":"키릴 문자","Armenian":"아르메니아 문자","Hebrew":"히브리 문자","Arabic":"아랍 문자","Devanagari":"데바나가리 문자","Bengali":"벵골 문자","Gurmukhi":"구르무키 문자","Gujarati":"구자라트 문자","Oriya":"오리야 문자","Tamil":"타밀 문자","Telugu":"텔루구 문자","Kannada":"칸나다 문자","Malayalam":"말라얄람 문자","Thai":"태국 문자","Lao":"라오 문자","Tibetan":"티베트 문자","Myanmar":"미얀마 문자","Georgian":"조지아 문자","Ethiopic":"에티오피아 문자","Cherokee":"체로키 문자","Ogham":"오검 문자","Runic":"룬 문자","Khmer":"크메르 문자","Mongolian":"몽골 문자","General Punctuation":"일반 문장 부호","Superscripts and Subscripts":"위첨자 및 아래첨자","Currency Symbols":"통화 기호","Combining Diacritical Marks for Symbols":"기호용 결합 발음 구별 기호","Letterlike Symbols":"문자형 기호","Number Forms":"숫자 형태","Arrows":"화살표","Mathematical Operators":"수학 연산자","Miscellaneous Technical":"기타 기술 기호","Control Pictures":"제어 문자 그림","Optical Character Recognition":"광학 문자 인식","Enclosed Alphanumerics":"괄호 문자 및 숫자","Box Drawing":"상자 그리기","Block Elements":"블록 요소","Geometric Shapes":"기하학 도형","Miscellaneous Symbols":"기타 기호","Dingbats":"장식 기호","Braille Patterns":"점자 패턴","Supplemental Mathematical Operators":"추가 수학 연산자","Miscellaneous Symbols and Arrows":"기타 기호 및 화살표","Alchemical Symbols":"연금술 기호","Playing Cards":"트럼프 카드","CJK Symbols and Punctuation":"한중일 기호 및 문장 부호","Enclosed CJK Letters and Months":"둘러싼 한중일 문자 및 월","Halfwidth and Fullwidth Forms":"반각 및 전각 형태","Linear B Syllabary":"선문자 B 음절문자","Linear B Ideograms":"선문자 B 표의문자"};
export const SCRIPT_KO={"Latin":"라틴 문자","Greek":"그리스 문자","Cyrillic":"키릴 문자","Armenian":"아르메니아 문자","Hebrew":"히브리 문자","Arabic":"아랍 문자","Devanagari":"데바나가리 문자","Bengali":"벵골 문자","Gurmukhi":"구르무키 문자","Gujarati":"구자라트 문자","Tamil":"타밀 문자","Telugu":"텔루구 문자","Kannada":"칸나다 문자","Malayalam":"말라얄람 문자","Thai":"태국 문자","Lao":"라오 문자","Tibetan":"티베트 문자","Myanmar":"미얀마 문자","Georgian":"조지아 문자","Ethiopic":"에티오피아 문자","Ogham":"오검 문자","Runic":"룬 문자","Canadian_Aboriginal":"캐나다 원주민 음절문자","Vai":"바이 문자","Yi":"이 문자","Bamum":"바뭄 문자","Linear_B":"선문자 B","Braille":"점자","Cham":"참 문자","Meroitic_Cursive":"메로이트 필기체","Meroitic_Hieroglyphs":"메로이트 상형문자","Cuneiform":"쐐기문자","Cuneiform_Numbers_and_Punctuation":"쐐기문자 숫자 및 문장 부호","Thaana":"타나 문자","Tamil":"타밀 문자","Common":"공통 기호","Inherited":"상속 문자","Unknown":"미분류"};

function inRange(cp:number,a:number,b:number){return cp>=a&&cp<=b;}
export function hex(cp:number){return "U+"+cp.toString(16).toUpperCase().padStart(4,"0");}
export function koreanName(name:string){const words=name.replaceAll("_"," ").split(" ");return words.map(w=>(NAME_KO as Record<string,string>)[w]||"").filter(Boolean).join(" ")||"유니코드 문자";}
export function koreanBlock(block:string){return (BLOCK_KO as Record<string,string>)[block]||"기타 문자 영역";}
export function koreanScript(script:string){return (SCRIPT_KO as Record<string,string>)[script]||"기타 문자 체계";}
export function koreanCategory(gc:string){return (({Lu:"대문자",Ll:"소문자",Lt:"제목 문자",Lm:"수식 문자",Lo:"기타 문자",Mn:"비간격 결합 문자",Mc:"간격 결합 문자",Me:"둘러싸는 결합 문자",Nd:"십진 숫자",Nl:"문자형 숫자",No:"기타 숫자",Pc:"연결 문장 부호",Pd:"대시 문장 부호",Ps:"여는 괄호",Pe:"닫는 괄호",Pi:"여는 인용 부호",Pf:"닫는 인용 부호",Po:"기타 문장 부호",Sm:"수학 기호",Sc:"통화 기호",Sk:"수식 기호",So:"기타 기호",Zs:"공백 구분자",Zl:"줄 구분자",Zp:"문단 구분자"} as Record<string,string>)[gc]||"기타 문자");}
export type UnicodeRecord=[number,string,string,string,string];
export function glyph(r:UnicodeRecord){return ["Mn","Mc","Me"].includes(r[2])?"◌"+String.fromCodePoint(r[0]):String.fromCodePoint(r[0]);}
export function matches(r:UnicodeRecord,q:string){if(!q)return true;const [cp,name,gc,block,script]=r,upper=q.toUpperCase(),char=String.fromCodePoint(cp);return name.includes(upper)||hex(cp).includes(upper)||cp.toString(16).toUpperCase()===upper.replace(/^U\+/,"")||char===q||block.toUpperCase().includes(upper)||script.toUpperCase().includes(upper)||gc.toUpperCase()===upper;}
