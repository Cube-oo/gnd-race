(()=>{var ME=Object.create;var Fs=Object.defineProperty;var wE=Object.getOwnPropertyDescriptor;var RE=Object.getOwnPropertyNames;var CE=Object.getPrototypeOf,IE=Object.prototype.hasOwnProperty;var PE=(t,e)=>()=>(t&&(e=t(t=0)),e);var ge=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports),cd=(t,e)=>{for(var n in e)Fs(t,n,{get:e[n],enumerable:!0})},Ls=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of RE(e))!IE.call(t,r)&&r!==n&&Fs(t,r,{get:()=>e[r],enumerable:!(i=wE(e,r))||i.enumerable});return t},Rr=(t,e,n)=>(Ls(t,e,"default"),n&&Ls(n,e,"default")),Sn=(t,e,n)=>(n=t!=null?ME(CE(t)):{},Ls(e||!t||!t.__esModule?Fs(n,"default",{value:t,enumerable:!0}):n,t)),OE=t=>Ls(Fs({},"__esModule",{value:!0}),t);var ud={};cd(ud,{default:()=>DE});var DE,dd=PE(()=>{DE={}});var fd=ge((qa,Ya)=>{(function(t,e){typeof define=="function"&&define.amd?define([],e):typeof Ya=="object"&&typeof qa<"u"?Ya.exports=e():t.Papa=e()})(qa,function t(){"use strict";var e=function(){return typeof self<"u"?self:typeof window<"u"?window:typeof e<"u"?e:{}}();function n(){var m=e.URL||e.webkitURL||null,E=t.toString();return a.BLOB_URL||(a.BLOB_URL=m.createObjectURL(new Blob(["var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ","(",E,")();"],{type:"text/javascript"})))}var i=!e.document&&!!e.postMessage,r=e.IS_PAPA_WORKER||!1,s={},o=0,a={};if(a.parse=c,a.unparse=u,a.RECORD_SEP="",a.UNIT_SEP="",a.BYTE_ORDER_MARK="\uFEFF",a.BAD_DELIMITERS=["\r",`
`,'"',a.BYTE_ORDER_MARK],a.WORKERS_SUPPORTED=!i&&!!e.Worker,a.NODE_STREAM_INPUT=1,a.LocalChunkSize=1024*1024*10,a.RemoteChunkSize=1024*1024*5,a.DefaultDelimiter=",",a.Parser=_,a.ParserHandle=v,a.NetworkStreamer=h,a.FileStreamer=f,a.StringStreamer=p,a.ReadableStreamStreamer=g,typeof PAPA_BROWSER_CONTEXT>"u"&&(a.DuplexStreamStreamer=S),e.jQuery){var l=e.jQuery;l.fn.parse=function(m){var E=m.config||{},O=[];return this.each(function(D){var C=l(this).prop("tagName").toUpperCase()==="INPUT"&&l(this).attr("type").toLowerCase()==="file"&&e.FileReader;if(!C||!this.files||this.files.length===0)return!0;for(var se=0;se<this.files.length;se++)O.push({file:this.files[se],inputElem:this,instanceConfig:l.extend({},E)})}),z(),this;function z(){if(O.length===0){I(m.complete)&&m.complete();return}var D=O[0];if(I(m.before)){var C=m.before(D.file,D.inputElem);if(typeof C=="object")if(C.action==="abort"){P("AbortError",D.file,D.inputElem,C.reason);return}else if(C.action==="skip"){A();return}else typeof C.config=="object"&&(D.instanceConfig=l.extend(D.instanceConfig,C.config));else if(C==="skip"){A();return}}var se=D.instanceConfig.complete;D.instanceConfig.complete=function(Z){I(se)&&se(Z,D.file,D.inputElem),A()},a.parse(D.file,D.instanceConfig)}function P(D,C,se,Z){I(m.error)&&m.error({name:D},C,se,Z)}function A(){O.splice(0,1),z()}}}r&&(e.onmessage=$);function c(m,E){E=E||{};var O=E.dynamicTyping||!1;if(I(O)&&(E.dynamicTypingFunction=O,O={}),E.dynamicTyping=O,E.transform=I(E.transform)?E.transform:!1,E.worker&&a.WORKERS_SUPPORTED){var z=b();z.userStep=E.step,z.userChunk=E.chunk,z.userComplete=E.complete,z.userError=E.error,E.step=I(E.step),E.chunk=I(E.chunk),E.complete=I(E.complete),E.error=I(E.error),delete E.worker,z.postMessage({input:m,config:E,workerId:z.id});return}var P=null;if(m===a.NODE_STREAM_INPUT&&typeof PAPA_BROWSER_CONTEXT>"u")return P=new S(E),P.getStream();return typeof m=="string"?(m=A(m),E.download?P=new h(E):P=new p(E)):m.readable===!0&&I(m.read)&&I(m.on)?P=new g(E):(e.File&&m instanceof File||m instanceof Object)&&(P=new f(E)),P.stream(m);function A(D){return D.charCodeAt(0)===65279?D.slice(1):D}}function u(m,E){var O=!1,z=!0,P=",",A=`\r
`,D='"',C=D+D,se=!1,Z=null,Q=!1;we();var oe=new RegExp(M(D),"g");if(typeof m=="string"&&(m=JSON.parse(m)),Array.isArray(m)){if(!m.length||Array.isArray(m[0]))return ae(null,m,se);if(typeof m[0]=="object")return ae(Z||Object.keys(m[0]),m,se)}else if(typeof m=="object")return typeof m.data=="string"&&(m.data=JSON.parse(m.data)),Array.isArray(m.data)&&(m.fields||(m.fields=m.meta&&m.meta.fields||Z),m.fields||(m.fields=Array.isArray(m.data[0])?m.fields:typeof m.data[0]=="object"?Object.keys(m.data[0]):[]),!Array.isArray(m.data[0])&&typeof m.data[0]!="object"&&(m.data=[m.data])),ae(m.fields||[],m.data||[],se);throw new Error("Unable to serialize unrecognized input");function we(){if(typeof E=="object"){if(typeof E.delimiter=="string"&&!a.BAD_DELIMITERS.filter(function(Me){return E.delimiter.indexOf(Me)!==-1}).length&&(P=E.delimiter),(typeof E.quotes=="boolean"||typeof E.quotes=="function"||Array.isArray(E.quotes))&&(O=E.quotes),(typeof E.skipEmptyLines=="boolean"||typeof E.skipEmptyLines=="string")&&(se=E.skipEmptyLines),typeof E.newline=="string"&&(A=E.newline),typeof E.quoteChar=="string"&&(D=E.quoteChar),typeof E.header=="boolean"&&(z=E.header),Array.isArray(E.columns)){if(E.columns.length===0)throw new Error("Option columns is empty");Z=E.columns}E.escapeChar!==void 0&&(C=E.escapeChar+D),E.escapeFormulae instanceof RegExp?Q=E.escapeFormulae:typeof E.escapeFormulae=="boolean"&&E.escapeFormulae&&(Q=/^[=+\-@\t\r].*$/)}}function ae(Me,le,be){var Pe="";typeof Me=="string"&&(Me=JSON.parse(Me)),typeof le=="string"&&(le=JSON.parse(le));var nt=Array.isArray(Me)&&Me.length>0,x=!Array.isArray(le[0]);if(nt&&z){for(var T=0;T<Me.length;T++)T>0&&(Pe+=P),Pe+=me(Me[T],T);le.length>0&&(Pe+=A)}for(var N=0;N<le.length;N++){var j=nt?Me.length:le[N].length,q=!1,B=nt?Object.keys(le[N]).length===0:le[N].length===0;if(be&&!nt&&(q=be==="greedy"?le[N].join("").trim()==="":le[N].length===1&&le[N][0].length===0),be==="greedy"&&nt){for(var W=[],X=0;X<j;X++){var K=x?Me[X]:X;W.push(le[N][K])}q=W.join("").trim()===""}if(!q){for(var k=0;k<j;k++){k>0&&!B&&(Pe+=P);var te=nt&&x?Me[k]:k;Pe+=me(le[N][te],k)}N<le.length-1&&(!be||j>0&&!B)&&(Pe+=A)}}return Pe}function me(Me,le){if(typeof Me>"u"||Me===null)return"";if(Me.constructor===Date)return JSON.stringify(Me).slice(1,25);var be=!1;Q&&typeof Me=="string"&&Q.test(Me)&&(Me="'"+Me,be=!0);var Pe=Me.toString().replace(oe,C);return be=be||O===!0||typeof O=="function"&&O(Me,le)||Array.isArray(O)&&O[le]||st(Pe,a.BAD_DELIMITERS)||Pe.indexOf(P)>-1||Pe.charAt(0)===" "||Pe.charAt(Pe.length-1)===" ",be?D+Pe+D:Pe}function st(Me,le){for(var be=0;be<le.length;be++)if(Me.indexOf(le[be])>-1)return!0;return!1}}function d(m){this._handle=null,this._finished=!1,this._completed=!1,this._halted=!1,this._input=null,this._baseIndex=0,this._partialLine="",this._rowCount=0,this._start=0,this._nextChunk=null,this.isFirstChunk=!0,this._completeResults={data:[],errors:[],meta:{}},E.call(this,m),this.parseChunk=function(O,z){let P=parseInt(this._config.skipFirstNLines)||0;if(this.isFirstChunk&&P>0){let Q=this._config.newline;if(!Q){let we=this._config.quoteChar||'"';Q=this._handle.guessLineEndings(O,we)}O=[...O.split(Q).slice(P)].join(Q)}if(this.isFirstChunk&&I(this._config.beforeFirstChunk)){var A=this._config.beforeFirstChunk(O);A!==void 0&&(O=A)}this.isFirstChunk=!1,this._halted=!1;var D=this._partialLine+O;this._partialLine="";var C=this._handle.parse(D,this._baseIndex,!this._finished);if(this._handle.paused()||this._handle.aborted()){this._halted=!0;return}var se=C.meta.cursor;this._finished||(this._partialLine=D.substring(se-this._baseIndex),this._baseIndex=se),C&&C.data&&(this._rowCount+=C.data.length);var Z=this._finished||this._config.preview&&this._rowCount>=this._config.preview;if(r)e.postMessage({results:C,workerId:a.WORKER_ID,finished:Z});else if(I(this._config.chunk)&&!z){if(this._config.chunk(C,this._handle),this._handle.paused()||this._handle.aborted()){this._halted=!0;return}C=void 0,this._completeResults=void 0}return!this._config.step&&!this._config.chunk&&(this._completeResults.data=this._completeResults.data.concat(C.data),this._completeResults.errors=this._completeResults.errors.concat(C.errors),this._completeResults.meta=C.meta),!this._completed&&Z&&I(this._config.complete)&&(!C||!C.meta.aborted)&&(this._config.complete(this._completeResults,this._input),this._completed=!0),!Z&&(!C||!C.meta.paused)&&this._nextChunk(),C},this._sendError=function(O){I(this._config.error)?this._config.error(O):r&&this._config.error&&e.postMessage({workerId:a.WORKER_ID,error:O,finished:!1})};function E(O){var z=F(O);z.chunkSize=parseInt(z.chunkSize),!O.step&&!O.chunk&&(z.chunkSize=null),this._handle=new v(z),this._handle.streamer=this,this._config=z}}function h(m){m=m||{},m.chunkSize||(m.chunkSize=a.RemoteChunkSize),d.call(this,m);var E;i?this._nextChunk=function(){this._readChunk(),this._chunkLoaded()}:this._nextChunk=function(){this._readChunk()},this.stream=function(z){this._input=z,this._nextChunk()},this._readChunk=function(){if(this._finished){this._chunkLoaded();return}if(E=new XMLHttpRequest,this._config.withCredentials&&(E.withCredentials=this._config.withCredentials),i||(E.onload=R(this._chunkLoaded,this),E.onerror=R(this._chunkError,this)),E.open(this._config.downloadRequestBody?"POST":"GET",this._input,!i),this._config.downloadRequestHeaders){var z=this._config.downloadRequestHeaders;for(var P in z)E.setRequestHeader(P,z[P])}if(this._config.chunkSize){var A=this._start+this._config.chunkSize-1;E.setRequestHeader("Range","bytes="+this._start+"-"+A)}try{E.send(this._config.downloadRequestBody)}catch(D){this._chunkError(D.message)}i&&E.status===0&&this._chunkError()},this._chunkLoaded=function(){if(E.readyState===4){if(E.status<200||E.status>=400){this._chunkError();return}this._start+=this._config.chunkSize?this._config.chunkSize:E.responseText.length,this._finished=!this._config.chunkSize||this._start>=O(E),this.parseChunk(E.responseText)}},this._chunkError=function(z){var P=E.statusText||z;this._sendError(new Error(P))};function O(z){var P=z.getResponseHeader("Content-Range");return P===null?-1:parseInt(P.substring(P.lastIndexOf("/")+1))}}h.prototype=Object.create(d.prototype),h.prototype.constructor=h;function f(m){m=m||{},m.chunkSize||(m.chunkSize=a.LocalChunkSize),d.call(this,m);var E,O,z=typeof FileReader<"u";this.stream=function(P){this._input=P,O=P.slice||P.webkitSlice||P.mozSlice,z?(E=new FileReader,E.onload=R(this._chunkLoaded,this),E.onerror=R(this._chunkError,this)):E=new FileReaderSync,this._nextChunk()},this._nextChunk=function(){!this._finished&&(!this._config.preview||this._rowCount<this._config.preview)&&this._readChunk()},this._readChunk=function(){var P=this._input;if(this._config.chunkSize){var A=Math.min(this._start+this._config.chunkSize,this._input.size);P=O.call(P,this._start,A)}var D=E.readAsText(P,this._config.encoding);z||this._chunkLoaded({target:{result:D}})},this._chunkLoaded=function(P){this._start+=this._config.chunkSize,this._finished=!this._config.chunkSize||this._start>=this._input.size,this.parseChunk(P.target.result)},this._chunkError=function(){this._sendError(E.error)}}f.prototype=Object.create(d.prototype),f.prototype.constructor=f;function p(m){m=m||{},d.call(this,m);var E;this.stream=function(O){return E=O,this._nextChunk()},this._nextChunk=function(){if(!this._finished){var O=this._config.chunkSize,z;return O?(z=E.substring(0,O),E=E.substring(O)):(z=E,E=""),this._finished=!E,this.parseChunk(z)}}}p.prototype=Object.create(p.prototype),p.prototype.constructor=p;function g(m){m=m||{},d.call(this,m);var E=[],O=!0,z=!1;this.pause=function(){d.prototype.pause.apply(this,arguments),this._input.pause()},this.resume=function(){d.prototype.resume.apply(this,arguments),this._input.resume()},this.stream=function(P){this._input=P,this._input.on("data",this._streamData),this._input.on("end",this._streamEnd),this._input.on("error",this._streamError)},this._checkIsFinished=function(){z&&E.length===1&&(this._finished=!0)},this._nextChunk=function(){this._checkIsFinished(),E.length?this.parseChunk(E.shift()):O=!0},this._streamData=R(function(P){try{E.push(typeof P=="string"?P:P.toString(this._config.encoding)),O&&(O=!1,this._checkIsFinished(),this.parseChunk(E.shift()))}catch(A){this._streamError(A)}},this),this._streamError=R(function(P){this._streamCleanUp(),this._sendError(P)},this),this._streamEnd=R(function(){this._streamCleanUp(),z=!0,this._streamData("")},this),this._streamCleanUp=R(function(){this._input.removeListener("data",this._streamData),this._input.removeListener("end",this._streamEnd),this._input.removeListener("error",this._streamError)},this)}g.prototype=Object.create(d.prototype),g.prototype.constructor=g;function S(m){var E=(dd(),OE(ud)).Duplex,O=F(m),z=!0,P=!1,A=[],D=null;this._onCsvData=function(C){var se=C.data;!D.push(se)&&!this._handle.paused()&&this._handle.pause()},this._onCsvComplete=function(){D.push(null)},O.step=R(this._onCsvData,this),O.complete=R(this._onCsvComplete,this),d.call(this,O),this._nextChunk=function(){P&&A.length===1&&(this._finished=!0),A.length?A.shift()():z=!0},this._addToParseQueue=function(C,se){A.push(R(function(){if(this.parseChunk(typeof C=="string"?C:C.toString(O.encoding)),I(se))return se()},this)),z&&(z=!1,this._nextChunk())},this._onRead=function(){this._handle.paused()&&this._handle.resume()},this._onWrite=function(C,se,Z){this._addToParseQueue(C,Z)},this._onWriteComplete=function(){P=!0,this._addToParseQueue("")},this.getStream=function(){return D},D=new E({readableObjectMode:!0,decodeStrings:!1,read:R(this._onRead,this),write:R(this._onWrite,this)}),D.once("finish",R(this._onWriteComplete,this))}typeof PAPA_BROWSER_CONTEXT>"u"&&(S.prototype=Object.create(d.prototype),S.prototype.constructor=S);function v(m){var E=Math.pow(2,53),O=-E,z=/^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,P=/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,A=this,D=0,C=0,se,Z,Q=!1,oe=!1,we,ae=[],me={data:[],errors:[],meta:{}};if(I(m.step)){var st=m.step;m.step=function(B){if(me=B,Pe())be();else{if(be(),me.data.length===0)return;D+=B.data.length,m.preview&&D>m.preview?Z.abort():(me.data=me.data[0],st(me,A))}}}this.parse=function(B,W,X){var K=m.quoteChar||'"';if(m.newline||(m.newline=this.guessLineEndings(B,K)),we=!1,m.delimiter)I(m.delimiter)&&(m.delimiter=m.delimiter(B),me.meta.delimiter=m.delimiter);else{var k=j(B,m.newline,m.skipEmptyLines,m.comments,m.delimitersToGuess);k.successful?m.delimiter=k.bestDelimiter:(we=!0,m.delimiter=a.DefaultDelimiter),me.meta.delimiter=m.delimiter}var te=F(m);return m.preview&&m.header&&te.preview++,se=B,Z=new _(te),me=Z.parse(se,W,X),be(),Q?{meta:{paused:!0}}:me||{meta:{paused:!1}}},this.paused=function(){return Q},this.pause=function(){Q=!0,Z.abort(),se=I(m.chunk)?"":se.substring(Z.getCharIndex())},this.resume=function(){A.streamer._halted?(Q=!1,A.streamer.parseChunk(se,!0)):setTimeout(A.resume,3)},this.aborted=function(){return oe},this.abort=function(){oe=!0,Z.abort(),me.meta.aborted=!0,I(m.complete)&&m.complete(me),se=""},this.guessLineEndings=function(B,W){B=B.substring(0,1024*1024);var X=new RegExp(M(W)+"([^]*?)"+M(W),"gm");B=B.replace(X,"");var K=B.split("\r"),k=B.split(`
`),te=k.length>1&&k[0].length<K[0].length;if(K.length===1||te)return`
`;for(var J=0,ne=0;ne<K.length;ne++)K[ne][0]===`
`&&J++;return J>=K.length/2?`\r
`:"\r"};function Me(B){return m.skipEmptyLines==="greedy"?B.join("").trim()==="":B.length===1&&B[0].length===0}function le(B){if(z.test(B)){var W=parseFloat(B);if(W>O&&W<E)return!0}return!1}function be(){return me&&we&&(q("Delimiter","UndetectableDelimiter","Unable to auto-detect delimiting character; defaulted to '"+a.DefaultDelimiter+"'"),we=!1),m.skipEmptyLines&&(me.data=me.data.filter(function(B){return!Me(B)})),Pe()&&nt(),N()}function Pe(){return m.header&&ae.length===0}function nt(){if(!me)return;function B(X,K){I(m.transformHeader)&&(X=m.transformHeader(X,K)),ae.push(X)}if(Array.isArray(me.data[0])){for(var W=0;Pe()&&W<me.data.length;W++)me.data[W].forEach(B);me.data.splice(0,1)}else me.data.forEach(B)}function x(B){return m.dynamicTypingFunction&&m.dynamicTyping[B]===void 0&&(m.dynamicTyping[B]=m.dynamicTypingFunction(B)),(m.dynamicTyping[B]||m.dynamicTyping)===!0}function T(B,W){return x(B)?W==="true"||W==="TRUE"?!0:W==="false"||W==="FALSE"?!1:le(W)?parseFloat(W):P.test(W)?new Date(W):W===""?null:W:W}function N(){if(!me||!m.header&&!m.dynamicTyping&&!m.transform)return me;function B(X,K){var k=m.header?{}:[],te;for(te=0;te<X.length;te++){var J=te,ne=X[te];m.header&&(J=te>=ae.length?"__parsed_extra":ae[te]),m.transform&&(ne=m.transform(ne,J)),ne=T(J,ne),J==="__parsed_extra"?(k[J]=k[J]||[],k[J].push(ne)):k[J]=ne}return m.header&&(te>ae.length?q("FieldMismatch","TooManyFields","Too many fields: expected "+ae.length+" fields but parsed "+te,C+K):te<ae.length&&q("FieldMismatch","TooFewFields","Too few fields: expected "+ae.length+" fields but parsed "+te,C+K)),k}var W=1;return!me.data.length||Array.isArray(me.data[0])?(me.data=me.data.map(B),W=me.data.length):me.data=B(me.data,0),m.header&&me.meta&&(me.meta.fields=ae),C+=W,me}function j(B,W,X,K,k){var te,J,ne,_e;k=k||[",","	","|",";",a.RECORD_SEP,a.UNIT_SEP];for(var Te=0;Te<k.length;Te++){var Ue=k[Te],Ce=0,je=0,Le=0;ne=void 0;for(var qe=new _({comments:K,delimiter:Ue,newline:W,preview:10}).parse(B),pe=0;pe<qe.data.length;pe++){if(X&&Me(qe.data[pe])){Le++;continue}var Je=qe.data[pe].length;if(je+=Je,typeof ne>"u"){ne=Je;continue}else Je>0&&(Ce+=Math.abs(Je-ne),ne=Je)}qe.data.length>0&&(je/=qe.data.length-Le),(typeof J>"u"||Ce<=J)&&(typeof _e>"u"||je>_e)&&je>1.99&&(J=Ce,te=Ue,_e=je)}return m.delimiter=te,{successful:!!te,bestDelimiter:te}}function q(B,W,X,K){var k={type:B,code:W,message:X};K!==void 0&&(k.row=K),me.errors.push(k)}}function M(m){return m.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function _(m){m=m||{};var E=m.delimiter,O=m.newline,z=m.comments,P=m.step,A=m.preview,D=m.fastMode,C,se=null,Z=!1;m.quoteChar===void 0||m.quoteChar===null?C='"':C=m.quoteChar;var Q=C;if(m.escapeChar!==void 0&&(Q=m.escapeChar),(typeof E!="string"||a.BAD_DELIMITERS.indexOf(E)>-1)&&(E=","),z===E)throw new Error("Comment character same as delimiter");z===!0?z="#":(typeof z!="string"||a.BAD_DELIMITERS.indexOf(z)>-1)&&(z=!1),O!==`
`&&O!=="\r"&&O!==`\r
`&&(O=`
`);var oe=0,we=!1;this.parse=function(ae,me,st){if(typeof ae!="string")throw new Error("Input must be a string");var Me=ae.length,le=E.length,be=O.length,Pe=z.length,nt=I(P);oe=0;var x=[],T=[],N=[],j=0;if(!ae)return Le();if(D||D!==!1&&ae.indexOf(C)===-1){for(var q=ae.split(O),B=0;B<q.length;B++){if(N=q[B],oe+=N.length,B!==q.length-1)oe+=O.length;else if(st)return Le();if(!(z&&N.substring(0,Pe)===z)){if(nt){if(x=[],Te(N.split(E)),qe(),we)return Le()}else Te(N.split(E));if(A&&B>=A)return x=x.slice(0,A),Le(!0)}}return Le()}for(var W=ae.indexOf(E,oe),X=ae.indexOf(O,oe),K=new RegExp(M(Q)+M(C),"g"),k=ae.indexOf(C,oe);;){if(ae[oe]===C){for(k=oe,oe++;;){if(k=ae.indexOf(C,k+1),k===-1)return st||T.push({type:"Quotes",code:"MissingQuotes",message:"Quoted field unterminated",row:x.length,index:oe}),Ce();if(k===Me-1){var te=ae.substring(oe,k).replace(K,C);return Ce(te)}if(C===Q&&ae[k+1]===Q){k++;continue}if(!(C!==Q&&k!==0&&ae[k-1]===Q)){W!==-1&&W<k+1&&(W=ae.indexOf(E,k+1)),X!==-1&&X<k+1&&(X=ae.indexOf(O,k+1));var J=X===-1?W:Math.min(W,X),ne=Ue(J);if(ae.substr(k+1+ne,le)===E){N.push(ae.substring(oe,k).replace(K,C)),oe=k+1+ne+le,ae[k+1+ne+le]!==C&&(k=ae.indexOf(C,oe)),W=ae.indexOf(E,oe),X=ae.indexOf(O,oe);break}var _e=Ue(X);if(ae.substring(k+1+_e,k+1+_e+be)===O){if(N.push(ae.substring(oe,k).replace(K,C)),je(k+1+_e+be),W=ae.indexOf(E,oe),k=ae.indexOf(C,oe),nt&&(qe(),we))return Le();if(A&&x.length>=A)return Le(!0);break}T.push({type:"Quotes",code:"InvalidQuotes",message:"Trailing quote on quoted field is malformed",row:x.length,index:oe}),k++}}continue}if(z&&N.length===0&&ae.substring(oe,oe+Pe)===z){if(X===-1)return Le();oe=X+be,X=ae.indexOf(O,oe),W=ae.indexOf(E,oe);continue}if(W!==-1&&(W<X||X===-1)){N.push(ae.substring(oe,W)),oe=W+le,W=ae.indexOf(E,oe);continue}if(X!==-1){if(N.push(ae.substring(oe,X)),je(X+be),nt&&(qe(),we))return Le();if(A&&x.length>=A)return Le(!0);continue}break}return Ce();function Te(pe){x.push(pe),j=oe}function Ue(pe){var Je=0;if(pe!==-1){var It=ae.substring(k+1,pe);It&&It.trim()===""&&(Je=It.length)}return Je}function Ce(pe){return st||(typeof pe>"u"&&(pe=ae.substring(oe)),N.push(pe),oe=Me,Te(N),nt&&qe()),Le()}function je(pe){oe=pe,Te(N),N=[],X=ae.indexOf(O,oe)}function Le(pe){if(m.header&&!me&&x.length&&!Z){let Je=x[0],It=Object.create(null),at=new Set(Je),Pt=!1;for(let Qt=0;Qt<Je.length;Qt++){let xt=Je[Qt];if(I(m.transformHeader)&&(xt=m.transformHeader(xt,Qt)),!It[xt])It[xt]=1,Je[Qt]=xt;else{let _i,Ns=It[xt];do _i=`${xt}_${Ns}`,Ns++;while(at.has(_i));at.add(_i),Je[Qt]=_i,It[xt]++,Pt=!0,se===null&&(se={}),se[_i]=xt}at.add(xt)}Pt&&console.warn("Duplicate headers found and renamed."),Z=!0}return{data:x,errors:T,meta:{delimiter:E,linebreak:O,aborted:we,truncated:!!pe,cursor:j+(me||0),renamedHeaders:se}}}function qe(){P(Le()),x=[],T=[]}},this.abort=function(){we=!0},this.getCharIndex=function(){return oe}}function b(){if(!a.WORKERS_SUPPORTED)return!1;var m=n(),E=new e.Worker(m);return E.onmessage=w,E.id=o++,s[E.id]=E,E}function w(m){var E=m.data,O=s[E.workerId],z=!1;if(E.error)O.userError(E.error,E.file);else if(E.results&&E.results.data){var P=function(){z=!0,U(E.workerId,{data:[],errors:[],meta:{aborted:!0}})},A={abort:P,pause:H,resume:H};if(I(O.userStep)){for(var D=0;D<E.results.data.length&&(O.userStep({data:E.results.data[D],errors:E.results.errors,meta:E.results.meta},A),!z);D++);delete E.results}else I(O.userChunk)&&(O.userChunk(E.results,A,E.file),delete E.results)}E.finished&&!z&&U(E.workerId,E.results)}function U(m,E){var O=s[m];I(O.userComplete)&&O.userComplete(E),O.terminate(),delete s[m]}function H(){throw new Error("Not implemented.")}function $(m){var E=m.data;if(typeof a.WORKER_ID>"u"&&E&&(a.WORKER_ID=E.workerId),typeof E.input=="string")e.postMessage({workerId:a.WORKER_ID,results:a.parse(E.input,E.config),finished:!0});else if(e.File&&E.input instanceof File||E.input instanceof Object){var O=a.parse(E.input,E.config);O&&e.postMessage({workerId:a.WORKER_ID,results:O,finished:!0})}}function F(m){if(typeof m!="object"||m===null)return m;var E=Array.isArray(m)?[]:{};for(var O in m)E[O]=F(m[O]);return E}function R(m,E){return function(){m.apply(E,arguments)}}function I(m){return typeof m=="function"}return a})});var Cr=ge((QN,hd)=>{"use strict";var NE="2.0.0",LE=Number.MAX_SAFE_INTEGER||9007199254740991,FE=16,UE=250,BE=["major","premajor","minor","preminor","patch","prepatch","prerelease"];hd.exports={MAX_LENGTH:256,MAX_SAFE_COMPONENT_LENGTH:FE,MAX_SAFE_BUILD_LENGTH:UE,MAX_SAFE_INTEGER:LE,RELEASE_TYPES:BE,SEMVER_SPEC_VERSION:NE,FLAG_INCLUDE_PRERELEASE:1,FLAG_LOOSE:2}});var Ir=ge((eL,pd)=>{"use strict";var kE=typeof process=="object"&&process.env&&process.env.NODE_DEBUG&&/\bsemver\b/i.test(process.env.NODE_DEBUG)?(...t)=>console.error("SEMVER",...t):()=>{};pd.exports=kE});var Vi=ge((Tn,md)=>{"use strict";var{MAX_SAFE_COMPONENT_LENGTH:Ka,MAX_SAFE_BUILD_LENGTH:VE,MAX_LENGTH:GE}=Cr(),HE=Ir();Tn=md.exports={};var zE=Tn.re=[],WE=Tn.safeRe=[],fe=Tn.src=[],$E=Tn.safeSrc=[],he=Tn.t={},XE=0,ja="[a-zA-Z0-9-]",qE=[["\\s",1],["\\d",GE],[ja,VE]],YE=t=>{for(let[e,n]of qE)t=t.split(`${e}*`).join(`${e}{0,${n}}`).split(`${e}+`).join(`${e}{1,${n}}`);return t},Ie=(t,e,n)=>{let i=YE(e),r=XE++;HE(t,r,e),he[t]=r,fe[r]=e,$E[r]=i,zE[r]=new RegExp(e,n?"g":void 0),WE[r]=new RegExp(i,n?"g":void 0)};Ie("NUMERICIDENTIFIER","0|[1-9]\\d*");Ie("NUMERICIDENTIFIERLOOSE","\\d+");Ie("NONNUMERICIDENTIFIER",`\\d*[a-zA-Z-]${ja}*`);Ie("MAINVERSION",`(${fe[he.NUMERICIDENTIFIER]})\\.(${fe[he.NUMERICIDENTIFIER]})\\.(${fe[he.NUMERICIDENTIFIER]})`);Ie("MAINVERSIONLOOSE",`(${fe[he.NUMERICIDENTIFIERLOOSE]})\\.(${fe[he.NUMERICIDENTIFIERLOOSE]})\\.(${fe[he.NUMERICIDENTIFIERLOOSE]})`);Ie("PRERELEASEIDENTIFIER",`(?:${fe[he.NONNUMERICIDENTIFIER]}|${fe[he.NUMERICIDENTIFIER]})`);Ie("PRERELEASEIDENTIFIERLOOSE",`(?:${fe[he.NONNUMERICIDENTIFIER]}|${fe[he.NUMERICIDENTIFIERLOOSE]})`);Ie("PRERELEASE",`(?:-(${fe[he.PRERELEASEIDENTIFIER]}(?:\\.${fe[he.PRERELEASEIDENTIFIER]})*))`);Ie("PRERELEASELOOSE",`(?:-?(${fe[he.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${fe[he.PRERELEASEIDENTIFIERLOOSE]})*))`);Ie("BUILDIDENTIFIER",`${ja}+`);Ie("BUILD",`(?:\\+(${fe[he.BUILDIDENTIFIER]}(?:\\.${fe[he.BUILDIDENTIFIER]})*))`);Ie("FULLPLAIN",`v?${fe[he.MAINVERSION]}${fe[he.PRERELEASE]}?${fe[he.BUILD]}?`);Ie("FULL",`^${fe[he.FULLPLAIN]}$`);Ie("LOOSEPLAIN",`[v=\\s]*${fe[he.MAINVERSIONLOOSE]}${fe[he.PRERELEASELOOSE]}?${fe[he.BUILD]}?`);Ie("LOOSE",`^${fe[he.LOOSEPLAIN]}$`);Ie("GTLT","((?:<|>)?=?)");Ie("XRANGEIDENTIFIERLOOSE",`${fe[he.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`);Ie("XRANGEIDENTIFIER",`${fe[he.NUMERICIDENTIFIER]}|x|X|\\*`);Ie("XRANGEPLAIN",`[v=\\s]*(${fe[he.XRANGEIDENTIFIER]})(?:\\.(${fe[he.XRANGEIDENTIFIER]})(?:\\.(${fe[he.XRANGEIDENTIFIER]})(?:${fe[he.PRERELEASE]})?${fe[he.BUILD]}?)?)?`);Ie("XRANGEPLAINLOOSE",`[v=\\s]*(${fe[he.XRANGEIDENTIFIERLOOSE]})(?:\\.(${fe[he.XRANGEIDENTIFIERLOOSE]})(?:\\.(${fe[he.XRANGEIDENTIFIERLOOSE]})(?:${fe[he.PRERELEASELOOSE]})?${fe[he.BUILD]}?)?)?`);Ie("XRANGE",`^${fe[he.GTLT]}\\s*${fe[he.XRANGEPLAIN]}$`);Ie("XRANGELOOSE",`^${fe[he.GTLT]}\\s*${fe[he.XRANGEPLAINLOOSE]}$`);Ie("COERCEPLAIN",`(^|[^\\d])(\\d{1,${Ka}})(?:\\.(\\d{1,${Ka}}))?(?:\\.(\\d{1,${Ka}}))?`);Ie("COERCE",`${fe[he.COERCEPLAIN]}(?:$|[^\\d])`);Ie("COERCEFULL",fe[he.COERCEPLAIN]+`(?:${fe[he.PRERELEASE]})?(?:${fe[he.BUILD]})?(?:$|[^\\d])`);Ie("COERCERTL",fe[he.COERCE],!0);Ie("COERCERTLFULL",fe[he.COERCEFULL],!0);Ie("LONETILDE","(?:~>?)");Ie("TILDETRIM",`(\\s*)${fe[he.LONETILDE]}\\s+`,!0);Tn.tildeTrimReplace="$1~";Ie("TILDE",`^${fe[he.LONETILDE]}${fe[he.XRANGEPLAIN]}$`);Ie("TILDELOOSE",`^${fe[he.LONETILDE]}${fe[he.XRANGEPLAINLOOSE]}$`);Ie("LONECARET","(?:\\^)");Ie("CARETTRIM",`(\\s*)${fe[he.LONECARET]}\\s+`,!0);Tn.caretTrimReplace="$1^";Ie("CARET",`^${fe[he.LONECARET]}${fe[he.XRANGEPLAIN]}$`);Ie("CARETLOOSE",`^${fe[he.LONECARET]}${fe[he.XRANGEPLAINLOOSE]}$`);Ie("COMPARATORLOOSE",`^${fe[he.GTLT]}\\s*(${fe[he.LOOSEPLAIN]})$|^$`);Ie("COMPARATOR",`^${fe[he.GTLT]}\\s*(${fe[he.FULLPLAIN]})$|^$`);Ie("COMPARATORTRIM",`(\\s*)${fe[he.GTLT]}\\s*(${fe[he.LOOSEPLAIN]}|${fe[he.XRANGEPLAIN]})`,!0);Tn.comparatorTrimReplace="$1$2$3";Ie("HYPHENRANGE",`^\\s*(${fe[he.XRANGEPLAIN]})\\s+-\\s+(${fe[he.XRANGEPLAIN]})\\s*$`);Ie("HYPHENRANGELOOSE",`^\\s*(${fe[he.XRANGEPLAINLOOSE]})\\s+-\\s+(${fe[he.XRANGEPLAINLOOSE]})\\s*$`);Ie("STAR","(<|>)?=?\\s*\\*");Ie("GTE0","^\\s*>=\\s*0\\.0\\.0\\s*$");Ie("GTE0PRE","^\\s*>=\\s*0\\.0\\.0-0\\s*$")});var Us=ge((tL,gd)=>{"use strict";var KE=Object.freeze({loose:!0}),jE=Object.freeze({}),ZE=t=>t?typeof t!="object"?KE:t:jE;gd.exports=ZE});var Za=ge((nL,Ed)=>{"use strict";var _d=/^[0-9]+$/,yd=(t,e)=>{let n=_d.test(t),i=_d.test(e);return n&&i&&(t=+t,e=+e),t===e?0:n&&!i?-1:i&&!n?1:t<e?-1:1},JE=(t,e)=>yd(e,t);Ed.exports={compareIdentifiers:yd,rcompareIdentifiers:JE}});var St=ge((iL,xd)=>{"use strict";var Bs=Ir(),{MAX_LENGTH:vd,MAX_SAFE_INTEGER:ks}=Cr(),{safeRe:Vs,t:Gs}=Vi(),QE=Us(),{compareIdentifiers:Gi}=Za(),Ja=class t{constructor(e,n){if(n=QE(n),e instanceof t){if(e.loose===!!n.loose&&e.includePrerelease===!!n.includePrerelease)return e;e=e.version}else if(typeof e!="string")throw new TypeError(`Invalid version. Must be a string. Got type "${typeof e}".`);if(e.length>vd)throw new TypeError(`version is longer than ${vd} characters`);Bs("SemVer",e,n),this.options=n,this.loose=!!n.loose,this.includePrerelease=!!n.includePrerelease;let i=e.trim().match(n.loose?Vs[Gs.LOOSE]:Vs[Gs.FULL]);if(!i)throw new TypeError(`Invalid Version: ${e}`);if(this.raw=e,this.major=+i[1],this.minor=+i[2],this.patch=+i[3],this.major>ks||this.major<0)throw new TypeError("Invalid major version");if(this.minor>ks||this.minor<0)throw new TypeError("Invalid minor version");if(this.patch>ks||this.patch<0)throw new TypeError("Invalid patch version");i[4]?this.prerelease=i[4].split(".").map(r=>{if(/^[0-9]+$/.test(r)){let s=+r;if(s>=0&&s<ks)return s}return r}):this.prerelease=[],this.build=i[5]?i[5].split("."):[],this.format()}format(){return this.version=`${this.major}.${this.minor}.${this.patch}`,this.prerelease.length&&(this.version+=`-${this.prerelease.join(".")}`),this.version}toString(){return this.version}compare(e){if(Bs("SemVer.compare",this.version,this.options,e),!(e instanceof t)){if(typeof e=="string"&&e===this.version)return 0;e=new t(e,this.options)}return e.version===this.version?0:this.compareMain(e)||this.comparePre(e)}compareMain(e){return e instanceof t||(e=new t(e,this.options)),Gi(this.major,e.major)||Gi(this.minor,e.minor)||Gi(this.patch,e.patch)}comparePre(e){if(e instanceof t||(e=new t(e,this.options)),this.prerelease.length&&!e.prerelease.length)return-1;if(!this.prerelease.length&&e.prerelease.length)return 1;if(!this.prerelease.length&&!e.prerelease.length)return 0;let n=0;do{let i=this.prerelease[n],r=e.prerelease[n];if(Bs("prerelease compare",n,i,r),i===void 0&&r===void 0)return 0;if(r===void 0)return 1;if(i===void 0)return-1;if(i===r)continue;return Gi(i,r)}while(++n)}compareBuild(e){e instanceof t||(e=new t(e,this.options));let n=0;do{let i=this.build[n],r=e.build[n];if(Bs("build compare",n,i,r),i===void 0&&r===void 0)return 0;if(r===void 0)return 1;if(i===void 0)return-1;if(i===r)continue;return Gi(i,r)}while(++n)}inc(e,n,i){if(e.startsWith("pre")){if(!n&&i===!1)throw new Error("invalid increment argument: identifier is empty");if(n){let r=`-${n}`.match(this.options.loose?Vs[Gs.PRERELEASELOOSE]:Vs[Gs.PRERELEASE]);if(!r||r[1]!==n)throw new Error(`invalid identifier: ${n}`)}}switch(e){case"premajor":this.prerelease.length=0,this.patch=0,this.minor=0,this.major++,this.inc("pre",n,i);break;case"preminor":this.prerelease.length=0,this.patch=0,this.minor++,this.inc("pre",n,i);break;case"prepatch":this.prerelease.length=0,this.inc("patch",n,i),this.inc("pre",n,i);break;case"prerelease":this.prerelease.length===0&&this.inc("patch",n,i),this.inc("pre",n,i);break;case"release":if(this.prerelease.length===0)throw new Error(`version ${this.raw} is not a prerelease`);this.prerelease.length=0;break;case"major":(this.minor!==0||this.patch!==0||this.prerelease.length===0)&&this.major++,this.minor=0,this.patch=0,this.prerelease=[];break;case"minor":(this.patch!==0||this.prerelease.length===0)&&this.minor++,this.patch=0,this.prerelease=[];break;case"patch":this.prerelease.length===0&&this.patch++,this.prerelease=[];break;case"pre":{let r=Number(i)?1:0;if(this.prerelease.length===0)this.prerelease=[r];else{let s=this.prerelease.length;for(;--s>=0;)typeof this.prerelease[s]=="number"&&(this.prerelease[s]++,s=-2);if(s===-1){if(n===this.prerelease.join(".")&&i===!1)throw new Error("invalid increment argument: identifier already exists");this.prerelease.push(r)}}if(n){let s=[n,r];i===!1&&(s=[n]),Gi(this.prerelease[0],n)===0?isNaN(this.prerelease[1])&&(this.prerelease=s):this.prerelease=s}break}default:throw new Error(`invalid increment argument: ${e}`)}return this.raw=this.format(),this.build.length&&(this.raw+=`+${this.build.join(".")}`),this}};xd.exports=Ja});var yi=ge((rL,Sd)=>{"use strict";var bd=St(),ev=(t,e,n=!1)=>{if(t instanceof bd)return t;try{return new bd(t,e)}catch(i){if(!n)return null;throw i}};Sd.exports=ev});var Ad=ge((sL,Td)=>{"use strict";var tv=yi(),nv=(t,e)=>{let n=tv(t,e);return n?n.version:null};Td.exports=nv});var wd=ge((oL,Md)=>{"use strict";var iv=yi(),rv=(t,e)=>{let n=iv(t.trim().replace(/^[=v]+/,""),e);return n?n.version:null};Md.exports=rv});var Id=ge((aL,Cd)=>{"use strict";var Rd=St(),sv=(t,e,n,i,r)=>{typeof n=="string"&&(r=i,i=n,n=void 0);try{return new Rd(t instanceof Rd?t.version:t,n).inc(e,i,r).version}catch{return null}};Cd.exports=sv});var Dd=ge((lL,Od)=>{"use strict";var Pd=yi(),ov=(t,e)=>{let n=Pd(t,null,!0),i=Pd(e,null,!0),r=n.compare(i);if(r===0)return null;let s=r>0,o=s?n:i,a=s?i:n,l=!!o.prerelease.length;if(!!a.prerelease.length&&!l){if(!a.patch&&!a.minor)return"major";if(a.compareMain(o)===0)return a.minor&&!a.patch?"minor":"patch"}let u=l?"pre":"";return n.major!==i.major?u+"major":n.minor!==i.minor?u+"minor":n.patch!==i.patch?u+"patch":"prerelease"};Od.exports=ov});var Ld=ge((cL,Nd)=>{"use strict";var av=St(),lv=(t,e)=>new av(t,e).major;Nd.exports=lv});var Ud=ge((uL,Fd)=>{"use strict";var cv=St(),uv=(t,e)=>new cv(t,e).minor;Fd.exports=uv});var kd=ge((dL,Bd)=>{"use strict";var dv=St(),fv=(t,e)=>new dv(t,e).patch;Bd.exports=fv});var Gd=ge((fL,Vd)=>{"use strict";var hv=yi(),pv=(t,e)=>{let n=hv(t,e);return n&&n.prerelease.length?n.prerelease:null};Vd.exports=pv});var en=ge((hL,zd)=>{"use strict";var Hd=St(),mv=(t,e,n)=>new Hd(t,n).compare(new Hd(e,n));zd.exports=mv});var $d=ge((pL,Wd)=>{"use strict";var gv=en(),_v=(t,e,n)=>gv(e,t,n);Wd.exports=_v});var qd=ge((mL,Xd)=>{"use strict";var yv=en(),Ev=(t,e)=>yv(t,e,!0);Xd.exports=Ev});var Hs=ge((gL,Kd)=>{"use strict";var Yd=St(),vv=(t,e,n)=>{let i=new Yd(t,n),r=new Yd(e,n);return i.compare(r)||i.compareBuild(r)};Kd.exports=vv});var Zd=ge((_L,jd)=>{"use strict";var xv=Hs(),bv=(t,e)=>t.sort((n,i)=>xv(n,i,e));jd.exports=bv});var Qd=ge((yL,Jd)=>{"use strict";var Sv=Hs(),Tv=(t,e)=>t.sort((n,i)=>Sv(i,n,e));Jd.exports=Tv});var Pr=ge((EL,ef)=>{"use strict";var Av=en(),Mv=(t,e,n)=>Av(t,e,n)>0;ef.exports=Mv});var zs=ge((vL,tf)=>{"use strict";var wv=en(),Rv=(t,e,n)=>wv(t,e,n)<0;tf.exports=Rv});var Qa=ge((xL,nf)=>{"use strict";var Cv=en(),Iv=(t,e,n)=>Cv(t,e,n)===0;nf.exports=Iv});var el=ge((bL,rf)=>{"use strict";var Pv=en(),Ov=(t,e,n)=>Pv(t,e,n)!==0;rf.exports=Ov});var Ws=ge((SL,sf)=>{"use strict";var Dv=en(),Nv=(t,e,n)=>Dv(t,e,n)>=0;sf.exports=Nv});var $s=ge((TL,of)=>{"use strict";var Lv=en(),Fv=(t,e,n)=>Lv(t,e,n)<=0;of.exports=Fv});var tl=ge((AL,af)=>{"use strict";var Uv=Qa(),Bv=el(),kv=Pr(),Vv=Ws(),Gv=zs(),Hv=$s(),zv=(t,e,n,i)=>{switch(e){case"===":return typeof t=="object"&&(t=t.version),typeof n=="object"&&(n=n.version),t===n;case"!==":return typeof t=="object"&&(t=t.version),typeof n=="object"&&(n=n.version),t!==n;case"":case"=":case"==":return Uv(t,n,i);case"!=":return Bv(t,n,i);case">":return kv(t,n,i);case">=":return Vv(t,n,i);case"<":return Gv(t,n,i);case"<=":return Hv(t,n,i);default:throw new TypeError(`Invalid operator: ${e}`)}};af.exports=zv});var cf=ge((ML,lf)=>{"use strict";var Wv=St(),$v=yi(),{safeRe:Xs,t:qs}=Vi(),Xv=(t,e)=>{if(t instanceof Wv)return t;if(typeof t=="number"&&(t=String(t)),typeof t!="string")return null;e=e||{};let n=null;if(!e.rtl)n=t.match(e.includePrerelease?Xs[qs.COERCEFULL]:Xs[qs.COERCE]);else{let l=e.includePrerelease?Xs[qs.COERCERTLFULL]:Xs[qs.COERCERTL],c;for(;(c=l.exec(t))&&(!n||n.index+n[0].length!==t.length);)(!n||c.index+c[0].length!==n.index+n[0].length)&&(n=c),l.lastIndex=c.index+c[1].length+c[2].length;l.lastIndex=-1}if(n===null)return null;let i=n[2],r=n[3]||"0",s=n[4]||"0",o=e.includePrerelease&&n[5]?`-${n[5]}`:"",a=e.includePrerelease&&n[6]?`+${n[6]}`:"";return $v(`${i}.${r}.${s}${o}${a}`,e)};lf.exports=Xv});var df=ge((wL,uf)=>{"use strict";var nl=class{constructor(){this.max=1e3,this.map=new Map}get(e){let n=this.map.get(e);if(n!==void 0)return this.map.delete(e),this.map.set(e,n),n}delete(e){return this.map.delete(e)}set(e,n){if(!this.delete(e)&&n!==void 0){if(this.map.size>=this.max){let r=this.map.keys().next().value;this.delete(r)}this.map.set(e,n)}return this}};uf.exports=nl});var tn=ge((RL,mf)=>{"use strict";var qv=/\s+/g,il=class t{constructor(e,n){if(n=Kv(n),e instanceof t)return e.loose===!!n.loose&&e.includePrerelease===!!n.includePrerelease?e:new t(e.raw,n);if(e instanceof rl)return this.raw=e.value,this.set=[[e]],this.formatted=void 0,this;if(this.options=n,this.loose=!!n.loose,this.includePrerelease=!!n.includePrerelease,this.raw=e.trim().replace(qv," "),this.set=this.raw.split("||").map(i=>this.parseRange(i.trim())).filter(i=>i.length),!this.set.length)throw new TypeError(`Invalid SemVer Range: ${this.raw}`);if(this.set.length>1){let i=this.set[0];if(this.set=this.set.filter(r=>!hf(r[0])),this.set.length===0)this.set=[i];else if(this.set.length>1){for(let r of this.set)if(r.length===1&&nx(r[0])){this.set=[r];break}}}this.formatted=void 0}get range(){if(this.formatted===void 0){this.formatted="";for(let e=0;e<this.set.length;e++){e>0&&(this.formatted+="||");let n=this.set[e];for(let i=0;i<n.length;i++)i>0&&(this.formatted+=" "),this.formatted+=n[i].toString().trim()}}return this.formatted}format(){return this.range}toString(){return this.range}parseRange(e){let i=((this.options.includePrerelease&&ex)|(this.options.loose&&tx))+":"+e,r=ff.get(i);if(r)return r;let s=this.options.loose,o=s?Vt[Dt.HYPHENRANGELOOSE]:Vt[Dt.HYPHENRANGE];e=e.replace(o,fx(this.options.includePrerelease)),it("hyphen replace",e),e=e.replace(Vt[Dt.COMPARATORTRIM],Zv),it("comparator trim",e),e=e.replace(Vt[Dt.TILDETRIM],Jv),it("tilde trim",e),e=e.replace(Vt[Dt.CARETTRIM],Qv),it("caret trim",e);let a=e.split(" ").map(d=>ix(d,this.options)).join(" ").split(/\s+/).map(d=>dx(d,this.options));s&&(a=a.filter(d=>(it("loose invalid filter",d,this.options),!!d.match(Vt[Dt.COMPARATORLOOSE])))),it("range list",a);let l=new Map,c=a.map(d=>new rl(d,this.options));for(let d of c){if(hf(d))return[d];l.set(d.value,d)}l.size>1&&l.has("")&&l.delete("");let u=[...l.values()];return ff.set(i,u),u}intersects(e,n){if(!(e instanceof t))throw new TypeError("a Range is required");return this.set.some(i=>pf(i,n)&&e.set.some(r=>pf(r,n)&&i.every(s=>r.every(o=>s.intersects(o,n)))))}test(e){if(!e)return!1;if(typeof e=="string")try{e=new jv(e,this.options)}catch{return!1}for(let n=0;n<this.set.length;n++)if(hx(this.set[n],e,this.options))return!0;return!1}};mf.exports=il;var Yv=df(),ff=new Yv,Kv=Us(),rl=Or(),it=Ir(),jv=St(),{safeRe:Vt,t:Dt,comparatorTrimReplace:Zv,tildeTrimReplace:Jv,caretTrimReplace:Qv}=Vi(),{FLAG_INCLUDE_PRERELEASE:ex,FLAG_LOOSE:tx}=Cr(),hf=t=>t.value==="<0.0.0-0",nx=t=>t.value==="",pf=(t,e)=>{let n=!0,i=t.slice(),r=i.pop();for(;n&&i.length;)n=i.every(s=>r.intersects(s,e)),r=i.pop();return n},ix=(t,e)=>(it("comp",t,e),t=ox(t,e),it("caret",t),t=rx(t,e),it("tildes",t),t=lx(t,e),it("xrange",t),t=ux(t,e),it("stars",t),t),Nt=t=>!t||t.toLowerCase()==="x"||t==="*",rx=(t,e)=>t.trim().split(/\s+/).map(n=>sx(n,e)).join(" "),sx=(t,e)=>{let n=e.loose?Vt[Dt.TILDELOOSE]:Vt[Dt.TILDE];return t.replace(n,(i,r,s,o,a)=>{it("tilde",t,i,r,s,o,a);let l;return Nt(r)?l="":Nt(s)?l=`>=${r}.0.0 <${+r+1}.0.0-0`:Nt(o)?l=`>=${r}.${s}.0 <${r}.${+s+1}.0-0`:a?(it("replaceTilde pr",a),l=`>=${r}.${s}.${o}-${a} <${r}.${+s+1}.0-0`):l=`>=${r}.${s}.${o} <${r}.${+s+1}.0-0`,it("tilde return",l),l})},ox=(t,e)=>t.trim().split(/\s+/).map(n=>ax(n,e)).join(" "),ax=(t,e)=>{it("caret",t,e);let n=e.loose?Vt[Dt.CARETLOOSE]:Vt[Dt.CARET],i=e.includePrerelease?"-0":"";return t.replace(n,(r,s,o,a,l)=>{it("caret",t,r,s,o,a,l);let c;return Nt(s)?c="":Nt(o)?c=`>=${s}.0.0${i} <${+s+1}.0.0-0`:Nt(a)?s==="0"?c=`>=${s}.${o}.0${i} <${s}.${+o+1}.0-0`:c=`>=${s}.${o}.0${i} <${+s+1}.0.0-0`:l?(it("replaceCaret pr",l),s==="0"?o==="0"?c=`>=${s}.${o}.${a}-${l} <${s}.${o}.${+a+1}-0`:c=`>=${s}.${o}.${a}-${l} <${s}.${+o+1}.0-0`:c=`>=${s}.${o}.${a}-${l} <${+s+1}.0.0-0`):(it("no pr"),s==="0"?o==="0"?c=`>=${s}.${o}.${a}${i} <${s}.${o}.${+a+1}-0`:c=`>=${s}.${o}.${a}${i} <${s}.${+o+1}.0-0`:c=`>=${s}.${o}.${a} <${+s+1}.0.0-0`),it("caret return",c),c})},lx=(t,e)=>(it("replaceXRanges",t,e),t.split(/\s+/).map(n=>cx(n,e)).join(" ")),cx=(t,e)=>{t=t.trim();let n=e.loose?Vt[Dt.XRANGELOOSE]:Vt[Dt.XRANGE];return t.replace(n,(i,r,s,o,a,l)=>{it("xRange",t,i,r,s,o,a,l);let c=Nt(s),u=c||Nt(o),d=u||Nt(a),h=d;return r==="="&&h&&(r=""),l=e.includePrerelease?"-0":"",c?r===">"||r==="<"?i="<0.0.0-0":i="*":r&&h?(u&&(o=0),a=0,r===">"?(r=">=",u?(s=+s+1,o=0,a=0):(o=+o+1,a=0)):r==="<="&&(r="<",u?s=+s+1:o=+o+1),r==="<"&&(l="-0"),i=`${r+s}.${o}.${a}${l}`):u?i=`>=${s}.0.0${l} <${+s+1}.0.0-0`:d&&(i=`>=${s}.${o}.0${l} <${s}.${+o+1}.0-0`),it("xRange return",i),i})},ux=(t,e)=>(it("replaceStars",t,e),t.trim().replace(Vt[Dt.STAR],"")),dx=(t,e)=>(it("replaceGTE0",t,e),t.trim().replace(Vt[e.includePrerelease?Dt.GTE0PRE:Dt.GTE0],"")),fx=t=>(e,n,i,r,s,o,a,l,c,u,d,h)=>(Nt(i)?n="":Nt(r)?n=`>=${i}.0.0${t?"-0":""}`:Nt(s)?n=`>=${i}.${r}.0${t?"-0":""}`:o?n=`>=${n}`:n=`>=${n}${t?"-0":""}`,Nt(c)?l="":Nt(u)?l=`<${+c+1}.0.0-0`:Nt(d)?l=`<${c}.${+u+1}.0-0`:h?l=`<=${c}.${u}.${d}-${h}`:t?l=`<${c}.${u}.${+d+1}-0`:l=`<=${l}`,`${n} ${l}`.trim()),hx=(t,e,n)=>{for(let i=0;i<t.length;i++)if(!t[i].test(e))return!1;if(e.prerelease.length&&!n.includePrerelease){for(let i=0;i<t.length;i++)if(it(t[i].semver),t[i].semver!==rl.ANY&&t[i].semver.prerelease.length>0){let r=t[i].semver;if(r.major===e.major&&r.minor===e.minor&&r.patch===e.patch)return!0}return!1}return!0}});var Or=ge((CL,xf)=>{"use strict";var Dr=Symbol("SemVer ANY"),al=class t{static get ANY(){return Dr}constructor(e,n){if(n=gf(n),e instanceof t){if(e.loose===!!n.loose)return e;e=e.value}e=e.trim().split(/\s+/).join(" "),ol("comparator",e,n),this.options=n,this.loose=!!n.loose,this.parse(e),this.semver===Dr?this.value="":this.value=this.operator+this.semver.version,ol("comp",this)}parse(e){let n=this.options.loose?_f[yf.COMPARATORLOOSE]:_f[yf.COMPARATOR],i=e.match(n);if(!i)throw new TypeError(`Invalid comparator: ${e}`);this.operator=i[1]!==void 0?i[1]:"",this.operator==="="&&(this.operator=""),i[2]?this.semver=new Ef(i[2],this.options.loose):this.semver=Dr}toString(){return this.value}test(e){if(ol("Comparator.test",e,this.options.loose),this.semver===Dr||e===Dr)return!0;if(typeof e=="string")try{e=new Ef(e,this.options)}catch{return!1}return sl(e,this.operator,this.semver,this.options)}intersects(e,n){if(!(e instanceof t))throw new TypeError("a Comparator is required");return this.operator===""?this.value===""?!0:new vf(e.value,n).test(this.value):e.operator===""?e.value===""?!0:new vf(this.value,n).test(e.semver):(n=gf(n),n.includePrerelease&&(this.value==="<0.0.0-0"||e.value==="<0.0.0-0")||!n.includePrerelease&&(this.value.startsWith("<0.0.0")||e.value.startsWith("<0.0.0"))?!1:!!(this.operator.startsWith(">")&&e.operator.startsWith(">")||this.operator.startsWith("<")&&e.operator.startsWith("<")||this.semver.version===e.semver.version&&this.operator.includes("=")&&e.operator.includes("=")||sl(this.semver,"<",e.semver,n)&&this.operator.startsWith(">")&&e.operator.startsWith("<")||sl(this.semver,">",e.semver,n)&&this.operator.startsWith("<")&&e.operator.startsWith(">")))}};xf.exports=al;var gf=Us(),{safeRe:_f,t:yf}=Vi(),sl=tl(),ol=Ir(),Ef=St(),vf=tn()});var Nr=ge((IL,bf)=>{"use strict";var px=tn(),mx=(t,e,n)=>{try{e=new px(e,n)}catch{return!1}return e.test(t)};bf.exports=mx});var Tf=ge((PL,Sf)=>{"use strict";var gx=tn(),_x=(t,e)=>new gx(t,e).set.map(n=>n.map(i=>i.value).join(" ").trim().split(" "));Sf.exports=_x});var Mf=ge((OL,Af)=>{"use strict";var yx=St(),Ex=tn(),vx=(t,e,n)=>{let i=null,r=null,s=null;try{s=new Ex(e,n)}catch{return null}return t.forEach(o=>{s.test(o)&&(!i||r.compare(o)===-1)&&(i=o,r=new yx(i,n))}),i};Af.exports=vx});var Rf=ge((DL,wf)=>{"use strict";var xx=St(),bx=tn(),Sx=(t,e,n)=>{let i=null,r=null,s=null;try{s=new bx(e,n)}catch{return null}return t.forEach(o=>{s.test(o)&&(!i||r.compare(o)===1)&&(i=o,r=new xx(i,n))}),i};wf.exports=Sx});var Pf=ge((NL,If)=>{"use strict";var ll=St(),Tx=tn(),Cf=Pr(),Ax=(t,e)=>{t=new Tx(t,e);let n=new ll("0.0.0");if(t.test(n)||(n=new ll("0.0.0-0"),t.test(n)))return n;n=null;for(let i=0;i<t.set.length;++i){let r=t.set[i],s=null;r.forEach(o=>{let a=new ll(o.semver.version);switch(o.operator){case">":a.prerelease.length===0?a.patch++:a.prerelease.push(0),a.raw=a.format();case"":case">=":(!s||Cf(a,s))&&(s=a);break;case"<":case"<=":break;default:throw new Error(`Unexpected operation: ${o.operator}`)}}),s&&(!n||Cf(n,s))&&(n=s)}return n&&t.test(n)?n:null};If.exports=Ax});var Df=ge((LL,Of)=>{"use strict";var Mx=tn(),wx=(t,e)=>{try{return new Mx(t,e).range||"*"}catch{return null}};Of.exports=wx});var Ys=ge((FL,Uf)=>{"use strict";var Rx=St(),Ff=Or(),{ANY:Cx}=Ff,Ix=tn(),Px=Nr(),Nf=Pr(),Lf=zs(),Ox=$s(),Dx=Ws(),Nx=(t,e,n,i)=>{t=new Rx(t,i),e=new Ix(e,i);let r,s,o,a,l;switch(n){case">":r=Nf,s=Ox,o=Lf,a=">",l=">=";break;case"<":r=Lf,s=Dx,o=Nf,a="<",l="<=";break;default:throw new TypeError('Must provide a hilo val of "<" or ">"')}if(Px(t,e,i))return!1;for(let c=0;c<e.set.length;++c){let u=e.set[c],d=null,h=null;if(u.forEach(f=>{f.semver===Cx&&(f=new Ff(">=0.0.0")),d=d||f,h=h||f,r(f.semver,d.semver,i)?d=f:o(f.semver,h.semver,i)&&(h=f)}),d.operator===a||d.operator===l||(!h.operator||h.operator===a)&&s(t,h.semver))return!1;if(h.operator===l&&o(t,h.semver))return!1}return!0};Uf.exports=Nx});var kf=ge((UL,Bf)=>{"use strict";var Lx=Ys(),Fx=(t,e,n)=>Lx(t,e,">",n);Bf.exports=Fx});var Gf=ge((BL,Vf)=>{"use strict";var Ux=Ys(),Bx=(t,e,n)=>Ux(t,e,"<",n);Vf.exports=Bx});var Wf=ge((kL,zf)=>{"use strict";var Hf=tn(),kx=(t,e,n)=>(t=new Hf(t,n),e=new Hf(e,n),t.intersects(e,n));zf.exports=kx});var Xf=ge((VL,$f)=>{"use strict";var Vx=Nr(),Gx=en();$f.exports=(t,e,n)=>{let i=[],r=null,s=null,o=t.sort((u,d)=>Gx(u,d,n));for(let u of o)Vx(u,e,n)?(s=u,r||(r=u)):(s&&i.push([r,s]),s=null,r=null);r&&i.push([r,null]);let a=[];for(let[u,d]of i)u===d?a.push(u):!d&&u===o[0]?a.push("*"):d?u===o[0]?a.push(`<=${d}`):a.push(`${u} - ${d}`):a.push(`>=${u}`);let l=a.join(" || "),c=typeof e.raw=="string"?e.raw:String(e);return l.length<c.length?l:e}});var Jf=ge((GL,Zf)=>{"use strict";var qf=tn(),ul=Or(),{ANY:cl}=ul,Lr=Nr(),dl=en(),Hx=(t,e,n={})=>{if(t===e)return!0;t=new qf(t,n),e=new qf(e,n);let i=!1;e:for(let r of t.set){for(let s of e.set){let o=Wx(r,s,n);if(i=i||o!==null,o)continue e}if(i)return!1}return!0},zx=[new ul(">=0.0.0-0")],Yf=[new ul(">=0.0.0")],Wx=(t,e,n)=>{if(t===e)return!0;if(t.length===1&&t[0].semver===cl){if(e.length===1&&e[0].semver===cl)return!0;n.includePrerelease?t=zx:t=Yf}if(e.length===1&&e[0].semver===cl){if(n.includePrerelease)return!0;e=Yf}let i=new Set,r,s;for(let f of t)f.operator===">"||f.operator===">="?r=Kf(r,f,n):f.operator==="<"||f.operator==="<="?s=jf(s,f,n):i.add(f.semver);if(i.size>1)return null;let o;if(r&&s){if(o=dl(r.semver,s.semver,n),o>0)return null;if(o===0&&(r.operator!==">="||s.operator!=="<="))return null}for(let f of i){if(r&&!Lr(f,String(r),n)||s&&!Lr(f,String(s),n))return null;for(let p of e)if(!Lr(f,String(p),n))return!1;return!0}let a,l,c,u,d=s&&!n.includePrerelease&&s.semver.prerelease.length?s.semver:!1,h=r&&!n.includePrerelease&&r.semver.prerelease.length?r.semver:!1;d&&d.prerelease.length===1&&s.operator==="<"&&d.prerelease[0]===0&&(d=!1);for(let f of e){if(u=u||f.operator===">"||f.operator===">=",c=c||f.operator==="<"||f.operator==="<=",r){if(h&&f.semver.prerelease&&f.semver.prerelease.length&&f.semver.major===h.major&&f.semver.minor===h.minor&&f.semver.patch===h.patch&&(h=!1),f.operator===">"||f.operator===">="){if(a=Kf(r,f,n),a===f&&a!==r)return!1}else if(r.operator===">="&&!Lr(r.semver,String(f),n))return!1}if(s){if(d&&f.semver.prerelease&&f.semver.prerelease.length&&f.semver.major===d.major&&f.semver.minor===d.minor&&f.semver.patch===d.patch&&(d=!1),f.operator==="<"||f.operator==="<="){if(l=jf(s,f,n),l===f&&l!==s)return!1}else if(s.operator==="<="&&!Lr(s.semver,String(f),n))return!1}if(!f.operator&&(s||r)&&o!==0)return!1}return!(r&&c&&!s&&o!==0||s&&u&&!r&&o!==0||h||d)},Kf=(t,e,n)=>{if(!t)return e;let i=dl(t.semver,e.semver,n);return i>0?t:i<0||e.operator===">"&&t.operator===">="?e:t},jf=(t,e,n)=>{if(!t)return e;let i=dl(t.semver,e.semver,n);return i<0?t:i>0||e.operator==="<"&&t.operator==="<="?e:t};Zf.exports=Hx});var Hi=ge((HL,th)=>{"use strict";var fl=Vi(),Qf=Cr(),$x=St(),eh=Za(),Xx=yi(),qx=Ad(),Yx=wd(),Kx=Id(),jx=Dd(),Zx=Ld(),Jx=Ud(),Qx=kd(),eb=Gd(),tb=en(),nb=$d(),ib=qd(),rb=Hs(),sb=Zd(),ob=Qd(),ab=Pr(),lb=zs(),cb=Qa(),ub=el(),db=Ws(),fb=$s(),hb=tl(),pb=cf(),mb=Or(),gb=tn(),_b=Nr(),yb=Tf(),Eb=Mf(),vb=Rf(),xb=Pf(),bb=Df(),Sb=Ys(),Tb=kf(),Ab=Gf(),Mb=Wf(),wb=Xf(),Rb=Jf();th.exports={parse:Xx,valid:qx,clean:Yx,inc:Kx,diff:jx,major:Zx,minor:Jx,patch:Qx,prerelease:eb,compare:tb,rcompare:nb,compareLoose:ib,compareBuild:rb,sort:sb,rsort:ob,gt:ab,lt:lb,eq:cb,neq:ub,gte:db,lte:fb,cmp:hb,coerce:pb,Comparator:mb,Range:gb,satisfies:_b,toComparators:yb,maxSatisfying:Eb,minSatisfying:vb,minVersion:xb,validRange:bb,outside:Sb,gtr:Tb,ltr:Ab,intersects:Mb,simplifyRange:wb,subset:Rb,SemVer:$x,re:fl.re,src:fl.src,tokens:fl.t,SEMVER_SPEC_VERSION:Qf.SEMVER_SPEC_VERSION,RELEASE_TYPES:Qf.RELEASE_TYPES,compareIdentifiers:eh.compareIdentifiers,rcompareIdentifiers:eh.rcompareIdentifiers}});var wh=ge(ce=>{"use strict";Object.defineProperty(ce,"__esModule",{value:!0});function Yt(t){let e=Object.create(null);for(let n of t.split(","))e[n]=1;return n=>n in e}var Ub={},Bb=[],kb=()=>{},Vb=()=>!1,Gb=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&(t.charCodeAt(2)>122||t.charCodeAt(2)<97),Hb=t=>t.startsWith("onUpdate:"),zb=Object.assign,Wb=(t,e)=>{let n=t.indexOf(e);n>-1&&t.splice(n,1)},$b=Object.prototype.hasOwnProperty,Xb=(t,e)=>$b.call(t,e),vi=Array.isArray,mh=t=>xi(t)==="[object Map]",gh=t=>xi(t)==="[object Set]",Sl=t=>xi(t)==="[object Date]",qb=t=>xi(t)==="[object RegExp]",Fr=t=>typeof t=="function",An=t=>typeof t=="string",Ur=t=>typeof t=="symbol",Xn=t=>t!==null&&typeof t=="object",Yb=t=>(Xn(t)||Fr(t))&&Fr(t.then)&&Fr(t.catch),Tl=Object.prototype.toString,xi=t=>Tl.call(t),Kb=t=>xi(t).slice(8,-1),_h=t=>xi(t)==="[object Object]",jb=t=>An(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,Zb=Yt(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Jb=Yt("bind,cloak,else-if,else,for,html,if,model,on,once,pre,show,slot,text,memo"),Zs=t=>{let e=Object.create(null);return n=>e[n]||(e[n]=t(n))},Qb=/-(\w)/g,eS=Zs(t=>t.replace(Qb,(e,n)=>n?n.toUpperCase():"")),tS=/\B([A-Z])/g,yh=Zs(t=>t.replace(tS,"-$1").toLowerCase()),Eh=Zs(t=>t.charAt(0).toUpperCase()+t.slice(1)),nS=Zs(t=>t?`on${Eh(t)}`:""),iS=(t,e)=>!Object.is(t,e),rS=(t,...e)=>{for(let n=0;n<t.length;n++)t[n](...e)},sS=(t,e,n,i=!1)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,writable:i,value:n})},oS=t=>{let e=parseFloat(t);return isNaN(e)?t:e},aS=t=>{let e=An(t)?Number(t):NaN;return isNaN(e)?t:e},hh,lS=()=>hh||(hh=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),cS=/^[_$a-zA-Z\xA0-\uFFFF][_$a-zA-Z0-9\xA0-\uFFFF]*$/;function uS(t){return cS.test(t)?`__props.${t}`:`__props[${JSON.stringify(t)}]`}function dS(t,e){return t+JSON.stringify(e,(n,i)=>typeof i=="function"?i.toString():i)}var fS={TEXT:1,1:"TEXT",CLASS:2,2:"CLASS",STYLE:4,4:"STYLE",PROPS:8,8:"PROPS",FULL_PROPS:16,16:"FULL_PROPS",NEED_HYDRATION:32,32:"NEED_HYDRATION",STABLE_FRAGMENT:64,64:"STABLE_FRAGMENT",KEYED_FRAGMENT:128,128:"KEYED_FRAGMENT",UNKEYED_FRAGMENT:256,256:"UNKEYED_FRAGMENT",NEED_PATCH:512,512:"NEED_PATCH",DYNAMIC_SLOTS:1024,1024:"DYNAMIC_SLOTS",DEV_ROOT_FRAGMENT:2048,2048:"DEV_ROOT_FRAGMENT",CACHED:-1,"-1":"CACHED",BAIL:-2,"-2":"BAIL"},hS={1:"TEXT",2:"CLASS",4:"STYLE",8:"PROPS",16:"FULL_PROPS",32:"NEED_HYDRATION",64:"STABLE_FRAGMENT",128:"KEYED_FRAGMENT",256:"UNKEYED_FRAGMENT",512:"NEED_PATCH",1024:"DYNAMIC_SLOTS",2048:"DEV_ROOT_FRAGMENT",[-1]:"HOISTED",[-2]:"BAIL"},pS={ELEMENT:1,1:"ELEMENT",FUNCTIONAL_COMPONENT:2,2:"FUNCTIONAL_COMPONENT",STATEFUL_COMPONENT:4,4:"STATEFUL_COMPONENT",TEXT_CHILDREN:8,8:"TEXT_CHILDREN",ARRAY_CHILDREN:16,16:"ARRAY_CHILDREN",SLOTS_CHILDREN:32,32:"SLOTS_CHILDREN",TELEPORT:64,64:"TELEPORT",SUSPENSE:128,128:"SUSPENSE",COMPONENT_SHOULD_KEEP_ALIVE:256,256:"COMPONENT_SHOULD_KEEP_ALIVE",COMPONENT_KEPT_ALIVE:512,512:"COMPONENT_KEPT_ALIVE",COMPONENT:6,6:"COMPONENT"},mS={STABLE:1,1:"STABLE",DYNAMIC:2,2:"DYNAMIC",FORWARDED:3,3:"FORWARDED"},gS={1:"STABLE",2:"DYNAMIC",3:"FORWARDED"},_S="Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol",vh=Yt(_S),yS=vh,ph=2;function ES(t,e=0,n=t.length){if(e=Math.max(0,Math.min(e,t.length)),n=Math.max(0,Math.min(n,t.length)),e>n)return"";let i=t.split(/(\r?\n)/),r=i.filter((a,l)=>l%2===1);i=i.filter((a,l)=>l%2===0);let s=0,o=[];for(let a=0;a<i.length;a++)if(s+=i[a].length+(r[a]&&r[a].length||0),s>=e){for(let l=a-ph;l<=a+ph||n>s;l++){if(l<0||l>=i.length)continue;let c=l+1;o.push(`${c}${" ".repeat(Math.max(3-String(c).length,0))}|  ${i[l]}`);let u=i[l].length,d=r[l]&&r[l].length||0;if(l===a){let h=e-(s-(u+d)),f=Math.max(1,n>s?u-h:n-e);o.push("   |  "+" ".repeat(h)+"^".repeat(f))}else if(l>a){if(n>s){let h=Math.max(Math.min(n-s,u),1);o.push("   |  "+"^".repeat(h))}s+=u+d}}break}return o.join(`
`)}function Al(t){if(vi(t)){let e={};for(let n=0;n<t.length;n++){let i=t[n],r=An(i)?xh(i):Al(i);if(r)for(let s in r)e[s]=r[s]}return e}else if(An(t)||Xn(t))return t}var vS=/;(?![^(]*\))/g,xS=/:([^]+)/,bS=/\/\*[^]*?\*\//g;function xh(t){let e={};return t.replace(bS,"").split(vS).forEach(n=>{if(n){let i=n.split(xS);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function SS(t){if(!t)return"";if(An(t))return t;let e="";for(let n in t){let i=t[n];if(An(i)||typeof i=="number"){let r=n.startsWith("--")?n:yh(n);e+=`${r}:${i};`}}return e}function Ml(t){let e="";if(An(t))e=t;else if(vi(t))for(let n=0;n<t.length;n++){let i=Ml(t[n]);i&&(e+=i+" ")}else if(Xn(t))for(let n in t)t[n]&&(e+=n+" ");return e.trim()}function TS(t){if(!t)return null;let{class:e,style:n}=t;return e&&!An(e)&&(t.class=Ml(e)),n&&(t.style=Al(n)),t}var AS="html,body,base,head,link,meta,style,title,address,article,aside,footer,header,hgroup,h1,h2,h3,h4,h5,h6,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,summary,template,blockquote,iframe,tfoot",MS="svg,animate,animateMotion,animateTransform,circle,clipPath,color-profile,defs,desc,discard,ellipse,feBlend,feColorMatrix,feComponentTransfer,feComposite,feConvolveMatrix,feDiffuseLighting,feDisplacementMap,feDistantLight,feDropShadow,feFlood,feFuncA,feFuncB,feFuncG,feFuncR,feGaussianBlur,feImage,feMerge,feMergeNode,feMorphology,feOffset,fePointLight,feSpecularLighting,feSpotLight,feTile,feTurbulence,filter,foreignObject,g,hatch,hatchpath,image,line,linearGradient,marker,mask,mesh,meshgradient,meshpatch,meshrow,metadata,mpath,path,pattern,polygon,polyline,radialGradient,rect,set,solidcolor,stop,switch,symbol,text,textPath,title,tspan,unknown,use,view",wS="annotation,annotation-xml,maction,maligngroup,malignmark,math,menclose,merror,mfenced,mfrac,mfraction,mglyph,mi,mlabeledtr,mlongdiv,mmultiscripts,mn,mo,mover,mpadded,mphantom,mprescripts,mroot,mrow,ms,mscarries,mscarry,msgroup,msline,mspace,msqrt,msrow,mstack,mstyle,msub,msubsup,msup,mtable,mtd,mtext,mtr,munder,munderover,none,semantics",RS="area,base,br,col,embed,hr,img,input,link,meta,param,source,track,wbr",CS=Yt(AS),IS=Yt(MS),PS=Yt(wS),OS=Yt(RS),bh="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",DS=Yt(bh),NS=Yt(bh+",async,autofocus,autoplay,controls,default,defer,disabled,hidden,inert,loop,open,required,reversed,scoped,seamless,checked,muted,multiple,selected");function LS(t){return!!t||t===""}var FS=/[>/="'\u0009\u000a\u000c\u0020]/,xl={};function US(t){if(xl.hasOwnProperty(t))return xl[t];let e=FS.test(t);return e&&console.error(`unsafe attribute name: ${t}`),xl[t]=!e}var BS={acceptCharset:"accept-charset",className:"class",htmlFor:"for",httpEquiv:"http-equiv"},kS=Yt("accept,accept-charset,accesskey,action,align,allow,alt,async,autocapitalize,autocomplete,autofocus,autoplay,background,bgcolor,border,buffered,capture,challenge,charset,checked,cite,class,code,codebase,color,cols,colspan,content,contenteditable,contextmenu,controls,coords,crossorigin,csp,data,datetime,decoding,default,defer,dir,dirname,disabled,download,draggable,dropzone,enctype,enterkeyhint,for,form,formaction,formenctype,formmethod,formnovalidate,formtarget,headers,height,hidden,high,href,hreflang,http-equiv,icon,id,importance,inert,integrity,ismap,itemprop,keytype,kind,label,lang,language,loading,list,loop,low,manifest,max,maxlength,minlength,media,min,multiple,muted,name,novalidate,open,optimum,pattern,ping,placeholder,poster,preload,radiogroup,readonly,referrerpolicy,rel,required,reversed,rows,rowspan,sandbox,scope,scoped,selected,shape,size,sizes,slot,span,spellcheck,src,srcdoc,srclang,srcset,start,step,style,summary,tabindex,target,title,translate,type,usemap,value,width,wrap"),VS=Yt("xmlns,accent-height,accumulate,additive,alignment-baseline,alphabetic,amplitude,arabic-form,ascent,attributeName,attributeType,azimuth,baseFrequency,baseline-shift,baseProfile,bbox,begin,bias,by,calcMode,cap-height,class,clip,clipPathUnits,clip-path,clip-rule,color,color-interpolation,color-interpolation-filters,color-profile,color-rendering,contentScriptType,contentStyleType,crossorigin,cursor,cx,cy,d,decelerate,descent,diffuseConstant,direction,display,divisor,dominant-baseline,dur,dx,dy,edgeMode,elevation,enable-background,end,exponent,fill,fill-opacity,fill-rule,filter,filterRes,filterUnits,flood-color,flood-opacity,font-family,font-size,font-size-adjust,font-stretch,font-style,font-variant,font-weight,format,from,fr,fx,fy,g1,g2,glyph-name,glyph-orientation-horizontal,glyph-orientation-vertical,glyphRef,gradientTransform,gradientUnits,hanging,height,href,hreflang,horiz-adv-x,horiz-origin-x,id,ideographic,image-rendering,in,in2,intercept,k,k1,k2,k3,k4,kernelMatrix,kernelUnitLength,kerning,keyPoints,keySplines,keyTimes,lang,lengthAdjust,letter-spacing,lighting-color,limitingConeAngle,local,marker-end,marker-mid,marker-start,markerHeight,markerUnits,markerWidth,mask,maskContentUnits,maskUnits,mathematical,max,media,method,min,mode,name,numOctaves,offset,opacity,operator,order,orient,orientation,origin,overflow,overline-position,overline-thickness,panose-1,paint-order,path,pathLength,patternContentUnits,patternTransform,patternUnits,ping,pointer-events,points,pointsAtX,pointsAtY,pointsAtZ,preserveAlpha,preserveAspectRatio,primitiveUnits,r,radius,referrerPolicy,refX,refY,rel,rendering-intent,repeatCount,repeatDur,requiredExtensions,requiredFeatures,restart,result,rotate,rx,ry,scale,seed,shape-rendering,slope,spacing,specularConstant,specularExponent,speed,spreadMethod,startOffset,stdDeviation,stemh,stemv,stitchTiles,stop-color,stop-opacity,strikethrough-position,strikethrough-thickness,string,stroke,stroke-dasharray,stroke-dashoffset,stroke-linecap,stroke-linejoin,stroke-miterlimit,stroke-opacity,stroke-width,style,surfaceScale,systemLanguage,tabindex,tableValues,target,targetX,targetY,text-anchor,text-decoration,text-rendering,textLength,to,transform,transform-origin,type,u1,u2,underline-position,underline-thickness,unicode,unicode-bidi,unicode-range,units-per-em,v-alphabetic,v-hanging,v-ideographic,v-mathematical,values,vector-effect,version,vert-adv-y,vert-origin-x,vert-origin-y,viewBox,viewTarget,visibility,width,widths,word-spacing,writing-mode,x,x-height,x1,x2,xChannelSelector,xlink:actuate,xlink:arcrole,xlink:href,xlink:role,xlink:show,xlink:title,xlink:type,xmlns:xlink,xml:base,xml:lang,xml:space,y,y1,y2,yChannelSelector,z,zoomAndPan"),GS=Yt("accent,accentunder,actiontype,align,alignmentscope,altimg,altimg-height,altimg-valign,altimg-width,alttext,bevelled,close,columnsalign,columnlines,columnspan,denomalign,depth,dir,display,displaystyle,encoding,equalcolumns,equalrows,fence,fontstyle,fontweight,form,frame,framespacing,groupalign,height,href,id,indentalign,indentalignfirst,indentalignlast,indentshift,indentshiftfirst,indentshiftlast,indextype,justify,largetop,largeop,lquote,lspace,mathbackground,mathcolor,mathsize,mathvariant,maxsize,minlabelspacing,mode,other,overflow,position,rowalign,rowlines,rowspan,rquote,rspace,scriptlevel,scriptminsize,scriptsizemultiplier,selection,separator,separators,shift,side,src,stackalign,stretchy,subscriptshift,superscriptshift,symmetric,voffset,width,widths,xlink:href,xlink:show,xlink:type,xmlns");function HS(t){if(t==null)return!1;let e=typeof t;return e==="string"||e==="number"||e==="boolean"}var zS=/["'&<>]/;function WS(t){let e=""+t,n=zS.exec(e);if(!n)return e;let i="",r,s,o=0;for(s=n.index;s<e.length;s++){switch(e.charCodeAt(s)){case 34:r="&quot;";break;case 38:r="&amp;";break;case 39:r="&#39;";break;case 60:r="&lt;";break;case 62:r="&gt;";break;default:continue}o!==s&&(i+=e.slice(o,s)),o=s+1,i+=r}return o!==s?i+e.slice(o,s):i}var $S=/^-?>|<!--|-->|--!>|<!-$/g;function XS(t){return t.replace($S,"")}var Sh=/[ !"#$%&'()*+,./:;<=>?@[\\\]^`{|}~]/g;function qS(t,e){return t.replace(Sh,n=>e?n==='"'?'\\\\\\"':`\\\\${n}`:`\\${n}`)}function YS(t,e){if(t.length!==e.length)return!1;let n=!0;for(let i=0;n&&i<t.length;i++)n=Js(t[i],e[i]);return n}function Js(t,e){if(t===e)return!0;let n=Sl(t),i=Sl(e);if(n||i)return n&&i?t.getTime()===e.getTime():!1;if(n=Ur(t),i=Ur(e),n||i)return t===e;if(n=vi(t),i=vi(e),n||i)return n&&i?YS(t,e):!1;if(n=Xn(t),i=Xn(e),n||i){if(!n||!i)return!1;let r=Object.keys(t).length,s=Object.keys(e).length;if(r!==s)return!1;for(let o in t){let a=t.hasOwnProperty(o),l=e.hasOwnProperty(o);if(a&&!l||!a&&l||!Js(t[o],e[o]))return!1}}return String(t)===String(e)}function KS(t,e){return t.findIndex(n=>Js(n,e))}var Th=t=>!!(t&&t.__v_isRef===!0),Ah=t=>An(t)?t:t==null?"":vi(t)||Xn(t)&&(t.toString===Tl||!Fr(t.toString))?Th(t)?Ah(t.value):JSON.stringify(t,Mh,2):String(t),Mh=(t,e)=>Th(e)?Mh(t,e.value):mh(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((n,[i,r],s)=>(n[bl(i,s)+" =>"]=r,n),{})}:gh(e)?{[`Set(${e.size})`]:[...e.values()].map(n=>bl(n))}:Ur(e)?bl(e):Xn(e)&&!vi(e)&&!_h(e)?String(e):e,bl=(t,e="")=>{var n;return Ur(t)?`Symbol(${(n=t.description)!=null?n:e})`:t};ce.EMPTY_ARR=Bb;ce.EMPTY_OBJ=Ub;ce.NO=Vb;ce.NOOP=kb;ce.PatchFlagNames=hS;ce.PatchFlags=fS;ce.ShapeFlags=pS;ce.SlotFlags=mS;ce.camelize=eS;ce.capitalize=Eh;ce.cssVarNameEscapeSymbolsRE=Sh;ce.def=sS;ce.escapeHtml=WS;ce.escapeHtmlComment=XS;ce.extend=zb;ce.genCacheKey=dS;ce.genPropsAccessExp=uS;ce.generateCodeFrame=ES;ce.getEscapedCssVarName=qS;ce.getGlobalThis=lS;ce.hasChanged=iS;ce.hasOwn=Xb;ce.hyphenate=yh;ce.includeBooleanAttr=LS;ce.invokeArrayFns=rS;ce.isArray=vi;ce.isBooleanAttr=NS;ce.isBuiltInDirective=Jb;ce.isDate=Sl;ce.isFunction=Fr;ce.isGloballyAllowed=vh;ce.isGloballyWhitelisted=yS;ce.isHTMLTag=CS;ce.isIntegerKey=jb;ce.isKnownHtmlAttr=kS;ce.isKnownMathMLAttr=GS;ce.isKnownSvgAttr=VS;ce.isMap=mh;ce.isMathMLTag=PS;ce.isModelListener=Hb;ce.isObject=Xn;ce.isOn=Gb;ce.isPlainObject=_h;ce.isPromise=Yb;ce.isRegExp=qb;ce.isRenderableAttrValue=HS;ce.isReservedProp=Zb;ce.isSSRSafeAttrName=US;ce.isSVGTag=IS;ce.isSet=gh;ce.isSpecialBooleanAttr=DS;ce.isString=An;ce.isSymbol=Ur;ce.isVoidTag=OS;ce.looseEqual=Js;ce.looseIndexOf=KS;ce.looseToNumber=oS;ce.makeMap=Yt;ce.normalizeClass=Ml;ce.normalizeProps=TS;ce.normalizeStyle=Al;ce.objectToString=Tl;ce.parseStringStyle=xh;ce.propsToAttrMap=BS;ce.remove=Wb;ce.slotFlagsText=gS;ce.stringifyStyle=SS;ce.toDisplayString=Ah;ce.toHandlerKey=nS;ce.toNumber=aS;ce.toRawType=Kb;ce.toTypeString=xi});var Qs=ge((_2,Rh)=>{"use strict";Rh.exports=wh()});var Yh=ge(xe=>{"use strict";Object.defineProperty(xe,"__esModule",{value:!0});var Ee=Qs(),Tt,io=class{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=Tt,!e&&Tt&&(this.index=(Tt.scopes||(Tt.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,n;if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].pause();for(e=0,n=this.effects.length;e<n;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,n;if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].resume();for(e=0,n=this.effects.length;e<n;e++)this.effects[e].resume()}}run(e){if(this._active){let n=Tt;try{return Tt=this,e()}finally{Tt=n}}}on(){++this._on===1&&(this.prevScope=Tt,Tt=this)}off(){this._on>0&&--this._on===0&&(Tt=this.prevScope,this.prevScope=void 0)}stop(e){if(this._active){this._active=!1;let n,i;for(n=0,i=this.effects.length;n<i;n++)this.effects[n].stop();for(this.effects.length=0,n=0,i=this.cleanups.length;n<i;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,i=this.scopes.length;n<i;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){let r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0}}};function jS(t){return new io(t)}function Ph(){return Tt}function ZS(t,e=!1){Tt&&Tt.cleanups.push(t)}var Ke,JS={ACTIVE:1,1:"ACTIVE",RUNNING:2,2:"RUNNING",TRACKING:4,4:"TRACKING",NOTIFIED:8,8:"NOTIFIED",DIRTY:16,16:"DIRTY",ALLOW_RECURSE:32,32:"ALLOW_RECURSE",PAUSED:64,64:"PAUSED",EVALUATED:128,128:"EVALUATED"},wl=new WeakSet,Si=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Tt&&Tt.active&&Tt.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,wl.has(this)&&(wl.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Dh(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Ch(this),Nh(this);let e=Ke,n=Kt;Ke=this,Kt=!0;try{return this.fn()}finally{Lh(this),Ke=e,Kt=n,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Vl(e);this.deps=this.depsTail=void 0,Ch(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?wl.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Il(this)&&this.run()}get dirty(){return Il(this)}},Oh=0,kr,Vr;function Dh(t,e=!1){if(t.flags|=8,e){t.next=Vr,Vr=t;return}t.next=kr,kr=t}function Bl(){Oh++}function kl(){if(--Oh>0)return;if(Vr){let e=Vr;for(Vr=void 0;e;){let n=e.next;e.next=void 0,e.flags&=-9,e=n}}let t;for(;kr;){let e=kr;for(kr=void 0;e;){let n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){t||(t=i)}e=n}}if(t)throw t}function Nh(t){for(let e=t.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Lh(t){let e,n=t.depsTail,i=n;for(;i;){let r=i.prevDep;i.version===-1?(i===n&&(n=r),Vl(i),QS(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=r}t.deps=e,t.depsTail=n}function Il(t){for(let e=t.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Fh(e.dep.computed)||e.dep.version!==e.version))return!0;return!!t._dirty}function Fh(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===Gr)||(t.globalVersion=Gr,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!Il(t))))return;t.flags|=2;let e=t.dep,n=Ke,i=Kt;Ke=t,Kt=!0;try{Nh(t);let r=t.fn(t._value);(e.version===0||Ee.hasChanged(r,t._value))&&(t.flags|=128,t._value=r,e.version++)}catch(r){throw e.version++,r}finally{Ke=n,Kt=i,Lh(t),t.flags&=-3}}function Vl(t,e=!1){let{dep:n,prevSub:i,nextSub:r}=t;if(i&&(i.nextSub=r,t.prevSub=void 0),r&&(r.prevSub=i,t.nextSub=void 0),n.subs===t&&(n.subs=i,!i&&n.computed)){n.computed.flags&=-5;for(let s=n.computed.deps;s;s=s.nextDep)Vl(s,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function QS(t){let{prevDep:e,nextDep:n}=t;e&&(e.nextDep=n,t.prevDep=void 0),n&&(n.prevDep=e,t.nextDep=void 0)}function eT(t,e){t.effect instanceof Si&&(t=t.effect.fn);let n=new Si(t);e&&Ee.extend(n,e);try{n.run()}catch(r){throw n.stop(),r}let i=n.run.bind(n);return i.effect=n,i}function tT(t){t.effect.stop()}var Kt=!0,Gl=[];function Hl(){Gl.push(Kt),Kt=!1}function nT(){Gl.push(Kt),Kt=!0}function zl(){let t=Gl.pop();Kt=t===void 0?!0:t}function iT(t,e=!1){Ke instanceof Si&&(Ke.cleanup=t)}function Ch(t){let{cleanup:e}=t;if(t.cleanup=void 0,e){let n=Ke;Ke=void 0;try{e()}finally{Ke=n}}}var Gr=0,Pl=class{constructor(e,n){this.sub=e,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},$i=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0}track(e){if(!Ke||!Kt||Ke===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Ke)n=this.activeLink=new Pl(Ke,this),Ke.deps?(n.prevDep=Ke.depsTail,Ke.depsTail.nextDep=n,Ke.depsTail=n):Ke.deps=Ke.depsTail=n,Uh(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){let i=n.nextDep;i.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=i),n.prevDep=Ke.depsTail,n.nextDep=void 0,Ke.depsTail.nextDep=n,Ke.depsTail=n,Ke.deps===n&&(Ke.deps=i)}return n}trigger(e){this.version++,Gr++,this.notify(e)}notify(e){Bl();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{kl()}}};function Uh(t){if(t.dep.sc++,t.sub.flags&4){let e=t.dep.computed;if(e&&!t.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)Uh(i)}let n=t.dep.subs;n!==t&&(t.prevSub=n,n&&(n.nextSub=t)),t.dep.subs=t}}var ro=new WeakMap,Yn=Symbol(""),so=Symbol(""),Xi=Symbol("");function Lt(t,e,n){if(Kt&&Ke){let i=ro.get(t);i||ro.set(t,i=new Map);let r=i.get(n);r||(i.set(n,r=new $i),r.map=i,r.key=n),r.track()}}function Nn(t,e,n,i,r,s){let o=ro.get(t);if(!o){Gr++;return}let a=l=>{l&&l.trigger()};if(Bl(),e==="clear")o.forEach(a);else{let l=Ee.isArray(t),c=l&&Ee.isIntegerKey(n);if(l&&n==="length"){let u=Number(i);o.forEach((d,h)=>{(h==="length"||h===Xi||!Ee.isSymbol(h)&&h>=u)&&a(d)})}else switch((n!==void 0||o.has(void 0))&&a(o.get(n)),c&&a(o.get(Xi)),e){case"add":l?c&&a(o.get("length")):(a(o.get(Yn)),Ee.isMap(t)&&a(o.get(so)));break;case"delete":l||(a(o.get(Yn)),Ee.isMap(t)&&a(o.get(so)));break;case"set":Ee.isMap(t)&&a(o.get(Yn));break}}kl()}function rT(t,e){let n=ro.get(t);return n&&n.get(e)}function bi(t){let e=Xe(t);return e===t?e:(Lt(e,"iterate",Xi),sn(t)?e:e.map(At))}function fo(t){return Lt(t=Xe(t),"iterate",Xi),t}var sT={__proto__:null,[Symbol.iterator](){return Rl(this,Symbol.iterator,At)},concat(...t){return bi(this).concat(...t.map(e=>Ee.isArray(e)?bi(e):e))},entries(){return Rl(this,"entries",t=>(t[1]=At(t[1]),t))},every(t,e){return Dn(this,"every",t,e,void 0,arguments)},filter(t,e){return Dn(this,"filter",t,e,n=>n.map(At),arguments)},find(t,e){return Dn(this,"find",t,e,At,arguments)},findIndex(t,e){return Dn(this,"findIndex",t,e,void 0,arguments)},findLast(t,e){return Dn(this,"findLast",t,e,At,arguments)},findLastIndex(t,e){return Dn(this,"findLastIndex",t,e,void 0,arguments)},forEach(t,e){return Dn(this,"forEach",t,e,void 0,arguments)},includes(...t){return Cl(this,"includes",t)},indexOf(...t){return Cl(this,"indexOf",t)},join(t){return bi(this).join(t)},lastIndexOf(...t){return Cl(this,"lastIndexOf",t)},map(t,e){return Dn(this,"map",t,e,void 0,arguments)},pop(){return Br(this,"pop")},push(...t){return Br(this,"push",t)},reduce(t,...e){return Ih(this,"reduce",t,e)},reduceRight(t,...e){return Ih(this,"reduceRight",t,e)},shift(){return Br(this,"shift")},some(t,e){return Dn(this,"some",t,e,void 0,arguments)},splice(...t){return Br(this,"splice",t)},toReversed(){return bi(this).toReversed()},toSorted(t){return bi(this).toSorted(t)},toSpliced(...t){return bi(this).toSpliced(...t)},unshift(...t){return Br(this,"unshift",t)},values(){return Rl(this,"values",At)}};function Rl(t,e,n){let i=fo(t),r=i[e]();return i!==t&&!sn(t)&&(r._next=r.next,r.next=()=>{let s=r._next();return s.value&&(s.value=n(s.value)),s}),r}var oT=Array.prototype;function Dn(t,e,n,i,r,s){let o=fo(t),a=o!==t&&!sn(t),l=o[e];if(l!==oT[e]){let d=l.apply(t,s);return a?At(d):d}let c=n;o!==t&&(a?c=function(d,h){return n.call(this,At(d),h,t)}:n.length>2&&(c=function(d,h){return n.call(this,d,h,t)}));let u=l.call(o,c,i);return a&&r?r(u):u}function Ih(t,e,n,i){let r=fo(t),s=n;return r!==t&&(sn(t)?n.length>3&&(s=function(o,a,l){return n.call(this,o,a,l,t)}):s=function(o,a,l){return n.call(this,o,At(a),l,t)}),r[e](s,...i)}function Cl(t,e,n){let i=Xe(t);Lt(i,"iterate",Xi);let r=i[e](...n);return(r===-1||r===!1)&&zh(n[0])?(n[0]=Xe(n[0]),i[e](...n)):r}function Br(t,e,n=[]){Hl(),Bl();let i=Xe(t)[e].apply(t,n);return kl(),zl(),i}var aT=Ee.makeMap("__proto__,__v_isRef,__isVue"),Bh=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter(Ee.isSymbol));function lT(t){Ee.isSymbol(t)||(t=String(t));let e=Xe(this);return Lt(e,"has",t),e.hasOwnProperty(t)}var oo=class{constructor(e=!1,n=!1){this._isReadonly=e,this._isShallow=n}get(e,n,i){if(n==="__v_skip")return e.__v_skip;let r=this._isReadonly,s=this._isShallow;if(n==="__v_isReactive")return!r;if(n==="__v_isReadonly")return r;if(n==="__v_isShallow")return s;if(n==="__v_raw")return i===(r?s?Hh:Gh:s?Vh:kh).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;let o=Ee.isArray(e);if(!r){let l;if(o&&(l=sT[n]))return l;if(n==="hasOwnProperty")return lT}let a=Reflect.get(e,n,Ft(e)?e:i);return(Ee.isSymbol(n)?Bh.has(n):aT(n))||(r||Lt(e,"get",n),s)?a:Ft(a)?o&&Ee.isIntegerKey(n)?a:a.value:Ee.isObject(a)?r?$l(a):Wl(a):a}},ao=class extends oo{constructor(e=!1){super(!1,e)}set(e,n,i,r){let s=e[n];if(!this._isShallow){let l=Kn(s);if(!sn(i)&&!Kn(i)&&(s=Xe(s),i=Xe(i)),!Ee.isArray(e)&&Ft(s)&&!Ft(i))return l?!1:(s.value=i,!0)}let o=Ee.isArray(e)&&Ee.isIntegerKey(n)?Number(n)<e.length:Ee.hasOwn(e,n),a=Reflect.set(e,n,i,Ft(e)?e:r);return e===Xe(r)&&(o?Ee.hasChanged(i,s)&&Nn(e,"set",n,i):Nn(e,"add",n,i)),a}deleteProperty(e,n){let i=Ee.hasOwn(e,n);e[n];let r=Reflect.deleteProperty(e,n);return r&&i&&Nn(e,"delete",n,void 0),r}has(e,n){let i=Reflect.has(e,n);return(!Ee.isSymbol(n)||!Bh.has(n))&&Lt(e,"has",n),i}ownKeys(e){return Lt(e,"iterate",Ee.isArray(e)?"length":Yn),Reflect.ownKeys(e)}},lo=class extends oo{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}},cT=new ao,uT=new lo,dT=new ao(!0),fT=new lo(!0),Ol=t=>t,eo=t=>Reflect.getPrototypeOf(t);function hT(t,e,n){return function(...i){let r=this.__v_raw,s=Xe(r),o=Ee.isMap(s),a=t==="entries"||t===Symbol.iterator&&o,l=t==="keys"&&o,c=r[t](...i),u=n?Ol:e?co:At;return!e&&Lt(s,"iterate",l?so:Yn),{next(){let{value:d,done:h}=c.next();return h?{value:d,done:h}:{value:a?[u(d[0]),u(d[1])]:u(d),done:h}},[Symbol.iterator](){return this}}}}function to(t){return function(...e){return t==="delete"?!1:t==="clear"?void 0:this}}function pT(t,e){let n={get(r){let s=this.__v_raw,o=Xe(s),a=Xe(r);t||(Ee.hasChanged(r,a)&&Lt(o,"get",r),Lt(o,"get",a));let{has:l}=eo(o),c=e?Ol:t?co:At;if(l.call(o,r))return c(s.get(r));if(l.call(o,a))return c(s.get(a));s!==o&&s.get(r)},get size(){let r=this.__v_raw;return!t&&Lt(Xe(r),"iterate",Yn),Reflect.get(r,"size",r)},has(r){let s=this.__v_raw,o=Xe(s),a=Xe(r);return t||(Ee.hasChanged(r,a)&&Lt(o,"has",r),Lt(o,"has",a)),r===a?s.has(r):s.has(r)||s.has(a)},forEach(r,s){let o=this,a=o.__v_raw,l=Xe(a),c=e?Ol:t?co:At;return!t&&Lt(l,"iterate",Yn),a.forEach((u,d)=>r.call(s,c(u),c(d),o))}};return Ee.extend(n,t?{add:to("add"),set:to("set"),delete:to("delete"),clear:to("clear")}:{add(r){!e&&!sn(r)&&!Kn(r)&&(r=Xe(r));let s=Xe(this);return eo(s).has.call(s,r)||(s.add(r),Nn(s,"add",r,r)),this},set(r,s){!e&&!sn(s)&&!Kn(s)&&(s=Xe(s));let o=Xe(this),{has:a,get:l}=eo(o),c=a.call(o,r);c||(r=Xe(r),c=a.call(o,r));let u=l.call(o,r);return o.set(r,s),c?Ee.hasChanged(s,u)&&Nn(o,"set",r,s):Nn(o,"add",r,s),this},delete(r){let s=Xe(this),{has:o,get:a}=eo(s),l=o.call(s,r);l||(r=Xe(r),l=o.call(s,r)),a&&a.call(s,r);let c=s.delete(r);return l&&Nn(s,"delete",r,void 0),c},clear(){let r=Xe(this),s=r.size!==0,o=r.clear();return s&&Nn(r,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(r=>{n[r]=hT(r,t,e)}),n}function ho(t,e){let n=pT(t,e);return(i,r,s)=>r==="__v_isReactive"?!t:r==="__v_isReadonly"?t:r==="__v_raw"?i:Reflect.get(Ee.hasOwn(n,r)&&r in i?n:i,r,s)}var mT={get:ho(!1,!1)},gT={get:ho(!1,!0)},_T={get:ho(!0,!1)},yT={get:ho(!0,!0)},kh=new WeakMap,Vh=new WeakMap,Gh=new WeakMap,Hh=new WeakMap;function ET(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function vT(t){return t.__v_skip||!Object.isExtensible(t)?0:ET(Ee.toRawType(t))}function Wl(t){return Kn(t)?t:po(t,!1,cT,mT,kh)}function xT(t){return po(t,!1,dT,gT,Vh)}function $l(t){return po(t,!0,uT,_T,Gh)}function bT(t){return po(t,!0,fT,yT,Hh)}function po(t,e,n,i,r){if(!Ee.isObject(t)||t.__v_raw&&!(e&&t.__v_isReactive))return t;let s=vT(t);if(s===0)return t;let o=r.get(t);if(o)return o;let a=new Proxy(t,s===2?i:n);return r.set(t,a),a}function Wi(t){return Kn(t)?Wi(t.__v_raw):!!(t&&t.__v_isReactive)}function Kn(t){return!!(t&&t.__v_isReadonly)}function sn(t){return!!(t&&t.__v_isShallow)}function zh(t){return t?!!t.__v_raw:!1}function Xe(t){let e=t&&t.__v_raw;return e?Xe(e):t}function ST(t){return!Ee.hasOwn(t,"__v_skip")&&Object.isExtensible(t)&&Ee.def(t,"__v_skip",!0),t}var At=t=>Ee.isObject(t)?Wl(t):t,co=t=>Ee.isObject(t)?$l(t):t;function Ft(t){return t?t.__v_isRef===!0:!1}function Wh(t){return $h(t,!1)}function TT(t){return $h(t,!0)}function $h(t,e){return Ft(t)?t:new Dl(t,e)}var Dl=class{constructor(e,n){this.dep=new $i,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?e:Xe(e),this._value=n?e:At(e),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(e){let n=this._rawValue,i=this.__v_isShallow||sn(e)||Kn(e);e=i?e:Xe(e),Ee.hasChanged(e,n)&&(this._rawValue=e,this._value=i?e:At(e),this.dep.trigger())}};function AT(t){t.dep&&t.dep.trigger()}function Xl(t){return Ft(t)?t.value:t}function MT(t){return Ee.isFunction(t)?t():Xl(t)}var wT={get:(t,e,n)=>e==="__v_raw"?t:Xl(Reflect.get(t,e,n)),set:(t,e,n,i)=>{let r=t[e];return Ft(r)&&!Ft(n)?(r.value=n,!0):Reflect.set(t,e,n,i)}};function RT(t){return Wi(t)?t:new Proxy(t,wT)}var Nl=class{constructor(e){this.__v_isRef=!0,this._value=void 0;let n=this.dep=new $i,{get:i,set:r}=e(n.track.bind(n),n.trigger.bind(n));this._get=i,this._set=r}get value(){return this._value=this._get()}set value(e){this._set(e)}};function CT(t){return new Nl(t)}function IT(t){let e=Ee.isArray(t)?new Array(t.length):{};for(let n in t)e[n]=Xh(t,n);return e}var Ll=class{constructor(e,n,i){this._object=e,this._key=n,this._defaultValue=i,this.__v_isRef=!0,this._value=void 0}get value(){let e=this._object[this._key];return this._value=e===void 0?this._defaultValue:e}set value(e){this._object[this._key]=e}get dep(){return rT(Xe(this._object),this._key)}},Fl=class{constructor(e){this._getter=e,this.__v_isRef=!0,this.__v_isReadonly=!0,this._value=void 0}get value(){return this._value=this._getter()}};function PT(t,e,n){return Ft(t)?t:Ee.isFunction(t)?new Fl(t):Ee.isObject(t)&&arguments.length>1?Xh(t,e,n):Wh(t)}function Xh(t,e,n){let i=t[e];return Ft(i)?i:new Ll(t,e,n)}var Ul=class{constructor(e,n,i){this.fn=e,this.setter=n,this._value=void 0,this.dep=new $i(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Gr-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&Ke!==this)return Dh(this,!0),!0}get value(){let e=this.dep.track();return Fh(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}};function OT(t,e,n=!1){let i,r;return Ee.isFunction(t)?i=t:(i=t.get,r=t.set),new Ul(i,r,n)}var DT={GET:"get",HAS:"has",ITERATE:"iterate"},NT={SET:"set",ADD:"add",DELETE:"delete",CLEAR:"clear"},LT={SKIP:"__v_skip",IS_REACTIVE:"__v_isReactive",IS_READONLY:"__v_isReadonly",IS_SHALLOW:"__v_isShallow",RAW:"__v_raw",IS_REF:"__v_isRef"},FT={WATCH_GETTER:2,2:"WATCH_GETTER",WATCH_CALLBACK:3,3:"WATCH_CALLBACK",WATCH_CLEANUP:4,4:"WATCH_CLEANUP"},no={},uo=new WeakMap,qn;function UT(){return qn}function qh(t,e=!1,n=qn){if(n){let i=uo.get(n);i||uo.set(n,i=[]),i.push(t)}}function BT(t,e,n=Ee.EMPTY_OBJ){let{immediate:i,deep:r,once:s,scheduler:o,augmentJob:a,call:l}=n,c=b=>r?b:sn(b)||r===!1||r===0?Ln(b,1):Ln(b),u,d,h,f,p=!1,g=!1;if(Ft(t)?(d=()=>t.value,p=sn(t)):Wi(t)?(d=()=>c(t),p=!0):Ee.isArray(t)?(g=!0,p=t.some(b=>Wi(b)||sn(b)),d=()=>t.map(b=>{if(Ft(b))return b.value;if(Wi(b))return c(b);if(Ee.isFunction(b))return l?l(b,2):b()})):Ee.isFunction(t)?e?d=l?()=>l(t,2):t:d=()=>{if(h){Hl();try{h()}finally{zl()}}let b=qn;qn=u;try{return l?l(t,3,[f]):t(f)}finally{qn=b}}:d=Ee.NOOP,e&&r){let b=d,w=r===!0?1/0:r;d=()=>Ln(b(),w)}let S=Ph(),v=()=>{u.stop(),S&&S.active&&Ee.remove(S.effects,u)};if(s&&e){let b=e;e=(...w)=>{b(...w),v()}}let M=g?new Array(t.length).fill(no):no,_=b=>{if(!(!(u.flags&1)||!u.dirty&&!b))if(e){let w=u.run();if(r||p||(g?w.some((U,H)=>Ee.hasChanged(U,M[H])):Ee.hasChanged(w,M))){h&&h();let U=qn;qn=u;try{let H=[w,M===no?void 0:g&&M[0]===no?[]:M,f];M=w,l?l(e,3,H):e(...H)}finally{qn=U}}}else u.run()};return a&&a(_),u=new Si(d),u.scheduler=o?()=>o(_,!1):_,f=b=>qh(b,!1,u),h=u.onStop=()=>{let b=uo.get(u);if(b){if(l)l(b,4);else for(let w of b)w();uo.delete(u)}},e?i?_(!0):M=u.run():o?o(_.bind(null,!0),!0):u.run(),v.pause=u.pause.bind(u),v.resume=u.resume.bind(u),v.stop=v,v}function Ln(t,e=1/0,n){if(e<=0||!Ee.isObject(t)||t.__v_skip||(n=n||new Set,n.has(t)))return t;if(n.add(t),e--,Ft(t))Ln(t.value,e,n);else if(Ee.isArray(t))for(let i=0;i<t.length;i++)Ln(t[i],e,n);else if(Ee.isSet(t)||Ee.isMap(t))t.forEach(i=>{Ln(i,e,n)});else if(Ee.isPlainObject(t)){for(let i in t)Ln(t[i],e,n);for(let i of Object.getOwnPropertySymbols(t))Object.prototype.propertyIsEnumerable.call(t,i)&&Ln(t[i],e,n)}return t}xe.ARRAY_ITERATE_KEY=Xi;xe.EffectFlags=JS;xe.EffectScope=io;xe.ITERATE_KEY=Yn;xe.MAP_KEY_ITERATE_KEY=so;xe.ReactiveEffect=Si;xe.ReactiveFlags=LT;xe.TrackOpTypes=DT;xe.TriggerOpTypes=NT;xe.WatchErrorCodes=FT;xe.computed=OT;xe.customRef=CT;xe.effect=eT;xe.effectScope=jS;xe.enableTracking=nT;xe.getCurrentScope=Ph;xe.getCurrentWatcher=UT;xe.isProxy=zh;xe.isReactive=Wi;xe.isReadonly=Kn;xe.isRef=Ft;xe.isShallow=sn;xe.markRaw=ST;xe.onEffectCleanup=iT;xe.onScopeDispose=ZS;xe.onWatcherCleanup=qh;xe.pauseTracking=Hl;xe.proxyRefs=RT;xe.reactive=Wl;xe.reactiveReadArray=bi;xe.readonly=$l;xe.ref=Wh;xe.resetTracking=zl;xe.shallowReactive=xT;xe.shallowReadArray=fo;xe.shallowReadonly=bT;xe.shallowRef=TT;xe.stop=tT;xe.toRaw=Xe;xe.toReactive=At;xe.toReadonly=co;xe.toRef=PT;xe.toRefs=IT;xe.toValue=MT;xe.track=Lt;xe.traverse=Ln;xe.trigger=Nn;xe.triggerRef=AT;xe.unref=Xl;xe.watch=BT});var jh=ge((E2,Kh)=>{"use strict";Kh.exports=Yh()});var _m=ge(G=>{"use strict";Object.defineProperty(G,"__esModule",{value:!0});var ie=jh(),y=Qs();function kT(t){}function VT(){}function GT(t,e){}var HT={SETUP_FUNCTION:0,0:"SETUP_FUNCTION",RENDER_FUNCTION:1,1:"RENDER_FUNCTION",NATIVE_EVENT_HANDLER:5,5:"NATIVE_EVENT_HANDLER",COMPONENT_EVENT_HANDLER:6,6:"COMPONENT_EVENT_HANDLER",VNODE_HOOK:7,7:"VNODE_HOOK",DIRECTIVE_HOOK:8,8:"DIRECTIVE_HOOK",TRANSITION_HOOK:9,9:"TRANSITION_HOOK",APP_ERROR_HANDLER:10,10:"APP_ERROR_HANDLER",APP_WARN_HANDLER:11,11:"APP_WARN_HANDLER",FUNCTION_REF:12,12:"FUNCTION_REF",ASYNC_COMPONENT_LOADER:13,13:"ASYNC_COMPONENT_LOADER",SCHEDULER:14,14:"SCHEDULER",COMPONENT_UPDATE:15,15:"COMPONENT_UPDATE",APP_UNMOUNT_CLEANUP:16,16:"APP_UNMOUNT_CLEANUP"},zT={sp:"serverPrefetch hook",bc:"beforeCreate hook",c:"created hook",bm:"beforeMount hook",m:"mounted hook",bu:"beforeUpdate hook",u:"updated",bum:"beforeUnmount hook",um:"unmounted hook",a:"activated hook",da:"deactivated hook",ec:"errorCaptured hook",rtc:"renderTracked hook",rtg:"renderTriggered hook",0:"setup function",1:"render function",2:"watcher getter",3:"watcher callback",4:"watcher cleanup function",5:"native event handler",6:"component event handler",7:"vnode hook",8:"directive hook",9:"transition hook",10:"app errorHandler",11:"app warnHandler",12:"ref function",13:"async component loader",14:"scheduler flush",15:"component update",16:"app unmount cleanup function"};function er(t,e,n,i){try{return i?t(...i):t()}catch(r){Ci(r,e,n)}}function mn(t,e,n,i){if(y.isFunction(t)){let r=er(t,e,n,i);return r&&y.isPromise(r)&&r.catch(s=>{Ci(s,e,n)}),r}if(y.isArray(t)){let r=[];for(let s=0;s<t.length;s++)r.push(mn(t[s],e,n,i));return r}}function Ci(t,e,n,i=!0){let r=e?e.vnode:null,{errorHandler:s,throwUnhandledErrorInProduction:o}=e&&e.appContext.config||y.EMPTY_OBJ;if(e){let a=e.parent,l=e.proxy,c=`https://vuejs.org/error-reference/#runtime-${n}`;for(;a;){let u=a.ec;if(u){for(let d=0;d<u.length;d++)if(u[d](t,l,c)===!1)return}a=a.parent}if(s){ie.pauseTracking(),er(s,null,10,[t,l,c]),ie.resetTracking();return}}WT(t,n,r,i,o)}function WT(t,e,n,i=!0,r=!1){if(r)throw t;console.error(t)}var Bt=[],Mn=-1,ji=[],jn=null,Yi=0,dp=Promise.resolve(),So=null;function fp(t){let e=So||dp;return t?e.then(this?t.bind(this):t):e}function $T(t){let e=Mn+1,n=Bt.length;for(;e<n;){let i=e+n>>>1,r=Bt[i],s=Kr(r);s<t||s===t&&r.flags&2?e=i+1:n=i}return e}function dc(t){if(!(t.flags&1)){let e=Kr(t),n=Bt[Bt.length-1];!n||!(t.flags&2)&&e>=Kr(n)?Bt.push(t):Bt.splice($T(e),0,t),t.flags|=1,hp()}}function hp(){So||(So=dp.then(pp))}function To(t){y.isArray(t)?ji.push(...t):jn&&t.id===-1?jn.splice(Yi+1,0,t):t.flags&1||(ji.push(t),t.flags|=1),hp()}function Zh(t,e,n=Mn+1){for(;n<Bt.length;n++){let i=Bt[n];if(i&&i.flags&2){if(t&&i.id!==t.uid)continue;Bt.splice(n,1),n--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function Ao(t){if(ji.length){let e=[...new Set(ji)].sort((n,i)=>Kr(n)-Kr(i));if(ji.length=0,jn){jn.push(...e);return}for(jn=e,Yi=0;Yi<jn.length;Yi++){let n=jn[Yi];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}jn=null,Yi=0}}var Kr=t=>t.id==null?t.flags&2?-1:1/0:t.id;function pp(t){try{for(Mn=0;Mn<Bt.length;Mn++){let e=Bt[Mn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),er(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Mn<Bt.length;Mn++){let e=Bt[Mn];e&&(e.flags&=-2)}Mn=-1,Bt.length=0,Ao(),So=null,(Bt.length||ji.length)&&pp()}}var _t=null,Do=null;function jr(t){let e=_t;return _t=t,Do=t&&t.type.__scopeId||null,e}function XT(t){Do=t}function qT(){Do=null}var YT=t=>fc;function fc(t,e=_t,n){if(!e||t._n)return t;let i=(...r)=>{i._d&&sc(-1);let s=jr(e),o;try{o=t(...r)}finally{jr(s),i._d&&sc(1)}return o};return i._n=!0,i._c=!0,i._d=!0,i}function KT(t,e){if(_t===null)return t;let n=is(_t),i=t.dirs||(t.dirs=[]);for(let r=0;r<e.length;r++){let[s,o,a,l=y.EMPTY_OBJ]=e[r];s&&(y.isFunction(s)&&(s={mounted:s,updated:s}),s.deep&&ie.traverse(o),i.push({dir:s,instance:n,value:o,oldValue:void 0,arg:a,modifiers:l}))}return t}function wn(t,e,n,i){let r=t.dirs,s=e&&e.dirs;for(let o=0;o<r.length;o++){let a=r[o];s&&(a.oldValue=s[o].value);let l=a.dir[i];l&&(ie.pauseTracking(),mn(l,n,8,[t.el,a,t,e]),ie.resetTracking())}}var mp=Symbol("_vte"),gp=t=>t.__isTeleport,Wr=t=>t&&(t.disabled||t.disabled===""),Jh=t=>t&&(t.defer||t.defer===""),Qh=t=>typeof SVGElement<"u"&&t instanceof SVGElement,ep=t=>typeof MathMLElement=="function"&&t instanceof MathMLElement,Jl=(t,e)=>{let n=t&&t.to;return y.isString(n)?e?e(n):null:n},_p={name:"Teleport",__isTeleport:!0,process(t,e,n,i,r,s,o,a,l,c){let{mc:u,pc:d,pbc:h,o:{insert:f,querySelector:p,createText:g,createComment:S}}=c,v=Wr(e.props),{shapeFlag:M,children:_,dynamicChildren:b}=e;if(t==null){let w=e.el=g(""),U=e.anchor=g("");f(w,n,i),f(U,n,i);let H=(F,R)=>{M&16&&(r&&r.isCE&&(r.ce._teleportTarget=F),u(_,F,R,r,s,o,a,l))},$=()=>{let F=e.target=Jl(e.props,p),R=yp(F,e,g,f);F&&(o!=="svg"&&Qh(F)?o="svg":o!=="mathml"&&ep(F)&&(o="mathml"),v||(H(F,R),vo(e,!1)))};v&&(H(n,U),vo(e,!0)),Jh(e.props)?(e.el.__isMounted=!1,mt(()=>{$(),delete e.el.__isMounted},s)):$()}else{if(Jh(e.props)&&t.el.__isMounted===!1){mt(()=>{_p.process(t,e,n,i,r,s,o,a,l,c)},s);return}e.el=t.el,e.targetStart=t.targetStart;let w=e.anchor=t.anchor,U=e.target=t.target,H=e.targetAnchor=t.targetAnchor,$=Wr(t.props),F=$?n:U,R=$?w:H;if(o==="svg"||Qh(U)?o="svg":(o==="mathml"||ep(U))&&(o="mathml"),b?(h(t.dynamicChildren,b,F,r,s,o,a),Sc(t,e,!0)):l||d(t,e,F,R,r,s,o,a,!1),v)$?e.props&&t.props&&e.props.to!==t.props.to&&(e.props.to=t.props.to):mo(e,n,w,c,1);else if((e.props&&e.props.to)!==(t.props&&t.props.to)){let I=e.target=Jl(e.props,p);I&&mo(e,I,null,c,0)}else $&&mo(e,U,H,c,1);vo(e,v)}},remove(t,e,n,{um:i,o:{remove:r}},s){let{shapeFlag:o,children:a,anchor:l,targetStart:c,targetAnchor:u,target:d,props:h}=t;if(d&&(r(c),r(u)),s&&r(l),o&16){let f=s||!Wr(h);for(let p=0;p<a.length;p++){let g=a[p];i(g,e,n,f,!!g.dynamicChildren)}}},move:mo,hydrate:jT};function mo(t,e,n,{o:{insert:i},m:r},s=2){s===0&&i(t.targetAnchor,e,n);let{el:o,anchor:a,shapeFlag:l,children:c,props:u}=t,d=s===2;if(d&&i(o,e,n),(!d||Wr(u))&&l&16)for(let h=0;h<c.length;h++)r(c[h],e,n,2);d&&i(a,e,n)}function jT(t,e,n,i,r,s,{o:{nextSibling:o,parentNode:a,querySelector:l,insert:c,createText:u}},d){let h=e.target=Jl(e.props,l);if(h){let f=Wr(e.props),p=h._lpa||h.firstChild;if(e.shapeFlag&16)if(f)e.anchor=d(o(t),e,a(t),n,i,r,s),e.targetStart=p,e.targetAnchor=p&&o(p);else{e.anchor=o(t);let g=p;for(;g;){if(g&&g.nodeType===8){if(g.data==="teleport start anchor")e.targetStart=g;else if(g.data==="teleport anchor"){e.targetAnchor=g,h._lpa=e.targetAnchor&&o(e.targetAnchor);break}}g=o(g)}e.targetAnchor||yp(h,e,u,c),d(p&&o(p),e,h,n,i,r,s)}vo(e,f)}return e.anchor&&o(e.anchor)}var ZT=_p;function vo(t,e){let n=t.ctx;if(n&&n.ut){let i,r;for(e?(i=t.el,r=t.anchor):(i=t.targetStart,r=t.targetAnchor);i&&i!==r;)i.nodeType===1&&i.setAttribute("data-v-owner",n.uid),i=i.nextSibling;n.ut()}}function yp(t,e,n,i){let r=e.targetStart=n(""),s=e.targetAnchor=n("");return r[mp]=s,t&&(i(r,t),i(s,t)),s}var Zn=Symbol("_leaveCb"),go=Symbol("_enterCb");function Ep(){let t={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Lo(()=>{t.isMounted=!0}),Fo(()=>{t.isUnmounting=!0}),t}var on=[Function,Array],vp={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:on,onEnter:on,onAfterEnter:on,onEnterCancelled:on,onBeforeLeave:on,onLeave:on,onAfterLeave:on,onLeaveCancelled:on,onBeforeAppear:on,onAppear:on,onAfterAppear:on,onAppearCancelled:on},xp=t=>{let e=t.subTree;return e.component?xp(e.component):e},JT={name:"BaseTransition",props:vp,setup(t,{slots:e}){let n=ti(),i=Ep();return()=>{let r=e.default&&hc(e.default(),!0);if(!r||!r.length)return;let s=bp(r),o=ie.toRaw(t),{mode:a}=o;if(i.isLeaving)return ql(s);let l=tp(s);if(!l)return ql(s);let c=Mo(l,o,i,n,d=>c=d);l.type!==ht&&Mi(l,c);let u=n.subTree&&tp(n.subTree);if(u&&u.type!==ht&&!pn(l,u)&&xp(n).type!==ht){let d=Mo(u,o,i,n);if(Mi(u,d),a==="out-in"&&l.type!==ht)return i.isLeaving=!0,d.afterLeave=()=>{i.isLeaving=!1,n.job.flags&8||n.update(),delete d.afterLeave,u=void 0},ql(s);a==="in-out"&&l.type!==ht?d.delayLeave=(h,f,p)=>{let g=Sp(i,u);g[String(u.key)]=u,h[Zn]=()=>{f(),h[Zn]=void 0,delete c.delayedLeave,u=void 0},c.delayedLeave=()=>{p(),delete c.delayedLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return s}}};function bp(t){let e=t[0];if(t.length>1){for(let n of t)if(n.type!==ht){e=n;break}}return e}var QT=JT;function Sp(t,e){let{leavingVNodes:n}=t,i=n.get(e.type);return i||(i=Object.create(null),n.set(e.type,i)),i}function Mo(t,e,n,i,r){let{appear:s,mode:o,persisted:a=!1,onBeforeEnter:l,onEnter:c,onAfterEnter:u,onEnterCancelled:d,onBeforeLeave:h,onLeave:f,onAfterLeave:p,onLeaveCancelled:g,onBeforeAppear:S,onAppear:v,onAfterAppear:M,onAppearCancelled:_}=e,b=String(t.key),w=Sp(n,t),U=(F,R)=>{F&&mn(F,i,9,R)},H=(F,R)=>{let I=R[1];U(F,R),y.isArray(F)?F.every(m=>m.length<=1)&&I():F.length<=1&&I()},$={mode:o,persisted:a,beforeEnter(F){let R=l;if(!n.isMounted)if(s)R=S||l;else return;F[Zn]&&F[Zn](!0);let I=w[b];I&&pn(t,I)&&I.el[Zn]&&I.el[Zn](),U(R,[F])},enter(F){let R=c,I=u,m=d;if(!n.isMounted)if(s)R=v||c,I=M||u,m=_||d;else return;let E=!1,O=F[go]=z=>{E||(E=!0,z?U(m,[F]):U(I,[F]),$.delayedLeave&&$.delayedLeave(),F[go]=void 0)};R?H(R,[F,O]):O()},leave(F,R){let I=String(t.key);if(F[go]&&F[go](!0),n.isUnmounting)return R();U(h,[F]);let m=!1,E=F[Zn]=O=>{m||(m=!0,R(),O?U(g,[F]):U(p,[F]),F[Zn]=void 0,w[I]===t&&delete w[I])};w[I]=t,f?H(f,[F,E]):E()},clone(F){let R=Mo(F,e,n,i,r);return r&&r(R),R}};return $}function ql(t){if(ts(t))return t=Rn(t),t.children=null,t}function tp(t){if(!ts(t))return gp(t.type)&&t.children?bp(t.children):t;if(t.component)return t.component.subTree;let{shapeFlag:e,children:n}=t;if(n){if(e&16)return n[0];if(e&32&&y.isFunction(n.default))return n.default()}}function Mi(t,e){t.shapeFlag&6&&t.component?(t.transition=e,Mi(t.component.subTree,e)):t.shapeFlag&128?(t.ssContent.transition=e.clone(t.ssContent),t.ssFallback.transition=e.clone(t.ssFallback)):t.transition=e}function hc(t,e=!1,n){let i=[],r=0;for(let s=0;s<t.length;s++){let o=t[s],a=n==null?o.key:String(n)+String(o.key!=null?o.key:s);o.type===Mt?(o.patchFlag&128&&r++,i=i.concat(hc(o.children,e,a))):(e||o.type!==ht)&&i.push(a!=null?Rn(o,{key:a}):o)}if(r>1)for(let s=0;s<i.length;s++)i[s].patchFlag=-2;return i}function Tp(t,e){return y.isFunction(t)?y.extend({name:t.name},e,{setup:t}):t}function eA(){let t=ti();return t?(t.appContext.config.idPrefix||"v")+"-"+t.ids[0]+t.ids[1]++:""}function pc(t){t.ids=[t.ids[0]+t.ids[2]+++"-",0,0]}function tA(t){let e=ti(),n=ie.shallowRef(null);if(e){let r=e.refs===y.EMPTY_OBJ?e.refs={}:e.refs;Object.defineProperty(r,t,{enumerable:!0,get:()=>n.value,set:s=>n.value=s})}return n}function Zr(t,e,n,i,r=!1){if(y.isArray(t)){t.forEach((p,g)=>Zr(p,e&&(y.isArray(e)?e[g]:e),n,i,r));return}if(Qn(i)&&!r){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Zr(t,e,n,i.component.subTree);return}let s=i.shapeFlag&4?is(i.component):i.el,o=r?null:s,{i:a,r:l}=t,c=e&&e.r,u=a.refs===y.EMPTY_OBJ?a.refs={}:a.refs,d=a.setupState,h=ie.toRaw(d),f=d===y.EMPTY_OBJ?()=>!1:p=>y.hasOwn(h,p);if(c!=null&&c!==l&&(y.isString(c)?(u[c]=null,f(c)&&(d[c]=null)):ie.isRef(c)&&(c.value=null)),y.isFunction(l))er(l,a,12,[o,u]);else{let p=y.isString(l),g=ie.isRef(l);if(p||g){let S=()=>{if(t.f){let v=p?f(l)?d[l]:u[l]:l.value;r?y.isArray(v)&&y.remove(v,s):y.isArray(v)?v.includes(s)||v.push(s):p?(u[l]=[s],f(l)&&(d[l]=u[l])):(l.value=[s],t.k&&(u[t.k]=l.value))}else p?(u[l]=o,f(l)&&(d[l]=o)):g&&(l.value=o,t.k&&(u[t.k]=o))};o?(S.id=-1,mt(S,n)):S()}}}var np=!1,qi=()=>{np||(console.error("Hydration completed but contains mismatches."),np=!0)},nA=t=>t.namespaceURI.includes("svg")&&t.tagName!=="foreignObject",iA=t=>t.namespaceURI.includes("MathML"),_o=t=>{if(t.nodeType===1){if(nA(t))return"svg";if(iA(t))return"mathml"}},Ki=t=>t.nodeType===8;function rA(t){let{mt:e,p:n,o:{patchProp:i,createText:r,nextSibling:s,parentNode:o,remove:a,insert:l,createComment:c}}=t,u=(_,b)=>{if(!b.hasChildNodes()){n(null,_,b),Ao(),b._vnode=_;return}d(b.firstChild,_,null,null,null),Ao(),b._vnode=_},d=(_,b,w,U,H,$=!1)=>{$=$||!!b.dynamicChildren;let F=Ki(_)&&_.data==="[",R=()=>g(_,b,w,U,H,F),{type:I,ref:m,shapeFlag:E,patchFlag:O}=b,z=_.nodeType;b.el=_,O===-2&&($=!1,b.dynamicChildren=null);let P=null;switch(I){case ei:z!==3?b.children===""?(l(b.el=r(""),o(_),_),P=_):P=R():(_.data!==b.children&&(qi(),_.data=b.children),P=s(_));break;case ht:M(_)?(P=s(_),v(b.el=_.content.firstChild,_,w)):z!==8||F?P=R():P=s(_);break;case Ji:if(F&&(_=s(_),z=_.nodeType),z===1||z===3){P=_;let A=!b.children.length;for(let D=0;D<b.staticCount;D++)A&&(b.children+=P.nodeType===1?P.outerHTML:P.data),D===b.staticCount-1&&(b.anchor=P),P=s(P);return F?s(P):P}else R();break;case Mt:F?P=p(_,b,w,U,H,$):P=R();break;default:if(E&1)(z!==1||b.type.toLowerCase()!==_.tagName.toLowerCase())&&!M(_)?P=R():P=h(_,b,w,U,H,$);else if(E&6){b.slotScopeIds=H;let A=o(_);if(F?P=S(_):Ki(_)&&_.data==="teleport start"?P=S(_,_.data,"teleport end"):P=s(_),e(b,A,null,w,U,_o(A),$),Qn(b)&&!b.type.__asyncResolved){let D;F?(D=ut(Mt),D.anchor=P?P.previousSibling:A.lastChild):D=_.nodeType===3?Ac(""):ut("div"),D.el=_,b.component.subTree=D}}else E&64?z!==8?P=R():P=b.type.hydrate(_,b,w,U,H,$,t,f):E&128&&(P=b.type.hydrate(_,b,w,U,_o(o(_)),H,$,t,d))}return m!=null&&Zr(m,null,U,b),P},h=(_,b,w,U,H,$)=>{$=$||!!b.dynamicChildren;let{type:F,props:R,patchFlag:I,shapeFlag:m,dirs:E,transition:O}=b,z=F==="input"||F==="option";if(z||I!==-1){E&&wn(b,null,w,"created");let P=!1;if(M(_)){P=Yp(null,O)&&w&&w.vnode.props&&w.vnode.props.appear;let D=_.content.firstChild;if(P){let C=D.getAttribute("class");C&&(D.$cls=C),O.beforeEnter(D)}v(D,_,w),b.el=_=D}if(m&16&&!(R&&(R.innerHTML||R.textContent))){let D=f(_.firstChild,b,_,w,U,H,$);for(;D;){yo(_,1)||qi();let C=D;D=D.nextSibling,a(C)}}else if(m&8){let D=b.children;D[0]===`
`&&(_.tagName==="PRE"||_.tagName==="TEXTAREA")&&(D=D.slice(1)),_.textContent!==D&&(yo(_,0)||qi(),_.textContent=b.children)}if(R){if(z||!$||I&48){let D=_.tagName.includes("-");for(let C in R)(z&&(C.endsWith("value")||C==="indeterminate")||y.isOn(C)&&!y.isReservedProp(C)||C[0]==="."||D)&&i(_,C,null,R[C],void 0,w)}else if(R.onClick)i(_,"onClick",null,R.onClick,void 0,w);else if(I&4&&ie.isReactive(R.style))for(let D in R.style)R.style[D]}let A;(A=R&&R.onVnodeBeforeMount)&&Gt(A,w,b),E&&wn(b,null,w,"beforeMount"),((A=R&&R.onVnodeMounted)||E||P)&&im(()=>{A&&Gt(A,w,b),P&&O.enter(_),E&&wn(b,null,w,"mounted")},U)}return _.nextSibling},f=(_,b,w,U,H,$,F)=>{F=F||!!b.dynamicChildren;let R=b.children,I=R.length;for(let m=0;m<I;m++){let E=F?R[m]:R[m]=Ht(R[m]),O=E.type===ei;_?(O&&!F&&m+1<I&&Ht(R[m+1]).type===ei&&(l(r(_.data.slice(E.children.length)),w,s(_)),_.data=E.children),_=d(_,E,U,H,$,F)):O&&!E.children?l(E.el=r(""),w):(yo(w,1)||qi(),n(null,E,w,null,U,H,_o(w),$))}return _},p=(_,b,w,U,H,$)=>{let{slotScopeIds:F}=b;F&&(H=H?H.concat(F):F);let R=o(_),I=f(s(_),b,R,w,U,H,$);return I&&Ki(I)&&I.data==="]"?s(b.anchor=I):(qi(),l(b.anchor=c("]"),R,I),I)},g=(_,b,w,U,H,$)=>{if(yo(_.parentElement,1)||qi(),b.el=null,$){let I=S(_);for(;;){let m=s(_);if(m&&m!==I)a(m);else break}}let F=s(_),R=o(_);return a(_),n(null,b,R,F,w,U,_o(R),H),w&&(w.vnode.el=b.el,Bo(w,b.el)),F},S=(_,b="[",w="]")=>{let U=0;for(;_;)if(_=s(_),_&&Ki(_)&&(_.data===b&&U++,_.data===w)){if(U===0)return s(_);U--}return _},v=(_,b,w)=>{let U=b.parentNode;U&&U.replaceChild(_,b);let H=w;for(;H;)H.vnode.el===b&&(H.vnode.el=H.subTree.el=_),H=H.parent},M=_=>_.nodeType===1&&_.tagName==="TEMPLATE";return[u,d]}var ip="data-allow-mismatch",sA={0:"text",1:"children",2:"class",3:"style",4:"attribute"};function yo(t,e){if(e===0||e===1)for(;t&&!t.hasAttribute(ip);)t=t.parentElement;let n=t&&t.getAttribute(ip);if(n==null)return!1;if(n==="")return!0;{let i=n.split(",");return e===0&&i.includes("children")?!0:n.split(",").includes(sA[e])}}var oA=y.getGlobalThis().requestIdleCallback||(t=>setTimeout(t,1)),aA=y.getGlobalThis().cancelIdleCallback||(t=>clearTimeout(t)),lA=(t=1e4)=>e=>{let n=oA(e,{timeout:t});return()=>aA(n)};function cA(t){let{top:e,left:n,bottom:i,right:r}=t.getBoundingClientRect(),{innerHeight:s,innerWidth:o}=window;return(e>0&&e<s||i>0&&i<s)&&(n>0&&n<o||r>0&&r<o)}var uA=t=>(e,n)=>{let i=new IntersectionObserver(r=>{for(let s of r)if(s.isIntersecting){i.disconnect(),e();break}},t);return n(r=>{if(r instanceof Element){if(cA(r))return e(),i.disconnect(),!1;i.observe(r)}}),()=>i.disconnect()},dA=t=>e=>{if(t){let n=matchMedia(t);if(n.matches)e();else return n.addEventListener("change",e,{once:!0}),()=>n.removeEventListener("change",e)}},fA=(t=[])=>(e,n)=>{y.isString(t)&&(t=[t]);let i=!1,r=o=>{i||(i=!0,s(),e(),o.target.dispatchEvent(new o.constructor(o.type,o)))},s=()=>{n(o=>{for(let a of t)o.removeEventListener(a,r)})};return n(o=>{for(let a of t)o.addEventListener(a,r,{once:!0})}),s};function hA(t,e){if(Ki(t)&&t.data==="["){let n=1,i=t.nextSibling;for(;i;){if(i.nodeType===1){if(e(i)===!1)break}else if(Ki(i))if(i.data==="]"){if(--n===0)break}else i.data==="["&&n++;i=i.nextSibling}}else e(t)}var Qn=t=>!!t.type.__asyncLoader;function pA(t){y.isFunction(t)&&(t={loader:t});let{loader:e,loadingComponent:n,errorComponent:i,delay:r=200,hydrate:s,timeout:o,suspensible:a=!0,onError:l}=t,c=null,u,d=0,h=()=>(d++,c=null,f()),f=()=>{let p;return c||(p=c=e().catch(g=>{if(g=g instanceof Error?g:new Error(String(g)),l)return new Promise((S,v)=>{l(g,()=>S(h()),()=>v(g),d+1)});throw g}).then(g=>p!==c&&c?c:(g&&(g.__esModule||g[Symbol.toStringTag]==="Module")&&(g=g.default),u=g,g)))};return Tp({name:"AsyncComponentWrapper",__asyncLoader:f,__asyncHydrate(p,g,S){let v=s?()=>{let _=s(()=>{S()},b=>hA(p,b));_&&(g.bum||(g.bum=[])).push(_),(g.u||(g.u=[])).push(()=>!0)}:S;u?v():f().then(()=>!g.isUnmounted&&v())},get __asyncResolved(){return u},setup(){let p=gt;if(pc(p),u)return()=>Yl(u,p);let g=_=>{c=null,Ci(_,p,13,!i)};if(a&&p.suspense||Qi)return f().then(_=>()=>Yl(_,p)).catch(_=>(g(_),()=>i?ut(i,{error:_}):null));let S=ie.ref(!1),v=ie.ref(),M=ie.ref(!!r);return r&&setTimeout(()=>{M.value=!1},r),o!=null&&setTimeout(()=>{if(!S.value&&!v.value){let _=new Error(`Async component timed out after ${o}ms.`);g(_),v.value=_}},o),f().then(()=>{S.value=!0,p.parent&&ts(p.parent.vnode)&&p.parent.update()}).catch(_=>{g(_),v.value=_}),()=>{if(S.value&&u)return Yl(u,p);if(v.value&&i)return ut(i,{error:v.value});if(n&&!M.value)return ut(n)}}})}function Yl(t,e){let{ref:n,props:i,children:r,ce:s}=e.vnode,o=ut(t,i,r);return o.ref=n,o.ce=s,delete e.vnode.ce,o}var ts=t=>t.type.__isKeepAlive,mA={name:"KeepAlive",__isKeepAlive:!0,props:{include:[String,RegExp,Array],exclude:[String,RegExp,Array],max:[String,Number]},setup(t,{slots:e}){let n=ti(),i=n.ctx;if(!i.renderer)return()=>{let M=e.default&&e.default();return M&&M.length===1?M[0]:M};let r=new Map,s=new Set,o=null,a=n.suspense,{renderer:{p:l,m:c,um:u,o:{createElement:d}}}=i,h=d("div");i.activate=(M,_,b,w,U)=>{let H=M.component;c(M,_,b,0,a),l(H.vnode,M,_,b,H,a,w,M.slotScopeIds,U),mt(()=>{H.isDeactivated=!1,H.a&&y.invokeArrayFns(H.a);let $=M.props&&M.props.onVnodeMounted;$&&Gt($,H.parent,M)},a)},i.deactivate=M=>{let _=M.component;Ro(_.m),Ro(_.a),c(M,h,null,1,a),mt(()=>{_.da&&y.invokeArrayFns(_.da);let b=M.props&&M.props.onVnodeUnmounted;b&&Gt(b,_.parent,M),_.isDeactivated=!0},a)};function f(M){Kl(M),u(M,n,a,!0)}function p(M){r.forEach((_,b)=>{let w=uc(_.type);w&&!M(w)&&g(b)})}function g(M){let _=r.get(M);_&&(!o||!pn(_,o))?f(_):o&&Kl(o),r.delete(M),s.delete(M)}qr(()=>[t.include,t.exclude],([M,_])=>{M&&p(b=>Hr(M,b)),_&&p(b=>!Hr(_,b))},{flush:"post",deep:!0});let S=null,v=()=>{S!=null&&(Co(n.subTree.type)?mt(()=>{r.set(S,Eo(n.subTree))},n.subTree.suspense):r.set(S,Eo(n.subTree)))};return Lo(v),mc(v),Fo(()=>{r.forEach(M=>{let{subTree:_,suspense:b}=n,w=Eo(_);if(M.type===w.type&&M.key===w.key){Kl(w);let U=w.component.da;U&&mt(U,b);return}f(M)})}),()=>{if(S=null,!e.default)return o=null;let M=e.default(),_=M[0];if(M.length>1)return o=null,M;if(!Fn(_)||!(_.shapeFlag&4)&&!(_.shapeFlag&128))return o=null,_;let b=Eo(_);if(b.type===ht)return o=null,b;let w=b.type,U=uc(Qn(b)?b.type.__asyncResolved||{}:w),{include:H,exclude:$,max:F}=t;if(H&&(!U||!Hr(H,U))||$&&U&&Hr($,U))return b.shapeFlag&=-257,o=b,_;let R=b.key==null?w:b.key,I=r.get(R);return b.el&&(b=Rn(b),_.shapeFlag&128&&(_.ssContent=b)),S=R,I?(b.el=I.el,b.component=I.component,b.transition&&Mi(b,b.transition),b.shapeFlag|=512,s.delete(R),s.add(R)):(s.add(R),F&&s.size>parseInt(F,10)&&g(s.values().next().value)),b.shapeFlag|=256,o=b,Co(_.type)?_:b}}},gA=mA;function Hr(t,e){return y.isArray(t)?t.some(n=>Hr(n,e)):y.isString(t)?t.split(",").includes(e):y.isRegExp(t)?(t.lastIndex=0,t.test(e)):!1}function Ap(t,e){wp(t,"a",e)}function Mp(t,e){wp(t,"da",e)}function wp(t,e,n=gt){let i=t.__wdc||(t.__wdc=()=>{let r=n;for(;r;){if(r.isDeactivated)return;r=r.parent}return t()});if(No(e,i,n),n){let r=n.parent;for(;r&&r.parent;)ts(r.parent.vnode)&&_A(i,e,n,r),r=r.parent}}function _A(t,e,n,i){let r=No(e,t,i,!0);gc(()=>{y.remove(i[e],r)},n)}function Kl(t){t.shapeFlag&=-257,t.shapeFlag&=-513}function Eo(t){return t.shapeFlag&128?t.ssContent:t}function No(t,e,n=gt,i=!1){if(n){let r=n[t]||(n[t]=[]),s=e.__weh||(e.__weh=(...o)=>{ie.pauseTracking();let a=Ri(n),l=mn(e,n,t,o);return a(),ie.resetTracking(),l});return i?r.unshift(s):r.push(s),s}}var Un=t=>(e,n=gt)=>{(!Qi||t==="sp")&&No(t,(...i)=>e(...i),n)},Rp=Un("bm"),Lo=Un("m"),Cp=Un("bu"),mc=Un("u"),Fo=Un("bum"),gc=Un("um"),Ip=Un("sp"),Pp=Un("rtg"),Op=Un("rtc");function Dp(t,e=gt){No("ec",t,e)}var _c="components",yA="directives";function EA(t,e){return yc(_c,t,!0,e)||t}var Np=Symbol.for("v-ndc");function vA(t){return y.isString(t)?yc(_c,t,!1)||t:t||Np}function xA(t){return yc(yA,t)}function yc(t,e,n=!0,i=!1){let r=_t||gt;if(r){let s=r.type;if(t===_c){let a=uc(s,!1);if(a&&(a===e||a===y.camelize(e)||a===y.capitalize(y.camelize(e))))return s}let o=rp(r[t]||s[t],e)||rp(r.appContext[t],e);return!o&&i?s:o}}function rp(t,e){return t&&(t[e]||t[y.camelize(e)]||t[y.capitalize(y.camelize(e))])}function bA(t,e,n,i){let r,s=n&&n[i],o=y.isArray(t);if(o||y.isString(t)){let a=o&&ie.isReactive(t),l=!1,c=!1;a&&(l=!ie.isShallow(t),c=ie.isReadonly(t),t=ie.shallowReadArray(t)),r=new Array(t.length);for(let u=0,d=t.length;u<d;u++)r[u]=e(l?c?ie.toReadonly(ie.toReactive(t[u])):ie.toReactive(t[u]):t[u],u,void 0,s&&s[u])}else if(typeof t=="number"){r=new Array(t);for(let a=0;a<t;a++)r[a]=e(a+1,a,void 0,s&&s[a])}else if(y.isObject(t))if(t[Symbol.iterator])r=Array.from(t,(a,l)=>e(a,l,void 0,s&&s[l]));else{let a=Object.keys(t);r=new Array(a.length);for(let l=0,c=a.length;l<c;l++){let u=a[l];r[l]=e(t[u],u,l,s&&s[l])}}else r=[];return n&&(n[i]=r),r}function SA(t,e){for(let n=0;n<e.length;n++){let i=e[n];if(y.isArray(i))for(let r=0;r<i.length;r++)t[i[r].name]=i[r].fn;else i&&(t[i.name]=i.key?(...r)=>{let s=i.fn(...r);return s&&(s.key=i.key),s}:i.fn)}return t}function TA(t,e,n={},i,r){if(_t.ce||_t.parent&&Qn(_t.parent)&&_t.parent.ce)return e!=="default"&&(n.name=e),es(),Io(Mt,null,[ut("slot",n,i&&i())],64);let s=t[e];s&&s._c&&(s._d=!1),es();let o=s&&Ec(s(n)),a=n.key||o&&o.key,l=Io(Mt,{key:(a&&!y.isSymbol(a)?a:`_${e}`)+(!o&&i?"_fb":"")},o||(i?i():[]),o&&t._===1?64:-2);return!r&&l.scopeId&&(l.slotScopeIds=[l.scopeId+"-s"]),s&&s._c&&(s._d=!0),l}function Ec(t){return t.some(e=>Fn(e)?!(e.type===ht||e.type===Mt&&!Ec(e.children)):!0)?t:null}function AA(t,e){let n={};for(let i in t)n[e&&/[A-Z]/.test(i)?`on:${i}`:y.toHandlerKey(i)]=t[i];return n}var Ql=t=>t?um(t)?is(t):Ql(t.parent):null,$r=y.extend(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>Ql(t.parent),$root:t=>Ql(t.root),$host:t=>t.ce,$emit:t=>t.emit,$options:t=>vc(t),$forceUpdate:t=>t.f||(t.f=()=>{dc(t.update)}),$nextTick:t=>t.n||(t.n=fp.bind(t.proxy)),$watch:t=>sM.bind(t)}),jl=(t,e)=>t!==y.EMPTY_OBJ&&!t.__isScriptSetup&&y.hasOwn(t,e),ec={get({_:t},e){if(e==="__v_skip")return!0;let{ctx:n,setupState:i,data:r,props:s,accessCache:o,type:a,appContext:l}=t,c;if(e[0]!=="$"){let f=o[e];if(f!==void 0)switch(f){case 1:return i[e];case 2:return r[e];case 4:return n[e];case 3:return s[e]}else{if(jl(i,e))return o[e]=1,i[e];if(r!==y.EMPTY_OBJ&&y.hasOwn(r,e))return o[e]=2,r[e];if((c=t.propsOptions[0])&&y.hasOwn(c,e))return o[e]=3,s[e];if(n!==y.EMPTY_OBJ&&y.hasOwn(n,e))return o[e]=4,n[e];tc&&(o[e]=0)}}let u=$r[e],d,h;if(u)return e==="$attrs"&&ie.track(t.attrs,"get",""),u(t);if((d=a.__cssModules)&&(d=d[e]))return d;if(n!==y.EMPTY_OBJ&&y.hasOwn(n,e))return o[e]=4,n[e];if(h=l.config.globalProperties,y.hasOwn(h,e))return h[e]},set({_:t},e,n){let{data:i,setupState:r,ctx:s}=t;return jl(r,e)?(r[e]=n,!0):i!==y.EMPTY_OBJ&&y.hasOwn(i,e)?(i[e]=n,!0):y.hasOwn(t.props,e)||e[0]==="$"&&e.slice(1)in t?!1:(s[e]=n,!0)},has({_:{data:t,setupState:e,accessCache:n,ctx:i,appContext:r,propsOptions:s}},o){let a;return!!n[o]||t!==y.EMPTY_OBJ&&y.hasOwn(t,o)||jl(e,o)||(a=s[0])&&y.hasOwn(a,o)||y.hasOwn(i,o)||y.hasOwn($r,o)||y.hasOwn(r.config.globalProperties,o)},defineProperty(t,e,n){return n.get!=null?t._.accessCache[e]=0:y.hasOwn(n,"value")&&this.set(t,e,n.value,null),Reflect.defineProperty(t,e,n)}},MA=y.extend({},ec,{get(t,e){if(e!==Symbol.unscopables)return ec.get(t,e,t)},has(t,e){return e[0]!=="_"&&!y.isGloballyAllowed(e)}});function wA(){return null}function RA(){return null}function CA(t){}function IA(t){}function PA(){return null}function OA(){}function DA(t,e){return null}function NA(){return Lp().slots}function LA(){return Lp().attrs}function Lp(){let t=ti();return t.setupContext||(t.setupContext=hm(t))}function Jr(t){return y.isArray(t)?t.reduce((e,n)=>(e[n]=null,e),{}):t}function FA(t,e){let n=Jr(t);for(let i in e){if(i.startsWith("__skip"))continue;let r=n[i];r?y.isArray(r)||y.isFunction(r)?r=n[i]={type:r,default:e[i]}:r.default=e[i]:r===null&&(r=n[i]={default:e[i]}),r&&e[`__skip_${i}`]&&(r.skipFactory=!0)}return n}function UA(t,e){return!t||!e?t||e:y.isArray(t)&&y.isArray(e)?t.concat(e):y.extend({},Jr(t),Jr(e))}function BA(t,e){let n={};for(let i in t)e.includes(i)||Object.defineProperty(n,i,{enumerable:!0,get:()=>t[i]});return n}function kA(t){let e=ti(),n=t();return ac(),y.isPromise(n)&&(n=n.catch(i=>{throw Ri(e),i})),[n,()=>Ri(e)]}var tc=!0;function VA(t){let e=vc(t),n=t.proxy,i=t.ctx;tc=!1,e.beforeCreate&&sp(e.beforeCreate,t,"bc");let{data:r,computed:s,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:d,mounted:h,beforeUpdate:f,updated:p,activated:g,deactivated:S,beforeDestroy:v,beforeUnmount:M,destroyed:_,unmounted:b,render:w,renderTracked:U,renderTriggered:H,errorCaptured:$,serverPrefetch:F,expose:R,inheritAttrs:I,components:m,directives:E,filters:O}=e;if(c&&GA(c,i,null),o)for(let A in o){let D=o[A];y.isFunction(D)&&(i[A]=D.bind(n))}if(r){let A=r.call(n,n);y.isObject(A)&&(t.data=ie.reactive(A))}if(tc=!0,s)for(let A in s){let D=s[A],C=y.isFunction(D)?D.bind(n,n):y.isFunction(D.get)?D.get.bind(n,n):y.NOOP,se=!y.isFunction(D)&&y.isFunction(D.set)?D.set.bind(n):y.NOOP,Z=pm({get:C,set:se});Object.defineProperty(i,A,{enumerable:!0,configurable:!0,get:()=>Z.value,set:Q=>Z.value=Q})}if(a)for(let A in a)Fp(a[A],i,n,A);if(l){let A=y.isFunction(l)?l.call(n):l;Reflect.ownKeys(A).forEach(D=>{Bp(D,A[D])})}u&&sp(u,t,"c");function P(A,D){y.isArray(D)?D.forEach(C=>A(C.bind(n))):D&&A(D.bind(n))}if(P(Rp,d),P(Lo,h),P(Cp,f),P(mc,p),P(Ap,g),P(Mp,S),P(Dp,$),P(Op,U),P(Pp,H),P(Fo,M),P(gc,b),P(Ip,F),y.isArray(R))if(R.length){let A=t.exposed||(t.exposed={});R.forEach(D=>{Object.defineProperty(A,D,{get:()=>n[D],set:C=>n[D]=C})})}else t.exposed||(t.exposed={});w&&t.render===y.NOOP&&(t.render=w),I!=null&&(t.inheritAttrs=I),m&&(t.components=m),E&&(t.directives=E),F&&pc(t)}function GA(t,e,n=y.NOOP){y.isArray(t)&&(t=nc(t));for(let i in t){let r=t[i],s;y.isObject(r)?"default"in r?s=Xr(r.from||i,r.default,!0):s=Xr(r.from||i):s=Xr(r),ie.isRef(s)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>s.value,set:o=>s.value=o}):e[i]=s}}function sp(t,e,n){mn(y.isArray(t)?t.map(i=>i.bind(e.proxy)):t.bind(e.proxy),e,n)}function Fp(t,e,n,i){let r=i.includes(".")?Qp(n,i):()=>n[i];if(y.isString(t)){let s=e[t];y.isFunction(s)&&qr(r,s)}else if(y.isFunction(t))qr(r,t.bind(n));else if(y.isObject(t))if(y.isArray(t))t.forEach(s=>Fp(s,e,n,i));else{let s=y.isFunction(t.handler)?t.handler.bind(n):e[t.handler];y.isFunction(s)&&qr(r,s,t)}}function vc(t){let e=t.type,{mixins:n,extends:i}=e,{mixins:r,optionsCache:s,config:{optionMergeStrategies:o}}=t.appContext,a=s.get(e),l;return a?l=a:!r.length&&!n&&!i?l=e:(l={},r.length&&r.forEach(c=>wo(l,c,o,!0)),wo(l,e,o)),y.isObject(e)&&s.set(e,l),l}function wo(t,e,n,i=!1){let{mixins:r,extends:s}=e;s&&wo(t,s,n,!0),r&&r.forEach(o=>wo(t,o,n,!0));for(let o in e)if(!(i&&o==="expose")){let a=HA[o]||n&&n[o];t[o]=a?a(t[o],e[o]):e[o]}return t}var HA={data:op,props:ap,emits:ap,methods:zr,computed:zr,beforeCreate:Ut,created:Ut,beforeMount:Ut,mounted:Ut,beforeUpdate:Ut,updated:Ut,beforeDestroy:Ut,beforeUnmount:Ut,destroyed:Ut,unmounted:Ut,activated:Ut,deactivated:Ut,errorCaptured:Ut,serverPrefetch:Ut,components:zr,directives:zr,watch:WA,provide:op,inject:zA};function op(t,e){return e?t?function(){return y.extend(y.isFunction(t)?t.call(this,this):t,y.isFunction(e)?e.call(this,this):e)}:e:t}function zA(t,e){return zr(nc(t),nc(e))}function nc(t){if(y.isArray(t)){let e={};for(let n=0;n<t.length;n++)e[t[n]]=t[n];return e}return t}function Ut(t,e){return t?[...new Set([].concat(t,e))]:e}function zr(t,e){return t?y.extend(Object.create(null),t,e):e}function ap(t,e){return t?y.isArray(t)&&y.isArray(e)?[...new Set([...t,...e])]:y.extend(Object.create(null),Jr(t),Jr(e??{})):e}function WA(t,e){if(!t)return e;if(!e)return t;let n=y.extend(Object.create(null),t);for(let i in e)n[i]=Ut(t[i],e[i]);return n}function Up(){return{app:null,config:{isNativeTag:y.NO,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var $A=0;function XA(t,e){return function(i,r=null){y.isFunction(i)||(i=y.extend({},i)),r!=null&&!y.isObject(r)&&(r=null);let s=Up(),o=new WeakSet,a=[],l=!1,c=s.app={_uid:$A++,_component:i,_props:r,_container:null,_context:s,_instance:null,version:gm,get config(){return s.config},set config(u){},use(u,...d){return o.has(u)||(u&&y.isFunction(u.install)?(o.add(u),u.install(c,...d)):y.isFunction(u)&&(o.add(u),u(c,...d))),c},mixin(u){return s.mixins.includes(u)||s.mixins.push(u),c},component(u,d){return d?(s.components[u]=d,c):s.components[u]},directive(u,d){return d?(s.directives[u]=d,c):s.directives[u]},mount(u,d,h){if(!l){let f=c._ceVNode||ut(i,r);return f.appContext=s,h===!0?h="svg":h===!1&&(h=void 0),d&&e?e(f,u):t(f,u,h),l=!0,c._container=u,u.__vue_app__=c,is(f.component)}},onUnmount(u){a.push(u)},unmount(){l&&(mn(a,c._instance,16),t(null,c._container),delete c._container.__vue_app__)},provide(u,d){return s.provides[u]=d,c},runWithContext(u){let d=Ai;Ai=c;try{return u()}finally{Ai=d}}};return c}}var Ai=null;function Bp(t,e){if(gt){let n=gt.provides,i=gt.parent&&gt.parent.provides;i===n&&(n=gt.provides=Object.create(i)),n[t]=e}}function Xr(t,e,n=!1){let i=gt||_t;if(i||Ai){let r=Ai?Ai._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(r&&t in r)return r[t];if(arguments.length>1)return n&&y.isFunction(e)?e.call(i&&i.proxy):e}}function qA(){return!!(gt||_t||Ai)}var kp={},Vp=()=>Object.create(kp),Gp=t=>Object.getPrototypeOf(t)===kp;function YA(t,e,n,i=!1){let r={},s=Vp();t.propsDefaults=Object.create(null),Hp(t,e,r,s);for(let o in t.propsOptions[0])o in r||(r[o]=void 0);n?t.props=i?r:ie.shallowReactive(r):t.type.props?t.props=r:t.props=s,t.attrs=s}function KA(t,e,n,i){let{props:r,attrs:s,vnode:{patchFlag:o}}=t,a=ie.toRaw(r),[l]=t.propsOptions,c=!1;if((i||o>0)&&!(o&16)){if(o&8){let u=t.vnode.dynamicProps;for(let d=0;d<u.length;d++){let h=u[d];if(Uo(t.emitsOptions,h))continue;let f=e[h];if(l)if(y.hasOwn(s,h))f!==s[h]&&(s[h]=f,c=!0);else{let p=y.camelize(h);r[p]=ic(l,a,p,f,t,!1)}else f!==s[h]&&(s[h]=f,c=!0)}}}else{Hp(t,e,r,s)&&(c=!0);let u;for(let d in a)(!e||!y.hasOwn(e,d)&&((u=y.hyphenate(d))===d||!y.hasOwn(e,u)))&&(l?n&&(n[d]!==void 0||n[u]!==void 0)&&(r[d]=ic(l,a,d,void 0,t,!0)):delete r[d]);if(s!==a)for(let d in s)(!e||!y.hasOwn(e,d))&&(delete s[d],c=!0)}c&&ie.trigger(t.attrs,"set","")}function Hp(t,e,n,i){let[r,s]=t.propsOptions,o=!1,a;if(e)for(let l in e){if(y.isReservedProp(l))continue;let c=e[l],u;r&&y.hasOwn(r,u=y.camelize(l))?!s||!s.includes(u)?n[u]=c:(a||(a={}))[u]=c:Uo(t.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(s){let l=ie.toRaw(n),c=a||y.EMPTY_OBJ;for(let u=0;u<s.length;u++){let d=s[u];n[d]=ic(r,l,d,c[d],t,!y.hasOwn(c,d))}}return o}function ic(t,e,n,i,r,s){let o=t[n];if(o!=null){let a=y.hasOwn(o,"default");if(a&&i===void 0){let l=o.default;if(o.type!==Function&&!o.skipFactory&&y.isFunction(l)){let{propsDefaults:c}=r;if(n in c)i=c[n];else{let u=Ri(r);i=c[n]=l.call(null,e),u()}}else i=l;r.ce&&r.ce._setProp(n,i)}o[0]&&(s&&!a?i=!1:o[1]&&(i===""||i===y.hyphenate(n))&&(i=!0))}return i}var jA=new WeakMap;function zp(t,e,n=!1){let i=n?jA:e.propsCache,r=i.get(t);if(r)return r;let s=t.props,o={},a=[],l=!1;if(!y.isFunction(t)){let u=d=>{l=!0;let[h,f]=zp(d,e,!0);y.extend(o,h),f&&a.push(...f)};!n&&e.mixins.length&&e.mixins.forEach(u),t.extends&&u(t.extends),t.mixins&&t.mixins.forEach(u)}if(!s&&!l)return y.isObject(t)&&i.set(t,y.EMPTY_ARR),y.EMPTY_ARR;if(y.isArray(s))for(let u=0;u<s.length;u++){let d=y.camelize(s[u]);lp(d)&&(o[d]=y.EMPTY_OBJ)}else if(s)for(let u in s){let d=y.camelize(u);if(lp(d)){let h=s[u],f=o[d]=y.isArray(h)||y.isFunction(h)?{type:h}:y.extend({},h),p=f.type,g=!1,S=!0;if(y.isArray(p))for(let v=0;v<p.length;++v){let M=p[v],_=y.isFunction(M)&&M.name;if(_==="Boolean"){g=!0;break}else _==="String"&&(S=!1)}else g=y.isFunction(p)&&p.name==="Boolean";f[0]=g,f[1]=S,(g||y.hasOwn(f,"default"))&&a.push(d)}}let c=[o,a];return y.isObject(t)&&i.set(t,c),c}function lp(t){return t[0]!=="$"&&!y.isReservedProp(t)}var xc=t=>t[0]==="_"||t==="$stable",bc=t=>y.isArray(t)?t.map(Ht):[Ht(t)],ZA=(t,e,n)=>{if(e._n)return e;let i=fc((...r)=>bc(e(...r)),n);return i._c=!1,i},Wp=(t,e,n)=>{let i=t._ctx;for(let r in t){if(xc(r))continue;let s=t[r];if(y.isFunction(s))e[r]=ZA(r,s,i);else if(s!=null){let o=bc(s);e[r]=()=>o}}},$p=(t,e)=>{let n=bc(e);t.slots.default=()=>n},Xp=(t,e,n)=>{for(let i in e)(n||!xc(i))&&(t[i]=e[i])},JA=(t,e,n)=>{let i=t.slots=Vp();if(t.vnode.shapeFlag&32){let r=e._;r?(Xp(i,e,n),n&&y.def(i,"_",r,!0)):Wp(e,i)}else e&&$p(t,e)},QA=(t,e,n)=>{let{vnode:i,slots:r}=t,s=!0,o=y.EMPTY_OBJ;if(i.shapeFlag&32){let a=e._;a?n&&a===1?s=!1:Xp(r,e,n):(s=!e.$stable,Wp(e,r)),o=e}else e&&($p(t,e),o={default:1});if(s)for(let a in r)!xc(a)&&o[a]==null&&delete r[a]},mt=im;function eM(t){return qp(t)}function tM(t){return qp(t,rA)}function qp(t,e){let n=y.getGlobalThis();n.__VUE__=!0;let{insert:i,remove:r,patchProp:s,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:d,nextSibling:h,setScopeId:f=y.NOOP,insertStaticContent:p}=t,g=(x,T,N,j=null,q=null,B=null,W=void 0,X=null,K=!!T.dynamicChildren)=>{if(x===T)return;x&&!pn(x,T)&&(j=st(x),Q(x,q,B,!0),x=null),T.patchFlag===-2&&(K=!1,T.dynamicChildren=null);let{type:k,ref:te,shapeFlag:J}=T;switch(k){case ei:S(x,T,N,j);break;case ht:v(x,T,N,j);break;case Ji:x==null&&M(T,N,j,W);break;case Mt:m(x,T,N,j,q,B,W,X,K);break;default:J&1?w(x,T,N,j,q,B,W,X,K):J&6?E(x,T,N,j,q,B,W,X,K):(J&64||J&128)&&k.process(x,T,N,j,q,B,W,X,K,be)}te!=null&&q&&Zr(te,x&&x.ref,B,T||x,!T)},S=(x,T,N,j)=>{if(x==null)i(T.el=a(T.children),N,j);else{let q=T.el=x.el;T.children!==x.children&&c(q,T.children)}},v=(x,T,N,j)=>{x==null?i(T.el=l(T.children||""),N,j):T.el=x.el},M=(x,T,N,j)=>{[x.el,x.anchor]=p(x.children,T,N,j,x.el,x.anchor)},_=({el:x,anchor:T},N,j)=>{let q;for(;x&&x!==T;)q=h(x),i(x,N,j),x=q;i(T,N,j)},b=({el:x,anchor:T})=>{let N;for(;x&&x!==T;)N=h(x),r(x),x=N;r(T)},w=(x,T,N,j,q,B,W,X,K)=>{T.type==="svg"?W="svg":T.type==="math"&&(W="mathml"),x==null?U(T,N,j,q,B,W,X,K):F(x,T,q,B,W,X,K)},U=(x,T,N,j,q,B,W,X)=>{let K,k,{props:te,shapeFlag:J,transition:ne,dirs:_e}=x;if(K=x.el=o(x.type,B,te&&te.is,te),J&8?u(K,x.children):J&16&&$(x.children,K,null,j,q,Zl(x,B),W,X),_e&&wn(x,null,j,"created"),H(K,x,x.scopeId,W,j),te){for(let Ue in te)Ue!=="value"&&!y.isReservedProp(Ue)&&s(K,Ue,null,te[Ue],B,j);"value"in te&&s(K,"value",null,te.value,B),(k=te.onVnodeBeforeMount)&&Gt(k,j,x)}_e&&wn(x,null,j,"beforeMount");let Te=Yp(q,ne);Te&&ne.beforeEnter(K),i(K,T,N),((k=te&&te.onVnodeMounted)||Te||_e)&&mt(()=>{k&&Gt(k,j,x),Te&&ne.enter(K),_e&&wn(x,null,j,"mounted")},q)},H=(x,T,N,j,q)=>{if(N&&f(x,N),j)for(let B=0;B<j.length;B++)f(x,j[B]);if(q){let B=q.subTree;if(T===B||Co(B.type)&&(B.ssContent===T||B.ssFallback===T)){let W=q.vnode;H(x,W,W.scopeId,W.slotScopeIds,q.parent)}}},$=(x,T,N,j,q,B,W,X,K=0)=>{for(let k=K;k<x.length;k++){let te=x[k]=X?Jn(x[k]):Ht(x[k]);g(null,te,T,N,j,q,B,W,X)}},F=(x,T,N,j,q,B,W)=>{let X=T.el=x.el,{patchFlag:K,dynamicChildren:k,dirs:te}=T;K|=x.patchFlag&16;let J=x.props||y.EMPTY_OBJ,ne=T.props||y.EMPTY_OBJ,_e;if(N&&Ti(N,!1),(_e=ne.onVnodeBeforeUpdate)&&Gt(_e,N,T,x),te&&wn(T,x,N,"beforeUpdate"),N&&Ti(N,!0),(J.innerHTML&&ne.innerHTML==null||J.textContent&&ne.textContent==null)&&u(X,""),k?R(x.dynamicChildren,k,X,N,j,Zl(T,q),B):W||D(x,T,X,null,N,j,Zl(T,q),B,!1),K>0){if(K&16)I(X,J,ne,N,q);else if(K&2&&J.class!==ne.class&&s(X,"class",null,ne.class,q),K&4&&s(X,"style",J.style,ne.style,q),K&8){let Te=T.dynamicProps;for(let Ue=0;Ue<Te.length;Ue++){let Ce=Te[Ue],je=J[Ce],Le=ne[Ce];(Le!==je||Ce==="value")&&s(X,Ce,je,Le,q,N)}}K&1&&x.children!==T.children&&u(X,T.children)}else!W&&k==null&&I(X,J,ne,N,q);((_e=ne.onVnodeUpdated)||te)&&mt(()=>{_e&&Gt(_e,N,T,x),te&&wn(T,x,N,"updated")},j)},R=(x,T,N,j,q,B,W)=>{for(let X=0;X<T.length;X++){let K=x[X],k=T[X],te=K.el&&(K.type===Mt||!pn(K,k)||K.shapeFlag&198)?d(K.el):N;g(K,k,te,null,j,q,B,W,!0)}},I=(x,T,N,j,q)=>{if(T!==N){if(T!==y.EMPTY_OBJ)for(let B in T)!y.isReservedProp(B)&&!(B in N)&&s(x,B,T[B],null,q,j);for(let B in N){if(y.isReservedProp(B))continue;let W=N[B],X=T[B];W!==X&&B!=="value"&&s(x,B,X,W,q,j)}"value"in N&&s(x,"value",T.value,N.value,q)}},m=(x,T,N,j,q,B,W,X,K)=>{let k=T.el=x?x.el:a(""),te=T.anchor=x?x.anchor:a(""),{patchFlag:J,dynamicChildren:ne,slotScopeIds:_e}=T;_e&&(X=X?X.concat(_e):_e),x==null?(i(k,N,j),i(te,N,j),$(T.children||[],N,te,q,B,W,X,K)):J>0&&J&64&&ne&&x.dynamicChildren?(R(x.dynamicChildren,ne,N,q,B,W,X),(T.key!=null||q&&T===q.subTree)&&Sc(x,T,!0)):D(x,T,N,te,q,B,W,X,K)},E=(x,T,N,j,q,B,W,X,K)=>{T.slotScopeIds=X,x==null?T.shapeFlag&512?q.ctx.activate(T,N,j,W,K):O(T,N,j,q,B,W,K):z(x,T,K)},O=(x,T,N,j,q,B,W)=>{let X=x.component=cm(x,j,q);if(ts(x)&&(X.ctx.renderer=be),dm(X,!1,W),X.asyncDep){if(q&&q.registerDep(X,P,W),!x.el){let K=X.subTree=ut(ht);v(null,K,T,N)}}else P(X,x,T,N,q,B,W)},z=(x,T,N)=>{let j=T.component=x.component;if(dM(x,T,N))if(j.asyncDep&&!j.asyncResolved){A(j,T,N);return}else j.next=T,j.update();else T.el=x.el,j.vnode=T},P=(x,T,N,j,q,B,W)=>{let X=()=>{if(x.isMounted){let{next:J,bu:ne,u:_e,parent:Te,vnode:Ue}=x;{let pe=Kp(x);if(pe){J&&(J.el=Ue.el,A(x,J,W)),pe.asyncDep.then(()=>{x.isUnmounted||X()});return}}let Ce=J,je;Ti(x,!1),J?(J.el=Ue.el,A(x,J,W)):J=Ue,ne&&y.invokeArrayFns(ne),(je=J.props&&J.props.onVnodeBeforeUpdate)&&Gt(je,Te,J,Ue),Ti(x,!0);let Le=xo(x),qe=x.subTree;x.subTree=Le,g(qe,Le,d(qe.el),st(qe),x,q,B),J.el=Le.el,Ce===null&&Bo(x,Le.el),_e&&mt(_e,q),(je=J.props&&J.props.onVnodeUpdated)&&mt(()=>Gt(je,Te,J,Ue),q)}else{let J,{el:ne,props:_e}=T,{bm:Te,m:Ue,parent:Ce,root:je,type:Le}=x,qe=Qn(T);if(Ti(x,!1),Te&&y.invokeArrayFns(Te),!qe&&(J=_e&&_e.onVnodeBeforeMount)&&Gt(J,Ce,T),Ti(x,!0),ne&&nt){let pe=()=>{x.subTree=xo(x),nt(ne,x.subTree,x,q,null)};qe&&Le.__asyncHydrate?Le.__asyncHydrate(ne,x,pe):pe()}else{je.ce&&je.ce._injectChildStyle(Le);let pe=x.subTree=xo(x);g(null,pe,N,j,x,q,B),T.el=pe.el}if(Ue&&mt(Ue,q),!qe&&(J=_e&&_e.onVnodeMounted)){let pe=T;mt(()=>Gt(J,Ce,pe),q)}(T.shapeFlag&256||Ce&&Qn(Ce.vnode)&&Ce.vnode.shapeFlag&256)&&x.a&&mt(x.a,q),x.isMounted=!0,T=N=j=null}};x.scope.on();let K=x.effect=new ie.ReactiveEffect(X);x.scope.off();let k=x.update=K.run.bind(K),te=x.job=K.runIfDirty.bind(K);te.i=x,te.id=x.uid,K.scheduler=()=>dc(te),Ti(x,!0),k()},A=(x,T,N)=>{T.component=x;let j=x.vnode.props;x.vnode=T,x.next=null,KA(x,T.props,j,N),QA(x,T.children,N),ie.pauseTracking(),Zh(x),ie.resetTracking()},D=(x,T,N,j,q,B,W,X,K=!1)=>{let k=x&&x.children,te=x?x.shapeFlag:0,J=T.children,{patchFlag:ne,shapeFlag:_e}=T;if(ne>0){if(ne&128){se(k,J,N,j,q,B,W,X,K);return}else if(ne&256){C(k,J,N,j,q,B,W,X,K);return}}_e&8?(te&16&&me(k,q,B),J!==k&&u(N,J)):te&16?_e&16?se(k,J,N,j,q,B,W,X,K):me(k,q,B,!0):(te&8&&u(N,""),_e&16&&$(J,N,j,q,B,W,X,K))},C=(x,T,N,j,q,B,W,X,K)=>{x=x||y.EMPTY_ARR,T=T||y.EMPTY_ARR;let k=x.length,te=T.length,J=Math.min(k,te),ne;for(ne=0;ne<J;ne++){let _e=T[ne]=K?Jn(T[ne]):Ht(T[ne]);g(x[ne],_e,N,null,q,B,W,X,K)}k>te?me(x,q,B,!0,!1,J):$(T,N,j,q,B,W,X,K,J)},se=(x,T,N,j,q,B,W,X,K)=>{let k=0,te=T.length,J=x.length-1,ne=te-1;for(;k<=J&&k<=ne;){let _e=x[k],Te=T[k]=K?Jn(T[k]):Ht(T[k]);if(pn(_e,Te))g(_e,Te,N,null,q,B,W,X,K);else break;k++}for(;k<=J&&k<=ne;){let _e=x[J],Te=T[ne]=K?Jn(T[ne]):Ht(T[ne]);if(pn(_e,Te))g(_e,Te,N,null,q,B,W,X,K);else break;J--,ne--}if(k>J){if(k<=ne){let _e=ne+1,Te=_e<te?T[_e].el:j;for(;k<=ne;)g(null,T[k]=K?Jn(T[k]):Ht(T[k]),N,Te,q,B,W,X,K),k++}}else if(k>ne)for(;k<=J;)Q(x[k],q,B,!0),k++;else{let _e=k,Te=k,Ue=new Map;for(k=Te;k<=ne;k++){let at=T[k]=K?Jn(T[k]):Ht(T[k]);at.key!=null&&Ue.set(at.key,k)}let Ce,je=0,Le=ne-Te+1,qe=!1,pe=0,Je=new Array(Le);for(k=0;k<Le;k++)Je[k]=0;for(k=_e;k<=J;k++){let at=x[k];if(je>=Le){Q(at,q,B,!0);continue}let Pt;if(at.key!=null)Pt=Ue.get(at.key);else for(Ce=Te;Ce<=ne;Ce++)if(Je[Ce-Te]===0&&pn(at,T[Ce])){Pt=Ce;break}Pt===void 0?Q(at,q,B,!0):(Je[Pt-Te]=k+1,Pt>=pe?pe=Pt:qe=!0,g(at,T[Pt],N,null,q,B,W,X,K),je++)}let It=qe?nM(Je):y.EMPTY_ARR;for(Ce=It.length-1,k=Le-1;k>=0;k--){let at=Te+k,Pt=T[at],Qt=at+1<te?T[at+1].el:j;Je[k]===0?g(null,Pt,N,Qt,q,B,W,X,K):qe&&(Ce<0||k!==It[Ce]?Z(Pt,N,Qt,2):Ce--)}}},Z=(x,T,N,j,q=null)=>{let{el:B,type:W,transition:X,children:K,shapeFlag:k}=x;if(k&6){Z(x.component.subTree,T,N,j);return}if(k&128){x.suspense.move(T,N,j);return}if(k&64){W.move(x,T,N,be);return}if(W===Mt){i(B,T,N);for(let J=0;J<K.length;J++)Z(K[J],T,N,j);i(x.anchor,T,N);return}if(W===Ji){_(x,T,N);return}if(j!==2&&k&1&&X)if(j===0)X.beforeEnter(B),i(B,T,N),mt(()=>X.enter(B),q);else{let{leave:J,delayLeave:ne,afterLeave:_e}=X,Te=()=>{x.ctx.isUnmounted?r(B):i(B,T,N)},Ue=()=>{J(B,()=>{Te(),_e&&_e()})};ne?ne(B,Te,Ue):Ue()}else i(B,T,N)},Q=(x,T,N,j=!1,q=!1)=>{let{type:B,props:W,ref:X,children:K,dynamicChildren:k,shapeFlag:te,patchFlag:J,dirs:ne,cacheIndex:_e}=x;if(J===-2&&(q=!1),X!=null&&(ie.pauseTracking(),Zr(X,null,N,x,!0),ie.resetTracking()),_e!=null&&(T.renderCache[_e]=void 0),te&256){T.ctx.deactivate(x);return}let Te=te&1&&ne,Ue=!Qn(x),Ce;if(Ue&&(Ce=W&&W.onVnodeBeforeUnmount)&&Gt(Ce,T,x),te&6)ae(x.component,N,j);else{if(te&128){x.suspense.unmount(N,j);return}Te&&wn(x,null,T,"beforeUnmount"),te&64?x.type.remove(x,T,N,be,j):k&&!k.hasOnce&&(B!==Mt||J>0&&J&64)?me(k,T,N,!1,!0):(B===Mt&&J&384||!q&&te&16)&&me(K,T,N),j&&oe(x)}(Ue&&(Ce=W&&W.onVnodeUnmounted)||Te)&&mt(()=>{Ce&&Gt(Ce,T,x),Te&&wn(x,null,T,"unmounted")},N)},oe=x=>{let{type:T,el:N,anchor:j,transition:q}=x;if(T===Mt){we(N,j);return}if(T===Ji){b(x);return}let B=()=>{r(N),q&&!q.persisted&&q.afterLeave&&q.afterLeave()};if(x.shapeFlag&1&&q&&!q.persisted){let{leave:W,delayLeave:X}=q,K=()=>W(N,B);X?X(x.el,B,K):K()}else B()},we=(x,T)=>{let N;for(;x!==T;)N=h(x),r(x),x=N;r(T)},ae=(x,T,N)=>{let{bum:j,scope:q,job:B,subTree:W,um:X,m:K,a:k,parent:te,slots:{__:J}}=x;Ro(K),Ro(k),j&&y.invokeArrayFns(j),te&&y.isArray(J)&&J.forEach(ne=>{te.renderCache[ne]=void 0}),q.stop(),B&&(B.flags|=8,Q(W,x,T,N)),X&&mt(X,T),mt(()=>{x.isUnmounted=!0},T),T&&T.pendingBranch&&!T.isUnmounted&&x.asyncDep&&!x.asyncResolved&&x.suspenseId===T.pendingId&&(T.deps--,T.deps===0&&T.resolve())},me=(x,T,N,j=!1,q=!1,B=0)=>{for(let W=B;W<x.length;W++)Q(x[W],T,N,j,q)},st=x=>{if(x.shapeFlag&6)return st(x.component.subTree);if(x.shapeFlag&128)return x.suspense.next();let T=h(x.anchor||x.el),N=T&&T[mp];return N?h(N):T},Me=!1,le=(x,T,N)=>{x==null?T._vnode&&Q(T._vnode,null,null,!0):g(T._vnode||null,x,T,null,null,null,N),T._vnode=x,Me||(Me=!0,Zh(),Ao(),Me=!1)},be={p:g,um:Q,m:Z,r:oe,mt:O,mc:$,pc:D,pbc:R,n:st,o:t},Pe,nt;return e&&([Pe,nt]=e(be)),{render:le,hydrate:Pe,createApp:XA(le,Pe)}}function Zl({type:t,props:e},n){return n==="svg"&&t==="foreignObject"||n==="mathml"&&t==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:n}function Ti({effect:t,job:e},n){n?(t.flags|=32,e.flags|=4):(t.flags&=-33,e.flags&=-5)}function Yp(t,e){return(!t||t&&!t.pendingBranch)&&e&&!e.persisted}function Sc(t,e,n=!1){let i=t.children,r=e.children;if(y.isArray(i)&&y.isArray(r))for(let s=0;s<i.length;s++){let o=i[s],a=r[s];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=r[s]=Jn(r[s]),a.el=o.el),!n&&a.patchFlag!==-2&&Sc(o,a)),a.type===ei&&(a.el=o.el),a.type===ht&&!a.el&&(a.el=o.el)}}function nM(t){let e=t.slice(),n=[0],i,r,s,o,a,l=t.length;for(i=0;i<l;i++){let c=t[i];if(c!==0){if(r=n[n.length-1],t[r]<c){e[i]=r,n.push(i);continue}for(s=0,o=n.length-1;s<o;)a=s+o>>1,t[n[a]]<c?s=a+1:o=a;c<t[n[s]]&&(s>0&&(e[i]=n[s-1]),n[s]=i)}}for(s=n.length,o=n[s-1];s-- >0;)n[s]=o,o=e[o];return n}function Kp(t){let e=t.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Kp(e)}function Ro(t){if(t)for(let e=0;e<t.length;e++)t[e].flags|=8}var jp=Symbol.for("v-scx"),Zp=()=>Xr(jp);function iM(t,e){return ns(t,null,e)}function rM(t,e){return ns(t,null,{flush:"post"})}function Jp(t,e){return ns(t,null,{flush:"sync"})}function qr(t,e,n){return ns(t,e,n)}function ns(t,e,n=y.EMPTY_OBJ){let{immediate:i,deep:r,flush:s,once:o}=n,a=y.extend({},n),l=e&&i||!e&&s!=="post",c;if(Qi){if(s==="sync"){let f=Zp();c=f.__watcherHandles||(f.__watcherHandles=[])}else if(!l){let f=()=>{};return f.stop=y.NOOP,f.resume=y.NOOP,f.pause=y.NOOP,f}}let u=gt;a.call=(f,p,g)=>mn(f,u,p,g);let d=!1;s==="post"?a.scheduler=f=>{mt(f,u&&u.suspense)}:s!=="sync"&&(d=!0,a.scheduler=(f,p)=>{p?f():dc(f)}),a.augmentJob=f=>{e&&(f.flags|=4),d&&(f.flags|=2,u&&(f.id=u.uid,f.i=u))};let h=ie.watch(t,e,a);return Qi&&(c?c.push(h):l&&h()),h}function sM(t,e,n){let i=this.proxy,r=y.isString(t)?t.includes(".")?Qp(i,t):()=>i[t]:t.bind(i,i),s;y.isFunction(e)?s=e:(s=e.handler,n=e);let o=Ri(this),a=ns(r,s.bind(i),n);return o(),a}function Qp(t,e){let n=e.split(".");return()=>{let i=t;for(let r=0;r<n.length&&i;r++)i=i[n[r]];return i}}function oM(t,e,n=y.EMPTY_OBJ){let i=ti(),r=y.camelize(e),s=y.hyphenate(e),o=em(t,r),a=ie.customRef((l,c)=>{let u,d=y.EMPTY_OBJ,h;return Jp(()=>{let f=t[r];y.hasChanged(u,f)&&(u=f,c())}),{get(){return l(),n.get?n.get(u):u},set(f){let p=n.set?n.set(f):f;if(!y.hasChanged(p,u)&&!(d!==y.EMPTY_OBJ&&y.hasChanged(f,d)))return;let g=i.vnode.props;g&&(e in g||r in g||s in g)&&(`onUpdate:${e}`in g||`onUpdate:${r}`in g||`onUpdate:${s}`in g)||(u=f,c()),i.emit(`update:${e}`,p),y.hasChanged(f,p)&&y.hasChanged(f,d)&&!y.hasChanged(p,h)&&c(),d=f,h=p}}});return a[Symbol.iterator]=()=>{let l=0;return{next(){return l<2?{value:l++?o||y.EMPTY_OBJ:a,done:!1}:{done:!0}}}},a}var em=(t,e)=>e==="modelValue"||e==="model-value"?t.modelModifiers:t[`${e}Modifiers`]||t[`${y.camelize(e)}Modifiers`]||t[`${y.hyphenate(e)}Modifiers`];function aM(t,e,...n){if(t.isUnmounted)return;let i=t.vnode.props||y.EMPTY_OBJ,r=n,s=e.startsWith("update:"),o=s&&em(i,e.slice(7));o&&(o.trim&&(r=n.map(u=>y.isString(u)?u.trim():u)),o.number&&(r=n.map(y.looseToNumber)));let a,l=i[a=y.toHandlerKey(e)]||i[a=y.toHandlerKey(y.camelize(e))];!l&&s&&(l=i[a=y.toHandlerKey(y.hyphenate(e))]),l&&mn(l,t,6,r);let c=i[a+"Once"];if(c){if(!t.emitted)t.emitted={};else if(t.emitted[a])return;t.emitted[a]=!0,mn(c,t,6,r)}}function tm(t,e,n=!1){let i=e.emitsCache,r=i.get(t);if(r!==void 0)return r;let s=t.emits,o={},a=!1;if(!y.isFunction(t)){let l=c=>{let u=tm(c,e,!0);u&&(a=!0,y.extend(o,u))};!n&&e.mixins.length&&e.mixins.forEach(l),t.extends&&l(t.extends),t.mixins&&t.mixins.forEach(l)}return!s&&!a?(y.isObject(t)&&i.set(t,null),null):(y.isArray(s)?s.forEach(l=>o[l]=null):y.extend(o,s),y.isObject(t)&&i.set(t,o),o)}function Uo(t,e){return!t||!y.isOn(e)?!1:(e=e.slice(2).replace(/Once$/,""),y.hasOwn(t,e[0].toLowerCase()+e.slice(1))||y.hasOwn(t,y.hyphenate(e))||y.hasOwn(t,e))}function xo(t){let{type:e,vnode:n,proxy:i,withProxy:r,propsOptions:[s],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:d,data:h,setupState:f,ctx:p,inheritAttrs:g}=t,S=jr(t),v,M;try{if(n.shapeFlag&4){let b=r||i,w=b;v=Ht(c.call(w,b,u,d,f,h,p)),M=a}else{let b=e;v=Ht(b.length>1?b(d,{attrs:a,slots:o,emit:l}):b(d,null)),M=e.props?a:cM(a)}}catch(b){Yr.length=0,Ci(b,t,1),v=ut(ht)}let _=v;if(M&&g!==!1){let b=Object.keys(M),{shapeFlag:w}=_;b.length&&w&7&&(s&&b.some(y.isModelListener)&&(M=uM(M,s)),_=Rn(_,M,!1,!0))}return n.dirs&&(_=Rn(_,null,!1,!0),_.dirs=_.dirs?_.dirs.concat(n.dirs):n.dirs),n.transition&&Mi(_,n.transition),v=_,jr(S),v}function lM(t,e=!0){let n;for(let i=0;i<t.length;i++){let r=t[i];if(Fn(r)){if(r.type!==ht||r.children==="v-if"){if(n)return;n=r}}else return}return n}var cM=t=>{let e;for(let n in t)(n==="class"||n==="style"||y.isOn(n))&&((e||(e={}))[n]=t[n]);return e},uM=(t,e)=>{let n={};for(let i in t)(!y.isModelListener(i)||!(i.slice(9)in e))&&(n[i]=t[i]);return n};function dM(t,e,n){let{props:i,children:r,component:s}=t,{props:o,children:a,patchFlag:l}=e,c=s.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return i?cp(i,o,c):!!o;if(l&8){let u=e.dynamicProps;for(let d=0;d<u.length;d++){let h=u[d];if(o[h]!==i[h]&&!Uo(c,h))return!0}}}else return(r||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?cp(i,o,c):!0:!!o;return!1}function cp(t,e,n){let i=Object.keys(e);if(i.length!==Object.keys(t).length)return!0;for(let r=0;r<i.length;r++){let s=i[r];if(e[s]!==t[s]&&!Uo(n,s))return!0}return!1}function Bo({vnode:t,parent:e},n){for(;e;){let i=e.subTree;if(i.suspense&&i.suspense.activeBranch===t&&(i.el=t.el),i===t)(t=e.vnode).el=n,e=e.parent;else break}}var Co=t=>t.__isSuspense,rc=0,fM={name:"Suspense",__isSuspense:!0,process(t,e,n,i,r,s,o,a,l,c){if(t==null)pM(e,n,i,r,s,o,a,l,c);else{if(s&&s.deps>0&&!t.suspense.isInFallback){e.suspense=t.suspense,e.suspense.vnode=e,e.el=t.el;return}mM(t,e,n,i,r,o,a,l,c)}},hydrate:gM,normalize:_M},hM=fM;function Qr(t,e){let n=t.props&&t.props[e];y.isFunction(n)&&n()}function pM(t,e,n,i,r,s,o,a,l){let{p:c,o:{createElement:u}}=l,d=u("div"),h=t.suspense=nm(t,r,i,e,d,n,s,o,a,l);c(null,h.pendingBranch=t.ssContent,d,null,i,h,s,o),h.deps>0?(Qr(t,"onPending"),Qr(t,"onFallback"),c(null,t.ssFallback,e,n,i,null,s,o),Zi(h,t.ssFallback)):h.resolve(!1,!0)}function mM(t,e,n,i,r,s,o,a,{p:l,um:c,o:{createElement:u}}){let d=e.suspense=t.suspense;d.vnode=e,e.el=t.el;let h=e.ssContent,f=e.ssFallback,{activeBranch:p,pendingBranch:g,isInFallback:S,isHydrating:v}=d;if(g)d.pendingBranch=h,pn(h,g)?(l(g,h,d.hiddenContainer,null,r,d,s,o,a),d.deps<=0?d.resolve():S&&(v||(l(p,f,n,i,r,null,s,o,a),Zi(d,f)))):(d.pendingId=rc++,v?(d.isHydrating=!1,d.activeBranch=g):c(g,r,d),d.deps=0,d.effects.length=0,d.hiddenContainer=u("div"),S?(l(null,h,d.hiddenContainer,null,r,d,s,o,a),d.deps<=0?d.resolve():(l(p,f,n,i,r,null,s,o,a),Zi(d,f))):p&&pn(h,p)?(l(p,h,n,i,r,d,s,o,a),d.resolve(!0)):(l(null,h,d.hiddenContainer,null,r,d,s,o,a),d.deps<=0&&d.resolve()));else if(p&&pn(h,p))l(p,h,n,i,r,d,s,o,a),Zi(d,h);else if(Qr(e,"onPending"),d.pendingBranch=h,h.shapeFlag&512?d.pendingId=h.component.suspenseId:d.pendingId=rc++,l(null,h,d.hiddenContainer,null,r,d,s,o,a),d.deps<=0)d.resolve();else{let{timeout:M,pendingId:_}=d;M>0?setTimeout(()=>{d.pendingId===_&&d.fallback(f)},M):M===0&&d.fallback(f)}}function nm(t,e,n,i,r,s,o,a,l,c,u=!1){let{p:d,m:h,um:f,n:p,o:{parentNode:g,remove:S}}=c,v,M=yM(t);M&&e&&e.pendingBranch&&(v=e.pendingId,e.deps++);let _=t.props?y.toNumber(t.props.timeout):void 0,b=s,w={vnode:t,parent:e,parentComponent:n,namespace:o,container:i,hiddenContainer:r,deps:0,pendingId:rc++,timeout:typeof _=="number"?_:-1,activeBranch:null,pendingBranch:null,isInFallback:!u,isHydrating:u,isUnmounted:!1,effects:[],resolve(U=!1,H=!1){let{vnode:$,activeBranch:F,pendingBranch:R,pendingId:I,effects:m,parentComponent:E,container:O}=w,z=!1;w.isHydrating?w.isHydrating=!1:U||(z=F&&R.transition&&R.transition.mode==="out-in",z&&(F.transition.afterLeave=()=>{I===w.pendingId&&(h(R,O,s===b?p(F):s,0),To(m))}),F&&(g(F.el)===O&&(s=p(F)),f(F,E,w,!0)),z||h(R,O,s,0)),Zi(w,R),w.pendingBranch=null,w.isInFallback=!1;let P=w.parent,A=!1;for(;P;){if(P.pendingBranch){P.effects.push(...m),A=!0;break}P=P.parent}!A&&!z&&To(m),w.effects=[],M&&e&&e.pendingBranch&&v===e.pendingId&&(e.deps--,e.deps===0&&!H&&e.resolve()),Qr($,"onResolve")},fallback(U){if(!w.pendingBranch)return;let{vnode:H,activeBranch:$,parentComponent:F,container:R,namespace:I}=w;Qr(H,"onFallback");let m=p($),E=()=>{w.isInFallback&&(d(null,U,R,m,F,null,I,a,l),Zi(w,U))},O=U.transition&&U.transition.mode==="out-in";O&&($.transition.afterLeave=E),w.isInFallback=!0,f($,F,null,!0),O||E()},move(U,H,$){w.activeBranch&&h(w.activeBranch,U,H,$),w.container=U},next(){return w.activeBranch&&p(w.activeBranch)},registerDep(U,H,$){let F=!!w.pendingBranch;F&&w.deps++;let R=U.vnode.el;U.asyncDep.catch(I=>{Ci(I,U,0)}).then(I=>{if(U.isUnmounted||w.isUnmounted||w.pendingId!==U.suspenseId)return;U.asyncResolved=!0;let{vnode:m}=U;lc(U,I,!1),R&&(m.el=R);let E=!R&&U.subTree.el;H(U,m,g(R||U.subTree.el),R?null:p(U.subTree),w,o,$),E&&S(E),Bo(U,m.el),F&&--w.deps===0&&w.resolve()})},unmount(U,H){w.isUnmounted=!0,w.activeBranch&&f(w.activeBranch,n,U,H),w.pendingBranch&&f(w.pendingBranch,n,U,H)}};return w}function gM(t,e,n,i,r,s,o,a,l){let c=e.suspense=nm(e,i,n,t.parentNode,document.createElement("div"),null,r,s,o,a,!0),u=l(t,c.pendingBranch=e.ssContent,n,c,s,o);return c.deps===0&&c.resolve(!1,!0),u}function _M(t){let{shapeFlag:e,children:n}=t,i=e&32;t.ssContent=up(i?n.default:n),t.ssFallback=i?up(n.fallback):ut(ht)}function up(t){let e;if(y.isFunction(t)){let n=wi&&t._c;n&&(t._d=!1,es()),t=t(),n&&(t._d=!0,e=wt,rm())}return y.isArray(t)&&(t=lM(t)),t=Ht(t),e&&!t.dynamicChildren&&(t.dynamicChildren=e.filter(n=>n!==t)),t}function im(t,e){e&&e.pendingBranch?y.isArray(t)?e.effects.push(...t):e.effects.push(t):To(t)}function Zi(t,e){t.activeBranch=e;let{vnode:n,parentComponent:i}=t,r=e.el;for(;!r&&e.component;)e=e.component.subTree,r=e.el;n.el=r,i&&i.subTree===n&&(i.vnode.el=r,Bo(i,r))}function yM(t){let e=t.props&&t.props.suspensible;return e!=null&&e!==!1}var Mt=Symbol.for("v-fgt"),ei=Symbol.for("v-txt"),ht=Symbol.for("v-cmt"),Ji=Symbol.for("v-stc"),Yr=[],wt=null;function es(t=!1){Yr.push(wt=t?null:[])}function rm(){Yr.pop(),wt=Yr[Yr.length-1]||null}var wi=1;function sc(t,e=!1){wi+=t,t<0&&wt&&e&&(wt.hasOnce=!0)}function sm(t){return t.dynamicChildren=wi>0?wt||y.EMPTY_ARR:null,rm(),wi>0&&wt&&wt.push(t),t}function EM(t,e,n,i,r,s){return sm(Tc(t,e,n,i,r,s,!0))}function Io(t,e,n,i,r){return sm(ut(t,e,n,i,r,!0))}function Fn(t){return t?t.__v_isVNode===!0:!1}function pn(t,e){return t.type===e.type&&t.key===e.key}function vM(t){}var om=({key:t})=>t??null,bo=({ref:t,ref_key:e,ref_for:n})=>(typeof t=="number"&&(t=""+t),t!=null?y.isString(t)||ie.isRef(t)||y.isFunction(t)?{i:_t,r:t,k:e,f:!!n}:t:null);function Tc(t,e=null,n=null,i=0,r=null,s=t===Mt?0:1,o=!1,a=!1){let l={__v_isVNode:!0,__v_skip:!0,type:t,props:e,key:e&&om(e),ref:e&&bo(e),scopeId:Do,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:i,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:_t};return a?(Mc(l,n),s&128&&t.normalize(l)):n&&(l.shapeFlag|=y.isString(n)?8:16),wi>0&&!o&&wt&&(l.patchFlag>0||s&6)&&l.patchFlag!==32&&wt.push(l),l}var ut=xM;function xM(t,e=null,n=null,i=0,r=null,s=!1){if((!t||t===Np)&&(t=ht),Fn(t)){let a=Rn(t,e,!0);return n&&Mc(a,n),wi>0&&!s&&wt&&(a.shapeFlag&6?wt[wt.indexOf(t)]=a:wt.push(a)),a.patchFlag=-2,a}if(IM(t)&&(t=t.__vccOpts),e){e=am(e);let{class:a,style:l}=e;a&&!y.isString(a)&&(e.class=y.normalizeClass(a)),y.isObject(l)&&(ie.isProxy(l)&&!y.isArray(l)&&(l=y.extend({},l)),e.style=y.normalizeStyle(l))}let o=y.isString(t)?1:Co(t)?128:gp(t)?64:y.isObject(t)?4:y.isFunction(t)?2:0;return Tc(t,e,n,i,r,o,s,!0)}function am(t){return t?ie.isProxy(t)||Gp(t)?y.extend({},t):t:null}function Rn(t,e,n=!1,i=!1){let{props:r,ref:s,patchFlag:o,children:a,transition:l}=t,c=e?lm(r||{},e):r,u={__v_isVNode:!0,__v_skip:!0,type:t.type,props:c,key:c&&om(c),ref:e&&e.ref?n&&s?y.isArray(s)?s.concat(bo(e)):[s,bo(e)]:bo(e):s,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:a,target:t.target,targetStart:t.targetStart,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:e&&t.type!==Mt?o===-1?16:o|16:o,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:l,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&Rn(t.ssContent),ssFallback:t.ssFallback&&Rn(t.ssFallback),el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce};return l&&i&&Mi(u,l.clone(u)),u}function Ac(t=" ",e=0){return ut(ei,null,t,e)}function bM(t,e){let n=ut(Ji,null,t);return n.staticCount=e,n}function SM(t="",e=!1){return e?(es(),Io(ht,null,t)):ut(ht,null,t)}function Ht(t){return t==null||typeof t=="boolean"?ut(ht):y.isArray(t)?ut(Mt,null,t.slice()):Fn(t)?Jn(t):ut(ei,null,String(t))}function Jn(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:Rn(t)}function Mc(t,e){let n=0,{shapeFlag:i}=t;if(e==null)e=null;else if(y.isArray(e))n=16;else if(typeof e=="object")if(i&65){let r=e.default;r&&(r._c&&(r._d=!1),Mc(t,r()),r._c&&(r._d=!0));return}else{n=32;let r=e._;!r&&!Gp(e)?e._ctx=_t:r===3&&_t&&(_t.slots._===1?e._=1:(e._=2,t.patchFlag|=1024))}else y.isFunction(e)?(e={default:e,_ctx:_t},n=32):(e=String(e),i&64?(n=16,e=[Ac(e)]):n=8);t.children=e,t.shapeFlag|=n}function lm(...t){let e={};for(let n=0;n<t.length;n++){let i=t[n];for(let r in i)if(r==="class")e.class!==i.class&&(e.class=y.normalizeClass([e.class,i.class]));else if(r==="style")e.style=y.normalizeStyle([e.style,i.style]);else if(y.isOn(r)){let s=e[r],o=i[r];o&&s!==o&&!(y.isArray(s)&&s.includes(o))&&(e[r]=s?[].concat(s,o):o)}else r!==""&&(e[r]=i[r])}return e}function Gt(t,e,n,i=null){mn(t,e,7,[n,i])}var TM=Up(),AM=0;function cm(t,e,n){let i=t.type,r=(e?e.appContext:t.appContext)||TM,s={uid:AM++,vnode:t,type:i,parent:e,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new ie.EffectScope(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(r.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:zp(i,r),emitsOptions:tm(i,r),emit:null,emitted:null,propsDefaults:y.EMPTY_OBJ,inheritAttrs:i.inheritAttrs,ctx:y.EMPTY_OBJ,data:y.EMPTY_OBJ,props:y.EMPTY_OBJ,attrs:y.EMPTY_OBJ,slots:y.EMPTY_OBJ,refs:y.EMPTY_OBJ,setupState:y.EMPTY_OBJ,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=e?e.root:s,s.emit=aM.bind(null,s),t.ce&&t.ce(s),s}var gt=null,ti=()=>gt||_t,Po,oc;{let t=y.getGlobalThis(),e=(n,i)=>{let r;return(r=t[n])||(r=t[n]=[]),r.push(i),s=>{r.length>1?r.forEach(o=>o(s)):r[0](s)}};Po=e("__VUE_INSTANCE_SETTERS__",n=>gt=n),oc=e("__VUE_SSR_SETTERS__",n=>Qi=n)}var Ri=t=>{let e=gt;return Po(t),t.scope.on(),()=>{t.scope.off(),Po(e)}},ac=()=>{gt&&gt.scope.off(),Po(null)};function um(t){return t.vnode.shapeFlag&4}var Qi=!1;function dm(t,e=!1,n=!1){e&&oc(e);let{props:i,children:r}=t.vnode,s=um(t);YA(t,i,s,e),JA(t,r,n||e);let o=s?MM(t,e):void 0;return e&&oc(!1),o}function MM(t,e){let n=t.type;t.accessCache=Object.create(null),t.proxy=new Proxy(t.ctx,ec);let{setup:i}=n;if(i){ie.pauseTracking();let r=t.setupContext=i.length>1?hm(t):null,s=Ri(t),o=er(i,t,0,[t.props,r]),a=y.isPromise(o);if(ie.resetTracking(),s(),(a||t.sp)&&!Qn(t)&&pc(t),a){if(o.then(ac,ac),e)return o.then(l=>{lc(t,l,e)}).catch(l=>{Ci(l,t,0)});t.asyncDep=o}else lc(t,o,e)}else fm(t,e)}function lc(t,e,n){y.isFunction(e)?t.type.__ssrInlineRender?t.ssrRender=e:t.render=e:y.isObject(e)&&(t.setupState=ie.proxyRefs(e)),fm(t,n)}var Oo,cc;function wM(t){Oo=t,cc=e=>{e.render._rc&&(e.withProxy=new Proxy(e.ctx,MA))}}var RM=()=>!Oo;function fm(t,e,n){let i=t.type;if(!t.render){if(!e&&Oo&&!i.render){let r=i.template||vc(t).template;if(r){let{isCustomElement:s,compilerOptions:o}=t.appContext.config,{delimiters:a,compilerOptions:l}=i,c=y.extend(y.extend({isCustomElement:s,delimiters:a},o),l);i.render=Oo(r,c)}}t.render=i.render||y.NOOP,cc&&cc(t)}{let r=Ri(t);ie.pauseTracking();try{VA(t)}finally{ie.resetTracking(),r()}}}var CM={get(t,e){return ie.track(t,"get",""),t[e]}};function hm(t){let e=n=>{t.exposed=n||{}};return{attrs:new Proxy(t.attrs,CM),slots:t.slots,emit:t.emit,expose:e}}function is(t){return t.exposed?t.exposeProxy||(t.exposeProxy=new Proxy(ie.proxyRefs(ie.markRaw(t.exposed)),{get(e,n){if(n in e)return e[n];if(n in $r)return $r[n](t)},has(e,n){return n in e||n in $r}})):t.proxy}function uc(t,e=!0){return y.isFunction(t)?t.displayName||t.name:t.name||e&&t.__name}function IM(t){return y.isFunction(t)&&"__vccOpts"in t}var pm=(t,e)=>ie.computed(t,e,Qi);function PM(t,e,n){let i=arguments.length;return i===2?y.isObject(e)&&!y.isArray(e)?Fn(e)?ut(t,null,[e]):ut(t,e):ut(t,null,e):(i>3?n=Array.prototype.slice.call(arguments,2):i===3&&Fn(n)&&(n=[n]),ut(t,e,n))}function OM(){}function DM(t,e,n,i){let r=n[i];if(r&&mm(r,t))return r;let s=e();return s.memo=t.slice(),s.cacheIndex=i,n[i]=s}function mm(t,e){let n=t.memo;if(n.length!=e.length)return!1;for(let i=0;i<n.length;i++)if(y.hasChanged(n[i],e[i]))return!1;return wi>0&&wt&&wt.push(t),!0}var gm="3.5.16",NM=y.NOOP,LM=zT,FM=void 0,UM=y.NOOP,BM={createComponentInstance:cm,setupComponent:dm,renderComponentRoot:xo,setCurrentRenderingInstance:jr,isVNode:Fn,normalizeVNode:Ht,getComponentPublicInstance:is,ensureValidVNode:Ec,pushWarningContext:kT,popWarningContext:VT},kM=BM,VM=null,GM=null,HM=null;G.EffectScope=ie.EffectScope;G.ReactiveEffect=ie.ReactiveEffect;G.TrackOpTypes=ie.TrackOpTypes;G.TriggerOpTypes=ie.TriggerOpTypes;G.customRef=ie.customRef;G.effect=ie.effect;G.effectScope=ie.effectScope;G.getCurrentScope=ie.getCurrentScope;G.getCurrentWatcher=ie.getCurrentWatcher;G.isProxy=ie.isProxy;G.isReactive=ie.isReactive;G.isReadonly=ie.isReadonly;G.isRef=ie.isRef;G.isShallow=ie.isShallow;G.markRaw=ie.markRaw;G.onScopeDispose=ie.onScopeDispose;G.onWatcherCleanup=ie.onWatcherCleanup;G.proxyRefs=ie.proxyRefs;G.reactive=ie.reactive;G.readonly=ie.readonly;G.ref=ie.ref;G.shallowReactive=ie.shallowReactive;G.shallowReadonly=ie.shallowReadonly;G.shallowRef=ie.shallowRef;G.stop=ie.stop;G.toRaw=ie.toRaw;G.toRef=ie.toRef;G.toRefs=ie.toRefs;G.toValue=ie.toValue;G.triggerRef=ie.triggerRef;G.unref=ie.unref;G.camelize=y.camelize;G.capitalize=y.capitalize;G.normalizeClass=y.normalizeClass;G.normalizeProps=y.normalizeProps;G.normalizeStyle=y.normalizeStyle;G.toDisplayString=y.toDisplayString;G.toHandlerKey=y.toHandlerKey;G.BaseTransition=QT;G.BaseTransitionPropsValidators=vp;G.Comment=ht;G.DeprecationTypes=HM;G.ErrorCodes=HT;G.ErrorTypeStrings=LM;G.Fragment=Mt;G.KeepAlive=gA;G.Static=Ji;G.Suspense=hM;G.Teleport=ZT;G.Text=ei;G.assertNumber=GT;G.callWithAsyncErrorHandling=mn;G.callWithErrorHandling=er;G.cloneVNode=Rn;G.compatUtils=GM;G.computed=pm;G.createBlock=Io;G.createCommentVNode=SM;G.createElementBlock=EM;G.createElementVNode=Tc;G.createHydrationRenderer=tM;G.createPropsRestProxy=BA;G.createRenderer=eM;G.createSlots=SA;G.createStaticVNode=bM;G.createTextVNode=Ac;G.createVNode=ut;G.defineAsyncComponent=pA;G.defineComponent=Tp;G.defineEmits=RA;G.defineExpose=CA;G.defineModel=OA;G.defineOptions=IA;G.defineProps=wA;G.defineSlots=PA;G.devtools=FM;G.getCurrentInstance=ti;G.getTransitionRawChildren=hc;G.guardReactiveProps=am;G.h=PM;G.handleError=Ci;G.hasInjectionContext=qA;G.hydrateOnIdle=lA;G.hydrateOnInteraction=fA;G.hydrateOnMediaQuery=dA;G.hydrateOnVisible=uA;G.initCustomFormatter=OM;G.inject=Xr;G.isMemoSame=mm;G.isRuntimeOnly=RM;G.isVNode=Fn;G.mergeDefaults=FA;G.mergeModels=UA;G.mergeProps=lm;G.nextTick=fp;G.onActivated=Ap;G.onBeforeMount=Rp;G.onBeforeUnmount=Fo;G.onBeforeUpdate=Cp;G.onDeactivated=Mp;G.onErrorCaptured=Dp;G.onMounted=Lo;G.onRenderTracked=Op;G.onRenderTriggered=Pp;G.onServerPrefetch=Ip;G.onUnmounted=gc;G.onUpdated=mc;G.openBlock=es;G.popScopeId=qT;G.provide=Bp;G.pushScopeId=XT;G.queuePostFlushCb=To;G.registerRuntimeCompiler=wM;G.renderList=bA;G.renderSlot=TA;G.resolveComponent=EA;G.resolveDirective=xA;G.resolveDynamicComponent=vA;G.resolveFilter=VM;G.resolveTransitionHooks=Mo;G.setBlockTracking=sc;G.setDevtoolsHook=UM;G.setTransitionHooks=Mi;G.ssrContextKey=jp;G.ssrUtils=kM;G.toHandlers=AA;G.transformVNodeArgs=vM;G.useAttrs=LA;G.useId=eA;G.useModel=oM;G.useSSRContext=Zp;G.useSlots=NA;G.useTemplateRef=tA;G.useTransitionState=Ep;G.version=gm;G.warn=NM;G.watch=qr;G.watchEffect=iM;G.watchPostEffect=rM;G.watchSyncEffect=Jp;G.withAsyncContext=kA;G.withCtx=fc;G.withDefaults=DA;G.withDirectives=KT;G.withMemo=DM;G.withScopeId=YT});var Em=ge((x2,ym)=>{"use strict";ym.exports=_m()});var ug=ge(Qe=>{"use strict";Object.defineProperty(Qe,"__esModule",{value:!0});var Ze=Em(),ue=Qs(),Ic,vm=typeof window<"u"&&window.trustedTypes;if(vm)try{Ic=vm.createPolicy("vue",{createHTML:t=>t})}catch{}var Hm=Ic?t=>Ic.createHTML(t):t=>t,zM="http://www.w3.org/2000/svg",WM="http://www.w3.org/1998/Math/MathML",Bn=typeof document<"u"?document:null,xm=Bn&&Bn.createElement("template"),$M={insert:(t,e,n)=>{e.insertBefore(t,n||null)},remove:t=>{let e=t.parentNode;e&&e.removeChild(t)},createElement:(t,e,n,i)=>{let r=e==="svg"?Bn.createElementNS(zM,t):e==="mathml"?Bn.createElementNS(WM,t):n?Bn.createElement(t,{is:n}):Bn.createElement(t);return t==="select"&&i&&i.multiple!=null&&r.setAttribute("multiple",i.multiple),r},createText:t=>Bn.createTextNode(t),createComment:t=>Bn.createComment(t),setText:(t,e)=>{t.nodeValue=e},setElementText:(t,e)=>{t.textContent=e},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>Bn.querySelector(t),setScopeId(t,e){t.setAttribute(e,"")},insertStaticContent(t,e,n,i,r,s){let o=n?n.previousSibling:e.lastChild;if(r&&(r===s||r.nextSibling))for(;e.insertBefore(r.cloneNode(!0),n),!(r===s||!(r=r.nextSibling)););else{xm.innerHTML=Hm(i==="svg"?`<svg>${t}</svg>`:i==="mathml"?`<math>${t}</math>`:t);let a=xm.content;if(i==="svg"||i==="mathml"){let l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,n)}return[o?o.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}},ni="transition",rs="animation",tr=Symbol("_vtc"),zm={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Wm=ue.extend({},Ze.BaseTransitionPropsValidators,zm),XM=t=>(t.displayName="Transition",t.props=Wm,t),qM=XM((t,{slots:e})=>Ze.h(Ze.BaseTransition,$m(t),e)),Ii=(t,e=[])=>{ue.isArray(t)?t.forEach(n=>n(...e)):t&&t(...e)},bm=t=>t?ue.isArray(t)?t.some(e=>e.length>1):t.length>1:!1;function $m(t){let e={};for(let m in t)m in zm||(e[m]=t[m]);if(t.css===!1)return e;let{name:n="v",type:i,duration:r,enterFromClass:s=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:a=`${n}-enter-to`,appearFromClass:l=s,appearActiveClass:c=o,appearToClass:u=a,leaveFromClass:d=`${n}-leave-from`,leaveActiveClass:h=`${n}-leave-active`,leaveToClass:f=`${n}-leave-to`}=t,p=YM(r),g=p&&p[0],S=p&&p[1],{onBeforeEnter:v,onEnter:M,onEnterCancelled:_,onLeave:b,onLeaveCancelled:w,onBeforeAppear:U=v,onAppear:H=M,onAppearCancelled:$=_}=e,F=(m,E,O,z)=>{m._enterCancelled=z,ii(m,E?u:a),ii(m,E?c:o),O&&O()},R=(m,E)=>{m._isLeaving=!1,ii(m,d),ii(m,f),ii(m,h),E&&E()},I=m=>(E,O)=>{let z=m?H:M,P=()=>F(E,m,O);Ii(z,[E,P]),Sm(()=>{ii(E,m?l:s),Cn(E,m?u:a),bm(z)||Tm(E,i,g,P)})};return ue.extend(e,{onBeforeEnter(m){Ii(v,[m]),Cn(m,s),Cn(m,o)},onBeforeAppear(m){Ii(U,[m]),Cn(m,l),Cn(m,c)},onEnter:I(!1),onAppear:I(!0),onLeave(m,E){m._isLeaving=!0;let O=()=>R(m,E);Cn(m,d),m._enterCancelled?(Cn(m,h),Pc()):(Pc(),Cn(m,h)),Sm(()=>{m._isLeaving&&(ii(m,d),Cn(m,f),bm(b)||Tm(m,i,S,O))}),Ii(b,[m,O])},onEnterCancelled(m){F(m,!1,void 0,!0),Ii(_,[m])},onAppearCancelled(m){F(m,!0,void 0,!0),Ii($,[m])},onLeaveCancelled(m){R(m),Ii(w,[m])}})}function YM(t){if(t==null)return null;if(ue.isObject(t))return[wc(t.enter),wc(t.leave)];{let e=wc(t);return[e,e]}}function wc(t){return ue.toNumber(t)}function Cn(t,e){e.split(/\s+/).forEach(n=>n&&t.classList.add(n)),(t[tr]||(t[tr]=new Set)).add(e)}function ii(t,e){e.split(/\s+/).forEach(i=>i&&t.classList.remove(i));let n=t[tr];n&&(n.delete(e),n.size||(t[tr]=void 0))}function Sm(t){requestAnimationFrame(()=>{requestAnimationFrame(t)})}var KM=0;function Tm(t,e,n,i){let r=t._endId=++KM,s=()=>{r===t._endId&&i()};if(n!=null)return setTimeout(s,n);let{type:o,timeout:a,propCount:l}=Xm(t,e);if(!o)return i();let c=o+"end",u=0,d=()=>{t.removeEventListener(c,h),s()},h=f=>{f.target===t&&++u>=l&&d()};setTimeout(()=>{u<l&&d()},a+1),t.addEventListener(c,h)}function Xm(t,e){let n=window.getComputedStyle(t),i=p=>(n[p]||"").split(", "),r=i(`${ni}Delay`),s=i(`${ni}Duration`),o=Am(r,s),a=i(`${rs}Delay`),l=i(`${rs}Duration`),c=Am(a,l),u=null,d=0,h=0;e===ni?o>0&&(u=ni,d=o,h=s.length):e===rs?c>0&&(u=rs,d=c,h=l.length):(d=Math.max(o,c),u=d>0?o>c?ni:rs:null,h=u?u===ni?s.length:l.length:0);let f=u===ni&&/\b(transform|all)(,|$)/.test(i(`${ni}Property`).toString());return{type:u,timeout:d,propCount:h,hasTransform:f}}function Am(t,e){for(;t.length<e.length;)t=t.concat(t);return Math.max(...e.map((n,i)=>Mm(n)+Mm(t[i])))}function Mm(t){return t==="auto"?0:Number(t.slice(0,-1).replace(",","."))*1e3}function Pc(){return document.body.offsetHeight}function jM(t,e,n){let i=t[tr];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?t.removeAttribute("class"):n?t.setAttribute("class",e):t.className=e}var Go=Symbol("_vod"),qm=Symbol("_vsh"),Ym={beforeMount(t,{value:e},{transition:n}){t[Go]=t.style.display==="none"?"":t.style.display,n&&e?n.beforeEnter(t):ss(t,e)},mounted(t,{value:e},{transition:n}){n&&e&&n.enter(t)},updated(t,{value:e,oldValue:n},{transition:i}){!e!=!n&&(i?e?(i.beforeEnter(t),ss(t,!0),i.enter(t)):i.leave(t,()=>{ss(t,!1)}):ss(t,e))},beforeUnmount(t,{value:e}){ss(t,e)}};function ss(t,e){t.style.display=e?t[Go]:"none",t[qm]=!e}function ZM(){Ym.getSSRProps=({value:t})=>{if(!t)return{style:{display:"none"}}}}var JM=Symbol("");function QM(t){}var e1=/(^|;)\s*display\s*:/;function t1(t,e,n){let i=t.style,r=ue.isString(n),s=!1;if(n&&!r){if(e)if(ue.isString(e))for(let o of e.split(";")){let a=o.slice(0,o.indexOf(":")).trim();n[a]==null&&Vo(i,a,"")}else for(let o in e)n[o]==null&&Vo(i,o,"");for(let o in n)o==="display"&&(s=!0),Vo(i,o,n[o])}else if(r){if(e!==n){let o=i[JM];o&&(n+=";"+o),i.cssText=n,s=e1.test(n)}}else e&&t.removeAttribute("style");Go in t&&(t[Go]=s?i.display:"",t[qm]&&(i.display="none"))}var wm=/\s*!important$/;function Vo(t,e,n){if(ue.isArray(n))n.forEach(i=>Vo(t,e,i));else if(n==null&&(n=""),e.startsWith("--"))t.setProperty(e,n);else{let i=n1(t,e);wm.test(n)?t.setProperty(ue.hyphenate(i),n.replace(wm,""),"important"):t[i]=n}}var Rm=["Webkit","Moz","ms"],Rc={};function n1(t,e){let n=Rc[e];if(n)return n;let i=Ze.camelize(e);if(i!=="filter"&&i in t)return Rc[e]=i;i=ue.capitalize(i);for(let r=0;r<Rm.length;r++){let s=Rm[r]+i;if(s in t)return Rc[e]=s}return e}var Cm="http://www.w3.org/1999/xlink";function Im(t,e,n,i,r,s=ue.isSpecialBooleanAttr(e)){i&&e.startsWith("xlink:")?n==null?t.removeAttributeNS(Cm,e.slice(6,e.length)):t.setAttributeNS(Cm,e,n):n==null||s&&!ue.includeBooleanAttr(n)?t.removeAttribute(e):t.setAttribute(e,s?"":ue.isSymbol(n)?String(n):n)}function Pm(t,e,n,i,r){if(e==="innerHTML"||e==="textContent"){n!=null&&(t[e]=e==="innerHTML"?Hm(n):n);return}let s=t.tagName;if(e==="value"&&s!=="PROGRESS"&&!s.includes("-")){let a=s==="OPTION"?t.getAttribute("value")||"":t.value,l=n==null?t.type==="checkbox"?"on":"":String(n);(a!==l||!("_value"in t))&&(t.value=l),n==null&&t.removeAttribute(e),t._value=n;return}let o=!1;if(n===""||n==null){let a=typeof t[e];a==="boolean"?n=ue.includeBooleanAttr(n):n==null&&a==="string"?(n="",o=!0):a==="number"&&(n=0,o=!0)}try{t[e]=n}catch{}o&&t.removeAttribute(r||e)}function kn(t,e,n,i){t.addEventListener(e,n,i)}function i1(t,e,n,i){t.removeEventListener(e,n,i)}var Om=Symbol("_vei");function r1(t,e,n,i,r=null){let s=t[Om]||(t[Om]={}),o=s[e];if(i&&o)o.value=i;else{let[a,l]=s1(e);if(i){let c=s[e]=l1(i,r);kn(t,a,c,l)}else o&&(i1(t,a,o,l),s[e]=void 0)}}var Dm=/(?:Once|Passive|Capture)$/;function s1(t){let e;if(Dm.test(t)){e={};let i;for(;i=t.match(Dm);)t=t.slice(0,t.length-i[0].length),e[i[0].toLowerCase()]=!0}return[t[2]===":"?t.slice(3):ue.hyphenate(t.slice(2)),e]}var Cc=0,o1=Promise.resolve(),a1=()=>Cc||(o1.then(()=>Cc=0),Cc=Date.now());function l1(t,e){let n=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=n.attached)return;Ze.callWithAsyncErrorHandling(c1(i,n.value),e,5,[i])};return n.value=t,n.attached=a1(),n}function c1(t,e){if(ue.isArray(e)){let n=t.stopImmediatePropagation;return t.stopImmediatePropagation=()=>{n.call(t),t._stopped=!0},e.map(i=>r=>!r._stopped&&i&&i(r))}else return e}var Nm=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)>96&&t.charCodeAt(2)<123,u1=(t,e,n,i,r,s)=>{let o=r==="svg";e==="class"?jM(t,i,o):e==="style"?t1(t,n,i):ue.isOn(e)?ue.isModelListener(e)||r1(t,e,n,i,s):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):d1(t,e,i,o))?(Pm(t,e,i),!t.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Im(t,e,i,o,s,e!=="value")):t._isVueCE&&(/[A-Z]/.test(e)||!ue.isString(i))?Pm(t,ue.camelize(e),i,s,e):(e==="true-value"?t._trueValue=i:e==="false-value"&&(t._falseValue=i),Im(t,e,i,o))};function d1(t,e,n,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in t&&Nm(e)&&ue.isFunction(n));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="form"||e==="list"&&t.tagName==="INPUT"||e==="type"&&t.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){let r=t.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return Nm(e)&&ue.isString(n)?!1:e in t}var Lm={};function Km(t,e,n){let i=Ze.defineComponent(t,e);ue.isPlainObject(i)&&ue.extend(i,e);class r extends Ho{constructor(o){super(i,o,n)}}return r.def=i,r}var f1=(t,e)=>Km(t,e,ag),h1=typeof HTMLElement<"u"?HTMLElement:class{},Ho=class t extends h1{constructor(e,n={},i=Oc){super(),this._def=e,this._props=n,this._createApp=i,this._isVueCE=!0,this._instance=null,this._app=null,this._nonce=this._def.nonce,this._connected=!1,this._resolved=!1,this._numberProps=null,this._styleChildren=new WeakSet,this._ob=null,this.shadowRoot&&i!==Oc?this._root=this.shadowRoot:e.shadowRoot!==!1?(this.attachShadow({mode:"open"}),this._root=this.shadowRoot):this._root=this}connectedCallback(){if(!this.isConnected)return;!this.shadowRoot&&!this._resolved&&this._parseSlots(),this._connected=!0;let e=this;for(;e=e&&(e.parentNode||e.host);)if(e instanceof t){this._parent=e;break}this._instance||(this._resolved?this._mount(this._def):e&&e._pendingResolve?this._pendingResolve=e._pendingResolve.then(()=>{this._pendingResolve=void 0,this._resolveDef()}):this._resolveDef())}_setParent(e=this._parent){e&&(this._instance.parent=e._instance,this._inheritParentContext(e))}_inheritParentContext(e=this._parent){e&&this._app&&Object.setPrototypeOf(this._app._context.provides,e._instance.provides)}disconnectedCallback(){this._connected=!1,Ze.nextTick(()=>{this._connected||(this._ob&&(this._ob.disconnect(),this._ob=null),this._app&&this._app.unmount(),this._instance&&(this._instance.ce=void 0),this._app=this._instance=null)})}_resolveDef(){if(this._pendingResolve)return;for(let i=0;i<this.attributes.length;i++)this._setAttr(this.attributes[i].name);this._ob=new MutationObserver(i=>{for(let r of i)this._setAttr(r.attributeName)}),this._ob.observe(this,{attributes:!0});let e=(i,r=!1)=>{this._resolved=!0,this._pendingResolve=void 0;let{props:s,styles:o}=i,a;if(s&&!ue.isArray(s))for(let l in s){let c=s[l];(c===Number||c&&c.type===Number)&&(l in this._props&&(this._props[l]=ue.toNumber(this._props[l])),(a||(a=Object.create(null)))[ue.camelize(l)]=!0)}this._numberProps=a,this._resolveProps(i),this.shadowRoot&&this._applyStyles(o),this._mount(i)},n=this._def.__asyncLoader;n?this._pendingResolve=n().then(i=>e(this._def=i,!0)):e(this._def)}_mount(e){this._app=this._createApp(e),this._inheritParentContext(),e.configureApp&&e.configureApp(this._app),this._app._ceVNode=this._createVNode(),this._app.mount(this._root);let n=this._instance&&this._instance.exposed;if(n)for(let i in n)ue.hasOwn(this,i)||Object.defineProperty(this,i,{get:()=>Ze.unref(n[i])})}_resolveProps(e){let{props:n}=e,i=ue.isArray(n)?n:Object.keys(n||{});for(let r of Object.keys(this))r[0]!=="_"&&i.includes(r)&&this._setProp(r,this[r]);for(let r of i.map(ue.camelize))Object.defineProperty(this,r,{get(){return this._getProp(r)},set(s){this._setProp(r,s,!0,!0)}})}_setAttr(e){if(e.startsWith("data-v-"))return;let n=this.hasAttribute(e),i=n?this.getAttribute(e):Lm,r=ue.camelize(e);n&&this._numberProps&&this._numberProps[r]&&(i=ue.toNumber(i)),this._setProp(r,i,!1,!0)}_getProp(e){return this._props[e]}_setProp(e,n,i=!0,r=!1){if(n!==this._props[e]&&(n===Lm?delete this._props[e]:(this._props[e]=n,e==="key"&&this._app&&(this._app._ceVNode.key=n)),r&&this._instance&&this._update(),i)){let s=this._ob;s&&s.disconnect(),n===!0?this.setAttribute(ue.hyphenate(e),""):typeof n=="string"||typeof n=="number"?this.setAttribute(ue.hyphenate(e),n+""):n||this.removeAttribute(ue.hyphenate(e)),s&&s.observe(this,{attributes:!0})}}_update(){let e=this._createVNode();this._app&&(e.appContext=this._app._context),og(e,this._root)}_createVNode(){let e={};this.shadowRoot||(e.onVnodeMounted=e.onVnodeUpdated=this._renderSlots.bind(this));let n=Ze.createVNode(this._def,ue.extend(e,this._props));return this._instance||(n.ce=i=>{this._instance=i,i.ce=this,i.isCE=!0;let r=(s,o)=>{this.dispatchEvent(new CustomEvent(s,ue.isPlainObject(o[0])?ue.extend({detail:o},o[0]):{detail:o}))};i.emit=(s,...o)=>{r(s,o),ue.hyphenate(s)!==s&&r(ue.hyphenate(s),o)},this._setParent()}),n}_applyStyles(e,n){if(!e)return;if(n){if(n===this._def||this._styleChildren.has(n))return;this._styleChildren.add(n)}let i=this._nonce;for(let r=e.length-1;r>=0;r--){let s=document.createElement("style");i&&s.setAttribute("nonce",i),s.textContent=e[r],this.shadowRoot.prepend(s)}}_parseSlots(){let e=this._slots={},n;for(;n=this.firstChild;){let i=n.nodeType===1&&n.getAttribute("slot")||"default";(e[i]||(e[i]=[])).push(n),this.removeChild(n)}}_renderSlots(){let e=(this._teleportTarget||this).querySelectorAll("slot"),n=this._instance.type.__scopeId;for(let i=0;i<e.length;i++){let r=e[i],s=r.getAttribute("name")||"default",o=this._slots[s],a=r.parentNode;if(o)for(let l of o){if(n&&l.nodeType===1){let c=n+"-s",u=document.createTreeWalker(l,1);l.setAttribute(c,"");let d;for(;d=u.nextNode();)d.setAttribute(c,"")}a.insertBefore(l,r)}else for(;r.firstChild;)a.insertBefore(r.firstChild,r);a.removeChild(r)}}_injectChildStyle(e){this._applyStyles(e.styles,e)}_removeChildStyle(e){}};function jm(t){let e=Ze.getCurrentInstance(),n=e&&e.ce;return n||null}function p1(){let t=jm();return t&&t.shadowRoot}function m1(t="$style"){{let e=Ze.getCurrentInstance();if(!e)return ue.EMPTY_OBJ;let n=e.type.__cssModules;if(!n)return ue.EMPTY_OBJ;let i=n[t];return i||ue.EMPTY_OBJ}}var Zm=new WeakMap,Jm=new WeakMap,zo=Symbol("_moveCb"),Fm=Symbol("_enterCb"),g1=t=>(delete t.props.mode,t),_1=g1({name:"TransitionGroup",props:ue.extend({},Wm,{tag:String,moveClass:String}),setup(t,{slots:e}){let n=Ze.getCurrentInstance(),i=Ze.useTransitionState(),r,s;return Ze.onUpdated(()=>{if(!r.length)return;let o=t.moveClass||`${t.name||"v"}-move`;if(!b1(r[0].el,n.vnode.el,o)){r=[];return}r.forEach(E1),r.forEach(v1);let a=r.filter(x1);Pc(),a.forEach(l=>{let c=l.el,u=c.style;Cn(c,o),u.transform=u.webkitTransform=u.transitionDuration="";let d=c[zo]=h=>{h&&h.target!==c||(!h||/transform$/.test(h.propertyName))&&(c.removeEventListener("transitionend",d),c[zo]=null,ii(c,o))};c.addEventListener("transitionend",d)}),r=[]}),()=>{let o=Ze.toRaw(t),a=$m(o),l=o.tag||Ze.Fragment;if(r=[],s)for(let c=0;c<s.length;c++){let u=s[c];u.el&&u.el instanceof Element&&(r.push(u),Ze.setTransitionHooks(u,Ze.resolveTransitionHooks(u,a,i,n)),Zm.set(u,u.el.getBoundingClientRect()))}s=e.default?Ze.getTransitionRawChildren(e.default()):[];for(let c=0;c<s.length;c++){let u=s[c];u.key!=null&&Ze.setTransitionHooks(u,Ze.resolveTransitionHooks(u,a,i,n))}return Ze.createVNode(l,null,s)}}}),y1=_1;function E1(t){let e=t.el;e[zo]&&e[zo](),e[Fm]&&e[Fm]()}function v1(t){Jm.set(t,t.el.getBoundingClientRect())}function x1(t){let e=Zm.get(t),n=Jm.get(t),i=e.left-n.left,r=e.top-n.top;if(i||r){let s=t.el.style;return s.transform=s.webkitTransform=`translate(${i}px,${r}px)`,s.transitionDuration="0s",t}}function b1(t,e,n){let i=t.cloneNode(),r=t[tr];r&&r.forEach(a=>{a.split(/\s+/).forEach(l=>l&&i.classList.remove(l))}),n.split(/\s+/).forEach(a=>a&&i.classList.add(a)),i.style.display="none";let s=e.nodeType===1?e:e.parentNode;s.appendChild(i);let{hasTransform:o}=Xm(i);return s.removeChild(i),o}var ri=t=>{let e=t.props["onUpdate:modelValue"]||!1;return ue.isArray(e)?n=>ue.invokeArrayFns(e,n):e};function S1(t){t.target.composing=!0}function Um(t){let e=t.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}var an=Symbol("_assign"),Wo={created(t,{modifiers:{lazy:e,trim:n,number:i}},r){t[an]=ri(r);let s=i||r.props&&r.props.type==="number";kn(t,e?"change":"input",o=>{if(o.target.composing)return;let a=t.value;n&&(a=a.trim()),s&&(a=ue.looseToNumber(a)),t[an](a)}),n&&kn(t,"change",()=>{t.value=t.value.trim()}),e||(kn(t,"compositionstart",S1),kn(t,"compositionend",Um),kn(t,"change",Um))},mounted(t,{value:e}){t.value=e??""},beforeUpdate(t,{value:e,oldValue:n,modifiers:{lazy:i,trim:r,number:s}},o){if(t[an]=ri(o),t.composing)return;let a=(s||t.type==="number")&&!/^0\d/.test(t.value)?ue.looseToNumber(t.value):t.value,l=e??"";a!==l&&(document.activeElement===t&&t.type!=="range"&&(i&&e===n||r&&t.value.trim()===l)||(t.value=l))}},Dc={deep:!0,created(t,e,n){t[an]=ri(n),kn(t,"change",()=>{let i=t._modelValue,r=nr(t),s=t.checked,o=t[an];if(ue.isArray(i)){let a=ue.looseIndexOf(i,r),l=a!==-1;if(s&&!l)o(i.concat(r));else if(!s&&l){let c=[...i];c.splice(a,1),o(c)}}else if(ue.isSet(i)){let a=new Set(i);s?a.add(r):a.delete(r),o(a)}else o(eg(t,s))})},mounted:Bm,beforeUpdate(t,e,n){t[an]=ri(n),Bm(t,e,n)}};function Bm(t,{value:e,oldValue:n},i){t._modelValue=e;let r;if(ue.isArray(e))r=ue.looseIndexOf(e,i.props.value)>-1;else if(ue.isSet(e))r=e.has(i.props.value);else{if(e===n)return;r=ue.looseEqual(e,eg(t,!0))}t.checked!==r&&(t.checked=r)}var Nc={created(t,{value:e},n){t.checked=ue.looseEqual(e,n.props.value),t[an]=ri(n),kn(t,"change",()=>{t[an](nr(t))})},beforeUpdate(t,{value:e,oldValue:n},i){t[an]=ri(i),e!==n&&(t.checked=ue.looseEqual(e,i.props.value))}},Qm={deep:!0,created(t,{value:e,modifiers:{number:n}},i){let r=ue.isSet(e);kn(t,"change",()=>{let s=Array.prototype.filter.call(t.options,o=>o.selected).map(o=>n?ue.looseToNumber(nr(o)):nr(o));t[an](t.multiple?r?new Set(s):s:s[0]),t._assigning=!0,Ze.nextTick(()=>{t._assigning=!1})}),t[an]=ri(i)},mounted(t,{value:e}){km(t,e)},beforeUpdate(t,e,n){t[an]=ri(n)},updated(t,{value:e}){t._assigning||km(t,e)}};function km(t,e){let n=t.multiple,i=ue.isArray(e);if(!(n&&!i&&!ue.isSet(e))){for(let r=0,s=t.options.length;r<s;r++){let o=t.options[r],a=nr(o);if(n)if(i){let l=typeof a;l==="string"||l==="number"?o.selected=e.some(c=>String(c)===String(a)):o.selected=ue.looseIndexOf(e,a)>-1}else o.selected=e.has(a);else if(ue.looseEqual(nr(o),e)){t.selectedIndex!==r&&(t.selectedIndex=r);return}}!n&&t.selectedIndex!==-1&&(t.selectedIndex=-1)}}function nr(t){return"_value"in t?t._value:t.value}function eg(t,e){let n=e?"_trueValue":"_falseValue";return n in t?t[n]:e}var tg={created(t,e,n){ko(t,e,n,null,"created")},mounted(t,e,n){ko(t,e,n,null,"mounted")},beforeUpdate(t,e,n,i){ko(t,e,n,i,"beforeUpdate")},updated(t,e,n,i){ko(t,e,n,i,"updated")}};function ng(t,e){switch(t){case"SELECT":return Qm;case"TEXTAREA":return Wo;default:switch(e){case"checkbox":return Dc;case"radio":return Nc;default:return Wo}}}function ko(t,e,n,i,r){let o=ng(t.tagName,n.props&&n.props.type)[r];o&&o(t,e,n,i)}function T1(){Wo.getSSRProps=({value:t})=>({value:t}),Nc.getSSRProps=({value:t},e)=>{if(e.props&&ue.looseEqual(e.props.value,t))return{checked:!0}},Dc.getSSRProps=({value:t},e)=>{if(ue.isArray(t)){if(e.props&&ue.looseIndexOf(t,e.props.value)>-1)return{checked:!0}}else if(ue.isSet(t)){if(e.props&&t.has(e.props.value))return{checked:!0}}else if(t)return{checked:!0}},tg.getSSRProps=(t,e)=>{if(typeof e.type!="string")return;let n=ng(e.type.toUpperCase(),e.props&&e.props.type);if(n.getSSRProps)return n.getSSRProps(t,e)}}var A1=["ctrl","shift","alt","meta"],M1={stop:t=>t.stopPropagation(),prevent:t=>t.preventDefault(),self:t=>t.target!==t.currentTarget,ctrl:t=>!t.ctrlKey,shift:t=>!t.shiftKey,alt:t=>!t.altKey,meta:t=>!t.metaKey,left:t=>"button"in t&&t.button!==0,middle:t=>"button"in t&&t.button!==1,right:t=>"button"in t&&t.button!==2,exact:(t,e)=>A1.some(n=>t[`${n}Key`]&&!e.includes(n))},w1=(t,e)=>{let n=t._withMods||(t._withMods={}),i=e.join(".");return n[i]||(n[i]=(r,...s)=>{for(let o=0;o<e.length;o++){let a=M1[e[o]];if(a&&a(r,e))return}return t(r,...s)})},R1={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},C1=(t,e)=>{let n=t._withKeys||(t._withKeys={}),i=e.join(".");return n[i]||(n[i]=r=>{if(!("key"in r))return;let s=ue.hyphenate(r.key);if(e.some(o=>o===s||R1[o]===s))return t(r)})},ig=ue.extend({patchProp:u1},$M),os,Vm=!1;function rg(){return os||(os=Ze.createRenderer(ig))}function sg(){return os=Vm?os:Ze.createHydrationRenderer(ig),Vm=!0,os}var og=(...t)=>{rg().render(...t)},I1=(...t)=>{sg().hydrate(...t)},Oc=(...t)=>{let e=rg().createApp(...t),{mount:n}=e;return e.mount=i=>{let r=cg(i);if(!r)return;let s=e._component;!ue.isFunction(s)&&!s.render&&!s.template&&(s.template=r.innerHTML),r.nodeType===1&&(r.textContent="");let o=n(r,!1,lg(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),o},e},ag=(...t)=>{let e=sg().createApp(...t),{mount:n}=e;return e.mount=i=>{let r=cg(i);if(r)return n(r,!0,lg(r))},e};function lg(t){if(t instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&t instanceof MathMLElement)return"mathml"}function cg(t){return ue.isString(t)?document.querySelector(t):t}var Gm=!1,P1=()=>{Gm||(Gm=!0,T1(),ZM())};Qe.Transition=qM;Qe.TransitionGroup=y1;Qe.VueElement=Ho;Qe.createApp=Oc;Qe.createSSRApp=ag;Qe.defineCustomElement=Km;Qe.defineSSRCustomElement=f1;Qe.hydrate=I1;Qe.initDirectivesForSSR=P1;Qe.render=og;Qe.useCssModule=m1;Qe.useCssVars=QM;Qe.useHost=jm;Qe.useShadowRoot=p1;Qe.vModelCheckbox=Dc;Qe.vModelDynamic=tg;Qe.vModelRadio=Nc;Qe.vModelSelect=Qm;Qe.vModelText=Wo;Qe.vShow=Ym;Qe.withKeys=C1;Qe.withModifiers=w1;Object.keys(Ze).forEach(function(t){t!=="default"&&!Object.prototype.hasOwnProperty.call(Qe,t)&&(Qe[t]=Ze[t])})});var Lc=ge((T2,dg)=>{"use strict";dg.exports=ug()});var We=ge((w2,vg)=>{"use strict";var N1=Object.create,$o=Object.defineProperty,L1=Object.getOwnPropertyDescriptor,Fc=Object.getOwnPropertyNames,F1=Object.getPrototypeOf,U1=Object.prototype.hasOwnProperty,B1=(t,e)=>function(){return t&&(e=(0,t[Fc(t)[0]])(t=0)),e},k1=(t,e)=>function(){return e||(0,t[Fc(t)[0]])((e={exports:{}}).exports,e),e.exports},V1=(t,e)=>{for(var n in e)$o(t,n,{get:e[n],enumerable:!0})},hg=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Fc(e))!U1.call(t,r)&&r!==n&&$o(t,r,{get:()=>e[r],enumerable:!(i=L1(e,r))||i.enumerable});return t},G1=(t,e,n)=>(n=t!=null?N1(F1(t)):{},hg(e||!t||!t.__esModule?$o(n,"default",{value:t,enumerable:!0}):n,t)),H1=t=>hg($o({},"__esModule",{value:!0}),t),ls=B1({"../../node_modules/.pnpm/tsup@8.4.0_@microsoft+api-extractor@7.51.1_@types+node@22.13.14__jiti@2.4.2_postcss@8.5_96eb05a9d65343021e53791dd83f3773/node_modules/tsup/assets/cjs_shims.js"(){"use strict"}}),z1=k1({"../../node_modules/.pnpm/rfdc@1.4.1/node_modules/rfdc/index.js"(t,e){"use strict";ls(),e.exports=i;function n(s){return s instanceof Buffer?Buffer.from(s):new s.constructor(s.buffer.slice(),s.byteOffset,s.length)}function i(s){if(s=s||{},s.circles)return r(s);let o=new Map;if(o.set(Date,d=>new Date(d)),o.set(Map,(d,h)=>new Map(l(Array.from(d),h))),o.set(Set,(d,h)=>new Set(l(Array.from(d),h))),s.constructorHandlers)for(let d of s.constructorHandlers)o.set(d[0],d[1]);let a=null;return s.proto?u:c;function l(d,h){let f=Object.keys(d),p=new Array(f.length);for(let g=0;g<f.length;g++){let S=f[g],v=d[S];typeof v!="object"||v===null?p[S]=v:v.constructor!==Object&&(a=o.get(v.constructor))?p[S]=a(v,h):ArrayBuffer.isView(v)?p[S]=n(v):p[S]=h(v)}return p}function c(d){if(typeof d!="object"||d===null)return d;if(Array.isArray(d))return l(d,c);if(d.constructor!==Object&&(a=o.get(d.constructor)))return a(d,c);let h={};for(let f in d){if(Object.hasOwnProperty.call(d,f)===!1)continue;let p=d[f];typeof p!="object"||p===null?h[f]=p:p.constructor!==Object&&(a=o.get(p.constructor))?h[f]=a(p,c):ArrayBuffer.isView(p)?h[f]=n(p):h[f]=c(p)}return h}function u(d){if(typeof d!="object"||d===null)return d;if(Array.isArray(d))return l(d,u);if(d.constructor!==Object&&(a=o.get(d.constructor)))return a(d,u);let h={};for(let f in d){let p=d[f];typeof p!="object"||p===null?h[f]=p:p.constructor!==Object&&(a=o.get(p.constructor))?h[f]=a(p,u):ArrayBuffer.isView(p)?h[f]=n(p):h[f]=u(p)}return h}}function r(s){let o=[],a=[],l=new Map;if(l.set(Date,f=>new Date(f)),l.set(Map,(f,p)=>new Map(u(Array.from(f),p))),l.set(Set,(f,p)=>new Set(u(Array.from(f),p))),s.constructorHandlers)for(let f of s.constructorHandlers)l.set(f[0],f[1]);let c=null;return s.proto?h:d;function u(f,p){let g=Object.keys(f),S=new Array(g.length);for(let v=0;v<g.length;v++){let M=g[v],_=f[M];if(typeof _!="object"||_===null)S[M]=_;else if(_.constructor!==Object&&(c=l.get(_.constructor)))S[M]=c(_,p);else if(ArrayBuffer.isView(_))S[M]=n(_);else{let b=o.indexOf(_);b!==-1?S[M]=a[b]:S[M]=p(_)}}return S}function d(f){if(typeof f!="object"||f===null)return f;if(Array.isArray(f))return u(f,d);if(f.constructor!==Object&&(c=l.get(f.constructor)))return c(f,d);let p={};o.push(f),a.push(p);for(let g in f){if(Object.hasOwnProperty.call(f,g)===!1)continue;let S=f[g];if(typeof S!="object"||S===null)p[g]=S;else if(S.constructor!==Object&&(c=l.get(S.constructor)))p[g]=c(S,d);else if(ArrayBuffer.isView(S))p[g]=n(S);else{let v=o.indexOf(S);v!==-1?p[g]=a[v]:p[g]=d(S)}}return o.pop(),a.pop(),p}function h(f){if(typeof f!="object"||f===null)return f;if(Array.isArray(f))return u(f,h);if(f.constructor!==Object&&(c=l.get(f.constructor)))return c(f,h);let p={};o.push(f),a.push(p);for(let g in f){let S=f[g];if(typeof S!="object"||S===null)p[g]=S;else if(S.constructor!==Object&&(c=l.get(S.constructor)))p[g]=c(S,h);else if(ArrayBuffer.isView(S))p[g]=n(S);else{let v=o.indexOf(S);v!==-1?p[g]=a[v]:p[g]=h(S)}}return o.pop(),a.pop(),p}}}}),pg={};V1(pg,{BROADCAST_CHANNEL_NAME:()=>q1,NOOP:()=>Z1,VIEW_MODE_STORAGE_KEY:()=>W1,VITE_PLUGIN_CLIENT_URL_STORAGE_KEY:()=>X1,VITE_PLUGIN_DETECTED_STORAGE_KEY:()=>$1,basename:()=>ow,camelize:()=>rw,classify:()=>iw,deepClone:()=>uw,isArray:()=>hw,isBrowser:()=>mg,isInChromePanel:()=>gg,isInElectron:()=>yg,isInIframe:()=>_g,isInSeparateWindow:()=>K1,isMacOS:()=>Q1,isMap:()=>mw,isNumeric:()=>J1,isNuxtApp:()=>Y1,isObject:()=>fw,isSet:()=>pw,isUrlString:()=>cw,kebabize:()=>sw,randomStr:()=>dw,sortByKey:()=>aw,target:()=>as});vg.exports=H1(pg);ls();ls();var W1="__vue-devtools-view-mode__",$1="__vue-devtools-vite-plugin-detected__",X1="__vue-devtools-vite-plugin-client-url__",q1="__vue-devtools-broadcast-channel__";ls();var mg=typeof navigator<"u",as=typeof window<"u"?window:typeof globalThis<"u"?globalThis:typeof global<"u"?global:{},gg=typeof as.chrome<"u"&&!!as.chrome.devtools,_g=mg&&as.self!==as.top,fg,yg=typeof navigator<"u"&&((fg=navigator.userAgent)==null?void 0:fg.toLowerCase().includes("electron")),Y1=typeof window<"u"&&!!window.__NUXT__,K1=!_g&&!gg&&!yg;ls();var j1=G1(z1(),1);function Z1(){}var J1=t=>`${+t}`===t,Q1=()=>navigator?.platform?navigator?.platform.toLowerCase().includes("mac"):/Macintosh/.test(navigator.userAgent),ew=/(?:^|[-_/])(\w)/g,tw=/-(\w)/g,nw=/([a-z0-9])([A-Z])/g;function Eg(t,e){return e?e.toUpperCase():""}function iw(t){return t&&`${t}`.replace(ew,Eg)}function rw(t){return t&&t.replace(tw,Eg)}function sw(t){return t&&t.replace(nw,(e,n,i)=>`${n}-${i}`).toLowerCase()}function ow(t,e){let n=t.replace(/^[a-z]:/i,"").replace(/\\/g,"/");n.endsWith(`index${e}`)&&(n=n.replace(`/index${e}`,e));let i=n.lastIndexOf("/"),r=n.substring(i+1);if(e){let s=r.lastIndexOf(e);return r.substring(0,s)}return""}function aw(t){return t&&t.slice().sort((e,n)=>e.key<n.key?-1:e.key>n.key?1:0)}var lw=/^https?:\/\//;function cw(t){return t.startsWith("/")||lw.test(t)}var uw=(0,j1.default)({circles:!0});function dw(){return Math.random().toString(36).slice(2)}function fw(t){return typeof t=="object"&&!Array.isArray(t)&&t!==null}function hw(t){return Array.isArray(t)}function pw(t){return t instanceof Set}function mw(t){return t instanceof Map}});var ir=ge(xg=>{"use strict";var gw={trailing:!0};function _w(t,e=25,n={}){if(n={...gw,...n},!Number.isFinite(e))throw new TypeError("Expected `wait` to be a finite number");let i,r,s=[],o,a,l=(c,u)=>(o=yw(t,c,u),o.finally(()=>{if(o=null,n.trailing&&a&&!r){let d=l(c,a);return a=null,d}}),o);return function(...c){return o?(n.trailing&&(a=c),o):new Promise(u=>{let d=!r&&n.leading;clearTimeout(r),r=setTimeout(()=>{r=null;let h=n.leading?i:l(this,c);for(let f of s)f(h);s=[]},e),d?(i=l(this,c),u(i)):s.push(u)})}}async function yw(t,e,n){return await t.apply(e,n)}xg.debounce=_w});var Bc=ge(Vn=>{"use strict";function cs(t,e={},n){for(let i in t){let r=t[i],s=n?`${n}:${i}`:i;typeof r=="object"&&r!==null?cs(r,e,s):typeof r=="function"&&(e[s]=r)}return e}function Ew(...t){let e={};for(let n of t){let i=cs(n);for(let r in i)e[r]?e[r].push(i[r]):e[r]=[i[r]]}for(let n in e)if(e[n].length>1){let i=e[n];e[n]=(...r)=>Sg(i,s=>s(...r))}else e[n]=e[n][0];return e}function Sg(t,e){return t.reduce((n,i)=>n.then(()=>e(i)),Promise.resolve())}var vw={run:t=>t()},xw=()=>vw,Tg=typeof console.createTask<"u"?console.createTask:xw;function bw(t,e){let n=e.shift(),i=Tg(n);return t.reduce((r,s)=>r.then(()=>i.run(()=>s(...e))),Promise.resolve())}function Sw(t,e){let n=e.shift(),i=Tg(n);return Promise.all(t.map(r=>i.run(()=>r(...e))))}function Tw(t,e){return t.reduce((n,i)=>n.then(()=>i(...e||[])),Promise.resolve())}function Aw(t,e){return Promise.all(t.map(n=>n(...e||[])))}function Uc(t,e){for(let n of[...t])n(e)}var Xo=class{constructor(){this._hooks={},this._before=void 0,this._after=void 0,this._deprecatedMessages=void 0,this._deprecatedHooks={},this.hook=this.hook.bind(this),this.callHook=this.callHook.bind(this),this.callHookWith=this.callHookWith.bind(this)}hook(e,n,i={}){if(!e||typeof n!="function")return()=>{};let r=e,s;for(;this._deprecatedHooks[e];)s=this._deprecatedHooks[e],e=s.to;if(s&&!i.allowDeprecated){let o=s.message;o||(o=`${r} hook has been deprecated`+(s.to?`, please use ${s.to}`:"")),this._deprecatedMessages||(this._deprecatedMessages=new Set),this._deprecatedMessages.has(o)||(console.warn(o),this._deprecatedMessages.add(o))}if(!n.name)try{Object.defineProperty(n,"name",{get:()=>"_"+e.replace(/\W+/g,"_")+"_hook_cb",configurable:!0})}catch{}return this._hooks[e]=this._hooks[e]||[],this._hooks[e].push(n),()=>{n&&(this.removeHook(e,n),n=void 0)}}hookOnce(e,n){let i,r=(...s)=>(typeof i=="function"&&i(),i=void 0,r=void 0,n(...s));return i=this.hook(e,r),i}removeHook(e,n){if(this._hooks[e]){let i=this._hooks[e].indexOf(n);i!==-1&&this._hooks[e].splice(i,1),this._hooks[e].length===0&&delete this._hooks[e]}}deprecateHook(e,n){this._deprecatedHooks[e]=typeof n=="string"?{to:n}:n;let i=this._hooks[e]||[];delete this._hooks[e];for(let r of i)this.hook(e,r)}deprecateHooks(e){Object.assign(this._deprecatedHooks,e);for(let n in e)this.deprecateHook(n,e[n])}addHooks(e){let n=cs(e),i=Object.keys(n).map(r=>this.hook(r,n[r]));return()=>{for(let r of i.splice(0,i.length))r()}}removeHooks(e){let n=cs(e);for(let i in n)this.removeHook(i,n[i])}removeAllHooks(){for(let e in this._hooks)delete this._hooks[e]}callHook(e,...n){return n.unshift(e),this.callHookWith(bw,e,...n)}callHookParallel(e,...n){return n.unshift(e),this.callHookWith(Sw,e,...n)}callHookWith(e,n,...i){let r=this._before||this._after?{name:n,args:i,context:{}}:void 0;this._before&&Uc(this._before,r);let s=e(n in this._hooks?[...this._hooks[n]]:[],i);return s instanceof Promise?s.finally(()=>{this._after&&r&&Uc(this._after,r)}):(this._after&&r&&Uc(this._after,r),s)}beforeEach(e){return this._before=this._before||[],this._before.push(e),()=>{if(this._before!==void 0){let n=this._before.indexOf(e);n!==-1&&this._before.splice(n,1)}}}afterEach(e){return this._after=this._after||[],this._after.push(e),()=>{if(this._after!==void 0){let n=this._after.indexOf(e);n!==-1&&this._after.splice(n,1)}}}};function Mw(){return new Xo}var bg=typeof window<"u";function ww(t,e={}){let n={inspect:bg,group:bg,filter:()=>!0,...e},i=n.filter,r=typeof i=="string"?u=>u.startsWith(i):i,s=n.tag?`[${n.tag}] `:"",o=u=>s+u.name+"".padEnd(u._id,"\0"),a={},l=t.beforeEach(u=>{r!==void 0&&!r(u.name)||(a[u.name]=a[u.name]||0,u._id=a[u.name]++,console.time(o(u)))}),c=t.afterEach(u=>{r!==void 0&&!r(u.name)||(n.group&&console.groupCollapsed(u.name),n.inspect?console.timeLog(o(u),u.args):console.timeEnd(o(u)),n.group&&console.groupEnd(),a[u.name]--)});return{close:()=>{l(),c()}}}Vn.Hookable=Xo;Vn.createDebugger=ww;Vn.createHooks=Mw;Vn.flatHooks=cs;Vn.mergeHooks=Ew;Vn.parallelCaller=Aw;Vn.serial=Sg;Vn.serialCaller=Tw});var Og=ge(us=>{"use strict";var Ag="q",Mg="s";function Cg(t){return t}var Rw=Cg,{clearTimeout:wg,setTimeout:Cw}=globalThis,Iw=Math.random.bind(Math);function Ig(t,e){let{post:n,on:i,off:r=()=>{},eventNames:s=[],serialize:o=Cg,deserialize:a=Rw,resolver:l,bind:c="rpc",timeout:u=6e4}=e,d=!1,h=new Map,f,p;async function g($,F,R,I){if(d)throw new Error(`[birpc] rpc is closed, cannot call "${$}"`);let m={m:$,a:F,t:Ag};I&&(m.o=!0);let E=async se=>n(o(se));if(R){await E(m);return}if(f)try{await f}finally{f=void 0}let{promise:O,resolve:z,reject:P}=Ow(),A=Nw();m.i=A;let D;async function C(se=m){return u>=0&&(D=Cw(()=>{try{if(e.onTimeoutError?.call(p,$,F)!==!0)throw new Error(`[birpc] timeout on calling "${$}"`)}catch(Z){P(Z)}h.delete(A)},u),typeof D=="object"&&(D=D.unref?.())),h.set(A,{resolve:z,reject:P,timeoutId:D,method:$}),await E(se),O}try{e.onRequest?await e.onRequest.call(p,m,C,z):await C()}catch(se){if(e.onGeneralError?.call(p,se)!==!0)throw se;return}finally{wg(D),h.delete(A)}return O}let b={$call:($,...F)=>g($,F,!1),$callOptional:($,...F)=>g($,F,!1,!0),$callEvent:($,...F)=>g($,F,!0),$callRaw:$=>g($.method,$.args,$.event,$.optional),$rejectPendingCalls:U,get $closed(){return d},get $meta(){return e.meta},$close:w,$functions:t};p=new Proxy({},{get($,F){if(Object.prototype.hasOwnProperty.call(b,F))return b[F];if(F==="then"&&!s.includes("then")&&!("then"in t))return;let R=(...m)=>g(F,m,!0);if(s.includes(F))return R.asEvent=R,R;let I=(...m)=>g(F,m,!1);return I.asEvent=R,I}});function w($){d=!0,h.forEach(({reject:F,method:R})=>{let I=new Error(`[birpc] rpc is closed, cannot call "${R}"`);if($)return $.cause??=I,F($);F(I)}),h.clear(),r(H)}function U($){let R=Array.from(h.values()).map(({method:I,reject:m})=>$?$({method:I,reject:m}):m(new Error(`[birpc]: rejected pending call "${I}".`)));return h.clear(),R}async function H($,...F){let R;try{R=a($)}catch(I){if(e.onGeneralError?.call(p,I)!==!0)throw I;return}if(R.t===Ag){let{m:I,a:m,o:E}=R,O,z,P=await(l?l.call(p,I,t[I]):t[I]);if(E&&(P||=()=>{}),!P)z=new Error(`[birpc] function "${I}" not found`);else try{O=await P.apply(c==="rpc"?p:t,m)}catch(A){z=A}if(R.i){if(z&&e.onError&&e.onError.call(p,z,I,m),z&&e.onFunctionError&&e.onFunctionError.call(p,z,I,m)===!0)return;if(!z)try{await n(o({t:Mg,i:R.i,r:O}),...F);return}catch(A){if(z=A,e.onGeneralError?.call(p,A,I,m)!==!0)throw A}try{await n(o({t:Mg,i:R.i,e:z}),...F)}catch(A){if(e.onGeneralError?.call(p,A,I,m)!==!0)throw A}}}else{let{i:I,r:m,e:E}=R,O=h.get(I);O&&(wg(O.timeoutId),E?O.reject(E):O.resolve(m)),h.delete(I)}}return f=i(H),p}var Rg=new WeakMap;function Pg(t,e){return t.map(n=>{let i=Rg.get(n);return i||(i=e(n),Rg.set(n,i)),i})}function Pw(t,e,n={}){let i=()=>typeof e=="function"?e():e,r=(h=i())=>Pg(h,f=>Ig(t,{...n,...f}));function s(h,f,p,g){let S=r();return Promise.all(S.map(v=>v.$callRaw({method:h,args:f,event:p,optional:g})))}function o(h,...f){return s(h,f,!1)}function a(h,...f){return s(h,f,!1,!0)}function l(h,...f){return s(h,f,!0)}let c={$call:o,$callOptional:a,$callEvent:l},u=new Proxy({},{get(h,f){if(Object.prototype.hasOwnProperty.call(c,f))return c[f];let g=r().map(v=>v[f]),S=(...v)=>Promise.all(g.map(M=>M(...v)));return S.asEvent=async(...v)=>{await Promise.all(g.map(M=>M.asEvent(...v)))},S}});function d(h){let f=i();return h?.(f),r(f)}return r(),{get clients(){return r()},functions:t,updateChannels:d,broadcast:u,boardcast:u}}function Ow(){let t,e;return{promise:new Promise((i,r)=>{t=i,e=r}),resolve:t,reject:e}}var Dw="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";function Nw(t=21){let e="",n=t;for(;n--;)e+=Dw[Iw()*64|0];return e}us.DEFAULT_TIMEOUT=6e4;us.cachedMap=Pg;us.createBirpc=Ig;us.createBirpcGroup=Pw});var by=ge((G2,xy)=>{"use strict";var Lw=Object.create,aa=Object.defineProperty,Fw=Object.getOwnPropertyDescriptor,eu=Object.getOwnPropertyNames,Uw=Object.getPrototypeOf,Bw=Object.prototype.hasOwnProperty,kw=(t,e)=>function(){return t&&(e=(0,t[eu(t)[0]])(t=0)),e},Y_=(t,e)=>function(){return e||(0,t[eu(t)[0]])((e={exports:{}}).exports,e),e.exports},Vw=(t,e)=>{for(var n in e)aa(t,n,{get:e[n],enumerable:!0})},K_=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of eu(e))!Bw.call(t,r)&&r!==n&&aa(t,r,{get:()=>e[r],enumerable:!(i=Fw(e,r))||i.enumerable});return t},Gw=(t,e,n)=>(n=t!=null?Lw(Uw(t)):{},K_(e||!t||!t.__esModule?aa(n,"default",{value:t,enumerable:!0}):n,t)),Hw=t=>K_(aa({},"__esModule",{value:!0}),t),re=kw({"../../node_modules/.pnpm/tsup@8.4.0_@microsoft+api-extractor@7.51.1_@types+node@22.13.14__jiti@2.4.2_postcss@8.5_96eb05a9d65343021e53791dd83f3773/node_modules/tsup/assets/cjs_shims.js"(){"use strict"}}),zw=Y_({"../../node_modules/.pnpm/speakingurl@14.0.1/node_modules/speakingurl/lib/speakingurl.js"(t,e){"use strict";re(),function(n){"use strict";var i={\u00C0:"A",\u00C1:"A",\u00C2:"A",\u00C3:"A",\u00C4:"Ae",\u00C5:"A",\u00C6:"AE",\u00C7:"C",\u00C8:"E",\u00C9:"E",\u00CA:"E",\u00CB:"E",\u00CC:"I",\u00CD:"I",\u00CE:"I",\u00CF:"I",\u00D0:"D",\u00D1:"N",\u00D2:"O",\u00D3:"O",\u00D4:"O",\u00D5:"O",\u00D6:"Oe",\u0150:"O",\u00D8:"O",\u00D9:"U",\u00DA:"U",\u00DB:"U",\u00DC:"Ue",\u0170:"U",\u00DD:"Y",\u00DE:"TH",\u00DF:"ss",\u00E0:"a",\u00E1:"a",\u00E2:"a",\u00E3:"a",\u00E4:"ae",\u00E5:"a",\u00E6:"ae",\u00E7:"c",\u00E8:"e",\u00E9:"e",\u00EA:"e",\u00EB:"e",\u00EC:"i",\u00ED:"i",\u00EE:"i",\u00EF:"i",\u00F0:"d",\u00F1:"n",\u00F2:"o",\u00F3:"o",\u00F4:"o",\u00F5:"o",\u00F6:"oe",\u0151:"o",\u00F8:"o",\u00F9:"u",\u00FA:"u",\u00FB:"u",\u00FC:"ue",\u0171:"u",\u00FD:"y",\u00FE:"th",\u00FF:"y","\u1E9E":"SS",\u0627:"a",\u0623:"a",\u0625:"i",\u0622:"aa",\u0624:"u",\u0626:"e",\u0621:"a",\u0628:"b",\u062A:"t",\u062B:"th",\u062C:"j",\u062D:"h",\u062E:"kh",\u062F:"d",\u0630:"th",\u0631:"r",\u0632:"z",\u0633:"s",\u0634:"sh",\u0635:"s",\u0636:"dh",\u0637:"t",\u0638:"z",\u0639:"a",\u063A:"gh",\u0641:"f",\u0642:"q",\u0643:"k",\u0644:"l",\u0645:"m",\u0646:"n",\u0647:"h",\u0648:"w",\u064A:"y",\u0649:"a",\u0629:"h",\uFEFB:"la",\uFEF7:"laa",\uFEF9:"lai",\uFEF5:"laa",\u06AF:"g",\u0686:"ch",\u067E:"p",\u0698:"zh",\u06A9:"k",\u06CC:"y","\u064E":"a","\u064B":"an","\u0650":"e","\u064D":"en","\u064F":"u","\u064C":"on","\u0652":"","\u0660":"0","\u0661":"1","\u0662":"2","\u0663":"3","\u0664":"4","\u0665":"5","\u0666":"6","\u0667":"7","\u0668":"8","\u0669":"9","\u06F0":"0","\u06F1":"1","\u06F2":"2","\u06F3":"3","\u06F4":"4","\u06F5":"5","\u06F6":"6","\u06F7":"7","\u06F8":"8","\u06F9":"9",\u1000:"k",\u1001:"kh",\u1002:"g",\u1003:"ga",\u1004:"ng",\u1005:"s",\u1006:"sa",\u1007:"z","\u1005\u103B":"za",\u100A:"ny",\u100B:"t",\u100C:"ta",\u100D:"d",\u100E:"da",\u100F:"na",\u1010:"t",\u1011:"ta",\u1012:"d",\u1013:"da",\u1014:"n",\u1015:"p",\u1016:"pa",\u1017:"b",\u1018:"ba",\u1019:"m",\u101A:"y",\u101B:"ya",\u101C:"l",\u101D:"w",\u101E:"th",\u101F:"h",\u1020:"la",\u1021:"a","\u103C":"y","\u103B":"ya","\u103D":"w","\u103C\u103D":"yw","\u103B\u103D":"ywa","\u103E":"h",\u1027:"e","\u104F":"-e",\u1023:"i",\u1024:"-i",\u1009:"u",\u1026:"-u",\u1029:"aw","\u101E\u103C\u1031\u102C":"aw",\u102A:"aw","\u1040":"0","\u1041":"1","\u1042":"2","\u1043":"3","\u1044":"4","\u1045":"5","\u1046":"6","\u1047":"7","\u1048":"8","\u1049":"9","\u1039":"","\u1037":"","\u1038":"",\u010D:"c",\u010F:"d",\u011B:"e",\u0148:"n",\u0159:"r",\u0161:"s",\u0165:"t",\u016F:"u",\u017E:"z",\u010C:"C",\u010E:"D",\u011A:"E",\u0147:"N",\u0158:"R",\u0160:"S",\u0164:"T",\u016E:"U",\u017D:"Z",\u0780:"h",\u0781:"sh",\u0782:"n",\u0783:"r",\u0784:"b",\u0785:"lh",\u0786:"k",\u0787:"a",\u0788:"v",\u0789:"m",\u078A:"f",\u078B:"dh",\u078C:"th",\u078D:"l",\u078E:"g",\u078F:"gn",\u0790:"s",\u0791:"d",\u0792:"z",\u0793:"t",\u0794:"y",\u0795:"p",\u0796:"j",\u0797:"ch",\u0798:"tt",\u0799:"hh",\u079A:"kh",\u079B:"th",\u079C:"z",\u079D:"sh",\u079E:"s",\u079F:"d",\u07A0:"t",\u07A1:"z",\u07A2:"a",\u07A3:"gh",\u07A4:"q",\u07A5:"w","\u07A6":"a","\u07A7":"aa","\u07A8":"i","\u07A9":"ee","\u07AA":"u","\u07AB":"oo","\u07AC":"e","\u07AD":"ey","\u07AE":"o","\u07AF":"oa","\u07B0":"",\u10D0:"a",\u10D1:"b",\u10D2:"g",\u10D3:"d",\u10D4:"e",\u10D5:"v",\u10D6:"z",\u10D7:"t",\u10D8:"i",\u10D9:"k",\u10DA:"l",\u10DB:"m",\u10DC:"n",\u10DD:"o",\u10DE:"p",\u10DF:"zh",\u10E0:"r",\u10E1:"s",\u10E2:"t",\u10E3:"u",\u10E4:"p",\u10E5:"k",\u10E6:"gh",\u10E7:"q",\u10E8:"sh",\u10E9:"ch",\u10EA:"ts",\u10EB:"dz",\u10EC:"ts",\u10ED:"ch",\u10EE:"kh",\u10EF:"j",\u10F0:"h",\u03B1:"a",\u03B2:"v",\u03B3:"g",\u03B4:"d",\u03B5:"e",\u03B6:"z",\u03B7:"i",\u03B8:"th",\u03B9:"i",\u03BA:"k",\u03BB:"l",\u03BC:"m",\u03BD:"n",\u03BE:"ks",\u03BF:"o",\u03C0:"p",\u03C1:"r",\u03C3:"s",\u03C4:"t",\u03C5:"y",\u03C6:"f",\u03C7:"x",\u03C8:"ps",\u03C9:"o",\u03AC:"a",\u03AD:"e",\u03AF:"i",\u03CC:"o",\u03CD:"y",\u03AE:"i",\u03CE:"o",\u03C2:"s",\u03CA:"i",\u03B0:"y",\u03CB:"y",\u0390:"i",\u0391:"A",\u0392:"B",\u0393:"G",\u0394:"D",\u0395:"E",\u0396:"Z",\u0397:"I",\u0398:"TH",\u0399:"I",\u039A:"K",\u039B:"L",\u039C:"M",\u039D:"N",\u039E:"KS",\u039F:"O",\u03A0:"P",\u03A1:"R",\u03A3:"S",\u03A4:"T",\u03A5:"Y",\u03A6:"F",\u03A7:"X",\u03A8:"PS",\u03A9:"O",\u0386:"A",\u0388:"E",\u038A:"I",\u038C:"O",\u038E:"Y",\u0389:"I",\u038F:"O",\u03AA:"I",\u03AB:"Y",\u0101:"a",\u0113:"e",\u0123:"g",\u012B:"i",\u0137:"k",\u013C:"l",\u0146:"n",\u016B:"u",\u0100:"A",\u0112:"E",\u0122:"G",\u012A:"I",\u0136:"k",\u013B:"L",\u0145:"N",\u016A:"U",\u040C:"Kj",\u045C:"kj",\u0409:"Lj",\u0459:"lj",\u040A:"Nj",\u045A:"nj",\u0422\u0441:"Ts",\u0442\u0441:"ts",\u0105:"a",\u0107:"c",\u0119:"e",\u0142:"l",\u0144:"n",\u015B:"s",\u017A:"z",\u017C:"z",\u0104:"A",\u0106:"C",\u0118:"E",\u0141:"L",\u0143:"N",\u015A:"S",\u0179:"Z",\u017B:"Z",\u0404:"Ye",\u0406:"I",\u0407:"Yi",\u0490:"G",\u0454:"ye",\u0456:"i",\u0457:"yi",\u0491:"g",\u0103:"a",\u0102:"A",\u0219:"s",\u0218:"S",\u021B:"t",\u021A:"T",\u0163:"t",\u0162:"T",\u0430:"a",\u0431:"b",\u0432:"v",\u0433:"g",\u0434:"d",\u0435:"e",\u0451:"yo",\u0436:"zh",\u0437:"z",\u0438:"i",\u0439:"i",\u043A:"k",\u043B:"l",\u043C:"m",\u043D:"n",\u043E:"o",\u043F:"p",\u0440:"r",\u0441:"s",\u0442:"t",\u0443:"u",\u0444:"f",\u0445:"kh",\u0446:"c",\u0447:"ch",\u0448:"sh",\u0449:"sh",\u044A:"",\u044B:"y",\u044C:"",\u044D:"e",\u044E:"yu",\u044F:"ya",\u0410:"A",\u0411:"B",\u0412:"V",\u0413:"G",\u0414:"D",\u0415:"E",\u0401:"Yo",\u0416:"Zh",\u0417:"Z",\u0418:"I",\u0419:"I",\u041A:"K",\u041B:"L",\u041C:"M",\u041D:"N",\u041E:"O",\u041F:"P",\u0420:"R",\u0421:"S",\u0422:"T",\u0423:"U",\u0424:"F",\u0425:"Kh",\u0426:"C",\u0427:"Ch",\u0428:"Sh",\u0429:"Sh",\u042A:"",\u042B:"Y",\u042C:"",\u042D:"E",\u042E:"Yu",\u042F:"Ya",\u0452:"dj",\u0458:"j",\u045B:"c",\u045F:"dz",\u0402:"Dj",\u0408:"j",\u040B:"C",\u040F:"Dz",\u013E:"l",\u013A:"l",\u0155:"r",\u013D:"L",\u0139:"L",\u0154:"R",\u015F:"s",\u015E:"S",\u0131:"i",\u0130:"I",\u011F:"g",\u011E:"G",\u1EA3:"a",\u1EA2:"A",\u1EB3:"a",\u1EB2:"A",\u1EA9:"a",\u1EA8:"A",\u0111:"d",\u0110:"D",\u1EB9:"e",\u1EB8:"E",\u1EBD:"e",\u1EBC:"E",\u1EBB:"e",\u1EBA:"E",\u1EBF:"e",\u1EBE:"E",\u1EC1:"e",\u1EC0:"E",\u1EC7:"e",\u1EC6:"E",\u1EC5:"e",\u1EC4:"E",\u1EC3:"e",\u1EC2:"E",\u1ECF:"o",\u1ECD:"o",\u1ECC:"o",\u1ED1:"o",\u1ED0:"O",\u1ED3:"o",\u1ED2:"O",\u1ED5:"o",\u1ED4:"O",\u1ED9:"o",\u1ED8:"O",\u1ED7:"o",\u1ED6:"O",\u01A1:"o",\u01A0:"O",\u1EDB:"o",\u1EDA:"O",\u1EDD:"o",\u1EDC:"O",\u1EE3:"o",\u1EE2:"O",\u1EE1:"o",\u1EE0:"O",\u1EDE:"o",\u1EDF:"o",\u1ECB:"i",\u1ECA:"I",\u0129:"i",\u0128:"I",\u1EC9:"i",\u1EC8:"i",\u1EE7:"u",\u1EE6:"U",\u1EE5:"u",\u1EE4:"U",\u0169:"u",\u0168:"U",\u01B0:"u",\u01AF:"U",\u1EE9:"u",\u1EE8:"U",\u1EEB:"u",\u1EEA:"U",\u1EF1:"u",\u1EF0:"U",\u1EEF:"u",\u1EEE:"U",\u1EED:"u",\u1EEC:"\u01B0",\u1EF7:"y",\u1EF6:"y",\u1EF3:"y",\u1EF2:"Y",\u1EF5:"y",\u1EF4:"Y",\u1EF9:"y",\u1EF8:"Y",\u1EA1:"a",\u1EA0:"A",\u1EA5:"a",\u1EA4:"A",\u1EA7:"a",\u1EA6:"A",\u1EAD:"a",\u1EAC:"A",\u1EAB:"a",\u1EAA:"A",\u1EAF:"a",\u1EAE:"A",\u1EB1:"a",\u1EB0:"A",\u1EB7:"a",\u1EB6:"A",\u1EB5:"a",\u1EB4:"A","\u24EA":"0","\u2460":"1","\u2461":"2","\u2462":"3","\u2463":"4","\u2464":"5","\u2465":"6","\u2466":"7","\u2467":"8","\u2468":"9","\u2469":"10","\u246A":"11","\u246B":"12","\u246C":"13","\u246D":"14","\u246E":"15","\u246F":"16","\u2470":"17","\u2471":"18","\u2472":"18","\u2473":"18","\u24F5":"1","\u24F6":"2","\u24F7":"3","\u24F8":"4","\u24F9":"5","\u24FA":"6","\u24FB":"7","\u24FC":"8","\u24FD":"9","\u24FE":"10","\u24FF":"0","\u24EB":"11","\u24EC":"12","\u24ED":"13","\u24EE":"14","\u24EF":"15","\u24F0":"16","\u24F1":"17","\u24F2":"18","\u24F3":"19","\u24F4":"20","\u24B6":"A","\u24B7":"B","\u24B8":"C","\u24B9":"D","\u24BA":"E","\u24BB":"F","\u24BC":"G","\u24BD":"H","\u24BE":"I","\u24BF":"J","\u24C0":"K","\u24C1":"L","\u24C2":"M","\u24C3":"N","\u24C4":"O","\u24C5":"P","\u24C6":"Q","\u24C7":"R","\u24C8":"S","\u24C9":"T","\u24CA":"U","\u24CB":"V","\u24CC":"W","\u24CD":"X","\u24CE":"Y","\u24CF":"Z","\u24D0":"a","\u24D1":"b","\u24D2":"c","\u24D3":"d","\u24D4":"e","\u24D5":"f","\u24D6":"g","\u24D7":"h","\u24D8":"i","\u24D9":"j","\u24DA":"k","\u24DB":"l","\u24DC":"m","\u24DD":"n","\u24DE":"o","\u24DF":"p","\u24E0":"q","\u24E1":"r","\u24E2":"s","\u24E3":"t","\u24E4":"u","\u24E6":"v","\u24E5":"w","\u24E7":"x","\u24E8":"y","\u24E9":"z","\u201C":'"',"\u201D":'"',"\u2018":"'","\u2019":"'","\u2202":"d",\u0192:"f","\u2122":"(TM)","\xA9":"(C)",\u0153:"oe",\u0152:"OE","\xAE":"(R)","\u2020":"+","\u2120":"(SM)","\u2026":"...","\u02DA":"o",\u00BA:"o",\u00AA:"a","\u2022":"*","\u104A":",","\u104B":".",$:"USD","\u20AC":"EUR","\u20A2":"BRN","\u20A3":"FRF","\xA3":"GBP","\u20A4":"ITL","\u20A6":"NGN","\u20A7":"ESP","\u20A9":"KRW","\u20AA":"ILS","\u20AB":"VND","\u20AD":"LAK","\u20AE":"MNT","\u20AF":"GRD","\u20B1":"ARS","\u20B2":"PYG","\u20B3":"ARA","\u20B4":"UAH","\u20B5":"GHS","\xA2":"cent","\xA5":"CNY",\u5143:"CNY",\u5186:"YEN","\uFDFC":"IRR","\u20A0":"EWE","\u0E3F":"THB","\u20A8":"INR","\u20B9":"INR","\u20B0":"PF","\u20BA":"TRY","\u060B":"AFN","\u20BC":"AZN",\u043B\u0432:"BGN","\u17DB":"KHR","\u20A1":"CRC","\u20B8":"KZT",\u0434\u0435\u043D:"MKD",z\u0142:"PLN","\u20BD":"RUB","\u20BE":"GEL"},r=["\u103A","\u07B0"],s={"\u102C":"a","\u102B":"a","\u1031":"e","\u1032":"e","\u102D":"i","\u102E":"i","\u102D\u102F":"o","\u102F":"u","\u1030":"u","\u1031\u102B\u1004\u103A":"aung","\u1031\u102C":"aw","\u1031\u102C\u103A":"aw","\u1031\u102B":"aw","\u1031\u102B\u103A":"aw","\u103A":"\u103A","\u1000\u103A":"et","\u102D\u102F\u1000\u103A":"aik","\u1031\u102C\u1000\u103A":"auk","\u1004\u103A":"in","\u102D\u102F\u1004\u103A":"aing","\u1031\u102C\u1004\u103A":"aung","\u1005\u103A":"it","\u100A\u103A":"i","\u1010\u103A":"at","\u102D\u1010\u103A":"eik","\u102F\u1010\u103A":"ok","\u103D\u1010\u103A":"ut","\u1031\u1010\u103A":"it","\u1012\u103A":"d","\u102D\u102F\u1012\u103A":"ok","\u102F\u1012\u103A":"ait","\u1014\u103A":"an","\u102C\u1014\u103A":"an","\u102D\u1014\u103A":"ein","\u102F\u1014\u103A":"on","\u103D\u1014\u103A":"un","\u1015\u103A":"at","\u102D\u1015\u103A":"eik","\u102F\u1015\u103A":"ok","\u103D\u1015\u103A":"ut","\u1014\u103A\u102F\u1015\u103A":"nub","\u1019\u103A":"an","\u102D\u1019\u103A":"ein","\u102F\u1019\u103A":"on","\u103D\u1019\u103A":"un","\u101A\u103A":"e","\u102D\u102F\u101C\u103A":"ol","\u1009\u103A":"in","\u1036":"an","\u102D\u1036":"ein","\u102F\u1036":"on","\u07A6\u0787\u07B0":"ah","\u07A6\u0781\u07B0":"ah"},o={en:{},az:{\u00E7:"c",\u0259:"e",\u011F:"g",\u0131:"i",\u00F6:"o",\u015F:"s",\u00FC:"u",\u00C7:"C",\u018F:"E",\u011E:"G",\u0130:"I",\u00D6:"O",\u015E:"S",\u00DC:"U"},cs:{\u010D:"c",\u010F:"d",\u011B:"e",\u0148:"n",\u0159:"r",\u0161:"s",\u0165:"t",\u016F:"u",\u017E:"z",\u010C:"C",\u010E:"D",\u011A:"E",\u0147:"N",\u0158:"R",\u0160:"S",\u0164:"T",\u016E:"U",\u017D:"Z"},fi:{\u00E4:"a",\u00C4:"A",\u00F6:"o",\u00D6:"O"},hu:{\u00E4:"a",\u00C4:"A",\u00F6:"o",\u00D6:"O",\u00FC:"u",\u00DC:"U",\u0171:"u",\u0170:"U"},lt:{\u0105:"a",\u010D:"c",\u0119:"e",\u0117:"e",\u012F:"i",\u0161:"s",\u0173:"u",\u016B:"u",\u017E:"z",\u0104:"A",\u010C:"C",\u0118:"E",\u0116:"E",\u012E:"I",\u0160:"S",\u0172:"U",\u016A:"U"},lv:{\u0101:"a",\u010D:"c",\u0113:"e",\u0123:"g",\u012B:"i",\u0137:"k",\u013C:"l",\u0146:"n",\u0161:"s",\u016B:"u",\u017E:"z",\u0100:"A",\u010C:"C",\u0112:"E",\u0122:"G",\u012A:"i",\u0136:"k",\u013B:"L",\u0145:"N",\u0160:"S",\u016A:"u",\u017D:"Z"},pl:{\u0105:"a",\u0107:"c",\u0119:"e",\u0142:"l",\u0144:"n",\u00F3:"o",\u015B:"s",\u017A:"z",\u017C:"z",\u0104:"A",\u0106:"C",\u0118:"e",\u0141:"L",\u0143:"N",\u00D3:"O",\u015A:"S",\u0179:"Z",\u017B:"Z"},sv:{\u00E4:"a",\u00C4:"A",\u00F6:"o",\u00D6:"O"},sk:{\u00E4:"a",\u00C4:"A"},sr:{\u0459:"lj",\u045A:"nj",\u0409:"Lj",\u040A:"Nj",\u0111:"dj",\u0110:"Dj"},tr:{\u00DC:"U",\u00D6:"O",\u00FC:"u",\u00F6:"o"}},a={ar:{"\u2206":"delta","\u221E":"la-nihaya","\u2665":"hob","&":"wa","|":"aw","<":"aqal-men",">":"akbar-men","\u2211":"majmou","\xA4":"omla"},az:{},ca:{"\u2206":"delta","\u221E":"infinit","\u2665":"amor","&":"i","|":"o","<":"menys que",">":"mes que","\u2211":"suma dels","\xA4":"moneda"},cs:{"\u2206":"delta","\u221E":"nekonecno","\u2665":"laska","&":"a","|":"nebo","<":"mensi nez",">":"vetsi nez","\u2211":"soucet","\xA4":"mena"},de:{"\u2206":"delta","\u221E":"unendlich","\u2665":"Liebe","&":"und","|":"oder","<":"kleiner als",">":"groesser als","\u2211":"Summe von","\xA4":"Waehrung"},dv:{"\u2206":"delta","\u221E":"kolunulaa","\u2665":"loabi","&":"aai","|":"noonee","<":"ah vure kuda",">":"ah vure bodu","\u2211":"jumula","\xA4":"faisaa"},en:{"\u2206":"delta","\u221E":"infinity","\u2665":"love","&":"and","|":"or","<":"less than",">":"greater than","\u2211":"sum","\xA4":"currency"},es:{"\u2206":"delta","\u221E":"infinito","\u2665":"amor","&":"y","|":"u","<":"menos que",">":"mas que","\u2211":"suma de los","\xA4":"moneda"},fa:{"\u2206":"delta","\u221E":"bi-nahayat","\u2665":"eshgh","&":"va","|":"ya","<":"kamtar-az",">":"bishtar-az","\u2211":"majmooe","\xA4":"vahed"},fi:{"\u2206":"delta","\u221E":"aarettomyys","\u2665":"rakkaus","&":"ja","|":"tai","<":"pienempi kuin",">":"suurempi kuin","\u2211":"summa","\xA4":"valuutta"},fr:{"\u2206":"delta","\u221E":"infiniment","\u2665":"Amour","&":"et","|":"ou","<":"moins que",">":"superieure a","\u2211":"somme des","\xA4":"monnaie"},ge:{"\u2206":"delta","\u221E":"usasruloba","\u2665":"siqvaruli","&":"da","|":"an","<":"naklebi",">":"meti","\u2211":"jami","\xA4":"valuta"},gr:{},hu:{"\u2206":"delta","\u221E":"vegtelen","\u2665":"szerelem","&":"es","|":"vagy","<":"kisebb mint",">":"nagyobb mint","\u2211":"szumma","\xA4":"penznem"},it:{"\u2206":"delta","\u221E":"infinito","\u2665":"amore","&":"e","|":"o","<":"minore di",">":"maggiore di","\u2211":"somma","\xA4":"moneta"},lt:{"\u2206":"delta","\u221E":"begalybe","\u2665":"meile","&":"ir","|":"ar","<":"maziau nei",">":"daugiau nei","\u2211":"suma","\xA4":"valiuta"},lv:{"\u2206":"delta","\u221E":"bezgaliba","\u2665":"milestiba","&":"un","|":"vai","<":"mazak neka",">":"lielaks neka","\u2211":"summa","\xA4":"valuta"},my:{"\u2206":"kwahkhyaet","\u221E":"asaonasme","\u2665":"akhyait","&":"nhin","|":"tho","<":"ngethaw",">":"kyithaw","\u2211":"paungld","\xA4":"ngwekye"},mk:{},nl:{"\u2206":"delta","\u221E":"oneindig","\u2665":"liefde","&":"en","|":"of","<":"kleiner dan",">":"groter dan","\u2211":"som","\xA4":"valuta"},pl:{"\u2206":"delta","\u221E":"nieskonczonosc","\u2665":"milosc","&":"i","|":"lub","<":"mniejsze niz",">":"wieksze niz","\u2211":"suma","\xA4":"waluta"},pt:{"\u2206":"delta","\u221E":"infinito","\u2665":"amor","&":"e","|":"ou","<":"menor que",">":"maior que","\u2211":"soma","\xA4":"moeda"},ro:{"\u2206":"delta","\u221E":"infinit","\u2665":"dragoste","&":"si","|":"sau","<":"mai mic ca",">":"mai mare ca","\u2211":"suma","\xA4":"valuta"},ru:{"\u2206":"delta","\u221E":"beskonechno","\u2665":"lubov","&":"i","|":"ili","<":"menshe",">":"bolshe","\u2211":"summa","\xA4":"valjuta"},sk:{"\u2206":"delta","\u221E":"nekonecno","\u2665":"laska","&":"a","|":"alebo","<":"menej ako",">":"viac ako","\u2211":"sucet","\xA4":"mena"},sr:{},tr:{"\u2206":"delta","\u221E":"sonsuzluk","\u2665":"ask","&":"ve","|":"veya","<":"kucuktur",">":"buyuktur","\u2211":"toplam","\xA4":"para birimi"},uk:{"\u2206":"delta","\u221E":"bezkinechnist","\u2665":"lubov","&":"i","|":"abo","<":"menshe",">":"bilshe","\u2211":"suma","\xA4":"valjuta"},vn:{"\u2206":"delta","\u221E":"vo cuc","\u2665":"yeu","&":"va","|":"hoac","<":"nho hon",">":"lon hon","\u2211":"tong","\xA4":"tien te"}},l=[";","?",":","@","&","=","+","$",",","/"].join(""),c=[";","?",":","@","&","=","+","$",","].join(""),u=[".","!","~","*","'","(",")"].join(""),d=function(S,v){var M="-",_="",b="",w=!0,U={},H,$,F,R,I,m,E,O,z,P,A,D,C,se,Z="";if(typeof S!="string")return"";if(typeof v=="string"&&(M=v),E=a.en,O=o.en,typeof v=="object"){H=v.maintainCase||!1,U=v.custom&&typeof v.custom=="object"?v.custom:U,F=+v.truncate>1&&v.truncate||!1,R=v.uric||!1,I=v.uricNoSlash||!1,m=v.mark||!1,w=!(v.symbols===!1||v.lang===!1),M=v.separator||M,R&&(Z+=l),I&&(Z+=c),m&&(Z+=u),E=v.lang&&a[v.lang]&&w?a[v.lang]:w?a.en:{},O=v.lang&&o[v.lang]?o[v.lang]:v.lang===!1||v.lang===!0?{}:o.en,v.titleCase&&typeof v.titleCase.length=="number"&&Array.prototype.toString.call(v.titleCase)?(v.titleCase.forEach(function(Q){U[Q+""]=Q+""}),$=!0):$=!!v.titleCase,v.custom&&typeof v.custom.length=="number"&&Array.prototype.toString.call(v.custom)&&v.custom.forEach(function(Q){U[Q+""]=Q+""}),Object.keys(U).forEach(function(Q){var oe;Q.length>1?oe=new RegExp("\\b"+f(Q)+"\\b","gi"):oe=new RegExp(f(Q),"gi"),S=S.replace(oe,U[Q])});for(A in U)Z+=A}for(Z+=M,Z=f(Z),S=S.replace(/(^\s+|\s+$)/g,""),C=!1,se=!1,P=0,D=S.length;P<D;P++)A=S[P],p(A,U)?C=!1:O[A]?(A=C&&O[A].match(/[A-Za-z0-9]/)?" "+O[A]:O[A],C=!1):A in i?(P+1<D&&r.indexOf(S[P+1])>=0?(b+=A,A=""):se===!0?(A=s[b]+i[A],b=""):A=C&&i[A].match(/[A-Za-z0-9]/)?" "+i[A]:i[A],C=!1,se=!1):A in s?(b+=A,A="",P===D-1&&(A=s[b]),se=!0):E[A]&&!(R&&l.indexOf(A)!==-1)&&!(I&&c.indexOf(A)!==-1)?(A=C||_.substr(-1).match(/[A-Za-z0-9]/)?M+E[A]:E[A],A+=S[P+1]!==void 0&&S[P+1].match(/[A-Za-z0-9]/)?M:"",C=!0):(se===!0?(A=s[b]+A,b="",se=!1):C&&(/[A-Za-z0-9]/.test(A)||_.substr(-1).match(/A-Za-z0-9]/))&&(A=" "+A),C=!1),_+=A.replace(new RegExp("[^\\w\\s"+Z+"_-]","g"),M);return $&&(_=_.replace(/(\w)(\S*)/g,function(Q,oe,we){var ae=oe.toUpperCase()+(we!==null?we:"");return Object.keys(U).indexOf(ae.toLowerCase())<0?ae:ae.toLowerCase()})),_=_.replace(/\s+/g,M).replace(new RegExp("\\"+M+"+","g"),M).replace(new RegExp("(^\\"+M+"+|\\"+M+"+$)","g"),""),F&&_.length>F&&(z=_.charAt(F)===M,_=_.slice(0,F),z||(_=_.slice(0,_.lastIndexOf(M)))),!H&&!$&&(_=_.toLowerCase()),_},h=function(S){return function(M){return d(M,S)}},f=function(S){return S.replace(/[-\\^$*+?.()|[\]{}\/]/g,"\\$&")},p=function(g,S){for(var v in S)if(S[v]===g)return!0};if(typeof e<"u"&&e.exports)e.exports=d,e.exports.createSlug=h;else if(typeof define<"u"&&define.amd)define([],function(){return d});else try{if(n.getSlug||n.createSlug)throw"speakingurl: globals exists /(getSlug|createSlug)/";n.getSlug=d,n.createSlug=h}catch{}}(t)}}),Ww=Y_({"../../node_modules/.pnpm/speakingurl@14.0.1/node_modules/speakingurl/index.js"(t,e){"use strict";re(),e.exports=zw()}}),j_={};Vw(j_,{DevToolsContextHookKeys:()=>m0,DevToolsMessagingHookKeys:()=>g0,DevToolsV6PluginAPIHookKeys:()=>p0,INFINITY:()=>Es,NAN:()=>xs,NEGATIVE_INFINITY:()=>vs,ROUTER_INFO_KEY:()=>Ni,ROUTER_KEY:()=>ur,UNDEFINED:()=>ys,activeAppRecord:()=>ze,addCustomCommand:()=>OR,addCustomTab:()=>PR,addDevToolsAppRecord:()=>x0,addDevToolsPluginToBuffer:()=>T0,addInspector:()=>h0,callConnectedUpdatedHook:()=>v0,callDevToolsPluginSetupFn:()=>du,callInspectorUpdatedHook:()=>ou,callStateUpdatedHook:()=>E0,createComponentsDevToolsPlugin:()=>N0,createDevToolsApi:()=>B0,createDevToolsCtxHooks:()=>_0,createRpcClient:()=>ZI,createRpcProxy:()=>QI,createRpcServer:()=>JI,devtools:()=>SP,devtoolsAppRecords:()=>Gn,devtoolsContext:()=>jt,devtoolsInspector:()=>la,devtoolsPluginBuffer:()=>pr,devtoolsRouter:()=>wC,devtoolsRouterInfo:()=>MC,devtoolsState:()=>Re,escape:()=>ua,formatInspectorStateValue:()=>$0,getActiveInspectors:()=>au,getDevToolsEnv:()=>k0,getExtensionClientContext:()=>OI,getInspector:()=>ai,getInspectorActions:()=>wR,getInspectorInfo:()=>MR,getInspectorNodeActions:()=>RR,getInspectorStateValueType:()=>ha,getRaw:()=>X0,getRpcClient:()=>YI,getRpcServer:()=>yy,getViteRpcClient:()=>KI,getViteRpcServer:()=>jI,initDevTools:()=>H0,isPlainObject:()=>ca,onDevToolsClientConnected:()=>UC,onDevToolsConnected:()=>IR,parse:()=>bP,registerDevToolsPlugin:()=>da,removeCustomCommand:()=>DR,removeDevToolsAppRecord:()=>b0,removeRegisteredPluginApp:()=>F0,resetDevToolsState:()=>CR,setActiveAppRecord:()=>Jo,setActiveAppRecordId:()=>lu,setDevToolsEnv:()=>IC,setElectronClientContext:()=>TI,setElectronProxyContext:()=>MI,setElectronServerContext:()=>RI,setExtensionClientContext:()=>fy,setIframeServerContext:()=>UI,setOpenInEditorBaseUrl:()=>LR,setRpcServerToGlobal:()=>_y,setViteClientContext:()=>HI,setViteRpcClientToGlobal:()=>Ey,setViteRpcServerToGlobal:()=>vy,setViteServerContext:()=>WI,setupDevToolsPlugin:()=>L0,stringify:()=>xP,toEdit:()=>GC,toSubmit:()=>HC,toggleClientConnected:()=>NR,toggleComponentInspectorEnabled:()=>dR,toggleHighPerfMode:()=>z0,updateDevToolsClientDetected:()=>q0,updateDevToolsState:()=>sr,updateTimelineLayersState:()=>AR});xy.exports=Hw(j_);re();re();var ln=We();re();var Dg=We();function $w(t){if(Dg.target.__VUE_DEVTOOLS_PLUGIN_API_AVAILABLE__){t();return}Object.defineProperty(Dg.target,"__VUE_DEVTOOLS_PLUGIN_API_AVAILABLE__",{set(e){e&&t()},configurable:!0})}re();var Z_=We();re();var Xw=We();re();re();re();var Ng=We();function qw(t){var e;let n=t.name||t._componentTag||t.__VUE_DEVTOOLS_COMPONENT_GUSSED_NAME__||t.__name;return n==="index"&&((e=t.__file)!=null&&e.endsWith("index.vue"))?"":n}function J_(t){let e=t.__file;if(e)return(0,Ng.classify)((0,Ng.basename)(e,".vue"))}function Yw(t){let e=t.displayName||t.name||t._componentTag;return e||J_(t)}function Lg(t,e){return t.type.__VUE_DEVTOOLS_COMPONENT_GUSSED_NAME__=e,e}function _n(t){if(t.__VUE_DEVTOOLS_NEXT_APP_RECORD__)return t.__VUE_DEVTOOLS_NEXT_APP_RECORD__;if(t.root)return t.appContext.app.__VUE_DEVTOOLS_NEXT_APP_RECORD__}async function kc(t){let{app:e,uid:n,instance:i}=t;try{if(i.__VUE_DEVTOOLS_NEXT_UID__)return i.__VUE_DEVTOOLS_NEXT_UID__;let r=await _n(e);if(!r)return null;let s=r.rootInstance===i;return`${r.id}:${s?"root":n}`}catch{}}function tu(t){var e,n;let i=(e=t.subTree)==null?void 0:e.type,r=_n(t);return r?((n=r?.types)==null?void 0:n.Fragment)===i:!1}function Vc(t){return t._isBeingDestroyed||t.isUnmounted}function yn(t){var e,n,i;let r=qw(t?.type||{});if(r)return r;if(t?.root===t)return"Root";for(let o in(n=(e=t.parent)==null?void 0:e.type)==null?void 0:n.components)if(t.parent.type.components[o]===t?.type)return Lg(t,o);for(let o in(i=t.appContext)==null?void 0:i.components)if(t.appContext.components[o]===t?.type)return Lg(t,o);let s=J_(t?.type||{});return s||"Anonymous Component"}function nu(t){var e,n,i;let r=(i=(n=(e=t?.appContext)==null?void 0:e.app)==null?void 0:n.__VUE_DEVTOOLS_NEXT_APP_RECORD_ID__)!=null?i:0,s=t===t?.root?"root":t.uid;return`${r}:${s}`}function Kw(t){return t==null?"":typeof t=="number"?t:typeof t=="string"?`'${t}'`:Array.isArray(t)?"Array":"Object"}function ci(t){try{return t()}catch(e){return e}}function or(t,e){return e=e||`${t.id}:root`,t.instanceMap.get(e)||t.instanceMap.get(":root")}function cn(t,e,n=!1){return n||typeof t=="object"&&t!==null?e in t:!1}function jw(){let t={top:0,bottom:0,left:0,right:0,get width(){return t.right-t.left},get height(){return t.bottom-t.top}};return t}var qo;function Zw(t){return qo||(qo=document.createRange()),qo.selectNode(t),qo.getBoundingClientRect()}function Jw(t){let e=jw();if(!t.children)return e;for(let n=0,i=t.children.length;n<i;n++){let r=t.children[n],s;if(r.component)s=Di(r.component);else if(r.el){let o=r.el;o.nodeType===1||o.getBoundingClientRect?s=o.getBoundingClientRect():o.nodeType===3&&o.data.trim()&&(s=Zw(o))}s&&Qw(e,s)}return e}function Qw(t,e){return(!t.top||e.top<t.top)&&(t.top=e.top),(!t.bottom||e.bottom>t.bottom)&&(t.bottom=e.bottom),(!t.left||e.left<t.left)&&(t.left=e.left),(!t.right||e.right>t.right)&&(t.right=e.right),t}var Fg={top:0,left:0,right:0,bottom:0,width:0,height:0};function Di(t){let e=t.subTree.el;return typeof window>"u"?Fg:tu(t)?Jw(t.subTree):e?.nodeType===1?e?.getBoundingClientRect():t.subTree.component?Di(t.subTree.component):Fg}re();function ar(t){return tu(t)?eR(t.subTree):t.subTree?[t.subTree.el]:[]}function eR(t){if(!t.children)return[];let e=[];return t.children.forEach(n=>{n.component?e.push(...ar(n.component)):n?.el&&e.push(n.el)}),e}var Q_="__vue-devtools-component-inspector__",e0="__vue-devtools-component-inspector__card__",t0="__vue-devtools-component-inspector__name__",n0="__vue-devtools-component-inspector__indicator__",i0={display:"block",zIndex:2147483640,position:"fixed",backgroundColor:"#42b88325",border:"1px solid #42b88350",borderRadius:"5px",transition:"all 0.1s ease-in",pointerEvents:"none"},tR={fontFamily:"Arial, Helvetica, sans-serif",padding:"5px 8px",borderRadius:"4px",textAlign:"left",position:"absolute",left:0,color:"#e9e9e9",fontSize:"14px",fontWeight:600,lineHeight:"24px",backgroundColor:"#42b883",boxShadow:"0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)"},nR={display:"inline-block",fontWeight:400,fontStyle:"normal",fontSize:"12px",opacity:.7};function fr(){return document.getElementById(Q_)}function iR(){return document.getElementById(e0)}function rR(){return document.getElementById(n0)}function sR(){return document.getElementById(t0)}function iu(t){return{left:`${Math.round(t.left*100)/100}px`,top:`${Math.round(t.top*100)/100}px`,width:`${Math.round(t.width*100)/100}px`,height:`${Math.round(t.height*100)/100}px`}}function ru(t){var e;let n=document.createElement("div");n.id=(e=t.elementId)!=null?e:Q_,Object.assign(n.style,{...i0,...iu(t.bounds),...t.style});let i=document.createElement("span");i.id=e0,Object.assign(i.style,{...tR,top:t.bounds.top<35?0:"-35px"});let r=document.createElement("span");r.id=t0,r.innerHTML=`&lt;${t.name}&gt;&nbsp;&nbsp;`;let s=document.createElement("i");return s.id=n0,s.innerHTML=`${Math.round(t.bounds.width*100)/100} x ${Math.round(t.bounds.height*100)/100}`,Object.assign(s.style,nR),i.appendChild(r),i.appendChild(s),n.appendChild(i),document.body.appendChild(n),n}function su(t){let e=fr(),n=iR(),i=sR(),r=rR();e&&(Object.assign(e.style,{...i0,...iu(t.bounds)}),Object.assign(n.style,{top:t.bounds.top<35?0:"-35px"}),i.innerHTML=`&lt;${t.name}&gt;&nbsp;&nbsp;`,r.innerHTML=`${Math.round(t.bounds.width*100)/100} x ${Math.round(t.bounds.height*100)/100}`)}function oR(t){let e=Di(t);if(!e.width&&!e.height)return;let n=yn(t);fr()?su({bounds:e,name:n}):ru({bounds:e,name:n})}function r0(){let t=fr();t&&(t.style.display="none")}var Wc=null;function $c(t){let e=t.target;if(e){let n=e.__vueParentComponent;if(n&&(Wc=n,n.vnode.el)){let r=Di(n),s=yn(n);fr()?su({bounds:r,name:s}):ru({bounds:r,name:s})}}}function aR(t,e){if(t.preventDefault(),t.stopPropagation(),Wc){let n=nu(Wc);e(n)}}var Zo=null;function lR(){r0(),window.removeEventListener("mouseover",$c),window.removeEventListener("click",Zo,!0),Zo=null}function cR(){return window.addEventListener("mouseover",$c),new Promise(t=>{function e(n){n.preventDefault(),n.stopPropagation(),aR(n,i=>{window.removeEventListener("click",e,!0),Zo=null,window.removeEventListener("mouseover",$c);let r=fr();r&&(r.style.display="none"),t(JSON.stringify({id:i}))})}Zo=e,window.addEventListener("click",e,!0)})}function uR(t){let e=or(ze.value,t.id);if(e){let[n]=ar(e);if(typeof n.scrollIntoView=="function")n.scrollIntoView({behavior:"smooth"});else{let i=Di(e),r=document.createElement("div"),s={...iu(i),position:"absolute"};Object.assign(r.style,s),document.body.appendChild(r),r.scrollIntoView({behavior:"smooth"}),setTimeout(()=>{document.body.removeChild(r)},2e3)}setTimeout(()=>{let i=Di(e);if(i.width||i.height){let r=yn(e),s=fr();s?su({...t,name:r,bounds:i}):ru({...t,name:r,bounds:i}),setTimeout(()=>{s&&(s.style.display="none")},1500)}},1200)}}re();var lr=We(),Ug,Bg;(Bg=(Ug=lr.target).__VUE_DEVTOOLS_COMPONENT_INSPECTOR_ENABLED__)!=null||(Ug.__VUE_DEVTOOLS_COMPONENT_INSPECTOR_ENABLED__=!0);function dR(t){lr.target.__VUE_DEVTOOLS_COMPONENT_INSPECTOR_ENABLED__=t}function fR(t){let e=0,n=setInterval(()=>{lr.target.__VUE_INSPECTOR__&&(clearInterval(n),e+=30,t()),e>=5e3&&clearInterval(n)},30)}function hR(){let t=lr.target.__VUE_INSPECTOR__,e=t.openInEditor;t.openInEditor=async(...n)=>{t.disable(),e(...n)}}function pR(){return new Promise(t=>{function e(){hR(),t(lr.target.__VUE_INSPECTOR__)}lr.target.__VUE_INSPECTOR__?e():fR(()=>{e()})})}re();re();function mR(t){return!!(t&&t.__v_isReadonly)}function s0(t){return mR(t)?s0(t.__v_raw):!!(t&&t.__v_isReactive)}function Gc(t){return!!(t&&t.__v_isRef===!0)}function hs(t){let e=t&&t.__v_raw;return e?hs(e):t}var P2=Symbol.for("v-fgt"),o0=class{constructor(){this.refEditor=new gR}set(t,e,n,i){let r=Array.isArray(e)?e:e.split("."),s=!1;for(;r.length>1;){let l=r.shift();t instanceof Map?t=t.get(l):t instanceof Set?t=Array.from(t.values())[l]:t=t[l],this.refEditor.isRef(t)&&(t=this.refEditor.get(t))}let o=r[0],a=this.refEditor.get(t)[o];i?i(t,o,n):this.refEditor.isRef(a)?this.refEditor.set(a,n):t[o]=n}get(t,e){let n=Array.isArray(e)?e:e.split(".");for(let i=0;i<n.length;i++)if(t instanceof Map?t=t.get(n[i]):t=t[n[i]],this.refEditor.isRef(t)&&(t=this.refEditor.get(t)),!t)return;return t}has(t,e,n=!1){if(typeof t>"u")return!1;let i=Array.isArray(e)?e.slice():e.split("."),r=n?2:1;for(;t&&i.length>r;){let s=i.shift();t=t[s],this.refEditor.isRef(t)&&(t=this.refEditor.get(t))}return t!=null&&Object.prototype.hasOwnProperty.call(t,i[0])}createDefaultSetCallback(t){return(e,n,i)=>{if((t.remove||t.newKey)&&(Array.isArray(e)?e.splice(n,1):hs(e)instanceof Map?e.delete(n):hs(e)instanceof Set?e.delete(Array.from(e.values())[n]):Reflect.deleteProperty(e,n)),!t.remove){let r=e[t.newKey||n];this.refEditor.isRef(r)?this.refEditor.set(r,i):hs(e)instanceof Map?e.set(t.newKey||n,i):hs(e)instanceof Set?e.add(i):e[t.newKey||n]=i}}}},gR=class{set(t,e){if(Gc(t))t.value=e;else{if(t instanceof Set&&Array.isArray(e)){t.clear(),e.forEach(r=>t.add(r));return}let n=Object.keys(e);if(t instanceof Map){let r=new Set(t.keys());n.forEach(s=>{t.set(s,Reflect.get(e,s)),r.delete(s)}),r.forEach(s=>t.delete(s));return}let i=new Set(Object.keys(t));n.forEach(r=>{Reflect.set(t,r,Reflect.get(e,r)),i.delete(r)}),i.forEach(r=>Reflect.deleteProperty(t,r))}}get(t){return Gc(t)?t.value:t}isRef(t){return Gc(t)||s0(t)}};async function _R(t,e){let{path:n,nodeId:i,state:r,type:s}=t,o=or(ze.value,i);if(!o)return;let a=n.slice(),l;Object.keys(o.props).includes(n[0])?l=o.props:o.devtoolsRawSetupState&&Object.keys(o.devtoolsRawSetupState).includes(n[0])?l=o.devtoolsRawSetupState:o.data&&Object.keys(o.data).includes(n[0])?l=o.data:l=o.proxy,l&&a&&(r.type,e.set(l,a,r.value,e.createDefaultSetCallback(r)))}var yR=new o0;async function ER(t){_R(t,yR)}re();var Xc=We();re();var Ve=We(),a0=ir();re();var l0=We(),c0="__VUE_DEVTOOLS_KIT_TIMELINE_LAYERS_STATE__";function vR(t){!l0.isBrowser||typeof localStorage>"u"||localStorage===null||localStorage.setItem(c0,JSON.stringify(t))}function xR(){if(typeof window>"u"||!l0.isBrowser||typeof localStorage>"u"||localStorage===null)return{recordingState:!1,mouseEventEnabled:!1,keyboardEventEnabled:!1,componentEventEnabled:!1,performanceEventEnabled:!1,selected:""};let t=typeof localStorage.getItem<"u"?localStorage.getItem(c0):null;return t?JSON.parse(t):{recordingState:!1,mouseEventEnabled:!1,keyboardEventEnabled:!1,componentEventEnabled:!1,performanceEventEnabled:!1,selected:""}}re();var bR=Bc(),kg=ir();re();var u0=We(),SR=ir();re();var d0=We(),Vg,Gg;(Gg=(Vg=d0.target).__VUE_DEVTOOLS_KIT_TIMELINE_LAYERS)!=null||(Vg.__VUE_DEVTOOLS_KIT_TIMELINE_LAYERS=[]);var f0=new Proxy(d0.target.__VUE_DEVTOOLS_KIT_TIMELINE_LAYERS,{get(t,e,n){return Reflect.get(t,e,n)}});function TR(t,e){Re.timelineLayersState[e.id]=!1,f0.push({...t,descriptorId:e.id,appRecord:_n(e.app)})}function AR(t){let e={...Re.timelineLayersState,...t};vR(e),sr({timelineLayersState:e})}var Hg,zg;(zg=(Hg=u0.target).__VUE_DEVTOOLS_KIT_INSPECTOR__)!=null||(Hg.__VUE_DEVTOOLS_KIT_INSPECTOR__=[]);var la=new Proxy(u0.target.__VUE_DEVTOOLS_KIT_INSPECTOR__,{get(t,e,n){return Reflect.get(t,e,n)}}),ou=(0,SR.debounce)(()=>{jt.hooks.callHook("sendInspectorToClient",au())});function h0(t,e){var n,i;la.push({options:t,descriptor:e,treeFilterPlaceholder:(n=t.treeFilterPlaceholder)!=null?n:"Search tree...",stateFilterPlaceholder:(i=t.stateFilterPlaceholder)!=null?i:"Search state...",treeFilter:"",selectedNodeId:"",appRecord:_n(e.app)}),ou()}function au(){return la.filter(t=>t.descriptor.app===ze.value.app).filter(t=>t.descriptor.id!=="components").map(t=>{var e;let n=t.descriptor,i=t.options;return{id:i.id,label:i.label,logo:n.logo,icon:`custom-ic-baseline-${(e=i?.icon)==null?void 0:e.replace(/_/g,"-")}`,packageName:n.packageName,homepage:n.homepage,pluginId:n.id}})}function MR(t){let e=ai(t,ze.value.app);if(!e)return;let n=e.descriptor,i=e.options,r=f0.filter(s=>s.descriptorId===n.id).map(s=>({id:s.id,label:s.label,color:s.color}));return{id:i.id,label:i.label,logo:n.logo,packageName:n.packageName,homepage:n.homepage,timelineLayers:r,treeFilterPlaceholder:e.treeFilterPlaceholder,stateFilterPlaceholder:e.stateFilterPlaceholder}}function ai(t,e){return la.find(n=>n.options.id===t&&(e?n.descriptor.app===e:!0))}function wR(t){let e=ai(t);return e?.options.actions}function RR(t){let e=ai(t);return e?.options.nodeActions}var p0=(t=>(t.VISIT_COMPONENT_TREE="visitComponentTree",t.INSPECT_COMPONENT="inspectComponent",t.EDIT_COMPONENT_STATE="editComponentState",t.GET_INSPECTOR_TREE="getInspectorTree",t.GET_INSPECTOR_STATE="getInspectorState",t.EDIT_INSPECTOR_STATE="editInspectorState",t.INSPECT_TIMELINE_EVENT="inspectTimelineEvent",t.TIMELINE_CLEARED="timelineCleared",t.SET_PLUGIN_SETTINGS="setPluginSettings",t))(p0||{}),m0=(t=>(t.ADD_INSPECTOR="addInspector",t.SEND_INSPECTOR_TREE="sendInspectorTree",t.SEND_INSPECTOR_STATE="sendInspectorState",t.CUSTOM_INSPECTOR_SELECT_NODE="customInspectorSelectNode",t.TIMELINE_LAYER_ADDED="timelineLayerAdded",t.TIMELINE_EVENT_ADDED="timelineEventAdded",t.GET_COMPONENT_INSTANCES="getComponentInstances",t.GET_COMPONENT_BOUNDS="getComponentBounds",t.GET_COMPONENT_NAME="getComponentName",t.COMPONENT_HIGHLIGHT="componentHighlight",t.COMPONENT_UNHIGHLIGHT="componentUnhighlight",t))(m0||{}),g0=(t=>(t.SEND_INSPECTOR_TREE_TO_CLIENT="sendInspectorTreeToClient",t.SEND_INSPECTOR_STATE_TO_CLIENT="sendInspectorStateToClient",t.SEND_TIMELINE_EVENT_TO_CLIENT="sendTimelineEventToClient",t.SEND_INSPECTOR_TO_CLIENT="sendInspectorToClient",t.SEND_ACTIVE_APP_UNMOUNTED_TO_CLIENT="sendActiveAppUpdatedToClient",t.DEVTOOLS_STATE_UPDATED="devtoolsStateUpdated",t.DEVTOOLS_CONNECTED_UPDATED="devtoolsConnectedUpdated",t.ROUTER_INFO_UPDATED="routerInfoUpdated",t))(g0||{});function _0(){let t=(0,bR.createHooks)();t.hook("addInspector",({inspector:i,plugin:r})=>{h0(i,r.descriptor)});let e=(0,kg.debounce)(async({inspectorId:i,plugin:r})=>{var s;if(!i||!((s=r?.descriptor)!=null&&s.app)||Re.highPerfModeEnabled)return;let o=ai(i,r.descriptor.app),a={app:r.descriptor.app,inspectorId:i,filter:o?.treeFilter||"",rootNodes:[]};await new Promise(l=>{t.callHookWith(async c=>{await Promise.all(c.map(u=>u(a))),l()},"getInspectorTree")}),t.callHookWith(async l=>{await Promise.all(l.map(c=>c({inspectorId:i,rootNodes:a.rootNodes})))},"sendInspectorTreeToClient")},120);t.hook("sendInspectorTree",e);let n=(0,kg.debounce)(async({inspectorId:i,plugin:r})=>{var s;if(!i||!((s=r?.descriptor)!=null&&s.app)||Re.highPerfModeEnabled)return;let o=ai(i,r.descriptor.app),a={app:r.descriptor.app,inspectorId:i,nodeId:o?.selectedNodeId||"",state:null},l={currentTab:`custom-inspector:${i}`};a.nodeId&&await new Promise(c=>{t.callHookWith(async u=>{await Promise.all(u.map(d=>d(a,l))),c()},"getInspectorState")}),t.callHookWith(async c=>{await Promise.all(c.map(u=>u({inspectorId:i,nodeId:a.nodeId,state:a.state})))},"sendInspectorStateToClient")},120);return t.hook("sendInspectorState",n),t.hook("customInspectorSelectNode",({inspectorId:i,nodeId:r,plugin:s})=>{let o=ai(i,s.descriptor.app);o&&(o.selectedNodeId=r)}),t.hook("timelineLayerAdded",({options:i,plugin:r})=>{TR(i,r.descriptor)}),t.hook("timelineEventAdded",({options:i,plugin:r})=>{var s;let o=["performance","component-event","keyboard","mouse"];Re.highPerfModeEnabled||!((s=Re.timelineLayersState)!=null&&s[r.descriptor.id])&&!o.includes(i.layerId)||t.callHookWith(async a=>{await Promise.all(a.map(l=>l(i)))},"sendTimelineEventToClient")}),t.hook("getComponentInstances",async({app:i})=>{let r=i.__VUE_DEVTOOLS_NEXT_APP_RECORD__;if(!r)return null;let s=r.id.toString();return[...r.instanceMap].filter(([a])=>a.split(":")[0]===s).map(([,a])=>a)}),t.hook("getComponentBounds",async({instance:i})=>Di(i)),t.hook("getComponentName",({instance:i})=>yn(i)),t.hook("componentHighlight",({uid:i})=>{let r=ze.value.instanceMap.get(i);r&&oR(r)}),t.hook("componentUnhighlight",()=>{r0()}),t}var Wg,$g;($g=(Wg=Ve.target).__VUE_DEVTOOLS_KIT_APP_RECORDS__)!=null||(Wg.__VUE_DEVTOOLS_KIT_APP_RECORDS__=[]);var Xg,qg;(qg=(Xg=Ve.target).__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD__)!=null||(Xg.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD__={});var Yg,Kg;(Kg=(Yg=Ve.target).__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD_ID__)!=null||(Yg.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD_ID__="");var jg,Zg;(Zg=(jg=Ve.target).__VUE_DEVTOOLS_KIT_CUSTOM_TABS__)!=null||(jg.__VUE_DEVTOOLS_KIT_CUSTOM_TABS__=[]);var Jg,Qg;(Qg=(Jg=Ve.target).__VUE_DEVTOOLS_KIT_CUSTOM_COMMANDS__)!=null||(Jg.__VUE_DEVTOOLS_KIT_CUSTOM_COMMANDS__=[]);var gn="__VUE_DEVTOOLS_KIT_GLOBAL_STATE__";function y0(){return{connected:!1,clientConnected:!1,vitePluginDetected:!0,appRecords:[],activeAppRecordId:"",tabs:[],commands:[],highPerfModeEnabled:!0,devtoolsClientDetected:{},perfUniqueGroupId:0,timelineLayersState:xR()}}var e_,t_;(t_=(e_=Ve.target)[gn])!=null||(e_[gn]=y0());var E0=(0,a0.debounce)(t=>{jt.hooks.callHook("devtoolsStateUpdated",{state:t})}),v0=(0,a0.debounce)((t,e)=>{jt.hooks.callHook("devtoolsConnectedUpdated",{state:t,oldState:e})}),Gn=new Proxy(Ve.target.__VUE_DEVTOOLS_KIT_APP_RECORDS__,{get(t,e,n){return e==="value"?Ve.target.__VUE_DEVTOOLS_KIT_APP_RECORDS__:Ve.target.__VUE_DEVTOOLS_KIT_APP_RECORDS__[e]}}),x0=t=>{Ve.target.__VUE_DEVTOOLS_KIT_APP_RECORDS__=[...Ve.target.__VUE_DEVTOOLS_KIT_APP_RECORDS__,t]},b0=t=>{Ve.target.__VUE_DEVTOOLS_KIT_APP_RECORDS__=Gn.value.filter(e=>e.app!==t)},ze=new Proxy(Ve.target.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD__,{get(t,e,n){return e==="value"?Ve.target.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD__:e==="id"?Ve.target.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD_ID__:Ve.target.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD__[e]}});function hr(){E0({...Ve.target[gn],appRecords:Gn.value,activeAppRecordId:ze.id,tabs:Ve.target.__VUE_DEVTOOLS_KIT_CUSTOM_TABS__,commands:Ve.target.__VUE_DEVTOOLS_KIT_CUSTOM_COMMANDS__})}function Jo(t){Ve.target.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD__=t,hr()}function lu(t){Ve.target.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD_ID__=t,hr()}var Re=new Proxy(Ve.target[gn],{get(t,e){return e==="appRecords"?Gn:e==="activeAppRecordId"?ze.id:e==="tabs"?Ve.target.__VUE_DEVTOOLS_KIT_CUSTOM_TABS__:e==="commands"?Ve.target.__VUE_DEVTOOLS_KIT_CUSTOM_COMMANDS__:Ve.target[gn][e]},deleteProperty(t,e){return delete t[e],!0},set(t,e,n){let i={...Ve.target[gn]};return t[e]=n,Ve.target[gn][e]=n,!0}});function CR(){Object.assign(Ve.target[gn],y0())}function sr(t){let e={...Ve.target[gn],appRecords:Gn.value,activeAppRecordId:ze.id};(e.connected!==t.connected&&t.connected||e.clientConnected!==t.clientConnected&&t.clientConnected)&&v0(Ve.target[gn],e),Object.assign(Ve.target[gn],t),hr()}function IR(t){return new Promise(e=>{Re.connected&&(t(),e()),jt.hooks.hook("devtoolsConnectedUpdated",({state:n})=>{n.connected&&(t(),e())})})}var qc=t=>{if(t)return t.startsWith("baseline-")?`custom-ic-${t}`:t.startsWith("i-")||(0,Ve.isUrlString)(t)?t:`custom-ic-baseline-${t}`};function PR(t){let e=Ve.target.__VUE_DEVTOOLS_KIT_CUSTOM_TABS__;e.some(n=>n.name===t.name)||(e.push({...t,icon:qc(t.icon)}),hr())}function OR(t){let e=Ve.target.__VUE_DEVTOOLS_KIT_CUSTOM_COMMANDS__;e.some(n=>n.id===t.id)||(e.push({...t,icon:qc(t.icon),children:t.children?t.children.map(n=>({...n,icon:qc(n.icon)})):void 0}),hr())}function DR(t){let e=Ve.target.__VUE_DEVTOOLS_KIT_CUSTOM_COMMANDS__,n=e.findIndex(i=>i.id===t);n!==-1&&(e.splice(n,1),hr())}function NR(t){sr({clientConnected:t})}function LR(t){Xc.target.__VUE_DEVTOOLS_OPEN_IN_EDITOR_BASE_URL__=t}function FR(t={}){var e,n,i;let{file:r,host:s,baseUrl:o=window.location.origin,line:a=0,column:l=0}=t;if(r){if(s==="chrome-extension"){let c=r.replace(/\\/g,"\\\\"),u=(n=(e=window.VUE_DEVTOOLS_CONFIG)==null?void 0:e.openInEditorHost)!=null?n:"/";fetch(`${u}__open-in-editor?file=${encodeURI(r)}`).then(d=>{if(!d.ok){let h=`Opening component ${c} failed`;console.log(`%c${h}`,"color:red")}})}else if(Re.vitePluginDetected){let c=(i=Xc.target.__VUE_DEVTOOLS_OPEN_IN_EDITOR_BASE_URL__)!=null?i:o;Xc.target.__VUE_INSPECTOR__.openInEditor(c,r,a,l)}}}re();var Qo=We();re();re();re();re();var S0=We(),n_,i_;(i_=(n_=S0.target).__VUE_DEVTOOLS_KIT_PLUGIN_BUFFER__)!=null||(n_.__VUE_DEVTOOLS_KIT_PLUGIN_BUFFER__=[]);var pr=new Proxy(S0.target.__VUE_DEVTOOLS_KIT_PLUGIN_BUFFER__,{get(t,e,n){return Reflect.get(t,e,n)}});function T0(t,e){pr.push([t,e])}function Yc(t){let e={};return Object.keys(t).forEach(n=>{e[n]=t[n].defaultValue}),e}function cu(t){return`__VUE_DEVTOOLS_NEXT_PLUGIN_SETTINGS__${t}__`}function UR(t){var e,n,i;let r=(n=(e=pr.find(s=>{var o;return s[0].id===t&&!!((o=s[0])!=null&&o.settings)}))==null?void 0:e[0])!=null?n:null;return(i=r?.settings)!=null?i:null}function A0(t,e){var n,i,r;let s=cu(t);if(s){let o=localStorage.getItem(s);if(o)return JSON.parse(o)}if(t){let o=(i=(n=pr.find(a=>a[0].id===t))==null?void 0:n[0])!=null?i:null;return Yc((r=o?.settings)!=null?r:{})}return Yc(e)}function M0(t,e){let n=cu(t);localStorage.getItem(n)||localStorage.setItem(n,JSON.stringify(Yc(e)))}function BR(t,e,n){let i=cu(t),r=localStorage.getItem(i),s=JSON.parse(r||"{}"),o={...s,[e]:n};localStorage.setItem(i,JSON.stringify(o)),jt.hooks.callHookWith(a=>{a.forEach(l=>l({pluginId:t,key:e,oldValue:s[e],newValue:n,settings:o}))},"setPluginSettings")}re();var kR=We(),VR=Bc(),r_,s_,dt=(s_=(r_=kR.target).__VUE_DEVTOOLS_HOOK)!=null?s_:r_.__VUE_DEVTOOLS_HOOK=(0,VR.createHooks)(),GR={vueAppInit(t){dt.hook("app:init",t)},vueAppUnmount(t){dt.hook("app:unmount",t)},vueAppConnected(t){dt.hook("app:connected",t)},componentAdded(t){return dt.hook("component:added",t)},componentEmit(t){return dt.hook("component:emit",t)},componentUpdated(t){return dt.hook("component:updated",t)},componentRemoved(t){return dt.hook("component:removed",t)},setupDevtoolsPlugin(t){dt.hook("devtools-plugin:setup",t)},perfStart(t){return dt.hook("perf:start",t)},perfEnd(t){return dt.hook("perf:end",t)}};function HR(){return{id:"vue-devtools-next",devtoolsVersion:"7.0",enabled:!1,appRecords:[],apps:[],events:new Map,on(t,e){var n;return this.events.has(t)||this.events.set(t,[]),(n=this.events.get(t))==null||n.push(e),()=>this.off(t,e)},once(t,e){let n=(...i)=>{this.off(t,n),e(...i)};return this.on(t,n),[t,n]},off(t,e){if(this.events.has(t)){let n=this.events.get(t),i=n.indexOf(e);i!==-1&&n.splice(i,1)}},emit(t,...e){this.events.has(t)&&this.events.get(t).forEach(n=>n(...e))}}}function zR(t){t.on("app:init",(e,n,i)=>{var r,s,o;(o=(s=(r=e?._instance)==null?void 0:r.type)==null?void 0:s.devtools)!=null&&o.hide||dt.callHook("app:init",e,n,i)}),t.on("app:unmount",e=>{dt.callHook("app:unmount",e)}),t.on("component:added",async(e,n,i,r)=>{var s,o,a;(a=(o=(s=e?._instance)==null?void 0:s.type)==null?void 0:o.devtools)!=null&&a.hide||Re.highPerfModeEnabled||!e||typeof n!="number"&&!n||!r||dt.callHook("component:added",e,n,i,r)}),t.on("component:updated",(e,n,i,r)=>{!e||typeof n!="number"&&!n||!r||Re.highPerfModeEnabled||dt.callHook("component:updated",e,n,i,r)}),t.on("component:removed",async(e,n,i,r)=>{!e||typeof n!="number"&&!n||!r||Re.highPerfModeEnabled||dt.callHook("component:removed",e,n,i,r)}),t.on("component:emit",async(e,n,i,r)=>{!e||!n||Re.highPerfModeEnabled||dt.callHook("component:emit",e,n,i,r)}),t.on("perf:start",(e,n,i,r,s)=>{!e||Re.highPerfModeEnabled||dt.callHook("perf:start",e,n,i,r,s)}),t.on("perf:end",(e,n,i,r,s)=>{!e||Re.highPerfModeEnabled||dt.callHook("perf:end",e,n,i,r,s)}),t.on("devtools-plugin:setup",(e,n,i)=>{i?.target!=="legacy"&&dt.callHook("devtools-plugin:setup",e,n)})}var un={on:GR,setupDevToolsPlugin(t,e){return dt.callHook("devtools-plugin:setup",t,e)}},WR=class{constructor({plugin:t,ctx:e}){this.hooks=e.hooks,this.plugin=t}get on(){return{visitComponentTree:t=>{this.hooks.hook("visitComponentTree",t)},inspectComponent:t=>{this.hooks.hook("inspectComponent",t)},editComponentState:t=>{this.hooks.hook("editComponentState",t)},getInspectorTree:t=>{this.hooks.hook("getInspectorTree",t)},getInspectorState:t=>{this.hooks.hook("getInspectorState",t)},editInspectorState:t=>{this.hooks.hook("editInspectorState",t)},inspectTimelineEvent:t=>{this.hooks.hook("inspectTimelineEvent",t)},timelineCleared:t=>{this.hooks.hook("timelineCleared",t)},setPluginSettings:t=>{this.hooks.hook("setPluginSettings",t)}}}notifyComponentUpdate(t){var e;if(Re.highPerfModeEnabled)return;let n=au().find(i=>i.packageName===this.plugin.descriptor.packageName);if(n?.id){if(t){let i=[t.appContext.app,t.uid,(e=t.parent)==null?void 0:e.uid,t];dt.callHook("component:updated",...i)}else dt.callHook("component:updated");this.hooks.callHook("sendInspectorState",{inspectorId:n.id,plugin:this.plugin})}}addInspector(t){this.hooks.callHook("addInspector",{inspector:t,plugin:this.plugin}),this.plugin.descriptor.settings&&M0(t.id,this.plugin.descriptor.settings)}sendInspectorTree(t){Re.highPerfModeEnabled||this.hooks.callHook("sendInspectorTree",{inspectorId:t,plugin:this.plugin})}sendInspectorState(t){Re.highPerfModeEnabled||this.hooks.callHook("sendInspectorState",{inspectorId:t,plugin:this.plugin})}selectInspectorNode(t,e){this.hooks.callHook("customInspectorSelectNode",{inspectorId:t,nodeId:e,plugin:this.plugin})}visitComponentTree(t){return this.hooks.callHook("visitComponentTree",t)}now(){return Re.highPerfModeEnabled?0:Date.now()}addTimelineLayer(t){this.hooks.callHook("timelineLayerAdded",{options:t,plugin:this.plugin})}addTimelineEvent(t){Re.highPerfModeEnabled||this.hooks.callHook("timelineEventAdded",{options:t,plugin:this.plugin})}getSettings(t){return A0(t??this.plugin.descriptor.id,this.plugin.descriptor.settings)}getComponentInstances(t){return this.hooks.callHook("getComponentInstances",{app:t})}getComponentBounds(t){return this.hooks.callHook("getComponentBounds",{instance:t})}getComponentName(t){return this.hooks.callHook("getComponentName",{instance:t})}highlightElement(t){let e=t.__VUE_DEVTOOLS_NEXT_UID__;return this.hooks.callHook("componentHighlight",{uid:e})}unhighlightElement(){return this.hooks.callHook("componentUnhighlight")}},$R=WR;re();var o_=ir();re();re();var XR=We();re();var qR=new Set(["nextTick","defineComponent","defineAsyncComponent","defineCustomElement","ref","computed","reactive","readonly","watchEffect","watchPostEffect","watchSyncEffect","watch","isRef","unref","toRef","toRefs","isProxy","isReactive","isReadonly","shallowRef","triggerRef","customRef","shallowReactive","shallowReadonly","toRaw","markRaw","effectScope","getCurrentScope","onScopeDispose","onMounted","onUpdated","onUnmounted","onBeforeMount","onBeforeUpdate","onBeforeUnmount","onErrorCaptured","onRenderTracked","onRenderTriggered","onActivated","onDeactivated","onServerPrefetch","provide","inject","h","mergeProps","cloneVNode","isVNode","resolveComponent","resolveDirective","withDirectives","withModifiers"]),a_=/^\[native Symbol Symbol\((.*)\)\]$/,YR=/^\[object (\w+)\]$/,ea=/^\[native (\w+) (.*?)(<>(([\s\S])*))?\]$/,KR=/^(?:function|class) (\w+)/,l_=1e4,c_=5e3,ys="__vue_devtool_undefined__",Es="__vue_devtool_infinity__",vs="__vue_devtool_negative_infinity__",xs="__vue_devtool_nan__",jR={"<":"&lt;",">":"&gt;",'"':"&quot;","&":"&amp;"};re();re();function w0(t){return!cn(t,"_")||!ca(t._)?!1:Object.keys(t._).includes("vnode")}function ca(t){return Object.prototype.toString.call(t)==="[object Object]"}function ZR(t){if(t==null)return!0;let e=typeof t;return e==="string"||e==="number"||e==="boolean"}function R0(t){return!!t.__v_isRef}function JR(t){return R0(t)&&!!t.effect}function QR(t){return!!t.__v_isReactive}function eC(t){return!!t.__v_isReadonly}var ta={[ys]:"undefined",[xs]:"NaN",[Es]:"Infinity",[vs]:"-Infinity"},Hc=Object.entries(ta).reduce((t,[e,n])=>(t[n]=e,t),{});function tC(t){return t===null?"null":typeof t=="string"&&ta[t]||!1}function nC(t){let e=new RegExp(`"(${Object.keys(ta).join("|")})"`,"g");return t.replace(e,(n,i)=>ta[i])}function iC(t){let e=Hc[t.trim()];if(e)return`"${e}"`;let n=new RegExp(`:\\s*(${Object.keys(Hc).join("|")})`,"g");return t.replace(n,(i,r)=>`:"${Hc[r]}"`)}function C0(t){if(Array.isArray(t))return t.map(n=>C0(n)).join(" or ");if(t==null)return"null";let e=t.toString().match(KR);return typeof t=="function"&&e&&e[1]||"any"}function rC(t){return!ZR(t)&&!Array.isArray(t)&&!ca(t)?Object.prototype.toString.call(t):t}function I0(t){try{return{ref:R0(t),computed:JR(t),reactive:QR(t),readonly:eC(t)}}catch{return{ref:!1,computed:!1,reactive:!1,readonly:!1}}}function P0(t){return t?.__v_raw?t.__v_raw:t}function ua(t){return t.replace(/[<>"&]/g,e=>jR[e]||e)}function na(t,e,n){if(typeof e=="function"&&(e=e.options),!e)return t;let{mixins:i,extends:r}=e;r&&na(t,r,n),i&&i.forEach(s=>na(t,s,n));for(let s of["computed","inject"])Object.prototype.hasOwnProperty.call(e,s)&&(t[s]?Object.assign(t[s],e[s]):t[s]=e[s]);return t}function sC(t){let e=t?.type;if(!e)return{};let{mixins:n,extends:i}=e,r=t.appContext.mixins;if(!r.length&&!n&&!i)return e;let s={};return r.forEach(o=>na(s,o,t)),na(s,e,t),s}function oC(t){var e;let n=[],i=(e=t?.type)==null?void 0:e.props;for(let r in t?.props){let s=i?i[r]:null,o=(0,XR.camelize)(r);n.push({type:"props",key:o,value:ci(()=>t.props[r]),editable:!0,meta:s?{type:s.type?C0(s.type):"any",required:!!s.required,...s.default?{default:s.default.toString()}:{}}:{type:"invalid"}})}return n}function aC(t){let e=t.type,n=e?.props,i=e.vuex&&e.vuex.getters,r=e.computed,s={...t.data,...t.renderContext};return Object.keys(s).filter(o=>!(n&&o in n)&&!(i&&o in i)&&!(r&&o in r)).map(o=>({key:o,type:"data",value:ci(()=>s[o]),editable:!0}))}function lC(t){let e=t.computed?"computed":t.ref?"ref":t.reactive?"reactive":null,n=e?`${e.charAt(0).toUpperCase()}${e.slice(1)}`:null;return{stateType:e,stateTypeName:n}}function cC(t){let e=t.devtoolsRawSetupState||{};return Object.keys(t.setupState).filter(n=>!qR.has(n)&&n.split(/(?=[A-Z])/)[0]!=="use").map(n=>{var i,r,s,o;let a=ci(()=>P0(t.setupState[n])),l=a instanceof Error,c=e[n],u,d=l||typeof a=="function"||cn(a,"render")&&typeof a.render=="function"||cn(a,"__asyncLoader")&&typeof a.__asyncLoader=="function"||typeof a=="object"&&a&&("setup"in a||"props"in a)||/^v[A-Z]/.test(n);if(c&&!l){let f=I0(c),{stateType:p,stateTypeName:g}=lC(f),S=f.ref||f.computed||f.reactive,v=cn(c,"effect")?((r=(i=c.effect)==null?void 0:i.raw)==null?void 0:r.toString())||((o=(s=c.effect)==null?void 0:s.fn)==null?void 0:o.toString()):null;p&&(d=!1),u={...p?{stateType:p,stateTypeName:g}:{},...v?{raw:v}:{},editable:S&&!f.readonly}}return{key:n,value:a,type:d?"setup (other)":"setup",...u}})}function uC(t,e){let n=e,i=[],r=n.computed||{};for(let s in r){let o=r[s],a=typeof o=="function"&&o.vuex?"vuex bindings":"computed";i.push({type:a,key:s,value:ci(()=>{var l;return(l=t?.proxy)==null?void 0:l[s]}),editable:typeof o.set=="function"})}return i}function dC(t){return Object.keys(t.attrs).map(e=>({type:"attrs",key:e,value:ci(()=>t.attrs[e])}))}function fC(t){return Reflect.ownKeys(t.provides).map(e=>({type:"provided",key:e.toString(),value:ci(()=>t.provides[e])}))}function hC(t,e){if(!e?.inject)return[];let n=[],i;return Array.isArray(e.inject)?n=e.inject.map(r=>({key:r,originalKey:r})):n=Reflect.ownKeys(e.inject).map(r=>{let s=e.inject[r],o;return typeof s=="string"||typeof s=="symbol"?o=s:(o=s.from,i=s.default),{key:r,originalKey:o}}),n.map(({key:r,originalKey:s})=>({type:"injected",key:s&&r!==s?`${s.toString()} \u279E ${r.toString()}`:r.toString(),value:ci(()=>t.ctx.hasOwnProperty(r)?t.ctx[r]:t.provides.hasOwnProperty(s)?t.provides[s]:i)}))}function pC(t){return Object.keys(t.refs).map(e=>({type:"template refs",key:e,value:ci(()=>t.refs[e])}))}function mC(t){var e,n;let i=t.type.emits,r=Array.isArray(i)?i:Object.keys(i??{}),s=Object.keys((n=(e=t?.vnode)==null?void 0:e.props)!=null?n:{}),o=[];for(let a of s){let[l,...c]=a.split(/(?=[A-Z])/);if(l==="on"){let u=c.join("-").toLowerCase(),d=r.includes(u);o.push({type:"event listeners",key:u,value:{_custom:{displayText:d?"\u2705 Declared":"\u26A0\uFE0F Not declared",key:d?"\u2705 Declared":"\u26A0\uFE0F Not declared",value:d?"\u2705 Declared":"\u26A0\uFE0F Not declared",tooltipText:d?null:`The event <code>${u}</code> is not declared in the <code>emits</code> option. It will leak into the component's attributes (<code>$attrs</code>).`}}})}}return o}function O0(t){let e=sC(t);return oC(t).concat(aC(t),cC(t),uC(t,e),dC(t),fC(t),hC(t,e),pC(t),mC(t))}function gC(t){var e;let n=or(ze.value,t.instanceId),i=nu(n),r=yn(n),s=(e=n?.type)==null?void 0:e.__file,o=O0(n);return{id:i,name:r,file:s,state:o,instance:n}}re();re();var u_=We(),_C=class{constructor(t){this.filter=t||""}isQualified(t){let e=yn(t);return(0,u_.classify)(e).toLowerCase().includes(this.filter)||(0,u_.kebabize)(e).toLowerCase().includes(this.filter)}};function yC(t){return new _C(t)}var EC=class{constructor(t){this.captureIds=new Map;let{filterText:e="",maxDepth:n,recursively:i,api:r}=t;this.componentFilter=yC(e),this.maxDepth=n,this.recursively=i,this.api=r}getComponentTree(t){return this.captureIds=new Map,this.findQualifiedChildren(t,0)}getComponentParents(t){this.captureIds=new Map;let e=[];this.captureId(t);let n=t;for(;n=n.parent;)this.captureId(n),e.push(n);return e}captureId(t){if(!t)return null;let e=t.__VUE_DEVTOOLS_NEXT_UID__!=null?t.__VUE_DEVTOOLS_NEXT_UID__:nu(t);return t.__VUE_DEVTOOLS_NEXT_UID__=e,this.captureIds.has(e)?null:(this.captureIds.set(e,void 0),this.mark(t),e)}async capture(t,e){var n;if(!t)return null;let i=this.captureId(t),r=yn(t),s=this.getInternalInstanceChildren(t.subTree).filter(d=>!Vc(d)),o=this.getComponentParents(t)||[],a=!!t.isDeactivated||o.some(d=>d.isDeactivated),l={uid:t.uid,id:i,name:r,renderKey:Kw(t.vnode?t.vnode.key:null),inactive:a,children:[],isFragment:tu(t),tags:typeof t.type!="function"?[]:[{label:"functional",textColor:5592405,backgroundColor:15658734}],autoOpen:this.recursively,file:t.type.__file||""};if((e<this.maxDepth||t.type.__isKeepAlive||o.some(d=>d.type.__isKeepAlive))&&(l.children=await Promise.all(s.map(d=>this.capture(d,e+1)).filter(Boolean))),this.isKeepAlive(t)){let d=this.getKeepAliveCachedInstances(t),h=s.map(f=>f.__VUE_DEVTOOLS_NEXT_UID__);for(let f of d)if(!h.includes(f.__VUE_DEVTOOLS_NEXT_UID__)){let p=await this.capture({...f,isDeactivated:!0},e+1);p&&l.children.push(p)}}let u=ar(t)[0];if(u?.parentElement){let d=t.parent,h=d?ar(d):[],f=u,p=[];do p.push(Array.from(f.parentElement.childNodes).indexOf(f)),f=f.parentElement;while(f.parentElement&&h.length&&!h.includes(f));l.domOrder=p.reverse()}else l.domOrder=[-1];return(n=t.suspense)!=null&&n.suspenseKey&&(l.tags.push({label:t.suspense.suspenseKey,backgroundColor:14979812,textColor:16777215}),this.mark(t,!0)),this.api.visitComponentTree({treeNode:l,componentInstance:t,app:t.appContext.app,filter:this.componentFilter.filter}),l}async findQualifiedChildren(t,e){var n;if(this.componentFilter.isQualified(t)&&!((n=t.type.devtools)!=null&&n.hide))return[await this.capture(t,e)];if(t.subTree){let i=this.isKeepAlive(t)?this.getKeepAliveCachedInstances(t):this.getInternalInstanceChildren(t.subTree);return this.findQualifiedChildrenFromList(i,e)}else return[]}async findQualifiedChildrenFromList(t,e){return t=t.filter(n=>{var i;return!Vc(n)&&!((i=n.type.devtools)!=null&&i.hide)}),this.componentFilter.filter?Array.prototype.concat.apply([],await Promise.all(t.map(n=>this.findQualifiedChildren(n,e)))):Promise.all(t.map(n=>this.capture(n,e)))}getInternalInstanceChildren(t,e=null){let n=[];if(t)if(t.component)e?n.push({...t.component,suspense:e}):n.push(t.component);else if(t.suspense){let i=t.suspense.isInFallback?"suspense fallback":"suspense default";n.push(...this.getInternalInstanceChildren(t.suspense.activeBranch,{...t.suspense,suspenseKey:i}))}else Array.isArray(t.children)&&t.children.forEach(i=>{i.component?e?n.push({...i.component,suspense:e}):n.push(i.component):n.push(...this.getInternalInstanceChildren(i,e))});return n.filter(i=>{var r;return!Vc(i)&&!((r=i.type.devtools)!=null&&r.hide)})}mark(t,e=!1){let n=_n(t).instanceMap;(e||!n.has(t.__VUE_DEVTOOLS_NEXT_UID__))&&(n.set(t.__VUE_DEVTOOLS_NEXT_UID__,t),ze.value.instanceMap=n)}isKeepAlive(t){return t.type.__isKeepAlive&&t.__v_cache}getKeepAliveCachedInstances(t){return Array.from(t.__v_cache.values()).map(e=>e.component).filter(Boolean)}};re();var vC=We();re();var Ko=new Map,uu="performance";async function xC(t,e,n,i,r,s){let o=await _n(e);if(!o)return;let a=yn(i)||"Unknown Component",l=Re.perfUniqueGroupId++,c=`${n}-${r}`;if(o.perfGroupIds.set(c,{groupId:l,time:s}),await t.addTimelineEvent({layerId:uu,event:{time:Date.now(),data:{component:a,type:r,measure:"start"},title:a,subtitle:r,groupId:l}}),Ko.has(c)){let{app:u,uid:d,instance:h,type:f,time:p}=Ko.get(c);Ko.delete(c),await D0(t,u,d,h,f,p)}}function D0(t,e,n,i,r,s){let o=_n(e);if(!o)return;let a=yn(i)||"Unknown Component",l=`${n}-${r}`,c=o.perfGroupIds.get(l);if(c){let u=c.groupId,d=c.time,h=s-d;t.addTimelineEvent({layerId:uu,event:{time:Date.now(),data:{component:a,type:r,measure:"end",duration:{_custom:{type:"Duration",value:h,display:`${h} ms`}}},title:a,subtitle:r,groupId:u}})}else Ko.set(l,{app:e,uid:n,instance:i,type:r,time:s})}var d_="component-event";function bC(t){vC.isBrowser&&(t.addTimelineLayer({id:"mouse",label:"Mouse",color:10768815}),["mousedown","mouseup","click","dblclick"].forEach(e=>{!Re.timelineLayersState.recordingState||!Re.timelineLayersState.mouseEventEnabled||window.addEventListener(e,async n=>{await t.addTimelineEvent({layerId:"mouse",event:{time:Date.now(),data:{type:e,x:n.clientX,y:n.clientY},title:e}})},{capture:!0,passive:!0})}),t.addTimelineLayer({id:"keyboard",label:"Keyboard",color:8475055}),["keyup","keydown","keypress"].forEach(e=>{window.addEventListener(e,async n=>{!Re.timelineLayersState.recordingState||!Re.timelineLayersState.keyboardEventEnabled||await t.addTimelineEvent({layerId:"keyboard",event:{time:Date.now(),data:{type:e,key:n.key,ctrlKey:n.ctrlKey,shiftKey:n.shiftKey,altKey:n.altKey,metaKey:n.metaKey},title:n.key}})},{capture:!0,passive:!0})}),t.addTimelineLayer({id:d_,label:"Component events",color:5226637}),un.on.componentEmit(async(e,n,i,r)=>{if(!Re.timelineLayersState.recordingState||!Re.timelineLayersState.componentEventEnabled)return;let s=await _n(e);if(!s)return;let o=`${s.id}:${n.uid}`,a=yn(n)||"Unknown Component";t.addTimelineEvent({layerId:d_,event:{time:Date.now(),data:{component:{_custom:{type:"component-definition",display:a}},event:i,params:r},title:i,subtitle:`by ${a}`,meta:{componentId:o}}})}),t.addTimelineLayer({id:"performance",label:uu,color:4307050}),un.on.perfStart((e,n,i,r,s)=>{!Re.timelineLayersState.recordingState||!Re.timelineLayersState.performanceEventEnabled||xC(t,e,n,i,r,s)}),un.on.perfEnd((e,n,i,r,s)=>{!Re.timelineLayersState.recordingState||!Re.timelineLayersState.performanceEventEnabled||D0(t,e,n,i,r,s)}))}re();var SC=10,Pi=[];function TC(t){if(typeof window>"u")return;let e=window;if(t&&(e.$vm=t,Pi[0]!==t)){Pi.length>=SC&&Pi.pop();for(let n=Pi.length;n>0;n--)e[`$vm${n}`]=Pi[n]=Pi[n-1];e.$vm0=Pi[0]=t}}var Oi="components";function N0(t){return[{id:Oi,label:"Components",app:t},i=>{i.addInspector({id:Oi,label:"Components",treeFilterPlaceholder:"Search components"}),bC(i),i.on.getInspectorTree(async c=>{if(c.app===t&&c.inspectorId===Oi){let u=or(ze.value,c.instanceId);if(u){let d=new EC({filterText:c.filter,maxDepth:100,recursively:!1,api:i});c.rootNodes=await d.getComponentTree(u)}}}),i.on.getInspectorState(async c=>{var u;if(c.app===t&&c.inspectorId===Oi){let d=gC({instanceId:c.nodeId}),h=d.instance,f=(u=d.instance)==null?void 0:u.appContext.app,p={componentInstance:h,app:f,instanceData:d};jt.hooks.callHookWith(g=>{g.forEach(S=>S(p))},"inspectComponent"),c.state=d,TC(h)}}),i.on.editInspectorState(async c=>{c.app===t&&c.inspectorId===Oi&&(ER(c),await i.sendInspectorState("components"))});let r=(0,o_.debounce)(()=>{i.sendInspectorTree(Oi)},120),s=(0,o_.debounce)(()=>{i.sendInspectorState(Oi)},120),o=un.on.componentAdded(async(c,u,d,h)=>{var f,p,g;if(Re.highPerfModeEnabled||(g=(p=(f=c?._instance)==null?void 0:f.type)==null?void 0:p.devtools)!=null&&g.hide||!c||typeof u!="number"&&!u||!h)return;let S=await kc({app:c,uid:u,instance:h}),v=await _n(c);h&&(h.__VUE_DEVTOOLS_NEXT_UID__==null&&(h.__VUE_DEVTOOLS_NEXT_UID__=S),v?.instanceMap.has(S)||(v?.instanceMap.set(S,h),ze.value.id===v?.id&&(ze.value.instanceMap=v.instanceMap))),v&&r()}),a=un.on.componentUpdated(async(c,u,d,h)=>{var f,p,g;if(Re.highPerfModeEnabled||(g=(p=(f=c?._instance)==null?void 0:f.type)==null?void 0:p.devtools)!=null&&g.hide||!c||typeof u!="number"&&!u||!h)return;let S=await kc({app:c,uid:u,instance:h}),v=await _n(c);h&&(h.__VUE_DEVTOOLS_NEXT_UID__==null&&(h.__VUE_DEVTOOLS_NEXT_UID__=S),v?.instanceMap.has(S)||(v?.instanceMap.set(S,h),ze.value.id===v?.id&&(ze.value.instanceMap=v.instanceMap))),v&&(r(),s())}),l=un.on.componentRemoved(async(c,u,d,h)=>{var f,p,g;if(Re.highPerfModeEnabled||(g=(p=(f=c?._instance)==null?void 0:f.type)==null?void 0:p.devtools)!=null&&g.hide||!c||typeof u!="number"&&!u||!h)return;let S=await _n(c);if(!S)return;let v=await kc({app:c,uid:u,instance:h});S?.instanceMap.delete(v),ze.value.id===S?.id&&(ze.value.instanceMap=S.instanceMap),r()})}]}var f_,h_;(h_=(f_=Qo.target).__VUE_DEVTOOLS_KIT__REGISTERED_PLUGIN_APPS__)!=null||(f_.__VUE_DEVTOOLS_KIT__REGISTERED_PLUGIN_APPS__=new Set);function L0(t,e){return un.setupDevToolsPlugin(t,e)}function du(t,e){let[n,i]=t;if(n.app!==e)return;let r=new $R({plugin:{setupFn:i,descriptor:n},ctx:jt});n.packageName==="vuex"&&r.on.editInspectorState(s=>{r.sendInspectorState(s.inspectorId)}),i(r)}function F0(t){Qo.target.__VUE_DEVTOOLS_KIT__REGISTERED_PLUGIN_APPS__.delete(t)}function da(t,e){Qo.target.__VUE_DEVTOOLS_KIT__REGISTERED_PLUGIN_APPS__.has(t)||Re.highPerfModeEnabled&&!e?.inspectingComponent||(Qo.target.__VUE_DEVTOOLS_KIT__REGISTERED_PLUGIN_APPS__.add(t),pr.forEach(n=>{du(n,t)}))}re();var ds=We(),AC=ir();re();var cr=We(),ur="__VUE_DEVTOOLS_ROUTER__",Ni="__VUE_DEVTOOLS_ROUTER_INFO__",p_,m_;(m_=(p_=cr.target)[Ni])!=null||(p_[Ni]={currentRoute:null,routes:[]});var g_,__;(__=(g_=cr.target)[ur])!=null||(g_[ur]={});var MC=new Proxy(cr.target[Ni],{get(t,e){return cr.target[Ni][e]}}),wC=new Proxy(cr.target[ur],{get(t,e){if(e==="value")return cr.target[ur]}});function RC(t){let e=new Map;return(t?.getRoutes()||[]).filter(n=>!e.has(n.path)&&e.set(n.path,1))}function fu(t){return t.map(e=>{let{path:n,name:i,children:r,meta:s}=e;return r?.length&&(r=fu(r)),{path:n,name:i,children:r,meta:s}})}function CC(t){if(t){let{fullPath:e,hash:n,href:i,path:r,name:s,matched:o,params:a,query:l}=t;return{fullPath:e,hash:n,href:i,path:r,name:s,params:a,query:l,matched:fu(o)}}return t}function U0(t,e){function n(){var i;let r=(i=t.app)==null?void 0:i.config.globalProperties.$router,s=CC(r?.currentRoute.value),o=fu(RC(r)),a=console.warn;console.warn=()=>{},ds.target[Ni]={currentRoute:s?(0,ds.deepClone)(s):{},routes:(0,ds.deepClone)(o)},ds.target[ur]=r,console.warn=a}n(),un.on.componentUpdated((0,AC.debounce)(()=>{var i;((i=e.value)==null?void 0:i.app)===t.app&&(n(),!Re.highPerfModeEnabled&&jt.hooks.callHook("routerInfoUpdated",{state:ds.target[Ni]}))},200))}function B0(t){return{async getInspectorTree(e){let n={...e,app:ze.value.app,rootNodes:[]};return await new Promise(i=>{t.callHookWith(async r=>{await Promise.all(r.map(s=>s(n))),i()},"getInspectorTree")}),n.rootNodes},async getInspectorState(e){let n={...e,app:ze.value.app,state:null},i={currentTab:`custom-inspector:${e.inspectorId}`};return await new Promise(r=>{t.callHookWith(async s=>{await Promise.all(s.map(o=>o(n,i))),r()},"getInspectorState")}),n.state},editInspectorState(e){let n=new o0,i={...e,app:ze.value.app,set:(r,s=e.path,o=e.state.value,a)=>{n.set(r,s,o,a||n.createDefaultSetCallback(e.state))}};t.callHookWith(r=>{r.forEach(s=>s(i))},"editInspectorState")},sendInspectorState(e){let n=ai(e);t.callHook("sendInspectorState",{inspectorId:e,plugin:{descriptor:n.descriptor,setupFn:()=>({})}})},inspectComponentInspector(){return cR()},cancelInspectComponentInspector(){return lR()},getComponentRenderCode(e){let n=or(ze.value,e);if(n)return typeof n?.type!="function"?n.render.toString():n.type.toString()},scrollToComponent(e){return uR({id:e})},openInEditor:FR,getVueInspector:pR,toggleApp(e,n){let i=Gn.value.find(r=>r.id===e);i&&(lu(e),Jo(i),U0(i,ze),ou(),da(i.app,n))},inspectDOM(e){let n=or(ze.value,e);if(n){let[i]=ar(n);i&&(Xw.target.__VUE_DEVTOOLS_INSPECT_DOM_TARGET__=i)}},updatePluginSettings(e,n,i){BR(e,n,i)},getPluginSettings(e){return{options:UR(e),values:A0(e)}}}}re();var ia=We(),y_,E_;(E_=(y_=ia.target).__VUE_DEVTOOLS_ENV__)!=null||(y_.__VUE_DEVTOOLS_ENV__={vitePluginDetected:!1});function k0(){return ia.target.__VUE_DEVTOOLS_ENV__}function IC(t){ia.target.__VUE_DEVTOOLS_ENV__={...ia.target.__VUE_DEVTOOLS_ENV__,...t}}var v_=_0(),x_,b_;(b_=(x_=Z_.target).__VUE_DEVTOOLS_KIT_CONTEXT__)!=null||(x_.__VUE_DEVTOOLS_KIT_CONTEXT__={hooks:v_,get state(){return{...Re,activeAppRecordId:ze.id,activeAppRecord:ze.value,appRecords:Gn.value}},api:B0(v_)});var jt=Z_.target.__VUE_DEVTOOLS_KIT_CONTEXT__;re();var V0=We(),PC=Gw(Ww(),1),S_,T_,si=(T_=(S_=V0.target).__VUE_DEVTOOLS_NEXT_APP_RECORD_INFO__)!=null?T_:S_.__VUE_DEVTOOLS_NEXT_APP_RECORD_INFO__={id:0,appIds:new Set};function OC(t,e){var n;return((n=t?._component)==null?void 0:n.name)||`App ${e}`}function DC(t){var e,n,i,r;if(t._instance)return t._instance;if((n=(e=t._container)==null?void 0:e._vnode)!=null&&n.component)return(r=(i=t._container)==null?void 0:i._vnode)==null?void 0:r.component}function NC(t){let e=t.__VUE_DEVTOOLS_NEXT_APP_RECORD_ID__;e!=null&&(si.appIds.delete(e),si.id--)}function LC(t,e){if(t.__VUE_DEVTOOLS_NEXT_APP_RECORD_ID__!=null)return t.__VUE_DEVTOOLS_NEXT_APP_RECORD_ID__;let n=e??(si.id++).toString();if(e&&si.appIds.has(n)){let i=1;for(;si.appIds.has(`${e}_${i}`);)i++;n=`${e}_${i}`}return si.appIds.add(n),t.__VUE_DEVTOOLS_NEXT_APP_RECORD_ID__=n,n}function FC(t,e){var n,i;let r=DC(t);if(r){si.id++;let s=OC(t,si.id.toString()),o=LC(t,(0,PC.default)(s)),[a]=ar(r),l={id:o,name:s,types:e,instanceMap:new Map,perfGroupIds:new Map,rootInstance:r,iframe:V0.isBrowser&&document!==a?.ownerDocument?(i=(n=a?.ownerDocument)==null?void 0:n.location)==null?void 0:i.pathname:void 0};t.__VUE_DEVTOOLS_NEXT_APP_RECORD__=l;let c=`${l.id}:root`;return l.instanceMap.set(c,l.rootInstance),l.rootInstance.__VUE_DEVTOOLS_NEXT_UID__=c,l}else return{}}re();function G0(t,e=!1){if(e){let a=function(c){try{let u=window.parent.__VUE_DEVTOOLS_GLOBAL_HOOK__;u&&c(u)}catch{}};var n=a;let l={id:"vue-devtools-next",devtoolsVersion:"7.0",on:(c,u)=>{a(d=>{d.on(c,u)})},once:(c,u)=>{a(d=>{d.once(c,u)})},off:(c,u)=>{a(d=>{d.off(c,u)})},emit:(c,...u)=>{a(d=>{d.emit(c,...u)})}};Object.defineProperty(t,"__VUE_DEVTOOLS_GLOBAL_HOOK__",{get(){return l},configurable:!0})}function i(a){if(!a.__vdevtools__injected)try{a.__vdevtools__injected=!0;let l=()=>{try{a.contentWindow.__VUE_DEVTOOLS_IFRAME__=a;let c=a.contentDocument.createElement("script");c.textContent=`;(${G0.toString()})(window, true)`,a.contentDocument.documentElement.appendChild(c),c.parentNode.removeChild(c)}catch{}};l(),a.addEventListener("load",()=>l())}catch{}}function r(){if(typeof window>"u")return;let a=Array.from(document.querySelectorAll("iframe:not([data-vue-devtools-ignore])"));for(let l of a)i(l)}r();let s=0,o=setInterval(()=>{r(),s++,s>=5&&clearInterval(o)},1e3)}function H0(){var t;G0(ln.target),sr({vitePluginDetected:k0().vitePluginDetected});let e=((t=ln.target.__VUE_DEVTOOLS_GLOBAL_HOOK__)==null?void 0:t.id)==="vue-devtools-next";if(ln.target.__VUE_DEVTOOLS_GLOBAL_HOOK__&&e)return;let n=HR();if(ln.target.__VUE_DEVTOOLS_HOOK_REPLAY__)try{ln.target.__VUE_DEVTOOLS_HOOK_REPLAY__.forEach(i=>i(n)),ln.target.__VUE_DEVTOOLS_HOOK_REPLAY__=[]}catch(i){console.error("[vue-devtools] Error during hook replay",i)}n.once("init",i=>{ln.target.__VUE_DEVTOOLS_VUE2_APP_DETECTED__=!0,console.log("%c[_____Vue DevTools v7 log_____]","color: red; font-bold: 600; font-size: 16px;"),console.log("%cVue DevTools v7 detected in your Vue2 project. v7 only supports Vue3 and will not work.","font-bold: 500; font-size: 14px;");let r="https://chromewebstore.google.com/detail/vuejs-devtools/iaajmlceplecbljialhhkmedjlpdblhp",s="https://addons.mozilla.org/firefox/addon/vue-js-devtools-v6-legacy";console.log(`%cThe legacy version of chrome extension that supports both Vue 2 and Vue 3 has been moved to %c ${r}`,"font-size: 14px;","text-decoration: underline; cursor: pointer;font-size: 14px;"),console.log(`%cThe legacy version of firefox extension that supports both Vue 2 and Vue 3 has been moved to %c ${s}`,"font-size: 14px;","text-decoration: underline; cursor: pointer;font-size: 14px;"),console.log("%cPlease install and enable only the legacy version for your Vue2 app.","font-bold: 500; font-size: 14px;"),console.log("%c[_____Vue DevTools v7 log_____]","color: red; font-bold: 600; font-size: 16px;")}),un.on.setupDevtoolsPlugin((i,r)=>{var s;T0(i,r);let{app:o}=(s=ze)!=null?s:{};i.settings&&M0(i.id,i.settings),o&&du([i,r],o)}),$w(()=>{pr.filter(([r])=>r.id!=="components").forEach(([r,s])=>{n.emit("devtools-plugin:setup",r,s,{target:"legacy"})})}),un.on.vueAppInit(async(i,r,s)=>{let a={...FC(i,s),app:i,version:r};x0(a),Gn.value.length===1&&(Jo(a),lu(a.id),U0(a,ze),da(a.app)),L0(...N0(a.app)),sr({connected:!0}),n.apps.push(i)}),un.on.vueAppUnmount(async i=>{let r=Gn.value.filter(s=>s.app!==i);r.length===0&&sr({connected:!1}),b0(i),NC(i),ze.value.app===i&&(Jo(r[0]),jt.hooks.callHook("sendActiveAppUpdatedToClient")),ln.target.__VUE_DEVTOOLS_GLOBAL_HOOK__.apps.splice(ln.target.__VUE_DEVTOOLS_GLOBAL_HOOK__.apps.indexOf(i),1),F0(i)}),zR(n),ln.target.__VUE_DEVTOOLS_GLOBAL_HOOK__?ln.isNuxtApp||Object.assign(__VUE_DEVTOOLS_GLOBAL_HOOK__,n):Object.defineProperty(ln.target,"__VUE_DEVTOOLS_GLOBAL_HOOK__",{get(){return n},configurable:!0})}function UC(t){return new Promise(e=>{if(Re.connected&&Re.clientConnected){t(),e();return}jt.hooks.hook("devtoolsConnectedUpdated",({state:n})=>{n.connected&&n.clientConnected&&(t(),e())})})}re();function z0(t){Re.highPerfModeEnabled=t??!Re.highPerfModeEnabled,!t&&ze.value&&da(ze.value.app)}re();re();var BC=We();function kC(t){let e=new Set,n=t._custom.value;for(let i=0;i<n.length;i++){let r=n[i];e.add(fa(r))}return e}function VC(t){let e=new Map,n=t._custom.value;for(let i=0;i<n.length;i++){let{key:r,value:s}=n[i];e.set(r,fa(s))}return e}function fa(t){if(t!==ys){if(t===Es)return Number.POSITIVE_INFINITY;if(t===vs)return Number.NEGATIVE_INFINITY;if(t===xs)return Number.NaN;if(t&&t._custom){let{_custom:e}=t;return e.type==="component"?ze.value.instanceMap.get(e.id):e.type==="map"?VC(t):e.type==="set"?kC(t):e.type==="bigint"?BigInt(e.value):fa(e.value)}else if(a_.test(t)){let[,e]=a_.exec(t);return Symbol.for(e)}else if(ea.test(t)){let[,e,n,,i]=ea.exec(t),r=new BC.target[e](n);return e==="Error"&&i&&(r.stack=i),r}else return t}}function W0(t,e){return fa(e)}function ha(t,e=!0){let n=typeof t;if(t==null||t===ys||t==="undefined")return"null";if(n==="boolean"||n==="number"||t===Es||t===vs||t===xs)return"literal";if(t?._custom)return e||t._custom.display!=null||t._custom.displayText!=null?"custom":ha(t._custom.value);if(typeof t=="string"){let i=ea.exec(t);if(i){let[,r]=i;return`native ${r}`}else return"string"}else return Array.isArray(t)||t?._isArray?"array":ca(t)?"plain-object":"unknown"}function $0(t,e=!1,n){var i,r,s;let{customClass:o}=n??{},a,l=ha(t,!1);if(l!=="custom"&&t?._custom&&(t=t._custom.value),a=tC(t))return a;if(l==="custom")return((i=t._custom.value)==null?void 0:i._custom)&&$0(t._custom.value,e,n)||t._custom.displayText||t._custom.display;if(l==="array")return`Array[${t.length}]`;if(l==="plain-object")return`Object${Object.keys(t).length?"":" (empty)"}`;if(l?.includes("native"))return ua((r=ea.exec(t))==null?void 0:r[2]);if(typeof t=="string"){let c=t.match(YR);c?t=fs(c[1]):e?t=`<span>"</span>${o?.string?`<span class=${o.string}>${fs(t)}</span>`:fs(t)}<span>"</span>`:t=o?.string?`<span class="${(s=o?.string)!=null?s:""}">${fs(t)}</span>`:fs(t)}return t}function fs(t){return ua(t).replace(/ /g,"&nbsp;").replace(/\n/g,"<span>\\n</span>")}function X0(t){var e,n,i;let r,s=ha(t)==="custom",o={};if(s){let a=t,l=(e=a._custom)==null?void 0:e.value,c=(n=a._custom)==null?void 0:n.type,u=typeof l=="object"&&l!==null&&"_custom"in l?X0(l):{inherit:void 0,value:void 0,customType:void 0};o=u.inherit||((i=a._custom)==null?void 0:i.fields)||{},t=u.value||l,r=u.customType||c}return t&&t._isArray&&(t=t.items),{value:t,inherit:o,customType:r}}function GC(t,e){return e==="bigint"||e==="date"?t:nC(JSON.stringify(t))}function HC(t,e){return e==="bigint"?BigInt(t):e==="date"?new Date(t):JSON.parse(iC(t),W0)}re();var zC=We();function q0(t){Re.devtoolsClientDetected={...Re.devtoolsClientDetected,...t};let e=Object.values(Re.devtoolsClientDetected).some(Boolean);z0(!e)}var A_,M_;(M_=(A_=zC.target).__VUE_DEVTOOLS_UPDATE_CLIENT_DETECTED__)!=null||(A_.__VUE_DEVTOOLS_UPDATE_CLIENT_DETECTED__=q0);re();var zt=We(),hu=Og();re();re();re();re();re();var WC=class{constructor(){this.keyToValue=new Map,this.valueToKey=new Map}set(t,e){this.keyToValue.set(t,e),this.valueToKey.set(e,t)}getByKey(t){return this.keyToValue.get(t)}getByValue(t){return this.valueToKey.get(t)}clear(){this.keyToValue.clear(),this.valueToKey.clear()}},Y0=class{constructor(t){this.generateIdentifier=t,this.kv=new WC}register(t,e){this.kv.getByValue(t)||(e||(e=this.generateIdentifier(t)),this.kv.set(e,t))}clear(){this.kv.clear()}getIdentifier(t){return this.kv.getByValue(t)}getValue(t){return this.kv.getByKey(t)}},$C=class extends Y0{constructor(){super(t=>t.name),this.classToAllowedProps=new Map}register(t,e){typeof e=="object"?(e.allowProps&&this.classToAllowedProps.set(t,e.allowProps),super.register(t,e.identifier)):super.register(t,e)}getAllowedProps(t){return this.classToAllowedProps.get(t)}};re();re();function XC(t){if("values"in Object)return Object.values(t);let e=[];for(let n in t)t.hasOwnProperty(n)&&e.push(t[n]);return e}function qC(t,e){let n=XC(t);if("find"in n)return n.find(e);let i=n;for(let r=0;r<i.length;r++){let s=i[r];if(e(s))return s}}function dr(t,e){Object.entries(t).forEach(([n,i])=>e(i,n))}function jo(t,e){return t.indexOf(e)!==-1}function w_(t,e){for(let n=0;n<t.length;n++){let i=t[n];if(e(i))return i}}var YC=class{constructor(){this.transfomers={}}register(t){this.transfomers[t.name]=t}findApplicable(t){return qC(this.transfomers,e=>e.isApplicable(t))}findByName(t){return this.transfomers[t]}};re();re();var KC=t=>Object.prototype.toString.call(t).slice(8,-1),K0=t=>typeof t>"u",jC=t=>t===null,ms=t=>typeof t!="object"||t===null||t===Object.prototype?!1:Object.getPrototypeOf(t)===null?!0:Object.getPrototypeOf(t)===Object.prototype,Kc=t=>ms(t)&&Object.keys(t).length===0,li=t=>Array.isArray(t),ZC=t=>typeof t=="string",JC=t=>typeof t=="number"&&!isNaN(t),QC=t=>typeof t=="boolean",eI=t=>t instanceof RegExp,gs=t=>t instanceof Map,_s=t=>t instanceof Set,j0=t=>KC(t)==="Symbol",tI=t=>t instanceof Date&&!isNaN(t.valueOf()),nI=t=>t instanceof Error,R_=t=>typeof t=="number"&&isNaN(t),iI=t=>QC(t)||jC(t)||K0(t)||JC(t)||ZC(t)||j0(t),rI=t=>typeof t=="bigint",sI=t=>t===1/0||t===-1/0,oI=t=>ArrayBuffer.isView(t)&&!(t instanceof DataView),aI=t=>t instanceof URL;re();var Z0=t=>t.replace(/\./g,"\\."),zc=t=>t.map(String).map(Z0).join("."),ps=t=>{let e=[],n="";for(let r=0;r<t.length;r++){let s=t.charAt(r);if(s==="\\"&&t.charAt(r+1)==="."){n+=".",r++;continue}if(s==="."){e.push(n),n="";continue}n+=s}let i=n;return e.push(i),e};re();function In(t,e,n,i){return{isApplicable:t,annotation:e,transform:n,untransform:i}}var J0=[In(K0,"undefined",()=>null,()=>{}),In(rI,"bigint",t=>t.toString(),t=>typeof BigInt<"u"?BigInt(t):(console.error("Please add a BigInt polyfill."),t)),In(tI,"Date",t=>t.toISOString(),t=>new Date(t)),In(nI,"Error",(t,e)=>{let n={name:t.name,message:t.message};return e.allowedErrorProps.forEach(i=>{n[i]=t[i]}),n},(t,e)=>{let n=new Error(t.message);return n.name=t.name,n.stack=t.stack,e.allowedErrorProps.forEach(i=>{n[i]=t[i]}),n}),In(eI,"regexp",t=>""+t,t=>{let e=t.slice(1,t.lastIndexOf("/")),n=t.slice(t.lastIndexOf("/")+1);return new RegExp(e,n)}),In(_s,"set",t=>[...t.values()],t=>new Set(t)),In(gs,"map",t=>[...t.entries()],t=>new Map(t)),In(t=>R_(t)||sI(t),"number",t=>R_(t)?"NaN":t>0?"Infinity":"-Infinity",Number),In(t=>t===0&&1/t===-1/0,"number",()=>"-0",Number),In(aI,"URL",t=>t.toString(),t=>new URL(t))];function pa(t,e,n,i){return{isApplicable:t,annotation:e,transform:n,untransform:i}}var Q0=pa((t,e)=>j0(t)?!!e.symbolRegistry.getIdentifier(t):!1,(t,e)=>["symbol",e.symbolRegistry.getIdentifier(t)],t=>t.description,(t,e,n)=>{let i=n.symbolRegistry.getValue(e[1]);if(!i)throw new Error("Trying to deserialize unknown symbol");return i}),lI=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,Uint8ClampedArray].reduce((t,e)=>(t[e.name]=e,t),{}),ey=pa(oI,t=>["typed-array",t.constructor.name],t=>[...t],(t,e)=>{let n=lI[e[1]];if(!n)throw new Error("Trying to deserialize unknown typed array");return new n(t)});function ty(t,e){return t?.constructor?!!e.classRegistry.getIdentifier(t.constructor):!1}var ny=pa(ty,(t,e)=>["class",e.classRegistry.getIdentifier(t.constructor)],(t,e)=>{let n=e.classRegistry.getAllowedProps(t.constructor);if(!n)return{...t};let i={};return n.forEach(r=>{i[r]=t[r]}),i},(t,e,n)=>{let i=n.classRegistry.getValue(e[1]);if(!i)throw new Error(`Trying to deserialize unknown class '${e[1]}' - check https://github.com/blitz-js/superjson/issues/116#issuecomment-773996564`);return Object.assign(Object.create(i.prototype),t)}),iy=pa((t,e)=>!!e.customTransformerRegistry.findApplicable(t),(t,e)=>["custom",e.customTransformerRegistry.findApplicable(t).name],(t,e)=>e.customTransformerRegistry.findApplicable(t).serialize(t),(t,e,n)=>{let i=n.customTransformerRegistry.findByName(e[1]);if(!i)throw new Error("Trying to deserialize unknown custom value");return i.deserialize(t)}),cI=[ny,Q0,iy,ey],C_=(t,e)=>{let n=w_(cI,r=>r.isApplicable(t,e));if(n)return{value:n.transform(t,e),type:n.annotation(t,e)};let i=w_(J0,r=>r.isApplicable(t,e));if(i)return{value:i.transform(t,e),type:i.annotation}},ry={};J0.forEach(t=>{ry[t.annotation]=t});var uI=(t,e,n)=>{if(li(e))switch(e[0]){case"symbol":return Q0.untransform(t,e,n);case"class":return ny.untransform(t,e,n);case"custom":return iy.untransform(t,e,n);case"typed-array":return ey.untransform(t,e,n);default:throw new Error("Unknown transformation: "+e)}else{let i=ry[e];if(!i)throw new Error("Unknown transformation: "+e);return i.untransform(t,n)}};re();var rr=(t,e)=>{if(e>t.size)throw new Error("index out of bounds");let n=t.keys();for(;e>0;)n.next(),e--;return n.next().value};function sy(t){if(jo(t,"__proto__"))throw new Error("__proto__ is not allowed as a property");if(jo(t,"prototype"))throw new Error("prototype is not allowed as a property");if(jo(t,"constructor"))throw new Error("constructor is not allowed as a property")}var dI=(t,e)=>{sy(e);for(let n=0;n<e.length;n++){let i=e[n];if(_s(t))t=rr(t,+i);else if(gs(t)){let r=+i,s=+e[++n]==0?"key":"value",o=rr(t,r);switch(s){case"key":t=o;break;case"value":t=t.get(o);break}}else t=t[i]}return t},jc=(t,e,n)=>{if(sy(e),e.length===0)return n(t);let i=t;for(let s=0;s<e.length-1;s++){let o=e[s];if(li(i)){let a=+o;i=i[a]}else if(ms(i))i=i[o];else if(_s(i)){let a=+o;i=rr(i,a)}else if(gs(i)){if(s===e.length-2)break;let l=+o,c=+e[++s]==0?"key":"value",u=rr(i,l);switch(c){case"key":i=u;break;case"value":i=i.get(u);break}}}let r=e[e.length-1];if(li(i)?i[+r]=n(i[+r]):ms(i)&&(i[r]=n(i[r])),_s(i)){let s=rr(i,+r),o=n(s);s!==o&&(i.delete(s),i.add(o))}if(gs(i)){let s=+e[e.length-2],o=rr(i,s);switch(+r==0?"key":"value"){case"key":{let l=n(o);i.set(l,i.get(o)),l!==o&&i.delete(o);break}case"value":{i.set(o,n(i.get(o)));break}}}return t};function Zc(t,e,n=[]){if(!t)return;if(!li(t)){dr(t,(s,o)=>Zc(s,e,[...n,...ps(o)]));return}let[i,r]=t;r&&dr(r,(s,o)=>{Zc(s,e,[...n,...ps(o)])}),e(i,n)}function fI(t,e,n){return Zc(e,(i,r)=>{t=jc(t,r,s=>uI(s,i,n))}),t}function hI(t,e){function n(i,r){let s=dI(t,ps(r));i.map(ps).forEach(o=>{t=jc(t,o,()=>s)})}if(li(e)){let[i,r]=e;i.forEach(s=>{t=jc(t,ps(s),()=>t)}),r&&dr(r,n)}else dr(e,n);return t}var pI=(t,e)=>ms(t)||li(t)||gs(t)||_s(t)||ty(t,e);function mI(t,e,n){let i=n.get(t);i?i.push(e):n.set(t,[e])}function gI(t,e){let n={},i;return t.forEach(r=>{if(r.length<=1)return;e||(r=r.map(a=>a.map(String)).sort((a,l)=>a.length-l.length));let[s,...o]=r;s.length===0?i=o.map(zc):n[zc(s)]=o.map(zc)}),i?Kc(n)?[i]:[i,n]:Kc(n)?void 0:n}var oy=(t,e,n,i,r=[],s=[],o=new Map)=>{var a;let l=iI(t);if(!l){mI(t,r,e);let p=o.get(t);if(p)return i?{transformedValue:null}:p}if(!pI(t,n)){let p=C_(t,n),g=p?{transformedValue:p.value,annotations:[p.type]}:{transformedValue:t};return l||o.set(t,g),g}if(jo(s,t))return{transformedValue:null};let c=C_(t,n),u=(a=c?.value)!=null?a:t,d=li(u)?[]:{},h={};dr(u,(p,g)=>{if(g==="__proto__"||g==="constructor"||g==="prototype")throw new Error(`Detected property ${g}. This is a prototype pollution risk, please remove it from your object.`);let S=oy(p,e,n,i,[...r,g],[...s,t],o);d[g]=S.transformedValue,li(S.annotations)?h[g]=S.annotations:ms(S.annotations)&&dr(S.annotations,(v,M)=>{h[Z0(g)+"."+M]=v})});let f=Kc(h)?{transformedValue:d,annotations:c?[c.type]:void 0}:{transformedValue:d,annotations:c?[c.type,h]:h};return l||o.set(t,f),f};re();re();function ma(t){return Object.prototype.toString.call(t).slice(8,-1)}function I_(t){return ma(t)==="Array"}function _I(t){if(ma(t)!=="Object")return!1;let e=Object.getPrototypeOf(t);return!!e&&e.constructor===Object&&e===Object.prototype}function yI(t){return ma(t)==="Null"}function EI(t,e,n,i,r){return s=>t(s)||e(s)||!!n&&n(s)||!!i&&i(s)||!!r&&r(s)}function vI(t){return ma(t)==="Undefined"}var O2=EI(yI,vI);function xI(t,e,n,i,r){let s={}.propertyIsEnumerable.call(i,e)?"enumerable":"nonenumerable";s==="enumerable"&&(t[e]=n),r&&s==="nonenumerable"&&Object.defineProperty(t,e,{value:n,enumerable:!1,writable:!0,configurable:!0})}function Jc(t,e={}){if(I_(t))return t.map(r=>Jc(r,e));if(!_I(t))return t;let n=Object.getOwnPropertyNames(t),i=Object.getOwnPropertySymbols(t);return[...n,...i].reduce((r,s)=>{if(I_(e.props)&&!e.props.includes(s))return r;let o=t[s],a=Jc(o,e);return xI(r,s,a,t,e.nonenumerable),r},{})}var ve=class{constructor({dedupe:t=!1}={}){this.classRegistry=new $C,this.symbolRegistry=new Y0(e=>{var n;return(n=e.description)!=null?n:""}),this.customTransformerRegistry=new YC,this.allowedErrorProps=[],this.dedupe=t}serialize(t){let e=new Map,n=oy(t,e,this,this.dedupe),i={json:n.transformedValue};n.annotations&&(i.meta={...i.meta,values:n.annotations});let r=gI(e,this.dedupe);return r&&(i.meta={...i.meta,referentialEqualities:r}),i}deserialize(t){let{json:e,meta:n}=t,i=Jc(e);return n?.values&&(i=fI(i,n.values,this)),n?.referentialEqualities&&(i=hI(i,n.referentialEqualities)),i}stringify(t){return JSON.stringify(this.serialize(t))}parse(t){return this.deserialize(JSON.parse(t))}registerClass(t,e){this.classRegistry.register(t,e)}registerSymbol(t,e){this.symbolRegistry.register(t,e)}registerCustom(t,e){this.customTransformerRegistry.register({name:e,...t})}allowErrorProps(...t){this.allowedErrorProps.push(...t)}};ve.defaultInstance=new ve;ve.serialize=ve.defaultInstance.serialize.bind(ve.defaultInstance);ve.deserialize=ve.defaultInstance.deserialize.bind(ve.defaultInstance);ve.stringify=ve.defaultInstance.stringify.bind(ve.defaultInstance);ve.parse=ve.defaultInstance.parse.bind(ve.defaultInstance);ve.registerClass=ve.defaultInstance.registerClass.bind(ve.defaultInstance);ve.registerSymbol=ve.defaultInstance.registerSymbol.bind(ve.defaultInstance);ve.registerCustom=ve.defaultInstance.registerCustom.bind(ve.defaultInstance);ve.allowErrorProps=ve.defaultInstance.allowErrorProps.bind(ve.defaultInstance);var D2=ve.serialize,N2=ve.deserialize,L2=ve.stringify,F2=ve.parse,U2=ve.registerClass,B2=ve.registerCustom,k2=ve.registerSymbol,V2=ve.allowErrorProps;re();var P_="__devtools-kit-broadcast-messaging-event-key__",bI="__devtools-kit:broadcast-channel__";function O_(){let t=new BroadcastChannel(bI);return{post:e=>{t.postMessage(ve.stringify({event:P_,data:e}))},on:e=>{t.onmessage=n=>{let i=ve.parse(n.data);i.event===P_&&e(i.data)}}}}re();re();var mr=We(),ay="electron:client-context",ly="electron:proxy-context",cy="electron:server-context",oi={CLIENT_TO_PROXY:"client->proxy",PROXY_TO_CLIENT:"proxy->client",PROXY_TO_SERVER:"proxy->server",SERVER_TO_PROXY:"server->proxy"};function SI(){return mr.target[ay]}function TI(t){mr.target[ay]=t}function AI(){return mr.target[ly]}function MI(t){mr.target[ly]=t}function wI(){return mr.target[cy]}function RI(t){mr.target[cy]=t}function CI(){let t=SI();return{post:e=>{t.emit(oi.CLIENT_TO_PROXY,ve.stringify(e))},on:e=>{t.on(oi.PROXY_TO_CLIENT,n=>{e(ve.parse(n))})}}}re();function II(){let t=AI();return{post:e=>{},on:e=>{t.on(oi.SERVER_TO_PROXY,n=>{t.broadcast.emit(oi.PROXY_TO_CLIENT,n)}),t.on(oi.CLIENT_TO_PROXY,n=>{t.broadcast.emit(oi.PROXY_TO_SERVER,n)})}}}re();function PI(){let t=wI();return{post:e=>{t.emit(oi.SERVER_TO_PROXY,ve.stringify(e))},on:e=>{t.on(oi.PROXY_TO_SERVER,n=>{e(ve.parse(n))})}}}re();re();var uy=We(),dy="electron:client-context",ra={CLIENT_TO_PROXY:"client->proxy",PROXY_TO_CLIENT:"proxy->client",PROXY_TO_SERVER:"proxy->server",SERVER_TO_PROXY:"server->proxy"};function OI(){return uy.target[dy]}function fy(t){uy.target[dy]=t}function DI(){let t=!1,e=null,n=null,i=null;function r(){try{clearTimeout(n),e=chrome.runtime.connect({name:`${chrome.devtools.inspectedWindow.tabId}`}),fy(e),t=!1,e?.onMessage.addListener(i),e.onDisconnect.addListener(()=>{t=!0,e?.onMessage.removeListener(i),n=setTimeout(r,1e3)})}catch{t=!0}}return r(),{post:s=>{t||e?.postMessage(ve.stringify(s))},on:s=>{i=o=>{t||s(ve.parse(o))},e?.onMessage.addListener(i)}}}re();function NI(){let t=chrome.runtime.connect({name:"content-script"});function e(i){window.postMessage({source:ra.PROXY_TO_SERVER,payload:i},"*")}function n(i){if(i.data&&i.data.source===ra.SERVER_TO_PROXY)try{t.postMessage(i.data.payload)}catch{}}return t.onMessage.addListener(e),window.addEventListener("message",n),t.onDisconnect.addListener(()=>{window.removeEventListener("message",n),e(ve.stringify({event:"shutdown"}))}),e(ve.stringify({event:"init"})),{post:i=>{},on:i=>{}}}re();function LI(){return{post:t=>{window.postMessage({source:ra.SERVER_TO_PROXY,payload:ve.stringify(t)},"*")},on:t=>{let e=n=>{n.data.source===ra.PROXY_TO_SERVER&&n.data.payload&&t(ve.parse(n.data.payload))};return window.addEventListener("message",e),()=>{window.removeEventListener("message",e)}}}}re();var FI=We();re();var hy=We(),sa="__devtools-kit-iframe-messaging-event-key__",py="iframe:server-context";function D_(){return hy.target[py]}function UI(t){hy.target[py]=t}function BI(){return FI.isBrowser?{post:t=>window.parent.postMessage(ve.stringify({event:sa,data:t}),"*"),on:t=>window.addEventListener("message",e=>{try{let n=ve.parse(e.data);e.source===window.parent&&n.event===sa&&t(n.data)}catch{}})}:{post:t=>{},on:t=>{}}}re();var kI=We();function VI(){return kI.isBrowser?{post:t=>{var e;let n=D_();(e=n?.contentWindow)==null||e.postMessage(ve.stringify({event:sa,data:t}),"*")},on:t=>{window.addEventListener("message",e=>{let n=D_();try{let i=ve.parse(e.data);e.source===n?.contentWindow&&i.event===sa&&t(i.data)}catch{}})}}:{post:t=>{},on:t=>{}}}re();re();var ga=We(),oa="__devtools-kit-vite-messaging-event-key__",my="vite:client-context",gy="vite:server-context";function GI(){return ga.target[my]}function HI(t){ga.target[my]=t}function zI(){return ga.target[gy]}function WI(t){ga.target[gy]=t}function $I(){let t=GI();return{post:e=>{t?.send(oa,ve.stringify(e))},on:e=>{t?.on(oa,n=>{e(ve.parse(n))})}}}re();function XI(){var t;let e=zI(),n=(t=e.hot)!=null?t:e.ws;return{post:i=>n?.send(oa,ve.stringify(i)),on:i=>n?.on(oa,r=>{i(ve.parse(r))})}}var N_,L_;(L_=(N_=zt.target).__VUE_DEVTOOLS_KIT_MESSAGE_CHANNELS__)!=null||(N_.__VUE_DEVTOOLS_KIT_MESSAGE_CHANNELS__=[]);var F_,U_;(U_=(F_=zt.target).__VUE_DEVTOOLS_KIT_RPC_CLIENT__)!=null||(F_.__VUE_DEVTOOLS_KIT_RPC_CLIENT__=null);var B_,k_;(k_=(B_=zt.target).__VUE_DEVTOOLS_KIT_RPC_SERVER__)!=null||(B_.__VUE_DEVTOOLS_KIT_RPC_SERVER__=null);var V_,G_;(G_=(V_=zt.target).__VUE_DEVTOOLS_KIT_VITE_RPC_CLIENT__)!=null||(V_.__VUE_DEVTOOLS_KIT_VITE_RPC_CLIENT__=null);var H_,z_;(z_=(H_=zt.target).__VUE_DEVTOOLS_KIT_VITE_RPC_SERVER__)!=null||(H_.__VUE_DEVTOOLS_KIT_VITE_RPC_SERVER__=null);var W_,$_;($_=(W_=zt.target).__VUE_DEVTOOLS_KIT_BROADCAST_RPC_SERVER__)!=null||(W_.__VUE_DEVTOOLS_KIT_BROADCAST_RPC_SERVER__=null);function qI(t){zt.target.__VUE_DEVTOOLS_KIT_RPC_CLIENT__=t}function _y(t){zt.target.__VUE_DEVTOOLS_KIT_RPC_SERVER__=t}function YI(){return zt.target.__VUE_DEVTOOLS_KIT_RPC_CLIENT__}function yy(){return zt.target.__VUE_DEVTOOLS_KIT_RPC_SERVER__}function Ey(t){zt.target.__VUE_DEVTOOLS_KIT_VITE_RPC_CLIENT__=t}function vy(t){zt.target.__VUE_DEVTOOLS_KIT_VITE_RPC_SERVER__=t}function KI(){return zt.target.__VUE_DEVTOOLS_KIT_VITE_RPC_CLIENT__}function jI(){return zt.target.__VUE_DEVTOOLS_KIT_VITE_RPC_SERVER__}function pu(t,e="client"){let n={iframe:{client:BI,server:VI}[e],electron:{client:CI,proxy:II,server:PI}[e],vite:{client:$I,server:XI}[e],broadcast:{client:O_,server:O_}[e],extension:{client:DI,proxy:NI,server:LI}[e]}[t];return n()}function ZI(t,e={}){let{channel:n,options:i,preset:r}=e,s=r?pu(r):n,o=(0,hu.createBirpc)(t,{...i,...s,timeout:-1});if(r==="vite"){Ey(o);return}return qI(o),o}function JI(t,e={}){let{channel:n,options:i,preset:r}=e,s=r?pu(r,"server"):n,o=yy();if(o)o.updateChannels(a=>{a.push(s)});else{let a=(0,hu.createBirpcGroup)(t,[s],{...i,timeout:-1});if(r==="vite"){vy(a);return}_y(a)}}function QI(t={}){let{channel:e,options:n,preset:i}=t,r=i?pu(i,"proxy"):e;return(0,hu.createBirpc)({},{...n,...r,timeout:-1})}re();re();re();function eP(t){let e="",n=null;try{e=Function.prototype.toString.call(t),n=String.prototype.match.call(e,/\([\s\S]*?\)/)}catch{}let i=n&&n[0],r=typeof i=="string"?i:"(?)",s=typeof t.name=="string"?t.name:"";return{_custom:{type:"function",displayText:`<span style="opacity:.8;margin-right:5px;">function</span> <span style="white-space:nowrap;">${ua(s)}${r}</span>`,tooltipText:e.trim()?`<pre>${e}</pre>`:null}}}function tP(t){let e=BigInt.prototype.toString.call(t);return{_custom:{type:"bigint",displayText:`BigInt(${e})`,value:e}}}function nP(t){let e=new Date(t.getTime());return e.setMinutes(e.getMinutes()-e.getTimezoneOffset()),{_custom:{type:"date",displayText:Date.prototype.toString.call(t),value:e.toISOString().slice(0,-1)}}}function iP(t){return{_custom:{type:"map",displayText:"Map",value:Object.fromEntries(t),readOnly:!0,fields:{abstract:!0}}}}function rP(t){let e=Array.from(t);return{_custom:{type:"set",displayText:`Set[${e.length}]`,value:e,readOnly:!0}}}function sP(t){let e={},n=t.getters||{},i=Object.keys(n);for(let r=0;r<i.length;r++){let s=i[r];Object.defineProperty(e,s,{enumerable:!0,get:()=>{try{return n[s]}catch(o){return o}}})}return e}function oP(t){if(t.length)return t.reduce((e,n)=>{let i=n.type||"data",r=e[i]=e[i]||{};return r[n.key]=n.value,e},{})}function aP(t){let e={},n=t.length;for(let i=0;i<n;i++){let r=t.item(i);e[r.name]=r.value}return e}function lP(t){return{_custom:{type:"store",displayText:"Store",value:{state:t.state,getters:sP(t)},fields:{abstract:!0}}}}function cP(t){return{_custom:{type:"router",displayText:"VueRouter",value:{options:t.options,currentRoute:t.currentRoute},fields:{abstract:!0}}}}function uP(t){t._&&(t=t._);let e=O0(t);return{_custom:{type:"component",id:t.__VUE_DEVTOOLS_NEXT_UID__,displayText:yn(t),tooltipText:"Component instance",value:oP(e),fields:{abstract:!0}}}}function dP(t){let e=Yw(t);return e?t.name&&t.__file&&(e+=` <span>(${t.__file})</span>`):e="<i>Unknown Component</i>",{_custom:{type:"component-definition",displayText:e,tooltipText:"Component definition",...t.__file?{file:t.__file}:{}}}}function fP(t){try{return{_custom:{type:"HTMLElement",displayText:`<span class="opacity-30">&lt;</span><span class="text-blue-500">${t.tagName.toLowerCase()}</span><span class="opacity-30">&gt;</span>`,value:aP(t.attributes)}}}catch{return{_custom:{type:"HTMLElement",displayText:`<span class="text-blue-500">${String(t)}</span>`}}}}function hP(t){if(cn(t,"_value",!0))return t._value;if(cn(t,"value",!0))return t.value}function pP(t){var e,n,i,r;let s=I0(t);if(s.ref||s.computed||s.reactive){let a=s.computed?"Computed":s.ref?"Ref":s.reactive?"Reactive":null,l=P0(s.reactive?t:hP(t)),c=cn(t,"effect")?((n=(e=t.effect)==null?void 0:e.raw)==null?void 0:n.toString())||((r=(i=t.effect)==null?void 0:i.fn)==null?void 0:r.toString()):null;return{_custom:{type:a?.toLowerCase(),stateTypeName:a,value:l,...c?{tooltipText:`<span class="font-mono">${c}</span>`}:{}}}}if(cn(t,"__asyncLoader")&&typeof t.__asyncLoader=="function")return{_custom:{type:"component-definition",display:"Async component definition"}}}function mP(t,e,n,i){var r;if(t==="compilerOptions")return;let s=this[t],o=typeof s;if(Array.isArray(s)){let a=s.length;return a>c_?{_isArray:!0,length:a,items:s.slice(0,c_)}:s}else{if(typeof s=="string")return s.length>l_?`${s.substring(0,l_)}... (${s.length} total length)`:s;if(o==="undefined")return ys;if(s===Number.POSITIVE_INFINITY)return Es;if(s===Number.NEGATIVE_INFINITY)return vs;if(typeof s=="function")return eP(s);if(o==="symbol")return`[native Symbol ${Symbol.prototype.toString.call(s)}]`;if(typeof s=="bigint")return tP(s);if(s!==null&&typeof s=="object"){let a=Object.prototype.toString.call(s);if(a==="[object Map]")return iP(s);if(a==="[object Set]")return rP(s);if(a==="[object RegExp]")return`[native RegExp ${RegExp.prototype.toString.call(s)}]`;if(a==="[object Date]")return nP(s);if(a==="[object Error]")return`[native Error ${s.message}<>${s.stack}]`;if(cn(s,"state",!0)&&cn(s,"_vm",!0))return lP(s);if(s.constructor&&s.constructor.name==="VueRouter")return cP(s);if(w0(s)){let c=uP(s),u=i?.get(s);return u&&u<n?`[[CircularRef]] <${c._custom.displayText}>`:(i?.set(s,n),c)}else{if(cn(s,"render",!0)&&typeof s.render=="function")return dP(s);if(s.constructor&&s.constructor.name==="VNode")return`[native VNode <${s.tag}>]`;if(typeof HTMLElement<"u"&&s instanceof HTMLElement)return fP(s);if(((r=s.constructor)==null?void 0:r.name)==="Store"&&"_wrappedGetters"in s)return"[object Store]";if(cn(s,"currentRoute",!0))return"[object Router]"}let l=pP(s);if(l!=null)return l}else if(Number.isNaN(s))return xs}return rC(s)}re();var Yo=2*1024*1024;function X_(t,e){return e==="[object Object]"}function gP(t,e){return e==="[object Array]"}function _P(t){var e;let n=(e=t?.constructor)==null?void 0:e.name;return n==="Dep"&&"activeLink"in t||n==="Link"&&"dep"in t}function Qc(t,e,n,i,r=0,s=new Map){let o,a,l,c,u,d=i.get(t);if(d!=null)return d;let h=n.length,f=Object.prototype.toString.call(t);if(X_(t,f)){if(_P(t))return h;o={},i.set(t,h),n.push(o);let p=Object.keys(t);for(c=0,u=p.length;c<u;c++){if(a=p[c],a==="compilerOptions")return h;l=t[a];let g=l!=null&&X_(l,Object.prototype.toString.call(t))&&w0(l);try{e&&(l=e.call(t,a,l,r,s))}catch(S){l=S}o[a]=Qc(l,e,n,i,r+1,s),g&&s.delete(l)}}else if(gP(t,f))for(o=[],i.set(t,h),n.push(o),c=0,u=t.length;c<u;c++){try{l=t[c],e&&(l=e.call(t,c,l,r,s))}catch(p){l=p}o[c]=Qc(l,e,n,i,r+1,s)}else n.push(t);return h}function yP(t,e=null){let n=t.length,i,r,s,o,a,l;for(;n--;)if(s=t[n],l=Object.prototype.toString.call(s),l==="[object Object]"){let c=Object.keys(s);for(i=0,r=c.length;i<r;i++)o=c[i],a=t[s[o]],e&&(a=e.call(s,o,a)),s[o]=a}else if(l==="[object Array]")for(i=0,r=s.length;i<r;i++)a=t[s[i]],e&&(a=e.call(s,i,a)),s[i]=a}function EP(t,e=null,n=null){let i;try{i=arguments.length===1?JSON.stringify(t):JSON.stringify(t,(r,s)=>{var o;return(o=e?.(r,s))==null?void 0:o.call(this)},n)}catch{i=vP(t,e,n)}if(i.length>Yo){let r=Math.ceil(i.length/Yo),s=[];for(let o=0;o<r;o++)s.push(i.slice(o*Yo,(o+1)*Yo));return s}return i}function vP(t,e=null,n=null){let i=[];return Qc(t,e,i,new Map),n?` ${JSON.stringify(i,null,n)}`:` ${JSON.stringify(i)}`}function q_(t,e=null){if(Array.isArray(t)&&(t=t.join("")),/^\s/.test(t)){let i=JSON.parse(t);return yP(i,e),i[0]}else return arguments.length===1?JSON.parse(t):JSON.parse(t,e)}function xP(t){return EP(t,mP)}function bP(t,e=!1){return t==null?{}:e?q_(t,W0):q_(t)}var SP={hook:un,init:()=>{H0()},get ctx(){return jt},get api(){return jt.api}}});var Ay=ge((J2,Ty)=>{"use strict";var mu=Object.defineProperty,TP=Object.getOwnPropertyDescriptor,AP=Object.getOwnPropertyNames,MP=Object.prototype.hasOwnProperty,wP=(t,e)=>{for(var n in e)mu(t,n,{get:e[n],enumerable:!0})},RP=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of AP(e))!MP.call(t,r)&&r!==n&&mu(t,r,{get:()=>e[r],enumerable:!(i=TP(e,r))||i.enumerable});return t},CP=t=>RP(mu({},"__esModule",{value:!0}),t),Sy={};wP(Sy,{addCustomCommand:()=>Li.addCustomCommand,addCustomTab:()=>Li.addCustomTab,onDevToolsClientConnected:()=>Li.onDevToolsClientConnected,onDevToolsConnected:()=>Li.onDevToolsConnected,removeCustomCommand:()=>Li.removeCustomCommand,setupDevToolsPlugin:()=>Li.setupDevToolsPlugin,setupDevtoolsPlugin:()=>Li.setupDevToolsPlugin});Ty.exports=CP(Sy);var Li=by()});var iE=ge((bH,nE)=>{"use strict";function $t(t){if(this.size=t|0,this.size<=1||(this.size&this.size-1)!==0)throw new Error("FFT size must be a power of two and bigger than 1");this._csize=t<<1;for(var e=new Array(this.size*2),n=0;n<e.length;n+=2){let l=Math.PI*n/this.size;e[n]=Math.cos(l),e[n+1]=-Math.sin(l)}this.table=e;for(var i=0,r=1;this.size>r;r<<=1)i++;this._width=i%2===0?i-1:i,this._bitrev=new Array(1<<this._width);for(var s=0;s<this._bitrev.length;s++){this._bitrev[s]=0;for(var o=0;o<this._width;o+=2){var a=this._width-o-2;this._bitrev[s]|=(s>>>o&3)<<a}}this._out=null,this._data=null,this._inv=0}nE.exports=$t;$t.prototype.fromComplexArray=function(e,n){for(var i=n||new Array(e.length>>>1),r=0;r<e.length;r+=2)i[r>>>1]=e[r];return i};$t.prototype.createComplexArray=function(){let e=new Array(this._csize);for(var n=0;n<e.length;n++)e[n]=0;return e};$t.prototype.toComplexArray=function(e,n){for(var i=n||this.createComplexArray(),r=0;r<i.length;r+=2)i[r]=e[r>>>1],i[r+1]=0;return i};$t.prototype.completeSpectrum=function(e){for(var n=this._csize,i=n>>>1,r=2;r<i;r+=2)e[n-r]=e[r],e[n-r+1]=-e[r+1]};$t.prototype.transform=function(e,n){if(e===n)throw new Error("Input and output buffers must be different");this._out=e,this._data=n,this._inv=0,this._transform4(),this._out=null,this._data=null};$t.prototype.realTransform=function(e,n){if(e===n)throw new Error("Input and output buffers must be different");this._out=e,this._data=n,this._inv=0,this._realTransform4(),this._out=null,this._data=null};$t.prototype.inverseTransform=function(e,n){if(e===n)throw new Error("Input and output buffers must be different");this._out=e,this._data=n,this._inv=1,this._transform4();for(var i=0;i<e.length;i++)e[i]/=this.size;this._out=null,this._data=null};$t.prototype._transform4=function(){var e=this._out,n=this._csize,i=this._width,r=1<<i,s=n/r<<1,o,a,l=this._bitrev;if(s===4)for(o=0,a=0;o<n;o+=s,a++){let g=l[a];this._singleTransform2(o,g,r)}else for(o=0,a=0;o<n;o+=s,a++){let g=l[a];this._singleTransform4(o,g,r)}var c=this._inv?-1:1,u=this.table;for(r>>=2;r>=2;r>>=2){s=n/r<<1;var d=s>>>2;for(o=0;o<n;o+=s)for(var h=o+d,f=o,p=0;f<h;f+=2,p+=r){let g=f,S=g+d,v=S+d,M=v+d,_=e[g],b=e[g+1],w=e[S],U=e[S+1],H=e[v],$=e[v+1],F=e[M],R=e[M+1],I=_,m=b,E=u[p],O=c*u[p+1],z=w*E-U*O,P=w*O+U*E,A=u[2*p],D=c*u[2*p+1],C=H*A-$*D,se=H*D+$*A,Z=u[3*p],Q=c*u[3*p+1],oe=F*Z-R*Q,we=F*Q+R*Z,ae=I+C,me=m+se,st=I-C,Me=m-se,le=z+oe,be=P+we,Pe=c*(z-oe),nt=c*(P-we),x=ae+le,T=me+be,N=ae-le,j=me-be,q=st+nt,B=Me-Pe,W=st-nt,X=Me+Pe;e[g]=x,e[g+1]=T,e[S]=q,e[S+1]=B,e[v]=N,e[v+1]=j,e[M]=W,e[M+1]=X}}};$t.prototype._singleTransform2=function(e,n,i){let r=this._out,s=this._data,o=s[n],a=s[n+1],l=s[n+i],c=s[n+i+1],u=o+l,d=a+c,h=o-l,f=a-c;r[e]=u,r[e+1]=d,r[e+2]=h,r[e+3]=f};$t.prototype._singleTransform4=function(e,n,i){let r=this._out,s=this._data,o=this._inv?-1:1,a=i*2,l=i*3,c=s[n],u=s[n+1],d=s[n+i],h=s[n+i+1],f=s[n+a],p=s[n+a+1],g=s[n+l],S=s[n+l+1],v=c+f,M=u+p,_=c-f,b=u-p,w=d+g,U=h+S,H=o*(d-g),$=o*(h-S),F=v+w,R=M+U,I=_+$,m=b-H,E=v-w,O=M-U,z=_-$,P=b+H;r[e]=F,r[e+1]=R,r[e+2]=I,r[e+3]=m,r[e+4]=E,r[e+5]=O,r[e+6]=z,r[e+7]=P};$t.prototype._realTransform4=function(){var e=this._out,n=this._csize,i=this._width,r=1<<i,s=n/r<<1,o,a,l=this._bitrev;if(s===4)for(o=0,a=0;o<n;o+=s,a++){let Je=l[a];this._singleRealTransform2(o,Je>>>1,r>>>1)}else for(o=0,a=0;o<n;o+=s,a++){let Je=l[a];this._singleRealTransform4(o,Je>>>1,r>>>1)}var c=this._inv?-1:1,u=this.table;for(r>>=2;r>=2;r>>=2){s=n/r<<1;var d=s>>>1,h=d>>>1,f=h>>>1;for(o=0;o<n;o+=s)for(var p=0,g=0;p<=f;p+=2,g+=r){var S=o+p,v=S+h,M=v+h,_=M+h,b=e[S],w=e[S+1],U=e[v],H=e[v+1],$=e[M],F=e[M+1],R=e[_],I=e[_+1],m=b,E=w,O=u[g],z=c*u[g+1],P=U*O-H*z,A=U*z+H*O,D=u[2*g],C=c*u[2*g+1],se=$*D-F*C,Z=$*C+F*D,Q=u[3*g],oe=c*u[3*g+1],we=R*Q-I*oe,ae=R*oe+I*Q,me=m+se,st=E+Z,Me=m-se,le=E-Z,be=P+we,Pe=A+ae,nt=c*(P-we),x=c*(A-ae),T=me+be,N=st+Pe,j=Me+x,q=le-nt;if(e[S]=T,e[S+1]=N,e[v]=j,e[v+1]=q,p===0){var B=me-be,W=st-Pe;e[M]=B,e[M+1]=W;continue}if(p!==f){var X=Me,K=-le,k=me,te=-st,J=-c*x,ne=-c*nt,_e=-c*Pe,Te=-c*be,Ue=X+J,Ce=K+ne,je=k+Te,Le=te-_e,qe=o+h-p,pe=o+d-p;e[qe]=Ue,e[qe+1]=Ce,e[pe]=je,e[pe+1]=Le}}}};$t.prototype._singleRealTransform2=function(e,n,i){let r=this._out,s=this._data,o=s[n],a=s[n+i],l=o+a,c=o-a;r[e]=l,r[e+1]=0,r[e+2]=c,r[e+3]=0};$t.prototype._singleRealTransform4=function(e,n,i){let r=this._out,s=this._data,o=this._inv?-1:1,a=i*2,l=i*3,c=s[n],u=s[n+i],d=s[n+a],h=s[n+l],f=c+d,p=c-d,g=u+h,S=o*(u-h),v=f+g,M=p,_=-S,b=f-g,w=p,U=S;r[e]=v,r[e+1]=0,r[e+2]=M,r[e+3]=_,r[e+4]=b,r[e+5]=0,r[e+6]=w,r[e+7]=U}});var $a=Sn(fd(),1),sd=Sn(Hi(),1);var Ts=Sn(Hi());var ft=Sn(Hi());var vt=Sn(Hi());function Ne(t){return Object.freeze?Object.freeze(t):t}var ih=0,hl=1,nn=2,ct=3,pl=4;var Cb=48,Ib=2047,zL=Ib-Cb,qt=Ne({SYNC_BEEP:0,AUTOTUNE_CYCLE_START:10,AUTOTUNE_CYCLE_RESULT:11,AUTOTUNE_TARGETS:12,INFLIGHT_ADJUSTMENT:13,LOGGING_RESUME:14,DISARM:15,GTUNE_CYCLE_RESULT:20,FLIGHT_MODE:30,TWITCH_TEST:40,CUSTOM:250,CUSTOM_BLANK:251,LOG_END:255}),WL=Ne({ROLL:0,PITCH:1,YAW:2}),He=[],Pb=Ne(["ARM","ANGLE","HORIZON","BARO","ANTIGRAVITY","MAG","HEADFREE","HEADADJ","CAMSTAB","CAMTRIG","GPSHOME","GPSHOLD","PASSTHRU","BEEPER","LEDMAX","LEDLOW","LLIGHTS","CALIB","GOV","OSD","TELEMETRY","GTUNE","SONAR","SERVO1","SERVO2","SERVO3","BLACKBOX","FAILSAFE","AIRMODE","3DDISABLE","FPVANGLEMIX","BLACKBOXERASE","CAMERA1","CAMERA2","CAMERA3","FLIPOVERAFTERCRASH","PREARM"]),Ob=Ne(["ARM","ANGLE","HORIZON","MAG","BARO","GPSHOME","GPSHOLD","HEADFREE","PASSTHRU","RANGEFINDER","FAILSAFE","GPSRESCUE","ANTIGRAVITY","HEADADJ","CAMSTAB","CAMTRIG","BEEPER","LEDMAX","LEDLOW","LLIGHTS","CALIB","GOV","OSD","TELEMETRY","GTUNE","SERVO1","SERVO2","SERVO3","BLACKBOX","AIRMODE","3D","FPVANGLEMIX","BLACKBOXERASE","CAMERA1","CAMERA2","CAMERA3","FLIPOVERAFTERCRASH","PREARM","BEEPGPSCOUNT","VTXPITMODE","USER1","USER2","USER3","USER4","PIDAUDIO","ACROTRAINER","VTXCONTROLDISABLE","LAUNCHCONTROL"]),Db=Ne(["ARM","ANGLE","HORIZON","MAG","ALTHOLD","HEADFREE","CHIRP","PASSTHRU","FAILSAFE","POSHOLD","GPSRESCUE","ANTIGRAVITY","HEADADJ","CAMSTAB","BEEPER","LEDLOW","CALIB","OSD","TELEMETRY","SERVO1","SERVO2","SERVO3","BLACKBOX","AIRMODE","3D","FPVANGLEMIX","BLACKBOXERASE","CAMERA1","CAMERA2","CAMERA3","FLIPOVERAFTERCRASH","PREARM","BEEPGPSCOUNT","VTXPITMODE","USER1","USER2","USER3","USER4","PIDAUDIO","ACROTRAINER","VTXCONTROLDISABLE","LAUNCHCONTROL"]),rh=Ne(["RX_PPM","VBAT","INFLIGHT_ACC_CAL","RX_SERIAL","MOTOR_STOP","SERVO_TILT","SOFTSERIAL","GPS","FAILSAFE","SONAR","TELEMETRY","CURRENT_METER","3D","RX_PARALLEL_PWM","RX_MSP","RSSI_ADC","LED_STRIP","DISPLAY","ONESHOT125","BLACKBOX","CHANNEL_FORWARDING","TRANSPONDER","AIRMODE","SUPEREXPO_RATES"]),$L=Ne(["OFF","ON"]),XL=Ne(["PWM","ONESHOT125","ONESHOT42","MULTISHOT","BRUSHED","DSHOT150","DSHOT300","DSHOT600","DSHOT1200","PROSHOT1000"]),qL=Ne(["SYNCED","UNSYNCED"]),YL=Ne(["SPEK1024","SPEK2048","SBUS","SUMD","SUMH","XB-B","XB-B-RJ01","IBUS","JETIEXBUS","CRSF","SRXL","CUSTOM","FPORT","SRXL2","GHST"]),KL=Ne(["SMOOTH","STEP"]),jL=Ne(["INTERPOLATION","FILTER"]),ZL=Ne(["OFF","ON"]),JL=Ne(["ROLL","PITCH","YAW","THROTTLE"]),QL=Ne(["PT1","BIQUAD","PT2","PT3"]),Ae=[],nh=Ne(["NONE","CYCLETIME","BATTERY","GYRO","ACCELEROMETER","MIXER","AIRMODE","PIDLOOP","NOTCH","RC_INTERPOLATION","VELOCITY","DTERM_FILTER","ANGLERATE","ESC_SENSOR","SCHEDULER","STACK","ESC_SENSOR_RPM","ESC_SENSOR_TMP","ALTITUDE","FFT","FFT_TIME","FFT_FREQ","RX_FRSKY_SPI","GYRO_RAW","DUAL_GYRO","DUAL_GYRO_RAW","DUAL_GYRO_COMBINED","DUAL_GYRO_DIFF","MAX7456_SIGNAL","MAX7456_SPICLOCK","SBUS","FPORT","RANGEFINDER","RANGEFINDER_QUALITY","LIDAR_TF","ADC_INTERNAL","RUNAWAY_TAKEOFF","SDIO","CURRENT_SENSOR","USB","SMARTAUDIO","RTH","ITERM_RELAX","ACRO_TRAINER","RC_SMOOTHING","RX_SIGNAL_LOSS","RC_SMOOTHING_RATE","ANTI_GRAVITY","DYN_LPF","RX_SPECTRUM_SPI","DSHOT_RPM_TELEMETRY","RPM_FILTER","D_MAX","AC_CORRECTION","AC_ERROR","DUAL_GYRO_SCALED","DSHOT_RPM_ERRORS","CRSF_LINK_STATISTICS_UPLINK","CRSF_LINK_STATISTICS_PWR","CRSF_LINK_STATISTICS_DOWN","BARO","GPS_RESCUE_THROTTLE_PID","DYN_IDLE","FF_LIMIT","FF_INTERPOLATED","BLACKBOX_OUTPUT","GYRO_SAMPLE","RX_TIMING","D_LPF","VTX_TRAMP","GHST","GHST_MSP","SCHEDULER_DETERMINISM","TIMING_ACCURACY","RX_EXPRESSLRS_SPI","RX_EXPRESSLRS_PHASELOCK","RX_STATE_TIME","GPS_RESCUE_VELOCITY","GPS_RESCUE_HEADING","GPS_RESCUE_TRACKING","GPS_CONNECTION","ATTITUDE","VTX_MSP","GPS_DOP","FAILSAFE","GYRO_CALIBRATION","ANGLE_MODE","ANGLE_TARGET","CURRENT_ANGLE","DSHOT_TELEMETRY_COUNTS","RPM_LIMIT","RC_STATS","MAG_CALIB","MAG_TASK_RATE","EZLANDING"]),e2=Ne(["OFF","ON","ALWAYS"]),t2=Ne(["OFF","188HZ","98HZ","42HZ","20HZ","10HZ","5HZ","EXPERIMENTAL"]),n2=Ne(["NORMAL","EXPERIMENTAL","1KHZ_SAMPLING"]),i2=Ne(["NORMAL","EXPERIMENTAL"]),Xt=[],Nb=Ne(["AUTO","NONE","ADXL345","MPU6050","MMA8452","BMA280","LSM303DLHC","MPU6000","MPU6500","MPU9250","ICM20601","ICM20602","ICM20608G","ICM20649","ICM20689","ICM42605","ICM42688P","BMI160","BMI270","LSM6DSO","LSM6DSV16X","VIRTUAL"]),r2=Ne(["AUTO","NONE","BMP085","MS5611","BMP280","LPS","QMP6988","BMP388","DPS310","2SMPB_02B"]),zi=[],Lb=Ne(["AUTO","NONE","HMC5883","AK8975","AK8963","QMC5883","LIS3MDL","MAG_MPU925X_AK8963"]),sh=Ne(["GPS_FIX_HOME","GPS_FIX","CALIBRATE_MAG","SMALL_ANGLE","FIXED_WING"]),oh=Ne(["IDLE","RX_LOSS_DETECTED","LANDING","LANDED"]),ah=Ne(["ARM_CFFT_F32","BITREVERSAL","STAGE_RFFT_F32","ARM_CMPLX_MAG_F32","CALC_FREQUENCIES","UPDATE_FILTERS","HANNING"]),s2=Ne(["OFF","RP","RPY","RP_INC","RPY_INC"]),o2=Ne(["GYRO","SETPOINT"]),a2=Ne(["ARMING_DISABLED","FAILSAFE","THROTTLE_TIMEOUT","STICKS","SWITCH","CRASH_PROTECTION","RUNAWAY_TAKEOFF","GPS_RESCUE","SERIAL_IO"]),l2=Ne(["BETAFLIGHT","RACEFLIGHT","KISS","ACTUAL","QUICK"]),c2=Ne(["FIRST","SECOND","BOTH"]),u2=Ne(["OFF","2_POINT","3_POINT","4_POINT"]),d2=Ne(["OFF","ON - RP","ON - RPY"]),f2=Ne(["OFF","SCALE","CLIP"]);function lh(t,e){t===ct&&vt.default.gte(e,"3.3.0")?(Xt=Nb.slice(0),zi=Lb.slice(0),Ae=nh.slice(0),Ae.splice(Ae.indexOf("MIXER"),1),Ae.splice(Ae.indexOf("AIRMODE"),1),Ae.splice(Ae.indexOf("VELOCITY"),1),Ae.splice(Ae.indexOf("DTERM_FILTER"),1),vt.default.gte(e,"3.4.0")&&(Ae.splice(Ae.indexOf("GYRO"),1,"GYRO_FILTERED"),Ae.splice(Ae.indexOf("NOTCH"),1,"GYRO_SCALED")),vt.default.gte(e,"4.0.0")&&Ae.splice(Ae.indexOf("GYRO_RAW"),0,"RX_SFHSS_SPI"),vt.default.gte(e,"4.1.0")&&(Ae.splice(Ae.indexOf("DUAL_GYRO"),1),Ae.splice(Ae.indexOf("DUAL_GYRO_COMBINED"),1)),vt.default.gte(e,"4.3.0")&&(Ae.splice(Ae.indexOf("FF_INTERPOLATED"),1,"FEEDFORWARD"),Ae.splice(Ae.indexOf("FF_LIMIT"),1,"FEEDFORWARD_LIMIT")),vt.default.gte(e,"4.5.0")&&(zi.splice(zi.indexOf("LIS3MDL"),0,"LIS2MDL"),zi.push("IST8310")),vt.default.lt(e,"2025.12.0")&&Ae.splice(Ae.indexOf("D_MAX"),1,"D_MIN"),vt.default.gte(e,"2025.12.0")&&(Xt.splice(Xt.indexOf("ADXL345"),1),Xt.splice(Xt.indexOf("MMA8452"),1),Xt.splice(Xt.indexOf("BMA280"),1),Xt.splice(Xt.indexOf("LSM303DLHC"),1),Xt.splice(Xt.indexOf("LSM6DSV16X")+1,0,"IIM42653"),Ae.splice(Ae.indexOf("GPS_RESCUE_THROTTLE_PID"),1,"AUTOPILOT_ALTITUDE"),Ae.splice(Ae.indexOf("GYRO_SCALED"),1),Ae.splice(Ae.indexOf("RANGEFINDER_QUALITY")+1,0,"OPTICALFLOW"),Ae.push("TPA","S_TERM","SPA","TASK","GIMBAL","WING_SETPOINT","AUTOPILOT_POSITION","CHIRP","FLASH_TEST_PRBS","MAVLINK_TELEMETRY")),vt.default.gte(e,"2025.12.0")&&(Ae.splice(Ae.indexOf("DUAL_GYRO_RAW"),1,"MULTI_GYRO_RAW"),Ae.splice(Ae.indexOf("DUAL_GYRO_DIFF"),1,"MULTI_GYRO_DIFF"),Ae.splice(Ae.indexOf("DUAL_GYRO_SCALED"),1,"MULTI_GYRO_SCALED")),vt.default.gte(e,"2026.6.0")&&Ae.push("AUTOPILOT_PID"),Xt=Ne(Xt),zi=Ne(zi),Ae=Ne(Ae),vt.default.gte(e,"2025.12.0")?He=Db.slice(0):(He=Ob.slice(0),vt.default.lt(e,"3.4.0")&&He.splice(He.indexOf("GPSRESCUE"),1),vt.default.gte(e,"3.5.0")&&(He.splice(He.indexOf("RANGEFINDER"),1),He.splice(He.indexOf("CAMTRIG"),1),He.splice(He.indexOf("LEDMAX"),1),He.splice(He.indexOf("LLIGHTS"),1),He.splice(He.indexOf("GOV"),1),He.splice(He.indexOf("GTUNE"),1)),vt.default.gte(e,"4.0.0")&&(He.splice(He.indexOf("BARO"),1),He.splice(He.indexOf("GPSHOME"),1),He.splice(He.indexOf("GPSHOLD"),1))),vt.default.gte(e,"2026.6.0")&&He.splice(He.indexOf("GPSRESCUE")+1,0,"AUTOPILOT"),He=Ne(He)):(Ae=nh,He=Pb.slice(0),t===ct&&vt.default.lte(e,"3.1.6")&&He.splice(He.indexOf("ANTIGRAVITY"),1),He=Ne(He))}var Fb=Sn(Hi());function ch(t){let e=new Uint32Array(1);return e[0]=parseInt(t,16),new Float32Array(e.buffer)[0]}function ml(t){let e=new Uint32Array(1);return e[0]=t,new Float32Array(e.buffer)[0]}function gl(t){return String.fromCodePoint(...t)}function uh(t){let e=[];for(let n=0;n<t.length;n++)e.push(t.charCodeAt(n));return e}function _l(t){return t&8388608?t|4278190080:t}function $n(t){return t&32768?t|4294901760:t}function dh(t){return t&8192?t|4294950912:t}function Pn(t){return t&128?t|4294967040:t}function yl(t){return t&64?t|4294967168:t}function js(t){return t&32?t|4294967232:t}function El(t){return t&16?t|4294967264:t}function On(t){return t&8?t|4294967280:t}function Ei(t){return t&2?t|4294967292:t}function vl(t){return t.match(/.*,.*/)!=null}function rn(t,e){let n=t.split(","),i,r;if(e=e||n.length,e<2)return r=n.indexOf(".")?parseFloat(n):parseInt(n,10),isNaN(r)?t:r;i=new Array(e);for(let s=0;s<e;s++)s<n.length?(r=n[s].indexOf(".")?parseFloat(n[s]):parseInt(n[s],10),i[s]=isNaN(r)?n[s]:r):i[s]=null;return i}function Ks(t,e,n){for(t=`${t}`;t.length<n;)t=e+t;return t}function fh(t,e){let n=Math.round(Math.abs(t)),i=Math.floor(n/1e3);n%=1e3;let r=Math.floor(i/60);i%=60;let s=Math.floor(r/60);return r%=60,`${(t<0?"-":"")+(s?`${Ks(s,"0",2)}:`:"")+Ks(r,"0",2)}:${Ks(i,"0",2)}${e?`.${Ks(n,"0",3)}`:""}`}var Se={};cd(Se,{compile:()=>D1});var O1=Sn(Lc());Rr(Se,Sn(Lc()));var D1=()=>{};var IP=Sn(Ay(),1);var Cy,Eu=t=>Cy=t;var PP=Symbol();function _u(t){return t&&typeof t=="object"&&Object.prototype.toString.call(t)==="[object Object]"&&typeof t.toJSON!="function"}var bs;(function(t){t.direct="direct",t.patchObject="patch object",t.patchFunction="patch function"})(bs||(bs={}));var OP=typeof window<"u",My=typeof window=="object"&&window.window===window?window:typeof self=="object"&&self.self===self?self:typeof global=="object"&&global.global===global?global:typeof globalThis=="object"?globalThis:{HTMLElement:null};function DP(t,{autoBom:e=!1}={}){return e&&/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(t.type)?new Blob(["\uFEFF",t],{type:t.type}):t}function vu(t,e,n){let i=new XMLHttpRequest;i.open("GET",t),i.responseType="blob",i.onload=function(){NP(i.response,e,n)},i.onerror=function(){console.error("could not download file")},i.send()}function Iy(t){let e=new XMLHttpRequest;e.open("HEAD",t,!1);try{e.send()}catch{}return e.status>=200&&e.status<=299}function _a(t){try{t.dispatchEvent(new MouseEvent("click"))}catch{let n=new MouseEvent("click",{bubbles:!0,cancelable:!0,view:window,detail:0,screenX:80,screenY:20,clientX:80,clientY:20,ctrlKey:!1,altKey:!1,shiftKey:!1,metaKey:!1,button:0,relatedTarget:null});t.dispatchEvent(n)}}var ya=typeof navigator=="object"?navigator:{userAgent:""},Py=/Macintosh/.test(ya.userAgent)&&/AppleWebKit/.test(ya.userAgent)&&!/Safari/.test(ya.userAgent),NP=OP?typeof HTMLAnchorElement<"u"&&"download"in HTMLAnchorElement.prototype&&!Py?LP:"msSaveOrOpenBlob"in ya?FP:UP:()=>{};function LP(t,e="download",n){let i=document.createElement("a");i.download=e,i.rel="noopener",typeof t=="string"?(i.href=t,i.origin!==location.origin?Iy(i.href)?vu(t,e,n):(i.target="_blank",_a(i)):_a(i)):(i.href=URL.createObjectURL(t),setTimeout(function(){URL.revokeObjectURL(i.href)},4e4),setTimeout(function(){_a(i)},0))}function FP(t,e="download",n){if(typeof t=="string")if(Iy(t))vu(t,e,n);else{let i=document.createElement("a");i.href=t,i.target="_blank",setTimeout(function(){_a(i)})}else navigator.msSaveOrOpenBlob(DP(t,n),e)}function UP(t,e,n,i){if(i=i||open("","_blank"),i&&(i.document.title=i.document.body.innerText="downloading..."),typeof t=="string")return vu(t,e,n);let r=t.type==="application/octet-stream",s=/constructor/i.test(String(My.HTMLElement))||"safari"in My,o=/CriOS\/[\d]+/.test(navigator.userAgent);if((o||r&&s||Py)&&typeof FileReader<"u"){let a=new FileReader;a.onloadend=function(){let l=a.result;if(typeof l!="string")throw i=null,new Error("Wrong reader.result type");l=o?l:l.replace(/^data:[^;]*;/,"data:attachment/file;"),i?i.location.href=l:location.assign(l),i=null},a.readAsDataURL(t)}else{let a=URL.createObjectURL(t);i?i.location.assign(a):location.href=a,i=null,setTimeout(function(){URL.revokeObjectURL(a)},4e4)}}var{assign:tF}=Object;var Oy=()=>{};function wy(t,e,n,i=Oy){t.push(e);let r=()=>{let s=t.indexOf(e);s>-1&&(t.splice(s,1),i())};return!n&&(0,Se.getCurrentScope)()&&(0,Se.onScopeDispose)(r),r}function gr(t,...e){t.slice().forEach(n=>{n(...e)})}var BP=t=>t(),Ry=Symbol(),gu=Symbol();function yu(t,e){t instanceof Map&&e instanceof Map?e.forEach((n,i)=>t.set(i,n)):t instanceof Set&&e instanceof Set&&e.forEach(t.add,t);for(let n in e){if(!e.hasOwnProperty(n))continue;let i=e[n],r=t[n];_u(r)&&_u(i)&&t.hasOwnProperty(n)&&!(0,Se.isRef)(i)&&!(0,Se.isReactive)(i)?t[n]=yu(r,i):t[n]=i}return t}var kP=Symbol();function VP(t){return!_u(t)||!Object.prototype.hasOwnProperty.call(t,kP)}var{assign:ui}=Object;function GP(t){return!!((0,Se.isRef)(t)&&t.effect)}function HP(t,e,n,i){let{state:r,actions:s,getters:o}=e,a=n.state.value[t],l;function c(){a||(n.state.value[t]=r?r():{});let u=(0,Se.toRefs)(n.state.value[t]);return ui(u,s,Object.keys(o||{}).reduce((d,h)=>(d[h]=(0,Se.markRaw)((0,Se.computed)(()=>{Eu(n);let f=n._s.get(t);return o[h].call(f,f)})),d),{}))}return l=Dy(t,c,e,n,i,!0),l}function Dy(t,e,n={},i,r,s){let o,a=ui({actions:{}},n),l={deep:!0},c,u,d=[],h=[],f,p=i.state.value[t];!s&&!p&&(i.state.value[t]={});let g=(0,Se.ref)({}),S;function v(R){let I;c=u=!1,typeof R=="function"?(R(i.state.value[t]),I={type:bs.patchFunction,storeId:t,events:f}):(yu(i.state.value[t],R),I={type:bs.patchObject,payload:R,storeId:t,events:f});let m=S=Symbol();(0,Se.nextTick)().then(()=>{S===m&&(c=!0)}),u=!0,gr(d,I,i.state.value[t])}let M=s?function(){let{state:I}=n,m=I?I():{};this.$patch(E=>{ui(E,m)})}:Oy;function _(){o.stop(),d=[],h=[],i._s.delete(t)}let b=(R,I="")=>{if(Ry in R)return R[gu]=I,R;let m=function(){Eu(i);let E=Array.from(arguments),O=[],z=[];function P(C){O.push(C)}function A(C){z.push(C)}gr(h,{args:E,name:m[gu],store:H,after:P,onError:A});let D;try{D=R.apply(this&&this.$id===t?this:H,E)}catch(C){throw gr(z,C),C}return D instanceof Promise?D.then(C=>(gr(O,C),C)).catch(C=>(gr(z,C),Promise.reject(C))):(gr(O,D),D)};return m[Ry]=!0,m[gu]=I,m},w=(0,Se.markRaw)({actions:{},getters:{},state:[],hotState:g}),U={_p:i,$id:t,$onAction:wy.bind(null,h),$patch:v,$reset:M,$subscribe(R,I={}){let m=wy(d,R,I.detached,()=>E()),E=o.run(()=>(0,Se.watch)(()=>i.state.value[t],O=>{(I.flush==="sync"?u:c)&&R({storeId:t,type:bs.direct,events:f},O)},ui({},l,I)));return m},$dispose:_},H=(0,Se.reactive)(U);i._s.set(t,H);let F=(i._a&&i._a.runWithContext||BP)(()=>i._e.run(()=>(o=(0,Se.effectScope)()).run(()=>e({action:b}))));for(let R in F){let I=F[R];if((0,Se.isRef)(I)&&!GP(I)||(0,Se.isReactive)(I))s||(p&&VP(I)&&((0,Se.isRef)(I)?I.value=p[R]:yu(I,p[R])),i.state.value[t][R]=I);else if(typeof I=="function"){let m=b(I,R);F[R]=m,a.actions[R]=I}}return ui(H,F),ui((0,Se.toRaw)(H),F),Object.defineProperty(H,"$state",{get:()=>i.state.value[t],set:R=>{v(I=>{ui(I,R)})}}),i._p.forEach(R=>{ui(H,o.run(()=>R({store:H,app:i._a,pinia:i,options:a})))}),p&&s&&n.hydrate&&n.hydrate(H.$state,p),c=!0,u=!0,H}function Ny(t,e,n){let i,r=typeof e=="function";i=r?n:e;function s(o,a){let l=(0,Se.hasInjectionContext)();return o=o||(l?(0,Se.inject)(PP,null):null),o&&Eu(o),o=Cy,o._s.has(t)||(r?Dy(t,e,i,o):HP(t,i,o)),o._s.get(t)}return s.$id=t,s}var iF=[{name:"Tricopter",model:"tricopter",image:"tri",defaultMotorOrder:[0,1,2],defaultYawOffset:-Math.PI/2},{name:"Quad +",model:"quad_x",image:"quad_p",defaultMotorOrder:[1,3,2,0],defaultYawOffset:0},{name:"Quad X",model:"quad_x",image:"quad_x",defaultMotorOrder:[1,3,2,0],defaultYawOffset:Math.PI/4},{name:"Bicopter",model:"custom",image:"bicopter",defaultMotorOrder:[0,1],defaultYawOffset:0},{name:"Gimbal",model:"custom",image:"custom",defaultMotorOrder:[0,1,2],defaultYawOffset:0},{name:"Y6",model:"y6",image:"y6",defaultMotorOrder:[4,1,3,5,2,0],defaultYawOffset:0},{name:"Hex +",model:"hex_plus",image:"hex_p",defaultMotorOrder:[4,1,3,5,2,0],defaultYawOffset:0},{name:"Flying Wing",model:"custom",image:"flying_wing",defaultMotorOrder:[0],defaultYawOffset:0},{name:"Y4",model:"y4",image:"y4",defaultMotorOrder:[1,3,2,0],defaultYawOffset:Math.PI/4},{name:"Hex X",model:"hex_x",image:"hex_x",defaultMotorOrder:[4,1,3,5,2,0],defaultYawOffset:Math.PI/6},{name:"Octo X8",model:"custom",image:"octo_x8",defaultMotorOrder:[5,1,4,0,7,3,6,2],defaultYawOffset:Math.PI/8},{name:"Octo Flat +",model:"custom",image:"octo_flat_p",defaultMotorOrder:[5,1,4,0,7,3,6,2],defaultYawOffset:0},{name:"Octo Flat X",model:"custom",image:"octo_flat_x",defaultMotorOrder:[5,1,4,0,7,3,6,2],defaultYawOffset:Math.PI/8},{name:"Airplane",model:"custom",image:"airplane",defaultMotorOrder:[0],defaultYawOffset:0},{name:"Heli 120",model:"custom",image:"custom",defaultMotorOrder:[0],defaultYawOffset:0},{name:"Heli 90",model:"custom",image:"custom",defaultMotorOrder:[0],defaultYawOffset:0},{name:"V-tail Quad",model:"quad_vtail",image:"vtail_quad",defaultMotorOrder:[1,3,2,0],defaultYawOffset:Math.PI/4},{name:"Hex H",model:"custom",image:"custom",defaultMotorOrder:[4,1,3,5,2,0],defaultYawOffset:0},{name:"PPM to SERVO",model:"custom",image:"custom",defaultMotorOrder:[0],defaultYawOffset:0},{name:"Dualcopter",model:"custom",image:"custom",defaultMotorOrder:[0,1],defaultYawOffset:0},{name:"Singlecopter",model:"custom",image:"custom",defaultMotorOrder:[0],defaultYawOffset:0},{name:"A-tail Quad",model:"quad_atail",image:"atail_quad",defaultMotorOrder:[1,3,2,0],defaultYawOffset:Math.PI/4},{name:"Custom",model:"custom",image:"custom",defaultMotorOrder:[0],defaultYawOffset:0},{name:"Custom Airplane",model:"custom",image:"custom",defaultMotorOrder:[0],defaultYawOffset:0},{name:"Custom Tricopter",model:"custom",image:"custom",defaultMotorOrder:[0,1,2],defaultYawOffset:-Math.PI/2}],xu={mixerConfiguration:3,customMix:null,stickMode:2,stickUnits:!1,stickTrails:!1,stickInvertYaw:!1,legendUnits:!0,speedUnits:1,altitudeUnits:1,darkMode:2,gapless:!1,drawCraft:"3D",hasCraft:!0,drawPidTable:!0,drawSticks:!0,drawTime:!0,drawEvents:!0,drawAnalyser:!0,drawWatermark:!1,drawLapTimer:!1,drawGradient:!1,drawVerticalBar:!0,graphSmoothOverride:!0,graphExpoOverride:!0,graphGridOverride:!0,analyserSampleRate:2e3,analyserHanning:!0,eraseBackground:!0,spectrumType:0,overdrawSpectrumType:0,psdHeatmapMin:-40,psdHeatmapMax:10,craft:{left:"15%",top:"48%",size:"40%"},sticks:{left:"75%",top:"20%",size:"30%"},analyser:{left:"2%",top:"60%",size:"35%"},analyser_legend:{left:"88%",top:"7%",width:"10%"},map:{left:"2%",top:"5%",size:"35%"},watermark:{left:"3%",top:"90%",size:"100%",transparency:"100%",logo:null},laptimer:{left:"5%",top:"50%",transparency:"40%"}};function Ly(t){let r,s={};if(this.get=function(o,a){switch(o=t+o,r){case 0:{let l=null;if(globalThis.localStorage)try{l=JSON.parse(globalThis.localStorage[o])}catch{}a(l);break}case 1:chrome.storage.local.get(o,function(l){a(l[o])});break;case 2:a(s[o]??null);break}},this.set=function(o,a){switch(o=t+o,r){case 0:if(globalThis.localStorage)try{globalThis.localStorage[o]=JSON.stringify(a)}catch(l){console.warn("Failed to save to localStorage:",l.message)}break;case 1:{let l={};l[o]=a,chrome.storage.local.set(l);break}case 2:s[o]=a;break}},globalThis.chrome?.storage?.local)r=1;else if(globalThis.localStorage)try{let o="__pref_storage_test__";globalThis.localStorage.setItem(o,"test"),globalThis.localStorage.removeItem(o),r=0}catch(o){console.warn("localStorage is not available, falling back to in-memory storage:",o.message),r=2}else r=2;t=t||""}var bu=new Ly;function zP(t,e){for(let n of Object.keys(e)){let i=e[n];i&&typeof i=="object"&&!Array.isArray(i)&&t[n]&&typeof t[n]=="object"?Object.assign(t[n],i):t[n]=i}}var Su=Ny("settings",()=>{let t=(0,Se.reactive)(structuredClone(xu));function e(){bu.get("userSettings",r=>{if(r){let s=structuredClone(xu);zP(s,r),Object.assign(t,s)}})}function n(r){Object.assign(t,r),bu.set("userSettings",(0,Se.toRaw)(t))}function i(r,s){t[r]=s,bu.set("userSettings",{...(0,Se.toRaw)(t)})}return e(),{userSettings:t,load:e,saveAll:n,saveSetting:i}});function et(){}var Fy={"axisP[all]":"PID P","axisP[0]":"PID P [roll]","axisP[1]":"PID P [pitch]","axisP[2]":"PID P [yaw]","axisI[all]":"PID I","axisI[0]":"PID I [roll]","axisI[1]":"PID I [pitch]","axisI[2]":"PID I [yaw]","axisD[all]":"PID D","axisD[0]":"PID D [roll]","axisD[1]":"PID D [pitch]","axisD[2]":"PID D [yaw]","axisF[all]":"PID Feedforward","axisF[0]":"PID Feedforward [roll]","axisF[1]":"PID Feedforward [pitch]","axisF[2]":"PID Feedforward [yaw]","axisS[all]":"PID S","axisS[0]":"PID S [roll]","axisS[1]":"PID S [pitch]","axisS[2]":"PID S [yaw]","axisSum[all]":"PID Sum","axisSum[0]":"PID Sum [roll]","axisSum[1]":"PID Sum [pitch]","axisSum[2]":"PID Sum [yaw]","axisError[all]":"PID Error","axisError[0]":"PID Error [roll]","axisError[1]":"PID Error [pitch]","axisError[2]":"PID Error [yaw]","rcCommands[all]":"Setpoints","rcCommands[0]":"Setpoint [roll]","rcCommands[1]":"Setpoint [pitch]","rcCommands[2]":"Setpoint [yaw]","rcCommands[3]":"Setpoint [throttle]","rcCommand[all]":"RC Commands","rcCommand[0]":"RC Command [roll]","rcCommand[1]":"RC Command [pitch]","rcCommand[2]":"RC Command [yaw]","rcCommand[3]":"RC Command [throttle]","gyroADC[all]":"Gyros","gyroADC[0]":"Gyro [roll]","gyroADC[1]":"Gyro [pitch]","gyroADC[2]":"Gyro [yaw]","gyroUnfilt[all]":"Unfiltered Gyros","gyroUnfilt[0]":"Unfiltered Gyro [roll]","gyroUnfilt[1]":"Unfiltered Gyro [pitch]","gyroUnfilt[2]":"Unfiltered Gyro [yaw]","motor[all]":"Motors","motor[0]":"Motor [1]","motor[1]":"Motor [2]","motor[2]":"Motor [3]","motor[3]":"Motor [4]","motor[4]":"Motor [5]","motor[5]":"Motor [6]","motor[6]":"Motor [7]","motor[7]":"Motor [8]","eRPM[all]":"RPM","eRPM[0]":"RPM [1]","eRPM[1]":"RPM [2]","eRPM[2]":"RPM [3]","eRPM[3]":"RPM [4]","eRPM[4]":"RPM [5]","eRPM[5]":"RPM [6]","eRPM[6]":"RPM [7]","eRPM[7]":"RPM [8]","servo[all]":"Servos","servo[5]":"Servo Tail",vbatLatest:"Battery volt.",amperageLatest:"Amperage",baroAlt:"Barometer","heading[all]":"Heading","heading[0]":"Heading [roll]","heading[1]":"Heading [pitch]","heading[2]":"Heading [yaw]","accSmooth[all]":"Accel.","accSmooth[0]":"Accel. [X]","accSmooth[1]":"Accel. [Y]","accSmooth[2]":"Accel. [Z]","magADC[all]":"Compass","magADC[0]":"Compass [X]","magADC[1]":"Compass [Y]","magADC[2]":"Compass [Z]",flightModeFlags:"Flight Mode Flags",stateFlags:"State Flags",failsafePhase:"Failsafe Phase",rxSignalReceived:"RX Signal Received",rxFlightChannelsValid:"RX Flight Ch. Valid",rssi:"RSSI",GPS_numSat:"GPS Sat Count","GPS_coord[0]":"GPS Latitude","GPS_coord[1]":"GPS Longitude",GPS_altitude:"GPS Altitude ASL",GPS_speed:"GPS Speed",GPS_ground_course:"GPS Heading","GPS_velned[all]":"GPS NED velocities","GPS_velned[0]":"North velocity","GPS_velned[1]":"East velocity","GPS_velned[2]":"Down velocity","gpsCartesianCoords[all]":"GPS Coords","gpsCartesianCoords[0]":"GPS Coords [X]","gpsCartesianCoords[1]":"GPS Coords [Y]","gpsCartesianCoords[2]":"GPS Coords [Z]",gpsDistance:"GPS Home distance",gpsHomeAzimuth:"GPS Home azimuth",gpsTrajectoryTiltAngle:"GPS Traject. tilt angle"},WP={NONE:{"debug[all]":"Debug [all]","debug[0]":"Debug [0]","debug[1]":"Debug [1]","debug[2]":"Debug [2]","debug[3]":"Debug [3]","debug[4]":"Debug [4]","debug[5]":"Debug [5]","debug[6]":"Debug [6]","debug[7]":"Debug [7]"},CYCLETIME:{"debug[all]":"Debug Cycle Time","debug[0]":"Cycle Time","debug[1]":"CPU Load","debug[2]":"Motor Update","debug[3]":"Motor Deviation","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},BATTERY:{"debug[all]":"Debug Battery","debug[0]":"Battery Volt ADC","debug[1]":"Battery Volt","debug[2]":"Not Used","debug[3]":"Not Used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},GYRO:{"debug[all]":"Debug Gyro","debug[0]":"Gyro Raw [X]","debug[1]":"Gyro Raw [Y]","debug[2]":"Gyro Raw [Z]","debug[3]":"Not Used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},GYRO_FILTERED:{"debug[all]":"Debug Gyro Filtered","debug[0]":"Gyro Filtered [X]","debug[1]":"Gyro Filtered [Y]","debug[2]":"Gyro Filtered [Z]","debug[3]":"Not Used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},ACCELEROMETER:{"debug[all]":"Debug Accel.","debug[0]":"Accel. Raw [X]","debug[1]":"Accel. Raw [Y]","debug[2]":"Accel. Raw [Z]","debug[3]":"Not Used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},MIXER:{"debug[all]":"Debug Mixer","debug[0]":"Roll-Pitch-Yaw Mix [0]","debug[1]":"Roll-Pitch-Yaw Mix [1]","debug[2]":"Roll-Pitch-Yaw Mix [2]","debug[3]":"Roll-Pitch-Yaw Mix [3]","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},PIDLOOP:{"debug[all]":"Debug PID","debug[0]":"Wait Time","debug[1]":"Sub Update Time","debug[2]":"PID Update Time","debug[3]":"Motor Update Time","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},NOTCH:{"debug[all]":"Debug Notch","debug[0]":"Gyro Pre-Notch [roll]","debug[1]":"Gyro Pre-Notch [pitch]","debug[2]":"Gyro Pre-Notch [yaw]","debug[3]":"Not Used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},GYRO_SCALED:{"debug[all]":"Debug Gyro Scaled","debug[0]":"Gyro Scaled [roll]","debug[1]":"Gyro Scaled [pitch]","debug[2]":"Gyro Scaled [yaw]","debug[3]":"Not Used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},RC_INTERPOLATION:{"debug[all]":"Debug RC Interpolation","debug[0]":"Raw RC Command [roll]","debug[1]":"Current RX Refresh Rate","debug[2]":"Interpolation Step Count","debug[3]":"RC Setpoint [roll]","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},DTERM_FILTER:{"debug[all]":"Debug Filter","debug[0]":"DTerm Filter [roll]","debug[1]":"DTerm Filter [pitch]","debug[2]":"Not Used","debug[3]":"Not Used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},ANGLERATE:{"debug[all]":"Debug Angle Rate","debug[0]":"Angle Rate[roll]","debug[1]":"Angle Rate[pitch]","debug[2]":"Angle Rate[yaw]","debug[3]":"Not Used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},ESC_SENSOR:{"debug[all]":"ESC Sensor","debug[0]":"Motor Index","debug[1]":"Timeouts","debug[2]":"CNC errors","debug[3]":"Data age","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},SCHEDULER:{"debug[all]":"Scheduler","debug[0]":"Not Used","debug[1]":"Not Used","debug[2]":"Schedule Time","debug[3]":"Function Exec Time","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},STACK:{"debug[all]":"Stack","debug[0]":"Stack High Mem","debug[1]":"Stack Low Mem","debug[2]":"Stack Current","debug[3]":"Stack p","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},ESC_SENSOR_RPM:{"debug[all]":"ESC Sensor RPM","debug[0]":"Motor 1","debug[1]":"Motor 2","debug[2]":"Motor 3","debug[3]":"Motor 4","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},ESC_SENSOR_TMP:{"debug[all]":"ESC Sensor Temp","debug[0]":"Motor 1","debug[1]":"Motor 2","debug[2]":"Motor 3","debug[3]":"Motor 4","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},ALTITUDE:{"debug[all]":"Altitude","debug[0]":"GPS Trust * 100","debug[1]":"Baro Altitude","debug[2]":"GPS Altitude","debug[3]":"Vario","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},FFT:{"debug[all]":"Debug FFT","debug[0]":"Gyro Scaled [dbg-axis]","debug[1]":"Gyro Pre-Dyn [dbg-axis]","debug[2]":"Gyro Downsampled [roll]","debug[3]":"FFT Center Index [roll]","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},FFT_TIME:{"debug[all]":"Debug FFT TIME","debug[0]":"Active calc step","debug[1]":"Step duration","debug[2]":"Additional steps","debug[3]":"Not used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},FFT_FREQ:{"debug[all]":"Debug FFT FREQ","debug[0]":"Center Freq [roll]","debug[1]":"Center Freq [pitch]","debug[2]":"Gyro Pre-Dyn [dbg-axis]","debug[3]":"Gyro Scaled [dbg-axis]","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},RX_FRSKY_SPI:{"debug[all]":"FrSky SPI Rx","debug[0]":"Looptime","debug[1]":"Packet","debug[2]":"Missing Packets","debug[3]":"State","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},RX_SFHSS_SPI:{"debug[all]":"SFHSS SPI Rx","debug[0]":"State","debug[1]":"Missing Frame","debug[2]":"Offset Max","debug[3]":"Offset Min","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},GYRO_RAW:{"debug[all]":"Debug Gyro Raw","debug[0]":"Gyro Raw [X]","debug[1]":"Gyro Raw [Y]","debug[2]":"Gyro Raw [Z]","debug[3]":"Not Used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},DUAL_GYRO:{"debug[all]":"Debug Dual Gyro","debug[0]":"Gyro 1 Filtered [roll]","debug[1]":"Gyro 1 Filtered [pitch]","debug[2]":"Gyro 2 Filtered [roll]","debug[3]":"Gyro 2 Filtered [pitch]","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},DUAL_GYRO_RAW:{"debug[all]":"Debug Dual Gyro Raw","debug[0]":"Gyro 1 Raw [roll]","debug[1]":"Gyro 1 Raw [pitch]","debug[2]":"Gyro 2 Raw [roll]","debug[3]":"Gyro 2 Raw [pitch]","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},DUAL_GYRO_COMBINED:{"debug[all]":"Debug Dual Combined","debug[0]":"Not Used","debug[1]":"Gyro Filtered [roll]","debug[2]":"Gyro Filtered [pitch]","debug[3]":"Not Used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},DUAL_GYRO_DIFF:{"debug[all]":"Debug Dual Gyro Diff","debug[0]":"Gyro Diff [roll]","debug[1]":"Gyro Diff [pitch]","debug[2]":"Gyro Diff [yaw]","debug[3]":"Not Used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},MAX7456_SIGNAL:{"debug[all]":"Max7456 Signal","debug[0]":"Mode Reg","debug[1]":"Sense","debug[2]":"ReInit","debug[3]":"Rows","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},MAX7456_SPICLOCK:{"debug[all]":"Max7456 SPI Clock","debug[0]":"Overclock","debug[1]":"DevType","debug[2]":"Divisor","debug[3]":"not used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},SBUS:{"debug[all]":"SBus Rx","debug[0]":"Frame Flags","debug[1]":"State Flags","debug[2]":"Frame Time","debug[3]":"not used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},FPORT:{"debug[all]":"FPort Rx","debug[0]":"Frame Interval","debug[1]":"Frame Errors","debug[2]":"Last Error","debug[3]":"Telemetry Interval","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},RANGEFINDER:{"debug[all]":"Rangefinder","debug[0]":"not used","debug[1]":"Raw Altitude","debug[2]":"Calc Altituded","debug[3]":"SNR","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},RANGEFINDER_QUALITY:{"debug[all]":"Rangefinder Quality","debug[0]":"Raw Altitude","debug[1]":"SNR Threshold Reached","debug[2]":"Dyn Distance Threshold","debug[3]":"Is Surface Altitude Valid","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},LIDAR_TF:{"debug[all]":"Lidar TF","debug[0]":"Distance","debug[1]":"Strength","debug[2]":"TF Frame (4)","debug[3]":"TF Frame (5)","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},ADC_INTERNAL:{"debug[all]":"ADC Internal","debug[0]":"Core Temp","debug[1]":"VRef Internal Sample","debug[2]":"Temp Sensor Sample","debug[3]":"Vref mV","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},RUNAWAY_TAKEOFF:{"debug[all]":"Runaway Takeoff","debug[0]":"Enabled","debug[1]":"Activating Delay","debug[2]":"Deactivating Delay","debug[3]":"Deactivating Time","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},CURRENT_SENSOR:{"debug[all]":"Current Sensor","debug[0]":"milliVolts","debug[1]":"centiAmps","debug[2]":"Amps Latest","debug[3]":"mAh Drawn","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},USB:{"debug[all]":"USB","debug[0]":"Cable In","debug[1]":"VCP Connected","debug[2]":"not used","debug[3]":"not used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},"SMART AUDIO":{"debug[all]":"Smart Audio VTx","debug[0]":"Device + Version","debug[1]":"Channel","debug[2]":"Frequency","debug[3]":"Power","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},RTH:{"debug[all]":"RTH","debug[0]":"Rescue Throttle","debug[1]":"Rescue Angle","debug[2]":"Altitude Adjustment","debug[3]":"Rescue State","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},ITERM_RELAX:{"debug[all]":"I-term Relax","debug[0]":"Setpoint HPF [roll]","debug[1]":"I Relax Factor [roll]","debug[2]":"Relaxed I Error [roll]","debug[3]":"Axis Error [roll]","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},ACRO_TRAINER:{"debug[all]":"Acro Trainer (a_t_axis)","debug[0]":"Current Angle * 10 [deg]","debug[1]":"Axis State","debug[2]":"Correction amount","debug[3]":"Projected Angle * 10 [deg]","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},RC_SMOOTHING:{"debug[all]":"Debug RC Smoothing","debug[0]":"Raw RC Command","debug[1]":"Raw RC Derivative","debug[2]":"Smoothed RC Derivative","debug[3]":"RX Refresh Rate","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},RX_SIGNAL_LOSS:{"debug[all]":"Rx Signal Loss","debug[0]":"Signal Received","debug[1]":"Failsafe","debug[2]":"Not used","debug[3]":"Throttle","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},RC_SMOOTHING_RATE:{"debug[all]":"Debug RC Smoothing Rate","debug[0]":"Current RX Refresh Rate","debug[1]":"Training Step Count","debug[2]":"Average RX Refresh Rate","debug[3]":"Sampling State","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},ANTI_GRAVITY:{"debug[all]":"I-term Relax","debug[0]":"Base I gain * 1000","debug[1]":"Final I gain * 1000","debug[2]":"P gain [roll] * 1000","debug[3]":"P gain [pitch] * 1000","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},DYN_LPF:{"debug[all]":"Debug Dyn LPF","debug[0]":"Gyro Scaled [dbg-axis]","debug[1]":"Notch Center [roll]","debug[2]":"Lowpass Cutoff","debug[3]":"Gyro Pre-Dyn [dbg-axis]","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},DSHOT_RPM_TELEMETRY:{"debug[all]":"DShot Telemetry RPM","debug[0]":"Motor 1 - DShot","debug[1]":"Motor 2 - DShot","debug[2]":"Motor 3 - DShot","debug[3]":"Motor 4 - DShot","debug[4]":"Motor 5 - DShot","debug[5]":"Motor 6 - DShot","debug[6]":"Motor 7 - DShot","debug[7]":"Motor 8 - DShot"},RPM_FILTER:{"debug[all]":"RPM Filter","debug[0]":"Motor 1 - rpmFilter","debug[1]":"Motor 2 - rpmFilter","debug[2]":"Motor 3 - rpmFilter","debug[3]":"Motor 4 - rpmFilter","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},D_MAX:{"debug[all]":"D_MAX","debug[0]":"Gyro Factor [roll]","debug[1]":"Setpoint Factor [roll]","debug[2]":"Actual D [roll]","debug[3]":"Actual D [pitch]","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},AC_CORRECTION:{"debug[all]":"AC Correction","debug[0]":"AC Correction [roll]","debug[1]":"AC Correction [pitch]","debug[2]":"AC Correction [yaw]","debug[3]":"Not Used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},AC_ERROR:{"debug[all]":"AC Error","debug[0]":"AC Error [roll]","debug[1]":"AC Error [pitch]","debug[2]":"AC Error [yaw]","debug[3]":"Not Used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},DUAL_GYRO_SCALED:{"debug[all]":"Dual Gyro Scaled","debug[0]":"Gyro 1 [roll]","debug[1]":"Gyro 1 [pitch]","debug[2]":"Gyro 2 [roll]","debug[3]":"Gyro 2 [pitch]","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},DSHOT_RPM_ERRORS:{"debug[all]":"DSHOT RPM Error","debug[0]":"DSHOT RPM Error [1]","debug[1]":"DSHOT RPM Error [2]","debug[2]":"DSHOT RPM Error [3]","debug[3]":"DSHOT RPM Error [4]","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},CRSF_LINK_STATISTICS_UPLINK:{"debug[all]":"CRSF Stats Uplink","debug[0]":"Uplink RSSI 1","debug[1]":"Uplink RSSI 2","debug[2]":"Uplink Link Quality","debug[3]":"RF Mode","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},CRSF_LINK_STATISTICS_PWR:{"debug[all]":"CRSF Stats Power","debug[0]":"Antenna","debug[1]":"SNR","debug[2]":"TX Power","debug[3]":"Not Used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},CRSF_LINK_STATISTICS_DOWN:{"debug[all]":"CRSF Stats Downlink","debug[0]":"Downlink RSSI","debug[1]":"Downlink Link Quality","debug[2]":"Downlink SNR","debug[3]":"Not Used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},BARO:{"debug[all]":"Debug Barometer","debug[0]":"Baro State","debug[1]":"Baro Temperature","debug[2]":"Baro Pressure","debug[3]":"Baro Pressure Sum","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},GPS_RESCUE_THROTTLE_PID:{"debug[all]":"GPS Rescue Throttle PID","debug[0]":"Throttle P","debug[1]":"Throttle I","debug[2]":"Throttle D","debug[3]":"Z Velocity","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},DYN_IDLE:{"debug[all]":"Dyn Idle","debug[0]":"Motor Range Min Inc","debug[1]":"Target RPS Change Rate","debug[2]":"Error","debug[3]":"Min RPM","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},FF_LIMIT:{"debug[all]":"FF Limit","debug[0]":"FF input [roll]","debug[1]":"FF input [pitch]","debug[2]":"FF limited [roll]","debug[3]":"Not Used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},FF_INTERPOLATED:{"debug[all]":"FF Interpolated [roll]","debug[0]":"Setpoint Delta Impl [roll]","debug[1]":"Boost amount [roll]","debug[2]":"Boost amount, clipped [roll]","debug[3]":"Clip amount [roll]","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},BLACKBOX_OUTPUT:{"debug[all]":"Blackbox Output","debug[0]":"Blackbox Rate","debug[1]":"Blackbox Max Rate","debug[2]":"Dropouts","debug[3]":"Tx Bytes Free","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},GYRO_SAMPLE:{"debug[all]":"Gyro Sample","debug[0]":"Before downsampling","debug[1]":"After downsampling","debug[2]":"After RPM","debug[3]":"After all but Dyn Notch","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},RX_TIMING:{"debug[all]":"Receiver Timing (us)","debug[0]":"Frame Delta","debug[1]":"Frame Age","debug[2]":"not used","debug[3]":"not used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},D_LPF:{"debug[all]":"D-Term [D_LPF]","debug[0]":"Unfiltered D [roll]","debug[1]":"Unfiltered D [pitch]","debug[2]":"Filtered, with DMax [roll]","debug[3]":"Filtered, with DMax [pitch]","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},VTX_TRAMP:{"debug[all]":"Tramp VTx","debug[0]":"Status","debug[1]":"Reply Code","debug[2]":"Pit Mode","debug[3]":"Retry Count","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},GHST:{"debug[all]":"Ghost Rx","debug[0]":"CRC Error Count","debug[1]":"Unknown Frame Count","debug[2]":"RSSI","debug[3]":"Link Quality","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},GHST_MSP:{"debug[all]":"Ghost MSP","debug[0]":"MSP Frame Count","debug[1]":"MSP Frame Counter","debug[2]":"Not used","debug[3]":"Not used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},SCHEDULER_DETERMINISM:{"debug[all]":"Scheduler Determinism","debug[0]":"Cycle Start time","debug[1]":"ID of Late Task","debug[2]":"Task Delay Time","debug[3]":"Gyro Clock Skew","debug[4]":"Minimum Gyro period in 100th of a us","debug[5]":"Maximum Gyro period in 100th of a us","debug[6]":"Span of Gyro period in 100th of a us","debug[7]":"Gyro cycle deviation in 100th of a us"},TIMING_ACCURACY:{"debug[all]":"Timing Accuracy","debug[0]":"CPU Busy","debug[1]":"Late Tasks per second","debug[2]":"Total delay in last second","debug[3]":"Total Tasks per second","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},RX_EXPRESSLRS_SPI:{"debug[all]":"ExpressLRS SPI Rx","debug[0]":"Lost Connection Count","debug[1]":"RSSI","debug[2]":"SNR","debug[3]":"Uplink LQ","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},RX_EXPRESSLRS_PHASELOCK:{"debug[all]":"ExpressLRS SPI Phaselock","debug[0]":"Phase offset","debug[1]":"Filtered phase offset","debug[2]":"Frequency Offset","debug[3]":"Phase Shift","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},RX_STATE_TIME:{"debug[all]":"Rx State Time","debug[0]":"Time 0","debug[1]":"Time 1","debug[2]":"Time 2","debug[3]":"Time 3","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},GPS_RESCUE_VELOCITY:{"debug[all]":"GPS Rescue Velocity","debug[0]":"Velocity P","debug[1]":"Velocity D","debug[2]":"Velocity to Home","debug[3]":"Target Velocity","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},GPS_RESCUE_HEADING:{"debug[all]":"GPS Rescue Heading","debug[0]":"Ground Speed","debug[1]":"GPS Heading","debug[2]":"IMU Attitude","debug[3]":"Angle to home","debug[4]":"magYaw","debug[5]":"Roll MixAtt","debug[6]":"Roll Added","debug[7]":"Rescue Yaw Rate"},GPS_RESCUE_TRACKING:{"debug[all]":"GPS Rescue Tracking","debug[0]":"Velocity to home","debug[1]":"Target velocity","debug[2]":"Altitude","debug[3]":"Target altitude","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},GPS_CONNECTION:{"debug[all]":"GPS Connection","debug[0]":"Nav Model","debug[1]":"GPS Nav interval","debug[2]":"Task timer","debug[3]":"Baud Rate / FC interval","debug[4]":"State*100 +SubState","debug[5]":"ExecuteTime","debug[6]":"Ack State","debug[7]":"Rx buffer size"},ATTITUDE:{"debug[all]":"Attitude","debug[0]":"IMU Gain","debug[1]":"EZ_EF","debug[2]":"GroundSpeedError","debug[3]":"VelocityFactor"},VTX_MSP:{"debug[all]":"VTX MSP","debug[0]":"packetCounter","debug[1]":"isCrsfPortConfig","debug[2]":"isLowPowerDisarmed","debug[3]":"mspTelemetryDescriptor","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},GPS_DOP:{"debug[all]":"GPS Dilution of Precision","debug[0]":"Number of Satellites","debug[1]":"pDOP (positional - 3D)","debug[2]":"hDOP (horizontal - 2D)","debug[3]":"vDOP (vertical - 1D)","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},FAILSAFE:{"debug[all]":"Failsafe","debug[0]":"Failsafe Phase switch","debug[1]":"Failsafe State","debug[2]":"Receiving data from Rx","debug[3]":"Failsafe Phase"},GYRO_CALIBRATION:{"debug[all]":"Gyro Calibration","debug[0]":"Gyro Calibration X","debug[1]":"Gyro Calibration Y","debug[2]":"Gyro Calibration Z","debug[3]":"Calibration Cycles remaining"},ANGLE_MODE:{"debug[all]":"Angle Mode","debug[0]":"Target Angle","debug[1]":"Error P correction","debug[2]":"Feedforward correction","debug[3]":"Angle Achieved"},ANGLE_TARGET:{"debug[all]":"Angle Target","debug[0]":"Angle Target","debug[1]":"Sin Angle","debug[2]":"Current PID Setpoint","debug[3]":"Angle Current"},CURRENT_ANGLE:{"debug[all]":"Current Angle","debug[0]":"Current Angle X","debug[1]":"Current Angle Y","debug[2]":"Current Angle Z"},DSHOT_TELEMETRY_COUNTS:{"debug[all]":"DShot Telemetry Counts","debug[0]":"DShot Telemetry Debug[0] + 1","debug[1]":"DShot Telemetry Debug[1] + 1","debug[2]":"DShot Telemetry Debug[2] + 1","debug[3]":"Preamble Skip"},RPM_LIMIT:{"debug[all]":"RPM Limit","debug[0]":"Average RPM","debug[1]":"Average RPM (unsmoothed)","debug[2]":"RPM Limit throttle scale","debug[3]":"Throttle","debug[4]":"Error","debug[5]":"Proportional","debug[6]":"Integral","debug[7]":"Derivative"},RC_STATS:{"debug[all]":"RC Stats","debug[0]":"Average Throttle"},MAG_CALIB:{"debug[all]":"Mag Calibration","debug[0]":"Mag X","debug[1]":"Mag Y","debug[2]":"Mag Z","debug[3]":"Field Strength","debug[4]":"Estimated Mag Bias X","debug[5]":"Estimated Mag Bias Y","debug[6]":"Estimated Mag Bias Z","debug[7]":"Lambda"},MAG_TASK_RATE:{"debug[all]":"Mag Task Rate","debug[0]":"Task Rate (Hz)","debug[1]":"Actual Data Rate (Hz)","debug[2]":"Data Interval (Us)","debug[3]":"Execute Time (Us)","debug[4]":"Bus Busy","debug[5]":"Read State","debug[6]":"Task Time (Us)"},EZLANDING:{"debug[all]":"EZ Landing","debug[0]":"EZ Land Factor","debug[1]":"Adjusted Throttle","debug[2]":"Upper Limit","debug[3]":"EZ Land Limit","debug[4]":"Stick Limit","debug[5]":"Speed Limit"},MAVLINK_TELEMETRY:{"debug[all]":"MAVLink telemetry","debug[0]":"Should send telemetry","debug[1]":"Actual free TX buffers space","debug[2]":"Status counter","debug[3]":"RC chan. counter","debug[4]":"GPS pos. counter","debug[5]":"Attitude (ex.1) counter","debug[6]":"Heartbeat (ex.2) counter","debug[7]":"Battery (ex.3) counter"}},Be=null;et.adjustDebugDefsList=function(t,e){Be={...WP},t===ct&&(ft.default.gte(e,"4.1.0")&&(Be.FF_INTERPOLATED={"debug[all]":"Feedforward [roll]","debug[0]":"Setpoint Delta [roll]","debug[1]":"Boost [roll]","debug[2]":"Boost, clipped [roll]","debug[3]":"Duplicate Counter [roll]","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},Be.FF_LIMIT={"debug[all]":"Feedforward Limit [roll]","debug[0]":"FF limit input [roll]","debug[1]":"FF limit input [pitch]","debug[2]":"FF limited [roll]","debug[3]":"Not Used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"}),ft.default.gte(e,"4.2.0")&&(Be.FF_INTERPOLATED={"debug[all]":"Feedforward [roll]","debug[0]":"Setpoint Delta [roll]","debug[1]":"Acceleration [roll]","debug[2]":"Acceleration, clipped [roll]","debug[3]":"Duplicate Counter [roll]","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"}),ft.default.gte(e,"4.3.0")&&(Be.FEEDFORWARD={"debug[all]":"Feedforward [roll]","debug[0]":"Setpoint, un-smoothed [roll]","debug[1]":"Delta, smoothed [roll]","debug[2]":"Boost, smoothed [roll]","debug[3]":"rcCommand Delta [roll]","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},Be.FEEDFORWARD_LIMIT={"debug[all]":"Feedforward Limit [roll]","debug[0]":"Feedforward input [roll]","debug[1]":"Feedforward input [pitch]","debug[2]":"Feedforward limited [roll]","debug[3]":"Not Used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},Be.DYN_IDLE={"debug[all]":"Dyn Idle","debug[0]":"Dyn Idle P [roll]","debug[1]":"Dyn Idle I [roll]","debug[2]":"Dyn Idle D [roll]","debug[3]":"Min RPM","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},Be.FFT={"debug[all]":"Debug FFT","debug[0]":"Gyro Pre Dyn Notch [dbg-axis]","debug[1]":"Gyro Post Dyn Notch [dbg-axis]","debug[2]":"Gyro Downsampled [dbg-axis]","debug[3]":"Not used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},Be.FFT_TIME={"debug[all]":"Debug FFT TIME","debug[0]":"Active calc step","debug[1]":"Step duration","debug[2]":"Not used","debug[3]":"Not used","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},Be.FFT_FREQ={"debug[all]":"Debug FFT FREQ","debug[0]":"Notch 1 Center Freq [dbg-axis]","debug[1]":"Notch 2 Center Freq [dbg-axis]","debug[2]":"Notch 3 Center Freq [dbg-axis]","debug[3]":"Gyro Pre Dyn Notch [dbg-axis]","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},Be.GPS_RESCUE_THROTTLE_PID={"debug[all]":"GPS Rescue Throttle PID","debug[0]":"Throttle P","debug[1]":"Throttle D","debug[2]":"Altitude","debug[3]":"Target Altitude","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"}),ft.default.gte(e,"4.4.0")&&(Be.BARO={"debug[all]":"Debug Barometer","debug[0]":"Baro State","debug[1]":"Baro Pressure","debug[2]":"Baro Temperature","debug[3]":"Baro Altitude","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"},Be.RTH={"debug[all]":"RTH Rescue codes","debug[0]":"Pitch angle, deg","debug[1]":"Rescue Phase","debug[2]":"Failure code","debug[3]":"Failure timers","debug[4]":"Not Used","debug[5]":"Not Used","debug[6]":"Not Used","debug[7]":"Not Used"}),ft.default.gte(e,"4.5.0")&&(Be.ATTITUDE={"debug[all]":"Attitude","debug[0]":"Roll angle","debug[1]":"Pitch angle","debug[2]":"Ground speed factor","debug[3]":"Heading error","debug[4]":"Velocity to home","debug[5]":"Ground speed error ratio","debug[6]":"Pitch forward angle","debug[7]":"dcmKp gain"},Be.GPS_RESCUE_THROTTLE_PID={"debug[all]":"GPS Rescue throttle PID","debug[0]":"Throttle P","debug[1]":"Throttle D","debug[2]":"Altitude","debug[3]":"Target altitude","debug[4]":"Throttle I","debug[5]":"Tilt adjustment","debug[6]":"Throttle D before lp smoothing","debug[7]":"Throttle adjustment"}),ft.default.gte(e,"2025.12.0")&&(Be.FFT_FREQ={"debug[all]":"Debug FFT FREQ","debug[0]":"Gyro Pre Dyn Notch [dbg-axis]","debug[1]":"Notch 1 Center Freq [dbg-axis]","debug[2]":"Notch 2 Center Freq [dbg-axis]","debug[3]":"Notch 3 Center Freq [dbg-axis]","debug[4]":"Notch 4 Center Freq [dbg-axis]","debug[5]":"Notch 5 Center Freq [dbg-axis]","debug[6]":"Notch 6 Center Freq [dbg-axis]","debug[7]":"Notch 7 Center Freq [dbg-axis]"},Be.AUTOPILOT_ALTITUDE={"debug[all]":"Autopilot Altitude","debug[0]":"Autopilot Throttle","debug[1]":"Tilt Multiplier","debug[2]":"Zero Altitude cm","debug[3]":"Altitude cm","debug[4]":"Altitude P","debug[5]":"Altitude I","debug[6]":"Altitude D","debug[7]":"Altitude F"},Be.TPA={"debug[all]":"TPA","debug[0]":"TPA Factor","debug[1]":"TPA Attitude Roll (Wing)","debug[2]":"TPA Attitude Pitch (Wing)","debug[3]":"TPA Calculated Throttle (Wing)","debug[4]":"TPA Speed (Wing)","debug[5]":"TPA Argument (Wing)"},Be.S_TERM={"debug[all]":"S Term","debug[0]":"S Term [roll]","debug[1]":"S Term [pitch]","debug[2]":"S Term [yaw]"},Be.SPA={"debug[all":"SPA","debug[0]":"Setpoint PID Attenuation [roll]","debug[1]":"Setpoint PID Attenuation [pitch]","debug[2]":"Setpoint PID Attenuation [yaw]"},Be.TASK={"debug[all]":"TASK","debug[0]":"Value","debug[1]":"Rate (Hz)","debug[2]":"Max (us)","debug[3]":"Average (us)","debug[4]":"Estimated execution time (us)","debug[5]":"Actual execution time (us)","debug[6]":"Difference estimated vs actual","debug[7]":"Late count"},Be.GIMBAL={"debug[all]":"Gimbal","debug[0]":"Headtracker Roll","debug[1]":"Headtracker Pitch","debug[2]":"Headtracker Yaw","debug[3]":"Gimbal Roll","debug[4]":"Gimbal Pitch","debug[5]":"Gimbal Yaw"},Be.WING_SETPOINT={"debug[all]":"Wing Setpoint","debug[0]":"Current Setpoint [roll]","debug[1]":"Adjusted Setpoint [roll]","debug[2]":"Current Setpoint [pitch]","debug[3]":"Adjusted Setpoint [pitch]","debug[4]":"Current Setpoint [yaw]","debug[5]":"Adjusted Setpoint [yaw]"},Be.OPTICALFLOW={"debug[all]":"Optical Flow","debug[0]":"Quality","debug[1]":"Raw flow rates X","debug[2]":"Raw flow rates Y","debug[3]":"Processed flow rates X","debug[4]":"Processed flow rates Y","debug[5]":"Delta time"},Be.MULTI_GYRO_RAW={"debug[all]":"Debug Multi Gyro Raw","debug[0]":"Gyro 1 Raw [roll]","debug[1]":"Gyro 1 Raw [pitch]","debug[2]":"Gyro 2 Raw [roll]","debug[3]":"Gyro 2 Raw [pitch]","debug[4]":"Gyro 3 Raw [roll]","debug[5]":"Gyro 3 Raw [pitch]","debug[6]":"Gyro 4 Raw [roll]","debug[7]":"Gyro 4 Raw [pitch]"},Be.MULTI_GYRO_DIFF={"debug[all]":"Debug Multi Gyro Diff","debug[0]":"Gyro 1 Diff [roll]","debug[1]":"Gyro 1 Diff [pitch]","debug[2]":"Gyro 2 Diff [roll]","debug[3]":"Gyro 2 Diff [pitch]","debug[4]":"Gyro 3 Diff [roll]","debug[5]":"Gyro 3 Diff [pitch]","debug[6]":"Gyro 4 Diff [roll]","debug[7]":"Gyro 4 Diff [pitch]"},Be.MULTI_GYRO_SCALED={"debug[all]":"Multi Gyro Scaled","debug[0]":"Gyro 1 [roll]","debug[1]":"Gyro 1 [pitch]","debug[2]":"Gyro 2 [roll]","debug[3]":"Gyro 2 [pitch]","debug[4]":"Gyro 3 [roll]","debug[5]":"Gyro 3 [pitch]","debug[6]":"Gyro 4 [roll]","debug[7]":"Gyro 4 [pitch]"},Be.AUTOPILOT_POSITION={"debug[all]":"Autopilot Position","debug[0]":"Distance","debug[1]":"GPS Distance","debug[2]":"PID Sum EF","debug[3]":"Angle","debug[4]":"pidP","debug[5]":"pidI","debug[6]":"pidD","debug[7]":"pidA"},Be.FEEDFORWARD={"debug[all]":"Feedforward [debug_axis]","debug[0]":"Setpoint, un-smoothed","debug[1]":"Delta, smoothed","debug[2]":"Boost, smoothed","debug[3]":"rcCommand Delta","debug[4]":"Jitter Attenuator","debug[5]":"Duplicate Flag","debug[6]":"Yaw FF BaseAmt","debug[7]":"Yaw FF HoldAmt"},Be.FEEDFORWARD_LIMIT={"debug[all]":"Feedforward Limit","debug[0]":"Jitter Attenuator","debug[1]":"MaxRcRate [debugAxis]","debug[2]":"Setpoint","debug[3]":"Feedforward","debug[4]":"Setpoint Speed","debug[5]":"Setpoint Speed Smoothed","debug[6]":"FF PT1K","debug[7]":"Rx Rate"},Be.RX_TIMING={"debug[all]":"Receiver Timing","debug[0]":"Frame Interval","debug[1]":"Frame TimeStamp","debug[2]":"Is Rate Valid","debug[3]":"Interval Constrained","debug[4]":"Rx Rate","debug[5]":"Smoothed Rx Rate","debug[6]":"LQ Percent","debug[7]":"Is Receiving Signal"},Be.RC_SMOOTHING={"debug[all]":"Debug RC Smoothing","debug[0]":"Rx Rate Current","debug[1]":"Rx Rate For Cutoffs","debug[2]":"Cutoff Hz","debug[3]":"Throttle Cutoff Hz","debug[4]":"FF Smoothing PT1K","debug[5]":"Smoothed Rx Rate","debug[6]":"Outlier Count","debug[7]":"Valid Count"}),ft.default.gte(e,"2026.6.0")&&(Be.GYRO_SAMPLE={...Be.GYRO_SAMPLE,"debug[4]":"Avg System Load %"}))};et.presentFlags=function(t,e){let n=!1,i=0,r="";for(;t>0;)(t&1)!==0&&(n?r+="|":n=!0,r+=e[i]),t>>=1,i++;return n?r:"0"};et.presentChangeEvent=function(e,n,i){let r="",s=!1,o=32,a=i.length;a>o&&(a=o);for(let l=0;l<a;l++)1<<l&(e^n)&&(r+=`${s?"|":""}${i[l]} ${1<<l&e?"ON":"OFF"}`,s=!0);return s||(r+=" | ACRO"),r};et.presentEnum=function(e,n){return n[e]===void 0?e:n[e]};et.decodeCorrectAltitude=function(t,e){switch(e){case 1:return`${t.toFixed(2)} m`;case 2:return`${(t*3.28).toFixed(2)} ft`}};et.decodeAltitudeLogToChart=function(t,e){switch(e){case 1:return t;case 2:return t*3.28}};et.decodeFieldToFriendly=function(t,e,n,i){let{userSettings:r}=Su();if(n===void 0)return"";let s=t&&t.getSysConfig().blackbox_high_resolution>0?10:1,o=t&&t.getSysConfig().blackbox_high_resolution>0?1:0;switch(e){case"time":return fh(n/1e3,!0);case"gyroADC[0]":case"gyroADC[1]":case"gyroADC[2]":case"gyroUnfilt[0]":case"gyroUnfilt[1]":case"gyroUnfilt[2]":return`${t.gyroRawToDegreesPerSecond(n/s).toFixed(o)} \xB0/s`;case"gyroADCs[0]":case"gyroADCs[1]":case"gyroADCs[2]":return`${n.toFixed(0)} \xB0/s`;case"axisError[0]":case"axisError[1]":case"axisError[2]":return`${(n/s).toFixed(o)} \xB0/s`;case"rcCommand[0]":case"rcCommand[1]":case"rcCommand[2]":return`${(n/s+1500).toFixed(o)} us`;case"rcCommand[3]":return`${(n/s).toFixed(o)} us`;case"motor[0]":case"motor[1]":case"motor[2]":case"motor[3]":case"motor[4]":case"motor[5]":case"motor[6]":case"motor[7]":return`${t.rcMotorRawToPctPhysical(n).toFixed(2)} %`;case"eRPM[0]":case"eRPM[1]":case"eRPM[2]":case"eRPM[3]":case"eRPM[4]":case"eRPM[5]":case"eRPM[6]":case"eRPM[7]":{let a=t.getSysConfig().motor_poles;return`${(n*200/a).toFixed(0)} rpm / ${(n*3.333/a).toFixed(1)} hz`}case"rcCommands[0]":case"rcCommands[1]":case"rcCommands[2]":return`${(n/s).toFixed(o)} \xB0/s`;case"rcCommands[3]":return`${n.toFixed(1)}%`;case"axisSum[0]":case"axisSum[1]":case"axisSum[2]":case"axisP[0]":case"axisP[1]":case"axisP[2]":case"axisI[0]":case"axisI[1]":case"axisI[2]":case"axisD[0]":case"axisD[1]":case"axisD[2]":case"axisF[0]":case"axisF[1]":case"axisF[2]":case"axisS[0]":case"axisS[1]":case"axisS[2]":return`${t.getPIDPercentage(n).toFixed(1)} %`;case"accSmooth[0]":case"accSmooth[1]":case"accSmooth[2]":return`${t.accRawToGs(n).toFixed(2+o)} g`;case"vbatLatest":return t.getSysConfig().firmwareType===ct&&ft.default.gte(t.getSysConfig().firmwareVersion,"4.0.0")?`${(n/100).toFixed(2)}V, ${(n/100/t.getNumCellsEstimate()).toFixed(2)} V/cell`:t.getSysConfig().firmwareType===ct&&ft.default.gte(t.getSysConfig().firmwareVersion,"3.1.0")||t.getSysConfig().firmwareType===nn&&ft.default.gte(t.getSysConfig().firmwareVersion,"2.0.0")?`${(n/10).toFixed(2)}V, ${(n/10/t.getNumCellsEstimate()).toFixed(2)} V/cell`:`${(t.vbatADCToMillivolts(n)/1e3).toFixed(2)}V, ${(t.vbatADCToMillivolts(n)/1e3/t.getNumCellsEstimate()).toFixed(2)} V/cell`;case"amperageLatest":return t.getSysConfig().firmwareType===ct&&ft.default.gte(t.getSysConfig().firmwareVersion,"3.1.7")||t.getSysConfig().firmwareType===nn&&ft.default.gte(t.getSysConfig().firmwareVersion,"2.0.0")?`${(n/100).toFixed(2)}A, ${(n/100/t.getNumMotors()).toFixed(2)} A/motor`:t.getSysConfig().firmwareType===ct&&ft.default.gte(t.getSysConfig().firmwareVersion,"3.1.0")?`${(n/100).toFixed(2)}A, ${(n/100/t.getNumMotors()).toFixed(2)} A/motor`:`${(t.amperageADCToMillivolts(n)/1e3).toFixed(2)}A, ${(t.amperageADCToMillivolts(n)/1e3/t.getNumMotors()).toFixed(2)} A/motor`;case"heading[0]":case"heading[1]":case"heading[2]":return`${(n/Math.PI*180).toFixed(1)}\xB0`;case"baroAlt":return et.decodeCorrectAltitude(n/100,r.altitudeUnits);case"flightModeFlags":return et.presentFlags(n,He);case"stateFlags":return et.presentFlags(n,sh);case"failsafePhase":return et.presentEnum(n,oh);case"features":return et.presentEnum(n,rh);case"rssi":return`${(n/1024*100).toFixed(2)} %`;case"GPS_numSat":return`${n}`;case"GPS_coord[0]":case"GPS_coord[1]":return`${(n/1e7).toFixed(5)}`;case"GPS_altitude":return et.decodeCorrectAltitude(n/10,r.altitudeUnits);case"GPS_speed":switch(r.speedUnits){case 1:return`${(n/100).toFixed(2)} m/s`;case 2:return`${(n/100*3.6).toFixed(2)} kph`;case 3:return`${(n/100*2.2369).toFixed(2)} mph`;default:return`${(n/100).toFixed(2)} m/s`}case"GPS_ground_course":return`${(n/10).toFixed(1)} \xB0`;case"GPS_velned[0]":case"GPS_velned[1]":case"GPS_velned[2]":return`${(n/100).toFixed(1)} m/s`;case"gpsCartesianCoords[0]":case"gpsCartesianCoords[1]":case"gpsCartesianCoords[2]":case"gpsDistance":return`${n.toFixed(0)} m`;case"gpsHomeAzimuth":case"gpsTrajectoryTiltAngle":return`${n.toFixed(1)} \xB0`;case"magADC[0]":case"magADC[1]":case"magADC[2]":return`${(n/10).toFixed(1)} \xB0`;case"debug[0]":case"debug[1]":case"debug[2]":case"debug[3]":case"debug[4]":case"debug[5]":case"debug[6]":case"debug[7]":return et.decodeDebugFieldToFriendly(t,e,n);default:return n?.toFixed(0)}};et.decodeDebugFieldToFriendly=function(t,e,n){if(t){switch(Ae[t.getSysConfig().debug_mode]){case"NONE":case"AIRMODE":case"BARO":switch(e){case"debug[1]":return`${n.toFixed(0)} hPa`;case"debug[2]":return`${(n/100).toFixed(2)} \xB0C`;case"debug[3]":return`${(n/100).toFixed(2)} m`;default:return`${n.toFixed(0)}`}case"VELOCITY":case"DFILTER":return"";case"CYCLETIME":switch(e){case"debug[1]":return`${n.toFixed(0)} %`;default:return`${n.toFixed(0)}\u03BCS`}case"BATTERY":switch(e){case"debug[0]":return n.toFixed(0);default:return`${(n/10).toFixed(1)} V`}case"ACCELEROMETER":return`${t.accRawToGs(n).toFixed(2)} g`;case"MIXER":return`${Math.round(t.rcCommandRawToThrottle(n))} %`;case"PIDLOOP":return`${n.toFixed(0)} \u03BCS`;case"RC_INTERPOLATION":switch(e){case"debug[1]":return`${n.toFixed(0)} ms`;case"debug[3]":return`${n.toFixed(0)} \xB0/s`;default:return n.toFixed(0)}case"GYRO":case"GYRO_FILTERED":case"GYRO_SCALED":case"DUAL_GYRO":case"DUAL_GYRO_COMBINED":case"DUAL_GYRO_DIFF":case"DUAL_GYRO_RAW":case"MULTI_GYRO_DIFF":case"MULTI_GYRO_RAW":case"MULTI_GYRO_SCALED":case"NOTCH":case"GYRO_SAMPLE":return e==="debug[4]"?`${n.toFixed(0)} %`:`${Math.round(t.gyroRawToDegreesPerSecond(n))} \xB0/s`;case"ANGLERATE":return`${n.toFixed(0)} \xB0/s`;case"ESC_SENSOR":switch(e){case"debug[3]":return`${n.toFixed(0)} \u03BCS`;default:return n.toFixed(0)}case"SCHEDULER":return`${n.toFixed(0)} \u03BCS`;case"STACK":return n.toFixed(0);case"ESC_SENSOR_RPM":return`${n.toFixed(0)} rpm`;case"ESC_SENSOR_TMP":return`${n.toFixed(0)} \xB0C`;case"ALTITUDE":switch(e){case"debug[0]":return n.toFixed(0);case"debug[1]":case"debug[2]":case"debug[3]":return`${(n/100).toFixed(2)} m`;default:return n.toFixed(0)}case"FFT":switch(e){case"debug[0]":case"debug[1]":case"debug[2]":return`${Math.round(t.gyroRawToDegreesPerSecond(n))} \xB0/s`;default:return n.toFixed(0)}case"FFT_TIME":switch(e){case"debug[0]":return et.presentEnum(n,ah);case"debug[1]":return`${n.toFixed(0)} \u03BCs`;default:return n.toFixed(0)}case"FFT_FREQ":if(ft.default.gte(t.getSysConfig().firmwareVersion,"2025.12.0"))switch(e){case"debug[0]":return`${Math.round(t.gyroRawToDegreesPerSecond(n))} \xB0/s`;default:return`${n.toFixed(0)} Hz`}else switch(e){case"debug[3]":return`${Math.round(t.gyroRawToDegreesPerSecond(n))} \xB0/s`;default:return`${n.toFixed(0)} Hz`}case"RTH":return n.toFixed(0);case"ITERM_RELAX":switch(e){case"debug[0]":return`${n.toFixed(0)} \xB0/s`;case"debug[1]":return`${n.toFixed(0)} %`;case"debug[3]":return`${(n/10).toFixed(1)} \xB0`;default:return n.toFixed(0)}case"RC_SMOOTHING":switch(e){case"debug[0]":case"debug[1]":case"debug[2]":case"debug[3]":case"debug[5]":return`${n.toFixed(0)} Hz`;case"debug[4]":return`${(n/1e3).toFixed(3)}`;default:return n.toFixed(0)}case"RC_SMOOTHING_RATE":switch(e){case"debug[0]":return`${(n/1e3).toFixed(2)} ms`;case"debug[2]":return`${n.toFixed(0)} Hz`;default:return n.toFixed(0)}case"DSHOT_RPM_TELEMETRY":return`${(n*200/t.getSysConfig().motor_poles).toFixed(0)} rpm / ${(n*3.333/t.getSysConfig().motor_poles).toFixed(0)} hz`;case"RPM_FILTER":return`${(n*60).toFixed(0)}rpm / ${n.toFixed(0)} Hz`;case"D_MAX":switch(e){case"debug[0]":case"debug[1]":return`${n.toFixed(0)} %`;case"debug[2]":case"debug[3]":return(n/10).toFixed(1);default:return n.toFixed(0)}case"DYN_LPF":switch(e){case"debug[0]":case"debug[3]":return`${Math.round(t.gyroRawToDegreesPerSecond(n))} \xB0/s`;default:return`${n.toFixed(0)} Hz`}case"DYN_IDLE":switch(e){case"debug[3]":return`${n*6} rpm / ${(n/10).toFixed(0)} hz`;default:return n.toFixed(0)}case"AC_CORRECTION":return`${(n/10).toFixed(1)} \xB0/s`;case"AC_ERROR":return`${(n/10).toFixed(1)} \xB0`;case"RX_TIMING":switch(e){case"debug[0]":case"debug[3]":return`${(n/100).toFixed(2)} ms`;case"debug[1]":return`${(n/10).toFixed(1)} ms`;case"debug[4]":case"debug[5]":return`${n.toFixed(0)} Hz`;case"debug[6]":case"debug[2]":case"debug[7]":default:return n.toFixed(0)}case"GHST":switch(e){case"debug[3]":return`${n.toFixed(0)} %`;default:return n.toFixed(0)}case"GHST_MSP":return n.toFixed(0);case"SCHEDULER_DETERMINISM":switch(e){case"debug[0]":case"debug[2]":case"debug[3]":return`${(n/10).toFixed(1)} us`;default:return n.toFixed(0)}case"TIMING_ACCURACY":switch(e){case"debug[0]":return`${n.toFixed(1)} %`;case"debug[2]":return`${(n/10).toFixed(1)} us`;default:return n.toFixed(0)}case"RX_EXPRESSLRS_SPI":switch(e){case"debug[3]":return`${n.toFixed(1)} %`;default:return n.toFixed(0)}case"RX_EXPRESSLRS_PHASELOCK":switch(e){case"debug[2]":return`${n.toFixed(0)} ticks`;default:return`${n.toFixed(0)} us`}case"GPS_RESCUE_THROTTLE_PID":switch(e){case"debug[0]":case"debug[1]":case"debug[4]":case"debug[6]":return`${n.toFixed(0)} uS`;case"debug[2]":case"debug[3]":return`${(n/100).toFixed(1)} m`;default:return n.toFixed(0)}case"GPS_RESCUE_VELOCITY":switch(e){case"debug[0]":case"debug[1]":return`${(n/100).toFixed(1)} \xB0`;case"debug[2]":case"debug[3]":return`${(n/100).toFixed(1)} m/s`;default:return n.toFixed(0)}case"GPS_RESCUE_HEADING":switch(e){case"debug[0]":return`${(n/100).toFixed(2)} m/s`;case"debug[1]":case"debug[2]":case"debug[3]":case"debug[4]":return`${(n/10).toFixed(1)} \xB0`;case"debug[6]":return`${(n/100).toFixed(1)} \xB0`;case"debug[5]":case"debug[7]":default:return n.toFixed(0)}case"GPS_RESCUE_TRACKING":switch(e){case"debug[0]":case"debug[1]":return`${(n/100).toFixed(1)} m/s`;case"debug[2]":case"debug[3]":return`${(n/100).toFixed(1)} m`;default:return n.toFixed(0)}case"GPS__CONNECTION":switch(e){case"debug[0]":case"debug[1]":case"debug[2]":return n.toFixed(0);case"debug[3]":return(n*100).toFixed(0);case"debug[4]":case"debug[5]":case"debug[6]":case"debug[7]":default:return n.toFixed(0)}case"ATTITUDE":switch(e){case"debug[0]":case"debug[1]":case"debug[2]":case"debug[3]":case"debug[4]":case"debug[5]":case"debug[6]":case"debug[7]":default:return n.toFixed(0)}case"VTX_MSP":switch(e){case"debug[0]":case"debug[1]":case"debug[2]":case"debug[3]":default:return n.toFixed(0)}case"GPS_DOP":switch(e){case"debug[0]":return n.toFixed(0);case"debug[1]":case"debug[2]":case"debug[3]":default:return(n/100).toFixed(2)}case"FAILSAFE":return n.toFixed(0);case"GYRO_CALIBRATION":return n.toFixed(0);case"ANGLE_MODE":switch(e){case"debug[0]":case"debug[1]":case"debug[2]":case"debug[3]":return`${(n/10).toFixed(1)} \xB0`;default:return n.toFixed(0)}case"ANGLE_TARGET":return n.toFixed(0);case"CURRENT_ANGLE":return n.toFixed(0);case"DSHOT_TELEMETRY_COUNTS":return n.toFixed(0);case"EZLANDING":return`${(n/100).toFixed(2)} %`;case"OPTICALFLOW":switch(e){case"debug[1]":case"debug[2]":case"debug[3]":case"debug[4]":return`${(n/1e3).toFixed(1)}`;default:return n.toFixed(1)}case"AUTOPILOT_POSITION":switch(e){case"debug[2]":case"debug[3]":case"debug[4]":case"debug[5]":case"debug[6]":case"debug[7]":return`${(n/10).toFixed(1)}`;default:return n.toFixed(1)}case"TPA":switch(e){case"debug[1]":case"debug[2]":return`${(n/10).toFixed(1)} \xB0`;case"debug[4]":return`${(n/10).toFixed(1)} m/s`;default:return n.toFixed(1)}case"FEEDFORWARD":switch(e){case"debug[0]":return`${n.toFixed(0)} \xB0/s`;case"debug[1]":return`${n.toFixed(0)} \xB0/s/s`;case"debug[3]":return`${(n/10).toFixed(1)}`;case"debug[4]":return`${n.toFixed(0)} %`;default:return n.toFixed(0)}case"FEEDFORWARD_LIMIT":switch(e){case"debug[0]":return`${n.toFixed(0)} %`;case"debug[6]":return`${(n/1e3).toFixed(3)}`;case"debug[7]":return`${n.toFixed(0)} Hz`;default:return n.toFixed(0)}}return n.toFixed(0)}return n.toFixed(0)};et.fieldNameToFriendly=function(t,e){if(e&&t.includes("debug")){let n=Ae[e],i;if(n&&(i=Be[n]),!i){if(t==="debug[all]")return`Debug (${n||e})`;i=Be[Ae[0]]}return i[t]??t}return Fy[t]?Fy[t]:t};et.ConvertFieldValue=function(t,e,n,i){let{userSettings:r}=Su();if(i===void 0)return 0;let s=t&&t.getSysConfig().blackbox_high_resolution>0?10:1;switch(e){case"time":return n?i/1e3:i*1e3;case"gyroADC[0]":case"gyroADC[1]":case"gyroADC[2]":case"gyroUnfilt[0]":case"gyroUnfilt[1]":case"gyroUnfilt[2]":return n?t.gyroRawToDegreesPerSecond(i/s):i*s/t.gyroRawToDegreesPerSecond(1);case"axisError[0]":case"axisError[1]":case"axisError[2]":return n?i/s:i*s;case"rcCommand[0]":case"rcCommand[1]":case"rcCommand[2]":return n?i/s+1500:(i-1500)*s;case"rcCommand[3]":return n?i/s:i*s;case"motor[0]":case"motor[1]":case"motor[2]":case"motor[3]":case"motor[4]":case"motor[5]":case"motor[6]":case"motor[7]":return n?t.rcMotorRawToPctPhysical(i):t.PctPhysicalTorcMotorRaw(i);case"eRPM[0]":case"eRPM[1]":case"eRPM[2]":case"eRPM[3]":case"eRPM[4]":case"eRPM[5]":case"eRPM[6]":case"eRPM[7]":{let o=t.getSysConfig().motor_poles;return n?i*200/o:i*o/200}case"axisSum[0]":case"axisSum[1]":case"axisSum[2]":case"axisP[0]":case"axisP[1]":case"axisP[2]":case"axisI[0]":case"axisI[1]":case"axisI[2]":case"axisD[0]":case"axisD[1]":case"axisD[2]":case"axisF[0]":case"axisF[1]":case"axisF[2]":case"axisS[0]":case"axisS[1]":case"axisS[2]":return n?t.getPIDPercentage(i):i/t.getPIDPercentage(1);case"accSmooth[0]":case"accSmooth[1]":case"accSmooth[2]":return n?t.accRawToGs(i):i/t.accRawToGs(1);case"vbatLatest":return t.getSysConfig().firmwareType===ct&&ft.default.gte(t.getSysConfig().firmwareVersion,"4.0.0")?n?i/100:i*100:t.getSysConfig().firmwareType===ct&&ft.default.gte(t.getSysConfig().firmwareVersion,"3.1.0")||t.getSysConfig().firmwareType===nn&&ft.default.gte(t.getSysConfig().firmwareVersion,"2.0.0")?n?i/10:i*10:n?i/1e3:i*1e3;case"amperageLatest":return t.getSysConfig().firmwareType===ct&&ft.default.gte(t.getSysConfig().firmwareVersion,"3.1.7")||t.getSysConfig().firmwareType===nn&&ft.default.gte(t.getSysConfig().firmwareVersion,"2.0.0")||t.getSysConfig().firmwareType===ct&&ft.default.gte(t.getSysConfig().firmwareVersion,"3.1.0")?n?i/100:i*100:n?i/1e3:i*1e3;case"heading[0]":case"heading[1]":case"heading[2]":return n?i/Math.PI*180:i*Math.PI/180;case"baroAlt":return n?et.decodeAltitudeLogToChart(i/100,r.altitudeUnits):i*100/et.decodeAltitudeLogToChart(1,r.altitudeUnits);case"flightModeFlags":return i;case"stateFlags":return i;case"failsafePhase":return i;case"features":return i;case"rssi":return n?i/1024*100:i*1024/100;case"GPS_numSat":return i;case"GPS_coord[0]":case"GPS_coord[1]":return n?i/1e7:i*1e7;case"GPS_altitude":return n?et.decodeAltitudeLogToChart(i/10,r.altitudeUnits):i*10/et.decodeAltitudeLogToChart(1,r.altitudeUnits);case"GPS_speed":switch(r.speedUnits){case 1:return n?i/100:i*100;case 2:return n?i/100*3.6:100*i/3.6;case 3:return n?i/100*2.2369:i*100/2.2369;default:return n?i/100:i*100}case"GPS_ground_course":return n?i/10:i*10;case"GPS_velned[0]":case"GPS_velned[1]":case"GPS_velned[2]":return n?i/100:i*100;case"magADC[0]":case"magADC[1]":case"magADC[2]":return n?i/10:i*10;case"debug[0]":case"debug[1]":case"debug[2]":case"debug[3]":case"debug[4]":case"debug[5]":case"debug[6]":case"debug[7]":return et.ConvertDebugFieldValue(t,e,n,i);default:return i}};et.ConvertDebugFieldValue=function(t,e,n,i){if(t)switch(Ae[t.getSysConfig().debug_mode]){case"NONE":case"AIRMODE":case"BARO":switch(e){case"debug[1]":return i;case"debug[2]":return n?i/100:i*100;case"debug[3]":return n?i/100:i*100;default:return i}case"VELOCITY":case"DFILTER":return i;case"CYCLETIME":switch(e){case"debug[1]":return i;default:return i}case"BATTERY":switch(e){case"debug[0]":return i;default:return n?i/10:i*10}case"ACCELEROMETER":return n?t.accRawToGs(i):i/t.accRawToGs(1);case"MIXER":return n?t.rcCommandRawToThrottle(i):t.ThrottleTorcCommandRaw(i);case"PIDLOOP":return i;case"RC_INTERPOLATION":switch(e){case"debug[1]":return i;case"debug[3]":return i;default:return i}case"GYRO":case"GYRO_FILTERED":case"GYRO_SCALED":case"DUAL_GYRO":case"DUAL_GYRO_COMBINED":case"DUAL_GYRO_DIFF":case"DUAL_GYRO_RAW":case"MULTI_GYRO_DIFF":case"MULTI_GYRO_RAW":case"MULTI_GYRO_SCALED":case"NOTCH":case"GYRO_SAMPLE":return e==="debug[4]"?i:n?t.gyroRawToDegreesPerSecond(i):i/t.gyroRawToDegreesPerSecond(1);case"ANGLERATE":return i;case"ESC_SENSOR":switch(e){case"debug[3]":return i;default:return i}case"SCHEDULER":return i;case"STACK":return i;case"ESC_SENSOR_RPM":return i;case"ESC_SENSOR_TMP":return i;case"ALTITUDE":switch(e){case"debug[0]":return i;case"debug[1]":case"debug[2]":case"debug[3]":return n?i/100:i*100;default:return i}case"FFT":switch(e){case"debug[0]":case"debug[1]":case"debug[2]":return n?t.gyroRawToDegreesPerSecond(i):i/t.gyroRawToDegreesPerSecond(1);default:return i}case"FFT_TIME":switch(e){case"debug[0]":return i;case"debug[1]":return i;default:return i}case"FFT_FREQ":if(ft.default.gte(t.getSysConfig().firmwareVersion,"2025.12.0"))switch(e){case"debug[0]":return n?t.gyroRawToDegreesPerSecond(i):i/t.gyroRawToDegreesPerSecond(1);default:return i}else switch(e){case"debug[3]":return n?t.gyroRawToDegreesPerSecond(i):i/t.gyroRawToDegreesPerSecond(1);default:return i}case"RTH":return i;case"ITERM_RELAX":switch(e){case"debug[0]":return i;case"debug[1]":return i;case"debug[3]":return n?i/10:i*10;default:return i}case"RC_SMOOTHING":switch(e){case"debug[4]":return n?i/1e3:i*1e3;default:return i}case"RC_SMOOTHING_RATE":switch(e){case"debug[0]":return n?i/1e3:i*1e3;case"debug[2]":case"debug[3]":default:return i}case"DSHOT_RPM_TELEMETRY":{let s=t.getSysConfig().motor_poles;return n?i*200/s:i*s/200}case"RPM_FILTER":return n?i*60:i/60;case"D_MAX":switch(e){case"debug[0]":case"debug[1]":return i;case"debug[2]":case"debug[3]":return n?i/10:i*10;default:return i}case"DYN_LPF":switch(e){case"debug[0]":case"debug[3]":return n?t.gyroRawToDegreesPerSecond(i):i/t.gyroRawToDegreesPerSecond(1);default:return i}case"DYN_IDLE":switch(e){case"debug[3]":return n?i*6:i/6;default:return i}case"AC_CORRECTION":return n?i/10:i*10;case"AC_ERROR":return n?i/10:i*10;case"RX_TIMING":switch(e){case"debug[0]":case"debug[3]":return n?i/100:i*100;case"debug[1]":return n?i/10:i*10;default:return i}case"GHST":switch(e){case"debug[3]":return i;default:return i}case"GHST_MSP":return i;case"SCHEDULER_DETERMINISM":switch(e){case"debug[0]":case"debug[2]":case"debug[3]":return n?i/10:i*10;default:return i}case"TIMING_ACCURACY":switch(e){case"debug[0]":return i;case"debug[2]":return n?i/10:i*10;default:return i}case"RX_EXPRESSLRS_SPI":switch(e){case"debug[3]":return i;default:return i}case"RX_EXPRESSLRS_PHASELOCK":switch(e){case"debug[2]":return i;default:return i}case"GPS_RESCUE_THROTTLE_PID":switch(e){case"debug[0]":case"debug[1]":case"debug[4]":case"debug[6]":return i;case"debug[2]":case"debug[3]":return n?i/100:i*100;default:return i}case"GPS_RESCUE_VELOCITY":switch(e){case"debug[0]":case"debug[1]":return n?i/100:i*100;case"debug[2]":case"debug[3]":return n?i/100:i*100;default:return i}case"GPS_RESCUE_HEADING":switch(e){case"debug[0]":return n?i/100:i*100;case"debug[1]":case"debug[2]":case"debug[3]":case"debug[4]":return n?i/10:i*10;case"debug[6]":return n?i/100:i*100;case"debug[5]":case"debug[7]":default:return i}case"GPS_RESCUE_TRACKING":switch(e){case"debug[0]":case"debug[1]":return n?i/100:i*100;case"debug[2]":case"debug[3]":return n?i/100:i*100;default:return i}case"GPS__CONNECTION":switch(e){case"debug[0]":case"debug[1]":case"debug[2]":return i;case"debug[3]":return n?i*100:i/100;case"debug[4]":case"debug[5]":case"debug[6]":case"debug[7]":default:return i}case"ATTITUDE":switch(e){case"debug[0]":case"debug[1]":case"debug[2]":case"debug[3]":case"debug[4]":case"debug[5]":case"debug[6]":case"debug[7]":default:return i}case"VTX_MSP":switch(e){case"debug[0]":case"debug[1]":case"debug[2]":case"debug[3]":default:return i}case"GPS_DOP":switch(e){case"debug[0]":return i;case"debug[1]":case"debug[2]":case"debug[3]":default:return n?i/100:i*100}case"FAILSAFE":return i;case"GYRO_CALIBRATION":return i;case"ANGLE_MODE":switch(e){case"debug[0]":case"debug[1]":case"debug[2]":case"debug[3]":return n?i/10:i*10;default:return i}case"ANGLE_TARGET":return i;case"CURRENT_ANGLE":return i;case"DSHOT_TELEMETRY_COUNTS":return i;case"OPTICALFLOW":switch(e){case"debug[1]":case"debug[2]":case"debug[3]":case"debug[4]":return n?i/1e3:i*1e3;default:return i}case"AUTOPILOT_POSITION":switch(e){case"debug[2]":case"debug[3]":case"debug[4]":case"debug[5]":case"debug[6]":case"debug[7]":return n?i/10:i*10;default:return i}case"TPA":switch(e){case"debug[1]":case"debug[2]":case"debug[4]":return n?i/10:i*10;default:return i}case"FEEDFORWARD":switch(e){case"debug[3]":return n?i/10:i*10;default:return i}case"FEEDFORWARD_LIMIT":switch(e){case"debug[6]":return n?i/1e3:i*1e3;default:return i}}return i};var Ss=-1,ot=function(t,e,n){this.data=t,this.eof=!1,this.start=e===void 0?0:e,this.end=n===void 0?t.length:n,this.pos=this.start};ot.prototype.readChar=function(){return this.pos<this.end?String.fromCharCode(this.data[this.pos++]):(this.eof=!0,Ss)};ot.prototype.readByte=function(){return this.pos<this.end?this.data[this.pos++]:(this.eof=!0,Ss)};ot.prototype.readU8=ot.prototype.readByte;ot.prototype.readS8=function(){return Pn(this.readByte())};ot.prototype.unreadChar=function(t){this.pos--};ot.prototype.peekChar=function(){return this.pos<this.end?String.fromCharCode(this.data[this.pos]):(this.eof=!0,Ss)};ot.prototype.readUnsignedVB=function(){let t,e,n=0,i=0;for(t=0;t<5;t++){if(e=this.readByte(),e===Ss)return 0;if(i=i|(e&-129)<<n,e<128)return i>>>0;n+=7}return 0};ot.prototype.readSignedVB=function(){let t=this.readUnsignedVB();return t>>>1^-(t&1)};ot.prototype.readString=function(t){let e=new Array(t),n;for(n=0;n<t;n++)e[n]=this.readChar();return e.join("")};ot.prototype.readS16=function(){let t=this.readByte(),e=this.readByte();return $n(t|e<<8)};ot.prototype.readU16=function(){let t=this.readByte(),e=this.readByte();return t|e<<8};ot.prototype.readU32=function(){let t=this.readByte(),e=this.readByte(),n=this.readByte(),i=this.readByte();return t|e<<8|n<<16|i<<24};ot.prototype.nextOffsetOf=function(t){let e,n;for(e=this.pos;e<=this.end-t.length;e++)if(this.data[e]===t[0]){for(n=1;n<t.length&&this.data[e+n]===t[n];n++);if(n===t.length)return e}return-1};ot.prototype.EOF=Ss;ot.prototype.readTag2_3S32=function(t){let e,n,i,r,s,o;switch(e=this.readByte(),e>>6){case 0:t[0]=Ei(e>>4&3),t[1]=Ei(e>>2&3),t[2]=Ei(e&3);break;case 1:t[0]=On(e&15),e=this.readByte(),t[1]=On(e>>4),t[2]=On(e&15);break;case 2:t[0]=js(e&63),e=this.readByte(),t[1]=js(e&63),e=this.readByte(),t[2]=js(e&63);break;case 3:for(o=0;o<3;o++){switch(e&3){case 0:n=this.readByte(),t[o]=Pn(n);break;case 1:n=this.readByte(),i=this.readByte(),t[o]=$n(n|i<<8);break;case 2:n=this.readByte(),i=this.readByte(),r=this.readByte(),t[o]=_l(n|i<<8|r<<16);break;case 3:n=this.readByte(),i=this.readByte(),r=this.readByte(),s=this.readByte(),t[o]=n|i<<8|r<<16|s<<24;break}e>>=2}break}};ot.prototype.readTag2_3SVariable=function(t){let e,n,i,r,s,o,a,l;switch(e=this.readByte(),e>>6){case 0:t[0]=Ei(e>>4&3),t[1]=Ei(e>>2&3),t[2]=Ei(e&3);break;case 1:t[0]=El((e&62)>>1),n=this.readByte(),t[1]=El((e&1)<<5|(n&15)>>4),t[2]=On(n&15);break;case 2:n=this.readByte(),t[1]=Pn((e&63)<<2|(n&192)>>6),i=this.readByte(),t[1]=yl((n&63)<<1|(n&128)>>7),t[2]=yl(i&127);break;case 3:for(l=0;l<3;l++){switch(e&3){case 0:r=this.readByte(),t[l]=Pn(r);break;case 1:r=this.readByte(),s=this.readByte(),t[l]=$n(r|s<<8);break;case 2:r=this.readByte(),s=this.readByte(),o=this.readByte(),t[l]=_l(r|s<<8|o<<16);break;case 3:r=this.readByte(),s=this.readByte(),o=this.readByte(),a=this.readByte(),t[l]=r|s<<8|o<<16|a<<24;break}e>>=2}break}};ot.prototype.readTag8_4S16_v1=function(t){let s,o,a,l,c;for(s=this.readByte(),c=0;c<4;c++){switch(s&3){case 0:t[c]=0;break;case 1:o=this.readByte(),t[c]=On(o&15),c++,s>>=2,t[c]=On(o>>4);break;case 2:t[c]=Pn(this.readByte());break;case 3:a=this.readByte(),l=this.readByte(),t[c]=$n(a|l<<8);break}s>>=2}};ot.prototype.readTag8_4S16_v2=function(t){let s,o,a,l,c,u;for(s=this.readByte(),u=0,o=0;o<4;o++){switch(s&3){case 0:t[o]=0;break;case 1:u===0?(c=this.readByte(),t[o]=On(c>>4),u=1):(t[o]=On(c&15),u=0);break;case 2:u===0?t[o]=Pn(this.readByte()):(a=(c&15)<<4,c=this.readByte(),a|=c>>4,t[o]=Pn(a));break;case 3:u===0?(a=this.readByte(),l=this.readByte(),t[o]=$n(a<<8|l)):(a=this.readByte(),l=this.readByte(),t[o]=$n((c&15)<<12|a<<4|l>>4),c=l);break}s>>=2}};ot.prototype.readTag8_8SVB=function(t,e){let n,i;if(e===1)t[0]=this.readSignedVB();else for(i=this.readByte(),n=0;n<8;n++,i>>=1)t[n]=i&1?this.readSignedVB():0};function pt(t){let F=ot.prototype.EOF,R=10,I=[{name:"None"},{name:"RC Rate",scale:.01},{name:"RC Expo",scale:.01},{name:"Throttle Expo",scale:.01},{name:"Pitch & Roll Rate",scale:.01},{name:"Yaw rate",scale:.01},{name:"Pitch & Roll P",scale:.1,scalef:1},{name:"Pitch & Roll I",scale:.001,scalef:.1},{name:"Pitch & Roll D",scalef:1e3},{name:"Yaw P",scale:.1,scalef:1},{name:"Yaw I",scale:.001,scalef:.1},{name:"Yaw D",scalef:1e3},{name:"Rate Profile"},{name:"Pitch Rate",scale:.01},{name:"Roll Rate",scale:.01},{name:"Pitch P",scale:.1,scalef:1},{name:"Pitch I",scale:.001,scalef:.1},{name:"Pitch D",scalef:1e3},{name:"Roll P",scale:.1,scalef:1},{name:"Roll I",scale:.001,scalef:.1},{name:"Roll D",scalef:1e3}],m,E={frameIntervalI:32,frameIntervalPNum:1,frameIntervalPDenom:1,firmwareType:ih,rcRate:90,vbatscale:110,vbatref:4095,vbatmincellvoltage:33,vbatmaxcellvoltage:43,vbatwarningcellvoltage:35,gyroScale:1e-4,acc_1G:2048,minthrottle:1150,maxthrottle:1850,currentMeterOffset:0,currentMeterScale:400,deviceUID:null},O={abs_control_gain:null,anti_gravity_gain:null,anti_gravity_p_gain:null,anti_gravity_mode:null,anti_gravity_threshold:null,anti_gravity_cutoff_hz:null,blackbox_high_resolution:null,thrMid:null,thrExpo:null,tpa_mode:null,tpa_breakpoint:null,airmode_activate_throttle:null,serialrx_provider:null,superExpoFactor:null,rates:[null,null,null],rate_limits:[1998,1998,1998],rc_rates:[null,null,null],rc_expo:[null,null,null],looptime:null,gyro_sync_denom:null,pid_process_denom:null,pidController:null,rollPID:[null,null,null],pitchPID:[null,null,null],yawPID:[null,null,null],altPID:[null,null,null],posPID:[null,null,null],posrPID:[null,null,null],navrPID:[null,null,null],levelPID:[null,null,null],magPID:null,velPID:[null,null,null],yaw_p_limit:null,yaw_lpf_hz:null,dterm_average_count:null,rollPitchItermResetRate:null,yawItermResetRate:null,dshot_bidir:null,dterm_lpf_hz:null,dterm_lpf_dyn_hz:[null,null],dterm_lpf_dyn_expo:null,dterm_lpf2_hz:null,dterm_differentiator:null,H_sensitivity:null,iterm_reset_offset:null,deadband:null,yaw_deadband:null,gyro_lpf:null,gyro_32khz_hardware_lpf:null,gyro_lowpass_hz:null,gyro_lowpass_dyn_hz:[null,null],gyro_lowpass_dyn_expo:null,gyro_lowpass2_hz:null,gyro_notch_hz:null,gyro_notch_cutoff:null,gyro_rpm_notch_harmonics:null,gyro_rpm_notch_q:null,gyro_rpm_notch_min:null,rpm_notch_lpf:null,dterm_rpm_notch_harmonics:null,dterm_rpm_notch_q:null,dterm_rpm_notch_min:null,dterm_notch_hz:null,dterm_notch_cutoff:null,acc_lpf_hz:null,acc_hardware:null,baro_hardware:null,mag_hardware:null,gyro_cal_on_first_arm:null,vbat_pid_compensation:null,rc_smoothing:null,rc_interpolation:null,rc_interpolation_channels:null,rc_interpolation_interval:null,rc_smoothing_active_cutoffs:[null,null],rc_smoothing_cutoffs:[null,null],rc_smoothing_filter_type:[null,null],rc_smoothing_rx_average:null,rc_smoothing_debug_axis:null,dterm_filter_type:null,dterm_filter2_type:null,pidAtMinThrottle:null,itermThrottleGain:null,ptermSetpointWeight:null,dtermSetpointWeight:null,yawRateAccelLimit:null,rateAccelLimit:null,gyro_soft_type:null,gyro_soft2_type:null,debug_mode:null,features:null,Craft_name:null,motorOutput:[null,null],digitalIdleOffset:null,pidSumLimit:null,pidSumLimitYaw:null,use_integrated_yaw:null,d_max:[null,null,null],d_max_gain:null,d_max_advance:null,iterm_relax:null,iterm_relax_type:null,iterm_relax_cutoff:null,dyn_notch_range:null,dyn_notch_width_percent:null,dyn_notch_q:null,dyn_notch_min_hz:null,dyn_notch_max_hz:null,rates_type:null,fields_disabled_mask:null,vbat_sag_compensation:null,gyro_to_use:null,gyro_enabled_bitmask:null,dynamic_idle_min_rpm:null,motor_poles:1,ff_transition:null,ff_averaging:null,ff_smooth_factor:null,ff_jitter_factor:null,ff_boost:null,ff_max_rate_limit:null,rc_smoothing_mode:null,rc_smoothing_feedforward_hz:null,rc_smoothing_setpoint_hz:null,rc_smoothing_auto_factor_setpoint:null,rc_smoothing_throttle_hz:null,rc_smoothing_auto_factor_throttle:null,rc_smoothing_active_cutoffs_ff_sp_thr:[null,null,null],rc_smoothing_rx_smoothed:null,dyn_notch_count:null,rpm_filter_fade_range_hz:null,dyn_idle_p_gain:null,dyn_idle_i_gain:null,dyn_idle_d_gain:null,dyn_idle_start_increase:null,dyn_idle_max_increase:null,simplified_pids_mode:null,simplified_pi_gain:null,simplified_i_gain:null,simplified_d_gain:null,simplified_d_max_gain:null,simplified_feedforward_gain:null,simplified_pitch_d_gain:null,simplified_pitch_pi_gain:null,simplified_master_multiplier:null,simplified_dterm_filter:null,simplified_dterm_filter_multiplier:null,simplified_gyro_filter:null,simplified_gyro_filter_multiplier:null,motor_output_limit:null,throttle_limit_type:null,throttle_limit_percent:null,throttle_boost:null,throttle_boost_cutoff:null,thrust_linear:null,tpa_low_rate:null,tpa_low_breakpoint:null,tpa_low_always:null,mixer_type:null,chirp_lag_freq_hz:null,chirp_lead_freq_hz:null,chirp_amplitude_roll:null,chirp_amplitude_pitch:null,chirp_amplitude_yaw:null,chirp_frequency_start_deci_hz:null,chirp_frequency_end_deci_hz:null,chirp_time_seconds:null,unknownHeaders:[]},z={acc_limit_yaw:"yawRateAccelLimit",accel_limit:"rateAccelLimit",acc_limit:"rateAccelLimit",anti_gravity_thresh:"anti_gravity_threshold",currentSensor:"currentMeter",d_notch_cut:"dterm_notch_cutoff",d_setpoint_weight:"dtermSetpointWeight",dterm_lowpass_hz:"dterm_lpf_hz",dterm_lowpass_dyn_hz:"dterm_lpf_dyn_hz",dterm_lowpass2_hz:"dterm_lpf2_hz",dterm_lpf1_type:"dterm_filter_type",dterm_lpf1_static_hz:"dterm_lpf_hz",dterm_lpf1_dyn_hz:"dterm_lpf_dyn_hz",dterm_lpf1_dyn_expo:"dterm_lpf_dyn_expo",dterm_lpf2_type:"dterm_filter2_type",dterm_lpf2_static_hz:"dterm_lpf2_hz",dterm_setpoint_weight:"dtermSetpointWeight",digital_idle_value:"digitalIdleOffset",simplified_dmax_gain:"simplified_d_max_gain",d_max:"d_min",dshot_idle_value:"digitalIdleOffset",dyn_idle_min_rpm:"dynamic_idle_min_rpm",feedforward_transition:"ff_transition",feedforward_averaging:"ff_averaging",feedforward_smooth_factor:"ff_smooth_factor",feedforward_jitter_factor:"ff_jitter_factor",feedforward_boost:"ff_boost",feedforward_max_rate_limit:"ff_max_rate_limit",feedforward_weight:"dtermSetpointWeight",gyro_hardware_lpf:"gyro_lpf",gyro_lowpass:"gyro_lowpass_hz",gyro_lowpass_type:"gyro_soft_type",gyro_lowpass2_type:"gyro_soft2_type",gyro_lpf1_type:"gyro_soft_type",gyro_lpf1_static_hz:"gyro_lowpass_hz",gyro_lpf1_dyn_hz:"gyro_lowpass_dyn_hz",gyro_lpf1_dyn_expo:"gyro_lowpass_dyn_expo",gyro_lpf2_type:"gyro_soft2_type",gyro_lpf2_static_hz:"gyro_lowpass2_hz","gyro.scale":"gyro_scale",iterm_windup:"itermWindupPointPercent",motor_pwm_protocol:"fast_pwm_protocol",pid_at_min_throttle:"pidAtMinThrottle",pidsum_limit:"pidSumLimit",pidsum_limit_yaw:"pidSumLimitYaw",rc_expo_yaw:"rcYawExpo",rc_interp:"rc_interpolation",rc_interp_int:"rc_interpolation_interval",rc_rate:"rc_rates",rc_rate_yaw:"rcYawRate",rc_smoothing:"rc_smoothing_mode",rc_smoothing_auto_factor:"rc_smoothing_auto_factor_setpoint",rc_smoothing_feedforward_cutoff:"rc_smoothing_feedforward_hz",rc_smoothing_setpoint_cutoff:"rc_smoothing_setpoint_hz",rc_smoothing_throttle_cutoff:"rc_smoothing_throttle_hz",rc_smoothing_type:"rc_smoothing_mode",rc_yaw_expo:"rcYawExpo",rcExpo:"rc_expo",rcRate:"rc_rates",rpm_filter_harmonics:"gyro_rpm_notch_harmonics",rpm_filter_q:"gyro_rpm_notch_q",rpm_filter_min_hz:"gyro_rpm_notch_min",rpm_filter_lpf_hz:"rpm_notch_lpf",setpoint_relax_ratio:"setpointRelaxRatio",setpoint_relaxation_ratio:"setpointRelaxRatio",thr_expo:"thrExpo",thr_mid:"thrMid",dynThrPID:"tpa_rate",use_unsynced_pwm:"unsynced_fast_pwm",vbat_scale:"vbatscale",vbat_pid_gain:"vbat_pid_compensation",yaw_accel_limit:"yawRateAccelLimit",yaw_lowpass_hz:"yaw_lpf_hz",thrust_linear:"thrust_linear",tpa_low_rate:"tpa_low_rate",tpa_low_breakpoint:"tpa_low_breakpoint",tpa_low_always:"tpa_low_always",mixer_type:"mixer_type",chirp_lag_freq_hz:"chirp_lag_freq_hz",chirp_lead_freq_hz:"chirp_lead_freq_hz",chirp_amplitude_roll:"chirp_amplitude_roll",chirp_amplitude_pitch:"chirp_amplitude_pitch",chirp_amplitude_yaw:"chirp_amplitude_yaw",chirp_frequency_start_deci_hz:"chirp_frequency_start_deci_hz",chirp_frequency_end_deci_hz:"chirp_frequency_end_deci_hz",chirp_time_seconds:"chirp_time_seconds",multi_gyro:"dual_gyro",multi_gyro_raw:"dual_gyro_raw",multi_gyro_combined:"dual_gyro_combined",multi_gyro_diff:"dual_gyro_diff",multi_gyro_scaled:"dual_gyro_scaled"},P,A=[null,null,null],D=!1,C=new Array(2),se=!1,Z,Q,oe,we,ae,me;this.frameDefs={};let st={...E,...O};this.sysConfig=Object.create(st),this.onFrameReady=null;function Me(V){let L={};for(let Y=0;Y<V.length;Y++)L[V[Y]]=Y;return L}function le(V){for(let L=0;L<V.length;L++){let Y;(Y=V[L].match(/^gyroData(.+)$/))&&(V[L]=`gyroADC${Y[1]}`)}return V}function be(V){let L=z[V];return L!==void 0?L:V}let Pe=new Set(["rcRate","thrMid","thrExpo","tpa_rate","tpa_mode","tpa_breakpoint","airmode_activate_throttle","serialrx_provider","looptime","gyro_sync_denom","pid_process_denom","pidController","yaw_p_limit","dterm_average_count","rollPitchItermResetRate","yawItermResetRate","rollPitchItermIgnoreRate","yawItermIgnoreRate","dterm_differentiator","deltaMethod","dynamic_dterm_threshold","dynamic_pterm","iterm_reset_offset","deadband","yaw_deadband","gyro_lpf","gyro_hardware_lpf","gyro_32khz_hardware_lpf","acc_lpf_hz","acc_hardware","baro_hardware","mag_hardware","gyro_cal_on_first_arm","vbat_pid_compensation","rc_smoothing","rc_smoothing_type","rc_smoothing_debug_axis","rc_smoothing_rx_average","rc_smoothing_rx_smoothed","rc_smoothing_mode","rc_smoothing_auto_factor_setpoint","rc_smoothing_auto_factor_throttle","rc_smoothing_feedforward_hz","rc_smoothing_setpoint_hz","rc_smoothing_throttle_hz","superExpoYawMode","features","dynamic_pid","rc_interpolation","rc_interpolation_channels","rc_interpolation_interval","unsynced_fast_pwm","fast_pwm_protocol","motor_pwm_rate","vbatscale","vbatref","acc_1G","dterm_filter_type","dterm_filter2_type","pidAtMinThrottle","pidSumLimit","pidSumLimitYaw","anti_gravity_threshold","itermWindupPointPercent","ptermSRateWeight","setpointRelaxRatio","ff_transition","ff_averaging","ff_smooth_factor","ff_jitter_factor","ff_boost","ff_max_rate_limit","dtermSetpointWeight","gyro_soft_type","gyro_soft2_type","debug_mode","anti_gravity_mode","anti_gravity_gain","anti_gravity_p_gain","anti_gravity_cutoff_hz","abs_control_gain","use_integrated_yaw","d_max_gain","d_max_advance","dshot_bidir","gyro_rpm_notch_harmonics","gyro_rpm_notch_q","gyro_rpm_notch_min","rpm_filter_fade_range_hz","rpm_notch_lpf","dterm_rpm_notch_harmonics","dterm_rpm_notch_q","dterm_rpm_notch_min","iterm_relax","iterm_relax_type","iterm_relax_cutoff","dyn_notch_range","dyn_notch_width_percent","dyn_notch_q","dyn_notch_count","dyn_notch_min_hz","dyn_notch_max_hz","rates_type","vbat_sag_compensation","fields_disabled_mask","motor_pwm_protocol","gyro_to_use","gyro_enabled_bitmask","dynamic_idle_min_rpm","dyn_idle_p_gain","dyn_idle_i_gain","dyn_idle_d_gain","dyn_idle_start_increase","dyn_idle_max_increase","simplified_pids_mode","simplified_pi_gain","simplified_i_gain","simplified_d_gain","simplified_dmax_gain","simplified_d_max_gain","simplified_feedforward_gain","simplified_pitch_d_gain","simplified_pitch_pi_gain","simplified_master_multiplier","simplified_dterm_filter","simplified_dterm_filter_multiplier","simplified_gyro_filter","simplified_gyro_filter_multiplier","motor_output_limit","throttle_limit_type","throttle_limit_percent","throttle_boost","throttle_boost_cutoff","motor_poles","blackbox_high_resolution","dterm_cut_hz","acc_cut_hz"]),nt=new Set(["rates","rate_limits","rollPID","pitchPID","yawPID","altPID","posPID","posrPID","navrPID","levelPID","velPID","motorOutput","rc_smoothing_cutoffs","rc_smoothing_active_cutoffs","rc_smoothing_active_cutoffs_ff_sp_thr","gyro_lowpass_dyn_hz","gyro_lowpass_dyn_expo","dterm_lpf_dyn_expo","thrust_linear","tpa_low_rate","tpa_low_breakpoint","tpa_low_always","mixer_type","chirp_lag_freq_hz","chirp_lead_freq_hz","chirp_amplitude_roll","chirp_amplitude_pitch","chirp_amplitude_yaw","chirp_frequency_start_deci_hz","chirp_frequency_end_deci_hz","chirp_time_seconds","dterm_lpf_dyn_hz"]),x=new Set(["yaw_lpf_hz","gyro_lowpass_hz","gyro_lowpass2_hz","dterm_notch_hz","dterm_notch_cutoff","dterm_lpf_hz","dterm_lpf2_hz"]),T=new Set(["gyro_notch_hz","gyro_notch_cutoff"]),N=new Set(["Product","Blackbox version","Firmware date","Board information","Craft name","Log start datetime"]),j=new Set(["yawRateAccelLimit","rateAccelLimit"]),q=new Set(["motor_idle","digitalIdleOffset"]),B=()=>this.sysConfig.firmwareType===ct&&Ts.default.gte(this.sysConfig.firmwareVersion,"3.0.1")||this.sysConfig.firmwareType===nn&&Ts.default.gte(this.sysConfig.firmwareVersion,"2.0.0"),W=V=>{let L=/((?:Beta|Race|Clean|Base|Butter)flight)\s+(\d+)\.(\d+)(?:\.(\d+))?/i.exec(V),Y={betaflight:ct,raceflight:ct,butterflight:ct,cleanflight:nn,baseflight:hl};if(L!=null){this.sysConfig.firmwareType=Y[L[1].toLowerCase()]??ct,this.sysConfig.firmware=`${Number.parseInt(L[2],10)}.${Number.parseInt(L[3],10)}`,this.sysConfig.firmwarePatch=L[4]?Number.parseInt(L[4],10):"0",this.sysConfig.firmwareVersion=`${this.sysConfig.firmware}.${this.sysConfig.firmwarePatch}`;return}let ye=/(INAV).* (\d+)\.(\d+)(?:\.(\d+))?/i.exec(V);if(ye!=null){this.sysConfig.firmwareType=pl,this.sysConfig.firmware=`${Number.parseInt(ye[2],10)}.${Number.parseInt(ye[3],10)}`,this.sysConfig.firmwarePatch=ye[4]?Number.parseInt(ye[4],10):"0",this.sysConfig.firmwareVersion=`${this.sysConfig.firmware}.${this.sysConfig.firmwarePatch}`;return}this.sysConfig.firmwareVersion="0.0.0",this.sysConfig.firmware=0,this.sysConfig.firmwarePatch=0},X=(V,L)=>{let Y=V.match(/^Field (.) (.+)$/);if(!Y)return!1;let ye=Y[1],lt=Y[2];this.frameDefs[ye]||(this.frameDefs[ye]={name:[],nameToIndex:{},count:0,signed:[],predictor:[],encoding:[]});let $e=this.frameDefs[ye],yt={predictor:()=>{$e.predictor=rn(L)},encoding:()=>{$e.encoding=rn(L)},name:()=>{$e.name=le(L.split(",")),$e.count=$e.name.length,$e.nameToIndex=Me($e.name),$e.signed.length=$e.count},signed:()=>{$e.signed=rn(L)}}[lt];return yt?yt():console.log(`Saw unsupported field header "${V}"`),!0},K=(V,L)=>{this.sysConfig[V]=Number.parseInt(L,10)},k=(V,L)=>{this.sysConfig[V]=rn(L)},te=(V,L)=>{this.sysConfig[V]=B()?Number.parseInt(L,10):Number.parseInt(L,10)/100},J=(V,L)=>{this.sysConfig[V]=B()?rn(L):Number.parseInt(L,10)/100},ne=(V,L)=>{let Y=this.sysConfig.firmwareType===ct&&Ts.default.gte(this.sysConfig.firmwareVersion,"3.1.0"),ye=this.sysConfig.firmwareType===nn&&Ts.default.gte(this.sysConfig.firmwareVersion,"2.0.0");this.sysConfig[V]=Y||ye?Number.parseInt(L,10)/1e3:Number.parseInt(L,10)},_e=(V,L)=>{this.sysConfig[V]=Number.parseInt(L,10)/100},Te=(V,L)=>{this.sysConfig[V]=L},Ue=(V,L)=>{vl(L)?this.sysConfig[V]=rn(L):(this.sysConfig[V][0]=Number.parseInt(L,10),this.sysConfig[V][1]=Number.parseInt(L,10))},Ce=(V,L)=>{let Y=rn(L);this.sysConfig.rollPID.push(Y[0]),this.sysConfig.pitchPID.push(Y[1]),this.sysConfig.yawPID.push(Y[2])},je=(V,L)=>{let Y=rn(L);this.sysConfig.currentMeterOffset=Y[0],this.sysConfig.currentMeterScale=Y[1]},Le=(V,L)=>{this.sysConfig.gyroScale=ch(L),(this.sysConfig.firmwareType===pl||this.sysConfig.firmwareType===nn||this.sysConfig.firmwareType===ct)&&(this.sysConfig.gyroScale*=Math.PI/180*1e-6)},qe=()=>{},pe={};for(let V of Pe)pe[V]=K;for(let V of nt)pe[V]=k;for(let V of x)pe[V]=te;for(let V of T)pe[V]=J;for(let V of j)pe[V]=ne;for(let V of q)pe[V]=_e;for(let V of N)pe[V]=Te;pe["I interval"]=(V,L)=>{this.sysConfig.frameIntervalI=Number.parseInt(L,10),this.sysConfig.frameIntervalI<1&&(this.sysConfig.frameIntervalI=1)},pe["P interval"]=(V,L)=>{let Y=L.indexOf("/");Y===-1?(this.sysConfig.frameIntervalPNum=1,this.sysConfig.frameIntervalPDenom=Number.parseInt(L,10)):(this.sysConfig.frameIntervalPNum=Number.parseInt(L.substring(0,Y),10),this.sysConfig.frameIntervalPDenom=Number.parseInt(L.substring(Y+1),10))},pe["P denom"]=qe,pe["P ratio"]=qe,pe["Data version"]=(V,L)=>{m=Number.parseInt(L,10)},pe["Firmware type"]=(V,L)=>{this.sysConfig.firmwareType=L==="Cleanflight"?nn:hl},pe.minthrottle=(V,L)=>{this.sysConfig[V]=Number.parseInt(L,10),this.sysConfig.motorOutput[0]=this.sysConfig[V]},pe.maxthrottle=(V,L)=>{this.sysConfig[V]=Number.parseInt(L,10),this.sysConfig.motorOutput[1]=this.sysConfig[V]},pe.rc_expo=Ue,pe.rc_rates=Ue,pe.rcYawExpo=(V,L)=>{this.sysConfig.rc_expo[2]=Number.parseInt(L,10)},pe.rcYawRate=(V,L)=>{this.sysConfig.rc_rates[2]=Number.parseInt(L,10)},pe.superExpoFactor=(V,L)=>{if(vl(L)){let Y=rn(L);this.sysConfig.superExpoFactor=Y[0],this.sysConfig.superExpoFactorYaw=Y[1]}else this.sysConfig.superExpoFactor=Number.parseInt(L,10)},pe.magPID=(V,L)=>{this.sysConfig.magPID=rn(L,3)},pe.d_min=Ce,pe.d_max=Ce,pe.ff_weight=Ce,pe.vbatcellvoltage=(V,L)=>{let Y=rn(L);this.sysConfig.vbatmincellvoltage=Y[0],this.sysConfig.vbatwarningcellvoltage=Y[1],this.sysConfig.vbatmaxcellvoltage=Y[2]},pe.currentMeter=je,pe.currentSensor=je,pe["gyro.scale"]=Le,pe.gyro_scale=Le,pe["Firmware revision"]=(V,L)=>{W(L),this.sysConfig[V]=L},pe.DeviceUID=(V,L)=>{this.sysConfig.deviceUID=L};let Je=()=>{let V=":".codePointAt(0),L=!1;if(ee.peekChar()!==" ")return;ee.readChar();let Y=ee.pos;for(;ee.pos<Y+1024&&ee.pos<ee.end&&(L===!1&&ee.data[ee.pos]===V&&(L=ee.pos),!(ee.data[ee.pos]===R||ee.data[ee.pos]===0));ee.pos++);if(ee.data[ee.pos]!==R||L===!1)return;let ye=ee.pos,lt=be(gl(ee.data.subarray(Y,L))),$e=gl(ee.data.subarray(L+1,ye)),Ot=pe[lt];Ot?Ot(lt,$e):X(lt,$e)||(console.log(`Ignoring unsupported header ${lt} ${$e}`),this.sysConfig.unknownHeaders??=[],this.sysConfig.unknownHeaders.push({name:lt,value:$e}))};function It(){D=!1,A[0]=P?P[0]:null,A[1]=null,A[2]=null}let at=(V,L)=>{let Y=this.stats.frame[V].field;for(let ye=0;ye<L.length;ye++)Y[ye]?(Y[ye].max=Math.max(L[ye],Y[ye].max),Y[ye].min=Math.min(L[ye],Y[ye].min)):Y[ye]={max:L[ye],min:L[ye]}},Pt=(V,L,Y,ye)=>{let lt=!0;return!ye&&ae!==-1&&(lt=A[0][pt.prototype.FLIGHT_LOG_FIELD_INDEX_ITERATION]>=ae&&A[0][pt.prototype.FLIGHT_LOG_FIELD_INDEX_ITERATION]<ae+5e3&&A[0][pt.prototype.FLIGHT_LOG_FIELD_INDEX_TIME]>=me&&A[0][pt.prototype.FLIGHT_LOG_FIELD_INDEX_TIME]<me+1e7),lt?(this.stats.intentionallyAbsentIterations+=gE(A[0][pt.prototype.FLIGHT_LOG_FIELD_INDEX_ITERATION]),ae=A[0][pt.prototype.FLIGHT_LOG_FIELD_INDEX_ITERATION],me=A[0][pt.prototype.FLIGHT_LOG_FIELD_INDEX_TIME],D=!0,at(V,A[0])):It(),this.onFrameReady&&this.onFrameReady(D,A[0],V,L,Y-L),A[1]=A[0],A[2]=A[0],A[0]===P[0]?A[0]=P[1]:A[0]===P[1]?A[0]=P[2]:A[0]=P[0],D},Qt=V=>(V%this.sysConfig.frameIntervalI+this.sysConfig.frameIntervalPNum-1)%this.sysConfig.frameIntervalPDenom<this.sysConfig.frameIntervalPNum;function xt(V,L,Y,ye,lt,$e){let Ot=V.predictor,yt=V.encoding,bt=new Array(8),De,Ye,ki;for(De=0;De<V.count;){let wr;if(Ot[De]===6)L[De]=lt+1,Y&&(L[De]+=Y[De]),De++;else{switch(yt[De]){case 0:wr=ee.readSignedVB();break;case 1:wr=ee.readUnsignedVB();break;case 3:wr=-dh(ee.readUnsignedVB());break;case 8:for(m<2?ee.readTag8_4S16_v1(bt):ee.readTag8_4S16_v2(bt),Ye=0;Ye<4;Ye++,De++)L[De]=Mr(De,$e?0:Ot[De],bt[Ye],L,Y,ye);continue;case 7:for(ee.readTag2_3S32(bt),Ye=0;Ye<3;Ye++,De++)L[De]=Mr(De,$e?0:Ot[De],bt[Ye],L,Y,ye);continue;case 10:for(ee.readTag2_3SVariable(bt),Ye=0;Ye<3;Ye++,De++)L[De]=Mr(De,$e?0:Ot[De],bt[Ye],L,Y,ye);continue;case 6:for(Ye=De+1;Ye<De+8&&Ye<V.count&&yt[Ye]===6;Ye++);for(ki=Ye-De,ee.readTag8_8SVB(bt,ki),Ye=0;Ye<ki;Ye++,De++)L[De]=Mr(De,$e?0:Ot[De],bt[Ye],L,Y,ye);continue;case 9:wr=0;break;default:throw yt[De]===void 0?`Missing field encoding header for field #${De} '${V.name[De]}'`:`Unsupported field encoding ${yt[De]}`}L[De]=Mr(De,$e?0:Ot[De],wr,L,Y,ye),De++}}}let _i=V=>{let L=A[0],Y=A[1];xt(this.frameDefs.I,L,Y,null,0,V)},Ns=(V,L,Y,ye)=>(at(V,C[0]),this.setGPSHomeHistory(C[0]),this.onFrameReady&&this.onFrameReady(!0,C[0],V,L,Y-L),!0),fE=(V,L,Y,ye)=>(se&&at(V,Q),this.onFrameReady&&this.onFrameReady(se,Q,V,L,Y-L),se),hE=(V,L,Y,ye)=>(at(V,oe),this.onFrameReady&&this.onFrameReady(!0,oe,V,L,Y-L),!0),pE=(V,L,Y,ye)=>(D&&!ye&&(A[0][pt.prototype.FLIGHT_LOG_FIELD_INDEX_TIME]>me+1e7||A[0][pt.prototype.FLIGHT_LOG_FIELD_INDEX_ITERATION]>ae+5e3)&&(D=!1),D&&(ae=A[0][pt.prototype.FLIGHT_LOG_FIELD_INDEX_ITERATION],me=A[0][pt.prototype.FLIGHT_LOG_FIELD_INDEX_TIME],this.stats.intentionallyAbsentIterations+=we,at(V,A[0])),this.onFrameReady&&this.onFrameReady(D,A[0],V,L,Y-L),D&&(A[2]=A[1],A[1]=A[0],A[0]===P[0]?A[0]=P[1]:A[0]===P[1]?A[0]=P[2]:A[0]=P[0]),D),Mr=(V,L,Y,ye,lt,$e)=>{switch(L){case 0:break;case 4:Y=Math.trunc(Y)+this.sysConfig.minthrottle;break;case 11:Y=Math.trunc(Y)+Math.trunc(this.sysConfig.motorOutput[0]);break;case 8:Y+=1500;break;case 5:if(this.frameDefs.I.nameToIndex["motor[0]"]===void 0)throw"Attempted to base I-field prediction on motor0 before it was read";Y+=ye[this.frameDefs.I.nameToIndex["motor[0]"]];break;case 9:Y+=this.sysConfig.vbatref;break;case 1:if(!lt)break;Y+=lt[V];break;case 2:if(!lt)break;Y+=2*lt[V]-$e[V];break;case 3:if(!lt)break;Y+=~~((lt[V]+$e[V])/2);break;case 7:if(this.frameDefs.H?.nameToIndex["GPS_home[0]"]===void 0)throw"Attempted to base prediction on GPS home position without GPS home frame definition";Y+=C[1][this.frameDefs.H.nameToIndex["GPS_home[0]"]];break;case 256:if(this.frameDefs.H?.nameToIndex["GPS_home[1]"]===void 0)throw"Attempted to base prediction on GPS home position without GPS home frame definition";Y+=C[1][this.frameDefs.H.nameToIndex["GPS_home[1]"]];break;case 10:A[1]&&(Y+=A[1][pt.prototype.FLIGHT_LOG_FIELD_INDEX_TIME]);break;default:throw`Unsupported field predictor ${L}`}return Y};function mE(){let V=0,L;if(ae===-1)return 0;for(L=ae+1;!Qt(L);L++)V++;return V}function gE(V){let L=0,Y;if(ae===-1)return 0;for(Y=ae+1;Y<V;Y++)Qt(Y)||L++;return L}let _E=V=>{let L=A[0],Y=A[1],ye=A[2];we=mE(),xt(this.frameDefs.P,L,Y,ye,we,V)},yE=V=>{this.frameDefs.G&&xt(this.frameDefs.G,Q,null,null,0,V)},EE=V=>{this.frameDefs.H&&xt(this.frameDefs.H,C[0],null,null,0,V)},vE=V=>{this.frameDefs.S&&xt(this.frameDefs.S,oe,null,null,0,V)},xE=(V,L,Y,ye)=>{if(Z){switch(Z.event){case qt.LOGGING_RESUME:ae=Z.data.logIteration,me=Z.data.currentTime;break}return this.onFrameReady&&this.onFrameReady(!0,Z,V,L,Y-L),!0}return!1},bE={1:"Response Time->",2:"Half Setpoint Time->",3:"Setpoint Time->",4:"Negative Setpoint->",5:"Initial Setpoint->"};function SE(V){let L=ee.readU8();V.name="Unknown",V.func=L&127,V.value=L<128?ee.readSignedVB():ml(ee.readU32());let Y=I[V.func];if(Y!==void 0){V.name=Y.name;let ye=Y.scale??1;L>=128&&Y.scalef!==void 0&&(ye=Y.scalef),V.value=Math.round(V.value*ye*1e4)/1e4}}function TE(V){let L="End of log\0",Y=ee.readByte();switch(Z={event:Y,data:{}},Y){case qt.SYNC_BEEP:Z.data.time=ee.readUnsignedVB(),Z.time=Z.data.time;break;case qt.FLIGHT_MODE:Z.data.newFlags=ee.readUnsignedVB(),Z.data.lastFlags=ee.readUnsignedVB();break;case qt.DISARM:Z.data.reason=ee.readUnsignedVB();break;case qt.AUTOTUNE_CYCLE_START:{Z.data.phase=ee.readByte();let ye=ee.readByte();Z.data.cycle=ye&127,Z.data.rising=ye>>7&1,Z.data.p=ee.readByte(),Z.data.i=ee.readByte(),Z.data.d=ee.readByte();break}case qt.AUTOTUNE_CYCLE_RESULT:Z.data.overshot=ee.readByte(),Z.data.p=ee.readByte(),Z.data.i=ee.readByte(),Z.data.d=ee.readByte();break;case qt.AUTOTUNE_TARGETS:Z.data.currentAngle=ee.readS16()/10,Z.data.targetAngle=ee.readS8(),Z.data.targetAngleAtPeak=ee.readS8(),Z.data.firstPeakAngle=ee.readS16()/10,Z.data.secondPeakAngle=ee.readS16()/10;break;case qt.GTUNE_CYCLE_RESULT:Z.data.axis=ee.readU8(),Z.data.gyroAVG=ee.readSignedVB(),Z.data.newP=ee.readS16();break;case qt.INFLIGHT_ADJUSTMENT:SE(Z.data);break;case qt.TWITCH_TEST:{let ye=ee.readU8();Z.data.name=bE[ye],Z.data.value=ml(ee.readU32());break}case qt.LOGGING_RESUME:Z.data.logIteration=ee.readUnsignedVB(),Z.data.currentTime=ee.readUnsignedVB();break;case qt.LOG_END:{ee.readString(L.length)===L?ee.end=ee.pos:Z=null;break}default:Z=null}}function Xa(V){return AE[V]}this.resetDataState=function(){we=0,ae=-1,me=-1,It(),se=!1,Z=null},this.resetAllState=function(){this.resetStats();let V={...E,...O};this.sysConfig=Object.create(V),this.frameDefs={},this.resetDataState()};let ld=V=>V&&V.count>0&&V.encoding.length===V.count&&V.predictor.length===V.count;this.parseHeader=function(V,L){this.resetAllState(),ee.start=V===void 0?ee.pos:V,ee.pos=ee.start,ee.end=L===void 0?ee.end:L,ee.eof=!1;e:for(;;){let Y=ee.readChar();switch(Y){case"H":Je();break;case F:break e;default:if(Xa(Y)){ee.unreadChar(Y);break e}break}}if(lh(this.sysConfig.firmwareType,this.sysConfig.firmwareVersion),et.adjustDebugDefsList(this.sysConfig.firmwareType,this.sysConfig.firmwareVersion),!ld(this.frameDefs.I))throw"Log is missing required definitions for I frames, header may be corrupt";if(!this.frameDefs.P||(this.frameDefs.P.count=this.frameDefs.I.count,this.frameDefs.P.name=this.frameDefs.I.name,this.frameDefs.P.nameToIndex=this.frameDefs.I.nameToIndex,this.frameDefs.P.signed=this.frameDefs.I.signed,!ld(this.frameDefs.P)))throw"Log is missing required definitions for P frames, header may be corrupt";if(P=[new Array(this.frameDefs.I.count),new Array(this.frameDefs.I.count),new Array(this.frameDefs.I.count)],this.frameDefs.H&&this.frameDefs.G){C=[new Array(this.frameDefs.H.count),new Array(this.frameDefs.H.count)],Q=new Array(this.frameDefs.G.count);for(let Y=1;Y<this.frameDefs.G.count;Y++)this.frameDefs.G.predictor[Y-1]===7&&this.frameDefs.G.predictor[Y]===7&&(this.frameDefs.G.predictor[Y]=256)}else C=[],Q=[];this.frameDefs.S?oe=new Array(this.frameDefs.S.count):oe=[]},this.setGPSHomeHistory=function(V){if(V.length===this.frameDefs.H.count){for(let L=0;L<V.length;L++)C[1][L]=V[L];se=!0}else se=!1},this.parseLogData=function(V,L,Y){let ye,lt=!1,$e=0,Ot,yt=null;for(It(),ee.start=L===void 0?ee.pos:L,ee.pos=ee.start,ee.end=Y===void 0?ee.end:Y,ee.eof=!1;;){let bt=ee.readChar();if(yt){let De=ee.pos-$e;ye=Xa(bt)||!lt&&bt===F,this.stats.frame[yt.marker]||(this.stats.frame[yt.marker]={bytes:0,sizeCount:new Int32Array(256),validCount:0,corruptCount:0,desyncCount:0,field:[]});let Ye=this.stats.frame[yt.marker];if(De<=256&&ye){let ki=!0;yt.complete&&(ki=yt.complete(yt.marker,$e,ee.pos,V)),ki?(Ye.bytes+=De,Ye.sizeCount[De]++,Ye.validCount++):Ye.desyncCount++}else{D=!1,Ye.corruptCount++,this.stats.totalCorruptFrames++,ee.pos=$e+1,yt=null,lt=!1,ee.eof=!1;continue}}if(bt===F)break;$e=ee.pos-1,Ot=Xa(bt),Ot&&(bt==="E"||this.frameDefs[bt])?(yt=Ot,Ot.parse(V),ee.eof&&(lt=!0)):(D=!1,yt=null)}return this.stats.totalBytes+=ee.end-ee.start,!0};let AE={I:{marker:"I",parse:_i,complete:Pt},P:{marker:"P",parse:_E,complete:pE},G:{marker:"G",parse:yE,complete:fE},H:{marker:"H",parse:EE,complete:Ns},S:{marker:"S",parse:vE,complete:hE},E:{marker:"E",parse:TE,complete:xE}},ee=new ot(t)}pt.prototype.resetStats=function(){this.stats={totalBytes:0,totalCorruptFrames:0,intentionallyAbsentIterations:0,frame:{}}};pt.prototype.FLIGHT_LOG_START_MARKER=uh(`H Product:Blackbox flight data recorder by Nicholas Sherlock
`);pt.prototype.FLIGHT_LOG_FIELD_UNSIGNED=0;pt.prototype.FLIGHT_LOG_FIELD_SIGNED=1;pt.prototype.FLIGHT_LOG_FIELD_INDEX_ITERATION=0;pt.prototype.FLIGHT_LOG_FIELD_INDEX_TIME=1;var Hu="180";var zu=0,Wu=1,$u=2,Xu=3,qu=4,Yu=5,Ku=6,ju=7;var Zu=300;var Pu=1e3,Ms=1001,Ou=1002;var Yy=1006;var Ky=1008;var jy=1009;var Zy=1023;var Rs=2300,Aa=2301,Sa=2302,Du=2400,Nu=2401,Lu=2402;var Ju="",fn="srgb",Fu="srgb-linear",Uu="linear",Ta="srgb";var ws=2e3,Bu=2001;var Cs=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var AF=Math.PI/180,$P=180/Math.PI;function Qu(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rt[t&255]+Rt[t>>8&255]+Rt[t>>16&255]+Rt[t>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[n&63|128]+Rt[n>>8&255]+"-"+Rt[n>>16&255]+Rt[n>>24&255]+Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]).toLowerCase()}function tt(t,e,n){return Math.max(e,Math.min(n,t))}function XP(t,e){return(t%e+e)%e}function Tu(t,e,n){return(1-n)*t+n*e}var vn=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=tt(this.x,e.x,n.x),this.y=tt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=tt(this.x,e,n),this.y=tt(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],h=s[o+0],f=s[o+1],p=s[o+2],g=s[o+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=u,e[n+3]=d;return}if(a===1){e[n+0]=h,e[n+1]=f,e[n+2]=p,e[n+3]=g;return}if(d!==g||l!==h||c!==f||u!==p){let S=1-a,v=l*h+c*f+u*p+d*g,M=v>=0?1:-1,_=1-v*v;if(_>Number.EPSILON){let w=Math.sqrt(_),U=Math.atan2(w,v*M);S=Math.sin(S*U)/w,a=Math.sin(a*U)/w}let b=a*M;if(l=l*S+h*b,c=c*S+f*b,u=u*S+p*b,d=d*S+g*b,S===1-a){let w=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=w,c*=w,u*=w,d*=w}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],h=s[o+1],f=s[o+2],p=s[o+3];return e[n]=a*p+u*d+l*f-c*h,e[n+1]=l*p+u*h+c*d-a*f,e[n+2]=c*p+u*f+a*h-l*d,e[n+3]=u*p-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),h=l(i/2),f=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],u=n[6],d=n[10],h=i+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-n;return this._w=f*o+n*this._w,this._x=f*i+n*this._x,this._y=f*r+n*this._y,this._z=f*s+n*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-n)*u)/c,h=Math.sin(n*u)/c;return this._w=o*d+this._w*h,this._x=i*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ge=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Uy.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Uy.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*n-s*r),d=2*(s*i-o*n);return this.x=n+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=tt(this.x,e.x,n.x),this.y=tt(this.y,e.y,n.y),this.z=tt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=tt(this.x,e,n),this.y=tt(this.y,e,n),this.z=tt(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Au.copy(this).projectOnVector(e),this.sub(Au)}reflect(e){return this.sub(Au.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Au=new Ge,Uy=new Wt,Fe=class t{constructor(e,n,i,r,s,o,a,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],p=i[8],g=r[0],S=r[3],v=r[6],M=r[1],_=r[4],b=r[7],w=r[2],U=r[5],H=r[8];return s[0]=o*g+a*M+l*w,s[3]=o*S+a*_+l*U,s[6]=o*v+a*b+l*H,s[1]=c*g+u*M+d*w,s[4]=c*S+u*_+d*U,s[7]=c*v+u*b+d*H,s[2]=h*g+f*M+p*w,s[5]=h*S+f*_+p*U,s[8]=h*v+f*b+p*H,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return n*o*u-n*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*s,f=c*s-o*l,p=n*d+i*h+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=d*g,e[1]=(r*c-u*i)*g,e[2]=(a*i-r*o)*g,e[3]=h*g,e[4]=(u*n-r*l)*g,e[5]=(r*s-a*n)*g,e[6]=f*g,e[7]=(i*l-c*n)*g,e[8]=(o*n-i*s)*g,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(Mu.makeScale(e,n)),this}rotate(e){return this.premultiply(Mu.makeRotation(-e)),this}translate(e,n){return this.premultiply(Mu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mu=new Fe;function ku(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}var By={};function Vu(t){t in By||(By[t]=!0,console.warn(t))}var ky=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vy=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qP(){let t={enabled:!0,workingColorSpace:Fu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ta&&(r.r=zn(r.r),r.g=zn(r.g),r.b=zn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ta&&(r.r=xr(r.r),r.g=xr(r.g),r.b=xr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ju?Uu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Vu("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Vu("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Fu]:{primaries:e,whitePoint:i,transfer:Uu,toXYZ:ky,fromXYZ:Vy,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:i,transfer:Ta,toXYZ:ky,fromXYZ:Vy,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),t}var dn=qP();function zn(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function xr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var _r,Ma=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_r===void 0&&(_r=ku("canvas")),_r.width=e.width,_r.height=e.height;let r=_r.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=_r}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=ku("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=zn(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(zn(n[i]/255)*255):n[i]=zn(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},YP=0,wa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:YP++}),this.uuid=Qu(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(wu(r[o].image)):s.push(wu(r[o]))}else s=wu(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function wu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Ma.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var KP=0,Ru=new Ge,br=class t extends Cs{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Ms,r=Ms,s=Yy,o=Ky,a=Zy,l=jy,c=t.DEFAULT_ANISOTROPY,u=Ju){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:KP++}),this.uuid=Qu(),this.name="",this.source=new wa(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vn(0,0),this.repeat=new vn(1,1),this.center=new vn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ru).x}get height(){return this.source.getSize(Ru).y}get depth(){return this.source.getSize(Ru).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pu:e.x=e.x-Math.floor(e.x);break;case Ms:e.x=e.x<0?0:1;break;case Ou:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pu:e.y=e.y-Math.floor(e.y);break;case Ms:e.y=e.y<0?0:1;break;case Ou:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};br.DEFAULT_IMAGE=null;br.DEFAULT_MAPPING=Zu;br.DEFAULT_ANISOTROPY=1;var Wn=class t{constructor(e,n,i,r,s,o,a,l,c,u,d,h,f,p,g,S){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,u,d,h,f,p,g,S)}set(e,n,i,r,s,o,a,l,c,u,d,h,f,p,g,S){let v=this.elements;return v[0]=e,v[4]=n,v[8]=i,v[12]=r,v[1]=s,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=u,v[10]=d,v[14]=h,v[3]=f,v[7]=p,v[11]=g,v[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,r=1/yr.setFromMatrixColumn(e,0).length(),s=1/yr.setFromMatrixColumn(e,1).length(),o=1/yr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,g=a*d;n[0]=l*u,n[4]=-l*d,n[8]=c,n[1]=f+p*c,n[5]=h-g*c,n[9]=-a*l,n[2]=g-h*c,n[6]=p+f*c,n[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,g=c*d;n[0]=h+g*a,n[4]=p*a-f,n[8]=o*c,n[1]=o*d,n[5]=o*u,n[9]=-a,n[2]=f*a-p,n[6]=g+h*a,n[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,g=c*d;n[0]=h-g*a,n[4]=-o*d,n[8]=p+f*a,n[1]=f+p*a,n[5]=o*u,n[9]=g-h*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,g=a*d;n[0]=l*u,n[4]=p*c-f,n[8]=h*c+g,n[1]=l*d,n[5]=g*c+h,n[9]=f*c-p,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=a*l,g=a*c;n[0]=l*u,n[4]=g-h*d,n[8]=p*d+f,n[1]=d,n[5]=o*u,n[9]=-a*u,n[2]=-c*u,n[6]=f*d+p,n[10]=h-g*d}else if(e.order==="XZY"){let h=o*l,f=o*c,p=a*l,g=a*c;n[0]=l*u,n[4]=-d,n[8]=c*u,n[1]=h*d+g,n[5]=o*u,n[9]=f*d-p,n[2]=p*d-f,n[6]=a*u,n[10]=g*d+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jP,e,ZP)}lookAt(e,n,i){let r=this.elements;return Zt.subVectors(e,n),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),di.crossVectors(i,Zt),di.lengthSq()===0&&(Math.abs(i.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),di.crossVectors(i,Zt)),di.normalize(),Ea.crossVectors(Zt,di),r[0]=di.x,r[4]=Ea.x,r[8]=Zt.x,r[1]=di.y,r[5]=Ea.y,r[9]=Zt.y,r[2]=di.z,r[6]=Ea.z,r[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],p=i[2],g=i[6],S=i[10],v=i[14],M=i[3],_=i[7],b=i[11],w=i[15],U=r[0],H=r[4],$=r[8],F=r[12],R=r[1],I=r[5],m=r[9],E=r[13],O=r[2],z=r[6],P=r[10],A=r[14],D=r[3],C=r[7],se=r[11],Z=r[15];return s[0]=o*U+a*R+l*O+c*D,s[4]=o*H+a*I+l*z+c*C,s[8]=o*$+a*m+l*P+c*se,s[12]=o*F+a*E+l*A+c*Z,s[1]=u*U+d*R+h*O+f*D,s[5]=u*H+d*I+h*z+f*C,s[9]=u*$+d*m+h*P+f*se,s[13]=u*F+d*E+h*A+f*Z,s[2]=p*U+g*R+S*O+v*D,s[6]=p*H+g*I+S*z+v*C,s[10]=p*$+g*m+S*P+v*se,s[14]=p*F+g*E+S*A+v*Z,s[3]=M*U+_*R+b*O+w*D,s[7]=M*H+_*I+b*z+w*C,s[11]=M*$+_*m+b*P+w*se,s[15]=M*F+_*E+b*A+w*Z,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],g=e[7],S=e[11],v=e[15];return p*(+s*l*d-r*c*d-s*a*h+i*c*h+r*a*f-i*l*f)+g*(+n*l*f-n*c*h+s*o*h-r*o*f+r*c*u-s*l*u)+S*(+n*c*d-n*a*f-s*o*d+i*o*f+s*a*u-i*c*u)+v*(-r*a*u-n*l*d+n*a*h+r*o*d-i*o*h+i*l*u)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],g=e[13],S=e[14],v=e[15],M=d*S*c-g*h*c+g*l*f-a*S*f-d*l*v+a*h*v,_=p*h*c-u*S*c-p*l*f+o*S*f+u*l*v-o*h*v,b=u*g*c-p*d*c+p*a*f-o*g*f-u*a*v+o*d*v,w=p*d*l-u*g*l-p*a*h+o*g*h+u*a*S-o*d*S,U=n*M+i*_+r*b+s*w;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/U;return e[0]=M*H,e[1]=(g*h*s-d*S*s-g*r*f+i*S*f+d*r*v-i*h*v)*H,e[2]=(a*S*s-g*l*s+g*r*c-i*S*c-a*r*v+i*l*v)*H,e[3]=(d*l*s-a*h*s-d*r*c+i*h*c+a*r*f-i*l*f)*H,e[4]=_*H,e[5]=(u*S*s-p*h*s+p*r*f-n*S*f-u*r*v+n*h*v)*H,e[6]=(p*l*s-o*S*s-p*r*c+n*S*c+o*r*v-n*l*v)*H,e[7]=(o*h*s-u*l*s+u*r*c-n*h*c-o*r*f+n*l*f)*H,e[8]=b*H,e[9]=(p*d*s-u*g*s-p*i*f+n*g*f+u*i*v-n*d*v)*H,e[10]=(o*g*s-p*a*s+p*i*c-n*g*c-o*i*v+n*a*v)*H,e[11]=(u*a*s-o*d*s-u*i*c+n*d*c+o*i*f-n*a*f)*H,e[12]=w*H,e[13]=(u*g*r-p*d*r+p*i*h-n*g*h-u*i*S+n*d*S)*H,e[14]=(p*a*r-o*g*r-p*i*l+n*g*l+o*i*S-n*a*S)*H,e[15]=(o*d*r-u*a*r+u*i*l-n*d*l-o*i*h+n*a*h)*H,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,u=o+o,d=a+a,h=s*c,f=s*u,p=s*d,g=o*u,S=o*d,v=a*d,M=l*c,_=l*u,b=l*d,w=i.x,U=i.y,H=i.z;return r[0]=(1-(g+v))*w,r[1]=(f+b)*w,r[2]=(p-_)*w,r[3]=0,r[4]=(f-b)*U,r[5]=(1-(h+v))*U,r[6]=(S+M)*U,r[7]=0,r[8]=(p+_)*H,r[9]=(S-M)*H,r[10]=(1-(h+g))*H,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements,s=yr.set(r[0],r[1],r[2]).length(),o=yr.set(r[4],r[5],r[6]).length(),a=yr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],En.copy(this);let c=1/s,u=1/o,d=1/a;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=u,En.elements[5]*=u,En.elements[6]*=u,En.elements[8]*=d,En.elements[9]*=d,En.elements[10]*=d,n.setFromRotationMatrix(En),i.x=s,i.y=o,i.z=a,this}makePerspective(e,n,i,r,s,o,a=ws,l=!1){let c=this.elements,u=2*s/(n-e),d=2*s/(i-r),h=(n+e)/(n-e),f=(i+r)/(i-r),p,g;if(l)p=s/(o-s),g=o*s/(o-s);else if(a===ws)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Bu)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=ws,l=!1){let c=this.elements,u=2/(n-e),d=2/(i-r),h=-(n+e)/(n-e),f=-(i+r)/(i-r),p,g;if(l)p=1/(o-s),g=o/(o-s);else if(a===ws)p=-2/(o-s),g=-(o+s)/(o-s);else if(a===Bu)p=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},yr=new Ge,En=new Wn,jP=new Ge(0,0,0),ZP=new Ge(1,1,1),di=new Ge,Ea=new Ge,Zt=new Ge,Gy=new Wn,Hy=new Wt,Fi=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Gy.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gy,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Hy.setFromEuler(this),this.setFromQuaternion(Hy,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var Ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},JP=0,zy=new Ge,Er=new Wt,Hn=new Wn,va=new Ge,As=new Ge,QP=new Ge,eO=new Wt,Wy=new Ge(1,0,0),$y=new Ge(0,1,0),Xy=new Ge(0,0,1),qy={type:"added"},tO={type:"removed"},vr={type:"childadded",child:null},Cu={type:"childremoved",child:null},Sr=class t extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:JP++}),this.uuid=Qu(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new Ge,n=new Fi,i=new Wt,r=new Ge(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Wn},normalMatrix:{value:new Fe}}),this.matrix=new Wn,this.matrixWorld=new Wn,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Er.setFromAxisAngle(e,n),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,n){return Er.setFromAxisAngle(e,n),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(Wy,e)}rotateY(e){return this.rotateOnAxis($y,e)}rotateZ(e){return this.rotateOnAxis(Xy,e)}translateOnAxis(e,n){return zy.copy(e).applyQuaternion(this.quaternion),this.position.add(zy.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Wy,e)}translateY(e){return this.translateOnAxis($y,e)}translateZ(e){return this.translateOnAxis(Xy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?va.copy(e):va.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(As,va,this.up):Hn.lookAt(va,As,this.up),this.quaternion.setFromRotationMatrix(Hn),r&&(Hn.extractRotation(r.matrixWorld),Er.setFromRotationMatrix(Hn),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qy),vr.child=e,this.dispatchEvent(vr),vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(tO),Cu.child=e,this.dispatchEvent(Cu),Cu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qy),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,e,QP),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,eO,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Sr.DEFAULT_UP=new Ge(0,1,0);Sr.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},xa={h:0,s:0,l:0};function Iu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var Et=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dn.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=dn.workingColorSpace){return this.r=e,this.g=n,this.b=i,dn.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=dn.workingColorSpace){if(e=XP(e,1),n=tt(n,0,1),i=tt(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Iu(o,s,e+1/3),this.g=Iu(o,s,e),this.b=Iu(o,s,e-1/3)}return dn.colorSpaceToWorking(this,r),this}setStyle(e,n=fn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=fn){let i=Jy[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zn(e.r),this.g=zn(e.g),this.b=zn(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return dn.workingToColorSpace(Ct.copy(this),e),Math.round(tt(Ct.r*255,0,255))*65536+Math.round(tt(Ct.g*255,0,255))*256+Math.round(tt(Ct.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=dn.workingColorSpace){dn.workingToColorSpace(Ct.copy(this),n);let i=Ct.r,r=Ct.g,s=Ct.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=dn.workingColorSpace){return dn.workingToColorSpace(Ct.copy(this),n),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=fn){dn.workingToColorSpace(Ct.copy(this),e);let n=Ct.r,i=Ct.g,r=Ct.b;return e!==fn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+n,fi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(fi),e.getHSL(xa);let i=Tu(fi.h,xa.h,n),r=Tu(fi.s,xa.s,n),s=Tu(fi.l,xa.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ct=new Et;Et.NAMES=Jy;function Qy(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function kt(t){let e={};for(let n=0;n<t.length;n++){let i=Qy(t[n]);for(let r in i)e[r]=i[r]}return e}function ba(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function nO(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var Ui=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=n[++i],e<r)break t}o=n.length;break n}if(!(e>=s)){let a=n[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<n[a]?o=a:i=a+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)n[o]=i[s+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ca=class extends Ui{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Du,endingEnd:Du}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nu:s=e,a=2*n-i;break;case Lu:s=r.length-2,a=n+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nu:o=e,l=2*i-n;break;case Lu:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=n}let c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(i-n)/(r-n),g=p*p,S=g*p,v=-h*S+2*h*g-h*p,M=(1+h)*S+(-1.5-2*h)*g+(-.5+h)*p+1,_=(-1-f)*S+(1.5+f)*g+.5*p,b=f*S-f*g;for(let w=0;w!==a;++w)s[w]=v*o[u+w]+M*o[c+w]+_*o[l+w]+b*o[d+w];return s}},Ia=class extends Ui{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-n)/(r-n),d=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*d+o[l+h]*u;return s}},Pa=class extends Ui{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Jt=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ba(n,this.TimeBufferType),this.values=ba(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:ba(e.times,Array),values:ba(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ca(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case Rs:n=this.InterpolantFactoryMethodDiscrete;break;case Aa:n=this.InterpolantFactoryMethodLinear;break;case Sa:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rs;case this.InterpolantFactoryMethodLinear:return Aa;case this.InterpolantFactoryMethodSmooth:return Sa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e}return this}trim(e,n){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>n;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&nO(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Sa,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*i,h=d-i,f=d+i;for(let p=0;p!==i;++p){let g=n[d+p];if(g!==n[h+p]||g!==n[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let f=0;f!==i;++f)n[h+f]=n[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)n[l+c]=n[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=n.slice(0,o*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,r}};Jt.prototype.ValueTypeName="";Jt.prototype.TimeBufferType=Float32Array;Jt.prototype.ValueBufferType=Float32Array;Jt.prototype.DefaultInterpolation=Aa;var hi=class extends Jt{constructor(e,n,i){super(e,n,i)}};hi.prototype.ValueTypeName="bool";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Rs;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends Jt{constructor(e,n,i,r){super(e,n,i,r)}};Oa.prototype.ValueTypeName="color";var Da=class extends Jt{constructor(e,n,i,r){super(e,n,i,r)}};Da.prototype.ValueTypeName="number";var Na=class extends Ui{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(r-n),c=e*a;for(let u=c+a;c!==u;c+=4)Wt.slerpFlat(s,0,o,c-a,o,c,l);return s}},Is=class extends Jt{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}};Is.prototype.ValueTypeName="quaternion";Is.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends Jt{constructor(e,n,i){super(e,n,i)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Rs;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends Jt{constructor(e,n,i,r){super(e,n,i,r)}};La.prototype.ValueTypeName="vector";var Fa=class{constructor(e,n,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},eE=new Fa,Ua=class{constructor(e){this.manager=e!==void 0?e:eE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var ed="\\[\\]\\.:\\/",iO=new RegExp("["+ed+"]","g"),td="[^"+ed+"]",rO="[^"+ed.replace("\\.","")+"]",sO=/((?:WC+[\/:])*)/.source.replace("WC",td),oO=/(WCOD+)?/.source.replace("WCOD",rO),aO=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",td),lO=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",td),cO=new RegExp("^"+sO+oO+aO+lO+"$"),uO=["material","materials","bones","map"],Gu=class{constructor(e,n,i){let r=i||rt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},rt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(iO,"")}static parseTrackName(e){let n=cO.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);uO.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=Gu;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MF=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hu);var dO=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fO=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,hO=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pO=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mO=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gO=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_O=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,yO=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,EO=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,vO=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xO=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bO=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,SO=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,TO=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,AO=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,MO=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,wO=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,RO=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,CO=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,IO=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,PO=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,OO=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,DO=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,NO=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,LO=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,FO=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,UO=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,BO=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kO=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,VO=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,GO="gl_FragColor = linearToOutputTexel( gl_FragColor );",HO=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zO=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,WO=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$O=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,XO=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qO=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,YO=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,KO=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jO=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ZO=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,JO=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,QO=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eD=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tD=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nD=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,iD=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,rD=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sD=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,oD=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,aD=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lD=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,cD=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,uD=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,dD=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fD=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_D=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yD=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ED=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,vD=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xD=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bD=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,SD=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,TD=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,AD=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,MD=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,wD=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RD=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,CD=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ID=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OD=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,DD=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ND=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,LD=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,FD=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,UD=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,BD=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kD=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,VD=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,GD=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,HD=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zD=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,WD=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$D=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,XD=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,qD=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,YD=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,KD=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,jD=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ZD=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,JD=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,QD=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,eN=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tN=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nN=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iN=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,rN=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sN=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,oN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,aN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,cN=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uN=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dN=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hN=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mN=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gN=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,_N=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yN=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,EN=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,vN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xN=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bN=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,SN=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,TN=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,AN=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,MN=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wN=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,RN=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,CN=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,IN=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,PN=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ON=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,DN=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,NN=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,LN=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,FN=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,UN=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,BN=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,kN=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,VN=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,GN=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,HN=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zN=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ke={alphahash_fragment:dO,alphahash_pars_fragment:fO,alphamap_fragment:hO,alphamap_pars_fragment:pO,alphatest_fragment:mO,alphatest_pars_fragment:gO,aomap_fragment:_O,aomap_pars_fragment:yO,batching_pars_vertex:EO,batching_vertex:vO,begin_vertex:xO,beginnormal_vertex:bO,bsdfs:SO,iridescence_fragment:TO,bumpmap_pars_fragment:AO,clipping_planes_fragment:MO,clipping_planes_pars_fragment:wO,clipping_planes_pars_vertex:RO,clipping_planes_vertex:CO,color_fragment:IO,color_pars_fragment:PO,color_pars_vertex:OO,color_vertex:DO,common:NO,cube_uv_reflection_fragment:LO,defaultnormal_vertex:FO,displacementmap_pars_vertex:UO,displacementmap_vertex:BO,emissivemap_fragment:kO,emissivemap_pars_fragment:VO,colorspace_fragment:GO,colorspace_pars_fragment:HO,envmap_fragment:zO,envmap_common_pars_fragment:WO,envmap_pars_fragment:$O,envmap_pars_vertex:XO,envmap_physical_pars_fragment:iD,envmap_vertex:qO,fog_vertex:YO,fog_pars_vertex:KO,fog_fragment:jO,fog_pars_fragment:ZO,gradientmap_pars_fragment:JO,lightmap_pars_fragment:QO,lights_lambert_fragment:eD,lights_lambert_pars_fragment:tD,lights_pars_begin:nD,lights_toon_fragment:rD,lights_toon_pars_fragment:sD,lights_phong_fragment:oD,lights_phong_pars_fragment:aD,lights_physical_fragment:lD,lights_physical_pars_fragment:cD,lights_fragment_begin:uD,lights_fragment_maps:dD,lights_fragment_end:fD,logdepthbuf_fragment:hD,logdepthbuf_pars_fragment:pD,logdepthbuf_pars_vertex:mD,logdepthbuf_vertex:gD,map_fragment:_D,map_pars_fragment:yD,map_particle_fragment:ED,map_particle_pars_fragment:vD,metalnessmap_fragment:xD,metalnessmap_pars_fragment:bD,morphinstance_vertex:SD,morphcolor_vertex:TD,morphnormal_vertex:AD,morphtarget_pars_vertex:MD,morphtarget_vertex:wD,normal_fragment_begin:RD,normal_fragment_maps:CD,normal_pars_fragment:ID,normal_pars_vertex:PD,normal_vertex:OD,normalmap_pars_fragment:DD,clearcoat_normal_fragment_begin:ND,clearcoat_normal_fragment_maps:LD,clearcoat_pars_fragment:FD,iridescence_pars_fragment:UD,opaque_fragment:BD,packing:kD,premultiplied_alpha_fragment:VD,project_vertex:GD,dithering_fragment:HD,dithering_pars_fragment:zD,roughnessmap_fragment:WD,roughnessmap_pars_fragment:$D,shadowmap_pars_fragment:XD,shadowmap_pars_vertex:qD,shadowmap_vertex:YD,shadowmask_pars_fragment:KD,skinbase_vertex:jD,skinning_pars_vertex:ZD,skinning_vertex:JD,skinnormal_vertex:QD,specularmap_fragment:eN,specularmap_pars_fragment:tN,tonemapping_fragment:nN,tonemapping_pars_fragment:iN,transmission_fragment:rN,transmission_pars_fragment:sN,uv_pars_fragment:oN,uv_pars_vertex:aN,uv_vertex:lN,worldpos_vertex:cN,background_vert:uN,background_frag:dN,backgroundCube_vert:fN,backgroundCube_frag:hN,cube_vert:pN,cube_frag:mN,depth_vert:gN,depth_frag:_N,distanceRGBA_vert:yN,distanceRGBA_frag:EN,equirect_vert:vN,equirect_frag:xN,linedashed_vert:bN,linedashed_frag:SN,meshbasic_vert:TN,meshbasic_frag:AN,meshlambert_vert:MN,meshlambert_frag:wN,meshmatcap_vert:RN,meshmatcap_frag:CN,meshnormal_vert:IN,meshnormal_frag:PN,meshphong_vert:ON,meshphong_frag:DN,meshphysical_vert:NN,meshphysical_frag:LN,meshtoon_vert:FN,meshtoon_frag:UN,points_vert:BN,points_frag:kN,shadow_vert:VN,shadow_frag:GN,sprite_vert:HN,sprite_frag:zN},de={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new vn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new vn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},tE={basic:{uniforms:kt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:kt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Et(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:kt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:kt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:kt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Et(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:kt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:kt([de.points,de.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:kt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:kt([de.common,de.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:kt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:kt([de.sprite,de.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:kt([de.common,de.displacementmap,{referencePosition:{value:new Ge},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:kt([de.lights,de.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};tE.physical={uniforms:kt([tE.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new vn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new vn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new vn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var Bi=(1+Math.sqrt(5))/2,Tr=1/Bi,dH=[new Ge(-Bi,Tr,0),new Ge(Bi,Tr,0),new Ge(-Tr,0,Bi),new Ge(Tr,0,Bi),new Ge(0,Bi,-Tr),new Ge(0,Bi,Tr),new Ge(-1,1,-1),new Ge(1,1,-1),new Ge(-1,1,1),new Ge(1,1,1)];var fH=new Float32Array(16),hH=new Float32Array(9),pH=new Float32Array(4);var mH={[zu]:Wu,[$u]:Ku,[qu]:ju,[Xu]:Yu,[Wu]:zu,[Ku]:$u,[ju]:qu,[Yu]:Xu};function Ba(t){let e=Math.PI/180,n=0,i=1,r=2,s=600,o=0,a=1/(s+1);function l(d,h){let f=Math.hypot(d.X,d.Y,d.Z);f!==0&&(h.X=d.X/f,h.Y=d.Y/f,h.Z=d.Z/f)}function c(d,h){let f={X:d.X,Y:d.Y,Z:d.Z},p=[[0,0,0],[0,0,0],[0,0,0]],g=Math.cos(h[n]),S=Math.sin(h[n]),v=Math.cos(h[i]),M=Math.sin(h[i]),_=Math.cos(h[r]),b=Math.sin(h[r]),w=_*g,U=b*g,H=S*_,$=S*b;p[0][0]=_*v,p[0][1]=-v*b,p[0][2]=M,p[1][0]=U+H*M,p[1][1]=w-$*M,p[1][2]=-S*v,p[2][0]=$-w*M,p[2][1]=H+U*M,p[2][2]=v*g,d.X=f.X*p[0][0]+f.Y*p[1][0]+f.Z*p[2][0],d.Y=f.X*p[0][1]+f.Y*p[1][1]+f.Z*p[2][1],d.Z=f.X*p[0][2]+f.Y*p[1][2]+f.Z*p[2][2]}function u(d,h,f){let p=Math.cos(h),g=Math.sin(h),S=Math.cos(f),v=Math.sin(f),M=d.X*S+d.Y*g*v+d.Z*v*p,_=d.Y*p-d.Z*g,b=Math.atan2(_,M)+o/10*e;return b+=2*Math.PI,b>2*Math.PI&&(b-=2*Math.PI),b}this.updateEstimatedAttitude=function(d,h,f,p,g,S){let v=0,M,_=[0,0,0];this.previousTime===!1?M=1:M=f-this.previousTime;let b=M*g;this.previousTime=f;for(let U=0;U<3;U++)_[U]=d[U]*b,v+=h[U]*h[U];v=v*100/(p*p),c(this.estimateGyro,_),72<v&&v<133&&(this.estimateGyro.X=(this.estimateGyro.X*s+h[0])*a,this.estimateGyro.Y=(this.estimateGyro.Y*s+h[1])*a,this.estimateGyro.Z=(this.estimateGyro.Z*s+h[2])*a);let w={roll:Math.atan2(this.estimateGyro.Y,this.estimateGyro.Z),pitch:Math.atan2(-this.estimateGyro.X,Math.sqrt(this.estimateGyro.Y*this.estimateGyro.Y+this.estimateGyro.Z*this.estimateGyro.Z))};return c(this.EstN,_),l(this.EstN,this.EstN),w.heading=u(this.EstN,w.roll,w.pitch),w},t?this.copyStateFrom(t):this.reset()}Ba.prototype.reset=function(){this.estimateGyro={X:0,Y:0,Z:0},this.EstN={X:1,Y:0,Z:0},this.estimateMag={X:0,Y:0,Z:0},this.previousTime=!1};Ba.prototype.copyStateFrom=function(t){this.estimateGyro={X:t.estimateGyro.X,Y:t.estimateGyro.Y,Z:t.estimateGyro.Z},this.estimateMag={X:t.estimateMag.X,Y:t.estimateMag.Y,Z:t.estimateMag.Z},this.EstN={X:t.EstN.X,Y:t.EstN.Y,Z:t.EstN.Z},this.previousTime=t.previousTime};var mi=Math.PI/180,ka=t=>typeof t=="number"&&Number.isFinite(t);function Va(t,e=0){return{qx:t.x,qy:t.y,qz:t.z,qw:t.w,attitudeSegment:e}}function nd(t){if(t.length!==3||!t.every(ka))return null;let e=t.map(i=>i/32767),n=e.reduce((i,r)=>i+r*r,0);return n>1.001?null:new Wt(...e,Math.sqrt(Math.max(0,1-n))).normalize()}function WN(t,e,n){return new Wt().setFromEuler(new Fi(t*mi,e*mi,-n*mi,"ZYX"))}var Ps=class{constructor(e=!1){this.useAccelerometer=e,this.segment=0,this.reset(!1)}reset(e=!0){this.q=new Wt,this.imu=new Ba,this.previous=null,this.initialized=!1,this.needsReset=!1,e&&this.segment++}invalidate(){this.needsReset=!0}update(e,n,i){if(!ka(e)||!n.every(ka))return this.invalidate(),null;if(this.previous!==null&&e<=this.previous.t)return null;(this.needsReset||this.previous&&e-this.previous.t>.1)&&this.reset();let r;if(this.useAccelerometer){if(!i?.every(ka))return this.invalidate(),null;if(!this.initialized){let o=Math.hypot(...i);if(o<.85||o>1.15)return null;this.imu.estimateGyro={X:i[0],Y:i[1],Z:i[2]},this.initialized=!0}let s=this.imu.updateEstimatedAttitude(n,i,e*1e6,1,mi/1e6);r=WN(s.roll/mi,s.pitch/mi,s.heading/mi)}else{if(this.previous){let s=e-this.previous.t,o=new Ge(...n.map((l,c)=>(l+this.previous.gyro[c])*.5*mi*s)),a=o.length();a>0&&this.q.multiply(new Wt().setFromAxisAngle(o.divideScalar(a),a)).normalize()}r=this.q.clone()}return this.previous={t:e,gyro:[...n]},Va(r,this.segment)}};var sE=Sn(iE(),1),bn=1024,$N=128,rE=new sE.default(bn),XN=Number.isFinite,Ga=t=>typeof t=="number"&&XN(t),gi=t=>t.reduce((e,n)=>e+n,0)/t.length,Os=t=>Math.sqrt(gi(t.map(e=>e*e))),xn=t=>Ga(t)?Number(t.toPrecision(7)):null,oE=Array.from({length:bn},(t,e)=>.5-.5*Math.cos(2*Math.PI*e/(bn-1))),qN=oE.reduce((t,e)=>t+e*e,0);var Ha=Object.fromEntries(["P","I","D","F"].flatMap(t=>[0,1,2].map(e=>[`${t.toLowerCase()}${e}`,[`axis${t}[${e}]`]])).concat([0,1,2].map(t=>[`raw${t}`,[`gyroUnfilt[${t}]`]]))),YN=/^(?:rollPID|pitchPID|yawPID|pid.*|d_min.*|d_max.*|feedforward.*|ff_.*|gyro.*|dterm.*|dyn_notch.*|rpm_filter.*|motor_poles|dshot_bidir|debug_mode|looptime|blackbox.*|simplified.*|tpa.*|iterm.*|anti_gravity.*)$/;function aE(t){let e=[];for(let n of t.split(/\r?\n/)){let i=/^H ([a-zA-Z0-9_.]+):\s*([^\r\n]*)$/.exec(n);i&&YN.test(i[1])&&e.length<180&&e.push([i[1],i[2].trim().slice(0,200)])}return Object.fromEntries(e)}function id(t,e){if(t.length!==bn||!t.every(Ga)||e<500)return null;let n=gi(t),i=t.map((s,o)=>(s-n)*oE[o]),r=rE.createComplexArray();return rE.realTransform(r,i),Array.from({length:$N},(s,o)=>{let a=0;for(let l=1+o*4;l<=4+o*4;l++)a+=(r[2*l]**2+r[2*l+1]**2)*(l===bn/2?1:2)/(e*qN);return xn(a/4)})}function Ar(t,e){let n=t.map(i=>i[e]);return n.every(Ga)?n:null}function KN(t,e,n){if(!t||!e||n<500)return null;let i=gi(t);if(Os(t.map(u=>u-i))<30)return null;let s=Math.max(1,Math.floor(bn/128)),o=Math.min(Math.round(.06*n),bn/4),a=Math.max(1,Math.round(.002*n)),l={correlation:-1,ms:0},c=-1;for(let u=0;u<=o;u+=a){let d=[],h=[];for(let _=0;_<bn-o;_+=s)d.push(t[_]),h.push(e[_+u]);let f=gi(d),p=gi(h),g=0,S=0,v=0;for(let _=0;_<d.length;_++)g+=(d[_]-f)*(h[_]-p),S+=(d[_]-f)**2,v+=(h[_]-p)**2;let M=g/Math.sqrt(S*v);u===0&&(c=M),M>l.correlation&&(l={correlation:M,ms:u/n*1e3})}return l.ms>0&&l.correlation-c<.02?null:l.correlation>=.7&&l.ms<o/n*1e3-2?{ms:xn(l.ms),correlation:xn(l.correlation)}:null}var Ds=class{constructor({source:e="bbl",config:n={}}={}){this.source=e,this.config=n,this.rows=[],this.windows=[],this.seen=0,this.discarded=0,this.capped=!1}invalidate(){this.discarded+=this.rows.length,this.rows=[]}push(e){if(this.seen++,this.windows.length>=2048){this.capped=!0,this.discarded++;return}if(this.rows.push(e),this.rows.length!==bn)return;let n=this.rows;this.rows=[];let i=n[0].t,r=n.at(-1).t,s=(r-i)/(bn-1),o=1/s;if(!(o>=10&&o<=32e3)||n.slice(1).some((d,h)=>Math.abs((d.t-n[h].t)/s-1)>.05)){this.discarded+=bn;return}let a=Ar(n,"throttle"),l=n.map(d=>[0,1,2,3].map(h=>d[`m${h}`])),c=l.every(d=>d.every(Ga))?gi(l.map(d=>Math.max(...d)>=95?100:0)):null,u=[0,1,2].map(d=>{let h=Ar(n,["roll","pitch","yaw"][d]),f=Ar(n,["gx","gy","gz"][d]),p=Ar(n,`raw${d}`),g=Ar(n,`d${d}`),S=h&&f?h.map((_,b)=>_-f[b]):null,v=["p","i","d","f"].map(_=>{let b=Ar(n,`${_}${d}`);return b?xn(Os(b)):null}),M=h&&Math.max(...h.map(Math.abs))<30;return{error:S?xn(Os(S)):null,bias:M&&S?xn(gi(S)):null,command:h?xn(Os(h)):null,gyro:f?xn(Os(f)):null,terms:v,lag:KN(h,f,o),filtered:id(f||[],o),raw:id(p||[],o),d:id(g||[],o)}});this.windows.push({start:i,end:r,fs:xn(o),throttle:a?xn(gi(a)):null,saturation:xn(c),axes:u})}finish(){return this.invalidate(),{version:1,source:this.source,config:this.config,seen:this.seen,discarded:this.discarded,capped:this.capped,windows:this.windows}}};var rd=["throttle","roll","pitch","yaw","gx","gy","gz","m0","m1","m2","m3","voltage","current","ax","ay","az","qx","qy","qz","qw","attitudeSegment"],hn=t=>typeof t=="number"&&Number.isFinite(t),za=(t,e,n)=>Math.max(e,Math.min(n,t));var Wa=new TextEncoder().encode("H Product:Blackbox flight data recorder"),lE={t:["time (us)","time","time (s)","time (ms)","timestamp","t"],throttle:["throttle","setpoint[3]","rcCommand[3]"],roll:["setpoint[0]","roll"],pitch:["setpoint[1]","pitch"],yaw:["setpoint[2]","yaw"],gx:["gyroADC[0]","gyro[0]","gx"],gy:["gyroADC[1]","gyro[1]","gy"],gz:["gyroADC[2]","gyro[2]","gz"],m0:["motor[0]","m0"],m1:["motor[1]","m1"],m2:["motor[2]","m2"],m3:["motor[3]","m3"],voltage:["voltage","vbatLatest"],current:["current","amperageLatest"],ax:["accSmooth[0]","ax"],ay:["accSmooth[1]","ay"],az:["accSmooth[2]","az"],qx:["imuQuaternion[0]"],qy:["imuQuaternion[1]"],qz:["imuQuaternion[2]"]};function od(t){let e=t.replace(/^\uFEFF/,"").split(/\r?\n/),n=-1;for(let l=0;l<Math.min(e.length,1e3);l++){let c=$a.default.parse(e[l],{skipEmptyLines:!0}).data[0]||[];if(c.some(u=>lE.t.some(d=>d.toLowerCase()===u.trim().toLowerCase()))&&c.length>=2){n=l;break}}if(n<0)throw Error("Intestazione CSV non trovata. Serve una colonna time, time (us), time (ms), time (s), timestamp o t.");let i=e.slice(n).join(`
`),s=$a.default.parse(i,{preview:6,skipEmptyLines:"greedy"}).data[0].map(l=>l.trim());if(new Set(s).size!==s.length)throw Error("Il CSV contiene intestazioni duplicate.");let o={};for(let[l,c]of Object.entries({...lE,...Ha}))o[l]=s.findIndex(u=>c.some(d=>d.toLowerCase()===u.toLowerCase()));let a=s[o.t];return{headers:s,mapping:o,start:n,timeUnit:a?.includes("(s)")||a==="t"?"s":a?.includes("(ms)")?"ms":"us",throttleUnit:s[o.throttle]==="rcCommand[3]"?"rc":s[o.throttle]==="setpoint[3]"?"milli":"pct",csv:i}}function cE(t,e,n,i){if(t.length<2)throw Error("Il log non contiene abbastanza campioni validi.");let r=rd.filter(s=>t.some(o=>hn(o[s])));if(!r.length)throw Error("Nessun canale telemetrico riconosciuto.");return{name:e.replace(/\.[^.]+$/,""),officialTime:null,battery:"",setup:"",notes:"",source:e,firmware:n,demo:!1,samples:t,trim:[0,t.at(-1).t],offset:0,warnings:i,channels:r}}function uE(t,e,n){let{csv:i}=od(t),r=[],s=[],o=null,a=-1/0,l=0,c=0,u=0,d=-1/0,{mapping:h,timeUnit:f,throttleUnit:p,motorMin:g,motorMax:S,voltageDiv:v,currentDiv:M,gyroMultiplier:_}=e,b=e.accDiv??1,w=["qx","qy","qz"].every(m=>h[m]>=0),U=["ax","ay","az"].every(m=>h[m]>=0),H=new Ps(U),$=new Ds({source:"csv"});if(!hn(b)||b<=0)throw Error("Scala accelerometro non valida.");if(h.t<0||!["s","ms","us"].includes(f))throw Error("Seleziona una colonna e una unita per il tempo.");if(![g,S,v,M,_].every(hn)||S<=g||v<=0||M<=0||_<=0)throw Error("Scale dei canali non valide.");let F,R=$a.default.parse(i,{skipEmptyLines:"greedy",step(m,E){if(!l++)return;if(l>2e6){F="CSV troppo grande: massimo 2 milioni di righe.",E.abort();return}if(m.errors.length){c++,H.invalidate(),$.invalidate();return}let O=m.data,z=Q=>{let oe=O[h[Q]];return oe===void 0||oe.trim()===""?null:Number(oe.trim().replace(",","."))},P=z("t"),A=P/(f==="us"?1e6:f==="ms"?1e3:1);if(!hn(P)||A<0){c++,$.invalidate();return}o===null&&(o=A);let D=A-o;if(D<0||D<=a){c++,$.invalidate();return}if(D>86400){F="Il tempo supera 24 ore. Controlla la scala temporale.",E.abort();return}a=D;let C={t:D};for(let Q of rd){let oe=z(Q);C[Q]=hn(oe)?oe:null}C.throttle!==null&&(C.throttle=p==="rc"?(C.throttle-1e3)/10:p==="milli"?C.throttle/10:C.throttle),C.throttle!==null&&(C.throttle<0||C.throttle>100)&&(C.throttle=null,c++);for(let Q of["gx","gy","gz"])C[Q]!==null&&(C[Q]*=_);for(let Q of["ax","ay","az"])C[Q]!==null&&(C[Q]/=b);let se;if(w){let Q=nd([z("qx"),z("qy"),z("qz")]);se=Q?Va(Q):null}else se=H.update(D,[C.gx,C.gy,C.gz],[C.ax,C.ay,C.az]);for(let Q of["qx","qy","qz","qw","attitudeSegment"])C[Q]=se?.[Q]??null;for(let Q of["m0","m1","m2","m3"])C[Q]!==null&&(C[Q]=za((C[Q]-g)/(S-g)*100,0,100));C.voltage!==null&&(C.voltage/=v),C.current!==null&&(C.current/=M);let Z={};for(let Q of Object.keys(Ha)){let oe=z(Q);Z[Q]=hn(oe)?oe*(Q.startsWith("raw")?_:1):null}if($.push({...C,...Z}),D-d<.005-1e-8){u++;return}d=D,r.push(C)}});if(F)throw Error(F);c&&s.push(`${c} righe o valori non validi esclusi.`),u&&s.push("Campioni limitati a 200 Hz. Picchi piu brevi possono non essere rappresentati.");let I=cE(r,n,"CSV / scale confermate",s);return I.attitudeSource=w?"recorded":U?"estimated":"relative",I.tuning=$.finish(),I}function dE(t,e,n){let i=new Uint8Array(t),r=[];e:for(let a=0;a<=i.length-Wa.length;a++)if(i[a]===72){for(let l=1;l<Wa.length;l++)if(i[a+l]!==Wa[l])continue e;r.push(a),a+=Wa.length-1}if(!r.length)throw Error("Intestazione Blackbox non trovata. Importa un BBL/BFL originale o il CSV decodificato.");if(r.length>100)throw Error("Il file contiene oltre 100 voli. Dividilo prima di importarlo.");let s=[],o=[];for(let a=0;a<r.length;a++)try{let l=new pt(i),c=r[a+1]??i.length;l.parseHeader(r[a],c);let u=l.sysConfig,d=l.frameDefs.I.nameToIndex;if(u.firmwareType!==ct||!sd.default.gte(u.firmwareVersion,"3.1.0"))throw Error("Firmware non supportato direttamente: esporta un CSV e conferma le scale.");let h=[],f=[],p=new TextDecoder().decode(i.subarray(r[a],Math.min(c,r[a]+2e4))),g=u.blackbox_high_resolution>0?10:1,S=/H gyro(?:\.scale|_scale):/.test(p),v=u.gyroScale*1e6/(Math.PI/180)/g,M=new Ds({source:"bbl",config:aE(p)}),_=null,b=-1/0,w=0,U=0,H=-1/0,$=[0,1,2].every(P=>d[`imuQuaternion[${P}]`]!==void 0),F=[0,1,2].every(P=>d[`accSmooth[${P}]`]!==void 0)&&hn(u.acc_1G)&&u.acc_1G>0&&/H acc_1G:/.test(p),R=new Ps(F),I=u.motorOutput?.[0],m=u.motorOutput?.[1],E=hn(I)&&hn(m)&&m>I;l.onFrameReady=(P,A,D)=>{if(D!=="I"&&D!=="P")return;if(!P){U++,R.invalidate(),M.invalidate();return}let C=le=>{let be=A[d[le]];return hn(be)?be:null},se=C("time");if(se===null){M.invalidate();return}_===null&&(_=se);let Z=(se-_)/1e6;if(Z<0||Z>86400||Z<=H){U++,M.invalidate();return}H=Z;let Q=[0,1,2].map(le=>F&&C(`accSmooth[${le}]`)!==null?C(`accSmooth[${le}]`)/u.acc_1G:null),oe;if($){let le=nd([0,1,2].map(be=>C(`imuQuaternion[${be}]`)));oe=le?Va(le):null}else oe=R.update(Z,[0,1,2].map(le=>S&&C(`gyroADC[${le}]`)!==null?C(`gyroADC[${le}]`)*v:null),Q);let we={t:Z},ae=C("setpoint[3]");we.throttle=ae!==null?ae/10:C("rcCommand[3]")!==null?(C("rcCommand[3]")/g-1e3)/10:null,we.throttle!==null&&(we.throttle=za(we.throttle,0,100));for(let le=0;le<3;le++){let be=C(`setpoint[${le}]`);we[["roll","pitch","yaw"][le]]=be===null?null:be/g;let Pe=C(`gyroADC[${le}]`);we[["gx","gy","gz"][le]]=Pe!==null&&S?Pe*v:null}for(let le=0;le<3;le++)we[["ax","ay","az"][le]]=Q[le];for(let le of["qx","qy","qz","qw","attitudeSegment"])we[le]=oe?.[le]??null;for(let le=0;le<4;le++){let be=C(`motor[${le}]`);we[`m${le}`]=be!==null&&E?za((be-I)/(m-I)*100,0,100):null}let me=C("vbatLatest"),st=C("amperageLatest");we.voltage=me===null?null:me/(sd.default.gte(u.firmwareVersion,"4.0.0")?100:10),we.current=st===null?null:st/100;let Me={};for(let[le,be]of Object.entries(Ha)){let Pe=C(be[0]);Me[le]=Pe!==null&&(!le.startsWith("raw")||S)?Pe*(le.startsWith("raw")?v:1):null}if(M.push({...we,...Me}),Z-b<.005-1e-8){w++;return}if(b=Z,h.length>=3e5)throw Error("Volo troppo lungo: massimo 300.000 campioni conservati.");h.push(we)},l.parseLogData(!1),w&&f.push("Campioni limitati a 200 Hz. Picchi piu brevi possono non essere rappresentati.");let O=l.stats.totalCorruptFrames||U;O&&f.push(`${O} frame corrotti o non validi rilevati.`),S||f.push("Scala gyro assente: risposta gyro non disponibile."),E||f.push("Scala motori assente: percentuali motori non disponibili."),d["setpoint[0]"]===void 0&&f.push("Setpoint non registrato: tracking non disponibile.");let z=cE(h,r.length>1?`${e} / volo ${a+1}`:e,`Betaflight ${u.firmwareVersion}`,f);z.attitudeSource=$?"recorded":F?"estimated":"relative",z.tuning=M.finish(),r.length>1&&(z.name=e.replace(/\.[^.]+$/,"")+" / volo "+(a+1)),n?.(z,i.subarray(r[a],c)),s.push(z)}catch(l){o.push(`Volo ${a+1}: ${l.message||l}`)}if(!s.length)throw Error(o.join(`
`));return{heats:s,errors:o}}var Oe=(t,e,n,i={})=>({id:t,label:e,keys:n,...i}),JH=[{id:"sliders",tab:"pid",title:"Regolazione semplificata",fields:[Oe("mode","Modalita PID",["simplified_pids_mode"],{kind:"mode"}),...[["damp","Damping / D","simplified_d_gain"],["tracking","Tracking / P & I","simplified_pi_gain"],["response","Stick Response / FF","simplified_feedforward_gain"],["dynamic","Dynamic Damping","simplified_dmax_gain","simplified_d_max_gain","simplified_dmin_ratio"],["drift","Drift - Wobble / I","simplified_i_gain"],["pitchd","Pitch Damping","simplified_pitch_d_gain"],["pitchpi","Pitch Tracking","simplified_pitch_pi_gain"],["master","Master Multiplier","simplified_master_multiplier"]].map(([t,e,...n])=>Oe(t,e,n,{kind:"multiplier"}))]},{id:"ff",tab:"pid",title:"Feedforward",fields:[Oe("jitter","Jitter Reduction",["feedforward_jitter_factor","ff_jitter_factor"]),Oe("smooth","Smoothness",["feedforward_smooth_factor","ff_smooth_factor"]),Oe("average","Averaging",["feedforward_averaging","ff_averaging"]),Oe("boost","Boost",["feedforward_boost","ff_boost"]),Oe("limit","Max Rate Limit",["feedforward_max_rate_limit","ff_max_rate_limit"]),Oe("transition","Transition",["feedforward_transition","ff_transition"])]},{id:"controller",tab:"pid",title:"Controllo PID",fields:[Oe("relax","I Term Relax",["iterm_relax"]),Oe("relax-type","I Term Relax Type",["iterm_relax_type"]),Oe("relax-cutoff","I Term Relax Cutoff",["iterm_relax_cutoff"],{unit:"Hz"}),Oe("gravity","Anti Gravity Gain",["anti_gravity_gain"]),Oe("d-gain","Dynamic D Gain",["d_max_gain","d_min_gain"]),Oe("d-advance","Dynamic D Advance",["d_max_advance","d_min_advance"]),Oe("tpa-rate","TPA Rate",["tpa_rate"]),Oe("tpa-break","TPA Breakpoint",["tpa_breakpoint"])]},{id:"gyro",tab:"filters",title:"Gyro Lowpass Filters",fields:[Oe("gyro-slider","Gyro Filter Multiplier",["simplified_gyro_filter_multiplier"],{kind:"multiplier",advice:"noise"}),Oe("gyro-type","Lowpass 1 Type",["gyro_lpf1_type","gyro_lowpass_type","gyro_soft_type"],{kind:"filter"}),Oe("gyro-static","Lowpass 1 Static",["gyro_lpf1_static_hz","gyro_lowpass_hz","gyro_lowpass"],{unit:"Hz"}),Oe("gyro-min","Lowpass 1 Dynamic Min",["gyro_lpf1_dyn_hz","gyro_lowpass_dyn_hz"],{index:0,unit:"Hz",advice:"noise"}),Oe("gyro-max","Lowpass 1 Dynamic Max",["gyro_lpf1_dyn_hz","gyro_lowpass_dyn_hz"],{index:1,unit:"Hz",advice:"noise"}),Oe("gyro2-type","Lowpass 2 Type",["gyro_lpf2_type","gyro_lowpass2_type","gyro_soft2_type"],{kind:"filter"}),Oe("gyro2","Lowpass 2 Static",["gyro_lpf2_static_hz","gyro_lowpass2_hz"],{unit:"Hz"})]},{id:"dterm",tab:"filters",title:"D Term Lowpass Filters",fields:[Oe("d-slider","D Term Filter Multiplier",["simplified_dterm_filter_multiplier"],{kind:"multiplier",advice:"d-noise"}),Oe("d-type","Lowpass 1 Type",["dterm_lpf1_type","dterm_filter_type"],{kind:"filter"}),Oe("d-static","Lowpass 1 Static",["dterm_lpf1_static_hz","dterm_lowpass_hz","dterm_lpf_hz"],{unit:"Hz"}),Oe("d-min","Lowpass 1 Dynamic Min",["dterm_lpf1_dyn_hz","dterm_lowpass_dyn_hz","dterm_lpf_dyn_hz"],{index:0,unit:"Hz",advice:"d-noise"}),Oe("d-max","Lowpass 1 Dynamic Max",["dterm_lpf1_dyn_hz","dterm_lowpass_dyn_hz","dterm_lpf_dyn_hz"],{index:1,unit:"Hz",advice:"d-noise"}),Oe("d2-type","Lowpass 2 Type",["dterm_lpf2_type","dterm_filter2_type"],{kind:"filter"}),Oe("d2","Lowpass 2 Static",["dterm_lpf2_static_hz","dterm_lowpass2_hz","dterm_lpf2_hz"],{unit:"Hz"})]},{id:"rpm",tab:"filters",title:"Gyro RPM Filter",fields:[Oe("rpm-harmonics","Harmonics",["rpm_filter_harmonics","gyro_rpm_notch_harmonics"]),Oe("rpm-min","Min Frequency",["rpm_filter_min_hz","gyro_rpm_notch_min"],{unit:"Hz"}),Oe("rpm-q","Q Factor",["rpm_filter_q","gyro_rpm_notch_q"]),Oe("rpm-fade","Fade Range",["rpm_filter_fade_range_hz"],{unit:"Hz"})]},{id:"notch",tab:"filters",title:"Dynamic Notch Filter",fields:[Oe("notch-count","Notch Count",["dyn_notch_count"]),Oe("notch-q","Q Factor",["dyn_notch_q"]),Oe("notch-min","Min Frequency",["dyn_notch_min_hz"],{unit:"Hz"}),Oe("notch-max","Max Frequency",["dyn_notch_max_hz"],{unit:"Hz"})]},{id:"other",tab:"filters",title:"Notch e filtro Yaw",fields:[Oe("notch-d","D Term Notch Center",["dterm_notch_hz"],{unit:"Hz"}),Oe("notch-d-cutoff","D Term Notch Cutoff",["dterm_notch_cutoff"],{unit:"Hz"}),Oe("yaw-lpf","Yaw Lowpass",["yaw_lowpass_hz","yaw_lpf_hz"],{unit:"Hz"})]}];async function ad(t,e){let n=async r=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",r)),s=>s.toString(16).padStart(2,"0")).join(""),i=await n(t);return e?n(new TextEncoder().encode(i+JSON.stringify(e))):i}self.onmessage=async t=>{let{file:e,mode:n,options:i}=t.data;try{if(e.size>64*1024*1024)throw Error("File troppo grande: massimo 64 MB.");if(n==="inspect"){let{csv:r,...s}=od(await e.text());self.postMessage({ok:!0,result:s})}else if(n==="csv"){let r=uE(await e.text(),i,e.name);r.fingerprint=await ad(await e.arrayBuffer(),i),self.postMessage({ok:!0,result:{heats:[r],errors:[]}})}else{let r=[],s=dE(await e.arrayBuffer(),e.name,(o,a)=>r.push([o,a]));for(let[o,a]of r)o.fingerprint=await ad(a);self.postMessage({ok:!0,result:s})}}catch(r){self.postMessage({ok:!1,error:String(r.message||r)})}};})();
/*! For license information please see import-worker.js.LEGAL.txt */
