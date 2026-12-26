import{r as Z,j as P}from"./index-D1cOBIoW.js";import{ay as dt,az as gt}from"./routes-CzSvP_cX.js";function _e(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var K=_e();function Ye(t){K=t}var W={exec:()=>null};function X(t){let e=[];return n=>{let r=Math.max(0,Math.min(3,n-1)),s=e[r];return s||(s=t(r),e[r]=s),s}}function f(t,e=""){let n=typeof t=="string"?t:t.source,r={replace:(s,l)=>{let i=typeof l=="string"?l:l.source;return i=i.replace(S.caret,"$1"),n=n.replace(s,i),r},getRegex:()=>new RegExp(n,e)};return r}var Se=((t="")=>{try{return!!new RegExp("(?<=1)(?<!1)"+t)}catch{return!1}})(),Ke="^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)",S={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,listInterruptsParagraph:/^ {0,3}(?:[*+-]|0{0,8}1[.)])[ \t]+[^ \t\n]/,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^( {1,3})(?:`{3}|~{3})/,beginningSpace:/^[ \t]{1,3}/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,multipleSpaceGlobal:/\s+/g,multipleSpaceTabGlobal:/[ \t\r\n]+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,textIndentedContinuation:/^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,blockquoteMarkerWhitespace:/^( {0,3}>)(\t[ \t]*)/gm,blockquoteFenceOpen:/^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/,blockquoteFenceClose:/^ {0,3}(`{3,}|~{3,})[ \t]*$/,blockquoteListItemStart:/^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/,nestedBlockMarker:/^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/,listSetextUnderline:/^ {0,3}(?:=+|-+)[ \t]*$/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\][ \t]+\S/,listReplaceTask:/^\[[ xX]\][ \t]+/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableHeader:new RegExp(Ke+"(?:\\n|$)"),tableDelimiter:/[:|]/,tableContent:/[^ \t\r\n]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,numericCharacterReferenceOrAmpersand:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:t=>new RegExp(`^( {0,3}${t})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:X(t=>new RegExp(`^ {0,${t}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:X(t=>new RegExp(`^ {0,${t}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:X(t=>new RegExp(`^ {0,${t}}(?:\`{3,}(?=[^\`\\n]*(?:\\n|$))|~~~)`)),headingBeginRegex:X(t=>new RegExp(`^ {0,${t}}#{1,6}(?:[ \\t\\n]|$)`)),pedanticHeadingBeginRegex:X(t=>new RegExp(`^ {0,${t}}#`)),htmlBeginRegex:X(t=>new RegExp(`^ {0,${t}}(?:</?(?:${$e})(?:[ \\t]+|\\n|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,"i")),blockquoteBeginRegex:X(t=>new RegExp(`^ {0,${t}}>`)),nestedContainerMarkers:/^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/,listTextInterrupt:/^(?:[><]|#{1,6}(?:[ \t]|$)|```|~~~|(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)|(?:=+|-+)[ \t]*$|(?:[-*_][ \t]*){3,}$)|\|/},ft=/^(?:[ \t]*(?:\n|$))+/,kt=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,mt=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/,ae=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,xt=/^ {0,3}(#{1,6})(?=[ \t\n]|$)(.*)(?:\n+|$)/,oe=/ {0,3}#{1,6}(?:[ \t\n]|$)/,Pe=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,$e="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",ce=f(" {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag",$e).getRegex(),et=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?![ \t]*\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/,tt=t=>f(et).replace(/bull/g,Pe).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,t).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/\|table/g,"").replace(/html/g,ce).getRegex(),Oe=tt(oe),Fe=f(et).replace(/bull/g,Pe).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,oe).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).replace(/html/g,ce).getRegex(),Ce=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,bt=/^[^\n]+/,Ee=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/,St=f(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",Ee).replace("title",/(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\\n]|\n(?!\n))*'|\((?:\\[\s\S]|[^()\\])*\))/).getRegex(),Rt=f(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,Pe).getRegex(),Ae=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,wt=f("^ {0,3}(?:<(script|pre|style|textarea)(?:[\\s>]|$)[\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",Ae).replace("tag",$e).replace("attribute",/[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex(),Be=(t,e=oe)=>f(Ce).replace("hr",ae).replace("heading",e).replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",t).replace("html",ce).getRegex(),yt=Be(S.listInterruptsParagraph),nt=/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/,Tt=Be(nt),He=/ {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/,rt=t=>f(/^(first)(?:next)*/).replace("first",f(He).replace("blank",/[ \t]*(?:\n|$)| {4}/).getRegex()).replace("next",f(He).replace("blank",/[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g,t).getRegex(),_t=rt(Tt),De={blockquote:_t,code:kt,def:St,fences:mt,heading:xt,hr:ae,html:wt,lheading:Oe,lheadingAfterDef:f(Oe).replace("(?: {4}| {0,3}\\t)|","").getRegex(),list:Rt,newline:ft,paragraph:yt,table:W,text:bt},Pt=f(Ke+"(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",ae).replace("heading",oe).replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list"," {0,3}(?:[*+-]|0{0,8}1[.)])[ \\t]").replace("html",ce).getRegex(),$t={...De,lheading:Fe,lheadingAfterDef:f(Fe).replace("(?: {4}| {0,3}\\t)|","").getRegex(),table:Pt,paragraph:f(Ce).replace("hr",ae).replace("heading",oe).replace("|lheading","").replace("table",S.tableHeader).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",S.listInterruptsParagraph).replace("html",ce).getRegex()},st=/ {0,3}#{1,6}(?:\s|$)/,Ct=tt(st),Et={...De,blockquote:rt(Be(nt,st)),html:f(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace("comment",Ae).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:W,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:f(Ce).replace("hr",ae).replace("heading",` *#{1,6} *[^
]`).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").replace("lheading",Ct).getRegex()},At=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,Bt=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,it=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,Dt=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,H=/[\p{P}\p{S}]/u,ne=/[\s\p{P}\p{S}]/u,re=/[^\s\p{P}\p{S}]/u,vt=f(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,ne).getRegex(),It=/[\p{Pi}\p{Ps}"']/u,lt=/(?!~)[\p{P}\p{S}]/u,Lt=/(?!~)[\s\p{P}\p{S}]/u,zt=/(?:[^\s\p{P}\p{S}]|~)/u,Ot=f(/link|precode-code|html/,"g").replace("link",/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-",Se?"(?<!`)()":"(^^|[^`])").replace("code",/(?<b>`+)[^`]+\k<b>(?!`)/).replace("html",/<(?! )[^<>]*?>/).getRegex(),at=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,Ft=f(at,"u").replace(/punct/g,H).getRegex(),Ht=f(at,"u").replace(/punct/g,lt).getRegex(),Gt=/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,jt=f(Gt,"u").replace(/openQuote/g,It).replace(/punct/g,H).getRegex(),ot="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",Nt=f(ot,"gu").replace(/notPunctSpace/g,re).replace(/punctSpace/g,ne).replace(/punct/g,H).getRegex(),qt=f(ot,"gu").replace(/\(\?=\[\\s\]\|\$\)/g,"(?=~*(?:[\\s]|$))").replace(/\(\?=punctSpace\|\$\)/g,"(?=~*(?:punctSpace|$))").replace(/\(\?=notPunctSpace\)/g,`(?=~*${re.source})`).replace(/\(\?=punct\)/g,"(?=~*punct)").replace(/notPunctSpace/g,zt).replace(/punctSpace/g,Lt).replace(/punct/g,lt).getRegex(),Ut="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)",Vt=f(Ut,"gu").replace(/notPunctSpace/g,re).replace(/punctSpace/g,ne).replace(/punct/g,H).getRegex(),Mt=f("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,re).replace(/punctSpace/g,ne).replace(/punct/g,H).getRegex(),Zt="^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)",Xt=f(Zt,"gu").replace(/notPunctSpace/g,re).replace(/punctSpace/g,ne).replace(/punct/g,H).getRegex(),Qt=f(/^~~?(?:((?!~)punct)|[^\s~])/,"u").replace(/punct/g,H).getRegex(),Wt="^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)",Jt=f(Wt,"gu").replace(/notPunctSpace/g,re).replace(/punctSpace/g,ne).replace(/punct/g,H).getRegex(),Yt=f(/\\(punct)/,"gu").replace(/punct/g,H).getRegex(),Kt=f(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/,"gu").replace(/punct/g,H).getRegex(),en=f(/^<(scheme:[^ \x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),tn=f(Ae).replace("(?:-->|$)","-->").getRegex(),nn=f("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",tn).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),ct=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,pe=f(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets",ct).getRegex(),ge=/\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/,rn=f(/\((?:char)*\)/).replace("char",ge).getRegex(),sn=f(/\((?:char|p1)*\)/).replace("char",ge).replace("p1",rn).getRegex(),ln=f(/\((?:char|p2)*\)/).replace("char",ge).replace("p2",sn).getRegex(),an=f(/(?!<)(?:char|p3)+/).replace("char",ge).replace("p3",ln).getRegex(),on=f(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label",pe).replace("href",f(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace("bareHref",an).getRegex()).replace("title",/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^()\\])*\)/).getRegex(),cn=f(/^!?\[(label)\]\[(ref)\]/).replace("label",pe).replace("ref",Ee).getRegex(),un=f(/^!?\[(ref)\](?:\[\])?/).replace("ref",Ee).getRegex(),Ge=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,pn=f(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets",ct).getRegex(),hn=f("reflink|nolink(?!\\()","g").replace("reflink",f(/^!?\[(label)\]\[(ref)\]/).replace("label",pn).replace("ref",Ge).getRegex()).replace("nolink",f(/^!?\[(ref)\](?:\[\])?/).replace("ref",Ge).getRegex()).getRegex(),je=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,dn=/[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/,gn=f(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,dn).getRegex(),ve={_backpedal:W,anyPunctuation:Yt,anyPunctuationOutsideCode:Kt,autolink:en,blockSkip:Ot,br:it,code:Bt,del:W,delLDelim:W,delRDelim:W,emStrongLDelim:Ft,emStrongRDelimAst:Nt,emStrongRDelimUnd:Mt,escape:At,link:on,nolink:un,punctuation:vt,reflink:cn,reflinkSearch:hn,tag:nn,text:Dt,url:W},fn={...ve,emStrongLDelim:jt,emStrongRDelimAst:Vt,emStrongRDelimUnd:Xt,link:f(/^!?\[(label)\]\((.*?)\)/).replace("label",pe).getRegex(),reflink:f(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",pe).getRegex()},Re={...ve,emStrongRDelimAst:qt,emStrongLDelim:Ht,delLDelim:Qt,delRDelim:Jt,url:f(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol",gn).replace("protocol",je).replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:f(/^(?:[A-Za-z0-9.+-]+(?=@)|[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocolStart(?:protocol):\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace("protocolStart",Se?"(?<![a-zA-Z])":"").replace("protocol",je).replace(/emailProtocol/g,/(?:mailto|xmpp):/).replace("wwwStart",Se?"(?<![^\\s*_~(])www\\.":"www\\.").getRegex()},kn={...Re,br:f(it).replace("{2,}","*").getRegex(),text:f(Re.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},ue={normal:De,gfm:$t,pedantic:Et},ie={normal:ve,gfm:Re,breaks:kn,pedantic:fn},mn={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Ne=t=>mn[t];function B(t,e){if(e){if(S.escapeTest.test(t))return t.replace(S.escapeReplace,Ne)}else if(S.escapeTestNoEncode.test(t))return t.replace(S.escapeReplaceNoEncode,Ne);return t}function xn(t){return S.numericCharacterReference.test(t)?t.replace(S.numericCharacterReferenceOrAmpersand,(e,n,r)=>{if(n===void 0&&r===void 0)return"&amp;";let s=n===void 0?Number.parseInt(r,16):Number.parseInt(n,10);return s===0||s>1114111||s>=55296&&s<=57343?"�":s===38?"&amp;":String.fromCodePoint(s)}):t}function qe(t){try{t=encodeURI(t).replace(S.percentDecode,"%")}catch{return null}return t}function xe(t,e){let n=t.replace(S.findPipe,(l,i,a)=>{let o=!1,h=i;for(;--h>=0&&a[h]==="\\";)o=!o;return o?"|":" |"}),r=n.split(S.splitPipe),s=0;if(S.tableContent.test(r[0])||r.shift(),r.length>0&&!S.tableContent.test(r[r.length-1])&&r.pop(),e)if(r.length>e)r.splice(e);else for(;r.length<e;)r.push("");for(;s<r.length;s++){let l=r[s],i=l.search(S.tableContent);if(i===-1){r[s]="";continue}let a=l.length;for(;!S.tableContent.test(l[a-1]);)a--;r[s]=l.slice(i,a).replace(S.slashPipe,"|")}return r}function U(t,e,n){let r=t.length;if(r===0)return"";let s=0;for(;s<r&&t.charAt(r-s-1)===e;)s++;return t.slice(0,r-s)}function Ue(t){let e=t.split(`
`),n=e.length-1;for(;n>=0&&S.blankLine.test(e[n]);)n--;return e.length-n<=2?t:e.slice(0,n+1).join(`
`)}function he(t,e=!1){let n=e?S.multipleSpaceGlobal:S.multipleSpaceTabGlobal;return t.trim().replace(n," ").toLowerCase().toUpperCase().toLowerCase()}function Ve(t,e){if(t.indexOf(e[0])===-1&&t.indexOf(e[1])===-1)return-1;let n=0;for(let r=0;r<t.length;r++)if(t[r]==="\\")r++;else if(t[r]===e[0])n++;else if(t[r]===e[1]&&(n--,n<0))return r;return n>0?-2:-1}var te=new WeakMap;function Ie(t){let e={"*":-1,_:-1},n=-1,r=t.length;for(let s=0;s<r;s++){let l=t[s];if(l!=="*"&&l!=="_"&&l!=="~")continue;let i=s===0?`
`:t[s-1],a=s+1;for(;a<r&&t[a]===l;)a++;i!==" "&&i!=="	"&&i!==`
`&&i!=="\r"&&i!=="\f"&&(l==="~"?n=s:e[l]=s),s=a-1}return{maskedSrc:t,lastPossibleEmStrongCloserIndex:e,lastPossibleDelCloserIndex:n}}function bn(t,e){let n=Ie(e),r=te.get(t);r?r.push(n):te.set(t,[n])}function Sn(t){let e=te.get(t);e&&(e.pop(),e.length===0&&te.delete(t))}function ut(t,e,n){let r=te.get(t)?.at(-1);return r&&r.maskedSrc===e?r.lastPossibleEmStrongCloserIndex[n]:Ie(e).lastPossibleEmStrongCloserIndex[n]}function pt(t,e){let n=te.get(t)?.at(-1);return n&&n.maskedSrc===e?n.lastPossibleDelCloserIndex:Ie(e).lastPossibleDelCloserIndex}function le(t,e=0){let n=e,r="";for(let s of t)if(s==="	"){let l=4-n%4;r+=" ".repeat(l),n+=l}else r+=s,n++;return r}function Rn(t){let e,n=!1;return t.map(r=>{if(n)return r;let{depth:s,expanded:l,keptIndent:i,content:a}=wn(r,e?.depth??1/0);if(e?.depth!==s&&(e=void 0),e){let h=S.blockquoteFenceClose.exec(a)?.[1];return!h||h[0]!==e.marker[0]||h.length<e.marker.length?i:(e=void 0,l)}if(n=S.blockquoteListItemStart.test(a),n)return r;let o=S.blockquoteFenceOpen.exec(a)?.[1];return o&&(e={marker:o,depth:s}),l}).join(`
`)}function wn(t,e){let n=0,r=0,s=0,l=0,i="";for(;s<e;){let c=n,d=r;for(;t[c]===" "||t[c]==="	";)d+=Me(t[c],d),c++;if(t[c]!==">"||d-l>3)break;i+=" ".repeat(d-r)+">",s++,n=c+1,r=d+1,l=t[n]===" "||t[n]==="	"?r+1:r}if(s===0)return{depth:s,expanded:t,keptIndent:t,content:t};let a="",o="";for(;(t[n]===" "||t[n]==="	")&&r<l+4;){let c=Me(t[n],r);a+=" ".repeat(c),o+=r<l&&c>1?" ".repeat(c):t[n],r+=c,n++}let h=t.slice(n);return{depth:s,expanded:i+a+h,keptIndent:i+o+h,content:" ".repeat(Math.max(0,r-l))+h}}function Me(t,e){return t==="	"?4-e%4:1}function yn(t,e){let n="";for(let r=0;r<t.length;r++){if(t[r]==="`"){let s=e.inline.code.exec(t.slice(r));if(s){n+=s[0],r+=s[0].length-1;continue}}if(t[r]==="\\"&&(t[r+1]==="["||t[r+1]==="]")){n+=t[r+1],r++;continue}n+=t[r]}return n}function Ze(t,e,n,r,s){let l=e.href,i=e.title||null,a=yn(t[1],s),o=t[0].charAt(0)==="!",h=r.state.inLink,c=r.state.linkEmitted,d=r.state.inRawBlock;r.state.inLink=!0,r.state.linkEmitted=!1;let p=r.inlineTokens(a),u=r.state.linkEmitted;if(r.state.linkEmitted=c,r.state.inLink=h,!o){if(u){r.state.inRawBlock=d;return}r.state.linkEmitted=!0}return{type:o?"image":"link",raw:n,href:l,title:i,text:a,tokens:p}}function Tn(t,e,n,r){let s=t.match(n.other.indentCodeCompensation);if(s===null)return e;let l=s[1].length;return e.split(`
`).map(i=>{let a=i.match(n.other.beginningSpace);if(a===null)return i;let[o]=a,h=o.indexOf("	");if(h!==-1&&h<l){if(r)return" ".repeat(4-l)+i.slice(h+1);if(t[l]==="~")return i}return i.slice(Math.min(o.length,l))}).join(`
`)}function Xe(t,e,n){let r=t,s;for(;!e.test(r)&&(s=n.other.nestedBlockMarker.exec(r));)r=r.slice(s[0].length);return r}function Qe(t,e,n,r){if(!e.includes("<"))return!1;for(let s=0;s<e.length;s++){if(e[s]==="\\"){s++;continue}if(e[s]==="`"){let a=r.inline.code.exec(e.slice(s));if(a){s+=a[0].length-1;continue}}if(e[s]!=="<")continue;let l=t.slice(n+s),i=r.inline.tag.exec(l)||r.inline.autolink.exec(l);if(i){if(i[0].length>e.length-s)return!0;s+=i[0].length-1}}return!1}var J=class{options;rules;lexer;constructor(t){this.options=t||K}space(t){let e=this.rules.block.newline.exec(t);if(e&&e[0].length>0)return{type:"space",raw:e[0]}}code(t){if(!this.options.pedantic&&this.lexer?.state.lastToken?.type==="def")return;let e=this.rules.block.code.exec(t);if(e){let n=this.options.pedantic?e[0]:Ue(e[0]),r=n.replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:n,codeBlockStyle:"indented",text:r}}}fences(t){let e=this.rules.block.fences.exec(t);if(e){let n=e[0],r=Tn(n,e[3]||"",this.rules,this.lexer.state.top&&!this.lexer.state.inBlockquote);e[3]!==void 0&&(r===""||r.endsWith(`
`))&&(r+=`
`);let s=e[2];if(s){let l=0,i=s.length;for(;l<i&&(s[l]===" "||s[l]==="	");)l++;for(;i>l&&(s[i-1]===" "||s[i-1]==="	");)i--;s=s.slice(l,i).replace(this.rules.inline.anyPunctuation,"$1")}return{type:"code",raw:n,lang:s,text:r}}}heading(t){let e=this.rules.block.heading.exec(t);if(e){let n=e[2].trim();if(this.rules.other.endingHash.test(n)){let r=U(n,"#");(this.options.pedantic||!r||this.rules.other.endingSpaceTabChar.test(r))&&(n=r.trim())}return{type:"heading",raw:U(e[0],`
`),depth:e[1].length,text:n,tokens:this.lexer.inline(n)}}}hr(t){let e=this.rules.block.hr.exec(t);if(e)return{type:"hr",raw:U(e[0],`
`)}}blockquote(t){let e=this.rules.block.blockquote.exec(t);if(e){let n=U(e[0],`
`).split(`
`),r="",s="",l=[];for(;n.length>0;){let i=!1,a=[],o;for(o=0;o<n.length;o++)if(this.rules.other.blockquoteStart.test(n[o]))a.push(n[o]),i=!0;else if(!i)a.push(n[o]);else break;n=n.slice(o);let h=a.join(`
`),c=(this.lexer.state.top&&!this.lexer.state.inBlockquote&&h.includes("	")?Rn(a):h).replace(this.rules.other.blockquoteMarkerWhitespace,(g,m,T)=>T.startsWith(" ")?m+" "+T.slice(1):m+le(T,m.length)).replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");r=r?`${r}
${h}`:h,s=s?`${s}
${c}`:c;let d=this.lexer.state.top,p=this.lexer.state.inBlockquote,u=this.lexer.state.lastToken;if(this.lexer.state.top=!0,this.lexer.state.inBlockquote=!0,this.lexer.blockTokens(c,l,!0),this.lexer.state.top=d,this.lexer.state.inBlockquote=p,n.length===0)break;let k=l.length-1;for(;!this.options.pedantic&&k>=0&&l[k].type==="space";)k--;let b=l[k],_=l.slice(k+1).map(g=>g.raw).join("");if(b?.type==="code"||b?.type==="heading"||b?.type==="hr"||b?.type==="html"||b?.type==="table")break;if(b?.type==="blockquote"){let g=b,m=n.join(`
`),T=g.raw+_+`
`+m.replace(this.rules.other.blockquoteSetextReplace2,"");this.lexer.state.inBlockquote=!0,this.lexer.state.lastToken=l[k-1];let x=this.blockquote(T);this.lexer.state.inBlockquote=p,this.lexer.state.lastToken=u,l.splice(k,l.length-k,x);let $=T.substring(x.raw.length).replace(/^\n/,""),C=$?$.split(`
`).length:0,E=C?n.slice(0,-C):n;if(E.length>0&&(r=`${r}
${E.join(`
`)}`),s=s.substring(0,s.length-_.length-g.text.length)+x.text,n=n.slice(E.length),n.length>0&&this.rules.other.blockquoteStart.test(n[0]))continue;break}else if(b?.type==="list"){let g=b,m=g.raw+_+`
`+n.join(`
`);this.lexer.state.inBlockquote=!0,this.lexer.state.lastToken=l[k-1];let T=this.list(m);this.lexer.state.top=d,this.lexer.state.inBlockquote=p,this.lexer.state.lastToken=u,l.splice(k,l.length-k,T);let x=g.raw.length+_.length,$=T.raw.length>x?m.slice(x+1,T.raw.length).split(`
`).length:0;if($>0){let C=n.slice(0,$).join(`
`);r=`${r}
${C}`,s=`${s}
${C}`}if(n=n.slice($),n.length>0&&!this.rules.other.blockquoteStart.test(n[0]))break;continue}}return{type:"blockquote",raw:r,tokens:l,text:s}}}list(t){let e=this.rules.block.list.exec(t);if(e){if(!this.options.pedantic&&this.lexer.state.lastToken?.type==="text"&&!this.rules.other.listInterruptsParagraph.test(t))return;let n=t,r=()=>n.length-t.length,s=e[1].trim(),l=s.length>1,i={type:"list",raw:"",ordered:l,start:l?+s.slice(0,-1):"",loose:!1,items:[]};s=l?`\\d{1,9}\\${s.slice(-1)}`:`\\${s}`,this.options.pedantic&&(s=l?s:"[*+-]");let a=this.rules.other.listItemRegex(s),o=!1;for(;t;){let p=!1,u="";if(!(e=a.exec(t))||this.rules.block.hr.test(t))break;let k=r();t=t.substring(e[0].length);let b=e[2].split(`
`,1)[0],_=e[1].length,g=this.options.pedantic?le(b,_):b.replace(this.rules.other.leadingSpaceTab,C=>le(C,_)),m=t.split(`
`,1)[0],T=!g.trim(),x=0;if(this.options.pedantic?(x=2,u=g.trimStart()):T?x=_+1:(x=g.search(this.rules.other.nonSpaceChar),x=x>4?1:x,u=g.slice(x),g=u,x+=_),T&&this.rules.other.blankLine.test(m)&&(t=t.substring(m.length+1),p=!0),!p){let C=this.rules.other.nextBulletRegex(x),E=this.rules.other.hrRegex(x),L=this.rules.other.fencesBeginRegex(x),I=this.options.pedantic?this.rules.other.pedanticHeadingBeginRegex(x):this.rules.other.headingBeginRegex(x),F=this.rules.other.htmlBeginRegex(x),G=this.rules.other.blockquoteBeginRegex(x),y=!1,R=this.options.pedantic?-2:-1,D=0,v=0;for(;t;){let V=t.split(`
`,1)[0],j;if(m=V,this.options.pedantic?(m=m.replace(this.rules.other.listReplaceNesting,"  "),j=m):j=m.replace(this.rules.other.leadingSpaceTab,N=>le(N)),L.test(m)||I.test(m)||F.test(m)||G.test(m)||C.test(m)||E.test(m))break;if(j.search(this.rules.other.nonSpaceChar)>=x||!m.trim())u+=`
`+j.slice(x),y=!1;else{if(T)break;if(R>-2&&v<=u.length){for(let A of u.slice(v).split(`
`)){let ee=A.search(this.rules.other.nonSpaceChar);if(R>=0&&ee>=0&&(ee>=R+4||!this.rules.other.listTextInterrupt.test(A.slice(ee))))continue;R=-1;let q=A.includes("	")?A:Xe(A,E,this.rules),se=q.search(this.rules.other.nonSpaceChar);if(se<0||se>3)continue;let me=q.slice(se);if(!this.rules.other.listTextInterrupt.test(me))R=A.length-me.length,D=q===A?R+4:0;else if("`~<".includes(me[0])){R=-2;break}}v=u.length+1}let N=g;if(!this.options.pedantic&&!u.includes(`
`)&&!g.includes("	")&&(N=Xe(g,E,this.rules),!N.trim()))break;let fe=N.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4;if(fe&&R<0||L.test(N)||I.test(N)||F.test(N)||E.test(N))break;if(!this.options.pedantic&&!y){let A=g.replace(this.rules.other.nestedContainerMarkers,"");if(this.rules.block.fences.test(A)||this.rules.block.heading.test(A)||this.rules.block.hr.test(A))break}let ze=!this.options.pedantic&&this.rules.other.listSetextUnderline.test(m)&&(fe||!m.includes("	")&&this.rules.block.lheading.test(`${g}
${m}`))?" ".repeat(fe?D:4)+m.trimStart():m,ke=!this.options.pedantic&&!y&&j.startsWith("    ")?this.rules.block.list.exec(g):null;if(ke?.[2]){let A=ke[1].length,ee=ke[2].replace(this.rules.other.leadingSpaceTab,se=>le(se,A)),q=ee.search(this.rules.other.nonSpaceChar);q>0&&q<=4&&!this.rules.other.nestedBlockMarker.test(ee.slice(q))&&j.search(this.rules.other.nonSpaceChar)>=A+q&&this.rules.other.listInterruptsParagraph.test(j.slice(A+q))&&(ze=`    ${j}`)}u+=`
`+ze,v=u.length+1,y=!0}T=!m.trim(),t=t.substring(V.length+1),g=j.slice(x)}}let $=n.slice(k,r());i.loose||(o?i.loose=!0:this.rules.other.doubleBlankLine.test($)&&(o=!0)),i.items.push({type:"list_item",raw:$,task:!!this.options.gfm&&this.rules.other.listIsTask.test(u),loose:!1,text:u,tokens:[]})}let h=i.items.at(-1);if(h)h.raw=h.raw.trimEnd(),h.text=h.text.trimEnd();else return;i.raw=n.slice(0,r()).trimEnd();let c=[],d=this.lexer.state.top;for(let p of i.items)if(this.lexer.state.top=!1,c.push(this.lexer.inlineQueue.length),p.tokens=this.lexer.blockTokens(p.text,[]),!i.loose){let u=p.tokens.filter(b=>b.type==="space"),k=u.length>0&&u.some(b=>this.rules.other.anyLine.test(b.raw));i.loose=k}this.lexer.state.top=d;for(let p=0;p<i.items.length;p++){let u=i.items[p],k=u.tokens[0];if(u.task&&(k?.type==="text"||k?.type==="paragraph")){u.text=u.text.replace(this.rules.other.listReplaceTask,""),k.raw=k.raw.replace(this.rules.other.listReplaceTask,""),k.text=k.text.replace(this.rules.other.listReplaceTask,"");let b=this.lexer.inlineQueue;for(let g=c[p];g<b.length;g++)if(b[g].tokens===k.tokens){b[g].src=b[g].src.replace(this.rules.other.listReplaceTask,"");break}let _=this.rules.other.listTaskCheckbox.exec(u.raw);if(_){let g={type:"checkbox",raw:_[0]+" ",checked:_[0]!=="[ ]"};u.checked=g.checked,i.loose?u.tokens[0]&&["paragraph","text"].includes(u.tokens[0].type)&&"tokens"in u.tokens[0]&&u.tokens[0].tokens?(u.tokens[0].raw=g.raw+u.tokens[0].raw,u.tokens[0].text=g.raw+u.tokens[0].text,u.tokens[0].tokens.unshift(g)):u.tokens.unshift({type:"paragraph",raw:g.raw,text:g.raw,tokens:[g]}):u.tokens.unshift(g)}}else u.task&&(u.task=!1)}if(i.loose)for(let p of i.items){p.loose=!0;for(let u of p.tokens)u.type==="text"&&(u.type="paragraph")}return i}}html(t){let e=this.rules.block.html.exec(t);if(e){let n=this.lexer.state.lastToken?.type;if(!this.options.pedantic&&(n==="paragraph"||n==="text")&&!this.rules.other.htmlBeginRegex(4).test(t))return;let r=Ue(e[0]);return{type:"html",block:!0,raw:r,pre:e[1]==="pre"||e[1]==="script"||e[1]==="style",text:r}}}def(t){let e=this.rules.block.def.exec(t);if(e){if(!this.rules.other.startAngleBracket.test(e[2])&&Ve(e[2],"()")!==-1)return;let n=he(e[1],this.options.pedantic),r=e[2]?e[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",s=e[3]?e[3].substring(1,e[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):e[3];return{type:"def",tag:n,raw:U(e[0],`
`),href:r,title:s}}}table(t){let e,n;if(this.options.gfm&&!this.options.pedantic){let i=this.rules.other.tableHeader.exec(t);if(!i||!this.rules.other.tableDelimiter.test(i[2])||(e=xe(i[1]),n=i[2].replace(this.rules.other.tableAlignChars,"").split("|"),e.length!==n.length))return}let r=this.rules.block.table.exec(t);if(!r||!this.rules.other.tableDelimiter.test(r[2]))return;e??=xe(r[1]),n??=r[2].replace(this.rules.other.tableAlignChars,"").split("|");let s=this.rules.other.tableContent.test(r[3]??"")?r[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],l={type:"table",raw:U(r[0],`
`),header:[],align:[],rows:[]};if(e.length===n.length){for(let i of n)this.rules.other.tableAlignRight.test(i)?l.align.push("right"):this.rules.other.tableAlignCenter.test(i)?l.align.push("center"):this.rules.other.tableAlignLeft.test(i)?l.align.push("left"):l.align.push(null);for(let i=0;i<e.length;i++)l.header.push({text:e[i],tokens:this.lexer.inline(e[i]),header:!0,align:l.align[i]});for(let i of s)l.rows.push(xe(i,l.header.length).map((a,o)=>({text:a,tokens:this.lexer.inline(a),header:!1,align:l.align[o]})));return l}}lheading(t){let e=(!this.options.pedantic&&this.lexer?.state.lastToken?.type==="def"?this.rules.block.lheadingAfterDef:this.rules.block.lheading).exec(t);if(e){let n=e[1].trim();return{type:"heading",raw:U(e[0],`
`),depth:e[2].charAt(0)==="="?1:2,text:n,tokens:this.lexer.inline(n)}}}paragraph(t){let e=this.rules.block.paragraph.exec(t);if(e){let n=e[1].charAt(e[1].length-1)===`
`?e[1].slice(0,-1):e[1];return{type:"paragraph",raw:e[0],text:n,tokens:this.lexer.inline(n)}}}text(t){let e=this.rules.block.text.exec(t);if(e){let n=e[0],r=e[0],s=this.rules.other.textIndentedContinuation.exec(t.slice(n.length));return s&&(n+=s[0],r+=s[0].replace(this.rules.other.codeRemoveIndent,"")),{type:"text",raw:n,text:r,tokens:this.lexer.inline(r)}}}escape(t){if(t.charCodeAt(0)!==92)return;let e=this.rules.inline.escape.exec(t);if(e)return{type:"escape",raw:e[0],text:e[1]}}tag(t){if(t.charCodeAt(0)!==60)return;let e=this.rules.inline.tag.exec(t);if(e)return!this.lexer.state.inLink&&this.rules.other.startATag.test(e[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(e[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(e[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(e[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:e[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:e[0]}}link(t){if(this.lexer.state.linkParenPossible===!1)return;let e=t.charCodeAt(0);if(e!==91&&e!==33)return;let n=this.rules.inline.link.exec(t);if(n){let r=n[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&Qe(t,n[1],r,this.rules))return;let s=n[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(s)){if(!this.rules.other.endAngleBracket.test(s))return;let o=U(s.slice(0,-1),"\\");if((s.length-o.length)%2===0)return}else{let o=Ve(n[2],"()");if(o===-2)return;if(o>-1){let h=(n[0].indexOf("!")===0?5:4)+n[1].length+o;n[2]=n[2].substring(0,o),n[0]=n[0].substring(0,h).trim(),n[3]=""}}let l=U(n[0].slice(0,-1),"\\");if((n[0].length-l.length)%2===0)return;let i=n[2],a="";if(this.options.pedantic){let o=this.rules.other.pedanticHrefTitle.exec(i);o&&(i=o[1],a=o[3])}else a=n[3]?n[3].slice(1,-1):"";return this.options.pedantic&&(i=i.trim()),this.rules.other.startAngleBracket.test(i)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(s)?i=i.slice(1):i=i.slice(1,-1)),Ze(n,{href:i&&i.replace(this.rules.inline.anyPunctuation,"$1"),title:a&&a.replace(this.rules.inline.anyPunctuation,"$1")},n[0],this.lexer,this.rules)}}reflink(t,e){let n=t.charCodeAt(0);if(n!==91&&n!==33)return;let r;if((r=this.rules.inline.reflink.exec(t))||(r=this.rules.inline.nolink.exec(t))){let s=r[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&Qe(t,r[1],s,this.rules))return;let l=e[he(r[2]||r[1],this.options.pedantic)];if(!l){let i=r[0].charAt(0);return{type:"text",raw:i,text:i}}return Ze(r,l,r[0],this.lexer,this.rules)}}emStrong(t,e,n=""){let r=this.rules.inline.emStrongLDelim.exec(t);if(!r||!r[1]&&!r[2]&&!r[3]&&!r[4])return;let s=r[0][0],l=n===s,i=e.length-t.length,a=i;for(;!this.options.pedantic&&a>0&&e[a-1]===s;)a--;let o=[...e.slice(Math.max(0,a-2),a)].at(-1)??"",h=o==="*"||o==="_"||!!this.rules.inline.punctuation.exec(o);a<i&&(n=o);let c=a<i?h:n==="*"||n==="_"||!!this.rules.inline.punctuation.exec(n);if(r[4]&&n.match(this.rules.other.unicodeAlphaNumeric))return;let d=r[1]||r[3]||"";if(!d||!n||c){let p=[...r[0]].length-1,u,k,b=p,_=0,g=i-a+p,m=!this.options.pedantic&&!!o.trim()&&(!!d||s==="*"&&!h);if(s!=="*"&&s!=="_")return;let T=s==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd,x=ut(this,e,s),$=e.length-t.length+p;if(x<$)return;e=e.slice(-1*t.length+p);let C=x-$;for(T.lastIndex=0;(r=T.exec(e))!==null&&!(r.index>C);){if(u=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!u)continue;k=[...u].length;let E=k>b-p;if(r[3]||r[4]){b+=k;continue}else if((r[5]||r[6]||m&&E)&&g%3&&!((g+k)%3)){if(l&&(r[5]||r[6]))break;_+=k;continue}if(b-=k,b>0)continue;k=Math.min(k,k+b+_);let L=[...r[0]][0].length,I=t.slice(0,p+r.index+L+k);if(Math.min(p,k)%2){let G=I.slice(1,-1);return{type:"em",raw:I,text:G,tokens:this.lexer.inlineTokens(G)}}let F=I.slice(2,-2);return{type:"strong",raw:I,text:F,tokens:this.lexer.inlineTokens(F)}}}}codespan(t){if(t.charCodeAt(0)!==96)return;let e=this.rules.inline.code.exec(t);if(e){let n=e[2].replace(this.rules.other.newLineCharGlobal," "),r=this.rules.other.nonSpaceChar.test(n),s=this.rules.other.startingSpaceChar.test(n)&&this.rules.other.endingSpaceChar.test(n);return r&&s&&(n=n.substring(1,n.length-1)),{type:"codespan",raw:e[0],text:n}}}br(t){let e=t.charCodeAt(0);if(e!==32&&e!==92&&e!==10)return;let n=this.rules.inline.br.exec(t);if(n)return{type:"br",raw:n[0]}}del(t,e,n=""){if(t.charCodeAt(0)!==126)return;let r=this.rules.inline.delLDelim.exec(t);if(r&&(!r[1]||!n||this.rules.inline.punctuation.exec(n))){let s=[...r[0]].length-1,l,i,a=s,o=this.rules.inline.delRDelim,h=pt(this,e),c=e.length-t.length+s;if(h<c)return;e=e.slice(-1*t.length+s);let d=h-c;for(o.lastIndex=0;(r=o.exec(e))!==null&&!(r.index>d);){if(l=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!l||(i=[...l].length,i!==s))continue;if(r[3]||r[4]){a+=i;continue}if(a-=i,a>0)continue;i=Math.min(i,i+a);let p=[...r[0]][0].length,u=t.slice(0,s+r.index+p+i),k=u.slice(s,-s);return{type:"del",raw:u,text:k,tokens:this.lexer.inlineTokens(k)}}}}autolink(t){if(t.charCodeAt(0)!==60)return;let e=this.rules.inline.autolink.exec(t);if(e){let n,r;return e[2]==="@"?(n=e[1],r="mailto:"+n):(n=e[1],r=n),{type:"link",raw:e[0],text:n,href:r,autolink:!0,tokens:[{type:"text",raw:n,text:n}]}}}url(t){let e;if(e=this.rules.inline.url.exec(t)){let n,r;if(e[2]==="@")n=e[0],r="mailto:"+n;else{let s;do s=e[0],e[0]=this.rules.inline._backpedal.exec(e[0])?.[0]??"";while(s!==e[0]);n=e[0],e[1]==="www."?r="http://"+e[0]:r=e[0]}return{type:"link",raw:e[0],text:n,href:r,autolink:!0,tokens:[{type:"text",raw:n,text:n}]}}}inlineText(t){let e=this.rules.inline.text.exec(t);if(e){let n=this.lexer.state.inRawBlock;return{type:"text",raw:e[0],text:n?e[0]:xn(e[0]),escaped:n}}}},z=class we{tokens;options;state;inlineQueue;tokenizer;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||K,this.options.tokenizer=this.options.tokenizer||new J,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0,inBlockquote:!1};let n={other:S,block:ue.normal,inline:ie.normal};this.options.pedantic?(n.block=ue.pedantic,n.inline=ie.pedantic):this.options.gfm&&(n.block=ue.gfm,this.options.breaks?n.inline=ie.breaks:n.inline=ie.gfm),this.tokenizer.rules=n}static get rules(){return{block:ue,inline:ie}}static lex(e,n){return new we(n).lex(e)}static lexInline(e,n){let r=new we(n);return e.includes("\r")&&(e=e.replace(S.carriageReturn,`
`)),r.inlineTokens(e)}lex(e){e=e.replace(S.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let n=0;n<this.inlineQueue.length;n++){let r=this.inlineQueue[n];this.state.inRawBlock=!1,this.inlineTokens(r.src,r.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,n=[],r=!1){this.tokenizer.lexer=this;let s=this.state.lastToken;this.options.pedantic&&(e=e.replace(S.tabCharGlobal,"    ").replace(S.spaceLine,""));let l=1/0,i,a=this.options.gfm&&!this.options.pedantic&&this.tokenizer.paragraph===J.prototype.paragraph;for(;e;){if(e.length<l)l=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}this.state.lastToken=n.at(-1);let o;if(this.options.extensions?.block?.some(c=>(o=c.call({lexer:this},e,n))?(e=e.substring(o.raw.length),n.push(o),!0):!1))continue;if(o=this.tokenizer.space(e)){e=e.substring(o.raw.length);let c=n.at(-1);o.raw.length===1&&c!==void 0?c.raw+=`
`:n.push(o);continue}if(o=this.tokenizer.code(e)){e=e.substring(o.raw.length);let c=n.at(-1);c?.type==="paragraph"||c?.type==="text"?(c.raw+=(c.raw.endsWith(`
`)?"":`
`)+o.raw,c.text+=`
`+o.text,this.inlineQueue.at(-1).src=c.text):n.push(o);continue}if(o=this.tokenizer.fences(e)){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.heading(e)){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.hr(e)){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.blockquote(e)){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.list(e)){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.html(e)){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.def(e)){e=e.substring(o.raw.length);let c=n.at(-1);c?.type==="paragraph"||c?.type==="text"?(c.raw+=(c.raw.endsWith(`
`)?"":`
`)+o.raw,c.text+=`
`+o.raw,this.inlineQueue.at(-1).src=c.text):(this.tokens.links[o.tag]||(this.tokens.links[o.tag]={href:o.href,title:o.title}),n.push(o));continue}if(o=this.tokenizer.table(e)){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.lheading(e)){e=e.substring(o.raw.length),n.push(o);continue}let h=e;if(this.options.extensions?.startBlock){let c=1/0,d=e.slice(1),p;this.options.extensions.startBlock.forEach(u=>{p=u.call({lexer:this},d),typeof p=="number"&&p>=0&&(c=Math.min(c,p))}),c<1/0&&c>=0&&(h=e.substring(0,c+1))}if(this.state.top&&(o=this.tokenizer.paragraph(h))){let c=n.at(-1);(r||c===i&&a)&&c?.type==="paragraph"?(c.raw+=(c.raw.endsWith(`
`)?"":`
`)+o.raw,c.text+=`
`+o.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=c.text,i=c):(n.push(o),i=o),r=h.length!==e.length,e=e.substring(o.raw.length);continue}if(o=this.tokenizer.text(e)){e=e.substring(o.raw.length);let c=n.at(-1);c?.type==="text"?(c.raw+=(c.raw.endsWith(`
`)?"":`
`)+o.raw,c.text+=`
`+o.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=c.text):n.push(o);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return this.state.top=!0,this.state.lastToken=s,n}inline(e,n=[]){return this.inlineQueue.push({src:e,tokens:n}),n}linkInText(e){if(!e.includes("["))return!1;let n=this.tokenizer.rules.inline.link;for(let r of e.matchAll(this.tokenizer.rules.inline.blockSkip))if(n.test(r[0])&&e.charAt(r.index-1)!=="!")return!0;for(let r of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let s=r[0],l=s.lastIndexOf("[");if(!(s.charAt(0)==="!"||!Object.hasOwn(this.tokens.links,he(s.slice(l+1,-1),this.options.pedantic)))&&!(l>1&&this.linkInText(s.slice(1,l-1))))return!0}return!1}inlineTokens(e,n=[]){this.tokenizer.lexer=this;let r=this.state.linkParenPossible;this.state.linkParenPossible=e.includes(")");try{return this.#t(e,n)}finally{this.state.linkParenPossible=r}}#t(e,n){let r=e.includes("*")||e.includes("_")||e.includes("~"),s=r||this.options.hooks?.emStrongMask||this.tokenizer.emStrong!==J.prototype.emStrong||this.tokenizer.del!==J.prototype.del?this.#r(e):e;if(!r)return this.#e(e,s,n);bn(this.tokenizer,s);try{return this.#e(e,s,n)}finally{Sn(this.tokenizer)}}#e(e,n,r){let s=!1,l="",i=1/0;for(;e;){if(e.length<i)i=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}s||(l=""),s=!1;let a;if(this.options.extensions?.inline?.some(c=>(a=c.call({lexer:this},e,r))?(e=e.substring(a.raw.length),r.push(a),!0):!1))continue;if(a=this.tokenizer.escape(e)){e=e.substring(a.raw.length),r.push(a);continue}if(a=this.tokenizer.tag(e)){e=e.substring(a.raw.length),r.push(a);continue}if(a=this.tokenizer.link(e)){e=e.substring(a.raw.length),r.push(a);continue}if(a=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(a.raw.length);let c=r.at(-1);a.type==="text"&&c?.type==="text"?(c.raw+=a.raw,c.text+=a.text):r.push(a);continue}let o=e[0];if(o==="*"||o==="_"){let c=n.length-e.length;if(ut(this.tokenizer,n,o)<=c){let d=1;for(;d<e.length&&e.charCodeAt(d)===o.charCodeAt(0);)d++;let p=e.substring(0,d),u=r.at(-1);u?.type==="text"&&!!u.escaped===this.state.inRawBlock?(u.raw+=p,u.text+=p):r.push({type:"text",raw:p,text:p,escaped:this.state.inRawBlock}),e=e.substring(d),l=o,s=!0;continue}}else if(o==="~"){let c=n.length-e.length;if(pt(this.tokenizer,n)<=c){let d=1;for(;d<e.length&&e.charCodeAt(d)===126;)d++;let p=e.substring(0,d),u=r.at(-1);u?.type==="text"&&!!u.escaped===this.state.inRawBlock?(u.raw+=p,u.text+=p):r.push({type:"text",raw:p,text:p,escaped:this.state.inRawBlock}),e=e.substring(d),l=o,s=!0;continue}}if(a=this.tokenizer.emStrong(e,n,l)){e=e.substring(a.raw.length),r.push(a);continue}if(a=this.tokenizer.codespan(e)){e=e.substring(a.raw.length),r.push(a);continue}if(a=this.tokenizer.br(e)){e=e.substring(a.raw.length),r.push(a);continue}if(a=this.tokenizer.del(e,n,l)){e=e.substring(a.raw.length),r.push(a);continue}if(a=this.tokenizer.autolink(e)){e=e.substring(a.raw.length),r.push(a);continue}if(!this.state.inLink&&(a=this.tokenizer.url(e))){e=e.substring(a.raw.length),r.push(a);continue}let h=e;if(this.options.extensions?.startInline){let c=1/0,d=e.slice(1),p;this.options.extensions.startInline.forEach(u=>{p=u.call({lexer:this},d),typeof p=="number"&&p>=0&&(c=Math.min(c,p))}),c<1/0&&c>=0&&(h=e.substring(0,c+1))}if(a=this.tokenizer.inlineText(h)){e=e.substring(a.raw.length),a.raw.slice(-1)!=="_"&&(l=a.raw.slice(-1)),s=!0;let c=r.at(-1);c?.type==="text"?(c.raw+=a.raw,c.text+=a.text):r.push(a);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return r}#n(e,n){let{blockSkip:r,tag:s,autolink:l}=this.tokenizer.rules.inline,i="",a=0,o;for(r.lastIndex=0;o=r.exec(e);){let h=o.index+(o[2]?o[2].length:0),c=o.index+o[0].length;if(e.charAt(h)==="<"){let d=n.slice(h),p=s.exec(d)||l.exec(d);if(!p){r.lastIndex=h+1;continue}c=h+p[0].length,r.lastIndex=c}i+=e.slice(a,h)+"["+"a".repeat(c-h-2)+"]",a=c}return i+e.slice(a)}#r(e){let n=e;if(this.tokens.links&&e.includes("[")){let r=this.tokenizer.rules.inline.reflinkSearch,s=l=>{let i=l.lastIndexOf("[");if(!Object.hasOwn(this.tokens.links,he(l.slice(i+1,-1),this.options.pedantic)))return l;if(i>1&&l.charAt(0)!=="!"){let a=l.slice(1,i-1);if(this.linkInText(a))return"["+a.replace(r,s)+"]["+"a".repeat(l.length-i-2)+"]"}return"["+"a".repeat(l.length-2)+"]"};n=n.replace(r,s)}return n=n.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode,(r,s,l)=>l?"+".repeat(r.length):s?s+r.slice(s.length,-s.length).replace(/`/g,"+")+s:r),n=this.#n(n,e),n=this.options.hooks?.emStrongMask?.call({lexer:this},n)??n,n}infiniteLoopError(e){let n="Infinite loop on byte: "+e;if(this.options.silent)console.error(n);else throw new Error(n)}};function ye(t,e=!1){let n;for(let r=0;r<t.length;r++){let s=t[r],l=s;if(s.type==="codespan"||s.type==="escape"||e&&s.type==="text"){let i=B(s.text,!0);i!==s.text&&(l={...s,text:i})}else if(s.type==="link"&&s.autolink){let i=B(s.text,!0),a=s.tokens,o=a&&(a.length===1&&a[0].type==="text"&&a[0].text===s.text?i!==s.text?[{...a[0],text:i}]:a:ye(a,!0));(i!==s.text||o!==a)&&(l=o!==a?{...s,text:i,tokens:o}:{...s,text:i})}else if("tokens"in s&&s.tokens){let i=ye(s.tokens,e);i!==s.tokens&&(l={...s,tokens:i})}l!==s?(n||(n=t.slice(0,r)),n.push(l)):n&&n.push(s)}return n||t}var de=class{options;parser;constructor(t){this.options=t||K}space(t){return""}code({text:t,lang:e,escaped:n}){let r=(e||"").trim().match(S.notSpaceStart)?.[0],s=t?t.replace(S.endingNewline,"")+`
`:"";return r?'<pre><code class="language-'+B(r)+'">'+(n?s:B(s,!0))+`</code></pre>
`:"<pre><code>"+(n?s:B(s,!0))+`</code></pre>
`}blockquote({tokens:t}){return`<blockquote>
${this.parser.parse(t)}</blockquote>
`}html({text:t}){return t}def(t){return""}heading({tokens:t,depth:e}){return`<h${e}>${this.parser.parseInline(t)}</h${e}>
`}hr(t){return`<hr>
`}list(t){let e=t.ordered,n=t.start,r="";for(let i=0;i<t.items.length;i++){let a=t.items[i];r+=this.listitem(a)}let s=e?"ol":"ul",l=e&&n!==1?' start="'+n+'"':"";return"<"+s+l+`>
`+r+"</"+s+`>
`}listitem(t){return`<li>${this.parser.parse(t.tokens)}</li>
`}checkbox({checked:t}){return"<input "+(t?'checked="" ':"")+'disabled="" type="checkbox"> '}paragraph({tokens:t}){return`<p>${this.parser.parseInline(t)}</p>
`}table(t){let e="",n="";for(let s=0;s<t.header.length;s++)n+=this.tablecell(t.header[s]);e+=this.tablerow({text:n});let r="";for(let s=0;s<t.rows.length;s++){let l=t.rows[s];n="";for(let i=0;i<l.length;i++)n+=this.tablecell(l[i]);r+=this.tablerow({text:n})}return r&&(r=`<tbody>${r}</tbody>`),`<table>
<thead>
`+e+`</thead>
`+r+`</table>
`}tablerow({text:t}){return`<tr>
${t}</tr>
`}tablecell(t){let e=this.parser.parseInline(t.tokens),n=t.header?"th":"td";return(t.align?`<${n} align="${t.align}">`:`<${n}>`)+e+`</${n}>
`}strong({tokens:t}){return`<strong>${this.parser.parseInline(t)}</strong>`}em({tokens:t}){return`<em>${this.parser.parseInline(t)}</em>`}codespan({text:t}){return`<code>${B(t,!0)}</code>`}br(t){return"<br>"}del({tokens:t}){return`<del>${this.parser.parseInline(t)}</del>`}link({href:t,title:e,text:n,tokens:r,autolink:s}){let l=s?B(n,!0):this.parser.parseInline(r),i=qe(t);if(i===null)return l;t=B(i,s);let a='<a href="'+t+'"';return e&&(a+=' title="'+B(e)+'"'),a+=">"+l+"</a>",a}image({href:t,title:e,text:n,tokens:r}){r&&(n=this.parser.parseInline(ye(r),this.parser.textRenderer));let s=qe(t);if(s===null)return B(n);t=s;let l=`<img src="${B(t)}" alt="${B(n)}"`;return e&&(l+=` title="${B(e)}"`),l+=">",l}text(t){return"tokens"in t&&t.tokens?this.parser.parseInline(t.tokens):"escaped"in t&&t.escaped?t.text:B(t.text)}},Le=class{parser;strong({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}em({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}codespan({text:t}){return t}del({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}html({text:t}){return t}text({text:t}){return t}link({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}image({text:t,tokens:e}){return e?this.parser.parseInline(e,this):t}br(){return`
`}checkbox({raw:t}){return t}},O=class Te{options;renderer;textRenderer;constructor(e){this.options=e||K,this.options.renderer=this.options.renderer||new de,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new Le,this.textRenderer.parser=this}static parse(e,n){return new Te(n).parse(e)}static parseInline(e,n){return new Te(n).parseInline(e)}parse(e){this.renderer.parser=this;let n="";for(let r=0;r<e.length;r++){let s=e[r],l=this.options.extensions?.renderers;if(l&&Object.hasOwn(l,s.type)&&l[s.type]){let a=s,o=l[a.type].call({parser:this},a);if(o!==!1||!["space","hr","heading","code","table","blockquote","list","checkbox","html","def","paragraph","text"].includes(a.type)){n+=o===!1?"":o??"";continue}}let i=s;switch(i.type){case"space":{n+=this.renderer.space(i);break}case"hr":{n+=this.renderer.hr(i);break}case"heading":{n+=this.renderer.heading(i);break}case"code":{n+=this.renderer.code(i);break}case"table":{n+=this.renderer.table(i);break}case"blockquote":{n+=this.renderer.blockquote(i);break}case"list":{n+=this.renderer.list(i);break}case"checkbox":{n+=this.renderer.checkbox(i);break}case"html":{n+=this.renderer.html(i);break}case"def":{n+=this.renderer.def(i);break}case"paragraph":{n+=this.renderer.paragraph(i);break}case"text":{n+=this.renderer.text(i);break}default:{let a='Token with "'+i.type+'" type was not found.';if(this.options.silent)return console.error(a),"";throw new Error(a)}}}return n}parseInline(e,n=this.renderer){n.parser=this;let r="";for(let s=0;s<e.length;s++){let l=e[s],i=this.options.extensions?.renderers;if(i&&Object.hasOwn(i,l.type)&&i[l.type]){let o=i[l.type].call({parser:this},l);if(o!==!1||!["escape","html","link","image","checkbox","strong","em","codespan","br","del","text"].includes(l.type)){r+=o===!1?"":o??"";continue}}let a=l;switch(a.type){case"escape":{r+=n.text(a);break}case"html":{r+=n.html(a);break}case"link":{r+=n.link(a);break}case"image":{r+=n.image(a);break}case"checkbox":{r+=n.checkbox(a);break}case"strong":{r+=n.strong(a);break}case"em":{r+=n.em(a);break}case"codespan":{r+=n.codespan(a);break}case"br":{r+=n.br(a);break}case"del":{r+=n.del(a);break}case"text":{r+=n.text(a);break}default:{let o='Token with "'+a.type+'" type was not found.';if(this.options.silent)return console.error(o),"";throw new Error(o)}}}return r}},Q=class{options;block;constructor(t){this.options=t||K}static passThroughHooks=new Set(["preprocess","postprocess","processAllTokens","emStrongMask"]);static passThroughHooksRespectAsync=new Set(["preprocess","postprocess","processAllTokens"]);preprocess(t){return t}postprocess(t){return t}processAllTokens(t){return t}emStrongMask(t){return t}provideLexer(t=this.block){return t?z.lex:z.lexInline}provideParser(t=this.block){return t?O.parse:O.parseInline}};function M(t,e){if(Array.isArray(e))for(let n=0;n<e.length;n++)t.push(e[n]);else t.push(e)}var ht=class{defaults=_e();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=O;Renderer=de;TextRenderer=Le;Lexer=z;Tokenizer=J;Hooks=Q;constructor(...t){this.use(...t)}walkTokens(t,e){let n=[];for(let r of t)switch(M(n,e.call(this,r)),r.type){case"table":{let s=r;for(let l of s.header)M(n,this.walkTokens(l.tokens,e));for(let l of s.rows)for(let i of l)M(n,this.walkTokens(i.tokens,e));break}case"list":{let s=r;M(n,this.walkTokens(s.items,e));break}default:{let s=r;this.defaults.extensions?.childTokens?.[s.type]?this.defaults.extensions.childTokens[s.type].forEach(l=>{if(s[l]){let i=s[l].flat(1/0);M(n,this.walkTokens(i,e))}}):s.tokens&&M(n,this.walkTokens(s.tokens,e))}}return n}use(...t){let e=this.defaults.extensions||{renderers:Object.create(null),childTokens:Object.create(null)};return t.forEach(n=>{let r={...n};if(r.async=this.defaults.async||r.async||!1,n.extensions&&(n.extensions.forEach(s=>{if(!s.name)throw new Error("extension name required");if("renderer"in s&&s.renderer){let l=s.renderer,i=e.renderers[s.name];i?e.renderers[s.name]=function(...a){let o=l.apply(this,a);return o===!1&&(o=i.apply(this,a)),o}:e.renderers[s.name]=l}if("tokenizer"in s&&s.tokenizer){if(!s.level||s.level!=="block"&&s.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let l=e[s.level];l?l.unshift(s.tokenizer):e[s.level]=[s.tokenizer],s.start&&(s.level==="block"?e.startBlock?e.startBlock.push(s.start):e.startBlock=[s.start]:s.level==="inline"&&(e.startInline?e.startInline.push(s.start):e.startInline=[s.start]))}"childTokens"in s&&s.childTokens&&(e.childTokens[s.name]=s.childTokens)}),r.extensions=e),n.renderer){let s=this.defaults.renderer||new de(this.defaults);for(let l in n.renderer){if(!(l in s))throw new Error(`renderer '${l}' does not exist`);if(["options","parser"].includes(l))continue;let i=l,a=n.renderer[i];if(a===void 0)continue;let o=s[i];s[i]=(...h)=>{let c=a.apply(s,h);return c===!1&&(c=o.apply(s,h)),c===!1?"":c??""}}r.renderer=s}if(n.tokenizer){let s=this.defaults.tokenizer||new J(this.defaults);for(let l in n.tokenizer){if(!(l in s))throw new Error(`tokenizer '${l}' does not exist`);if(["options","rules","lexer"].includes(l))continue;let i=l,a=n.tokenizer[i];if(a===void 0)continue;let o=s[i];s[i]=(...h)=>{let c=a.apply(s,h);return c===!1&&(c=o.apply(s,h)),c}}r.tokenizer=s}if(n.hooks){let s=this.defaults.hooks||new Q;for(let l in n.hooks){if(!(l in s))throw new Error(`hook '${l}' does not exist`);if(["options","block"].includes(l))continue;let i=l,a=n.hooks[i];if(a===void 0)continue;let o=s[i];if(Q.passThroughHooks.has(l)){let h=Q.passThroughHooksRespectAsync.has(l);s[i]=function(c){let d=(this&&typeof this=="object"?"options"in this&&this.options?this:"lexer"in this?this.lexer?.options?.hooks:void 0:void 0)??s;if(h&&d.options.async)return(async()=>{let u=await a.call(d,c);return o.call(d,u)})();let p=a.call(d,c);return o.call(d,p)}}else s[i]=function(...h){let c=this&&typeof this=="object"&&this.options?this:s;if(c.options.async)return(async()=>{let p=await a.apply(c,h);return p===!1&&(p=await o.apply(c,h)),p})();let d=a.apply(c,h);return d===!1&&(d=o.apply(c,h)),d}}r.hooks=s}if(n.walkTokens){let s=this.defaults.walkTokens,l=n.walkTokens;r.walkTokens=function(i){let a=[];return M(a,l.call(this,i)),s&&M(a,s.call(this,i)),a}}this.defaults={...this.defaults,...r}}),this}setOptions(t){return this.defaults={...this.defaults,...t},this}lexer(t,e){return z.lex(t,e??this.defaults)}parser(t,e){return O.parse(t,e??this.defaults)}parseMarkdown(t){return(e,n)=>{let r={...n},s={...this.defaults,...r},l=this.onError(!!s.silent,!!s.async);if(this.defaults.async===!0&&r.async===!1)return l(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof e>"u"||e===null)return l(new Error("marked(): input parameter is undefined or null"));if(typeof e!="string")return l(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(e)+", string expected"));if(s.hooks&&((s.async||s.hooks!==this.defaults.hooks)&&Object.getPrototypeOf(s.hooks)===Q.prototype&&(s.hooks=Object.assign(Object.create(Q.prototype),s.hooks)),s.hooks.options=s,s.hooks.block=t),s.async)return(async()=>{let i=s.hooks?await s.hooks.preprocess(e):e,a=await(s.hooks?await s.hooks.provideLexer(t):t?z.lex:z.lexInline)(i,s),o=s.hooks?await s.hooks.processAllTokens(a):a;s.walkTokens&&await Promise.all(this.walkTokens(o,s.walkTokens));let h=await(s.hooks?await s.hooks.provideParser(t):t?O.parse:O.parseInline)(o,s);return s.hooks?await s.hooks.postprocess(h):h})().catch(l);try{s.hooks&&(e=s.hooks.preprocess(e));let i=(s.hooks?s.hooks.provideLexer(t):t?z.lex:z.lexInline)(e,s);s.hooks&&(i=s.hooks.processAllTokens(i)),s.walkTokens&&this.walkTokens(i,s.walkTokens);let a=(s.hooks?s.hooks.provideParser(t):t?O.parse:O.parseInline)(i,s);return s.hooks&&(a=s.hooks.postprocess(a)),a}catch(i){return l(i)}}}onError(t,e){return n=>{let r=n instanceof Error?n:new Error(String(n)),s=r.message+`
Please report this to https://github.com/markedjs/marked.`;if(t){let l="<p>An error occurred:</p><pre>"+B(s,!0)+"</pre>";return e?Promise.resolve(l):l}try{r.message=s}catch{}if(e)return Promise.reject(r);throw r}}},Y=new ht;function w(t,e){return Y.parse(t,e)}function _n(t,e){return Y.parseInline(t,e)}w.options=w.setOptions=function(t){return Y.setOptions(t),w.defaults=Y.defaults,Ye(w.defaults),w};w.getDefaults=_e;w.defaults=K;function Pn(...t){return Y.use(...t),w.defaults=Y.defaults,Ye(w.defaults),w}w.use=Pn;w.walkTokens=function(t,e){return Y.walkTokens(t,e)};w.parseInline=_n;w.Parser=O;w.parser=O.parse;w.Renderer=de;w.TextRenderer=Le;w.Lexer=z;w.lexer=z.lex;w.Tokenizer=J;w.Hooks=Q;w.parse=w;w.options;w.setOptions;w.walkTokens;w.parseInline;O.parse;z.lex;const $n=`# SlotStudio 사용 설명서

기준일은 2026-12-14입니다. SlotStudio(이하 Studio)를 처음 쓰는 사용자와, Studio 작업을 대신하거나 검토하는 AI 도구가 읽습니다. 화면 이름은 Studio 화면에 보이는 글자 그대로 적습니다.

- Studio 안에서는 GNB **도움말 › 사용방법**으로 이 문서를 엽니다(새 탭, \`/txcasino-studio/guide\`). 저장소의 이 파일을 그대로 보여 주므로 문서와 화면이 늘 같습니다.
- 처음이면 [Studio 가 하는 일](#studio-가-하는-일) → [열기](#열기) → [처음 쓰는 순서](#처음-쓰는-순서) → [화면 구성](#화면-구성) 순서로 읽습니다. 새 테마의 확률을 만들 때는 [새 테마 RTP 기준](#새-테마-rtp-기준)을 먼저 봅니다.
- 확률 설계의 개념 · 용어 · 설계 요령은 [19 확률 설계 가이드](../../design/balance/19_PROBABILITY_GUIDE.md), 결정 근거는 [20 확률 체계](../../design/balance/20_PROBABILITY_SYSTEM.md), 설정 파일 · 검증 규격은 [17 RTP 설정과 검증](../../design/balance/17_RTP_CONFIGURATION.md)에 있습니다.

## Studio 가 하는 일

Studio 는 슬롯 게임의 **연출**과 **확률**을 실제 인게임 코드 위에서 만드는 도구입니다. 결과는 테마 · 타입마다 파일로 내보내고, 사람이 저장소에 넣으면 인게임이 그 파일을 읽습니다.

| 작업 | 하는 일 | 내보내는 파일 |
| --- | --- | --- |
| 연출 | 테마마다 외형(배경 · 보드 · HUD 색), 게임 상태(일반 · 피버 · 배경 모드)별 외형 · 음원, 릴 회전, 당첨 연출(Ceremony · FX · 음원 · 당첨 문구), 시네마틱 음원 | \`<테마>.meta.json\` (테마 하나, 세 타입 함께) |
| 확률 | 테마 · 슬롯 타입마다 심볼 분포(칸 가중치 · 릴 스트립) · 배당 · 특수 규칙을 정하고, 확률 설계로 조합 빈도를 맞춘 뒤 확률 시뮬레이션 100만 회로 실측 RTP 를 검증 | \`<테마>-<타입>.rtp.json\` (예: \`fruit-classic.rtp.json\`) |
| 확인 | 고친 값으로 실제 인게임처럼 플레이(Game), 게임 상태 연출을 바로 실행, 부가 게임 시연 | — |

- Studio 는 저장소 파일을 직접 고치지 않습니다. 내보낸 파일과 새 음원 · 이미지는 사람이 저장소에 넣습니다([반영 순서](#저장소에-반영하기)).
- PC · 태블릿용입니다. 휴대폰 화면은 안내만 보입니다.
- 게임 · Studio · 포트폴리오 · 관리자는 따로 빌드 · 배포하는 앱입니다(2026-12-14, [030](../requirements/030_four_app_separation.md)). Studio 와 게임은 같은 인게임 런타임(\`Source/packages/runtime\`)을 씁니다.

## 열기

1. 저장소 \`Source/\` 에서 개발 서버를 켭니다.

\`\`\`bash
pnpm dev:web
\`\`\`

2. 브라우저(Chrome 권장)로 \`http://localhost:5174/txcasino-studio/\` 를 엽니다. 게임 · 로비에는 Studio 링크가 없습니다. 예전 Studio 주소(\`/studio\` · \`/editor\` · \`/ReelPreview\`)는 쿼리 · 해시를 그대로 붙여 이 주소로 넘어갑니다. Studio 만 띄우려면 \`pnpm dev:studio\` 뒤 \`http://localhost:5175/txcasino-studio/\` 를 엽니다.

설치 없이 체험하려면 시연 주소 https://txstack.github.io/txcasino-studio/ 를 엽니다(HTTPS, 저장소 반영은 하지 않고 Studio 조작 · 내보내기만 해 볼 수 있습니다).

같은 와이파이의 다른 기기에서는 \`http://<PC IP>:5174/txcasino-studio/\` 로 열 수 있습니다. 이 주소는 보안 연결이 아니어서 [파일 받기](#파일-받기와-주소)가 늘 다운로드 폴더로 갑니다.

## 처음 쓰는 순서

### 연출 한 바퀴

1. 왼쪽 **Project › Theme** 트리에서 테마를 펼치고 슬롯 타입(Classic · Story · Royale)을 고릅니다. 가운데 **Scene** 에 그 타입의 인게임 화면이 뜹니다.
2. 타입 › **게임 상태 › 일반** 아래 Reel · 배경 이미지 · HUD 를 골라 오른쪽 프로퍼티에서 고칩니다. 피버 · 배경 모드는 같은 자리의 다른 상태를 고르면 되고, 정하지 않은 값은 일반을 물려받습니다.
3. 타입 › **당첨 연출**에서 조합별 연출(문구 · Ceremony · FX · 사운드)을, 테마 공통 › **Symbol** 에서 심볼별 당첨 연출을 잇습니다.
4. GNB **시나리오**로 보고 싶은 결과(실제확률 · 미당첨 · 심볼 당첨 · 큰 당첨 · FEVER 진입 등)를 고르고 Scene 오른쪽 위 ▶ 로 재생합니다.
5. 가운데 **Game** 탭에서 고친 값으로 실제 플레이해 봅니다(「작업값 적용」).
6. 파일 › **내보내기** → 파일 › **변경 리소스 확인…** 목록대로 저장소에 넣고 커밋합니다([저장소에 반영하기](#저장소에-반영하기)).

### 확률 한 바퀴

1. 타입 › **RTP** 를 고르거나 가운데 **확률 설계** 탭을 엽니다. GNB **View › Main View Layout › Two Columns** 로 확률 설계와 확률 시뮬레이션을 나란히 두면 편합니다.
2. RTP › **심볼 분포**에서 게임 상태별 칸 가중치(Story 는 열 가중치, Royale 은 릴 스트립)를 고치고 「적용」 → 자연 RTP 가 계산됩니다.
3. **확률 설계**에서 조합별 기여 RTP 슬라이더 · 목표 기대 횟수로 보정하고 「적용」 → 전체 추정 RTP 를 목표 범위 가운데로 맞춥니다. 일반 → 피버 → 배경 모드 순서로 모든 상태를 맞춥니다.
4. **확률 시뮬레이션**에서 유료 스핀 100만 회, Single · Dual 을 각각 돌립니다(Royale 은 100만 회 한 번으로 실측이 추정과 맞는지 보고, 목표는 추정 RTP 로 판정합니다). 검증 상태가 둘 다 「통과」여야 합니다.
5. RTP › **일반**에서 버전 태그를 고치고 **Export** → 받은 \`<테마>-<타입>.rtp.json\` 으로 저장소 파일을 바꿔 커밋합니다.

자세한 단계 · 판정 기준은 [새 테마 RTP 기준](#새-테마-rtp-기준)과 [19 확률 설계 가이드](../../design/balance/19_PROBABILITY_GUIDE.md#화면에서-하는-일)에 있습니다.

## 화면 구성

\`\`\`text
┌ GNB: SlotStudio · 파일 · 편집 · View · 시나리오 · 도움말 ──────────────────────────────┐
│ 왼쪽 Project       │ 가운데 Main View                          │ 오른쪽 프로퍼티     │
│ Theme · Ceremony   │ Scene · Game · 확률 설계 · 확률 시뮬레이션 │ 고른 노드의 설정    │
│ · FX · Bonus Games │ · 배당판 비교 (Two Columns 면 좌우 두 칸)  │ · 적용 범위 안내    │
└ 아래 상태 줄: 뷰어 상태 · 샘플 결과 · 지금 회전 설정 ─────────────────────────────────┘
\`\`\`

- 왼쪽 · 오른쪽 패널은 경계를 끌어 폭을 바꾸고, ◂ 단추로 접습니다. 폭은 이 브라우저에 남습니다.
- Project 에서 항목을 골라도 가운데 탭과 Game 플레이는 그대로입니다(025). 예외로, 확률 설계 탭은 고른 게임 상태로 열리고, 확률 설계 탭을 누르면 그 타입의 RTP 노드가 골라집니다.
- **View › 자동 탭 활성**(기본 켬, 이 브라우저에 저장)을 켜 두면 트리에서 RTP 노드(또는 그 아래 항목)로 들어올 때 1번 칸에 확률 설계, Two Columns 면 2번 칸에 확률 시뮬레이션이 열립니다. RTP 밖 노드로 나가면 1번 칸 Scene, 2번 칸 Game 으로 돌아옵니다. RTP 안 · 밖이 바뀔 때만 바꾸므로, 같은 쪽 안에서 탭을 바꾼 뒤 다른 노드를 골라도 그대로입니다. RTP 작업본이 없는 테마 · 타입은 RTP 를 골라도 탭을 바꾸지 않습니다.
- Scene 릴은 재생 ▶ · 새 결과 · 시나리오 고르기 · Auto · 릴 회전 설정 수정 때만 돕니다. 테마 · 슬롯 타입 · 게임 상태 · Single/Dual · 배치를 바꾸거나 Scene 을 새로 올릴 때는 돌지 않습니다.
- 인게임 · Game · Scene 의 공유 범위와 Scene 의 편집용 예외는 [앱 분리와 게임 런타임 공유](03_DEVELOPMENT_ENVIRONMENT.md#앱-분리와-게임-런타임-공유)를 따릅니다.

### 가운데 탭

| 탭 | 하는 일 |
| --- | --- |
| Scene | 편집 뷰어. 실제 인게임 코드로 그리고, 뷰어 위 도구로 재생합니다. 뷰어 안의 HUD 단추(스핀 · BET · Auto · Dual 등)는 누를 수 없습니다. |
| Game | 고른 테마 · 타입을 Studio 작업값 · RTP 작업본으로 실제 인게임처럼 플레이합니다. |
| 확률 설계 | 게임 상태(모드)마다 자연 RTP · 보정(목표 기대 횟수) · 추정 RTP 를 봅니다. |
| 확률 시뮬레이션 | RTP 작업본으로 전체 사이클을 돌려 실측 RTP 를 잽니다. 100만 회 결과가 Export 근거입니다. |
| 배당판 비교 | Fruit Classic · Story · Royale 배당표를 한 화면에서 비교하고 고칩니다. |

**Two Columns** — View › Main View Layout 을 Two Columns 로 두면 가운데가 좌우 두 칸이 되고 칸마다 탭 줄이 생깁니다(처음은 왼쪽 확률 설계 · 오른쪽 확률 시뮬레이션). 한 탭은 한 칸에만 보이고, 다른 칸에 있는 탭을 고르면 두 칸이 자리를 바꿉니다. Scene · Game 은 그리기 영역이 하나라 양쪽에 둘 수 없습니다. 가운데 경계를 끌어 폭을 바꾸고, 두 번 누르면 반반입니다.

**새 창에서 보기** — Game · 확률 시뮬레이션 칸의 탭 줄 오른쪽 「새 창에서 보기 ↗」(이 두 탭에서만 보입니다)를 누르면 그 화면이 따로 열리고(\`/txcasino-studio/?window=game\` · \`/txcasino-studio/?window=simulation&slot=<타입>\`), 그 칸은 다른 탭(확률 설계 → Scene 순)으로 바뀝니다. 두 창은 같은 RTP 작업본 · 검증 기록 · 시드를 쓰므로 확률 설계 · RTP 속성에서 고친 값이 약 0.4초 뒤 새 창에 반영되고, 새 창에서 돌린 결과는 Studio 창의 검증 상태 · Export 근거가 됩니다. Game 새 창은 Studio 창이 보내는 작업값 · RTP 작업본 · 시나리오로 돌고, 바뀐 작업값은 새 창의 「작업값 적용」으로 반영합니다(화면 방향 · 가로 배치는 새 창 것). 슬롯 타입 · 상태 이름 · 편집 보드는 Studio 창을 따라갑니다. Studio 창 없이 열면 저장된 작업본으로 혼자 돕니다. 결과 화면 자체는 창마다 따로입니다.

### Scene 탭 — 뷰어 도구

| 자리 | 도구 | 하는 일 |
| --- | --- | --- |
| 왼쪽 위 | 가로 · 세로 토글 | 세로 화면과 가로 화면을 바꿉니다. 가로 1 · 2 는 View › 가로 배치에서 고릅니다. |
| 왼쪽 위 | Dual 보드 | Single · Dual 을 바꿉니다. |
| 왼쪽 위 | 심볼 모니터 | 고른 슬롯 타입 릴 보드에서 심볼 당첨 연출만 재생합니다. |
| 왼쪽 위 | 인게임 합성 | FX 탭에서만 — FX 를 단독으로 볼지 인게임 화면 위에 겹쳐 볼지 바꿉니다. |
| 가운데 위 | 스핀 타이머 | 지금 재생의 경과 시간. |
| 오른쪽 위 | 재생 · 정지 · 새 결과로 재생 · Auto | 지금 시나리오로 한 번 돌립니다. 「새 결과로 재생」은 같은 시나리오의 다른 샘플, Auto 는 계속 돌립니다(심볼 모니터에서는 연속 재생). |
| 아래 | 축소 · 확대 · 화면에 맞추기 | 뷰어 배율. |

아래 상태 줄은 「샘플 「자동(일반)」 1/13 · 체리 × 1 · 당첨 2」처럼 지금 결과를 알립니다. 잔액과 관계없는 시연 결과입니다. 캔버스를 누르면 누른 자리의 노드(릴 보드 · 배경 · 당첨 연출 · HUD)가 트리에서 골라집니다.

### Game 탭

고른 테마 · 슬롯 타입을 Studio 작업값으로 실제 인게임처럼 플레이합니다(SPIN · BET · Auto · Dual · HOLD · Double Up 모두 누를 수 있습니다). 크레딧은 Studio 전용이라 로비 잔액과 따로이고, 화면 안 CREDIT 에 보입니다. 새로고침하면 처음 값으로 돌아갑니다. Fruit Classic · Story · Royale 은 올릴 때의 RTP 작업본으로 결과(보드 · 게임 상태 · 정산)를 만들고 위쪽 줄에 \`RTP 버전\` 이 보입니다.

| 도구 | 하는 일 |
| --- | --- |
| 가로 · 세로 토글 | Scene 과 같은 화면 방향을 바꿉니다. |
| 시나리오 스위치 | 켜면 GNB 시나리오의 결과로 돕니다. 기본은 꺼짐 — 인게임과 같은 무작위입니다. |
| 작업값 적용 | 올린 뒤 고친 작업값 · RTP 작업본으로 다시 올립니다(BET · FEVER 진행은 이어집니다). 작업값이 바뀌면 「작업값이 바뀌었습니다」가 보입니다. |
| 배당표 | 지금 플레이의 배당표를 엽니다. RTP 작업본을 올렸으면 그 배당(판정 · 지급과 같은 값), 아니면 인게임 기본 배당입니다. |
| 현재 선택으로 다시 시작 | Project 에서 다른 테마 · 타입을 골랐을 때 그것으로 바꿉니다. |
| Game에서 실행 | 게임 상태 노드 「연출 실행」, Cinematic 프로퍼티, 테마 공통 › 보너스게임, RTP › 일반에 있습니다. Game 탭으로 바꾸고 그 장면을 돌립니다 — 게임 상태는 진입 연출 → 모드 스핀 → 일반 복귀, Cinematic 은 발동하는 결과, BG_01 은 DOUBLE · COLLECT 가 뜨는 당첨. FEVER 중이거나 회전 중이면 안내만 합니다. |

Scene 으로 바꾸면 Game 은 가려진 채 남고 소리 · Auto 가 멈춥니다. 돌아오면 배경음을 잇습니다. 카드 게임(Double Up)은 Game 탭 영역 안에만 보입니다.

### 확률 설계 탭

고른 타입의 RTP 작업본으로 **게임 상태(모드)마다** 확률을 설계합니다(029). 맨 위 전체 요약 아래의 게임 상태 탭(일반 · 피버 · 배경 모드, 「●」 = 서명 표 적용됨)으로 상태를 고르고, 아래 순서로 봅니다.

| 영역 | 보이는 것 · 하는 일 |
| --- | --- |
| 전체 요약(탭 위) | **전체 추정 RTP**(목표 범위 판정 색) · Dual 추정 RTP · 목표 범위. |
| 게임 상태 탭 | 첫 줄은 이름과 표시(● · ✎), 둘째 줄은 그 상태의 RTP 와 진입 간격(예: 「122.23% · 약 84스핀마다」). 일반은 진입 간격이 없습니다. |
| 상태 요약(탭 아래) | 고른 상태의 RTP · Hit Rate · 다중 라인 판 등. 특수 모드는 진입 간격 옆에 (자연 ○○)을 함께 적습니다 — 자연은 목표 없이 가중치만으로 계산한 간격이라, 가중치를 고친 효과는 여기서 봅니다. |
| 주기 · 기준 무료 스핀 수 | 목표 기대 횟수를 읽는 단위. 일반은 「주기」, 피버는 「기준 무료 스핀 수」입니다(피버가 다시 오는 간격이나 길이가 아닙니다). |
| 배당 그룹별 기여 RTP | 저 · 중 · 고 배당 그룹의 기여 RTP 막대. 「비교 · 목표 반영 · 자연」 보기(자연 = 칸 가중치만). 모니터링용이라 여기서 고치지 않습니다. |
| 조합별 기여 RTP · 목표 기대 횟수 | 조합 줄마다 슬라이더. 끌어 놓으면 그 기여 RTP 가 되는 목표 기대 횟수를 역산합니다. 목표는 숫자로도 넣고, Delete 로 비우면 자연값, 0 을 넣으면 그 조합을 막습니다. 목표를 넣은 조합은 가중치를 바꿔도 빈도가 그대로입니다. 흰 눈금은 자연 기여. 배당 0 조합은 기여 RTP 가 늘 0 이라 목록에서 빠지고, 목표가 남아 있을 때만 지울 수 있게 보입니다. 「아무 당첨」(Hit Rate) · 「POOL 적립」 같은 보정용 행은 숫자로만 넣습니다. Story · Royale 은 배당 0 조합이 있으면 「아무 당첨(0점 조합 포함)」으로 바뀌고 0점 조합만 나온 판도 세므로, 실제 지급 빈도는 위쪽 Hit Rate 로 봅니다. |
| 적용 | 목표를 서명 표로 만들어 작업본에 넣습니다. 도달할 수 없는 목표는 빨간 칸(「나올 수 없음」 · 「충돌」)으로 보입니다. |

- 처음 열 때 · 가중치나 배당을 바꾼 뒤에는 「확률 설계 계산 중」 진행 화면(스피너 · 진행률 · 남은 시간 · 모드별 대기 · 계산 중 · 완료)이 보입니다. 결과는 캐시해 두어 같은 작업본으로 돌아오면 바로 보입니다.
- 가중치(「적용」 뒤) · 배당을 고치면 같은 목표로 서명 표를 자동으로 다시 적용합니다. 그 사이 Game · 확률 시뮬레이션 · Export 는 잠깐 막힙니다.
- 개념(자연 · 보정 · 추정 · 실측 RTP)과 결과 읽는 법은 [19 확률 설계 가이드](../../design/balance/19_PROBABILITY_GUIDE.md)를 봅니다.

### 배당판 비교 탭

Fruit Classic · Story · Royale 배당표를 나란히 놓고 배당 흐름을 맞춥니다. 값은 RTP › 배당표 속성과 같은 편집본입니다.

| 영역 | 보이는 것 · 하는 일 |
| --- | --- |
| 보기 | 처음에는 「입력값(선당 배수)」으로 열리고 여기서 배당을 고칩니다. 「총 BET 배수」(배당 ÷ 선 수, 모든 선 · 선당 1코인 기준)는 타입끼리 견주는 읽기 전용입니다. |
| 타입 카드 | 타입마다 「되돌리기」 · 「적용」. 고친 값은 「적용」을 눌러야 작업본에 들어갑니다. 카드를 누르면 오른쪽에 그 타입의 배당표 속성이 열리고, 배당 그룹은 거기서 고칩니다. |
| 배당 사다리 | 타입마다 한 줄, 가로는 총 BET 배수(로그 눈금). 점이나 표의 심볼 이름을 누르면 같은 심볼을 타입마다 이어 강조합니다. |
| 심볼 조합 표 | 「타입」 · 「심볼 개수」(1연 ~ 5연 · ALL) 단추로 열을 켜고 끄고, 「정렬」로 슬롯 타입별 · 연속 개수별 순서를 바꿉니다. 빈 칸은 그 타입에 없는 조합입니다. |

### 확률 시뮬레이션 탭

Theme › 타입 › RTP 작업본으로 전체 사이클을 돌립니다(026, Fruit Classic · Story · Royale). 조건 영역은 위에 고정되고 결과만 스크롤됩니다.

| 줄 | 고르는 것 |
| --- | --- |
| 주 입력 | 보드(Single · Dual 탭, ←→로 전환), BET(모든 선이 켜진 단계만, Royale 은 9 · 18 · 36 · 72), 유료 스핀(10,000 · 50,000 · 10만 · 30만 · 50만 · 100만), Story · Royale 은 HOLD(없음 (기준) · 수락 · 건너뛰기), 「실행」 · 「Single · Dual」 |
| 보조 | 시드 · 시드 수 · 시작 크레딧 · 부가게임 정책, 작업본 버전 · 보드별 검증 상태 |

- 실행할 때의 작업본을 쓰고, 같은 작업본 · 시드 · 조건이면 결과가 같습니다. 실행 중에는 진행 화면(스피너 · 전체 진행률 · 경과 · 남은 시간 · 보드별 단계)이 보이고 「취소」하면 결과를 남기지 않습니다.
- 시드는 작업본을 저장소 값에서 처음 불러올 때 정해져 작업본에 저장됩니다(고칠 수 있음). 시드 수를 2 이상으로 두면 시드부터 차례로 돌려 평균합니다(비교용). Royale 100만 회는 「100만 × 10시드」로 고정이고 「시드별 RTP」(평균 · 최저 · 최고 · 범위 안 개수)를 함께 보입니다. 크레딧 그래프 · 최고 배당 시점은 첫 시드의 것입니다.
- Properties 에서 편집 중인 보드와 실행 보드가 다르면 실행 버튼 옆에 「Dual 편집 중 · Single 실행 예정」이 보입니다.
- 확정 검증 기록은 HOLD 없음만 인정하고, 수락 · 건너뛰기 결과에는 비교용 경고가 붙습니다. 수락 · 건너뛰기는 인게임과 같은 열 HOLD 로 선 전체 당첨을 유도하고 대기 큐(10 ~ 50 유료 스핀 뒤)로 늦춰 지급하며, 끝에 남은 큐는 유료 스핀을 더 돌려 비웁니다.

결과는 실행 조건, 총 RTP(목표 범위 · 확정 검증/표본), Hit Rate, 소액 당첨, 무당첨 구간, 게임 상태별 진입 간격 · 재발동 · 상태 전이 실측 · 상태 타임라인, 최고 배당 시점, 크레딧 그래프(0선 · 0 이하 첫 시점), 「모드별 당첨 빈도」(전체 · 모드 탭, 조합 분포 기본값 「RTP 기여」), 조합별 추정 · 실측 · 지급 기여도, 비교 · 점검(추정과 실측 차이 · 실행 표준오차 · 서명 추첨 점검)입니다. Story 는 예고 · 승격 · 배수 칩과 HOLD 통계, Royale 은 확장 Joker · 스캐터 배당 · 프리스핀 배수별 지급이 더 보입니다. 목표 경계 근처(±0.005%p)는 소수 셋째 자리와 경계를 함께 보입니다(예: 「95.504% · 상한 95.500%」).

기록은 작업본 내용과 보드별로 이 브라우저에 남습니다. 보드마다 최근 표본과 100만 회 기록을 따로 두므로 표본을 다시 돌려도 100만 회 기록은 지워지지 않습니다. 검증 상태는 보드별로 **미검증**(현재 작업본의 100만 회 기록 없음) · **범위 밖** · **통과**입니다. 검증은 보드마다 그 보드가 쓰는 설정으로 가리고, 목표 범위를 바꾸면 같은 측정값을 새 목표로 다시 판정합니다. 작업본을 고치면 미검증이 되고 「이전 설정」 값이 함께 보이며, 원래 값으로 되돌리면 그 기록이 다시 맞습니다. 노란 「이전 규칙」은 판정 규칙이 바뀌기 전에 잰 값입니다. 설정이 같아도 확정 · Export 근거로 쓰지 않으니 다시 실행하세요.

입력 조건이나 작업본이 결과와 다르면 결과는 남기고 「이전 조건 결과 · 다시 실행 필요」와 바뀐 조건을 보입니다. 「이 결과를 기준 A로 고정」을 누르면 이후 결과와 RTP · Hit Rate · 소액 · FEVER 간격 차이를 비교합니다.

표 공통 — 확률 설계 · 확률 시뮬레이션 · RTP 속성의 표는 머리를 눌러 정렬하고, 끌기 · Shift+방향키로 여러 칸을 골라 \`⌘C\`(Windows 는 \`Ctrl+C\`)로 탭 구분 텍스트를 복사합니다. 고칠 수 있는 칸은 옅은 바탕이고 방향키 · Tab 으로 옮기며 Enter 또는 숫자 입력으로 고칩니다.

### GNB 메뉴

| 메뉴 | 항목 | 하는 일 |
| --- | --- | --- |
| 파일 | JSON 열기… | 테마 연출 파일을 붙여 넣거나 파일로 열어 지금 작업값으로 씁니다. |
| 파일 | 내보내기 (\`<테마>.meta.json\`) | 지금 테마의 연출 파일을 받습니다. 불러온 로컬 음원 · 이미지는 저장소에 넣을 경로로 바뀌어 들어갑니다. |
| 파일 | 변경 리소스 확인… | 저장소 \`raw-assets\` 에 복사하거나 지울 파일 목록을 보여 주고 txt 로 저장합니다. |
| 파일 | 작업 지우기 (\`<테마>\` → 등록값) | 지금 테마를 저장소에 든 값(등록값)으로 돌리고 불러온 음원을 뺍니다. 실행 취소로 되돌릴 수 있습니다(음원 파일은 다시 불러와야 합니다). |
| 파일 | 인게임 반영 상태… | 인게임이 읽는 파일 · 타입별로 쓰는 항목 · 지금 작업값과 다른 곳을 보여 줍니다. |
| 편집 | 실행 취소 · 다시 실행 | \`⌘Z\` · \`⇧⌘Z\`(Windows 는 \`Ctrl\`). 글 입력 칸 안에서는 그 칸의 기본 동작입니다. |
| View | Main View Layout | **Single**(탭 하나, 기본) 또는 **Two Columns**([가운데 탭](#가운데-탭)). 레이아웃 · 오른쪽 탭 · 폭은 이 브라우저에 남습니다. |
| View | 슬롯 타입 | Classic · Story · Royale. 같은 테마의 세 타입을 바꿔 봅니다. 트리에서 고른 노드는 그 타입의 같은 노드로 옮겨 갑니다. |
| View | 보드 | Single · Dual. |
| View | 가로 배치 | 가로 1(정보 패널 왼쪽) · 가로 2(오른쪽). 가로 화면일 때 씁니다. |
| View | 모드 · FEVER 유형 | 일반 · FEVER. FEVER 이고 그 타입에 피버가 여럿이면(Classic 1-BAR · 벨 · 체리) FEVER 유형을 고릅니다. |
| View | 게임별 검수 | 지금 게임의 연출을 실제 게임 화면에서 순서대로 재생하고, 어떤 상황에서 나오는지 함께 보는 화면을 새 탭으로 엽니다(\`/txcasino-studio/review?game=<게임 ID>\`). 연출마다 「확인함」 · 「고칠 점」을 남길 수 있고 표시는 그 브라우저에만 남습니다. 저장소의 연출 설정과 확률을 쓰므로 Studio 작업값은 반영되지 않습니다. 지금 규칙과 확률에서 나오지 않는 연출은 따로 나눠 보이고, 장면을 찾지 못해 다른 판이 나오면 화면에 알립니다. 게임 화면 아래에는 「게임 특징」과 「확률」이 있습니다. 특징은 규칙 · 테마 메타 · RTP 파일에서 읽어 글로 만들고, 확률은 화면을 열 때 저장소의 RTP 파일로 10만 판을 돌려 잽니다(한 보드, HOLD와 보너스게임 없음, 시드 고정). RTP와 오차, 당첨 간격, 무당첨 구간, 저 · 중 · 고배당의 지급액 비율, 특수 모드 간격, 100판 잔액 변화를 보이고 같은 계열의 Fruits와 견줍니다. 지금 확률로 잰 100만 판 확정 기록이 있으면 함께 보입니다. AI의 확률 제안이 있는 게임에는 지금 확률과 제안을 나란히 놓은 「AI 확률 제안」이 더 보입니다([048](../requirements/048_ai_rtp_proposals.md)) |
| View | 테마 모아 보기 | 지금 테마의 릴 화면 · 배경 · 심볼 · 캐릭터를 보고 음악 · 효과음을 듣는 화면을 새 탭으로 엽니다(\`/txcasino-studio/themes?theme=<테마>\`). 아직 게임에 연결하지 않은 테마와 보너스게임 공용 리소스도 함께 나옵니다. Dragon Palace · Treasure Island · Seahawk · Bird Hunter는 게임에 연결하기 전의 새 그림을 먼저 보입니다. 보너스게임 공용에서는 3D 주사위와 동전을 원하는 면으로 굴려 볼 수 있습니다. 음악은 끝없이 반복되어 이음매를 확인할 수 있습니다. 보기 전용이라 작업본을 바꾸지 않습니다. |
| 시나리오 | 시나리오 | 다음 재생의 결과. 실제확률(인게임 세션 규칙 · RTP 작업본으로 재생마다 새로 뽑음) · 자동(일반) · 미당첨 · Symbol1~N(그 심볼 당첨). 배당 0 조합은 재생하지 않습니다. |
| 시나리오 | 이벤트 | 큰 당첨 · FEVER 진입. Royale 은 프리스핀 진입 · 확장 Joker · 배수 당첨. |
| 도움말 | 검색… | \`⌘K\`(Windows 는 \`Ctrl+K\`, 입력 칸 안에서도 열림). 지금 테마의 Project 트리 노드(게임 상태 · 배당별 연출 · Symbol 등 테마마다 다른 노드 포함), 가운데 · Project 탭, 파일 · 편집 · View · 도움말 메뉴 명령을 이름과 위치로 찾습니다. 고르면 그 노드를 고르거나 탭을 열거나 명령을 실행합니다. 이름이 맞는 것이 먼저 오고, 한영 이름(릴 · Reel, 배경 · background 등)을 섞어 찾아도 걸립니다. 작업 지우기는 검색에 넣지 않았습니다. |
| 도움말 | 사용방법 | 이 설명서를 새 탭으로 엽니다(\`/txcasino-studio/guide\`). 왼쪽 목차 · 문서 안 검색으로 절을 찾고, 주소 해시(\`#확률-설계-탭\` 등)로 절을 바로 엽니다. |
| 도움말 | 이 앱에 대하여 | 포트폴리오 앱(로컬 \`/txcasino-portfolio/\`, dev · 시연 \`https://txstack.github.io/txcasino-portfolio/\`)을 새 창으로 엽니다. |
| 도움말 | 버전 | 지금 열린 Studio를 빌드한 날짜 · 시각과 커밋입니다(예: \`2026-12-21 19:41 · fa645d74\`). 시연은 날짜만, 로컬은 「개발 서버」로 나옵니다. |

## 왼쪽 패널

### Theme 탭

공개 테마(Fruit · Dragon Palace · Treasure Island · Seahawk · Bird Hunter · Hamburger Store와 신규 테마)가 트리로 나옵니다(Mystery 는 공개 보류). 테마를 펼치면 그 테마가 뷰어에 뜹니다. 테마마다 한 줄이고, 그 아래에 테마가 가진 슬롯 타입이 모두 나옵니다. 타입 아래에 그 타입의 설정, 타입들 밑에 테마 공통이 있습니다(022). 여섯 타입을 모두 가진 신규 테마 8종은 테마 공통이 「Classic · Story · Royale」용과 「Arcade · Adventure · Awesome」용 두 줄입니다. 저장 파일이 \`<테마>.meta.json\`과 \`<테마>-plus.meta.json\`으로 나뉘어 값이 서로 다르기 때문입니다. 저장, 불러오기, 작업 지우기도 이 묶음 단위입니다. 「하나만」을 켜면 테마를 펼칠 때 다른 테마를 접고, 「모두 펼치기」로 하위 항목을 엽니다. 키보드는 ← → 로 접고 펴고, Enter · Space 로 고릅니다.

\`\`\`text
Fruit
├─ Classic · Story · Royale …      그 테마가 가진 타입 전부. 타입을 누르면 뷰어가 그 타입으로 바뀐다
│  ├─ 게임 상태                    일반 · 피버 · 배경 모드를 나란히 둔다
│  │  ├─ 일반                      Reel(회전·정지 타이밍 · 스톱연출 · 블러 · 릴 효과음)
│  │  │                            · 배경 이미지(색상 · 이미지 · 맞춤 · 움직임 · 색 보정 · 배경음)
│  │  │                            · HUD(릴 보드 스타일 · 점수판·크레딧 · 경계선 · 하단 버튼)
│  │  ├─ 피버                      Reel · 배경 이미지 · HUD (이름을 바꿀 수 있다, 진입 연출은 속성에서)
│  │  └─ 배경 모드                 배경 이미지 · HUD (일반 릴로 돈다, 이름을 바꿀 수 있다)
│  ├─ 당첨 연출                    연출 모아보기 · 배당별 연출
│  └─ RTP                          일반 · 심볼 분포 · 배당표 · 특수 (Fruit 만, 다른 테마는 「미지원」)
└─ 테마 공통                       HUD 기본값 · Symbol · Cinematics · Assets
\`\`\`

게임 상태 이름은 테마 메타의 상태 이름입니다. Fruit 은 Classic 1-BAR · 벨 · 체리 FEVER, Story FEVER · 폭풍 전조(배경 모드), Royale 프리스핀 · 스페셜 스테이지(배경 모드)입니다.

| 노드 | 고치는 것 |
| --- | --- |
| 타입 › 게임 상태 | 일반 · 피버 · 배경 모드 목록(20 확률 체계 결정). 상태를 고르면 종류 · 발동 조건(Single · Dual) · 횟수 · 전이 요약을 보이고, 「연출 실행」은 Game 탭에서 발동 판 없이 상태를 바로 시작해 진입 연출 → 모드 스핀 → 일반 복귀를 인게임 로직 그대로 돌립니다(배경 모드는 최소 길이 · 진짜). 피버 노드의 「진입 연출」은 그 피버의 진입 세레머니를 고릅니다(\`states.<피버>.enter\`) — 「공용」이면 당첨 연출의 FEVER 진입 연결, 「연결 안 함」이면 없음, 인게임도 같은 값을 씁니다. 피버 · 배경 모드 이름은 트리에서 더블 클릭(또는 F2)으로 바꿉니다(최대 20자, Enter 저장 · Esc 취소, \`states.<상태>.name\`). 일반은 이름이 고정입니다. |
| 게임 상태 › 상태 › Reel | 릴 회전(회전·정지 타이밍 · 스톱연출 · 블러, 늘 타입 · 모드별)과 릴 시작 · 회전 · 정지 음원. FEVER 로 볼 때 「일반 회전 설정을 FEVER 로 복제」. 보드 · 칸 색은 같은 상태의 HUD › 릴 보드 스타일에서 고칩니다. |
| 게임 상태 › 상태 › 배경 이미지 | 배경 색 · 이미지 · 맞춤 · 위치 · 움직임 · 색 보정, 배경음(BGM). |
| 게임 상태 › 상태 › HUD | 릴 보드 스타일(「HUD와 같이 쓰기」 기본 켜짐 — 보드 바탕 · 보더 색이 HUD 패널을 따름, 칸 바탕), 점수판·크레딧 · 경계선 · 하단 버튼 색을 이 상태만 다르게. 보더 모양은 읽기 전용 요약과 「테마 공통에서 편집」. 피버 상태 HUD 는 묶음별로 특수 모드 HUD 기본값을 물려받고 고친 묶음만 저장합니다(「기본값 따르기」로 되돌림). 배경 모드는 일반 HUD 를 물려받습니다. |
| 타입 › 당첨 연출 | 일반 당첨 · 큰 당첨(배당별 연출에서 따로 정하지 않은 조합의 기본값) · FEVER 진입 · 승격 당첨에 연결한 당첨 문구, 큰 당첨 기준. 줄마다 「문구 고치기」를 누르면 문구 편집과 연결한 FX 가 열립니다. |
| 당첨 연출 › 연출 모아보기 | 기획서의 연출(승격 · 등급 승격 · 슬로우 정지 · 조커 · 세트 · 판 전체 · HOLD 유도 · 피버 · 배경 · Double Up)을 한곳에서 재생합니다. 지금 타입 · RTP 작업본으로 나올 수 없는 연출은 누를 수 없고, 아직 만들지 않은 연출은 따로 표시합니다. |
| 당첨 연출 › 배당별 연출 | 조합(「체리 × 3」 · 「ANY BAR × 3」 · 「ANY 과일 × 9」 등, RTP › 배당표와 같은 이름 · 키)마다 당첨 문구 · Ceremony · FX · 사운드. 줄 옆 \`×N\` 은 RTP 작업본 배당 참고값이라 여기서 고치지 않습니다(RTP 노드에서 고칩니다). 연결하지 않은 항목은 기본(문구는 배수 기준 등급, 나머지는 Symbol 연결)을 따르고, 한 보드에 여러 조합이 당첨되면 배당이 가장 큰 조합의 연출을 씁니다. |
| 타입 › RTP › 일반 | 작업본 머리 — 버전 태그 · 목표 RTP 범위 · 검사 상태, 저장소 파일과 같은지, 보드별 검증 상태(최근 표본 · 이전 설정 값), 「Game에서 실행」 · **Export**(현재 작업본의 100만 회 기록을 검증 근거로 포함, Single · Dual 통과 · 점검 이상 없음일 때만 켜짐), 「작업본 ▾」(작업본 JSON 내보내기 · 설정 JSON 불러오기 · 저장소 값으로 되돌리기). 관리자 서버를 연결한 빌드에서는 「확정 RTP 서버 업로드」로 배포 초안을 올린다. |
| 타입 › RTP › 심볼 분포 | 게임 상태마다 표 하나(Single · Dual 공용). Classic 칸 가중치(칸별, 합계 1,000, 「남은 값」은 Blank 가 가져감), Story 열 가중치(1열 · 2·3열 · 4열, 합계 1,000, 쓸 수 없는 칸은 「—」), Royale 릴 스트립(릴 5개마다 심볼 개수, 칸 수 10 ~ 200 — 개수를 고치면 그 릴만 고정 시드로 다시 섞음). 가짜 배경 모드는 일반 표를 씁니다. 고친 값은 편집본이고 「적용」해야 작업본에 들어갑니다(「되돌리기」로 취소). |
| 타입 › RTP › 배당표 | 조합별 배당(Classic · Story 는 선당 BET 배수, Story 는 3 BET 기준 3개 · 4개 · 2 체리 · 3 Joker · ALL FRUIT, 3개 · 2 체리 선 끝에 4열 배수 칩이 붙은 「× 2 · × 3 · × 5」 줄(예: 3 1BAR × 5) — 배당은 선 조합 × 칩이라 고치지 않고 그룹만 정하며 확률 설계에서 목표를 넣습니다(3개 배당이 0 이면 칩 조합도 0), Royale 은 심볼별 3 · 4 · 5개 선당 코인 배수와 스캐터 배당). Single · Dual 공용, 「적용」으로 넣습니다. 머리의 「0점 가리기」를 켜면 배당 0 인 조합을 숨깁니다(켤 때 · 조합 목록이 바뀔 때 다시 고르고, 브라우저에 남아 세 타입이 같이 씁니다). |
| 타입 › RTP › 특수 | 특수 규칙 — Classic FEVER 목표 · 무료 스핀, Story FEVER · 배경 모드 · 승격 · Joker 계수 · HOLD(유도 % · 최소 · 최대 지연), Royale 배경 모드 · 진입 스캐터 수 · 무료 스핀 · 재발동 · 스캐터 수집(목표 · 무료 스핀) · 누적 배수 단계 · HOLD. Dual 진입 조건은 Single × 2 로 계산합니다. |
| 테마 공통 › HUD 기본값 | 일반으로 보면 일반 상태 공통 색, FEVER 로 보면 「특수 모드 HUD 기본값」(피버 상태가 따로 정하지 않은 HUD 묶음이 따름)과 테마 전체 보더 모양(릴 보드 외곽 · 릴 · 칸, 점수판·크레딧, 하단 버튼 반경 · 외곽선 · 테두리). 보더 모양은 여기서만 고치고 모든 타입 · 게임 상태가 따릅니다(메타 \`common.shape\`). 하단 버튼의 Foreground(글자 · 외곽선) · Background · Icon, 버튼음도 여기입니다. 「릴 보드 외곽에도 적용」으로 점수판 모양을 릴 보드 외곽에 복사합니다. |
| 테마 공통 › Symbol | 심볼 이름은 그 테마의 이름표를 씁니다(Hamburger 는 감자튀김 · 싱글 버거 등, 배당별 연출 · 시나리오도 같음). 심볼마다 당첨 연출 연결 — Ceremony · FX · 당첨 음원, 「실제 릴 칸에서 재생」. |
| 테마 공통 › Cinematics | 시네마틱 지점별 음원, Cinematic 모니터, 「Game에서 실행」. |
| 테마 공통 › Assets | 테마 번들 파일 보기(심볼 · 이미지 · 음원), 로컬 이미지 · 음원 불러오기, 음원별 볼륨. |

- 다른 타입 아래 노드를 누르면 뷰어가 그 타입으로 바뀝니다. 게임 상태(피버) 아래 노드를 고르면 뷰어가 FEVER 로, 일반 · 배경 모드 아래 노드는 일반으로 바뀝니다.
- 테마 이름 옆 배지는 진행상태입니다. 「서비스」는 그 테마의 모든 타입이 전용 RTP 파일이 목표 범위 안의 100만 회 검증을 마쳤고 기획 연출이 남지 않은 테마, 「제작중」은 하나라도 전용 규칙을 만들었지만 할 일이 남은 테마, 「제작 전」은 Fruit 규칙에 그림 · 소리만 입힌 테마입니다. 배지를 누르면 아직 끝나지 않은 첫 타입을 고르고 오른쪽 속성 위에 타입별 남은 일을 보입니다. 저장소에 넣은 값으로만 정하므로 브라우저 작업본은 Export 해 저장소에 넣어야 바뀝니다. 화면 · 소리를 사람이 확인했는지와 실제 출시 여부는 나타내지 않습니다.
- 노드 오른쪽 배지 — 노란 「개별」은 공통값(또는 일반 상태) 대신 따로 정한 값, 「일반 상속」 · 「기본값 상속」은 비워 두어 물려받는 값, 「미지원」은 RTP 결과 제공 어댑터가 없는 테마입니다. 마우스를 올리면 설명이 나옵니다.
- 릴 보드 · 배경 · 당첨 연출 · HUD 줄의 눈 단추는 숨기기, 옆 단추는 단독 보기입니다. 둘 다 작업용 표시라 내보내는 파일에 들어가지 않습니다.

### Ceremony 탭

Ceremony 는 당첨 칸의 심볼 자체가 움직이는 방식(크기 · 회전 · 이동 · 프레임 재생)입니다. 목록은 모든 테마가 함께 쓰는 라이브러리(\`raw-assets/presentation.library.json\`)입니다. 기본 맥박 · 크게 튀기 같은 기본 항목과 테마 전용 항목(「Fruit · 오락실 점등」처럼 테마 이름이 붙은 것)이 함께 있습니다. 이름 옆에는 쓰는 테마 수(「사용 N」)와 고친 상태(「고침」 · 「새」)가 나옵니다. 여기서 고친 값은 그 항목을 쓰는 모든 테마에 반영됩니다. 다른 테마가 쓰는 항목은 지울 수 없습니다. 심볼과 잇는 것은 Theme › Symbol 에서 라이브러리 항목을 고르는 것으로 합니다.

### FX 탭

FX 는 당첨 칸 위에 겹치는 파티클(코인 · 별 · 빛)입니다. 분출기를 3개까지 겹칩니다. FX 를 고르면 뷰어에서 끌어 시작점을 옮깁니다. 당첨 연출의 당첨 문구와 Symbol 에서 연결합니다.

FX 라이브러리에는 색종이 폭발, 코인 비, 불꽃놀이, 빛기둥, 릴 테두리 에너지, 수렴, 충격파 링, 얼음 파편, 네온 스트릭, 버블, 먼지, 보석·심볼 파편이 있습니다. 단독 또는 인게임 합성으로 미리 봅니다. 분출기 속성에서 색, 불투명도, 크기와 밀도를 조정할 수 있습니다. 반복 분출의 한 주기는 분출 시간으로 조정하며, 뷰어 Auto 는 미리보기를 이어서 다시 재생합니다. 정지는 새 분출과 화면에 남은 입자를 정리합니다.

Ceremony · FX 탭에서 고친 값은 먼저 이 브라우저의 초안으로 저장됩니다. 항목마다 「저장소 값으로」, 패널 아래 「저장소 값으로 모두 되돌리기」로 되돌립니다. 인게임에 반영하려면 「라이브러리 내보내기」로 받은 \`presentation.library.json\` 으로 저장소 파일을 바꿉니다. 고친 내용이 있으면 파일 › 변경 리소스 확인에도 라이브러리 파일이 나옵니다. 라이브러리 편집은 테마 실행 취소 · 다시 실행에 들어가지 않습니다.

### Bonus Games 탭

공용 부가 게임 목록입니다(BG_01 Card High/Low · BG_02 동전 앞뒤 · BG_03 주사위 홀짝 · BG_04 주사위 High/Low · BG_06 주사위 눈 맞추기 · BG_08 안전 칸 · BG_09 배수 룰렛 · BG_10 심볼 두 개 · BG_11 심볼 순서 · BG_12 주사위 두 개 합 · BG_13 두 바퀴 · BG_14 카드 점수 합 · BG_15 같은 카드). 「바로 플레이」는 테마 · 타입과 상관없이 1,000 으로 부가 게임만 엽니다. 연습 판이라 Studio 크레딧은 바뀌지 않습니다.

테마에 이을 부가 게임은 Theme › 테마 공통 › 보너스게임에서 고릅니다. 적용 범위는 테마 공통 또는 이 타입만이고, 「연결 안 함」이면 DOUBLE UP 을 제안하지 않습니다. 「Game에서 실행」은 당첨 스핀부터 슬롯 복귀까지 시연하며 지급은 Studio 크레딧에 들어갑니다.

## 오른쪽 프로퍼티와 적용 범위

고른 노드의 설정이 오른쪽에 나옵니다. 제목은 「Classic › 게임 상태 › 일반 › 배경 이미지」처럼 트리 경로입니다. 위 상자가 저장 단위와 적용 범위를 알립니다.

- **타입 아래 노드(게임 상태의 Reel · 배경 이미지 · HUD, 당첨 연출)** 는 「공통값 사용」 또는 「Classic 만」입니다.
  - 공통값을 쓰는 동안 고치면 **그 타입만** 따로 저장합니다. 다른 타입은 그대로입니다.
  - 「전체 적용」을 켜고 고치면 공통값이 바뀌어 공통값을 쓰는 타입이 함께 바뀝니다(따로 정한 타입은 그대로). 이 스위치는 작업 상태라 새로 열면 꺼져 있습니다.
  - 따로 정한 묶음은 「공통값 다시 사용」(이 값을 버리고 공통값을 받음) 또는 「이 값을 공통으로」(지금 값을 공통값으로 올림)로 돌립니다.
- **피버 · 배경 모드 아래 노드** 는 그 상태만의 값입니다(메타 \`types.<타입>.states.<상태>\`). 비워 두면 일반(피버 HUD 는 특수 모드 HUD 기본값)을 물려받고, 「일반 값으로 되돌리기」 · 「기본값 따르기」로 다시 물려받습니다.
- **테마 공통 › HUD 기본값** 은 늘 공통값을 고칩니다.
- **Symbol · Ceremony · FX** 는 「테마 공통 / 이 타입만」 단추로 고릅니다.
- **RTP 노드** 는 연출 메타와 따로인 RTP 작업본(타입별)을 고칩니다. 실행 취소 대상이 아니고, 「작업본 ▾ › 저장소 값으로 되돌리기」로 돌립니다.

저장 단위는 노드 묶음입니다 — Reel(릴 음원), 배경 이미지(배경 · 배경음), HUD(릴 보드 · 판 · 경계선 · 버튼 색 · 버튼음), 당첨 연출, 심볼 연결, Ceremony, FX, 시네마틱 음원 · 볼륨. 외형은 일반 · FEVER 를 함께 묶습니다. 릴 회전(Reel › 회전·정지 타이밍 · 스톱연출 · 블러)은 늘 타입 · 모드별로 저장합니다. 인게임은 세 타입 모두 이 값을 전부 읽습니다. 플레이어가 환경설정에서 회전 속도를 바꾸면 일반 모드의 릴 회전만 플레이어 설정을 따릅니다.

## 음원

- 음원을 고르는 곳: 테마 공통 › HUD 기본값 › 하단 버튼(버튼음), 게임 상태 › 상태 › Reel › 릴 효과음(시작 · 회전 · 정지), 게임 상태 › 상태 › 배경 이미지 › 배경음, Cinematics(지점별), Symbol(당첨 음원).
- 드롭다운 오른쪽 ▶ 로 듣고 ■ 로 멈춥니다. 한 번 울리는 음원은 끝나면 ▶ 로 돌아옵니다.
- Assets › 음원은 세 묶음입니다.
  - **등록 음원**: 테마 번들(\`raw-assets/<번들>{m}/audio/\`)에 실제로 있는 파일.
  - **번들에 아직 없음**: 내보낸 파일이 가리키지만 저장소에 아직 넣지 않은 음원. 「넣기 전」으로 표시되고, 이 창에서는 불러온 파일로 들립니다.
  - **로컬 음원**: 이 창에서 불러온 파일. 모든 음원 선택기에 「· 작업용」으로 나옵니다. 인게임에서는 저장소에 넣기 전까지 무음입니다.
- 볼륨은 음원 파일마다 하나(0~100%)입니다. 같은 음원을 여러 곳에 쓰면 같은 볼륨이 들어갑니다.
- 로컬 음원을 고르고 「등록 음원으로 바꾸기」를 하면 사용처와 볼륨이 등록 음원으로 넘어갑니다.

## 자동 저장

- 등록값과 다른 테마의 작업값과 불러온 음원 · 이미지는 브라우저 저장소(IndexedDB)에 자동 저장됩니다. 새로고침하거나 다시 열면 「이전 작업을 이어서 열었습니다」 안내와 함께 이어집니다.
- 저장은 브라우저와 주소마다 따로입니다. \`localhost\` 와 \`<PC IP>\` 주소의 작업은 서로 보이지 않습니다. 옮기려면 내보낸 파일을 다른 쪽에서 파일 › JSON 열기로 엽니다(불러온 음원은 다시 불러옵니다).
- RTP 작업본 · 검증 기록 · 시뮬레이션 시드는 타입마다 이 브라우저(localStorage)에 남고, 여러 창이 함께 씁니다. 다른 브라우저로 옮기려면 RTP › 일반 「작업본 ▾ › 작업본 JSON 내보내기」 뒤 「설정 JSON 불러오기」.
- 등록값으로 돌리려면 파일 › 작업 지우기(연출), 「작업본 ▾ › 저장소 값으로 되돌리기」(RTP).

### 화면 상태 주소

작업값은 브라우저 저장소가 맡고, 지금 보는 화면은 주소 쿼리에 남습니다(2026-12-13 사용자 확정). 새로 고침하거나 주소를 다른 창에 붙여 넣으면 같은 화면으로 열립니다. 값을 바꿀 때마다 주소를 고쳐 쓰고 기록은 쌓지 않으므로 뒤로 가기가 늘지 않습니다. 시연 페이지(\`/txcasino-studio/\`)에서도 같습니다. 시연 배포는 게임과 같은 오리진(\`txstack.github.io\`)입니다. 예전 시연 \`code7004.github.io/TxCasinoPreview/studio\` 와는 오리진이 달라 작업본이 넘어오지 않으므로, 예전 주소에서 Export 한 파일을 새 Studio 에서 가져옵니다.

| 쿼리 | 화면 |
| --- | --- |
| \`theme\` · \`node\` · \`left\` | 테마, 트리에서 고른 노드, Project 탭(\`theme\` · \`ceremony\` · \`fx\` · \`bonus\`) |
| \`tab\` · \`layout\` · \`right\` · \`split\` | 가운데 왼쪽(또는 Single) 탭, Main View Layout(\`single\` · \`two\`), Two Columns 오른쪽 탭과 왼쪽 칸 비율 |
| \`type\` · \`board\` · \`land\` · \`mode\` · \`fever\` | View › 슬롯 타입 · 보드 · 가로 배치 · 모드 · FEVER 유형(FEVER 일 때만) |
| \`orient\` | 가로 · 세로 |
| \`scenario\` | 시나리오(이벤트 포함) |

- 주소에 Main View 값이 있으면 브라우저에 저장한 Main View 값보다 먼저 씁니다.
- 모르는 값은 기본값으로 엽니다. 테마에 없는 시나리오는 자동(일반)으로 돌아갑니다.
- Game 탭은 자동 저장 작업값을 되살린 뒤 지금 선택으로 올립니다.

## 저장소에 반영하기

Studio 는 저장소에 쓰지 않습니다. 반영은 사람이 목록을 보고 합니다(2026-12-04 사용자 결정).

1. 파일 › **내보내기**로 \`<테마>.meta.json\` 을 받습니다.
2. 파일 › **변경 리소스 확인…** 을 엽니다. 예:

\`\`\`text
copy fruit.meta.json > fruit{m}/fruit.meta.json        # 메타 — 변경 음원
copy my-hit.wav > fruit{m}/audio/sfx/my-hit.wav            # 새 음원 — 릴 정지
remove fruit{m}/audio/sfx/fruit-studio-reel-stop.wav       # 쓰는 곳 없음
\`\`\`

3. 경로는 \`Source/packages/runtime/raw-assets/\` 기준입니다. \`copy\` 줄은 받은 메타 파일과 처음 불러온 원본 음원 · 이미지를 그 자리에 넣고, \`remove\` 줄은 다른 곳에서 쓰지 않는지 확인한 뒤 지웁니다. 「목록 저장하기」로 txt 를 받아 두면 편합니다.
4. 넣은 메타는 저장소 \`Source/\` 에서 모양을 맞춥니다.

\`\`\`bash
pnpm exec prettier --write "packages/runtime/raw-assets/*/*.meta.json"
\`\`\`

5. 개발 서버가 새 파일을 다시 읽으면 목록에서 그 줄이 빠집니다. 「바꿀 파일이 없습니다」가 나오면 반영이 끝난 것입니다.
6. 게임 앱(\`http://localhost:5174/\` 타이틀 → 로비 → 그 테마)에서 확인하고 커밋합니다.

RTP 는 따로 반영합니다. RTP › 일반 **Export** 로 받은 \`<테마>-<타입>.rtp.json\` 으로 \`Source/packages/runtime/raw-assets/<번들>{m}/\` 의 같은 이름 파일을 바꾸고 커밋합니다. 저장소 파일이 승인값이고, 인게임은 빌드 때 이 파일을 기본 규칙으로 읽습니다. 바꾼 뒤 Studio 를 새로고침하면 RTP › 일반에 「저장소 값과 같음」이 보입니다.

## 테마 연출 파일(메타)

인게임과 Studio 가 같이 쓰는 파일입니다. 위치는 \`Source/packages/runtime/raw-assets/<번들>{m}/<테마>.meta.json\` 이고, 빌드 때 코드에 들어갑니다(\`src/effects/gameEffects.ts\`). AssetPack 은 이 파일을 무시합니다.

\`\`\`text
{
  "schemaVersion": 10,                예전 버전(8 · 9)은 읽지 않는다 — 자동 저장본은 등록값으로 열고 「<테마>@old」로 남긴다
  "theme": "fruit",
  "common": {                         테마 공통 — Classic · Story · Royale 이 함께 쓴다
    "looks":        { normal, fever } 배경 · 릴 보드 · HUD · 경계선 · 하단 버튼 외형(fever = 특수 모드 HUD 기본값)
    "shape":        { board?, hud?, buttons? }     테마 전체 보더 모양(반경 · 외곽선 · 테두리, 화면 px)
    "sounds": {
      "reel":       { start, spin, stop }
      "bgm":        배경음
      "cinematics": { "<시네마틱>": { "<지점>": 음원 } }
      "buttons":    { spin?, bet?, toggle? }   없으면 그 버튼은 소리 없음
      "volumes":    { "<음원 경로>": 0~100 }    100 은 적지 않는다
    },
    "presentation": {
      "presets", "events": { win, bigWin, feverEnter }, "bigWinMultiplier",
      "ceremonies": [ … ],            라이브러리에 없는 Ceremony 만(보통 빈 목록)
      "effects":    [ … ],            라이브러리에 없는 FX 만(보통 빈 목록)
      "symbols":    { "<심볼 ID>": { ceremony, effect, sound } }
    }
  },
  "types": {
    "classic" | "story" | "royale": {
      "modes":    { normal, fever }   릴 회전 — 늘 타입별
      "states": {                     게임 상태별 값 — 피버 · 배경 모드 id(Classic bar · bell · cherry, Story fever · background, Royale free · background)
        "<상태>": { name?, enter?, reel?, background?, bgm?, hud? }   정하지 않은 값은 일반(HUD 는 기본값)을 물려받는다
      },
      "override": {                   「이 타입만」으로 고친 묶음만
        "reel":       { sounds? }
        "background": { look: { normal, fever }, candidates?, bgm? }
        "hud":        { look: { normal, fever }, sounds? }   릴 보드 · 판 · 경계선 · 버튼 색, 버튼음
        "events":     당첨 연출 — presets · events · bigWinMultiplier · pays?(조합 키 → { text?, ceremony?, effect?, sound? })
        "symbols" · "ceremonies" · "effects" · "sounds"(시네마틱 · 볼륨)
      }
    }
  }
}
\`\`\`

- Ceremony · FX 정의는 \`raw-assets/presentation.library.json\`(공용 라이브러리)에 있고, 테마 파일의 \`symbols\` · \`pays\` · 이벤트는 그 id 만 가리킵니다. 읽을 때 라이브러리 항목을 채워 넣고, 쓸 때 라이브러리 항목은 뺍니다. 라이브러리와 값이 같은 예전 테마 항목은 읽을 때 라이브러리 id 로 다시 잇습니다.
- 음원 · 이미지 경로는 테마 번들 기준입니다(\`audio/sfx/…\`, \`audio/bgm/…\`, \`background/…\`). \`local:<이름>\` 은 Studio 에서 불러온 작업용 파일이라 인게임에서는 무음 · 바탕색입니다.
- 파일 › JSON 열기에서 형식이 틀리면 지금 작업값은 그대로 두고 이유(\`$.경로: …\`)를 알립니다. 테마 파일은 버전 10 만 읽습니다(2026-12-13 사용자 결정 — 개발 단계라 예전 메타는 새로 저장).
- 각 항목의 자세한 값은 [017 요구사항](../requirements/017_ingame_editor.md), [018](../requirements/018_editor_v2.md), [021](../requirements/021_studio_symbol_presentation.md)을 봅니다.

## 새 테마 RTP 기준

Fruit(Classic · Story · Royale)에서 정한 확률 체계를 다음 테마의 기준으로 씁니다. 새 테마도 같은 다섯 층 · 같은 화면 · 같은 검증 기준을 따르고, 다른 것은 테마 기획서의 규칙(심볼 · 배당 · 특수 기능)뿐입니다. 결정 근거는 [20 확률 체계](../../design/balance/20_PROBABILITY_SYSTEM.md), 파일 · 검증 규격은 [17](../../design/balance/17_RTP_CONFIGURATION.md)입니다.

### 기준 값

| 항목 | 기준 | 근거 |
| --- | --- | --- |
| RTP 계산 | **최종 총 지급 ÷ 총 유료 BET × 100**. FEVER · HOLD 스핀 · 승격 · 부가게임은 마지막 유료 스핀에 이어진 것까지 정산해 넣는다. Dual 은 두 보드의 BET · 지급을 합친다 | 17 |
| 목표 범위 | 공통 기본 **94.5 ~ 95.5%**(\`targetRtp\`). 타입 예외는 그 타입 파일에 범위와 이유를 남긴다. 지금 Fruit 작업본은 테스트 범위(Classic 92 ~ 95%, Story 91 ~ 95%)다 | 17 |
| 파일 | 테마 · 슬롯 타입마다 하나, \`raw-assets/<번들>{m}/<테마>-<타입>.rtp.json\`. 저장소 파일이 승인값 | 17 |
| 표 | 게임 상태(일반 · 피버 · 배경 모드)마다 확률 표 하나, **Single · Dual 공용**. 가짜 배경 모드는 일반 표 | 19 · 20 |
| Dual | 표를 따로 두지 않고 **진입 조건 = Single 달성값 × 2**(두 보드 합산 게이지). 검증만 Single · Dual 각각 | 17 · 20 |
| 확률 구조 | 자연(심볼 분포) → 보정(조합 목표 기대 횟수, 필수) → 서명 표 추첨. 인게임 · Game · 시뮬레이션이 같은 코드 | 20 2절 |
| 확정 검증 | 유료 스핀 **100만 회**, Single · Dual 각각, HOLD 없음, 부가게임 항상 수령. 시드 수는 타입별(Classic 1 · Royale 10). 변동이 큰 타입(누적 배수 · 큰 프리스핀)은 시드 여러 개 평균 | 17 |
| 승인 | 실측 RTP 만 근거. 두 보드 「통과」 + 비교 · 점검 이상 없음일 때만 Export 가 켜지고, Export 파일에 검증 기록이 들어간다 | 19 ⑤ |
| HOLD | 지급 시점만 늦추는 연출 — 수락 · 건너뛰기 RTP 는 HOLD 없음과 시드 차이 안이어야 한다 | 17 |

### 새 테마를 들일 때

1. **기획 규칙 정리** — 테마 기획서에서 심볼 · 배당 의미 · 게임 상태(피버 · 배경 모드의 발동 조건 · 횟수) · 특수 기능을 [테마 기획 양식](../../design/templates/00_Concept_Form.md) 기준으로 확정합니다. 배당표 조합 이름은 「심볼명 × N」([19 조합 이름 규칙](../../design/balance/19_PROBABILITY_GUIDE.md#조합-이름-규칙)).
2. **결과 제공 어댑터 만들기(개발)** — 그 테마 · 타입의 판정 · 서명(당첨 목록 + 게이지 + 적립), 자연 분포 계산(P₀), RTP 파일 읽기 · 검사 · Export, 시뮬레이션 집계를 [20 3.1 코어와 어댑터](../../design/balance/20_PROBABILITY_SYSTEM.md#31-코어와-어댑터)에 맞춰 붙이고 \`rtpKinds.ts\` 에 등록합니다. 그 전까지 Studio 트리의 RTP 는 「미지원」입니다. 기존 Classic · Story · Royale 틀을 쓰면 코어(보정 · 서명 표 · 화면)는 그대로입니다.
3. **처음 작업본** — 기획 수치로 \`<테마>-<타입>.rtp.json\` 첫 파일을 만들어 저장소에 넣습니다(검증 기록 없음). Studio 는 이 파일로 작업본을 열고 시드를 정합니다.
4. **자연 RTP** — RTP › 심볼 분포에서 일반 → 피버 → 배경 모드 순서로 가중치를 고쳐 「적용」. 판 모양(Hit Rate · 다중 라인 · 게이지 리듬)과 RTP 를 목표 근처까지 자연으로 잡습니다.
5. **보정** — 확률 설계에서 꼭 필요한 조합만 목표를 넣어 전체 추정 RTP 를 범위 가운데로. 보정 RTP 절댓값이 작을수록 좋습니다([19 설계 요령](../../design/balance/19_PROBABILITY_GUIDE.md#설계-요령)).
6. **검증** — 확률 시뮬레이션 100만 회 Single · Dual(타입별 시드 수). 「모드별 당첨 빈도」에서 상태마다 추정과 실측이 맞는지, 게임 상태 「연출 실행」 · Game 에서 실제 흐름을 봅니다.
7. **Export · 커밋** — 버전 태그를 \`<테마>-<타입>-candidate-<날짜>\` 처럼 고치고 Export → 저장소 파일 교체 → 커밋. 검증 기록 문서(\`Documents/development/verification/\`)와 [슬롯 개발 체크](../../management/rules/09_SLOT_DEVELOPMENT_CHECKLIST.md)에 실측 RTP · 시드 · 조건을 남깁니다.

### 기록에 남길 것

설정 버전과 파일 식별값(작업본 전체 · 보드별), 시드 · 시드 수, 유료 스핀 수, 슬롯 타입, 보드, BET, HOLD · 부가게임 정책, 실측 RTP · Hit Rate · 게임 상태 진입 간격, 비교 · 점검 결과. Export 파일의 \`verification\` 에 같은 값이 들어갑니다.

## 에셋 번들과 manifest

- 테마 파일(그림 · 음원)은 \`Source/packages/runtime/raw-assets/<번들>{m}/\` 에 둡니다. 폴더 규칙은 [게임 에셋 폴더 구조](../../art/specifications/02_RAW_ASSET_STRUCTURE.md).
- 개발 서버와 빌드는 AssetPack 으로 앱마다 \`apps/<앱>/.generated/game-assets/\` 와 그 안의 \`manifest.json\` 을 만듭니다(Studio 는 \`apps/studio/.generated/game-assets/\`). manifest 는 번들마다 파일 목록과 실제 주소(이름 뒤 해시, 음원은 ogg · mp3 변환본)를 담습니다. Studio 의 등록 음원 · 이미지 목록과 인게임 로딩이 이 manifest 를 읽습니다.
- \`.generated/game-assets/\` 는 생성물이라 고치거나 커밋하지 않습니다. 앱마다 출력 · 캐시(\`apps/<앱>/.assetpack/\`)가 따로라 여러 앱을 함께 띄우거나 빌드해도 서로 덮지 않습니다. 그림 · 음원을 못 읽으면 그 앱의 개발 서버를 끄고 \`apps/<앱>/.generated/\` · \`apps/<앱>/.assetpack/\` 을 지운 뒤 다시 켭니다.

## 파일 받기와 주소

- \`http://localhost:5174\` 또는 https 로 연 Chrome · Edge 는 받을 때 저장 위치 · 이름을 고르는 창이 뜨고, 마지막 폴더를 기억합니다.
- 그 밖(\`http://<PC IP>:5174\`, Safari 등)은 다운로드 폴더로 받습니다.

## 따라 해 보기 — 심볼 당첨음 바꾸기

Fruit 의 수박 당첨음을 새 음원으로 바꿔 인게임까지 넣어 봅니다. 10분쯤 걸립니다.

1. \`http://localhost:5174/txcasino-studio/\` 를 엽니다. Theme 탭에서 Fruit 가 펼쳐져 있고 뷰어에 Fruit Classic 이 보입니다.
2. Fruit › 테마 공통 › Assets › 음원을 고르고, 「음원을 끌어 놓거나 눌러 고르세요」에 짧은 wav · ogg 파일을 놓습니다. 로컬 음원 목록에 「<이름> · 작업용」이 생깁니다.
3. Fruit › 테마 공통 › Symbol › Symbol 4 · watermelon 을 고릅니다. 오른쪽 「당첨 음원」에서 방금 불러온 음원을 고르고 ▶ 로 들어 봅니다.
4. 「실제 릴 칸에서 재생」을 눌러 뷰어의 수박 칸에서 Ceremony · FX · 음원이 함께 나오는지 봅니다. GNB 시나리오에서 Symbol4 를 고르고 뷰어 재생을 눌러도 됩니다.
5. 새로고침해도 연결과 음원이 남아 있는지 봅니다(자동 저장).
6. 파일 › 내보내기로 \`fruit.meta.json\` 을 받습니다. Assets › 음원에서 그 음원이 「번들에 아직 없음 · 넣기 전」으로 옮겨집니다.
7. 파일 › 변경 리소스 확인… 에서 \`copy fruit.meta.json > fruit{m}/fruit.meta.json\`, \`copy <이름> > fruit{m}/audio/sfx/<이름>\` 을 확인합니다. 이미 쓰지 않는 등록 음원이 있으면 \`remove\` 줄도 함께 나옵니다 — 이 연습에서는 건드리지 않아도 됩니다.
8. 목록대로 두 파일을 \`Source/packages/runtime/raw-assets/fruit{m}/\` 에 넣고 메타 모양을 맞춥니다([반영 순서](#저장소에-반영하기) 4).
9. 잠시 뒤 Studio 를 새로고침하면 그 음원이 등록 음원으로 올라가고 변경 리소스 목록이 비어 있습니다.
10. 게임 앱 로비에서 Fruit Classic 에 들어가 수박이 당첨될 때 새 음원이 울리는지 봅니다. 연습이었다면 \`git checkout\`/\`git clean\` 으로 되돌립니다.

## 알려진 제한

- 휴대폰 화면은 지원하지 않습니다.
- 라이브러리 초안과 자동 저장은 브라우저 · 주소마다 따로입니다. 아직 내보내지 않은 새 라이브러리 항목을 심볼에 이으면 그 복사본이 테마 파일에도 들어갑니다.
- 내보낸 메타는 prettier 모양과 달라 넣은 뒤 \`prettier --write\` 가 필요합니다(커밋할 때도 맞춰집니다).
- RTP 편집 · 확률 설계 · 확률 시뮬레이션은 Fruit Classic · Story · Royale 만 됩니다. 다른 테마는 결과 제공 어댑터를 만든 뒤 열립니다([새 테마 RTP 기준](#새-테마-rtp-기준)).
- 서명 표가 큰 작업본(Royale 약 4MB)은 확률 설계 · Export 가 몇 초 걸립니다. 용량 줄이기는 보류입니다([plans/029](../plans/029_signature_table_size.md)).
- 음원 로직 후속(번개 지점 음원 겹침, 릴 정지음 시점, 당첨 Ceremony 음원 0.5초 지연)은 [021 검증의 후속](../verification/021_studio_symbol_presentation.md#미확인--후속)을 봅니다.

## 버전과 변경 이력

| 날짜 | 내용 | 문서 |
| --- | --- | --- |
| 2026-12-01 | 인게임 연출 에디터 1차(\`/editor\`, 연출 JSON v3) | [017](../verification/017_ingame_editor.md) |
| 2026-12-02~03 | 에디터 v2 · SlotStudio(\`/studio\`), 테마 계층, HUD 하단 버튼 외형 | [018](../verification/018_editor_v2.md) |
| 2026-12-03 | 테마 리소스 미리보기 · 8개 테마 인게임 연결 | [019](../verification/019_theme_asset_preview.md) · [020](../verification/020_studio_theme_ingame.md) |
| 2026-12-04 | 심볼 당첨 연출(Ceremony · FX · 음원), Cinematic 모니터, 배경 움직임 · 후보 | [021](../verification/021_studio_symbol_presentation.md) |
| 2026-12-04 | 테마 연출 파일 버전 8(테마 공통 + 타입별 덮어쓰기) | [014 제작 기록](../reports/014_studio_theme_production.md) |
| 2026-12-05 | 타입 우선 트리(Classic · Story · Royale › Reel · Background · Score · HUD Overrides), 노드 단위 덮어쓰기, 전체 적용 | [022](../verification/022_studio_type_hierarchy.md) |
| 2026-12-05 | Score › 배당판 — 배당표 줄마다 문구 · Ceremony · FX · 사운드 연결, Classic 인게임은 가장 큰 줄의 연출 | [024](../verification/024_studio_paytable_score.md) |
| 2026-12-07 | Project(Theme · Ceremony · FX · Bonus Games) · Scene · Game 탭, Studio 전용 크레딧, Cinematic · BG_01 「Game에서 실행」 | [025](../verification/025_studio_project_scene_game.md) |
| 2026-12-07 | Fruit Classic RTP 노드(Single · Dual 가중치 · 배당 · 목표 · FEVER), Simulation 탭, Game 결과 제공 어댑터, Export | [026](../verification/026_studio_rtp_simulation.md) |
| 2026-12-07 | Fruit Story RTP 노드(보드 · 표별 열 가중치 · 배당 · 특수 규칙), Simulation HOLD 선택(없음 기준) | [026](../verification/026_studio_rtp_simulation.md#fruit-story-studio-rtp-claude-검증) |
| 2026-12-07 | Fruit Royale RTP 노드(보드 · 모드별 릴 심볼 개수 · 배당 · 스캐터 규칙), Simulation Royale 집계 | [026](../verification/026_studio_rtp_simulation.md#fruit-royale-studio-rtp-claude-검증) |
| 2026-12-07 | Story Simulation 새 HOLD(수락 · 건너뛰기) 대기 큐 비교 정책 | [026](../verification/026_studio_rtp_simulation.md#새-hold-대기-큐-시뮬레이션-claude-검증) |
| 2026-12-07 | Story 인게임 · Game 새 HOLD 전환(기존 35% 없앰), Simulation 이 인게임 세션으로 수락 · 건너뛰기 | [026](../verification/026_studio_rtp_simulation.md#새-hold-인게임-전환-claude-검증) |
| 2026-12-08 | 열 HOLD 재작업 — Story · Royale 열 아래 HOLD(최대 열 수 − 1), 유료 HOLD 스핀, Royale RTP HOLD 절 · Simulation HOLD 정책, 큐 방어 | [026](../verification/026_studio_rtp_simulation.md#열-hold-재작업-claude-검증) |
| 2026-12-08 | HOLD 상시 선택 — 미당첨 보드 뒤 언제나 HOLD, 선 전체 당첨만 끊긴 모양으로 유도, 유도 중 BET · Dual 변경 시 미지급(50 유료 스핀 뒤 지급) | [026](../verification/026_studio_rtp_simulation.md#hold-상시-선택-claude-검증) |
| 2026-12-08 | RTP 후속 개선 — 보드별 검증 근거, Simulation 시드 수(비교용 다중 시드), 경계값 셋째 자리 표시, 편집 · 실행 보드 안내 | [026](../verification/026_studio_rtp_simulation.md#95-목표-후속-개선-claude-검증) |
| 2026-12-08 | Ceremony · FX 를 저장소 라이브러리(\`presentation.library.json\`)로 — 탭에서 편집 · 초안 · 저장소 값으로 되돌리기, Symbol 은 고르기만. Fruit 시네마틱 마지막 릴 실패 · 고배당 승격 완성 / 실패, 다시 도는 릴 감속 · 넘김 정지 | [021](../verification/021_studio_symbol_presentation.md#라이브러리-저장소-파일--시네마틱-완성--실패-claude-2026-12-08-사용자-확정) |
| 2026-12-08 | Royale 조커부스터(컷신 예고 이름 변경) — 확장 Joker 칸이 색종이와 함께 하나씩 터짐, 이벤트 음원 「Joker 칸 터짐」(확장 · 와일드 변환) | [021](../verification/021_studio_symbol_presentation.md#royale-조커부스터-칸-터짐-claude-2026-12-08-사용자-확정) |
| 2026-12-07 | Game 「배당표」 · Score › 배당판 \`×N\` — RTP 작업본 배당을 따름(Classic · Story · Royale) | [026](../verification/026_studio_rtp_simulation.md#game-배당표-작업본-연동-claude-검증) |
| 2026-12-04 | 테마 음원 · 로컬 음원 · 음원별 볼륨 | [021](../verification/021_studio_symbol_presentation.md#theme-음원-설정-ac06ac08-claude-2026-12-04-사용자-확정) |
| 2026-12-04 | 메타를 raw-assets 로 이동, 내보내기 · 변경 리소스 확인 · 자동 저장 | [021](../verification/021_studio_symbol_presentation.md#내보내기--변경-리소스--자동-저장-claude-2026-12-04-사용자-확정) |
| 2026-12-11 | 타입 › 게임 상태(일반 · 피버 · 배경 모드) 트리, 상태 이름 바꾸기, 피버별 진입 연출 · 연출 실행 진입 연출부터, 확률 설계 전이 요약 · Simulation 상태 전이 실측 · 상태 타임라인, RTP 「심볼 분포」, 조합 이름 「심볼명 × N」 · 용어 「조합」 통일 | [Studio 게임 상태 트리](../verification/studio_game_state_tree.md) |
| 2026-12-11 | 확률 시뮬레이션 새 창 보기 — 확률 설계와 나란히, 작업본 · 기록 · 시드 창 간 동기화 | 이 문서 「Simulation 탭」 |
| 2026-12-11 | 확률 설계 조합 표 위 「배당 그룹별 기여 RTP」 막대(저 · 중 · 고, Classic · Story · Royale) — 표의 기여 RTP 를 그룹별로 합산, Classic 은 POOL 적립 몫을 따로 표기 | 이 문서 |
| 2026-12-11 | 확률 설계 자연 분포 계산 대기 화면 — 로딩 스피너, 지금 모드 진행률 · 경과 · 남은 시간, 모드(표)별 대기 · 계산 중 · 완료, 모드 탭 진행률 | 이 문서 |
| 2026-12-11 | 확률 시뮬레이션 실행 중 화면 — 확률 설계 대기 화면과 같은 모양(스피너 · 전체 진행률 · 경과 · 남은 시간, Single · Dual 보드별 · 저배팅 BET 일괄 단계별 상태), 끝나면 결과로 바뀜 | 이 문서 |
| 2026-12-13 | GNB 「도움말」 — 검색(트리 노드 · 탭 · 메뉴 명령, \`⌘K\`, txstack site 검색과 같은 순위 방식) · 이 앱에 대하여(랜딩 새 창) | 이 문서 「GNB 메뉴」 |
| 2026-12-11 | GNB 「뷰어」 → 「View」, View › Main View Layout(Single · Two Columns) — 가운데 탭 두 개를 좌우로 나란히, 칸 자리 바꾸기 · 폭 조절 · 저장 | 이 문서 「GNB 메뉴」 |
| 2026-12-11 | 「새 창에서 보기」를 Game · 확률 시뮬레이션 칸 탭 줄로 옮김(탭 줄의 확률 시뮬레이션 새 창 바로 가기 없앰), Game 새 창 | 이 문서 「Simulation 탭」 |
| 2026-12-16 | 배당판 비교 — 보기 기본값 입력값, 표 제목 「심볼 조합」, 심볼 개수 표기 1연 ~ 5연 | 이 문서 |
| 2026-12-16 | Story 칩 조합 분리 — 3개 · 2 체리 선에 배수 칩이 붙은 당첨을 「3 1BAR × 5」 같은 조합으로 따로 셈 · 조합 이름 「N 심볼명」으로 바꿈(19 조합 이름 규칙)(배당표 그룹 · 기여 RTP · 목표 기대 횟수 · 조합 분포). 배당은 선 조합 × 칩, 서명 표 키는 그대로라 다시 만들 필요 없음 | 이 문서 |
| 2026-12-16 | 조합별 기여 RTP 목록에서 배당 0 조합을 뺌(목표가 남은 경우만 표시) · 보정용 행과 「아무 당첨(0점 조합 포함)」 계산은 그대로(Classic · Story · Royale) | 이 문서 |
| 2026-12-11 | 확률 설계 조합 표 → 「조합별 기여 RTP · 목표 기대 횟수」 슬라이더 목록 — 끌어 놓으면 그 기여 RTP 가 되는 목표 기대 횟수를 역산, 목표는 숫자로도 입력, 자연 → 반영 횟수 · 반영 확률, 보정용 행(아무 당첨 · FEVER 칩 등)은 숫자로만(Classic · Story · Royale). 그룹 기여는 모니터링 — 「비교 · 목표 반영 · 자연」 보기(자연 = 칸 가중치만), 조합 줄에 자연 기여 값 · 흰 눈금 | 이 문서 |
| 2026-12-13 | 화면 상태 주소 — 트리 선택 · 가운데 칸 · View · 가로세로 · 시나리오를 주소 쿼리에 남겨 새로 고침해도 유지 | [화면 상태 주소](#화면-상태-주소) |
| 2026-12-14 | 설명서를 현재 코드 기준으로 갱신(4개 앱 분리 · 가운데 네 탭 · 확률 설계 탭 · 게임 상태 트리 · RTP 노드 · 메타 버전 10), 「처음 쓰는 순서」 · 「새 테마 RTP 기준」 절 추가, GNB 도움말 › 사용방법(\`/tcstudio/guide\`)에서 이 문서를 앱 안에 표시 | 이 문서 |
| 2026-12-14 | Scene 이 테마 · 게임 상태 전환과 다시 올릴 때 릴을 자동으로 돌리지 않음, View › 자동 탭 활성 — RTP 로 들어오면 확률 설계(Two Columns 면 2번 칸 확률 시뮬레이션), 나가면 Scene · Game | 이 문서 「화면 구성」 |
| 2026-12-15 | 배당판 비교 탭(타입 · 심볼 개수 켜고 끄기, 정렬, 타입별 적용), 확률 설계 배치 — 전체 요약을 탭 위로, 상태 탭에 RTP · 진입 간격, 자연 간격은 탭 아래, 피버 「기준 무료 스핀 수」. Classic 같은 심볼 × 9 배당 제거 | 이 문서 |
| 2026-12-23 | Story · Royale 인게임도 릴 회전 · 당첨 연출을 읽어 「미반영」 표시를 뺌 | [연결 검증](../verification/story_royale_meta.md) |
| 2026-12-24 | View › 테마 모아 보기 — 게임에 연결하지 않은 테마까지 그림 · 음악 · 효과음을 한 화면에서 보고 듣기(사용자 요청) | 이 문서 「GNB 메뉴」 |
| 2026-12-23 | 당첨 연출을 연출 모아보기 · 배당별 연출 둘로 정리, 승격 당첨은 실제 승격부터 재생, 테마 심볼 이름 표시, 「개별」 · 「미반영」 함께 표시, Hamburger Adventure 샘플 판을 7선으로 수정 | [Studio 게임 상태 트리](../verification/studio_game_state_tree.md#당첨-연출-정리와-테마-이름-2026-12-23) |
| 2026-12-24 | Bonus Games 「바로 플레이」, 테마 공통 › 보너스게임에서 부가 게임 연결(메타 \`bonus\`) | [025](../requirements/025_studio_project_scene_game.md#테마와-부가-게임-연결-2026-12-24-사용자-결정) |
| 2026-12-26 | View › 게임별 검수 — 게임 하나의 연출을 실제 게임 화면에서 순서대로 재생하고 확인 표시 남기기(사용자 요청) | 이 문서 「GNB 메뉴」 |
| 2026-12-26 | 게임별 검수에 게임 특징과 확률 넣기 — 규칙과 RTP 파일에서 읽은 글, 10만 판 표본과 저 · 중 · 고 비율 그래프(사용자 요청) | 이 문서 「GNB 메뉴」 |
`;function Cn(t){return t.trim().toLowerCase().replace(/[^\p{L}\p{N}\p{M}\s_-]/gu,"").replace(/\s/g,"-")}const be=t=>t.replace(/`([^`]*)`/g,"$1").replace(/\*\*([^*]*)\*\*/g,"$1").replace(/\[([^\]]*)\]\([^)]*\)/g,"$1"),En=t=>new URL(t,"https://repository.invalid/Documents/development/technical/").pathname.slice(1);function An(t=$n){const e=new Map,n=d=>{const p=Cn(be(d)),u=e.get(p)??0;return e.set(p,u+1),u?`${p}-${u}`:p},r=new ht({gfm:!0}),s=[];r.use({renderer:{heading(d){const p=n(d.text),u=this.parser.parseInline(d.tokens);return(d.depth===2||d.depth===3)&&s.push({id:p,text:be(d.text),depth:d.depth,body:""}),`<h${d.depth} id="${p}"><a class="guide-anchor" href="#${p}" aria-hidden="true">#</a>${u}</h${d.depth}>
`},link(d){const p=this.parser.parseInline(d.tokens),u=d.href;return u.startsWith("#")?`<a href="${u}">${p}</a>`:/^https?:\/\//.test(u)?`<a href="${u}" target="_blank" rel="noopener">${p}</a>`:`<span class="guide-doclink" title="저장소 문서 — ${En(u.split("#")[0]??u)}">${p}</span>`},table(d){const p=d.header.map(k=>`<th>${this.parser.parseInline(k.tokens)}</th>`).join(""),u=d.rows.map(k=>`<tr>${k.map(b=>`<td>${this.parser.parseInline(b.tokens)}</td>`).join("")}</tr>`).join("");return`<div class="guide-table"><table><thead><tr>${p}</tr></thead><tbody>${u}</tbody></table></div>
`}}});const l=r.parse(t,{async:!1}),i=t.split(`
`);let a,o=0;for(const d of i){if(/^(#{2,3}) (.+)$/.exec(d)){a=s[o++];continue}a&&(a.body+=`${be(d)}
`)}const h=/^# (.+)$/m.exec(t)?.[1]??"SlotStudio 사용 설명서",c=/기준일은 (\d{4}-\d{2}-\d{2})/.exec(t)?.[1]??"";return{html:l,headings:s,title:h,basis:c}}const Bn=[{id:"처음-쓰는-순서",title:"처음 쓰는 순서",text:"연출 한 바퀴 · 확률 한 바퀴를 단계별로"},{id:"화면-구성",title:"화면 구성",text:"Project · 가운데 네 탭 · 프로퍼티 · GNB 메뉴"},{id:"theme-탭",title:"Theme 트리",text:"게임 상태 · 당첨 연출 · RTP · 테마 공통 노드"},{id:"새-테마-rtp-기준",title:"새 테마 RTP 기준",text:"목표 범위 · 검증 · Export 까지 다음 테마의 기준"}],We="/txcasino-studio/",Je=t=>{const e=t.replace(/^#/,"");try{return decodeURIComponent(e)}catch{return e}};function Gn(){const t=dt.c(34);let e;t[0]===Symbol.for("react.memo_cache_sentinel")?(e=An(),t[0]=e):e=t[0];const n=e,[r,s]=Z.useState(""),[l,i]=Z.useState(n.headings[0]?.id??""),a=Z.useRef(null);let o;t[1]===Symbol.for("react.memo_cache_sentinel")?(o=[],t[1]=o):o=t[1],Z.useEffect(On,o);let h;t[2]===Symbol.for("react.memo_cache_sentinel")?(h=(y,R)=>{const D=R===void 0?!0:R,v=document.getElementById(y);v&&(v.scrollIntoView({behavior:D?"smooth":"auto",block:"start"}),window.history.replaceState(null,"",`#${encodeURIComponent(y)}`),i(y))},t[2]=h):h=t[2];const c=h;let d,p;t[3]===Symbol.for("react.memo_cache_sentinel")?(d=()=>{const y=Je(window.location.hash);y&&requestAnimationFrame(()=>c(y,!1))},p=[],t[3]=d,t[4]=p):(d=t[3],p=t[4]),Z.useEffect(d,p);let u;t[5]===Symbol.for("react.memo_cache_sentinel")?(u=()=>{const y=a.current;if(!y)return;const R=D=>{const V=D.target.closest("a")?.getAttribute("href");V?.startsWith("#")&&(D.preventDefault(),c(Je(V)))};return y.addEventListener("click",R),()=>y.removeEventListener("click",R)},t[5]=u):u=t[5],Z.useEffect(u);let k,b;t[6]===Symbol.for("react.memo_cache_sentinel")?(k=()=>{if(!a.current)return;const R=n.headings.map(zn).filter(Ln),D=new IntersectionObserver(v=>{const V=v.filter(In).sort(vn);V[0]&&i(V[0].target.id)},{rootMargin:"-64px 0px -70% 0px"});return R.forEach(v=>D.observe(v)),()=>D.disconnect()},b=[n],t[6]=k,t[7]=b):(k=t[6],b=t[7]),Z.useEffect(k,b);let _,g;if(t[8]!==r){g=r.trim().toLowerCase().split(/\s+/).filter(Boolean);const y=(R,D)=>g.every(v=>R[D].toLowerCase().includes(v));_=g.length?[...n.headings.filter(R=>y(R,"text")),...n.headings.filter(R=>!y(R,"text")&&y(R,"body"))]:n.headings,t[8]=r,t[9]=_,t[10]=g}else _=t[9],g=t[10];const m=_;let T;t[11]===Symbol.for("react.memo_cache_sentinel")?(T=P.jsxs("header",{className:"studio-guide-header",children:[P.jsx("a",{className:"studio-guide-brand",href:We,children:"SlotStudio"}),P.jsx("span",{className:"studio-guide-title",children:"사용방법"}),n.basis&&P.jsxs("span",{className:"studio-guide-basis",children:["기준일 ",n.basis]}),P.jsx("a",{className:"studio-guide-open",href:We,"data-testid":"studio-guide-open",children:"Studio 열기"})]}),t[11]=T):T=t[11];let x;t[12]!==r?(x=P.jsx("div",{className:"studio-guide-search",children:P.jsx(gt,{type:"search",placeholder:"설명서 검색 (예: Export)",value:r,onChangeText:s,"data-testid":"studio-guide-search","aria-label":"설명서 검색"})}),t[12]=r,t[13]=x):x=t[13];let $;t[14]!==m.length||t[15]!==g.length?($=g.length>0&&P.jsx("p",{className:"studio-guide-count",children:m.length?`${m.length}개 절`:"맞는 절이 없습니다"}),t[14]=m.length,t[15]=g.length,t[16]=$):$=t[16];let C;if(t[17]!==l||t[18]!==m||t[19]!==g.length){let y;t[21]!==l||t[22]!==g.length?(y=R=>P.jsx("li",{className:R.depth===3&&!g.length?"is-sub":void 0,children:P.jsx("a",{href:`#${R.id}`,className:R.id===l?"is-active":void 0,onClick:D=>(D.preventDefault(),c(R.id)),children:R.text})},R.id),t[21]=l,t[22]=g.length,t[23]=y):y=t[23],C=m.map(y),t[17]=l,t[18]=m,t[19]=g.length,t[20]=C}else C=t[20];let E;t[24]!==C?(E=P.jsx("ul",{children:C}),t[24]=C,t[25]=E):E=t[25];let L;t[26]!==x||t[27]!==$||t[28]!==E?(L=P.jsxs("nav",{className:"studio-guide-toc","aria-label":"목차",children:[x,$,E]}),t[26]=x,t[27]=$,t[28]=E,t[29]=L):L=t[29];let I;t[30]===Symbol.for("react.memo_cache_sentinel")?(I=P.jsx("section",{className:"studio-guide-quick","aria-label":"바로 가기",children:Bn.map(Dn)}),t[30]=I):I=t[30];let F;t[31]===Symbol.for("react.memo_cache_sentinel")?(F=P.jsxs("main",{className:"studio-guide-main",ref:a,children:[I,P.jsx("article",{className:"studio-guide-doc",dangerouslySetInnerHTML:{__html:n.html}})]}),t[31]=F):F=t[31];let G;return t[32]!==L?(G=P.jsxs("div",{className:"studio-guide","data-testid":"studio-guide",children:[T,P.jsxs("div",{className:"studio-guide-body",children:[L,F]})]}),t[32]=L,t[33]=G):G=t[33],G}function Dn(t){return P.jsxs("a",{href:`#${t.id}`,"data-testid":`studio-guide-quick-${t.id}`,children:[P.jsx("strong",{children:t.title}),P.jsx("span",{children:t.text})]},t.id)}function vn(t,e){return t.boundingClientRect.top-e.boundingClientRect.top}function In(t){return t.isIntersecting}function Ln(t){return!!t}function zn(t){return document.getElementById(t.id)}function On(){document.title="SlotStudio 사용방법"}export{Gn as default};
