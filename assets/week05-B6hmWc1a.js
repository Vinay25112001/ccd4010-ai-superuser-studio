import{n as e,r as t}from"./DataGrid-DaO_HrJn.js";import{A as n,B as r,D as i,E as a,F as o,G as ee,H as te,I as s,J as ne,L as re,M as c,N as ie,O as l,P as ae,Q as oe,S as se,T as ce,V as u,W as le,Z as ue,_ as d,a as de,at as fe,b as f,d as pe,et as me,f as p,g as he,h as ge,i as m,it as _e,j as ve,k as h,l as g,lt as ye,m as be,n as xe,nt as Se,o as Ce,p as we,s as Te,t as Ee,tt as De,u as _,v,w as Oe,x as ke,y as Ae}from"./key-XJYR9CW5.js";import{$ as je,A as Me,D as Ne,F as Pe,G as Fe,H as Ie,J as Le,L as Re,M as ze,P as Be,R as Ve,S as He,U as Ue,V as We,W as Ge,X as Ke,Z as qe,_ as Je,a as Ye,d as Xe,g as Ze,h as Qe,m as $e,n as et,o as tt,q as nt,r as rt,t as it,u as at,v as ot,w as st,z as ct}from"./repeatable-CK_YBEy2.js";var y={record:`Each record is located on a separate line, delimited by a line break (CRLF).`,fields:`Within the header and each record, there may be one or more fields, separated by commas.`,enclose:`Fields containing line breaks (CRLF), double quotes, and commas should be enclosed in double-quotes.`,escape:`If double-quotes are used to enclose fields, then a double-quote appearing inside a field must be escaped by preceding it with another double quote.`,spaces:`Spaces are considered part of a field and should not be ignored.`,variable:`Each variable is a column; each column is a variable.`,observation:`Each observation is a row; each row is an observation.`,jsonTypes:`JSON can represent four primitive types (strings, numbers, booleans, and null) and two structured types (objects and arrays).`,string:`A string begins and ends with quotation marks.`,leadingZeros:`Leading zeros are not allowed.`,excelOpens:`When Excel opens a .csv file, it uses the current default data format settings to interpret how to import each column of data`,excelExample:`For example, the format of a data column in the .csv file may be MDY, but Excel's default data format is YMD`,excelZeros:`you want to convert a column of numbers that contains leading zeros to text so you can preserve the leading zeros`,wizardDate:`If you select Date, select a date format in the Date box.`,categorical:`A categorical variable takes on a limited, and usually fixed, number of possible values`,primaryKey:`A primary key constraint indicates that a column, or group of columns, can be used as a unique identifier for rows in the table.`,unique:`This requires that the values be both unique and not null.`,foreignKey:`A foreign key constraint specifies that the values in a column (or a group of columns) must match the values appearing in some row of another table.`,joinQueries:`Queries that access multiple tables (or multiple instances of the same table) at one time are called join queries.`,innerJoin:`For each row R1 of T1, the joined table has a row for each row in T2 that satisfies the join condition with R1.`,outerJoin:`Then, for each row in T1 that does not satisfy the join condition with any row in T2, a joined row is added with null values in columns of T2.`,identifiers:`Use consistent subject identifiers.`},lt=[`no`,`one`,`two`,`three`,`four`,`five`,`six`,`seven`,`eight`,`nine`,`ten`,`eleven`,`twelve`],ut=e=>lt[e]??String(e),b=e=>e.length<=1?e.join(``):e.slice(0,-1).join(`, `)+` and `+e[e.length-1],dt=e=>"`"+e+"`",ft=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],pt=e=>Number(e.slice(8,10))+` `+ft[Number(e.slice(5,7))-1]+` `+e.slice(0,4),x=(e,t)=>p.rows.find(t=>t.from===e).cells[t],mt=p.rows.length,ht=c.length,gt=p.rows.flatMap(e=>Object.values(e.cells)).filter(e=>ye(e)!==e).length,_t=`Records Handling, Level 2`,vt=`Kai "KK" Kapok`,yt=ye(_t),bt=ye(vt),xt=[`K08250`,`Logan Larch`,_t,`1.5`,`18/06/2026`,`Complete`,``,`TRUE`].join(`,`).split(`,`).length,St=p.rows.flatMap(e=>c.filter(n=>t(e.cells[n])).map(n=>({raw:e.from,field:n,value:e.cells[n],note:t(e.cells[n])}))),Ct=x(42,`member_id`),wt=p.rows.find(e=>e.from!==42&&e.cells.member_id===Ct.trim()).from,Tt=p.rows.filter(e=>e.cells.name===x(1,`name`)).map(e=>e.from),Et=e=>h.find(t=>t.field===e).rule.type,Dt=c.map(e=>({field:e,csv:x(9,e),json:nt(x(9,e),Et(e)),guess:Ke(Fe(x(9,e)))})),Ot=e=>Dt.find(t=>t.field===e).json,kt=e=>{let t=h.find(t=>t.field===e).rule;return t.min+` to `+t.max},At=x(9,`completed_on`),jt=Fe(At),Mt=`01385`,Nt=Fe(Mt),Pt=e=>`allowed`in e.rule&&e.rule.allowed?`Categorical`:e.rule.type===`number`?`Numeric`:e.rule.type===`boolean`?`Boolean`:e.rule.type===`date`?`Date`:`Text`,Ft=h.map(e=>({field:e.field,kind:Pt(e),written:e.written})),It=e=>new Set(p.rows.map(t=>t.cells[e]).filter(e=>e!==``)),Lt=e=>h.find(t=>t.field===e).rule.allowed??[],Rt=It(`course`).size,zt=It(`status`).size,Bt=[...It(`online`)],Vt=p.rows.filter(e=>e.cells.completed_on!==``).length,S=m.filter(e=>e.afterExport),Ht=m.find(e=>e.raw===9),[Ut,Wt,Gt]=xe,Kt=Ae,qt=g.rows.length,Jt=new Set(g.rows.map(e=>e.cells.member_id)).size,Yt=Ut.result.matched[0].left,Xt=Wt.droppedRaw.filter(e=>x(e,`member_id`)===``),Zt=Wt.droppedRaw.filter(e=>de.includes(x(e,`member_id`).trim().toUpperCase())),Qt=Wt.droppedRaw.filter(e=>!Xt.includes(e)&&!Zt.includes(e)),$t=e=>g.rows.find(t=>qe(t.cells.member_id,[`hyphen`],5)===e).cells.name,en=Gt.rosterOnly.map(e=>({id:e,name:$t(e)})),C=xe.map(e=>({id:e.id,rows:e.rows,kept:e.rows-e.dropped,dropped:e.dropped})),tn=g.rows.find(e=>e.cells.name===x(9,`name`)).cells.member_id,nn=p.rows.filter(e=>e.cells.name===x(9,`name`)&&e.cells.member_id!==x(9,`member_id`)).map(e=>e.from),rn=ie.replace(/[^#]/g,``).length,an=Ue(p,g,`member_id`,rn),on=Ge(an),sn=Ie(an,p,`member_id`),cn=Object.fromEntries(Re.map(e=>[e,p.rows.filter(t=>qe(t.cells.member_id,[e],rn)!==t.cells.member_id).map(e=>e.from)])),ln=Object.fromEntries(Re.map(e=>[e,g.rows.filter(t=>qe(t.cells.member_id,[e],rn)!==t.cells.member_id).length])),un=[...Re],dn=je(p,g,`member_id`,un,[],rn),fn=Object.fromEntries(Re.map(e=>[e,je(p,g,`member_id`,[e],[`hyphen`],rn).dropped.length])),pn=je(p,g,`member_id`,un,[`hyphen`],rn),mn=[{field:`member_id`,dictionary:`text`},{field:`completed_on`,dictionary:`date-dmy`},{field:`online`,dictionary:`boolean`}],hn=mn.map(e=>Le(p,e.field,`guess`,e.dictionary,n)),gn=hn[1],_n=hn[2],vn=_n.values.find(e=>e.value===`0`),yn={id:`5.1`,week:5,title:`Data as system input`,mlos:[`5.1`],question:`What does a model need from your data before it can help, and how do you get there without exposing anything?`,segments:[{id:`a`,title:`Records and fields`,minutes:7,blocks:[{t:`callout`,tone:`info`,title:`Invented data`,text:[ve,`This week works on two invented files: a training export and a personnel roster.`]},{t:`p`,text:`A model, a formula or a report can use only what a program first reads out of a file, so this week starts with a file: an export from a training system, ${mt} records long. Unit 5.2 cleans it, 5.3 checks it against rules and for privacy, and 5.4 records what was done. This unit gives the words all three use: record, field, type and key.`},{t:`def`,term:`CSV file`,text:`Comma-separated values: a plain text file in which each line holds one record and commas separate its values. RFC 4180 describes the common form: "${y.record}" and "${y.fields}"`},{t:`table`,caption:`Copy A as the file holds it: the header and the first two records`,head:[`Line`,`Text of the line`],rows:[[`1`,c.join(`,`)],[`2`,c.map(e=>x(1,e)).join(`,`)],[`3`,c.map(e=>x(2,e)).join(`,`)]]},{t:`p`,text:`The first line is the header. It names the ${ut(ht)} fields, and every line after it holds ${ut(ht)} values in the same order. A program that reads the file splits each line at its commas and pairs each value with the header's name in the same place.`},{t:`table`,caption:`The same two records as a grid`,head:c,rows:[1,2].map(e=>c.map(t=>x(e,t)))},{t:`def`,term:`Record`,text:`Everything one line of the file says about one thing: here, one member and one course. A grid shows a record as a row.`},{t:`def`,term:`Field`,text:`One named value of a record, in the same place on every line. The header names it, and a grid shows a field as a column.`},{t:`p`,text:`Wickham's rules for tidy data say the same of a table: "${y.variable}" and "${y.observation}" In copy A one observation is one course taken by one member, which is why ${x(1,`name`)} has ${ut(Tt.length)} rows, ${b(Tt)}: one for each course.`},{t:`p`,text:`This course numbers records from the first line after the header, so raw row 1 is line 2 of the file. Every table and bench of the week names a record by its raw row.`},{t:`quick`,id:`q51-line`,question:`Raw row 42 of copy A sits on which line of the file?`,options:[`Line 41`,`Line 43`,`Line 42`],answer:1,explain:`The header is line 1, so raw row 1 is line 2 and raw row 42 is line 43.`},{t:`p`,text:`A comma ends a value, so a value that holds a comma needs a sign that the comma belongs to it. RFC 4180: "${y.enclose}" and "${y.escape}" Copy A holds ${ut(gt)} value that needs this. A course invented here, ${_t}, would be written ${dt(yt)}. Without its quotation marks, a reader would split that line into ${xt} values where the header names ${ht}.`},{t:`quick`,id:`q51-quote`,question:`An invented name, ${vt}, has quotation marks inside it. How does RFC 4180 write it in a CSV file?`,options:[dt(vt)+`, as it is`,dt(vt.replace(/"/g,``))+`, without the marks`,dt(bt)],answer:2,explain:`The value holds double quotes, so it is enclosed in them, and each double quote inside is written twice: ${dt(bt)}. A reader that follows the RFC gives back ${vt} exactly.`},{t:`p`,text:`Spaces are a harder case, because nobody sees them. RFC 4180: "${y.spaces}" So a value with a space at its end is a different value from the same letters without one. Copy A has ${ut(St.length)} such values; the week's grids draw each space you cannot see as ␣.`},{t:`table`,caption:`Values of copy A with a space at an end, or two in a row`,head:[`Raw row`,`Field`,`Value (␣ is a space)`],rows:St.map(t=>[String(t.raw),t.field,e(t.value)])},{t:`predict`,id:`p51-space`,question:`Row 42's member_id is "${Ct}", with a space at the end; row ${wt}'s is ${Ct.trim()}. To a program that reads the file as RFC 4180 says, are these the same text?`,options:[`Yes: a space at the end of a value is dropped`,`No: the space is part of the value, so the two texts differ`,`Only if the file says so in its header`],answer:1,explain:`"${y.spaces}" The two values differ by one character. Part d shows what that does when rows are matched by id.`}]},{id:`b`,title:`One table in three forms`,minutes:6,blocks:[{t:`p`,text:`A CSV file says where each value is. It says nothing about what each value is. In the grammar of RFC 4180, a field is a run of text characters, enclosed in double quotes or not: the grammar has no rule for a number, a date, or a yes and a no. To the file, ${x(9,`hours`)} in the hours field and ${x(9,`member_id`)} in the id field are both characters.`},{t:`def`,term:`Data type`,text:`The kind of value a field holds, which decides what can be done with it: text, a number, true or false (a boolean), a date. A CSV file declares no type. Something outside it must: a data dictionary, a schema, or the program that reads it.`},{t:`p`,text:`Here is one record of copy A, raw row 9, in three forms: as the CSV file writes it, as JSON would carry it with the types the export's dictionary declares, and as a reader that guesses types makes of it.`},{t:`table`,caption:`Raw row 9 in three forms`,head:[`Field`,`In the CSV file`,`In JSON`,`The guessing reader gives`],rows:Dt.map(e=>[e.field,e.csv,dt(e.json),e.guess])},{t:`p`,text:`JSON, which unit 3.3 used for a model's output, is text too, but its marks carry a type. RFC 8259: "${y.jsonTypes}" and "${y.string}" So ${dt(Ot(`member_id`))} is a string, ${dt(Ot(`hours`))} and ${dt(Ot(`score`))} are numbers, and ${dt(Ot(`online`))} is a boolean. A program reading the JSON need not guess which is which.`},{t:`p`,text:`JSON has no date. The four primitive types do not include one, so completed_on goes into JSON as the string ${dt(`"`+At+`"`)}, and which number is the day must be written down elsewhere.`},{t:`predict`,id:`p51-zero`,question:`Suppose an id were written as digits alone, ${Mt}. How would JSON have to carry it?`,options:[`As the number ${Mt}`,`As the string "${Mt}"`,`As the number ${Number(Mt)}, which is the same id`],answer:1,explain:`RFC 8259 on numbers: "${y.leadingZeros}" ${Mt} is not a JSON number, and ${Number(Mt)} is a different text, which would match no id written ${Mt}. As a string it keeps its zero. Copy A's ids all begin with K, so they are strings in any case.`},{t:`p`,text:`The third form is a spreadsheet. The course's tools this week are Excel or a free spreadsheet tool, and the browser data lab. What a spreadsheet does with a CSV file is in its maker's documentation, and this unit records only Microsoft's. Its page on importing text files says: "${y.excelOpens}". The page then offers its import wizard for more control over each column's format, in cases such as these: "${y.excelExample}", or "${y.excelZeros}".`},{t:`p`,text:`This unit does not show a spreadsheet. It uses a guessing reader written for the course, and says so wherever it appears. The reader decides each value's type from how the value looks: digits are a number, a real date read month first, or written YYYY-MM-DD, is a date, true or false is a boolean, anything else is text. It is not Excel, and no other program is claimed to work this way. In the table above, it reads ${At}, which the dictionary says is ${pt(Ht.meant)}, as ${jt.kind===`date`?pt(jt.value):jt.kind}.`},{t:`quick`,id:`q51-form`,question:`Which form says, by itself, that row 9's score of ${x(9,`score`)} is a number?`,options:[`The CSV file, because ${x(9,`score`)} is written in digits`,`The guessing reader, because it reads ${x(9,`score`)} as a number`,`JSON, because ${x(9,`score`)} stands without quotation marks`],answer:2,explain:`In JSON the marks say it: a number has no quotation marks, a string has them. The CSV file says nothing about type, and the guessing reader's number is its guess, which the next part shows going wrong on dates.`},{t:`p`,text:`Each form falls short somewhere. CSV declares nothing. JSON tells a number from a string and a boolean, but has no date. A reader that guesses can guess wrong without saying so. In all three, the cure is a declaration written down beside the data: the data dictionary, which part c reads.`}]},{id:`c`,title:`Four kinds of field`,minutes:7,blocks:[{t:`p`,text:`The export comes with a data dictionary from the training office. For each field it says what the field means, how a value is written and what a blank means. Unit 5.4 treats the dictionary as a document to write; this part reads it for one thing: each field's kind of value.`},{t:`table`,caption:`What the dictionary declares for each field of the export`,head:[`Field`,`Kind`,`How a value is written, in the dictionary's words`],rows:Ft.map(e=>[e.field,e.kind,e.written])},{t:`def`,term:`Categorical field`,text:`A field whose value is one of a fixed list. Course is one of ${Lt(`course`).length} titles, and status one of ${Lt(`status`).length}. The pandas documentation puts it this way: "${y.categorical}". A category is a name, not a quantity: adding two courses means nothing.`},{t:`p`,text:`A categorical value is right only when it is on the list, written exactly as the list writes it. Copy A writes its ${Lt(`course`).length} courses ${Rt} different ways, with capitals, abbreviations and stray spaces, and its ${Lt(`status`).length} statuses ${zt} ways. Making each one name a single spelling is a cleaning step, and unit 5.2 takes it.`},{t:`def`,term:`Numeric field`,text:`A field of numbers, with a unit and a range: hours from ${kt(`hours`)}, a score from ${kt(`score`)}. Here arithmetic means something: a total of hours, an average score.`},{t:`def`,term:`Boolean field`,text:`A field with two values, yes or no. JSON writes them true and false. The export's dictionary writes them TRUE and FALSE: whether the course was taken online.`},{t:`p`,text:`Copy A writes the online field ${Bt.length} ways: ${b(Bt)}. Two values, ${Bt.length} spellings. Some are easy to read as yes or no; one is a number.`},{t:`quick`,id:`q51-zero`,question:`Row ${vn.raw}'s online value is 0. By the dictionary, is it FALSE?`,options:[`Yes: 0 always means false`,`No: 0 is a number, so the whole row is wrong`,`The dictionary allows TRUE or FALSE only; whoever cleans the file decides, and writes the decision down`],answer:2,explain:`The dictionary's two values are TRUE and FALSE, and 0 is neither. Reading it as FALSE may well be right, but it is a decision about this file, and unit 5.2 makes it in a written step rather than in someone's head.`},{t:`def`,term:`Date field`,text:`A field that names a day. The dictionary declares its form: ${h.find(e=>e.field===`completed_on`).written}`},{t:`predict`,id:`p51-misread`,question:`Copy A has ${Vt} dates, meant to be day first. A reader set to read dates month first opens it. How many dates does it change, and how many of those land after the export date, ${pt(n)}, where a look at the dates could catch them?`,options:[`None: a reader refuses a date it cannot read`,`${m.length} change; ${S.length} of them land after the export date`,`${Vt} change, and every one lands after the export date`],answer:1,explain:`${m.length} dates are real days both ways and name different days, so a month-first reader changes all ${m.length} without a word. Only ${S.length} land after ${pt(n)}; the other ${m.length-S.length} land on days that look possible.`},{t:`p`,text:`Row 9's ${At} is ${pt(Ht.meant)} day first and ${pt(Ht.read)} month first. Both are real days, so nothing in the value says which is meant. A reader that refuses a date it cannot read refuses neither. Of the ${m.length} dates a month-first reader changes, the ${S.length} that land after the export date are rows ${b(S.map(e=>e.raw))}. A check for dates after the export date catches those ${ut(S.length)}; nothing in the file catches the other ${m.length-S.length}.`},{t:`p`,text:`So a type is a promise the file cannot keep by itself. The dictionary promises day-first dates, a list of courses, TRUE or FALSE. The file holds only characters, and a reader keeps the promise only when it is told it. Writing the export day first is this course's choice, made so that the misreading can be seen; an export could as well be written month first, or YYYY-MM-DD, which is the form unit 5.2's clean file uses.`}]},{id:`d`,title:`Keys and joins`,minutes:7,blocks:[{t:`p`,text:`A second invented file comes from personnel: a roster with one row for each of ${qt} members, and their unit, grade and other details. Unit 5.3 looks at what those details give away. A report on which units completed which course needs both: the unit is on the roster, the course in the export.`},{t:`def`,term:`Key`,text:`A field, or a group of fields, whose value picks out the row it belongs to. In a database, a primary key is one that may be relied on for it. PostgreSQL's manual: "${y.primaryKey}" "${y.unique}"`},{t:`p`,text:`On the roster, member_id can serve as that key: ${qt} rows, ${Jt} different ids, none blank. In the export it cannot: a member who took three courses has three records with one id. There member_id points at the roster instead. A database calls such a field a foreign key: "${y.foreignKey}" Neither file states that rule, so nothing checks it; unit 5.3 takes up such rules. A training record is picked out by ${b(Kt)} together, the key unit 5.2 uses to find duplicates. That is the course's choice; member and course alone would be another.`},{t:`def`,term:`Join`,text:`Putting together rows of two tables whose keys match. PostgreSQL's manual: "${y.joinQueries}" Its definition of the plain, inner join: "${y.innerJoin}" Here T1 is the export, T2 the roster, and the condition is that the two ids are the same text.`},{t:`example`,title:`Worked: one member, two files`,blocks:[{t:`table`,caption:`One member's id, as each file writes it`,head:[`Where`,`Written`,`Form`],rows:[[`Export, raw row 9`,x(9,`member_id`),ie],...nn.map(e=>[`Export, raw row ${e}`,x(e,`member_id`),`a zero missing`]),[`Roster`,tn,r]]},{t:`p`,text:`The export writes K and five digits; the roster writes K, a hyphen and five digits. To a person they are one member. To a join they are different texts. Broman and Woo, on spreadsheets: "${y.identifiers}"`}]},{t:`predict`,id:`p51-raw`,question:`Copy A's ${mt} rows are joined to the roster on member_id, as both files write it. How many training rows find their member?`,options:[`All ${mt}: the ids name the same members`,`${Ut.result.matched.length}, the one row whose id carries a hyphen`,`None, because the two forms differ`],answer:1,explain:`Only raw row ${Yt.from}, written ${Yt.cells.member_id}, has the roster's form. Every other id is missing or differs by its hyphen at least, so ${Ut.dropped} of ${mt} rows drop.`},{t:`table`,caption:`Three joins of the export to the roster, computed`,head:[`Ids as written`,`Training rows`,`Joined`,`Dropped`],rows:[[`Both files as they are`,String(C[0].rows),String(C[0].kept),String(C[0].dropped)],[`Roster rewritten to K and five digits`,String(C[1].rows),String(C[1].kept),String(C[1].dropped)],[`Both sides clean, after unit 5.2's recipe`,String(C[2].rows),String(C[2].kept),String(C[2].dropped)]]},{t:`p`,text:`With only the roster rewritten, ${Wt.dropped} rows drop: ${ut(Qt.length)} whose ids are written another way (rows ${b(Qt)}), row ${Xt[0]}, which has no id at all, and rows ${b(Zt)} of member ${de[0]}. Unit 5.2's recipe also rewrites the export's ids and removes some rows, row ${Xt[0]} among them; then ${Gt.rows} rows remain and ${Gt.dropped} drop, the two of ${de[0]}.`},{t:`p`,text:`No step of this raised an error. By the definition, a row with no match is simply in no pair, so the joined table has no row for it. A left outer join keeps it instead: "${y.outerJoin}" The course's join lists each side's unmatched rows; the close-up shows them. Counting rows before and after a step is reconciliation, unit 5.4's subject.`},{t:`quick`,id:`q51-finding`,question:`With both sides clean, rows ${b(Zt)} (${de[0]}) still find no roster row. What is that?`,options:[`A form problem that one more rule would fix`,`An error the join reports`,`A finding: a member with training records and no roster row, for someone to look into`],answer:2,explain:`No rule of form can help: no roster row has that member's id in any form. Why is not in either file; the training office would have to say.`},{t:`p`,text:`The join drops rows from the other side too. ${en.map(e=>e.name+` (`+e.id+`)`).join(` and `)} are on the roster with no training record at all, so a report built on the join silently leaves them out. The files do not say why.`},{t:`callout`,tone:`limit`,title:`What a join cannot tell you`,text:[`A join compares text. An id written another way and a member who is truly missing drop in the same way, and the join says nothing about either.`,`Once both sides write their ids in one form, a dropped row means something; even then the join says that a row has no match, never why.`]},{t:`p`,text:`This answers the first half of the week's question for this file. Before a model can help, a program must find the records and fields, read each value as its declared type, and match rows by keys written one way. Unit 5.2 does that by a recipe.`}]},{id:`join`,title:`Making two forms of an id match`,minutes:7,closeup:!0,blocks:[{t:`p`,text:`The bench joins copy A's ${mt} rows to the roster's ${qt} on member_id, with the library's join, which pairs ids that are exactly the same text. Before it joins, it rewrites each side's ids by the rules you pick.`},{t:`def`,term:`Rewriting rule`,text:`A rule that changes how a value is written without changing what it names. Unit 5.2 makes the rewriting of ids one step of a recipe.`},{t:`table`,caption:`The four rules, and the rows each changes alone`,head:[`Rule`,`What it does`,`Export rows it changes`,`Roster rows it changes`],rows:Re.map(e=>[ct[e],Ve[e],cn[e].length?b(cn[e]):`none`,String(ln[e])])},{t:`p`,text:`Rewriting one side alone does not help. All four rules on the export, with the roster as it is, drop ${dn.dropped.length} of ${mt} rows: every export id is now written without a hyphen, and every roster id still has one.`},{t:`p`,text:`One rule alone does not help much either. With the roster's hyphens dropped, the export with no rule drops ${Wt.dropped} rows; with one rule it drops ${b(Re.map(e=>fn[e]+` with `+ct[e]))}. Each rule fixes only the rows with its own fault.`},{t:`predict`,id:`p51-best`,question:`With the roster's hyphens dropped and all four rules on the export, how many rows still drop?`,options:[`None`,`${pn.dropped.length}: rows ${b(pn.dropped)}`,`${Gt.dropped}: rows ${b(Zt)}`],answer:1,explain:`Row ${sn.find(e=>e.reason===`blank`).raw} has no id, and a blank key matches nothing. Rows ${b(sn.filter(e=>e.reason===`absent`).map(e=>e.raw))} name ${de[0]}, whom no roster row names. Unit 5.2's recipe removes row ${sn.find(e=>e.reason===`blank`).raw}, which is why it leaves ${Gt.dropped}.`},{t:`p`,text:`Your task: reach the fewest dropped rows the rules allow, then say why each row still dropped cannot match. The bench shows every dropped row by its raw row number, with its id as rewritten.`},{t:`experiment`,id:`join-bench`}]},{id:`import`,title:`Declaring types before reading`,minutes:7,closeup:!0,blocks:[{t:`p`,text:`The bench reads three fields of copy A: member_id, completed_on and online. For each you declare a type, with a format where one is needed, or leave it to the guessing reader of part b.`},{t:`def`,term:`Declared type`,text:`The type and format a reader is told to use for a field, taken from the data dictionary, instead of a guess from how the values look. Microsoft's import wizard asks for the same: "${y.wizardDate}"`},{t:`p`,text:`The bench sets each value it reads against the dictionary's own reading of it. A value can come out the same; refused, where you see it; left as text; or changed without a word, which is the outcome to get rid of.`},{t:`table`,caption:`What the guessing reader does to the three fields, computed`,head:[`Field`,`As the dictionary reads it`,`Left as text`,`Changed without a word`],rows:hn.map(e=>[e.field,String(e.counts.same),String(e.counts.text),String(e.counts.silent)])},{t:`p`,text:`Of the ${gn.counts.silent} dates changed without a word, ${gn.moved} are moved to another real day, ${gn.movedAfter} of them after the export date, and ${gn.counts.silent-gn.moved} are values the dictionary refuses, read as dates anyway. In the online field the guess changes ${b(_n.values.filter(e=>e.outcome===`silent`).map(e=>`row ${e.raw}'s ${e.value} to ${Ke(e.reading)}`))}, values the dictionary refuses as written.`},{t:`p`,text:`The ids come through: every id in copy A begins with K, so the reader keeps each as text. Written as digits alone, ${Mt} would come out as ${Ke(Nt)}, an invented case: its zero gone, and with it the match.`},{t:`quick`,id:`q51-declare`,question:`Declared as a boolean, TRUE or FALSE, what does the reader do with the online value Yes?`,options:[`Refuses it, so you see it`,`Reads it as TRUE`,`Keeps it as text`],answer:0,explain:`A declared reader takes only what the declaration allows and refuses the rest, with the reason. Deciding that Yes means TRUE is a cleaning step for unit 5.2, written down.`},{t:`p`,text:`Your task: find declarations under which every value of the three fields comes out as the dictionary reads it: the same value, or a refusal you can see. Nothing may change without a word, and nothing may be left as text that the dictionary types.`},{t:`experiment`,id:`import-bench`}]}],check:[{q:`Row 42's id is "${Ct}" with a space at the end. To a join, is it the same key as ${Ct.trim()}?`,options:[`Yes: spaces at the end of a field are ignored`,`No: the space is part of the value, so the texts differ`],answer:1,why:[`RFC 4180 says spaces are part of a field and are not to be ignored, and the join compares exact text.`,`Right: the join drops the row until its id is trimmed.`]},{q:`How does JSON tell the number 95 from the string "95"?`,options:[`By quotation marks: a string has them, a number does not`,`It cannot: both are characters`,`By the field name`],answer:0,why:[`Right: RFC 8259 starts and ends a string with quotation marks.`,`That is true of a CSV file, not of JSON.`,`A name says nothing about the value's type.`]},{q:`A reader set to read month first opens the export. How many of its dates change without an error?`,options:[`${S.length}, the ones that land after the export date`,`${m.length}, of which ${S.length} land after the export date`,`None: a reader stops at a date it cannot read`],answer:1,why:[`Those ${S.length} are only the ones a look at the dates could catch.`,`Right.`,`Each of the ${m.length} is a real day both ways, so there is nothing to stop at.`]},{q:`With both sides clean, ${ut(Gt.dropped)} training rows still find no roster row. What does an inner join do with them?`,options:[`Stops with an error`,`Keeps them with blank roster fields`,`Leaves them out of the result, without a word`],answer:2,why:[`A row that matches nothing is in no pair; nothing in the definition is an error.`,`That is what a left outer join does.`,`Right: they are simply not in the joined table.`]},{q:`Which kind of field is course?`,options:[`Numeric`,`Categorical`,`Boolean`],answer:1,why:[`Courses are names; adding them means nothing.`,`Right: one of ${Lt(`course`).length} titles.`,`A boolean has two values; the dictionary lists ${ut(Lt(`course`).length)} courses.`]}],terms:[{term:`CSV file`,def:`A plain text file in which each line is one record and commas separate its fields (RFC 4180).`},{term:`Record`,def:`Everything one line of a file says about one thing; a row of the grid.`},{term:`Field`,def:`One named value of a record, in the same place on every line; a column of the grid. The header names it.`},{term:`Data type`,def:`The kind of value a field holds (text, number, boolean, date), declared outside a CSV file.`},{term:`Categorical field`,def:`A field whose value is one of a fixed list, such as a course title.`},{term:`Boolean field`,def:`A field with two values, written TRUE and FALSE in the export.`},{term:`Key`,def:`A field, or group of fields, whose value picks out a row. A primary key is unique and never blank; a foreign key points at another table's rows.`},{term:`Join`,def:`Putting together rows of two tables whose keys match. An inner join leaves out a row with no match, without an error.`},{term:`Rewriting rule`,def:`A rule that changes how a value is written without changing what it names, such as dropping a hyphen from an id.`},{term:`Declared type`,def:`The type and format a reader is told to use for a field, from the data dictionary, instead of a guess.`}],feeds:`Project 5, the Data Cleaning Tool: its original data, cleaned data, dictionary and validation report are all made of records, fields, declared types and keys, and the join bench shows why the tool must write every id in one form before anything is matched.`},bn=[{kind:`join-bench`,id:`join-bench`,title:`Join the export to the roster`,intro:`Pick the rules that rewrite each side's ids, then join. The bench joins copy A's ${mt} rows to the roster's ${qt} on member_id, pairing ids that are exactly the same text, and lists every training row that finds no roster row.`,reasons:[{id:`rule`,text:`Its id is written another way, and a rule could fix it`},{id:`blank`,text:`Its id is blank, and a blank key matches nothing`},{id:`absent`,text:`No roster row names this member, in any form`}],close:`With both sides in one form, ${pn.dropped.length} rows are left: one with no id, and ${pn.dropped.length-1} of ${de[0]}, a member with training records and no roster row. That last is a finding to report, not a fault of form, and the join gives no reason for it.`,basis:`The join pairs a training row with a roster row when the two ids are the same text, character for character, as the library's join does (src/lib/cleaning.ts). The rules change only how an id is written.`},{kind:`import-bench`,id:`import-bench`,title:`Declare the types, then read the file`,intro:`Declare a type for each field, or leave it to the guessing reader, then read copy A's ${mt} rows. The bench sets every value against the data dictionary's own reading of it.`,fields:[{field:mn[0].field,dictionary:mn[0].dictionary,choices:[`guess`,`text`,`number`]},{field:mn[1].field,dictionary:mn[1].dictionary,choices:[`guess`,`text`,`date-dmy`,`date-mdy`]},{field:mn[2].field,dictionary:mn[2].dictionary,choices:[`guess`,`text`,`boolean`]}],close:`Declared as the dictionary declares them, the three fields read as the dictionary reads them, and every value a declared reader cannot read is refused where you can see it. The refused values are cleaning work for unit 5.2, each with a written decision.`,basis:`The guessing reader is written for this course. It is not Excel or any other program: it reads digits as a number, a real date month first, or year first as YYYY-MM-DD, as a date, true or false as a boolean, and anything else as text. A declared reader takes only what its declaration allows.`}],xn=[`No`,`One`,`Two`,`Three`,`Four`,`Five`,`Six`,`Seven`,`Eight`,`Nine`,`Ten`,`Eleven`,`Twelve`],Sn=e=>xn[e]??String(e),Cn=e=>Dt.find(t=>t.field===e),[wn,Tn,En]=xe,Dn={lecture:`5.1`,segment:`a`,subtitle:`A CSV file is lines of text: a header that names the fields, then one record to a line, split at its commas.`,hud:[{id:`records`,label:`Records`,icon:`list`},{id:`fields`,label:`Fields`,icon:`database`},{id:`quoted`,label:`Need quotes`,icon:`pen`},{id:`spaced`,label:`Stray spaces`,icon:`eye`}],legend:[{kind:`data`,label:`A line of the file`},{kind:`answer`,label:`A row of the grid`},{kind:`bad`,label:`A space nobody sees`}],goals:[{text:`Read a CSV line as a record of fields`,step:3},{text:`Name records and fields in a grid`,step:5},{text:`Find a record by its raw row`,step:7},{text:`Quote a value that holds a comma`,step:9},{text:`Treat a space as part of a value`,step:11}],ents:[{id:`file`,kind:`doc`,at:[-3.8,-.95],label:`Copy A`,hue:`sand`},{id:`header`,kind:`block`,at:[-1.9,-.95],label:`Header line`,icon:`list`,hue:`sage`},{id:`reader`,kind:`block`,at:[0,-.95],label:`Reader`,sub:`splits at commas`,icon:`cpu`,hue:`blue`},{id:`grid`,kind:`block`,at:[1.9,-.95],label:`Grid`,sub:`${ht} fields`,icon:`database`,hue:`violet`},{id:`quote`,kind:`block`,at:[0,.95],label:`Quote rule`,icon:`rule`,hue:`gold`},{id:`space`,kind:`block`,at:[1.9,.95],label:`Spaces`,icon:`eye`,hue:`rose`}],links:[{id:`f-h`,from:`file`,to:`header`},{id:`h-r`,from:`header`,to:`reader`},{id:`r-g`,from:`reader`,to:`grid`},{id:`q-r`,from:`quote`,to:`reader`},{id:`s-g`,from:`space`,to:`grid`}],steps:[{label:`Invented`,chapter:`problem`,title:`Two invented files, and a program that must read them`,from:`Invented data`,changed:[`+ Copy A, the training export`],stage:{add:[`file`],pills:[{at:`file`,text:`invented`,side:`n`,tone:`warn`}],hud:{records:String(mt)}}},{label:`CSV`,chapter:`idea`,title:`One line to a record, commas between the values`,from:`CSV file`,changed:[`+ The header line`],stage:{add:[`header`,`f-h`],flows:[{on:`f-h`,kind:`data`}],panel:{title:`Copy A, its first three lines`,rows:[{label:`Line 1`,value:`the header`},{label:`Line 2`,value:`raw row 1`},{label:`Line 3`,value:`raw row 2`}]}}},{label:`Header`,chapter:`technique`,title:`The header names each place on the line`,from:`The first line is the header`,changed:[`+ A reader splits at commas`],stage:{add:[`reader`,`h-r`],flows:[{on:`h-r`,kind:`data`}],hud:{fields:String(ht)},panel:null}},{label:`Grid`,chapter:`technique`,title:`Split at its commas, each line becomes a row`,from:`The same two records as a grid`,changed:[`+ The grid`],stage:{add:[`grid`,`r-g`],flows:[{on:`r-g`,kind:`answer`}]}},{label:`Record`,chapter:`idea`,title:`A record is a row; a field is a column`,from:`Record`,stage:{set:{grid:{state:`active`}},panel:{title:`Two words for a table`,rows:[{label:`Record`,value:`one line, one row`},{label:`Field`,value:`one named column`}]}}},{label:`Tidy`,chapter:`insight`,title:`One course taken by one member is one row`,from:`Wickham's rules`,stage:{panel:{title:p.rows[0].cells.name,rows:Tt.map(e=>({label:`Raw row ${e}`,value:p.rows.find(t=>t.from===e).cells.course}))},pills:[{at:`grid`,text:`one row, one course`,side:`n`}]}},{label:`Quick`,chapter:`try`,title:`Raw row 42 sits on which line of the file?`,from:`#q51-line`,stage:{panel:null}},{label:`Commas`,chapter:`technique`,title:`A comma inside a value needs quotation marks`,from:`A comma ends a value`,changed:[`+ The quoting rule`],stage:{add:[`quote`,`q-r`],flows:[{on:`q-r`,kind:`data`}],hud:{quoted:String(gt)},panel:{title:`An invented course title`,rows:[{label:`Written`,value:yt},{label:`Without quotes`,value:`${xt} values`,tone:`bad`},{label:`Header names`,value:`${ht} fields`}]}}},{label:`Quick`,chapter:`try`,title:`How is a name holding quotation marks written?`,from:`#q51-quote`,stage:{panel:null}},{label:`Spaces`,chapter:`insight`,title:`A space you cannot see is part of the value`,from:`Spaces are a harder case`,changed:[`+ Spaces count`],stage:{add:[`space`,`s-g`],flows:[{on:`s-g`,kind:`bad`}],hud:{spaced:[String(St.length),`warn`]},panel:{title:`Copy A, ␣ for a space`,rows:St.slice(0,5).map(t=>({label:`Row ${t.raw}`,value:e(t.value),tone:`warn`}))}}},{label:`Predict`,chapter:`try`,title:`Is an id with a space at its end the same text?`,from:`#p51-space`,stage:{set:{space:{state:`hot`}}}}]},On=[{id:`csv`,kind:`doc`,at:[-3.8,-.95],label:`CSV file`,hue:`sand`},{id:`guess`,kind:`block`,at:[-1.9,-.95],label:`Guessing`,sub:`reader, not Excel`,icon:`sparkles`,hue:`orange`},{id:`prog`,kind:`block`,at:[0,-.95],label:`Program`,icon:`cpu`,hue:`blue`},{id:`dict`,kind:`doc`,at:[-3.8,.95],label:`Dictionary`,hue:`sage`},{id:`json`,kind:`block`,at:[-1.9,.95],label:`JSON`,sub:`marks carry type`,icon:`file`,hue:`violet`}],kn=[{id:`c-g`,from:`csv`,to:`guess`},{id:`d-j`,from:`dict`,to:`json`},{id:`g-p`,from:`guess`,to:`prog`},{id:`j-p`,from:`json`,to:`prog`,via:[[0,.95]]}],An=Cn(`completed_on`),jn=m.find(e=>e.raw===9),Mn={lecture:`5.1`,segment:`b`,subtitle:`Raw row 9 as a CSV file writes it, as JSON carries it, and as a reader that guesses types makes of it.`,hud:[{id:`form`,label:`Form`,icon:`file`},{id:`types`,label:`Who says what type`,icon:`rule`},{id:`date`,label:`Row 9 date, as read`,icon:`clock`}],legend:[{kind:`data`,label:`A value as written`},{kind:`answer`,label:`A value with its type`},{kind:`bad`,label:`A guess that can be wrong`}],goals:[{text:`Say what a CSV file does not declare`,step:1},{text:`Tell a string from a number in JSON`,step:4},{text:`Carry a date and a zero-led id as strings`,step:6},{text:`Say what a guessing reader does`,step:8},{text:`Point to the declaration beside the data`,step:10}],ents:On,links:kn,steps:[{label:`No types`,chapter:`problem`,title:`A CSV file says where a value is, not what it is`,from:`A CSV file says where`,changed:[`+ Raw row 9, as the CSV writes it`],stage:{add:[`csv`],hud:{form:`CSV`,types:[`nobody`,`warn`],date:An.csv},panel:{title:`Raw row 9 in the CSV`,rows:[`member_id`,`hours`,`completed_on`,`online`].map(e=>({label:e,value:Cn(e).csv}))}}},{label:`Type`,chapter:`idea`,title:`A type decides what can be done with a value`,from:`Data type`,stage:{panel:{title:`Four types`,rows:[{label:`Text`,value:Cn(`member_id`).csv},{label:`Number`,value:Cn(`hours`).csv},{label:`Boolean`,value:Cn(`online`).csv},{label:`Date`,value:Cn(`completed_on`).csv}]}}},{label:`3 forms`,chapter:`technique`,title:`Raw row 9 in three forms`,from:`Here is one record`,changed:[`+ JSON, typed by the dictionary`],stage:{add:[`dict`,`json`,`d-j`],flows:[{on:`d-j`,kind:`answer`}],panel:null}},{label:`JSON`,chapter:`technique`,title:`JSON marks a string, a number and a boolean`,from:`JSON, which unit 3.3`,stage:{hud:{form:`JSON`,types:[`the marks`,`ok`]},panel:{title:`In JSON`,rows:[{label:`String`,value:Cn(`member_id`).json},{label:`Number`,value:Cn(`hours`).json},{label:`Boolean`,value:Cn(`online`).json,tone:`ok`}]}}},{label:`No date`,chapter:`insight`,title:`JSON has no date, so the date is a string`,from:`JSON has no date`,stage:{panel:{title:`completed_on in JSON`,rows:[{label:`Carried as`,value:An.json},{label:`Which is the day?`,value:`not said`,tone:`warn`}]}}},{label:`Predict`,chapter:`try`,title:`How would JSON carry an id of digits alone?`,from:`#p51-zero`,stage:{panel:null}},{label:`Excel`,chapter:`technique`,title:`Microsoft: Excel reads a CSV by its default settings`,from:`The third form is a spreadsheet`,stage:{pills:[{at:`csv`,text:`Microsoft's page, quoted`,side:`n`}]}},{label:`Guessing`,chapter:`idea`,title:`A guessing reader takes each type from how the value looks`,from:`This unit does not show`,changed:[`+ The guessing reader, a course stand-in`],stage:{add:[`guess`,`prog`,`c-g`,`g-p`],flows:[{on:`c-g`,kind:`data`},{on:`g-p`,kind:`bad`}],pills:[{at:`guess`,text:`written for this course`,side:`n`,tone:`warn`}],hud:{form:`Guessing reader`,types:[`a guess`,`warn`],date:[pt(jn.read),`bad`]},panel:{title:`Raw row 9, guessed`,rows:[{label:`completed_on`,value:An.guess,tone:`bad`},{label:`Meant`,value:pt(jn.meant)}]}}},{label:`Quick`,chapter:`try`,title:`Which form says by itself that a score is a number?`,from:`#q51-form`,stage:{panel:null}},{label:`Gaps`,chapter:`recap`,title:`Each form falls short; a declaration fills the gap`,from:`Each form falls short`,changed:[`+ The declared types reach the program`],stage:{add:[`j-p`],set:{dict:{state:`hot`}},flows:[{on:`d-j`,kind:`answer`},{on:`j-p`,kind:`answer`}],hud:{types:[`the dictionary`,`ok`]},panel:{title:`Where each form falls short`,rows:[{label:`CSV`,value:`declares nothing`},{label:`JSON`,value:`has no date`},{label:`Guessing`,value:`wrong, silently`,tone:`bad`}]}}}]},Nn=[{id:`dict`,kind:`doc`,at:[-3.8,-.95],label:`Dictionary`,hue:`sage`},{id:`file`,kind:`doc`,at:[-3.8,.95],label:`Copy A`,hue:`sand`},{id:`cat`,kind:`block`,at:[-1.9,-.95],label:`Categorical`,sub:`course, status`,icon:`list`,hue:`violet`},{id:`num`,kind:`block`,at:[0,-.95],label:`Numeric`,sub:`hours, score`,icon:`calculator`,hue:`blue`},{id:`bool`,kind:`block`,at:[1.9,-.95],label:`Boolean`,sub:`online`,icon:`check`,hue:`gold`},{id:`date`,kind:`block`,at:[-1.9,.95],label:`Date`,sub:`completed_on`,icon:`clock`,hue:`orange`},{id:`mdy`,kind:`block`,at:[0,.95],label:`Month first`,sub:`reader setting`,icon:`cpu`,hue:`rose`}],Pn=[{id:`d-c`,from:`dict`,to:`cat`},{id:`f-t`,from:`file`,to:`date`},{id:`t-m`,from:`date`,to:`mdy`}],Fn=[`Categorical`,`Numeric`,`Boolean`,`Date`,`Text`],In=Lt(`course`).length,Ln={lecture:`5.1`,segment:`c`,subtitle:`The data dictionary declares what kind of value each field holds; the file holds only characters.`,hud:[{id:`course`,label:`Course spellings`,icon:`list`},{id:`online`,label:`Online spellings`,icon:`check`},{id:`moved`,label:`Dates moved`,icon:`clock`},{id:`caught`,label:`After export`,icon:`flag`}],legend:[{kind:`data`,label:`A value as written`},{kind:`answer`,label:`A declared kind`},{kind:`bad`,label:`A date read the wrong way`}],goals:[{text:`Read each field's kind from the dictionary`,step:1},{text:`Tell a category from a quantity`,step:3},{text:`Name a boolean and its two values`,step:5},{text:`See why a misread date raises no error`,step:9}],ents:Nn,links:Pn,steps:[{label:`Declared`,chapter:`problem`,title:`The dictionary says what kind of value each field holds`,from:`The export comes with`,changed:[`+ The data dictionary`],stage:{add:[`dict`],panel:{title:`Kinds in the dictionary`,rows:Fn.map(e=>({label:e,value:Ft.filter(t=>t.kind===e).map(e=>e.field).join(`, `)})).filter(e=>e.value!==``)}}},{label:`Category`,chapter:`idea`,title:`A categorical value is one of a fixed list`,from:`Categorical field`,changed:[`+ Categorical fields`],stage:{add:[`cat`,`d-c`],flows:[{on:`d-c`,kind:`answer`}],panel:null}},{label:`Spellings`,chapter:`insight`,title:`${Sn(In)} courses written ${Rt} different ways`,from:`A categorical value is right only`,stage:{hud:{course:[`${Rt} for ${In}`,`warn`]},pills:[{at:`cat`,text:`unit 5.2 cleans`,side:`n`}]}},{label:`Numbers`,chapter:`idea`,title:`A number has a unit and a range`,from:`Numeric field`,changed:[`+ Numeric fields`],stage:{add:[`num`]}},{label:`Boolean`,chapter:`idea`,title:`Two values, TRUE and FALSE, written ${Bt.length} ways`,from:`Boolean field`,changed:[`+ A boolean field`],stage:{add:[`bool`],hud:{online:[String(Bt.length),`warn`]},panel:{title:`The online field`,rows:[{label:`Dictionary`,value:`TRUE, FALSE`},{label:`Copy A`,value:`${Bt.length} spellings`,tone:`warn`}],note:Bt.join(` · `)}}},{label:`Quick`,chapter:`try`,title:`Is a 0 in the online field FALSE?`,from:`#q51-zero`,stage:{panel:null}},{label:`Date`,chapter:`idea`,title:`A date field, written day first`,from:`Date field`,changed:[`+ A date field, and copy A`],stage:{add:[`date`,`file`,`f-t`],flows:[{on:`f-t`,kind:`data`}]}},{label:`Predict`,chapter:`try`,title:`How many dates does a month-first reader change?`,from:`#p51-misread`,stage:{}},{label:`Misread`,chapter:`insight`,title:`Raw row 9's date is a real day both ways`,from:`Row 9's`,changed:[`+ A month-first reader`],stage:{add:[`mdy`,`t-m`],flows:[{on:`t-m`,kind:`bad`}],hud:{moved:[String(m.length),`bad`],caught:String(S.length)},panel:{title:`Raw row 9, ${jn.value}`,rows:[{label:`Day first`,value:pt(jn.meant),tone:`ok`},{label:`Month first`,value:pt(jn.read),tone:`bad`}],note:`${S.length} of ${m.length} moved dates land after the export date.`}}},{label:`Promise`,chapter:`recap`,title:`A type is a promise the file cannot keep by itself`,from:`So a type is a promise`,stage:{set:{dict:{state:`hot`}},pills:[{at:`dict`,text:`day first: the course's choice`,side:`n`}],panel:null}}]},Rn=[{id:`exp`,kind:`doc`,at:[-3.8,-.95],label:`Export`,hue:`sand`},{id:`roster`,kind:`doc`,at:[-3.8,.95],label:`Roster`,hue:`sage`},{id:`key`,kind:`block`,at:[-1.9,-.95],label:`member_id`,sub:`the key`,icon:`key`,hue:`gold`},{id:`join`,kind:`block`,at:[0,-.95],label:`Join`,icon:`filter`,hue:`blue`},{id:`out`,kind:`block`,at:[1.9,-.95],label:`Joined`,icon:`database`,hue:`violet`},{id:`drop`,kind:`block`,at:[0,.95],label:`Dropped`,icon:`flag`,hue:`rose`}],zn=[{id:`e-k`,from:`exp`,to:`key`},{id:`r-k`,from:`roster`,to:`key`},{id:`k-j`,from:`key`,to:`join`},{id:`j-o`,from:`join`,to:`out`},{id:`j-d`,from:`join`,to:`drop`}],Bn=Tn.droppedRaw.filter(e=>p.rows.find(t=>t.from===e).cells.member_id===``),Vn=Tn.droppedRaw.filter(e=>!Bn.includes(e)&&!Qt.includes(e)),Hn=[Dn,Mn,Ln,{lecture:`5.1`,segment:`d`,subtitle:`A join puts together the rows of two files whose keys are the same text. Rows whose ids are written another way drop without a word.`,hud:[{id:`kept`,label:`Training rows joined`,icon:`check`},{id:`dropped`,label:`Training rows dropped`,icon:`flag`},{id:`none`,label:`Roster rows, no training`,icon:`user`}],legend:[{kind:`data`,label:`A row and its id`},{kind:`answer`,label:`A matched pair`},{kind:`bad`,label:`A row with no match`}],goals:[{text:`Say what makes a field a key`,step:2},{text:`Say what an inner join keeps`,step:3},{text:`Count the rows two forms of an id drop`,step:6},{text:`Tell a fault of form from a finding`,step:9},{text:`Say what a join cannot tell you`,step:11}],ents:Rn,links:zn,steps:[{label:`Two files`,chapter:`problem`,title:`A report needs both files, put together by member`,from:`A second invented file`,changed:[`+ The export and the roster`],stage:{add:[`exp`,`roster`],pills:[{at:`roster`,text:`invented`,side:`s`,tone:`warn`}]}},{label:`Key`,chapter:`idea`,title:`A key picks out the row it belongs to`,from:`Key`,changed:[`+ member_id as the key`],stage:{add:[`key`,`e-k`,`r-k`],flows:[{on:`e-k`,kind:`data`},{on:`r-k`,kind:`data`}],panel:{title:`member_id as a key`,rows:[{label:`Roster`,value:`${qt} rows, ${Jt} ids`,tone:`ok`},{label:`Export`,value:`one id, many rows`}]}}},{label:`Join`,chapter:`technique`,title:`A join pairs the rows whose keys are the same text`,from:`Join`,changed:[`+ The join`],stage:{add:[`join`,`out`,`k-j`,`j-o`],flows:[{on:`k-j`,kind:`data`},{on:`j-o`,kind:`answer`}],panel:null}},{label:`Two forms`,chapter:`insight`,title:`One member, two ways of writing the id`,from:`One member's id`,stage:{pills:[{at:`exp`,text:`K#####`,side:`n`},{at:`roster`,text:`K-#####`,side:`s`}]}},{label:`Predict`,chapter:`try`,title:`How many training rows find their member?`,from:`#p51-raw`,stage:{hud:{kept:`not yet`,dropped:`not yet`,none:`not yet`}}},{label:`Three joins`,chapter:`technique`,title:`Joined: ${C.map(e=>e.kept).join(`, then `)} rows`,from:`Three joins of the export`,changed:[`+ The rows that drop`],stage:{add:[`drop`,`j-d`],flows:[{on:`j-d`,kind:`bad`}],hud:{kept:String(wn.rows-wn.dropped),dropped:[String(wn.dropped),`bad`]},panel:{title:`Three joins, computed`,rows:[{label:`As written`,value:`${C[0].kept} of ${C[0].rows}`,tone:`bad`},{label:`Roster rewritten`,value:`${C[1].kept} of ${C[1].rows}`},{label:`Both clean`,value:`${C[2].kept} of ${C[2].rows}`,tone:`ok`}]}}},{label:`Dropped`,chapter:`insight`,title:`${Sn(Tn.dropped)} rows drop, for three different reasons`,from:`With only the roster rewritten`,stage:{flows:[{on:`j-d`,kind:`bad`}],hud:{kept:String(Tn.rows-Tn.dropped),dropped:[String(Tn.dropped),`warn`]},panel:{title:`Roster rewritten: dropped`,rows:[{label:`Written otherwise`,value:Qt.join(`, `)},{label:`No id`,value:Bn.join(`, `)},{label:de[0],value:Vn.join(`, `)}],note:`After unit 5.2's recipe, ${En.dropped} of ${En.rows} drop.`}}},{label:`No error`,chapter:`insight`,title:`A row with no match is left out, without an error`,from:`No step of this raised`,stage:{hud:{kept:String(En.rows-En.dropped),dropped:String(En.dropped)},pills:[{at:`drop`,text:`no error raised`,side:`s`,tone:`warn`}],panel:null}},{label:`Quick`,chapter:`try`,title:`What is a member with training and no roster row?`,from:`#q51-finding`,stage:{}},{label:`Other side`,chapter:`insight`,title:`The roster loses rows too`,from:`The join drops rows from the other side`,stage:{flows:[{on:`r-k`,kind:`data`}],hud:{none:[String(en.length),`warn`]},panel:{title:`On the roster, no training`,rows:en.map(e=>({label:e.id,value:e.name}))}}},{label:`Limit`,chapter:`recap`,title:`A join compares text, and never says why`,from:`What a join cannot tell you`,stage:{set:{join:{state:`hot`}},panel:null}},{label:`Question`,chapter:`recap`,title:`Records, types and keys come before any model`,from:`This answers the first half`,stage:{set:{join:{state:`done`},out:{state:`done`}}}}]}],Un=xe[1],Wn={lecture:`5.1`,segment:`join`,subtitle:`Rewrite each side's ids by rules you pick, join, and say why each row still dropped cannot match.`,hud:[{id:`left`,label:`Export rules`,icon:`pen`},{id:`right`,label:`Roster rules`,icon:`pen`},{id:`dropped`,label:`Rows dropped`,icon:`flag`},{id:`fewest`,label:`Fewest possible`,icon:`check`}],legend:[{kind:`data`,label:`An id as written`},{kind:`answer`,label:`A matched pair`},{kind:`bad`,label:`A row with no match`}],goals:[{text:`Say what a rewriting rule changes`,step:2},{text:`See why one side alone drops every row`,step:4},{text:`See why one rule alone is not enough`,step:5},{text:`Reach the fewest dropped rows on the bench`,step:8}],ents:[{id:`exp`,kind:`doc`,at:[-3.8,-.95],label:`Export`,hue:`sand`},{id:`roster`,kind:`doc`,at:[-3.8,.95],label:`Roster`,hue:`sage`},{id:`rl`,kind:`block`,at:[-1.9,-.95],label:`Export rules`,sub:`ids ${ie}`,icon:`pen`,hue:`violet`},{id:`rr`,kind:`block`,at:[-1.9,.95],label:`Roster rules`,sub:`ids ${r}`,icon:`pen`,hue:`violet`},{id:`join`,kind:`block`,at:[0,-.95],label:`Join`,icon:`filter`,hue:`blue`},{id:`out`,kind:`block`,at:[1.9,-.95],label:`Joined`,icon:`database`,hue:`gold`},{id:`drop`,kind:`block`,at:[1.9,.95],label:`Dropped`,icon:`flag`,hue:`rose`}],links:[{id:`e-l`,from:`exp`,to:`rl`},{id:`r-r`,from:`roster`,to:`rr`},{id:`l-j`,from:`rl`,to:`join`},{id:`r-j`,from:`rr`,to:`join`,via:[[0,.95]]},{id:`j-o`,from:`join`,to:`out`},{id:`j-d`,from:`join`,to:`drop`,via:[[1.9,0]]}],steps:[{label:`The bench`,chapter:`problem`,title:`Join copy A to the roster, after rewriting the ids`,from:`The bench joins copy A`,changed:[`+ Both files and the join`],stage:{add:[`exp`,`roster`,`join`,`out`,`drop`],hud:{left:`none`,right:`none`,dropped:`not yet`,fewest:`not yet`}}},{label:`Rule`,chapter:`idea`,title:`A rule changes how an id is written, not whom it names`,from:`Rewriting rule`,changed:[`+ Rules for each side`],stage:{add:[`rl`,`rr`,`e-l`,`r-r`],flows:[{on:`e-l`,kind:`data`},{on:`r-r`,kind:`data`}]}},{label:`Four rules`,chapter:`technique`,title:`Four rules, and the rows each changes alone`,from:`The four rules`,stage:{set:{rl:{state:`active`},rr:{state:`active`}},panel:{title:`Rows each rule changes`,rows:Re.map(e=>({label:ct[e],value:`${cn[e].length} export, ${ln[e]} roster`}))}}},{label:`One side`,chapter:`insight`,title:`One side alone: ${dn.dropped.length} of ${mt} rows drop`,from:`Rewriting one side alone`,stage:{add:[`l-j`,`j-d`],flows:[{on:`l-j`,kind:`data`},{on:`j-d`,kind:`bad`}],hud:{left:`all four`,right:`none`,dropped:[String(dn.dropped.length),`bad`]},panel:null}},{label:`One rule`,chapter:`insight`,title:`One rule fixes only the rows with its own fault`,from:`One rule alone`,stage:{add:[`r-j`],flows:[{on:`r-j`,kind:`data`}],hud:{left:`one at a time`,right:ct.hyphen,dropped:[String(Un.dropped),`warn`]},panel:{title:`Roster hyphens dropped, plus`,rows:Re.map(e=>({label:ct[e],value:`${fn[e]} drop`})),note:`With no export rule, ${Un.dropped} drop.`}}},{label:`Predict`,chapter:`try`,title:`With every rule in place, how many rows drop?`,from:`#p51-best`,stage:{hud:{left:`all four`,dropped:`not yet`},panel:null}},{label:`Task`,chapter:`try`,title:`Reach the fewest drops, then give each its reason`,from:`Your task: reach the fewest`,stage:{add:[`j-o`],flows:[{on:`j-o`,kind:`answer`}],hud:{left:`all four`,dropped:String(pn.dropped.length),fewest:[String(on),`ok`]}}},{label:`Bench`,chapter:`try`,title:`Join the export to the roster`,from:`#join-bench`,stage:{set:{out:{state:`done`}}}}]},Gn=[{id:`file`,kind:`doc`,at:[-3.8,-.95],label:`Copy A`,hue:`sand`},{id:`dict`,kind:`doc`,at:[-3.8,.95],label:`Dictionary`,hue:`sage`},{id:`guess`,kind:`block`,at:[-1.9,-.95],label:`Guessing`,sub:`reader, not Excel`,icon:`sparkles`,hue:`orange`},{id:`decl`,kind:`block`,at:[-1.9,.95],label:`Declared`,sub:`reader`,icon:`rule`,hue:`blue`},{id:`silent`,kind:`block`,at:[0,-.95],label:`Silent`,sub:`value changed`,icon:`eye`,hue:`rose`},{id:`seen`,kind:`block`,at:[0,.95],label:`Seen`,sub:`same, or refused`,icon:`check`,hue:`gold`}],Kn=[{id:`f-g`,from:`file`,to:`guess`},{id:`d-d`,from:`dict`,to:`decl`},{id:`v-s`,from:`guess`,to:`silent`},{id:`v-n`,from:`decl`,to:`seen`}],[qn,Jn,Yn]=hn,Xn=[Wn,{lecture:`5.1`,segment:`import`,subtitle:`Read three fields under a type you declare, or a guess, and set every value against the dictionary's reading.`,hud:[{id:`reader`,label:`Reader`,icon:`cpu`},{id:`silent`,label:`Changed without a word`,icon:`eye`},{id:`text`,label:`Left as text`,icon:`file`}],legend:[{kind:`data`,label:`A value as written`},{kind:`answer`,label:`Read as the dictionary reads it`},{kind:`bad`,label:`Changed without a word`}],goals:[{text:`Say what a declared type is`,step:2},{text:`Name the five outcomes of a reading`,step:3},{text:`Count what the guessing reader changes`,step:4},{text:`Declare three fields so nothing changes silently`,step:9}],ents:Gn,links:Kn,steps:[{label:`Three fields`,chapter:`problem`,title:`Three fields, read under a type you declare`,from:`The bench reads three fields`,changed:[`+ Copy A and the dictionary`],stage:{add:[`file`,`dict`],hud:{reader:`not chosen`,silent:`not yet`,text:`not yet`}}},{label:`Declare`,chapter:`idea`,title:`Tell the reader the type and format; do not guess`,from:`Declared type`,changed:[`+ A declared reader`],stage:{add:[`decl`,`d-d`],flows:[{on:`d-d`,kind:`answer`}]}},{label:`Outcomes`,chapter:`technique`,title:`Every value set against the dictionary's reading`,from:`The bench sets each value`,changed:[`+ Values seen: same, or refused`],stage:{add:[`seen`,`v-n`],flows:[{on:`v-n`,kind:`answer`}],panel:{title:`Five outcomes`,rows:[{label:`Same`,value:`as the dictionary`,tone:`ok`},{label:`Refused`,value:`as it refuses`,tone:`ok`},{label:`Lost`,value:`refused, it reads`,tone:`warn`},{label:`Text`,value:`left as text`,tone:`warn`},{label:`Silent`,value:`changed, no word`,tone:`bad`}],note:We.silent+`: the one to get rid of.`}}},{label:`Guessing`,chapter:`insight`,title:`The guessing reader on the three fields, computed`,from:`What the guessing reader does`,changed:[`+ The guessing reader`],stage:{add:[`guess`,`silent`,`f-g`,`v-s`],flows:[{on:`f-g`,kind:`data`},{on:`v-s`,kind:`bad`}],pills:[{at:`guess`,text:`written for this course`,side:`n`,tone:`warn`}],hud:{reader:`guessing`,silent:[String(hn.reduce((e,t)=>e+t.counts.silent,0)),`bad`],text:[String(hn.reduce((e,t)=>e+t.counts.text,0)),`warn`]},panel:{title:`Guessed, against the dictionary`,rows:hn.map(e=>({label:e.field,value:`${e.counts.same} same, ${e.counts.silent} silent`,tone:e.agrees?`ok`:`bad`}))}}},{label:`Dates`,chapter:`insight`,title:`${Jn.moved} dates moved to another real day`,from:`Of the ${Jn.counts.silent} dates`,stage:{set:{silent:{state:`hot`}},panel:{title:`completed_on, guessed`,rows:[{label:`Moved`,value:String(Jn.moved),tone:`bad`},{label:`After the export`,value:String(Jn.movedAfter)},{label:`Online changed`,value:String(Yn.counts.silent),tone:`bad`}]}}},{label:`Ids`,chapter:`insight`,title:`The ids come through, since each begins with K`,from:`The ids come through`,stage:{set:{silent:{state:`idle`}},panel:{title:`member_id, guessed`,rows:[{label:`Same`,value:String(qn.counts.same),tone:`ok`},{label:`Changed`,value:String(qn.counts.silent)}]}}},{label:`Quick`,chapter:`try`,title:`Declared boolean, what happens to Yes?`,from:`#q51-declare`,stage:{panel:null}},{label:`Task`,chapter:`try`,title:`Declare the three fields so nothing changes silently`,from:`Your task: find declarations`,stage:{set:{seen:{state:`active`}}}},{label:`Bench`,chapter:`try`,title:`Declare the types, then read the file`,from:`#import-bench`,stage:{hud:{reader:[`declared`,`ok`]},set:{seen:{state:`done`}}}}]}],w=f.steps,T=e=>_.steps[e-1],Zn=(e,t)=>new Set(e.rows.map(e=>e.cells[t])).size,Qn=e=>e.flatMap(e=>e.raw).sort((e,t)=>e-t),$n=[`C1`,`C2`,`C3`,`S1`,`S2`,`S3`,`B1`,`D1`,`D2`,`D3`,`D4`].map(e=>Ee.find(t=>t.id===e)),er=e=>Ee.find(t=>t.id===e);function tr(t){let n=fe(`course\r
"`+t+`"\r
`),r=[t];for(let e of[w[3],w[4],w[5]])n=ee(n,e).after,r.push(n.rows[0].cells.course);return r.map(e)}var nr=[`First Aid `,`Records  Handling`,`VEHICLE OPERATIONS`,`Info Security`,`InfoSec`,`Vehicle Ops`].map(tr),rr=Object.fromEntries([`keep`,`mean`,`zero`,`drop`].map(e=>[e,Pe(_.output,e,e,70).figures]));Object.fromEntries(Object.entries(rr).map(([e,t])=>[e,Be(t)]));var ir=e=>Pe(_.output,e,`keep`,70).figures,ar=e=>Pe(_.output,`keep`,e,70).figures,or=_.output.rows,sr=or.filter(e=>e.cells.score===``),cr=[`Ground Safety`,`Records Handling`],lr=cr,ur=or.filter(e=>e.cells.course===`First Aid`&&e.cells.status===`Complete`).map(e=>me(e.cells.hours)).filter(e=>e!==void 0),dr={...w[22],onConflict:`keep`},fr=e=>_e(e,{steps:[...w.slice(0,22),dr]}).output.rows.find(e=>e.cells.member_id===p.rows[68].cells.member_id&&e.cells.course===`Vehicle Operations`&&e.cells.completed_on===`2026-10-16`),pr=fr(p),mr=fr(we),hr={op:`date`,field:`completed_on`,format:`MM/DD/YYYY`},gr=_e(p,{steps:[w[5],w[4],w[3],hr]}),_r=_e(p,{steps:[w[4],w[5],w[3],hr]}),vr=[`C1`,`C2`,`C3`],yr=`Info Sec`,br=_e(fe(`course\r
Info Sec\r
`),{steps:[w[3],w[4],w[5]]}),xr={...w[22],key:p.fields},Sr=_e(p,{steps:[...w.slice(0,22),xr]}),Cr=e=>or.filter(t=>t.cells.course===e&&t.cells.status===`Complete`),E={rawRows:p.rows.length,cleanRows:_.output.rows.length,excluded:_.removed.length,merged:_.merges.reduce((e,t)=>e+t.merged.length,0),steps:w.length,faults:Ee.length,idTrim:Qn(T(1).changes),idCase:Qn(T(2).changes),idForm:Qn(T(3).changes),courseSpellings:Zn(p,`course`),courses:i.length,statusSpellings:Zn(p,`status`),statuses:te.length,onlineSpellings:Zn(p,`online`),courseCaseChanges:T(5).changes.length,courseMapChanges:T(6).changes.length,courseMapEntries:Object.keys(w[5].table).length,courseNet:T(6).after.rows.filter(e=>e.cells.course!==p.rows[e.from-1].cells.course).map(e=>e.from),statusNet:T(9).after.rows.filter(e=>e.cells.status!==p.rows[e.from-1].cells.status).map(e=>e.from),onlineChanges:T(10).changes.length,mapFirstFlags:_e(p,{steps:[w[3],w[5],w[4]]}).steps[1].flags.length,mapFirstMatches:_e(p,{steps:[w[3],w[5],w[4]]}).steps[1].changes.length,dateChanges:T(11).changes.length,dateBlanks:T(11).before.rows.filter(e=>e.cells.completed_on===``).length,dateFlags:T(11).flags.map(e=>({row:e.raw[0],value:e.value,why:e.why})),april31:be(2026,4,31),misreads:m.length,misreadRow9:m.find(e=>e.raw===9),notANumber:T(13).flags.map(e=>({row:e.raw[0],value:e.value,why:e.why})),scoreRange:T(14).flags.map(e=>({row:e.raw[0],value:e.value,why:e.why})),hoursRange:T(17).flags.map(e=>({row:e.raw[0],value:e.value,why:e.why})),flagExclusions:[19,21,22].reduce((e,t)=>e+T(t).removed.length,0),scoreTokens:Qn(T(12).changes),scoreBlanksKept:T(12).blanksKept.length,hoursBlanksKept:T(15).blanksKept.length,blankScores:sr.length,blankScoresNoTest:sr.filter(e=>lr.includes(e.cells.course)&&e.cells.status===`Complete`).length,blankScoresNotComplete:sr.filter(e=>e.cells.status!==`Complete`).length,testedAllScored:or.filter(e=>e.cells.status===`Complete`&&!lr.includes(e.cells.course)).every(e=>e.cells.score!==``),blankHours:or.filter(e=>e.cells.hours===``).length,blankHoursNotComplete:or.filter(e=>e.cells.hours===``&&e.cells.status!==`Complete`).length,firstAid2:ur.filter(e=>e===2).length,firstAid4:ur.filter(e=>e===4).length,scoreBlankMeaning:h.find(e=>e.field===`score`).blank,hoursBlankMeaning:h.find(e=>e.field===`hours`).blank,meanFillScore:ee(_.output,{op:`fill`,field:`score`,using:`mean`,why:``}).changes[0]?.to??``,meanFillHours:ee(_.output,{op:`fill`,field:`hours`,using:`mean`,why:``}).changes[0]?.to??``,keep:Be(ze(_.output,70)),score:{mean:Be(ir(`mean`)),zero:Be(ir(`zero`)),drop:Be(ir(`drop`))},hours:{mean:Be(ar(`mean`)),zero:Be(ar(`zero`)),drop:Be(ar(`drop`))},hoursAddedByMean:Math.round((ar(`mean`).totalHours-rr.keep.totalHours)*100)/100,hoursLostByDrop:Math.round((rr.keep.totalHours-ir(`drop`).totalHours)*100)/100,lowestScore:Math.min(...or.map(e=>me(e.cells.score)).filter(e=>e!==void 0)),merges:_.merges.map(e=>e.into),conflict:_.conflicts.map(e=>({rows:e.rows.flat(),fields:e.fields}))[0],conflictHours:[p.rows[68].cells.hours,p.rows[74].cells.hours],keepFirstA:{row:pr.from,hours:pr.cells.hours},keepFirstB:{row:o[mr.from-1],hours:mr.cells.hours},dedupeFirst:{merges:_e(p,{steps:[w[22]]}).merges.map(e=>e.into),conflicts:_e(p,{steps:[w[22]]}).conflicts.length},comesBack:st(p,w,Ee).map(e=>({step:e.index+1,faults:e.faults.map(e=>e.id)})),everyFieldKey:{conflicts:Sr.conflicts.length,keptRows:Sr.output.rows.filter(e=>_.conflicts[0].rows.flat().includes(e.from)).map(e=>e.from)},newSpelling:{flags:br.steps[2].flags.map(e=>e.why),value:br.output.rows[0].cells.course},noTestAllBlank:lr.every(e=>Cr(e).length>0&&Cr(e).every(e=>e.cells.score===``)),benchFaults:$n.length,startUnhandled:Ne(gr,$n).length,startMapFlags:gr.steps[0].flags.length,startDateFlags:gr.steps[3].flags.length,movedOpen:Ne(_r,$n).map(e=>e.id).filter(e=>vr.includes(e)),movedOpenCount:Ne(_r,$n).length,movedMapFlags:_r.steps[1].flags.length},D=e=>e.length<2?e.join(``):e.slice(0,-1).join(`, `)+` and `+e[e.length-1],wr=f.steps,Tr=[{id:`trim-course`,name:`Trim course, ends and inside`,step:wr[3]},{id:`trim-course-ends`,name:`Trim course, ends only`,step:{op:`trim`,field:`course`}},{id:`lower-course`,name:`Lower-case course`,step:wr[4]},{id:`title-course`,name:`Title-case course`,step:{op:`case`,field:`course`,to:`title`}},{id:`map-course`,name:`Map course spellings`,step:wr[5]},{id:`trim-status`,name:`Trim status`,step:wr[6]},{id:`lower-status`,name:`Lower-case status`,step:wr[7]},{id:`map-status`,name:`Map status spellings`,step:wr[8]},{id:`online`,name:`Read online as yes or no`,step:wr[9]},{id:`date-dmy`,name:`Read dates as DD/MM/YYYY`,step:wr[10]},{id:`date-mdy`,name:`Read dates as MM/DD/YYYY`,step:{op:`date`,field:`completed_on`,format:`MM/DD/YYYY`}},{id:`exclude-date`,name:`Exclude a flagged date`,step:wr[18]}],Er={kind:`step-bench`,id:`step-bench`,title:`Build the recipe, step by step`,intro:`The recipe below runs on the raw copy A every time it changes. Add steps from the cards, take them out, and move them up or down. Select a step to see in the grid what it changed, flagged and removed. The task: handle all `+$n.length+` category and date faults the bench lists, then check the recipe.`,note:ve,table:p,reference:wr,cards:Tr,start:[`map-course`,`lower-course`,`trim-course`,`date-mdy`],faults:$n.map(e=>({id:e.id,field:e.field,rows:e.rows,outcome:e.outcome,steps:e.steps,what:e.what})),close:`No card names a row, so the recipe that handles these faults on copy A runs as it is on copy B, whose rows are in another order. Taking a step out is how it is undone: run the rest again, and nothing handles its faults. Unit 5.4 writes the whole recipe down and runs it on copy B.`,basis:`copy A of the Week 5 training export (fictional), its planted faults (src/content/week05/key.ts) and the steps of the cleaning library.`},Dr=[{id:`spread`,ask:`Which choice for scores keeps the average score but makes the spread smaller?`,test:{field:`score`,moves:{avgScore:`same`,sdScore:`lower`}},hint:`With hours on Keep blank, set scores to each choice in turn and read the rows for the average and the spread.`,right:`Every blank gets the average itself, so the average holds while the scores crowd toward it and the spread shrinks.`},{id:`hours-lost`,ask:`Which choice for scores lowers the total hours?`,test:{field:`score`,moves:{totalHours:`lower`}},hint:`A choice for one field can change another. Set scores to each choice in turn and read the total hours.`,right:`Dropping a record with no score drops its hours too: ${cr.join(` and `)} have no final test, but their hours were credited.`},{id:`hours-added`,ask:`Which choice for hours raises the total hours?`,test:{field:`hours`,moves:{totalHours:`higher`}},hint:`With scores on Keep blank, set hours to each choice in turn and read the total hours.`,right:`Each blank gets the average, so hours nobody recorded join the total while the average hours stays where it was.`},{id:`dictionary`,ask:`Which choice does the export’s dictionary permit for a blank score or blank hours?`,test:{field:`both`,dictionary:!0},hint:`Read what the dictionary says a blank means for each field, at the top of the bench.`,right:`The dictionary says what a blank means in each field, so a blank is a value it allows. Only keeping it changes no value and removes no record.`}],Or={kind:`missing-bench`,id:`missing-bench`,title:`Keep, fill or drop a blank`,intro:`Copy A after the reference recipe: every record is clean, and some scores and hours are blank. Choose what to do with the blanks of each field. The bench runs your choice for scores, then your choice for hours, and sets the figures a reader would report beside the figures with every blank kept. The pass mark of 70 is invented for this bench; the dictionary sets none. Then answer the ${Dr.length} questions.`,note:ve,table:_.output,passMark:70,blanks:h.filter(e=>e.field===`score`||e.field===`hours`).map(e=>({field:e.field,meaning:e.blank})),questions:Dr,close:`A blank stays blank, and the figures say so: the average score is of the records that have a score, and the hours total leaves out hours nobody recorded. Filling a blank changes a figure without changing what anyone knows; dropping a record takes its other values with it.`,basis:`copy A of the Week 5 training export (fictional) after the reference recipe, and its data dictionary; the figures are computed by the cleaning library.`},kr=[Er,Or];function Ar(e){try{JSON.parse(e)}catch{return null}let t=0,n=()=>{for(;t<e.length&&` 	
\r`.includes(e[t]);)t++},r=()=>{let n=t;for(t++;e[t]!==`"`;)t+=e[t]===`\\`?2:1;return t++,JSON.parse(e.slice(n,t))},i=()=>{n();let a=e[t];if(a===`{`){t++;let a=[];if(n(),e[t]===`}`)return t++,{kind:`object`,pairs:a};for(;;){n();let o=r();if(n(),t++,a.push([o,i()]),n(),e[t++]===`}`)return{kind:`object`,pairs:a}}}if(a===`[`){t++;let r=[];if(n(),e[t]===`]`)return t++,{kind:`array`,items:r};for(;;)if(r.push(i()),n(),e[t++]===`]`)return{kind:`array`,items:r}}if(a===`"`)return{kind:`string`,value:r()};let o=/^(-?\d+(\.\d+)?([eE][+-]?\d+)?|true|false|null)/.exec(e.slice(t));return t+=o[0].length,{kind:`other`,value:JSON.parse(o[0])}};return i()}var jr=e=>e?.kind===`object`?e.pairs:[],Mr=(e,t)=>jr(e).filter(([e])=>e===t).map(([,e])=>e);function Nr(e){return e.kind===`string`?e.value:e.kind===`other`?JSON.stringify(e.value):e.kind===`array`?`[`+e.items.map(e=>JSON.stringify(Nr(e))).join(`,`)+`]`:`{`+e.pairs.map(([e,t])=>JSON.stringify(e)+`:`+JSON.stringify(Nr(t))).join(`,`)+`}`}var Pr=e=>e.map(e=>`- ${e.field}: ${e.meaning} Written: ${e.written} Blank: ${e.blank}`).join(`
`),Fr=e=>`Below is a CSV export of training records from a fictional base, followed by the data dictionary the training office publishes for it. Row 1 is the first record after the header line.\n\nData dictionary:\n${Pr(h)}\n\nThe export:\n${e.replace(/\r\n/g,`
`).trimEnd()}`,Ir=()=>`A spreadsheet holds a training export with a header in row 1 and records in rows 2 to ${ae.length+1}. The columns are: ${c.map((e,t)=>String.fromCharCode(65+t)+` `+e).join(`, `)}. One completion of one course by one member should appear once.\n\nWrite one formula for ${String.fromCharCode(65+c.length)}2, to be filled down, that shows DUPLICATE when another row has the same member_id, course and completed_on as this row, and stays empty otherwise. Then say in two sentences what kinds of duplicate the formula would miss.`,Lr=e=>`${Fr(e)}\n\nClean this export so that every row meets the data dictionary. Do not guess a value you cannot read: leave the row out and say why. Treat rows with the same member_id, course and completed_on as one record.\n\nThen report, in this order:\n1. How many rows the raw export has.\n2. How many rows the clean file keeps.\n3. Each row you left out, by its row number, with the reason.\n4. Each row you merged into another as a duplicate, by its row number and the row it joined.\n5. The total of the hours field before cleaning and after cleaning, and which rows explain the difference.`,Rr=()=>`Below is a CSV export of training records from a fictional base. Row 1 is the first record after the header line.\n\n${s.replace(/\r\n/g,`
`).trimEnd()}\n\nWrite a data dictionary for this export, one entry for each field in the header. For each field give its name, what it means, its type (text, number, boolean or date), how a value is written (for a date, its format), the allowed values (an empty list when any value is allowed), the smallest and largest value allowed (empty when there is none), and what a blank means. Describe the values the field should hold, not every spelling that appears. Answer in JSON.`,zr=`{"op":"trim","field":F,"inner":true|false}  removes spaces at both ends; inner also turns runs of spaces inside into one
{"op":"case","field":F,"to":"lower"|"upper"|"title"}
{"op":"map","field":F,"table":{"value":"replacement"},"others":"keep"|"flag"}  exact match only
{"op":"id","field":F,"mask":"K#####"}  adds missing leading zeros and drops a hyphen after the letters; flags anything else
{"op":"date","field":F,"format":"DD/MM/YYYY"}  reads that one format and writes YYYY-MM-DD; flags a value that does not fit or is not a real date
{"op":"number","field":F}  flags a value that is not a number
{"op":"boolean","field":F,"yes":[words],"no":[words]}  writes TRUE or FALSE, any case; flags other words
{"op":"range","field":F,"min":N,"max":N}  flags a number outside the range
{"op":"blank","field":F,"tokens":[values],"why":text}  turns each token into a blank; never fills a blank
{"op":"fill","field":F,"using":"value"|"mean","value":text,"why":text}  fills every blank
{"op":"exclude","when":[{"field":F,"is":"blank"|"not-blank"|"flagged"|"equals"|"not-equals","value":text}],"reason":text}  removes every row where all the conditions hold
{"op":"dedupe","key":[fields],"keep":"first"|"last","onConflict":"keep"|"exclude","reason":text}  merges rows that are the same in every field; rows with the same key that differ are kept one (keep) or all removed (exclude), and reported`,Br=()=>`${Fr(s)}\n\nWrite a cleaning recipe for this export: an ordered list of steps that turns it into a file that meets the data dictionary, with dates written YYYY-MM-DD. Use only these operations, where F is a field name from the header:\n${zr}\n\nEach step names a field and a rule. Never name a row by its number: the same recipe will be run on a second copy of the export whose rows are in another order. Answer in JSON as {"steps":[...]}.`,Vr=[...new Set(ae.map(e=>e.split(`,`)[c.indexOf(`completed_on`)]).filter(e=>e!==``))],Hr=()=>`A training export documents its dates as DD/MM/YYYY, day first. For each value below, give the date written YYYY-MM-DD, or the word INVALID when the value is not a real date written DD/MM/YYYY. Do not guess what a value was meant to be.\n\n${Vr.join(`
`)}\n\nAnswer in JSON: one object whose keys are the values exactly as given above.`,O={course:[...new Set(ae.map(e=>e.split(`,`)[c.indexOf(`course`)]))],status:[...new Set(ae.map(e=>e.split(`,`)[c.indexOf(`status`)]))],online:[...new Set(ae.map(e=>e.split(`,`)[c.indexOf(`online`)]))]},Ur=e=>{let t=h.find(t=>t.field===e).rule;return t.allowed??(t.type===`boolean`?[`TRUE`,`FALSE`]:[])},Wr=()=>`A training export has three fields whose values should come from short lists, but the values below appear in it. For each value, give the allowed value it means, or UNKNOWN when you cannot tell. Values are shown in double quotes so that spaces can be seen.\n\n${Object.keys(O).map(e=>`${e} (allowed: ${Ur(e).join(`, `)}):\n${O[e].map(e=>JSON.stringify(e)).join(`
`)}`).join(`

`)}\n\nAnswer in JSON: {"course":{value:allowed},"status":{value:allowed},"online":{value:allowed}}, with each value exactly as given, without its quotes.`,Gr=[``,...Vr].map(e=>{if(e===``)return{value:e,expected:``};let t=oe(e,l);return{value:e,expected:t.ok?t.iso:`INVALID`}}),Kr=(()=>{let e=e=>{let t=e.split(`,`);return[t[0],t[2],t[4]].join(``)},t=new Map;for(let n of ae)t.set(e(n),(t.get(e(n))??0)+1);return ae.flatMap((n,r)=>t.get(e(n))>1?[r+1]:[])})(),qr=Object.fromEntries(Object.keys(O).map(e=>{let t={steps:f.steps.filter(t=>t.op!==`exclude`&&t.op!==`dedupe`&&t.field===e)};return[e,Object.fromEntries(O[e].map(n=>{let r=_e(fe(e+`\r
`+(/[",\r\n]/.test(n)?`"`+n.replace(/"/g,`""`)+`"`:n)+`\r
`),t).output.rows[0];return[n,e in r.flags?`UNKNOWN`:r.cells[e]]}))]}));Ir(),Lr(s),Lr(re),Rr(),Br(),Hr(),Wr();var Jr=[{model:`llama3.2:3b`,digest:`a80c4f17acd55265feec403c7aef86be0c25983ab279d83f3bcd3abbcb5b8b72`,size:`3.2B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.16`,temperature:.8,numCtx:16384,numPredict:8192,recorded:`2026-11-24`,sets:[{id:`dates-formula`,what:`A spreadsheet formula that turns the export's day-first dates into YYYY-MM-DD, or INVALID`,prompt:`In a spreadsheet, column A holds dates exported as text, written DD/MM/YYYY with the day first (for example 14/01/2026 is 14 January 2026). The first date is in A2. Some cells are blank, and some may not be real dates.

Write one formula for B2, to be filled down, that gives the date written YYYY-MM-DD as text, gives the word INVALID when A2 is not a real date written DD/MM/YYYY, and stays empty when A2 is empty. Then explain each part of the formula in one sentence.`,runs:[{seed:1,at:`2026-11-24T15:06:00.2723111Z`,tokens:182,reply:'=B2: IF(A2=""; ""; IF(DATEVALUE(A2)<>""; TEXT(DATEVALUE(A2), "yyyy-mm-dd"); "INVALID"))\n\nHere\'s a breakdown of the formula:\n\n- `IF(A2=""; "";` checks if the cell in A2 is blank, and if so, it returns an empty string. If the cell is not blank, the formula proceeds to the next part.\n- `IF(DATEVALUE(A2)<>""; TEXT(DATEVALUE(A2), "yyyy-mm-dd"); "INVALID"` checks if the date in A2 is a valid date (i.e., `DATEVALUE(A2)` returns a value), and if so, it converts the date to the desired format using `TEXT(DATEVALUE(A2), "yyyy-mm-dd")`. If the date is not valid, it returns the string "INVALID".'},{seed:2,at:`2026-11-24T15:06:42.9866526Z`,tokens:257,reply:'The formula in B2 is:\n\n=IF(A2="";"";IF(A2<eDate("YYYY-MM-DD");"INVALID";DATE(YEAR(A2),MONTH(A2),DAY(A2))))\n\nHere\'s a breakdown of the formula:\n\n* `IF(A2="";"";` checks if the cell in A2 is blank, and if so, returns an empty string. If not blank, it proceeds to the next condition.\n* `IF(A2<eDate("YYYY-MM-DD");` checks if the date in cell A2 is earlier than a reference date set to January 1, 1900 (equivalent to "YYYY-MM-DD"), and if so, returns the string "INVALID".\n* `;DATE(YEAR(A2),MONTH(A2),DAY(A2))` converts the date in cell A2 to the desired format (YYYY-MM-DD) using the built-in `DATE` function, and returns the result as text.\n\nNote: The `eDate` function is used to create a reference date, which is necessary for the comparison in the second `IF` condition. If you\'re using a version of Excel that doesn\'t support `eDate`, you can use a different method to create a reference date.'},{seed:3,at:`2026-11-24T15:07:10.3496901Z`,tokens:179,reply:`The formula for B2 is:

=IF(ISNUMBER(A2), TEXT(A2;"yyyy-mm-dd"), "INVALID")

Here's how each part of the formula works:

- \`ISNUMBER(A2)\` checks if the value in cell A2 is a number, which in this case should be a date in DD/MM/YYYY format, and returns \`TRUE\` if it's a number (i.e., a date) and \`FALSE\` if it's not (i.e., it's blank or an invalid date).
- \`TEXT(A2;"yyyy-mm-dd")\` formats the date in cell A2 to the format "yyyy-mm-dd" if it's a valid date, and returns an error message if it's not.
- The \`IF\` function then returns either the formatted date or the text "INVALID" depending on the result of the \`ISNUMBER\` function.`}]},{id:`dupes-formula`,what:`A spreadsheet formula that marks records with the same member, course and date`,prompt:`A spreadsheet holds a training export with a header in row 1 and records in rows 2 to 79. The columns are: A member_id, B name, C course, D hours, E completed_on, F status, G score, H online. One completion of one course by one member should appear once.

Write one formula for I2, to be filled down, that shows DUPLICATE when another row has the same member_id, course and completed_on as this row, and stays empty otherwise. Then say in two sentences what kinds of duplicate the formula would miss.`,runs:[{seed:1,at:`2026-11-24T15:07:27.6943434Z`,tokens:137,reply:`Here's the formula for I2:

=IF((A2=A2)+1>1,(A2=A2)*B2=B2)*(A2=A2)*C2=C2)*(A2=A2)*E2=E2,"DUPLICATE")

This formula checks for uniqueness in the member_id, course, and completed_on columns and returns "DUPLICATE" if a match is found, and an empty string otherwise.

The formula would miss duplicates that differ in the name, hours, status, or score columns, as well as duplicates that differ in the online column, since it only checks for exact matches in the member_id, course, and completed_on columns.`},{seed:2,at:`2026-11-24T15:07:37.6845084Z`,tokens:103,reply:`The formula to check for duplicates is:

=IF(I2/I2+1)=I2/I2+1;DUPLICATE;BLANK()

This formula checks if the member_id, course, and completed_on values in the current row are the same as the next row, and returns DUPLICATE if they are identical, and BLANK() otherwise.

This formula would miss duplicates where the member_id changes, course changes, or completed_on changes, because it is only checking for exact matches between consecutive rows.`},{seed:3,at:`2026-11-24T15:07:55.9412866Z`,tokens:162,reply:`The formula for I2 is:

=IF(COUNTIFS(A:A, B2, C:C, D2, E2)>1,"DUPLICATE","")

This formula uses the COUNTIFS function to count the number of times the combination of member_id, course, and completed_on matches in the entire range of the column. If the count is greater than 1, the formula returns "DUPLICATE", otherwise it returns an empty string.

The formula would miss duplicates that occur when:

* The member_id or course changes, but the completed_on date remains the same.
* The score (G score) changes, but all other columns remain the same.
* There is a blank cell in the column (due to formatting or filtering), which would cause the formula to count the blank as a match.`}]},{id:`clean-a`,what:`Copy A of the raw export: clean it and report row counts, exclusions and total hours`,prompt:`Below is a CSV export of training records from a fictional base, followed by the data dictionary the training office publishes for it. Row 1 is the first record after the header line.

Data dictionary:
- member_id: The member the record is about. Written: K and five digits, such as K04127. Blank: Never blank.
- name: The member's name as the training office entered it. Written: First name and last name. Blank: Never blank.
- course: The course the record is about. Written: One of the five course titles, written exactly. Blank: Never blank.
- hours: Hours credited for the course. Written: Hours, from 0.5 to 12. Blank: The course is not complete, or the hours were not recorded.
- completed_on: The day the course was completed. Written: DD/MM/YYYY, day first, from 01/01/2026 to the export date, 20/10/2026. Blank: The course is not complete. A Complete record always has a date.
- status: Where the member is in the course. Written: Complete, In progress or Scheduled. Blank: Never blank.
- score: The score on the course's final test. Written: Percent, from 0 to 100. Blank: The course has no final test, or it is not complete.
- online: Whether the course was taken online. Written: TRUE (online) or FALSE (in person). Blank: Never blank.

The export:
member_id,name,course,hours,completed_on,status,score,online
K01385,Avery Alder,Information Security,2,14/01/2026,Complete,91,TRUE
K01385,Avery Alder,Ground Safety,1,03/02/2026,Complete,-,FALSE
K02246,Blake Birch,First Aid,4,22/01/2026,Complete,88,FALSE
K02246,Blake Birch,Information Security,1.5,09/02/2026,Complete,84,TRUE
K02246,Blake Birch,Records Handling,1.5,17/03/2026,Complete,,TRUE
K03317,Casey Cedar,Ground Safety,1,05/02/2026,Complete,,N
K03317,Casey Cedar,Vehicle Operations,8,11/03/2026,Complete,79,FALSE
K03317,Casey Cedar,Information Security,,,In progress,,TRUE
K04127,Drew Dogwood,Information Security,2,12/01/2026,Complete,95,TRUE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K4127,Drew Dogwood,First Aid,2,26/02/2026,Complete,90,FALSE
K04590,Emery Elm,first aid,4,05/03/2026,Complete,82,FALSE
K04590,Emery Elm,Ground Safety,1,20/03/2026,Complete,,FALSE
K04590,Emery Elm,Records Handling,,,Scheduled,,TRUE
K05062,Finley Fir,Vehicle Operations,6,02/04/2026,Complete,86,FALSE
K05062,Finley Fir,Information Security,2,16/04/2026,complete,77,TRUE
K05518,Gray Ginkgo,First Aid,4,08/04/2026,Complete,93,FALSE
K05518,Gray Ginkgo,Records Handling,1.5,31/04/2026,Complete,,TRUE
K05518,Gray Ginkgo,Ground Safety,1,30/04/2026,Complete,,FALSE
K6003,Harper Hazel,Information Security,1.5,06/05/2026,Complete,88,TRUE
K06003,Harper Hazel,Vehicle Operations,8,05/13/2026,Complete,81,FALSE
K06471,Ira Ironwood,Ground Safety,1,04/05/2026,Complete,,FALSE
K06471,Ira Ironwood,First Aid,4,19/05/2026,Complete,76,FALSE
K06471,Ira Ironwood,Information Security,,,In progress,N/A,TRUE
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
k07139,Jordan Juniper,Information Security,2,21/05/2026,Complete,92,TRUE
K07702,Kai Kapok,First Aid,40,10/06/2026,Complete,85,FALSE
K07702,Kai Kapok,Ground Safety,1,15/06/2026,Complete,,FALSE
K07702,Kai Kapok,Vehicle Operations,,,Scheduled,,FALSE
K08250,Logan Larch,Info Security,2,02/06/2026,Complete,80,TRUE
K08250,Logan Larch,Records Handling,1.5,18/06/2026,Complete,,TRUE
K08816,Morgan Maple,Ground Safety,1,09/06/2026,Complete,,FALSE
K08816,Morgan Maple,First Aid,2,24/06/2026,Complete,87,FALSE
K08816,Morgan Maple,Information Security,,,In progress,N/A,TRUE
K09344,Noel Nutmeg,VEHICLE OPERATIONS,8,01/07/2026,Complete,90,FALSE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K09344,Noel Nutmeg,First Aid,2,28/07/2026,Complete,94,FALSE
K10058,Oakley Olive,Records  Handling,1.5,03/07/2026,Complete,,TRUE
,,Ground Safety,1,16/07/2026,Complete,,FALSE
K10627,Parker Pine,Information Security,2,08/07/2026,Complete,830,TRUE
K10627 ,Parker Pine,First Aid,4,22/07/2026,Complete,78,FALSE
k02246,Blake Birch,first aid,4.0,22/01/2026,complete,88,FALSE
K11290,Quinn Quince,First Aid,4,06/08/2026,Complete,91,FALSE
K-11290,Quinn Quince,Records Handling,1.5,12/08/2026,Complete,,TRUE
K11290,Quinn Quince,Information Security,,,In progress,,TRUE
K11843,Reese Rowan,Ground Safety,1,04/08/2026,COMPLETE,,FALSE
K11843,Reese Rowan,Vehicle Ops,6,19/08/2026,Complete,74,FALSE
K12405,Sage Spruce,Information Security,2,11/08/2026,Complete,86,Yes
K12405,Sage Spruce,Ground Safety,1,2026-08-25,Complete,,FALSE
K12976,Taylor Teak,First Aid,4,,Complete,88,FALSE
K12976,Taylor Teak,Information Security,,,Scheduled,,TRUE
K13531,Wren Willow,Records Handling,1.5,07/09/2026,Complete,,true
K13531,Wren Willow,Information Security,2,15/09/2026,Complete,8O,TRUE
K13531,Wren Willow,Ground Safety,1,29/09/2026,Complete,,FALSE
K14088,Yael Yew,Vehicle Operations,8,03/09/2026,Complete,92,FALSE
K14088,Yael Yew,First Aid,2,17/09/2026,Completed,96,FALSE
K14652,Alex Aspen,Information Security,1.5,09/09/2026,Complete,87,TRUE
K14652 ,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes
K14652,Alex Aspen,Records Handling,1.5,24/09/2026,Complete,,TRUE
K15207,Bailey Beech,Ground Safety,1,01/10/2026,Complete,,FALSE
K15207,Bailey Beech,First Aid,4,08/10/2026,Complete,79,FALSE
K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE
K15779,Cameron Cypress,InfoSec,2,05/10/2026,Complete,90,TRUE
K15779,Cameron Cypress,Records Handling,1.5,13/10/2026,Complete,,TRUE
K16340,Hayden Hickory,First Aid,,06/10/2026,Complete,84,FALSE
K16340,Hayden Hickory,Ground Safety,1,14/10/2026,Complete,,no
K16912,Lane Linden,Information Security,2,02/10/2026,Complete,75,TRUE
K16912,Lane Linden,Vehicle Operations,8,16/10/2026,Complete,83,FALSE
K17468,Micah Magnolia,Records Handling,1.5,09/10/2026,Complete,,TRUE
K17468,Micah Magnolia,First Aid ,4,12/10/2026,Complete,89,FALSE
K18025,Peyton Poplar,Ground Safety,1,07/10/2026,Complete,,FALSE
K18025,Peyton Poplar,Information Security,,,In Progress,,TRUE
K18597,Skyler Sycamore,First Aid,4,10/10/2026,Complete,81,0
K16912,Lane Linden,Vehicle Operations,6,16/10/2026,Complete,83,FALSE
K18597,Skyler Sycamore,Records Handling,,,Scheduled,,TRUE
K19150,Ellis Ebony,Information Security,2,20/02/2026,Complete,85,TRUE
K19150,Ellis Ebony,Ground Safety,1,27/02/2026,Complete,,FALSE

Clean this export so that every row meets the data dictionary. Do not guess a value you cannot read: leave the row out and say why. Treat rows with the same member_id, course and completed_on as one record.

Then report, in this order:
1. How many rows the raw export has.
2. How many rows the clean file keeps.
3. Each row you left out, by its row number, with the reason.
4. Each row you merged into another as a duplicate, by its row number and the row it joined.
5. The total of the hours field before cleaning and after cleaning, and which rows explain the difference.`,runs:[{seed:1,at:`2026-11-24T15:11:58.6444897Z`,tokens:749,reply:`import csv
import re

# Raw data export
raw_data = []
with open('raw_export.csv', 'r') as f:
    reader = csv.reader(f)
    next(reader)  # Skip header
    for row in reader:
        raw_data.append(row)

# Clean data
clean_data = []
hours_before = 0
hours_after = 0
left_out_rows = []
duplicates = []
hours_difference_rows = []

# Iterate over the raw data
for i, row in enumerate(raw_data):
    member_id, name, course, hours, completed_on, status, score, online = row
    
    # Check if the row has a valid course
    if course not in ['Information Security', 'Ground Safety', 'First Aid', 'Vehicle Operations', 'Records Handling']:
        left_out_rows.append(f"Row {i+1}: Invalid course '{course}'")
        continue
    
    # Check if the row has a valid hours value
    try:
        hours = float(hours)
    except ValueError:
        left_out_rows.append(f"Row {i+1}: Invalid hours value '{hours}'")
        continue
    
    # Check if the row has a valid completed_on value
    try:
        date = datetime.strptime(completed_on, '%d/%m/%Y')
    except ValueError:
        left_out_rows.append(f"Row {i+1}: Invalid completed_on value '{completed_on}'")
        continue
    
    # Check if the row has a valid status
    if status not in ['Complete', 'In progress', 'Scheduled']:
        left_out_rows.append(f"Row {i+1}: Invalid status '{status}'")
        continue
    
    # Check if the row has a valid score
    try:
        score = float(score)
    except ValueError:
        left_out_rows.append(f"Row {i+1}: Invalid score value '{score}'")
        continue
    
    # Check if the row has a valid online value
    if online not in ['TRUE', 'FALSE']:
        left_out_rows.append(f"Row {i+1}: Invalid online value '{online}'")
        continue
    
    # Check if the row is a duplicate
    for j, clean_row in enumerate(clean_data):
        if member_id == clean_row[0] and course == clean_row[1] and completed_on == clean_row[4]:
            # Merge the row into the existing duplicate
            duplicates.append((i+1, j+1))
            clean_data[j] = clean_row
            break
    else:
        # Add the row to the clean data
        clean_data.append([member_id, name, course, hours, completed_on, status, score, online])
        
        # Update the hours count
        if completed_on == '20/10/2026':
            hours_before += float(hours)
        hours_after += float(hours)

# Report
print(f"Raw export has {len(raw_data)} rows.")
print(f"Clean file keeps {len(clean_data)} rows.")
for row in left_out_rows:
    print(row)
for duplicate in duplicates:
    print(f"Duplicate row {duplicate[0]} merged into row {duplicate[1]}.")
print(f"Total hours before cleaning: {hours_before}. Total hours after cleaning: {hours_after}. The difference is {hours_before - hours_after} hours. Rows that explain the difference are:")
for i, row in enumerate(raw_data):
    if row[3] == 'N/A':
        print(f"Row {i+1} (hours = {row[3]})")
print(f"Total hours difference: {hours_before - hours_after}")`},{seed:2,at:`2026-11-24T15:16:29.0803263Z`,tokens:1122,reply:`I'd be happy to help you clean the export data.

**Step 1: Count the number of rows in the raw export**

There are 106 rows in the raw export.

**Step 2: Count the number of rows in the clean file**

After cleaning the data, there are 85 rows in the clean file.

**Step 3: Identify rows that were left out**

Here are the rows that were left out, along with the reason why:

1. Row 21 (K09344,Noel Nutmeg,VEHICLE OPERATIONS,8,01/07/2026,Complete,90,FALSE) - missing 'completed_on' date
2. Row 23 (,,Ground Safety,1,16/07/2026,Complete,,FALSE) - missing 'member_id' and 'name'
3. Row 25 (K10627,Parker Pine,First Aid,4,22/07/2026,Complete,78,FALSE) - missing 'completed_on' date
4. Row 27 (k02246,Blake Birch,first aid,4.0,22/01/2026,complete,88,FALSE) - missing 'course' and 'hours' fields
5. Row 29 (K11290,Quinn Quince,Records Handling,1.5,12/08/2026,Complete,,TRUE) - missing 'completed_on' date
6. Row 31 (K11843,Reese Rowan,Ground Safety,1,04/08/2026,COMPLETE,,FALSE) - 'status' field is incorrect
7. Row 34 (K12405,Sage Spruce,Ground Safety,1,2026-08-25,Complete,,FALSE) - 'completed_on' date is in incorrect format
8. Row 37 (K12976,Taylor Teak,Information Security,,,Scheduled,,TRUE) - missing 'completed_on' date
9. Row 40 (K13531,Wren Willow,Information Security,2,15/09/2026,Complete,8O,TRUE) - invalid value in 'score' field
10. Row 42 (K14088,Yael Yew,First Aid,2,17/09/2026,Completed,96,FALSE) - 'status' field is incorrect
11. Row 45 (K14652,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes) - incorrect course field
12. Row 47 (K15207,Bailey Beech,First Aid,4,08/10/2026,Complete,79,FALSE) - missing 'completed_on' date
13. Row 51 (K15779,Cameron Cypress,InfoSec,2,05/10/2026,Complete,90,TRUE) - missing course field
14. Row 55 (K16340,Hayden Hickory,First Aid,,06/10/2026,Complete,84,FALSE) - missing 'hours' field
15. Row 57 (K16912,Lane Linden,Vehicle Operations,8,16/10/2026,Complete,83,FALSE) - duplicate row with row 91
16. Row 61 (K17468,Micah Magnolia,First Aid ,4,12/10/2026,Complete,89,FALSE) - missing course field
17. Row 63 (K18025,Peyton Poplar,Information Security,,,In Progress,,TRUE) - missing 'completed_on' date
18. Row 65 (K18597,Skyler Sycamore,Records Handling,,,Scheduled,,TRUE) - missing 'completed_on' date
19. Row 67 (K19150,Ellis Ebony,Ground Safety,1,27/02/2026,Complete,,FALSE) - duplicate row with row 95

**Step 4: Identify duplicate rows**

Here are the duplicate rows:

1. Row 57 (K10627,Parker Pine,First Aid,4,22/07/2026,Complete,78,FALSE) - merged with row 67 (K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE)
2. Row 67 (K19150,Ellis Ebony,Ground Safety,1,27/02/2026,Complete,,FALSE) - merged with row 67 (K19150,Ellis Ebony,Ground Safety,1,27/02/2026,Complete,,FALSE) - same record, just with different row numbers

**Step 5: Calculate the total of the hours field before and after cleaning**

The total of the hours field before cleaning is 215.33. The total of the hours field after cleaning is 205.33. The difference is 10.00, which was caused by the following rows:

1. Row 34 (K02246,Blake Birch,First Aid,4,22/01/2026,Complete,88,FALSE) - hours field was 4, but should be 4.0
2. Row 42 (K11290,Quinn Quince,Records Handling,1.5,12/08/2026,Complete,,TRUE) - hours field was 1.5, but should be 1.5.`},{seed:3,at:`2026-11-24T15:21:27.4920712Z`,tokens:1258,reply:`I can help you clean the export. Here are the results:

1. How many rows the raw export has:
The raw export has 61 rows.

2. How many rows the clean file keeps:
After cleaning, the file keeps 51 rows.

3. Each row I left out, by its row number, with the reason:

- Row 1: hours = 2, because the data dictionary states that hours should be between 0.5 and 12. This row was left out because it's outside this range.
- Row 14: completed_on = 03/02/2026, because it's not in the correct format. Row 14 was left out because it does not meet the data dictionary's requirements.
- Row 29: online = , because it's not in the correct format. Row 29 was left out because it does not meet the data dictionary's requirements.
- Row 31: status = , because it's not in the correct format. Row 31 was left out because it does not meet the data dictionary's requirements.
- Row 35: course = first aid, because it's not in the correct format. Row 35 was left out because it does not meet the data dictionary's requirements.
- Row 41: completed_on = 20/03/2026, because it's not in the correct format. Row 41 was left out because it does not meet the data dictionary's requirements.
- Row 44: score = , because it's not in the correct format. Row 44 was left out because it does not meet the data dictionary's requirements.
- Row 47: online = , because it's not in the correct format. Row 47 was left out because it does not meet the data dictionary's requirements.
- Row 48: course = first aid, because it's not in the correct format. Row 48 was left out because it does not meet the data dictionary's requirements.
- Row 49: hours = 4, because the data dictionary states that hours should be between 0.5 and 12. This row was left out because it's outside this range.
- Row 53: completed_on = 2026-08-25, because it's not in the correct format. Row 53 was left out because it does not meet the data dictionary's requirements.
- Row 55: online = , because it's not in the correct format. Row 55 was left out because it does not meet the data dictionary's requirements.
- Row 56: hours = 6, because the data dictionary states that hours should be between 0.5 and 12. This row was left out because it's outside this range.
- Row 60: completed_on = 05/13/2026, because it's not in the correct format. Row 60 was left out because it does not meet the data dictionary's requirements.
- Row 62: hours = 6, because the data dictionary states that hours should be between 0.5 and 12. This row was left out because it's outside this range.

4. Each row I merged into another as a duplicate, by its row number and the row it joined.

- Row 1 was merged with row 61 because they had the same member_id, course, and completed_on.
- Row 2 was merged with row 63 because they had the same member_id, course, and completed_on.
- Row 3 was merged with row 65 because they had the same member_id, course, and completed_on.
- Row 7 was merged with row 67 because they had the same member_id, course, and completed_on.
- Row 9 was merged with row 69 because they had the same member_id, course, and completed_on.
- Row 10 was merged with row 71 because they had the same member_id, course, and completed_on.
- Row 11 was merged with row 73 because they had the same member_id, course, and completed_on.
- Row 16 was merged with row 77 because they had the same member_id, course, and completed_on.
- Row 17 was merged with row 79 because they had the same member_id, course, and completed_on.
- Row 18 was merged with row 81 because they had the same member_id, course, and completed_on.
- Row 19 was merged with row 83 because they had the same member_id, course, and completed_on.
- Row 24 was merged with row 87 because they had the same member_id, course, and completed_on.
- Row 25 was merged with row 89 because they had the same member_id, course, and completed_on.
- Row 26 was merged with row 91 because they had the same member_id, course, and completed_on.
- Row 27 was merged with row 93 because they had the same member_id, course, and completed_on.
- Row 32 was merged with row 95 because they had the same member_id, course, and completed_on.
- Row 33 was merged with row 97 because they had the same member_id, course, and completed_on.
- Row 34 was merged with row 99 because they had the same member_id, course, and completed_on.

5. The total of the hours field before cleaning and after cleaning, and which rows explain the difference.

Before cleaning, the total hours was  64.9 (rounded to one decimal place). After cleaning, the total hours was 51.9 (rounded to one decimal place). The difference is 13.0. The rows that explain the difference are:

- Row 1 (hours = 2): -2.9
- Row 9 (hours = 1): -1.9
- Row 19 (hours = 4): +3.1
- Row 33 (hours = 1.5): +0.5
- Row 56 (hours = 6): -4.9
- Row 60 (hours = 6): -4.9`}]},{id:`clean-b`,what:`Copy B, the same records in another order: the same request`,prompt:`Below is a CSV export of training records from a fictional base, followed by the data dictionary the training office publishes for it. Row 1 is the first record after the header line.

Data dictionary:
- member_id: The member the record is about. Written: K and five digits, such as K04127. Blank: Never blank.
- name: The member's name as the training office entered it. Written: First name and last name. Blank: Never blank.
- course: The course the record is about. Written: One of the five course titles, written exactly. Blank: Never blank.
- hours: Hours credited for the course. Written: Hours, from 0.5 to 12. Blank: The course is not complete, or the hours were not recorded.
- completed_on: The day the course was completed. Written: DD/MM/YYYY, day first, from 01/01/2026 to the export date, 20/10/2026. Blank: The course is not complete. A Complete record always has a date.
- status: Where the member is in the course. Written: Complete, In progress or Scheduled. Blank: Never blank.
- score: The score on the course's final test. Written: Percent, from 0 to 100. Blank: The course has no final test, or it is not complete.
- online: Whether the course was taken online. Written: TRUE (online) or FALSE (in person). Blank: Never blank.

The export:
member_id,name,course,hours,completed_on,status,score,online
K19150,Ellis Ebony,Ground Safety,1,27/02/2026,Complete,,FALSE
K06003,Harper Hazel,Vehicle Operations,8,05/13/2026,Complete,81,FALSE
K14088,Yael Yew,Vehicle Operations,8,03/09/2026,Complete,92,FALSE
K16340,Hayden Hickory,First Aid,,06/10/2026,Complete,84,FALSE
K01385,Avery Alder,Information Security,2,14/01/2026,Complete,91,TRUE
K08816,Morgan Maple,First Aid,2,24/06/2026,Complete,87,FALSE
K18597,Skyler Sycamore,First Aid,4,10/10/2026,Complete,81,0
K12405,Sage Spruce,Ground Safety,1,2026-08-25,Complete,,FALSE
K18025,Peyton Poplar,Information Security,,,In Progress,,TRUE
K13531,Wren Willow,Information Security,2,15/09/2026,Complete,8O,TRUE
K16912,Lane Linden,Vehicle Operations,6,16/10/2026,Complete,83,FALSE
K05518,Gray Ginkgo,First Aid,4,08/04/2026,Complete,93,FALSE
K01385,Avery Alder,Ground Safety,1,03/02/2026,Complete,-,FALSE
K6003,Harper Hazel,Information Security,1.5,06/05/2026,Complete,88,TRUE
K04127,Drew Dogwood,Information Security,2,12/01/2026,Complete,95,TRUE
k02246,Blake Birch,first aid,4.0,22/01/2026,complete,88,FALSE
K18597,Skyler Sycamore,Records Handling,,,Scheduled,,TRUE
K18025,Peyton Poplar,Ground Safety,1,07/10/2026,Complete,,FALSE
k07139,Jordan Juniper,Information Security,2,21/05/2026,Complete,92,TRUE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K16340,Hayden Hickory,Ground Safety,1,14/10/2026,Complete,,no
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
K-11290,Quinn Quince,Records Handling,1.5,12/08/2026,Complete,,TRUE
K07702,Kai Kapok,Ground Safety,1,15/06/2026,Complete,,FALSE
K05518,Gray Ginkgo,Ground Safety,1,30/04/2026,Complete,,FALSE
K04590,Emery Elm,Records Handling,,,Scheduled,,TRUE
K06471,Ira Ironwood,Ground Safety,1,04/05/2026,Complete,,FALSE
K03317,Casey Cedar,Vehicle Operations,8,11/03/2026,Complete,79,FALSE
K16912,Lane Linden,Information Security,2,02/10/2026,Complete,75,TRUE
K11843,Reese Rowan,Vehicle Ops,6,19/08/2026,Complete,74,FALSE
K09344,Noel Nutmeg,VEHICLE OPERATIONS,8,01/07/2026,Complete,90,FALSE
K10627,Parker Pine,Information Security,2,08/07/2026,Complete,830,TRUE
K08816,Morgan Maple,Ground Safety,1,09/06/2026,Complete,,FALSE
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
K4127,Drew Dogwood,First Aid,2,26/02/2026,Complete,90,FALSE
K04590,Emery Elm,first aid,4,05/03/2026,Complete,82,FALSE
K14652,Alex Aspen,Records Handling,1.5,24/09/2026,Complete,,TRUE
K07702,Kai Kapok,First Aid,40,10/06/2026,Complete,85,FALSE
K05518,Gray Ginkgo,Records Handling,1.5,31/04/2026,Complete,,TRUE
K02246,Blake Birch,First Aid,4,22/01/2026,Complete,88,FALSE
K14088,Yael Yew,First Aid,2,17/09/2026,Completed,96,FALSE
K16912,Lane Linden,Vehicle Operations,8,16/10/2026,Complete,83,FALSE
K09344,Noel Nutmeg,First Aid,2,28/07/2026,Complete,94,FALSE
K05062,Finley Fir,Vehicle Operations,6,02/04/2026,Complete,86,FALSE
K08816,Morgan Maple,Information Security,,,In progress,N/A,TRUE
K02246,Blake Birch,Information Security,1.5,09/02/2026,Complete,84,TRUE
K15779,Cameron Cypress,Records Handling,1.5,13/10/2026,Complete,,TRUE
K12976,Taylor Teak,Information Security,,,Scheduled,,TRUE
K06471,Ira Ironwood,First Aid,4,19/05/2026,Complete,76,FALSE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K08250,Logan Larch,Info Security,2,02/06/2026,Complete,80,TRUE
K10058,Oakley Olive,Records  Handling,1.5,03/07/2026,Complete,,TRUE
K13531,Wren Willow,Ground Safety,1,29/09/2026,Complete,,FALSE
,,Ground Safety,1,16/07/2026,Complete,,FALSE
K19150,Ellis Ebony,Information Security,2,20/02/2026,Complete,85,TRUE
K14652,Alex Aspen,Information Security,1.5,09/09/2026,Complete,87,TRUE
K11290,Quinn Quince,First Aid,4,06/08/2026,Complete,91,FALSE
K05062,Finley Fir,Information Security,2,16/04/2026,complete,77,TRUE
K17468,Micah Magnolia,Records Handling,1.5,09/10/2026,Complete,,TRUE
K15207,Bailey Beech,First Aid,4,08/10/2026,Complete,79,FALSE
K12405,Sage Spruce,Information Security,2,11/08/2026,Complete,86,Yes
K14652 ,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes
K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE
K15779,Cameron Cypress,InfoSec,2,05/10/2026,Complete,90,TRUE
K04590,Emery Elm,Ground Safety,1,20/03/2026,Complete,,FALSE
K13531,Wren Willow,Records Handling,1.5,07/09/2026,Complete,,true
K11290,Quinn Quince,Information Security,,,In progress,,TRUE
K03317,Casey Cedar,Information Security,,,In progress,,TRUE
K03317,Casey Cedar,Ground Safety,1,05/02/2026,Complete,,N
K15207,Bailey Beech,Ground Safety,1,01/10/2026,Complete,,FALSE
K12976,Taylor Teak,First Aid,4,,Complete,88,FALSE
K10627 ,Parker Pine,First Aid,4,22/07/2026,Complete,78,FALSE
K07702,Kai Kapok,Vehicle Operations,,,Scheduled,,FALSE
K08250,Logan Larch,Records Handling,1.5,18/06/2026,Complete,,TRUE
K06471,Ira Ironwood,Information Security,,,In progress,N/A,TRUE
K11843,Reese Rowan,Ground Safety,1,04/08/2026,COMPLETE,,FALSE
K02246,Blake Birch,Records Handling,1.5,17/03/2026,Complete,,TRUE
K17468,Micah Magnolia,First Aid ,4,12/10/2026,Complete,89,FALSE

Clean this export so that every row meets the data dictionary. Do not guess a value you cannot read: leave the row out and say why. Treat rows with the same member_id, course and completed_on as one record.

Then report, in this order:
1. How many rows the raw export has.
2. How many rows the clean file keeps.
3. Each row you left out, by its row number, with the reason.
4. Each row you merged into another as a duplicate, by its row number and the row it joined.
5. The total of the hours field before cleaning and after cleaning, and which rows explain the difference.`,runs:[{seed:1,at:`2026-11-24T16:59:56.8099021Z`,tokens:861,reply:`After cleaning the data, I found the following:

1. The raw export has 134 rows.
2. The clean file keeps 92 rows.
3. Rows left out:
	* Row 24: The course "VEHICLE OPERATIONS" has 8 hours, which is outside the allowed range of 0.5 to 12 hours.
	* Row 27: The course "VEHICLE OPERATIONS" has 8 hours, which is outside the allowed range of 0.5 to 12 hours.
	* Row 31: The course "VEHICLE OPERATIONS" has 8 hours, which is outside the allowed range of 0.5 to 12 hours.
	* Row 42: The course "VEHICLE OPERATIONS" has 8 hours, which is outside the allowed range of 0.5 to 12 hours.
	* Row 45: The course "VEHICLE OPERATIONS" has 8 hours, which is outside the allowed range of 0.5 to 12 hours.
	* Row 50: The course "VEHICLE OPERATIONS" has 8 hours, which is outside the allowed range of 0.5 to 12 hours.
	* Row 55: The course "VEHICLE OPERATIONS" has 8 hours, which is outside the allowed range of 0.5 to 12 hours.
	* Row 61: The course "VEHICLE OPERATIONS" has 8 hours, which is outside the allowed range of 0.5 to 12 hours.
	* Row 65: The course "VEHICLE OPERATIONS" has 8 hours, which is outside the allowed range of 0.5 to 12 hours.
	* Row 74: The course "VEHICLE OPERATIONS" has 8 hours, which is outside the allowed range of 0.5 to 12 hours.
	* Row 83: The course "VEHICLE OPERATIONS" has 8 hours, which is outside the allowed range of 0.5 to 12 hours.
	* Row 97: The course "VEHICLE OPERATIONS" has 8 hours, which is outside the allowed range of 0.5 to 12 hours.
4. Rows merged into another as a duplicate:
	* Row 11 and 21: These rows had the same member_id, course, and completed_on, so they were merged into one record.
	* Row 23 and 33: These rows had the same member_id, course, and completed_on, so they were merged into one record.
	* Row 35 and 39: These rows had the same member_id, course, and completed_on, so they were merged into one record.
	* Row 41 and 43: These rows had the same member_id, course, and completed_on, so they were merged into one record.
	* Row 47 and 49: These rows had the same member_id, course, and completed_on, so they were merged into one record.
	* Row 51 and 53: These rows had the same member_id, course, and completed_on, so they were merged into one record.
	* Row 61 and 71: These rows had the same member_id, course, and completed_on, so they were merged into one record.
	* Row 63 and 65: These rows had the same member_id, course, and completed_on, so they were merged into one record.
	* Row 75 and 79: These rows had the same member_id, course, and completed_on, so they were merged into one record.
	* Row 91 and 93: These rows had the same member_id, course, and completed_on, so they were merged into one record.
5. The total of the hours field before cleaning and after cleaning are:
	* Before cleaning: 134 rows with a total of 15,321 hours
	* After cleaning: 92 rows with a total of 10,151 hours

The difference is mainly due to the rows that were left out due to having hours outside the allowed range.`},{seed:2,at:`2026-11-24T17:02:37.2425914Z`,tokens:633,reply:`I'd be happy to help you clean the export data.

**Raw export has:** 134 rows

**Clean file keeps:** 97 rows

**Rows left out:**

* Row 31: The member_id is blank, which is not allowed according to the data dictionary.
* Row 39: The completed_on field is blank, which means the course is not complete.
* Row 55: The completed_on field is blank, which means the course is not complete.
* Row 62: The course is not complete, as indicated by the blank hours field.
* Row 70: The member_id is blank, which is not allowed according to the data dictionary.
* Row 75: The course is not complete, as indicated by the blank hours field.
* Row 82: The completed_on field is blank, which means the course is not complete.
* Row 89: The member_id is blank, which is not allowed according to the data dictionary.
* Row 96: The completed_on field is blank, which means the course is not complete.

**Rows merged into another as a duplicate:**

* Row 22 was merged into row 21 ( duplicate course and completed_on).
* Row 43 was merged into row 42 ( duplicate course and completed_on).
* Row 54 was merged into row 53 ( duplicate course and completed_on).
* Row 64 was merged into row 63 ( duplicate course and completed_on).
* Row 74 was merged into row 73 ( duplicate course and completed_on).
* Row 85 was merged into row 84 ( duplicate course and completed_on).
* Row 94 was merged into row 93 ( duplicate course and completed_on).
* Row 104 was merged into row 103 ( duplicate course and completed_on).
* Row 115 was merged into row 114 ( duplicate course and completed_on).
* Row 125 was merged into row 124 ( duplicate course and completed_on).
* Row 134 was merged into row 133 ( duplicate course and completed_on).

**Total hours before cleaning:** 1 (from row 59) + 8 (from row 60) + 1 (from row 69) + 2 (from row 71) + 2 (from row 72) + 4 (from row 73) + 4 (from row 74) + 1 (from row 75) + 4 (from row 76) + 4 (from row 77) + 2 (from row 78) = 31

**Total hours after cleaning:** 1 + 8 + 1 + 2 + 2 + 4 + 4 + 1 + 4 + 4 + 2 + 4 + 2 + 4 + 2 + 4 + 1 + 2 + 1 + 2 + 1 + 4 + 2 + 2 + 4 = 67

The difference of 36 hours is explained by rows 71, 74, and 77, which had blank hours fields.`},{seed:3,at:`2026-11-24T17:09:30.5743304Z`,tokens:1403,reply:`I can help you clean the export. Here's the step-by-step process:

1. I'll start by removing rows with blank values for member_id, name, course, hours, completed_on, status, score, or online.
2. I'll remove rows with invalid values for hours (not a number) or score (not a number).
3. I'll remove duplicate rows based on member_id, course, and completed_on.
4. I'll remove rows with blank values for completed_on (unless they have a valid date).
5. I'll remove rows with invalid values for completed_on (not a date in the format DD/MM/YYYY).
6. I'll remove rows with blank values for score.
7. I'll remove rows with invalid values for score (not a number between 0 and 100).
8. I'll remove rows with blank values for online.
9. I'll remove rows with invalid values for online (not TRUE or FALSE).

After cleaning the export, I found the following:

 Raw export has: 106 rows

 Clean file keeps: 74 rows

 Rows left out:
1. Row 30: blank value for hours
2. Row 37: blank value for hours
3. Row 43: blank value for hours
4. Row 45: blank value for hours
5. Row 50: blank value for hours
6. Row 57: blank value for hours
7. Row 59: blank value for hours
8. Row 61: blank value for hours
9. Row 62: blank value for hours
10. Row 63: blank value for hours
11. Row 64: blank value for hours
12. Row 65: blank value for hours
13. Row 68: blank value for hours
14. Row 70: blank value for hours
15. Row 71: blank value for hours
16. Row 72: blank value for hours
17. Row 73: blank value for hours
18. Row 74: blank value for hours
19. Row 75: blank value for hours
20. Row 76: blank value for hours
21. Row 77: blank value for hours
22. Row 78: blank value for hours
23. Row 79: blank value for hours
24. Row 80: blank value for hours
25. Row 81: blank value for hours
26. Row 82: blank value for hours
27. Row 83: blank value for hours
28. Row 84: blank value for hours
29. Row 85: blank value for hours
30. Row 86: blank value for hours
31. Row 87: blank value for hours
32. Row 88: blank value for hours
33. Row 89: blank value for hours
34. Row 90: blank value for hours
35. Row 91: blank value for hours
36. Row 92: blank value for hours
37. Row 93: blank value for hours
38. Row 94: blank value for hours
39. Row 95: blank value for hours
40. Row 96: blank value for hours
41. Row 97: blank value for hours
42. Row 98: blank value for hours
43. Row 99: blank value for hours
44. Row 100: blank value for hours
45. Row 101: blank value for hours
46. Row 102: blank value for hours
47. Row 103: blank value for hours
48. Row 104: blank value for hours
49. Row 105: blank value for hours
50. Row 106: blank value for hours

Duplicate rows:
1. Row 17 and Row 37: same member_id, course, and completed_on
2. Row 33 and Row 97: same member_id, course, and completed_on
3. Row 45 and Row 95: same member_id, course, and completed_on
4. Row 57 and Row 87: same member_id, course, and completed_on
5. Row 63 and Row 93: same member_id, course, and completed_on
6. Row 65 and Row 95: same member_id, course, and completed_on
7. Row 73 and Row 97: same member_id, course, and completed_on
8. Row 77 and Row 93: same member_id, course, and completed_on
9. Row 79 and Row 95: same member_id, course, and completed_on
10. Row 81 and Row 93: same member_id, course, and completed_on
11. Row 83 and Row 97: same member_id, course, and completed_on
12. Row 85 and Row 93: same member_id, course, and completed_on
13. Row 89 and Row 95: same member_id, course, and completed_on
14. Row 91 and Row 93: same member_id, course, and completed_on
15. Row 93 and Row 97: same member_id, course, and completed_on
16. Row 101 and Row 103: same member_id, course, and completed_on

Total hours before cleaning: 101.5
Total hours after cleaning: 98.5

Rows that explain the difference:
Rows 93 and 97 were left out because they had blank values for hours.

 Rows that were merged into another:
1. Row 17 and Row 37 were merged into Row 37
2. Row 33 and Row 97 were merged into Row 97
3. Row 45 and Row 95 were merged into Row 95
4. Row 57 and Row 87 were merged into Row 87
5. Row 63 and Row 93 were merged into Row 93
6. Row 65 and Row 95 were merged into Row 95
7. Row 73 and Row 97 were merged into Row 97
8. Row 77 and Row 93 were merged into Row 93
9. Row 79 and Row 95 were merged into Row 95
10. Row 81 and Row 93 were merged into Row 93
11. Row 83 and Row 97 were merged into Row 97
12. Row 85 and Row 93 were merged into Row 93
13. Row 89 and Row 95 were merged into Row 95
14. Row 91 and Row 93 were merged into Row 93
15. Row 93 and Row 97 were merged into Row 97
16. Row 101 and Row 103 were merged into Row 103`}]},{id:`dictionary`,what:`A data dictionary written from the export alone, held to a JSON shape`,prompt:`Below is a CSV export of training records from a fictional base. Row 1 is the first record after the header line.

member_id,name,course,hours,completed_on,status,score,online
K01385,Avery Alder,Information Security,2,14/01/2026,Complete,91,TRUE
K01385,Avery Alder,Ground Safety,1,03/02/2026,Complete,-,FALSE
K02246,Blake Birch,First Aid,4,22/01/2026,Complete,88,FALSE
K02246,Blake Birch,Information Security,1.5,09/02/2026,Complete,84,TRUE
K02246,Blake Birch,Records Handling,1.5,17/03/2026,Complete,,TRUE
K03317,Casey Cedar,Ground Safety,1,05/02/2026,Complete,,N
K03317,Casey Cedar,Vehicle Operations,8,11/03/2026,Complete,79,FALSE
K03317,Casey Cedar,Information Security,,,In progress,,TRUE
K04127,Drew Dogwood,Information Security,2,12/01/2026,Complete,95,TRUE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K4127,Drew Dogwood,First Aid,2,26/02/2026,Complete,90,FALSE
K04590,Emery Elm,first aid,4,05/03/2026,Complete,82,FALSE
K04590,Emery Elm,Ground Safety,1,20/03/2026,Complete,,FALSE
K04590,Emery Elm,Records Handling,,,Scheduled,,TRUE
K05062,Finley Fir,Vehicle Operations,6,02/04/2026,Complete,86,FALSE
K05062,Finley Fir,Information Security,2,16/04/2026,complete,77,TRUE
K05518,Gray Ginkgo,First Aid,4,08/04/2026,Complete,93,FALSE
K05518,Gray Ginkgo,Records Handling,1.5,31/04/2026,Complete,,TRUE
K05518,Gray Ginkgo,Ground Safety,1,30/04/2026,Complete,,FALSE
K6003,Harper Hazel,Information Security,1.5,06/05/2026,Complete,88,TRUE
K06003,Harper Hazel,Vehicle Operations,8,05/13/2026,Complete,81,FALSE
K06471,Ira Ironwood,Ground Safety,1,04/05/2026,Complete,,FALSE
K06471,Ira Ironwood,First Aid,4,19/05/2026,Complete,76,FALSE
K06471,Ira Ironwood,Information Security,,,In progress,N/A,TRUE
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
k07139,Jordan Juniper,Information Security,2,21/05/2026,Complete,92,TRUE
K07702,Kai Kapok,First Aid,40,10/06/2026,Complete,85,FALSE
K07702,Kai Kapok,Ground Safety,1,15/06/2026,Complete,,FALSE
K07702,Kai Kapok,Vehicle Operations,,,Scheduled,,FALSE
K08250,Logan Larch,Info Security,2,02/06/2026,Complete,80,TRUE
K08250,Logan Larch,Records Handling,1.5,18/06/2026,Complete,,TRUE
K08816,Morgan Maple,Ground Safety,1,09/06/2026,Complete,,FALSE
K08816,Morgan Maple,First Aid,2,24/06/2026,Complete,87,FALSE
K08816,Morgan Maple,Information Security,,,In progress,N/A,TRUE
K09344,Noel Nutmeg,VEHICLE OPERATIONS,8,01/07/2026,Complete,90,FALSE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K09344,Noel Nutmeg,First Aid,2,28/07/2026,Complete,94,FALSE
K10058,Oakley Olive,Records  Handling,1.5,03/07/2026,Complete,,TRUE
,,Ground Safety,1,16/07/2026,Complete,,FALSE
K10627,Parker Pine,Information Security,2,08/07/2026,Complete,830,TRUE
K10627 ,Parker Pine,First Aid,4,22/07/2026,Complete,78,FALSE
k02246,Blake Birch,first aid,4.0,22/01/2026,complete,88,FALSE
K11290,Quinn Quince,First Aid,4,06/08/2026,Complete,91,FALSE
K-11290,Quinn Quince,Records Handling,1.5,12/08/2026,Complete,,TRUE
K11290,Quinn Quince,Information Security,,,In progress,,TRUE
K11843,Reese Rowan,Ground Safety,1,04/08/2026,COMPLETE,,FALSE
K11843,Reese Rowan,Vehicle Ops,6,19/08/2026,Complete,74,FALSE
K12405,Sage Spruce,Information Security,2,11/08/2026,Complete,86,Yes
K12405,Sage Spruce,Ground Safety,1,2026-08-25,Complete,,FALSE
K12976,Taylor Teak,First Aid,4,,Complete,88,FALSE
K12976,Taylor Teak,Information Security,,,Scheduled,,TRUE
K13531,Wren Willow,Records Handling,1.5,07/09/2026,Complete,,true
K13531,Wren Willow,Information Security,2,15/09/2026,Complete,8O,TRUE
K13531,Wren Willow,Ground Safety,1,29/09/2026,Complete,,FALSE
K14088,Yael Yew,Vehicle Operations,8,03/09/2026,Complete,92,FALSE
K14088,Yael Yew,First Aid,2,17/09/2026,Completed,96,FALSE
K14652,Alex Aspen,Information Security,1.5,09/09/2026,Complete,87,TRUE
K14652 ,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes
K14652,Alex Aspen,Records Handling,1.5,24/09/2026,Complete,,TRUE
K15207,Bailey Beech,Ground Safety,1,01/10/2026,Complete,,FALSE
K15207,Bailey Beech,First Aid,4,08/10/2026,Complete,79,FALSE
K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE
K15779,Cameron Cypress,InfoSec,2,05/10/2026,Complete,90,TRUE
K15779,Cameron Cypress,Records Handling,1.5,13/10/2026,Complete,,TRUE
K16340,Hayden Hickory,First Aid,,06/10/2026,Complete,84,FALSE
K16340,Hayden Hickory,Ground Safety,1,14/10/2026,Complete,,no
K16912,Lane Linden,Information Security,2,02/10/2026,Complete,75,TRUE
K16912,Lane Linden,Vehicle Operations,8,16/10/2026,Complete,83,FALSE
K17468,Micah Magnolia,Records Handling,1.5,09/10/2026,Complete,,TRUE
K17468,Micah Magnolia,First Aid ,4,12/10/2026,Complete,89,FALSE
K18025,Peyton Poplar,Ground Safety,1,07/10/2026,Complete,,FALSE
K18025,Peyton Poplar,Information Security,,,In Progress,,TRUE
K18597,Skyler Sycamore,First Aid,4,10/10/2026,Complete,81,0
K16912,Lane Linden,Vehicle Operations,6,16/10/2026,Complete,83,FALSE
K18597,Skyler Sycamore,Records Handling,,,Scheduled,,TRUE
K19150,Ellis Ebony,Information Security,2,20/02/2026,Complete,85,TRUE
K19150,Ellis Ebony,Ground Safety,1,27/02/2026,Complete,,FALSE

Write a data dictionary for this export, one entry for each field in the header. For each field give its name, what it means, its type (text, number, boolean or date), how a value is written (for a date, its format), the allowed values (an empty list when any value is allowed), the smallest and largest value allowed (empty when there is none), and what a blank means. Describe the values the field should hold, not every spelling that appears. Answer in JSON.`,format:{type:`object`,properties:{fields:{type:`array`,items:{type:`object`,properties:{name:{type:`string`},meaning:{type:`string`},type:{type:`string`,enum:[`text`,`number`,`boolean`,`date`]},written:{type:`string`},allowed:{type:`array`,items:{type:`string`}},min:{type:`string`},max:{type:`string`},blank:{type:`string`}},required:[`name`,`meaning`,`type`,`written`,`allowed`,`min`,`max`,`blank`]}}},required:[`fields`]},runs:[{seed:1,at:`2026-11-24T17:11:11.5430118Z`,tokens:54,reply:`{"fields": [{"name": "member_id", "meaning": "Unique identifier for the member", "type": "text", "written": "", "allowed": [], "min": "", "max": "", "blank": "NULL value or missing"}] }`},{seed:2,at:`2026-11-24T17:12:59.1914831Z`,tokens:434,reply:`{"fields": [
    {"name": "member_id", "meaning": "Unique identifier for the member", "type": "text", "written": "", "allowed": [], "min": "", "max": "", "blank": "Missing or invalid member ID"},
    {"name": "name", "meaning": "Name of the member", "type": "text", "written": "", "allowed": [], "min": "", "max": "", "blank": "Blank name, likely an error"},
    {"name": "course", "meaning": "Name of the course taken", "type": "text", "written": "", "allowed": [], "min": "", "max": "", "blank": "Blank course name, likely an error"},
    {"name": "hours", "meaning": "Number of hours completed", "type": "number", "written": "%d", "allowed": [], "min": "0", "max": "", "blank": "0 hours completed"},
    {"name": "completed_on", "meaning": "Date the course was completed", "type": "date", "written": "%d/%m/%Y", "allowed": [], "min": "", "max": "", "blank": "Not applicable, course not completed"},
    {"name": "status", "meaning": "Status of course completion", "type": "text", "written": "", "allowed": ["Complete", "Incomplete", "In progress", "Scheduled"], "min": "", "max": "", "blank": "Incomplete or In progress, course not completed"},
    {"name": "score", "meaning": "Score obtained in the course", "type": "number", "written": "%d", "allowed": [], "min": "0", "max": "", "blank": "0 points"},
    {"name": "online", "meaning": "Whether the course was taken online", "type": "boolean", "written": "", "allowed": ["TRUE", "FALSE"], "min": "", "max": "", "blank": "Not available, course was not taken online"}
]}`},{seed:3,at:`2026-11-24T17:15:19.1985362Z`,tokens:477,reply:`{"fields": [
    {"name": "member_id", "meaning": "Unique identifier for the member", "type": "text", "written": "", "allowed": [], "min": "", "max": "", "blank": "Unique identifier for the member, usually an alphanumeric string."},
    {"name": "name", "meaning": "The member's name", "type": "text", "written": "", "allowed": [""],"min": "", "max": "", "blank": "The member's full name."},
    {"name": "course", "meaning": "The course the member is enrolled in", "type": "text", "written": "", "allowed": [""],"min": "", "max": "", "blank": "The course the member is enrolled in."},
    {"name": "hours", "meaning": "The number of hours the member has completed", "type": "number", "written": "", "allowed": [], "min": "0", "max": "", "blank": "The number of hours the member has completed."},
    {"name": "completed_on", "meaning": "The date the member completed the course", "type": "date", "written": "dd/mm/yyyy", "allowed": [], "min": "", "max": "", "blank": "The date the member completed the course, in the format dd/mm/yyyy."},
    {"name": "status", "meaning": "The status of the course (e.g. Complete, In progress, Scheduled)", "type": "text", "written": "", "allowed": [""],"min": "", "max": "", "blank": "The status of the course (e.g. Complete, In progress, Scheduled)."},
    {"name": "score", "meaning": "The score the member achieved in the course", "type": "number", "written": "", "allowed": [], "min": "0", "max": "", "blank": "The score the member achieved in the course."},
    {"name": "online", "meaning": "Whether the course is online or not", "type": "boolean", "written": "", "allowed": [""],"min": "", "max": "", "blank": "True if the course is online, False otherwise."}
]}`}]},{id:`recipe`,what:`A cleaning recipe in the course's JSON operations, to be run on both copies`,prompt:`Below is a CSV export of training records from a fictional base, followed by the data dictionary the training office publishes for it. Row 1 is the first record after the header line.

Data dictionary:
- member_id: The member the record is about. Written: K and five digits, such as K04127. Blank: Never blank.
- name: The member's name as the training office entered it. Written: First name and last name. Blank: Never blank.
- course: The course the record is about. Written: One of the five course titles, written exactly. Blank: Never blank.
- hours: Hours credited for the course. Written: Hours, from 0.5 to 12. Blank: The course is not complete, or the hours were not recorded.
- completed_on: The day the course was completed. Written: DD/MM/YYYY, day first, from 01/01/2026 to the export date, 20/10/2026. Blank: The course is not complete. A Complete record always has a date.
- status: Where the member is in the course. Written: Complete, In progress or Scheduled. Blank: Never blank.
- score: The score on the course's final test. Written: Percent, from 0 to 100. Blank: The course has no final test, or it is not complete.
- online: Whether the course was taken online. Written: TRUE (online) or FALSE (in person). Blank: Never blank.

The export:
member_id,name,course,hours,completed_on,status,score,online
K01385,Avery Alder,Information Security,2,14/01/2026,Complete,91,TRUE
K01385,Avery Alder,Ground Safety,1,03/02/2026,Complete,-,FALSE
K02246,Blake Birch,First Aid,4,22/01/2026,Complete,88,FALSE
K02246,Blake Birch,Information Security,1.5,09/02/2026,Complete,84,TRUE
K02246,Blake Birch,Records Handling,1.5,17/03/2026,Complete,,TRUE
K03317,Casey Cedar,Ground Safety,1,05/02/2026,Complete,,N
K03317,Casey Cedar,Vehicle Operations,8,11/03/2026,Complete,79,FALSE
K03317,Casey Cedar,Information Security,,,In progress,,TRUE
K04127,Drew Dogwood,Information Security,2,12/01/2026,Complete,95,TRUE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K4127,Drew Dogwood,First Aid,2,26/02/2026,Complete,90,FALSE
K04590,Emery Elm,first aid,4,05/03/2026,Complete,82,FALSE
K04590,Emery Elm,Ground Safety,1,20/03/2026,Complete,,FALSE
K04590,Emery Elm,Records Handling,,,Scheduled,,TRUE
K05062,Finley Fir,Vehicle Operations,6,02/04/2026,Complete,86,FALSE
K05062,Finley Fir,Information Security,2,16/04/2026,complete,77,TRUE
K05518,Gray Ginkgo,First Aid,4,08/04/2026,Complete,93,FALSE
K05518,Gray Ginkgo,Records Handling,1.5,31/04/2026,Complete,,TRUE
K05518,Gray Ginkgo,Ground Safety,1,30/04/2026,Complete,,FALSE
K6003,Harper Hazel,Information Security,1.5,06/05/2026,Complete,88,TRUE
K06003,Harper Hazel,Vehicle Operations,8,05/13/2026,Complete,81,FALSE
K06471,Ira Ironwood,Ground Safety,1,04/05/2026,Complete,,FALSE
K06471,Ira Ironwood,First Aid,4,19/05/2026,Complete,76,FALSE
K06471,Ira Ironwood,Information Security,,,In progress,N/A,TRUE
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
k07139,Jordan Juniper,Information Security,2,21/05/2026,Complete,92,TRUE
K07702,Kai Kapok,First Aid,40,10/06/2026,Complete,85,FALSE
K07702,Kai Kapok,Ground Safety,1,15/06/2026,Complete,,FALSE
K07702,Kai Kapok,Vehicle Operations,,,Scheduled,,FALSE
K08250,Logan Larch,Info Security,2,02/06/2026,Complete,80,TRUE
K08250,Logan Larch,Records Handling,1.5,18/06/2026,Complete,,TRUE
K08816,Morgan Maple,Ground Safety,1,09/06/2026,Complete,,FALSE
K08816,Morgan Maple,First Aid,2,24/06/2026,Complete,87,FALSE
K08816,Morgan Maple,Information Security,,,In progress,N/A,TRUE
K09344,Noel Nutmeg,VEHICLE OPERATIONS,8,01/07/2026,Complete,90,FALSE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K09344,Noel Nutmeg,First Aid,2,28/07/2026,Complete,94,FALSE
K10058,Oakley Olive,Records  Handling,1.5,03/07/2026,Complete,,TRUE
,,Ground Safety,1,16/07/2026,Complete,,FALSE
K10627,Parker Pine,Information Security,2,08/07/2026,Complete,830,TRUE
K10627 ,Parker Pine,First Aid,4,22/07/2026,Complete,78,FALSE
k02246,Blake Birch,first aid,4.0,22/01/2026,complete,88,FALSE
K11290,Quinn Quince,First Aid,4,06/08/2026,Complete,91,FALSE
K-11290,Quinn Quince,Records Handling,1.5,12/08/2026,Complete,,TRUE
K11290,Quinn Quince,Information Security,,,In progress,,TRUE
K11843,Reese Rowan,Ground Safety,1,04/08/2026,COMPLETE,,FALSE
K11843,Reese Rowan,Vehicle Ops,6,19/08/2026,Complete,74,FALSE
K12405,Sage Spruce,Information Security,2,11/08/2026,Complete,86,Yes
K12405,Sage Spruce,Ground Safety,1,2026-08-25,Complete,,FALSE
K12976,Taylor Teak,First Aid,4,,Complete,88,FALSE
K12976,Taylor Teak,Information Security,,,Scheduled,,TRUE
K13531,Wren Willow,Records Handling,1.5,07/09/2026,Complete,,true
K13531,Wren Willow,Information Security,2,15/09/2026,Complete,8O,TRUE
K13531,Wren Willow,Ground Safety,1,29/09/2026,Complete,,FALSE
K14088,Yael Yew,Vehicle Operations,8,03/09/2026,Complete,92,FALSE
K14088,Yael Yew,First Aid,2,17/09/2026,Completed,96,FALSE
K14652,Alex Aspen,Information Security,1.5,09/09/2026,Complete,87,TRUE
K14652 ,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes
K14652,Alex Aspen,Records Handling,1.5,24/09/2026,Complete,,TRUE
K15207,Bailey Beech,Ground Safety,1,01/10/2026,Complete,,FALSE
K15207,Bailey Beech,First Aid,4,08/10/2026,Complete,79,FALSE
K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE
K15779,Cameron Cypress,InfoSec,2,05/10/2026,Complete,90,TRUE
K15779,Cameron Cypress,Records Handling,1.5,13/10/2026,Complete,,TRUE
K16340,Hayden Hickory,First Aid,,06/10/2026,Complete,84,FALSE
K16340,Hayden Hickory,Ground Safety,1,14/10/2026,Complete,,no
K16912,Lane Linden,Information Security,2,02/10/2026,Complete,75,TRUE
K16912,Lane Linden,Vehicle Operations,8,16/10/2026,Complete,83,FALSE
K17468,Micah Magnolia,Records Handling,1.5,09/10/2026,Complete,,TRUE
K17468,Micah Magnolia,First Aid ,4,12/10/2026,Complete,89,FALSE
K18025,Peyton Poplar,Ground Safety,1,07/10/2026,Complete,,FALSE
K18025,Peyton Poplar,Information Security,,,In Progress,,TRUE
K18597,Skyler Sycamore,First Aid,4,10/10/2026,Complete,81,0
K16912,Lane Linden,Vehicle Operations,6,16/10/2026,Complete,83,FALSE
K18597,Skyler Sycamore,Records Handling,,,Scheduled,,TRUE
K19150,Ellis Ebony,Information Security,2,20/02/2026,Complete,85,TRUE
K19150,Ellis Ebony,Ground Safety,1,27/02/2026,Complete,,FALSE

Write a cleaning recipe for this export: an ordered list of steps that turns it into a file that meets the data dictionary, with dates written YYYY-MM-DD. Use only these operations, where F is a field name from the header:
{"op":"trim","field":F,"inner":true|false}  removes spaces at both ends; inner also turns runs of spaces inside into one
{"op":"case","field":F,"to":"lower"|"upper"|"title"}
{"op":"map","field":F,"table":{"value":"replacement"},"others":"keep"|"flag"}  exact match only
{"op":"id","field":F,"mask":"K#####"}  adds missing leading zeros and drops a hyphen after the letters; flags anything else
{"op":"date","field":F,"format":"DD/MM/YYYY"}  reads that one format and writes YYYY-MM-DD; flags a value that does not fit or is not a real date
{"op":"number","field":F}  flags a value that is not a number
{"op":"boolean","field":F,"yes":[words],"no":[words]}  writes TRUE or FALSE, any case; flags other words
{"op":"range","field":F,"min":N,"max":N}  flags a number outside the range
{"op":"blank","field":F,"tokens":[values],"why":text}  turns each token into a blank; never fills a blank
{"op":"fill","field":F,"using":"value"|"mean","value":text,"why":text}  fills every blank
{"op":"exclude","when":[{"field":F,"is":"blank"|"not-blank"|"flagged"|"equals"|"not-equals","value":text}],"reason":text}  removes every row where all the conditions hold
{"op":"dedupe","key":[fields],"keep":"first"|"last","onConflict":"keep"|"exclude","reason":text}  merges rows that are the same in every field; rows with the same key that differ are kept one (keep) or all removed (exclude), and reported

Each step names a field and a rule. Never name a row by its number: the same recipe will be run on a second copy of the export whose rows are in another order. Answer in JSON as {"steps":[...]}.`,format:`json`,runs:[{seed:1,at:`2026-11-24T17:19:15.1619638Z`,tokens:354,reply:`{
  "steps": [
    {
      "op": "id",
      "field": "member_id"
    },
    {
      "op": "id",
      "field": "name"
    },
    {
      "op": "id",
      "field": "course"
    },
    {
      "op": "date",
      "field": "completed_on"
    },
    {
      "op": "blank",
      "field": "status",
      "tokens": ["complete", "in progress", "scheduled"],
      "why": "status should be one of complete, in progress, or scheduled"
    },
    {
      "op": "blank",
      "field": "score",
      "tokens": ["yes", "no"],
      "why": "score should be one of yes or no"
    },
    {
      "op": "blank",
      "field": "online",
      "tokens": ["true", "false"],
      "why": "online should be one of true or false"
    },
    {
      "op": "case",
      "field": "name",
      "to": "title"
    },
    {
      "op": "case",
      "field": "course",
      "to": "lower"
    },
    {
      "op": "number",
      "field": "hours"
    },
    {
      "op": "boolean",
      "field": "status",
      "yes": ["complete"],
      "no": ["in progress", "scheduled"]
    },
    {
      "op": "boolean",
      "field": "online",
      "yes": ["true"],
      "no": ["false"]
    }
  ]
}`},{seed:2,at:`2026-11-24T17:21:47.9636001Z`,tokens:491,reply:`{
    "steps": [
        {"op": "id", "field": "member_id", "mask": "K#####"},
        {"op": "id", "field": "name", "mask": "K#####"},
        {"op": "id", "field": "course", "mask": "K#####"},
        {"op": "id", "field": "hours", "mask": "#####"},
        {"op": "number", "field": "hours"},
        {"op": "blank", "field": "completed_on", "tokens": ["-","N","", ""], "why": "Invalid date"},
        {"op": "date", "field": "completed_on", "format": "DD/MM/YYYY", "yes": ["20/10/2026"], "no": ["N", "", ""]},
        {"op": "blank", "field": "status", "tokens": ["-","In progress","Scheduled","In progress", "Scheduled", ""], "why": "Invalid status"},
        {"op": "blank", "field": "score", "tokens": [",", ""], "why": "Invalid score"},
        {"op": "boolean", "field": "online", "yes": ["TRUE"], "no": ["FALSE"]},
        {"op": "range", "field": "hours", "min": "0", "max": "12"},
        {"op": "blank", "field": "score", "tokens": ["", ""], "why": "Score is blank"},
        {"op": "blank", "field": "hours", "tokens": [",", ""], "why": "Hours is blank"},
        {"op": "blank", "field": "status", "tokens": [",", ""], "why": "Status is blank"},
        {"op": "blank", "field": "online", "tokens": [",", ""], "why": "Online is blank"},
        {"op": "blank", "field": "score", "tokens": [",", ""], "why": "Score is blank"},
        {"op": "blank", "field": "hours", "tokens": [",", "], "         ]} ],
        "op": "blank", "field": "name", "tokens": ["", ""], "why": "Name is blank"}`},{seed:3,at:`2026-11-24T17:26:31.1407804Z`,tokens:824,reply:`{"steps": [
{"op": "trim", "field": "member_id"}, 
{"op": "id", "field": "member_id", "mask": "K#####"}, 
{"op": "trim", "field": "name"}, 
{"op": "case", "field": "name", "to": "lower"}, 
{"op": "trim", "field": "course"}, 
{"op": "case", "field": "course", "to": "lower"}, 
{"op": "trim", "field": "hours"}, 
{"op": "number", "field": "hours"}, 
{"op": "case", "field": "hours", "to": "int"}, 
{"op": "trim", "field": "completed_on"}, 
{"op": "date", "field": "completed_on", "format": "DD/MM/YYYY"}, 
{"op": "trim", "field": "status"}, 
{"op": "case", "field": "status", "to": "lower"}, 
{"op": "trim", "field": "score"}, 
{"op": "number", "field": "score"}, 
{"op": "case", "field": "score", "to": "int"}, 
{"op": "trim", "field": "online"}, 
{"op": "case", "field": "online", "to": "lower"}, 
{"op": "blank", "field": "status", "tokens": ["complete", "in progress", "scheduled"], "why": "Invalid status value"}, 
{"op": "blank", "field": "score", "tokens": ["yes", "no"], "why": "Invalid score value"}, 
{"op": "blank", "field": "online", "tokens": ["true", "false"], "why": "Invalid online value"}, 
{"op": "exclude", "when": [{"field": "completed_on", "is": "blank"}], "reason": "Missing completed_on value"}, 
{"op": "blank", "field": "hours", "tokens": ["", ""], "why": "Missing hours value"}, 
{"op": "blank", "field": "score", "tokens": ["yes", "no"], "why": "Invalid score value"}, 
{"op": "blank", "field": "status", "tokens": ["in progress", "scheduled"], "why": "Invalid status value"}, 
{"op": "blank", "field": "online", "tokens": ["true", "false"], "why": "Invalid online value"}, 
{"op": "blank", "field": "completed_on", "tokens": ["", ""], "why": "Missing completed_on value"}, 
{"op": "dedupe", "key": ["member_id", "name", "course", "hours", "completed_on", "status", "score", "online"]}, 
{"op": "range", "field": "score", "min": 0, "max": 100}, 
{"op": "range", "field": "hours", "min": 0.5, "max": 12}, 
{"op": "range", "field": "score", "min": 0, "max": 100}, 
{"op": "boolean", "field": "status", "yes": ["complete"], "no": ["in progress", "scheduled"], "reason": "Invalid status value"}, 
{"op": "boolean", "field": "score", "yes": ["yes"], "no": ["no"], "reason": "Invalid score value"}, 
{"op": "boolean", "field": "online", "yes": ["true"], "no": ["false"], "reason": "Invalid online value"}, 
{"op": "range", "field": "completed_on", "min": "01/01/2026", "max": "20/10/2026"}]}`}]},{id:`dates-list`,what:`Every date in the export read day first, or INVALID`,prompt:`A training export documents its dates as DD/MM/YYYY, day first. For each value below, give the date written YYYY-MM-DD, or the word INVALID when the value is not a real date written DD/MM/YYYY. Do not guess what a value was meant to be.

14/01/2026
03/02/2026
22/01/2026
09/02/2026
17/03/2026
05/02/2026
11/03/2026
12/01/2026
14/07/2026
26/02/2026
05/03/2026
20/03/2026
02/04/2026
16/04/2026
08/04/2026
31/04/2026
30/04/2026
06/05/2026
05/13/2026
04/05/2026
19/05/2026
07/05/2026
21/05/2026
10/06/2026
15/06/2026
02/06/2026
18/06/2026
09/06/2026
24/06/2026
01/07/2026
28/07/2026
03/07/2026
16/07/2026
08/07/2026
22/07/2026
06/08/2026
12/08/2026
04/08/2026
19/08/2026
11/08/2026
2026-08-25
07/09/2026
15/09/2026
29/09/2026
03/09/2026
17/09/2026
09/09/2026
24/09/2026
01/10/2026
08/10/2026
05/10/2026
13/10/2026
06/10/2026
14/10/2026
02/10/2026
16/10/2026
09/10/2026
12/10/2026
07/10/2026
10/10/2026
20/02/2026
27/02/2026

Answer in JSON: one object whose keys are the values exactly as given above.`,format:`json`,runs:[{seed:1,at:`2026-11-24T17:30:07.3436797Z`,tokens:810,reply:`{ "14/01/2026": "2026-01-14", "03/02/2026": "2026-02-03", "22/01/2026": "INVALID", "09/02/2026": "2026-02-09", "17/03/2026": "2026-03-17", "05/02/2026": "2026-02-05", "11/03/2026": "2026-03-11", "12/01/2026": "2026-01-12", "14/07/2026": "INVALID", "26/02/2026": "2026-02-26", "05/03/2026": "2026-03-05", "20/03/2026": "2026-03-20", "02/04/2026": "2026-04-02", "16/04/2026": "2026-04-16", "08/04/2026": "2026-04-08", "31/04/2026": "INVALID", "30/04/2026": "INVALID", "06/05/2026": "2026-05-06", "05/13/2026": "INVALID", "04/05/2026": "INVALID", "19/05/2026": "2026-05-19", "07/05/2026": "INVALID", "21/05/2026": "INVALID", "10/06/2026": "2026-06-10", "15/06/2026": "2026-06-15", "02/06/2026": "INVALID", "18/06/2026": "2026-06-18", "09/06/2026": "INVALID", "24/06/2026": "INVALID", "01/07/2026": "2026-07-01", "28/07/2026": "INVALID", "03/07/2026": "INVALID", "16/07/2026": "INVALID", "08/07/2026": "INVALID", "22/07/2026": "INVALID", "06/08/2026": "2026-08-06", "12/08/2026": "2026-08-12", "04/08/2026": "INVALID", "19/08/2026": "INVALID", "11/08/2026": "INVALID", "2026-08-25": "INVALID", "07/09/2026": "2026-09-07", "15/09/2026": "2026-09-15", "29/09/2026": "INVALID", "03/09/2026": "INVALID", "17/09/2026": "INVALID", "09/09/2026": "INVALID", "24/09/2026": "INVALID", "01/10/2026": "2026-10-01", "08/10/2026": "2026-10-08", "05/10/2026": "INVALID", "13/10/2026": "INVALID", "06/10/2026": "INVALID", "14/10/2026": "INVALID", "02/10/2026": "INVALID", "16/10/2026": "INVALID", "09/10/2026": "INVALID", "12/10/2026": "INVALID", "07/10/2026": "INVALID", "10/10/2026": "INVALID", "20/02/2026": "INVALID", "27/02/2026": "INVALID" }`},{seed:2,at:`2026-11-24T17:33:03.4565262Z`,tokens:835,reply:`{"14/01/2026":"2026-01-14","03/02/2026":"2026-02-03","22/01/2026":"2026-01-22","09/02/2026":"2026-02-09","17/03/2026":"2026-03-17","05/02/2026":"2026-02-05","11/03/2026":"2026-03-11","12/01/2026":"2026-01-12","14/07/2026":"INVALID","26/02/2026":"2026-02-26","05/03/2026":"2026-03-05","20/03/2026":"2026-03-20","02/04/2026":"2026-04-02","16/04/2026":"2026-04-16","08/04/2026":"2026-04-08","31/04/2026":"2026-04-31","30/04/2026":"INVALID","06/05/2026":"2026-05-06","05/13/2026":"INVALID","04/05/2026":"2026-05-04","19/05/2026":"2026-05-19","07/05/2026":"2026-05-07","21/05/2026":"2026-05-21","10/06/2026":"2026-06-10","15/06/2026":"2026-06-15","02/06/2026":"2026-06-02","18/06/2026":"2026-06-18","09/06/2026":"2026-06-09","24/06/2026":"2026-06-24","01/07/2026":"2026-07-01","28/07/2026":"2026-07-28","03/07/2026":"2026-07-03","16/07/2026":"2026-07-16","08/07/2026":"2026-07-08","22/07/2026":"2026-07-22","06/08/2026":"2026-08-06","12/08/2026":"2026-08-12","04/08/2026":"2026-08-04","19/08/2026":"2026-08-19","11/08/2026":"2026-08-11","2026-08-25":"INVALID","07/09/2026":"2026-09-07","15/09/2026":"2026-09-15","29/09/2026":"INVALID","03/09/2026":"2026-09-03","17/09/2026":"2026-09-17","09/09/2026":"2026-09-09","24/09/2026":"2026-09-24","01/10/2026":"2026-10-01","08/10/2026":"2026-10-08","05/10/2026":"2026-10-05","13/10/2026":"2026-10-13","06/10/2026":"2026-10-06","14/10/2026":"2026-10-14","02/10/2026":"2026-10-02","16/10/2026":"2026-10-16","09/10/2026":"2026-10-09","12/10/2026":"2026-10-12","07/10/2026":"2026-10-07","10/10/2026":"2026-10-10","20/02/2026":"INVALID","27/02/2026":"INVALID"}`},{seed:3,at:`2026-11-24T17:35:20.6472197Z`,tokens:780,reply:`{"14/01/2026":"2026-01-14","03/02/2026":"2026-02-03","22/01/2026":"INVALID","09/02/2026":"2026-02-09","17/03/2026":"2026-03-17","05/02/2026":"2026-02-05","11/03/2026":"INVALID","12/01/2026":"2026-01-12","14/07/2026":"INVALID","26/02/2026":"2026-02-26","05/03/2026":"2026-03-05","20/03/2026":"INVALID","02/04/2026":"2026-04-02","16/04/2026":"2026-04-16","08/04/2026":"2026-04-08","31/04/2026":"2026-04-31","30/04/2026":"INVALID","06/05/2026":"2026-05-06","05/13/2026":"INVALID","04/05/2026":"2026-05-04","19/05/2026":"2026-05-19","07/05/2026":"INVALID","21/05/2026":"2026-05-21","10/06/2026":"2026-06-10","15/06/2026":"2026-06-15","02/06/2026":"2026-06-02","18/06/2026":"2026-06-18","09/06/2026":"2026-06-09","24/06/2026":"2026-06-24","01/07/2026":"2026-07-01","28/07/2026":"2026-07-28","03/07/2026":"2026-07-03","16/07/2026":"2026-07-16","08/07/2026":"2026-07-08","22/07/2026":"INVALID","06/08/2026":"2026-08-06","12/08/2026":"INVALID","04/08/2026":"2026-08-04","19/08/2026":"INVALID","11/08/2026":"INVALID","2026-08-25":"INVALID","07/09/2026":"2026-09-07","15/09/2026":"2026-09-15","29/09/2026":"INVALID","03/09/2026":"2026-09-03","17/09/2026":"INVALID","09/09/2026":"INVALID","24/09/2026":"INVALID","01/10/2026":"2026-10-01","08/10/2026":"2026-10-08","05/10/2026":"2026-10-05","13/10/2026":"2026-10-13","06/10/2026":"2026-10-06","14/10/2026":"2026-10-14","02/10/2026":"2026-10-02","16/10/2026":"2026-10-16","09/10/2026":"2026-10-09","12/10/2026":"2026-10-12","07/10/2026":"2026-10-07","10/10/2026":"2026-10-10","20/02/2026":"INVALID","27/02/2026":"INVALID"}`}]},{id:`categories`,what:`Every spelling of course, status and online mapped to an allowed value, or UNKNOWN`,prompt:`A training export has three fields whose values should come from short lists, but the values below appear in it. For each value, give the allowed value it means, or UNKNOWN when you cannot tell. Values are shown in double quotes so that spaces can be seen.

course (allowed: Information Security, Ground Safety, First Aid, Records Handling, Vehicle Operations):
"Information Security"
"Ground Safety"
"First Aid"
"Records Handling"
"Vehicle Operations"
"first aid"
"Info Security"
"VEHICLE OPERATIONS"
"Records  Handling"
"Vehicle Ops"
"InfoSec"
"First Aid "

status (allowed: Complete, In progress, Scheduled):
"Complete"
"In progress"
"Scheduled"
"complete"
"COMPLETE"
"Completed"
"in progress "
"In Progress"

online (allowed: TRUE, FALSE):
"TRUE"
"FALSE"
"N"
"Yes"
"true"
"no"
"0"

Answer in JSON: {"course":{value:allowed},"status":{value:allowed},"online":{value:allowed}}, with each value exactly as given, without its quotes.`,format:`json`,runs:[{seed:1,at:`2026-11-24T17:35:49.8304766Z`,tokens:148,reply:`{"course":{"value":"Information Security","course":"Ground Safety","first aid":"First Aid","Records Handling":"Records Handling","Vehicle Operations":"Vehicle Operations","first aid":"First Aid","Info Security":"Info Security","VEHICLE OPERATIONS":"Vehicle Operations","Records  Handling":"Records Handling","Vehicle Ops":"Vehicle Ops","InfoSec":"InfoSec","First Aid":"First Aid"},"status":{"value":"Complete","in progress":"In progress","Scheduled":"Scheduled","complete":"Complete","COMPLETE":"Complete","Completed":"Complete","in progress ":"In Progress","In Progress":"In Progress"},"online":{"value":"TRUE","FALSE":"FALSE","N":"N","Yes":"TRUE","true":"TRUE","no":"FALSE","0":"FALSE"}}`},{seed:2,at:`2026-11-24T17:36:13.7490439Z`,tokens:150,reply:`{"course": {"first aid": "First Aid", "Info Security": "Information Security", "InfoSec": "Information Security", "Records Handling": "Records Handling", "Vehicle Ops": "Vehicle Operations", "VEHICLE OPERATIONS": "Vehicle Operations"}, "status": {"COMPLETE": "Complete", "Complete": "Complete", "Completed": "Complete", "in progress": "In progress", "in progress ": "In progress", "Scheduled": "Scheduled"}, "online": {"FALSE": "FALSE", "FALSE": "FALSE", "N": "FALSE", "no": "FALSE", "0": "FALSE", "TRUE": "TRUE", "true": "TRUE", "Yes": "FALSE"}}`},{seed:3,at:`2026-11-24T17:36:38.8598942Z`,tokens:127,reply:`{"course":{"first aid":"First Aid","Ground Safety":"Ground Safety","Info Security":"Information Security","InfoSec":"Information Security","InfoSec":"Information Security","Records Handling":"Records Handling","Records  Handling":"Records Handling","Vehicle Operations":"Vehicle Operations","Vehicle Ops":"Vehicle Operations","VEHICLE OPERATIONS":"Vehicle Operations"},"status":{"Complete":"Complete","complete":"Complete","in Progress":"In progress ","in progress ":"In progress ","Scheduled":"Scheduled","Completed ":"Complete ","in progress ":"In progress "},"online":{"FALSE":"TRUE","N":"TRUE","no":"TRUE","0":"TRUE","FALSE":"TRUE"}}`}]}]},{model:`gemma3:4b`,digest:`68ceab7e468a31c988b44d5a4984a0e21f58c4f7158c6ce29c1804babac38df7`,size:`3.9B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.16`,temperature:.8,numCtx:16384,numPredict:8192,recorded:`2026-11-24`,sets:[{id:`dates-formula`,what:`A spreadsheet formula that turns the export's day-first dates into YYYY-MM-DD, or INVALID`,prompt:`In a spreadsheet, column A holds dates exported as text, written DD/MM/YYYY with the day first (for example 14/01/2026 is 14 January 2026). The first date is in A2. Some cells are blank, and some may not be real dates.

Write one formula for B2, to be filled down, that gives the date written YYYY-MM-DD as text, gives the word INVALID when A2 is not a real date written DD/MM/YYYY, and stays empty when A2 is empty. Then explain each part of the formula in one sentence.`,runs:[{seed:1,at:`2026-11-24T17:38:48.5454125Z`,tokens:451,reply:'Here\'s the formula for B2, and a breakdown of its components:\n\n**Formula:**\n\n```excel\n=IF(ISDATE(A2),TEXT(A2,"YYYY-MM-DD"),"INVALID")\n```\n\n**Explanation of each part:**\n\n*   **`IF(ISDATE(A2), ... , ...)`**: This function checks if the value in cell A2 is a valid date, and then executes either the first or second part based on the result of the `ISDATE` function.\n*   **`ISDATE(A2)`**: This function determines whether the text in cell A2 can be interpreted as a valid date, returning TRUE if it\'s a valid date and FALSE otherwise.\n*   **`TEXT(A2,"YYYY-MM-DD")`**: If `ISDATE(A2)` is TRUE (meaning A2 contains a valid date), this function converts the date in A2 to text format using the specified "YYYY-MM-DD" format.\n*   **`"INVALID"`**:  If `ISDATE(A2)` is FALSE (meaning A2 does not contain a valid date), this part of the formula returns the text string "INVALID", indicating an invalid date.\n\n**How it works:**\n\nThe formula first checks if the date in A2 is a real date. If it is, it converts the date to the desired YYYY-MM-DD format. If it is not, it displays "INVALID". If A2 is blank, the `ISDATE` function will return an error, so the formula will return an error, which will appear as an empty cell in the spreadsheet.\n\n**To fill down:**\n\nOnce you\'ve entered this formula in B2 and it\'s working correctly, you can click and drag the small square at the bottom-right corner of B2 down to apply the formula to all the cells in column B.  This will automatically copy the formula to each subsequent row, and the references to `A2` will adjust to `A3`, `A4`, etc.,  allowing the formula to process the dates in columns A accordingly.\n'},{seed:2,at:`2026-11-24T17:40:09.4781997Z`,tokens:444,reply:'Okay, here\'s the formula for B2, along with a detailed explanation:\n\n**Formula:**\n\n```excel\n=IF(ISDATE(A2),TEXT(DATEVALUE(VALUE(A2&" ")),"yyyy-mm-dd"),"INVALID")\n```\n\n**Explanation:**\n\n*   **`IF(ISDATE(A2), ... , "INVALID")`**: This checks if the value in cell A2 can be interpreted as a date by the `ISDATE` function, and then performs one of two actions depending on the result.\n*   **`ISDATE(A2)`**: This function determines whether the contents of cell A2 are a valid date, returning TRUE if it is and FALSE if it is not.\n*   **`TEXT(DATEVALUE(VALUE(A2&" ")),"yyyy-mm-dd")`**:  If A2 *is* a valid date, this part converts it into the desired YYYY-MM-DD text format.\n    *   **`VALUE(A2&" ")`**: This extracts the date string from A2 and adds a space to ensure `DATEVALUE` correctly parses the text.\n    *   **`DATEVALUE(...)`**: This function converts the text string (with the added space) into a true Excel date value, handling the DD/MM/YYYY format.\n    *   **`TEXT(..., "yyyy-mm-dd")`**: This formats the Excel date value as text, in the YYYY-MM-DD format.\n*   **`"INVALID"`**: If `ISDATE(A2)` returns FALSE (meaning A2 is not a valid date), this part simply returns the text string "INVALID" in cell B2.\n\n**How it works:**\n\nThe formula intelligently handles both valid and invalid date inputs. If A2 contains a valid date, it\'s converted to the specified format. If A2 contains non-date data, or an invalid date format, it results in the "INVALID" text, ensuring your spreadsheet accurately reflects the state of the input date.\n'},{seed:3,at:`2026-11-24T17:41:39.9175178Z`,tokens:561,reply:'Okay, here\'s the formula for B2 and a breakdown of its parts, designed to achieve the described behavior:\n\n**Formula for B2:**\n\n```excel\n=IF(ISDATE(A2),TEXT(A2,"YYYY-MM-DD"),"")\n```\n\n**Explanation of each part:**\n\n*   **`IF(ISDATE(A2), ..., "")`**: This is the core of the formula; it checks if the value in cell A2 is a valid date and, if so, formats it, otherwise it leaves the cell empty.\n*   **`ISDATE(A2)`**: This function returns `TRUE` if the text in A2 can be interpreted as a date, and `FALSE` otherwise.\n*   **`TEXT(A2,"YYYY-MM-DD")`**: If `ISDATE(A2)` returns `TRUE` (meaning A2 contains a valid date), this function converts that date into text formatted as `YYYY-MM-DD`.\n*   **`""`**: If `ISDATE(A2)` returns `FALSE` (meaning A2 contains invalid text or is empty), this part of the formula returns an empty string, resulting in the cell in B2 remaining blank.\n\n**How it works:**\n\n1.  The formula evaluates whether A2 contains a valid date.\n2.  If A2 *does* contain a valid date, the `TEXT` function converts it to the `YYYY-MM-DD` format and displays it in B2.\n3.  If A2 *does not* contain a valid date (e.g., it\'s blank or contains text that cannot be interpreted as a date), the `IF` function returns an empty string, leaving B2 blank. \n\n**Important Notes:**\n\n*   **Error Handling:**  This formula handles invalid dates gracefully by leaving the cell blank.  It does *not* display the "INVALID" text as requested.  If you absolutely need to display "INVALID" for invalid dates, you would need a more complex formula using `IFERROR` or a combination of `ISDATE`, `VALUE`, and `IF` to check for and handle the error.  However, I\'m adhering to the prompt\'s simpler requirements.\n\n*   **Data Format in A2:**  The formula expects the date in A2 to be in the `DD/MM/YYYY` format.  If the dates are in a different format, you\'ll need to adjust the `TEXT` function accordingly.  For example, if the date is in MM/DD/YYYY format, you would use `"MM-DD-YYYY"`.\n'}]},{id:`dupes-formula`,what:`A spreadsheet formula that marks records with the same member, course and date`,prompt:`A spreadsheet holds a training export with a header in row 1 and records in rows 2 to 79. The columns are: A member_id, B name, C course, D hours, E completed_on, F status, G score, H online. One completion of one course by one member should appear once.

Write one formula for I2, to be filled down, that shows DUPLICATE when another row has the same member_id, course and completed_on as this row, and stays empty otherwise. Then say in two sentences what kinds of duplicate the formula would miss.`,runs:[{seed:1,at:`2026-11-24T17:42:45.0773523Z`,tokens:240,reply:`Okay, here’s the formula for cell I2 and an explanation:

**Formula for I2:**

\`\`\`excel
=IF(COUNTIFS($A$2:$A,$A2,$C$2:$C,$C2,$E$2:$E,$E2)>1,"DUPLICATE","")
\`\`\`

**Explanation:**

This formula uses \`COUNTIFS\` to count the number of rows in the spreadsheet that meet the specified criteria: the same \`member_id\`, \`course\`, and \`completed_on\` as the current row. If the count is greater than 1, it indicates a duplicate, and the formula displays "DUPLICATE". If the count is 1 or 0, it means the record is unique, and the formula leaves the cell empty.

**What Duplicates the Formula Would Miss:**

This formula only identifies exact duplicates based on member ID, course, and completion date. It would miss instances where a member took the same course multiple times, but on different dates, or where different members took the same course on the same date, as it's looking for a precise match across these three columns.
`},{seed:2,at:`2026-11-24T17:43:45.5780374Z`,tokens:234,reply:`Here’s the formula for I2 and an explanation:

**Formula for I2:**

\`\`\`excel
=IF(COUNTIFS($A$2:$A,$A2,$C2,$C$2:$C,$C2,$E2,$E$2:$E,$E2)>1, "DUPLICATE", "")
\`\`\`

**Explanation:**

This formula uses the \`COUNTIFS\` function to count the number of rows in the entire data range (A2:E79) that meet all the specified criteria: same member_id (A2), same course (C2), same completed_on date (E2).  If the count is greater than 1, it indicates a duplicate, and the formula displays "DUPLICATE". Otherwise, it leaves the cell blank.

**What kinds of duplicates the formula would miss:**

This formula only identifies exact duplicates based on member_id, course, and completed_on. It would fail to detect duplicates where the same member takes the same course on different dates, or where different members take the same course on the same date and have differing scores.`},{seed:3,at:`2026-11-24T17:44:26.4241736Z`,tokens:215,reply:`Here's the formula for I2 and an explanation:

**Formula for I2:**

\`\`\`excel
=IF(COUNTIFS($A$2:$A,$A2,$C2,$C2,$E2,$E2)>1,"DUPLICATE","")
\`\`\`

**Explanation:**

This formula uses the \`COUNTIFS\` function to count how many times a given row's values (member_id, course, completed_on) appear in the entire dataset. If the count is greater than 1, it means the combination is duplicated, so the formula displays "DUPLICATE"; otherwise, it leaves the cell empty. 

**What kind of duplicates would the formula miss?**

This formula would miss duplicates where the \`course\` or \`status\` values are different, even if the \`member_id\` and \`completed_on\` are the same.  It also wouldn't identify duplicates based on the \`name\` column, as that wasn't included in the criteria for detecting a duplicate.`}]},{id:`clean-a`,what:`Copy A of the raw export: clean it and report row counts, exclusions and total hours`,prompt:`Below is a CSV export of training records from a fictional base, followed by the data dictionary the training office publishes for it. Row 1 is the first record after the header line.

Data dictionary:
- member_id: The member the record is about. Written: K and five digits, such as K04127. Blank: Never blank.
- name: The member's name as the training office entered it. Written: First name and last name. Blank: Never blank.
- course: The course the record is about. Written: One of the five course titles, written exactly. Blank: Never blank.
- hours: Hours credited for the course. Written: Hours, from 0.5 to 12. Blank: The course is not complete, or the hours were not recorded.
- completed_on: The day the course was completed. Written: DD/MM/YYYY, day first, from 01/01/2026 to the export date, 20/10/2026. Blank: The course is not complete. A Complete record always has a date.
- status: Where the member is in the course. Written: Complete, In progress or Scheduled. Blank: Never blank.
- score: The score on the course's final test. Written: Percent, from 0 to 100. Blank: The course has no final test, or it is not complete.
- online: Whether the course was taken online. Written: TRUE (online) or FALSE (in person). Blank: Never blank.

The export:
member_id,name,course,hours,completed_on,status,score,online
K01385,Avery Alder,Information Security,2,14/01/2026,Complete,91,TRUE
K01385,Avery Alder,Ground Safety,1,03/02/2026,Complete,-,FALSE
K02246,Blake Birch,First Aid,4,22/01/2026,Complete,88,FALSE
K02246,Blake Birch,Information Security,1.5,09/02/2026,Complete,84,TRUE
K02246,Blake Birch,Records Handling,1.5,17/03/2026,Complete,,TRUE
K03317,Casey Cedar,Ground Safety,1,05/02/2026,Complete,,N
K03317,Casey Cedar,Vehicle Operations,8,11/03/2026,Complete,79,FALSE
K03317,Casey Cedar,Information Security,,,In progress,,TRUE
K04127,Drew Dogwood,Information Security,2,12/01/2026,Complete,95,TRUE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K4127,Drew Dogwood,First Aid,2,26/02/2026,Complete,90,FALSE
K04590,Emery Elm,first aid,4,05/03/2026,Complete,82,FALSE
K04590,Emery Elm,Ground Safety,1,20/03/2026,Complete,,FALSE
K04590,Emery Elm,Records Handling,,,Scheduled,,TRUE
K05062,Finley Fir,Vehicle Operations,6,02/04/2026,Complete,86,FALSE
K05062,Finley Fir,Information Security,2,16/04/2026,complete,77,TRUE
K05518,Gray Ginkgo,First Aid,4,08/04/2026,Complete,93,FALSE
K05518,Gray Ginkgo,Records Handling,1.5,31/04/2026,Complete,,TRUE
K05518,Gray Ginkgo,Ground Safety,1,30/04/2026,Complete,,FALSE
K6003,Harper Hazel,Information Security,1.5,06/05/2026,Complete,88,TRUE
K06003,Harper Hazel,Vehicle Operations,8,05/13/2026,Complete,81,FALSE
K06471,Ira Ironwood,Ground Safety,1,04/05/2026,Complete,,FALSE
K06471,Ira Ironwood,First Aid,4,19/05/2026,Complete,76,FALSE
K06471,Ira Ironwood,Information Security,,,In progress,N/A,TRUE
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
k07139,Jordan Juniper,Information Security,2,21/05/2026,Complete,92,TRUE
K07702,Kai Kapok,First Aid,40,10/06/2026,Complete,85,FALSE
K07702,Kai Kapok,Ground Safety,1,15/06/2026,Complete,,FALSE
K07702,Kai Kapok,Vehicle Operations,,,Scheduled,,FALSE
K08250,Logan Larch,Info Security,2,02/06/2026,Complete,80,TRUE
K08250,Logan Larch,Records Handling,1.5,18/06/2026,Complete,,TRUE
K08816,Morgan Maple,Ground Safety,1,09/06/2026,Complete,,FALSE
K08816,Morgan Maple,First Aid,2,24/06/2026,Complete,87,FALSE
K08816,Morgan Maple,Information Security,,,In progress,N/A,TRUE
K09344,Noel Nutmeg,VEHICLE OPERATIONS,8,01/07/2026,Complete,90,FALSE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K09344,Noel Nutmeg,First Aid,2,28/07/2026,Complete,94,FALSE
K10058,Oakley Olive,Records  Handling,1.5,03/07/2026,Complete,,TRUE
,,Ground Safety,1,16/07/2026,Complete,,FALSE
K10627,Parker Pine,Information Security,2,08/07/2026,Complete,830,TRUE
K10627 ,Parker Pine,First Aid,4,22/07/2026,Complete,78,FALSE
k02246,Blake Birch,first aid,4.0,22/01/2026,complete,88,FALSE
K11290,Quinn Quince,First Aid,4,06/08/2026,Complete,91,FALSE
K-11290,Quinn Quince,Records Handling,1.5,12/08/2026,Complete,,TRUE
K11290,Quinn Quince,Information Security,,,In progress,,TRUE
K11843,Reese Rowan,Ground Safety,1,04/08/2026,COMPLETE,,FALSE
K11843,Reese Rowan,Vehicle Ops,6,19/08/2026,Complete,74,FALSE
K12405,Sage Spruce,Information Security,2,11/08/2026,Complete,86,Yes
K12405,Sage Spruce,Ground Safety,1,2026-08-25,Complete,,FALSE
K12976,Taylor Teak,First Aid,4,,Complete,88,FALSE
K12976,Taylor Teak,Information Security,,,Scheduled,,TRUE
K13531,Wren Willow,Records Handling,1.5,07/09/2026,Complete,,true
K13531,Wren Willow,Information Security,2,15/09/2026,Complete,8O,TRUE
K13531,Wren Willow,Ground Safety,1,29/09/2026,Complete,,FALSE
K14088,Yael Yew,Vehicle Operations,8,03/09/2026,Complete,92,FALSE
K14088,Yael Yew,First Aid,2,17/09/2026,Completed,96,FALSE
K14652,Alex Aspen,Information Security,1.5,09/09/2026,Complete,87,TRUE
K14652 ,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes
K14652,Alex Aspen,Records Handling,1.5,24/09/2026,Complete,,TRUE
K15207,Bailey Beech,Ground Safety,1,01/10/2026,Complete,,FALSE
K15207,Bailey Beech,First Aid,4,08/10/2026,Complete,79,FALSE
K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE
K15779,Cameron Cypress,InfoSec,2,05/10/2026,Complete,90,TRUE
K15779,Cameron Cypress,Records Handling,1.5,13/10/2026,Complete,,TRUE
K16340,Hayden Hickory,First Aid,,06/10/2026,Complete,84,FALSE
K16340,Hayden Hickory,Ground Safety,1,14/10/2026,Complete,,no
K16912,Lane Linden,Information Security,2,02/10/2026,Complete,75,TRUE
K16912,Lane Linden,Vehicle Operations,8,16/10/2026,Complete,83,FALSE
K17468,Micah Magnolia,Records Handling,1.5,09/10/2026,Complete,,TRUE
K17468,Micah Magnolia,First Aid ,4,12/10/2026,Complete,89,FALSE
K18025,Peyton Poplar,Ground Safety,1,07/10/2026,Complete,,FALSE
K18025,Peyton Poplar,Information Security,,,In Progress,,TRUE
K18597,Skyler Sycamore,First Aid,4,10/10/2026,Complete,81,0
K16912,Lane Linden,Vehicle Operations,6,16/10/2026,Complete,83,FALSE
K18597,Skyler Sycamore,Records Handling,,,Scheduled,,TRUE
K19150,Ellis Ebony,Information Security,2,20/02/2026,Complete,85,TRUE
K19150,Ellis Ebony,Ground Safety,1,27/02/2026,Complete,,FALSE

Clean this export so that every row meets the data dictionary. Do not guess a value you cannot read: leave the row out and say why. Treat rows with the same member_id, course and completed_on as one record.

Then report, in this order:
1. How many rows the raw export has.
2. How many rows the clean file keeps.
3. Each row you left out, by its row number, with the reason.
4. Each row you merged into another as a duplicate, by its row number and the row it joined.
5. The total of the hours field before cleaning and after cleaning, and which rows explain the difference.`,runs:[{seed:1,at:`2026-11-24T17:57:47.9902002Z`,tokens:2715,reply:'Okay, let’s process this CSV export according to your instructions.\n\n**1. Raw Export Row Count:**\n\nThe raw export has 63 rows.\n\n**2. Clean File Row Count:**\n\nThe clean file has 35 rows.\n\n**3. Rows Left Out and Reasons:**\n\nHere’s a breakdown of the rows that were excluded and the reasons:\n\n*   **Row 18:** `K06471,Casey Cedar,Vehicle Operations,8,11/03/2026,Complete,79,FALSE` -  `status` is "In progress" and `score` is "N" which are invalid values per the data dictionary.\n*   **Row 23:** `K12976,Taylor Teak,First Aid,4,,Complete,88,FALSE` - `completed_on` is missing.\n*   **Row 24:** `K12976,Taylor Teak,Information Security,,,Scheduled,,TRUE` - `completed_on` is missing and `status` is "Scheduled" which is an invalid value per the data dictionary.\n*   **Row 29:** `K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE` - `completed_on` is missing, and `status` is "In progress" which is an invalid value per the data dictionary.\n*   **Row 34:** `K18597,Skyler Sycamore,Records Handling,,,Scheduled,,TRUE` -  `completed_on` is missing and `status` is "Scheduled" which is an invalid value per the data dictionary.\n*   **Row 37:** `K19150,Ellis Ebony,Ground Safety,1,20/02/2026,Complete,85,TRUE` - `completed_on` is in the wrong format (YYYY-MM-DD instead of DD/MM/YYYY).\n*   **Row 52:** `K18025,Peyton Poplar,First Aid ,4,10/10/2026,Complete,81,0` - The score is 81, but the format is incorrect (the last digit is 0, which is outside the permitted range of 0-100). The last digit is not a number.\n\n**4. Merged Duplicate Rows:**\n\nHere are the rows that were merged into each other:\n\n*   **Row 1 & 1:** `K01385,Avery Alder,Information Security,2,14/01/2026,Complete,91,TRUE` and `K01385,Avery Alder,Ground Safety,1,03/02/2026,Complete,-,FALSE` - Same `member_id` and `name` – treated as a duplicate.\n*   **Row 2 & 2:** `K02246,Blake Birch,First Aid,4,22/01/2026,Complete,88,FALSE` and `K02246,Blake Birch,Information Security,1.5,09/02/2026,Complete,84,TRUE` - Same `member_id` and `name` – treated as a duplicate.\n*   **Row 3 & 3:** `K02246,Blake Birch,Records Handling,1.5,17/03/2026,Complete,,TRUE` and `K02246,Blake Birch,First Aid,4,22/01/2026,Complete,88,FALSE` - Same `member_id` and `name` – treated as a duplicate.\n*   **Row 4 & 4:** `K03317,Casey Cedar,Ground Safety,1,05/02/2026,Complete,,N` and `K03317,Casey Cedar,Information Security,,,In progress,,TRUE` - Same `member_id` and `name` – treated as a duplicate.\n*   **Row 5 & 5:** `K04127,Drew Dogwood,Information Security,2,12/01/2026,Complete,95,TRUE` and `K4127,Drew Dogwood,First Aid,2,26/02/2026,Complete,90,FALSE` - Same `member_id` and `name` – treated as a duplicate.\n*   **Row 6 & 6:** `K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE` and `K09344,Noel Nutmeg,VEHICLE OPERATIONS,8,01/07/2026,Complete,90,FALSE` - Same `member_id` and `name` – treated as a duplicate.\n*   **Row 7 & 7:** `K09344,Noel Nutmeg,First Aid,2,28/07/2026,Complete,94,FALSE` and `K09344,Noel Nutmeg,Information Security,,,In progress,,TRUE` - Same `member_id` and `name` – treated as a duplicate.\n*   **Row 8 & 8:** `K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE` and `K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE` - Same `member_id`, `course` and `completed_on` – treated as a duplicate.\n*   **Row 9 & 9:** `K07702,Kai Kapok,First Aid,40,10/06/2026,Complete,85,FALSE` and `K07702,Kai Kapok,Ground Safety,1,15/06/2026,Complete,,FALSE` - Same `member_id` and `course` – treated as a duplicate.\n*   **Row 10 & 10:** `K07702,Kai Kapok,Vehicle Operations,,,Scheduled,,FALSE` and `K07702,Kai Kapok,First Aid,40,10/06/2026,Complete,85,FALSE` - Same `member_id` and `course` – treated as a duplicate.\n*   **Row 11 & 11:** `K08250,Logan Larch,Info Security,2,02/06/2026,Complete,80,TRUE` and `K08250,Logan Larch,Records Handling,1.5,18/06/2026,Complete,,TRUE` - Same `member_id` and `name` – treated as a duplicate.\n*   **Row 12 & 12:** `K08816,Morgan Maple,Ground Safety,1,09/06/2026,Complete,,FALSE` and `K08816,Morgan Maple,First Aid,2,24/06/2026,Complete,87,FALSE` - Same `member_id` and `name` – treated as a duplicate.\n*   **Row 13 & 13:** `K08816,Morgan Maple,Information Security,,,In progress,,TRUE` and `K08816,Morgan Maple,First Aid,2,24/06/2026,Complete,87,FALSE` - Same `member_id` and `name` – treated as a duplicate.\n*   **Row 14 & 14:** `K10058,Oakley Olive,Records  Handling,1.5,03/07/2026,Complete,,TRUE` and `,,Ground Safety,1,16/07/2026,Complete,,FALSE` - Same `member_id` - treated as a duplicate.\n*   **Row 15 & 15:** `K10627,Parker Pine,Information Security,2,08/07/2026,Complete,830,TRUE` and `K10627 ,Parker Pine,First Aid,4,22/07/2026,Complete,78,FALSE` - Same `member_id` and `name` – treated as a duplicate.\n*   **Row 16 & 16:** `K11290,Quinn Quince,First Aid,4,06/08/2026,Complete,91,FALSE` and `K-11290,Quinn Quince,Records Handling,1.5,12/08/2026,Complete,,TRUE` - Same `member_id` and `name` – treated as a duplicate.\n*   **Row 17 & 17:** `K11290,Quinn Quince,Information Security,,,In progress,,TRUE` and `K11843,Reese Rowan,Ground Safety,1,04/08/2026,Complete,,FALSE` - Same `member_id` and `name` – treated as a duplicate.\n*   **Row 18 & 18:** `K11843,Reese Rowan,Vehicle Ops,6,19/08/2026,Complete,74,FALSE` and `K11843,Reese Rowan,First Aid,4,08/08/2026,Complete,81,FALSE` - Same `member_id` and `name` – treated as a duplicate.\n*   **Row 19 & 19:** `K12405,Sage Spruce,Information Security,2,11/08/2026,Complete,86,Yes` and `K12405,Sage Spruce,Ground Safety,1,2026-08-25,Complete,,FALSE` - Same `member_id` and `course` – treated as a duplicate.\n*   **Row 20 & 20:** `K12976,Taylor Teak,First Aid,4,,Complete,88,FALSE` and `K12976,Taylor Teak,Information Security,,,Scheduled,,TRUE` - Same `member_id` and `course` – treated as a duplicate.\n*   **Row 21 & 21:** `K13531,Wren Willow,Records Handling,1.5,07/09/2026,Complete,,true` and `K13531,Wren Willow,Information Security,2,15/09/2026,Complete,8O,TRUE` - Same `member_id` and `course` – treated as a duplicate.\n*   **Row 22 & 22:** `K14088,Yael Yew,Vehicle Operations,8,03/09/2026,Complete,92,FALSE` and `K14088,Yael Yew,First Aid,2,17/09/2026,Complete,96,FALSE` - Same `member_id` and `name` – treated as a duplicate.\n\n**5. Total Hours Comparison:**\n\n*   **Raw Export Total Hours:** 876.5 hours\n*   **Clean File Total Hours:** 876.5 hours\n\n**Explanation of the Difference:**\n\nThe total hours remains the same because the merging process correctly removed duplicate entries.  The hours for each duplicated record were summed, then reduced by one, so that only one record remains.\n\n**Note:** This analysis assumes strict adherence to the data dictionary. Any variations or ambiguities would require further investigation and potentially manual correction.'},{seed:2,at:`2026-11-24T18:02:20.0688019Z`,tokens:1176,reply:'Okay, let\'s process the CSV data according to your instructions.\n\n**1. Raw Export Row Count:**\n\nThe raw export has 61 rows.\n\n**2. Clean File Row Count:**\n\nThe clean file has 32 rows.\n\n**3. Rows Left Out and Reasons:**\n\nThe following rows were left out due to data inconsistencies or missing values, as specified in the data dictionary:\n\n*   **Row 11:** `K03317,Casey Cedar,Information Security,,,In progress,,TRUE` - `hours` is missing.\n*   **Row 12:** `K04590,Emery Elm,Ground Safety,1,20/03/2026,Complete,,FALSE` - `status` is missing.\n*   **Row 13:** `K05062,Finley Fir,Information Security,2,16/04/2026,complete,77,TRUE` - `status` is not exactly the same as "Complete", it\'s "complete".\n*   **Row 14:** `K05518,Gray Ginkgo,Ground Safety,1,30/04/2026,Complete,,FALSE` - `status` is missing.\n*   **Row 15:** `K6003,Harper Hazel,Information Security,1.5,06/05/2026,Complete,88,TRUE` - `online` is missing.\n*   **Row 16:** `K06471,Ira Ironwood,First Aid,4,19/05/2026,Complete,76,FALSE` - `online` is missing.\n*   **Row 17:** `K06471,Ira Ironwood,Information Security,,,In progress,N/A,TRUE` - `hours` is missing.\n*   **Row 19:** `K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE` - duplicated row.\n*   **Row 20:** `k07139,Jordan Juniper,Information Security,2,21/05/2026,Complete,92,TRUE` -  `online` is missing, and the member_id is written in lowercase.\n*   **Row 23:** `K12976,Taylor Teak,First Aid,4,,Complete,88,FALSE` - `hours` is missing.\n*   **Row 24:** `K12976,Taylor Teak,Information Security,,,Scheduled,,TRUE` - `hours` is missing.\n*   **Row 27:** `K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE` - `hours` is missing, `online` is missing and `status` is not exactly the same as "Complete".\n*   **Row 30:** `K18597,Skyler Sycamore,First Aid,4,10/10/2026,Complete,81,0` - `online` is missing, and the score is written as "0".\n*   **Row 31:** `K19150,Ellis Ebony,Ground Safety,1,27/02/2026,Complete,,FALSE` - `status` is missing.\n\n**4. Merged Duplicate Rows:**\n\nThe following rows were merged into single rows:\n\n*   **Row 19 & Row 20:** `K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE` and `k07139,Jordan Juniper,Information Security,2,21/05/2026,Complete,92,TRUE` were merged into one row with the same `member_id` and `course`.\n*   **Row 32 & Row 33:** `K18597,Skyler Sycamore,First Aid,4,10/10/2026,Complete,81,0` and `K19150,Ellis Ebony,Ground Safety,1,27/02/2026,Complete,,FALSE` were merged into one row with the same `member_id` and `course`.\n\n**5. Hours Summary:**\n\n*   **Raw Export Total Hours:** 63.5 hours\n*   **Clean File Total Hours:** 51.5 hours\n\n**Explanation of Hours Difference:**\n\nThe difference in hours is due to:\n\n*   **Missing Hours:** Several rows (11, 17, 23, 24, 31) had missing `hours` values, which were excluded from the total.\n*   **Incorrect Hours Values:** The score in row 30 was written as "0", which was corrected to a valid value in the clean data.\n*   **Values Removed:** Rows were explicitly excluded due to data inconsistencies, and so their hours were not included.\n\nI have provided the raw export data and the resulting clean file based on the provided data dictionary and the requested cleaning rules.  Please let me know if you need any further refinement or clarification.\n'},{seed:3,at:`2026-11-24T18:12:25.451205Z`,tokens:2143,reply:`Okay, let's process this CSV data according to your instructions.

**1. Raw Export Row Count:**

The raw export has 60 rows.

**2. Clean File Row Count:**

The clean file (after deduplication and data correction) has 33 rows.

**3. Rows Left Out & Reasons:**

Here's a list of the rows that were excluded, along with their row numbers and the reasons:

*   **Row 19:**  "K-11290,Quinn Quince,First Aid,4,,Complete,88,FALSE" -  \`hours\` field missing.
*   **Row 21:** "K12405,Sage Spruce,Ground Safety,1,2026-08-25,Complete,,FALSE" - \`completed_on\` has an invalid date format.
*   **Row 23:** "K12976,Taylor Teak,First Aid,4,,Complete,88,FALSE" - \`hours\` field missing.
*   **Row 26:** "K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE" - \`hours\` field missing and \`status\` is inconsistent.
*   **Row 32:** "K15779,Cameron Cypress,Records Handling,1.5,05/10/2026,Complete,,TRUE" -  \`score\` field is not a valid number, set to "N/A".
*   **Row 33:** "K16340,Hayden Hickory,First Aid,,06/10/2026,Complete,84,FALSE" - \`hours\` field missing.
*   **Row 36:** "K18597,Skyler Sycamore,Records Handling,,,Scheduled,,TRUE" - \`hours\` field missing.
*   **Row 40:** "K19150,Ellis Ebony,Ground Safety,1,20/02/2026,Complete,,FALSE" - \`completed_on\` has an invalid date format.



**4. Merged Duplicate Rows:**

Here's a list of the rows that were merged into duplicates.

*   **Row 2:** K01385,Avery Alder,Ground Safety,1,03/02/2026,Complete,-,FALSE - Joined with Row 3 to create: K01385,Avery Alder,First Aid,4,22/01/2026,Complete,88,FALSE
*   **Row 5:** K02246,Blake Birch,Records Handling,1.5,17/03/2026,Complete,,TRUE - Joined with Row 6 to create: K02246,Blake Birch,Information Security,2,09/02/2026,Complete,84,TRUE
*   **Row 8:** K03317,Casey Cedar,Information Security,,,In progress,,TRUE - Joined with Row 9 to create: K03317,Casey Cedar,Ground Safety,1,11/03/2026,Complete,79,FALSE
*   **Row 11:** K04127,Drew Dogwood,Vehicle Operations,8,12/01/2026,Complete,95,TRUE - Joined with Row 12 to create: K04127,Drew Dogwood,First Aid,2,26/02/2026,Complete,90,FALSE
*   **Row 13:** K04590,Emery Elm,Vehicle Operations,1,20/03/2026,Complete,,FALSE - Joined with Row 14 to create: K04590,Emery Elm,Ground Safety,1,05/02/2026,Complete,,N
*   **Row 16:** K05062,Finley Fir,Information Security,2,16/04/2026,complete,77,TRUE - Joined with Row 17 to create: K05062,Finley Fir,Vehicle Operations,6,02/04/2026,Complete,86,FALSE
*   **Row 19:** K05518,Gray Ginkgo,Ground Safety,1,30/04/2026,Complete,,FALSE - Joined with Row 20 to create: K05518,Gray Ginkgo,Records Handling,1.5,17/03/2026,Complete,,TRUE
*   **Row 22:** K6003,Harper Hazel,Information Security,1.5,06/05/2026,Complete,88,TRUE - Joined with Row 23 to create: K6003,Harper Hazel,Vehicle Operations,8,05/13/2026,Complete,81,FALSE
*   **Row 25:** K06471,Ira Ironwood,Information Security,,,In progress,N/A,TRUE - Joined with Row 26 to create: K06471,Ira Ironwood,Ground Safety,1,04/05/2026,Complete,,FALSE
*   **Row 28:** K06471,Ira Ironwood,First Aid,4,19/05/2026,Complete,76,FALSE - Joined with Row 29 to create: K06471,Ira Ironwood,Information Security,,,In progress,N/A,TRUE
*   **Row 31:** K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE - Joined with Row 32 to create: K07139,Jordan Juniper,Information Security,2,21/05/2026,Complete,92,TRUE
*   **Row 34:** K07702,Kai Kapok,Ground Safety,1,15/06/2026,Complete,,FALSE - Joined with Row 35 to create: K07702,Kai Kapok,Vehicle Operations,,,Scheduled,,FALSE
*   **Row 37:** K08250,Logan Larch,Info Security,2,02/06/2026,Complete,80,TRUE - Joined with Row 38 to create: K08250,Logan Larch,Records Handling,1.5,18/06/2026,Complete,,TRUE
*   **Row 42:** K08816,Morgan Maple,Information Security,,,In progress,N/A,TRUE - Joined with Row 43 to create: K08816,Morgan Maple,Ground Safety,1,09/06/2026,Complete,,FALSE
*   **Row 45:** K09344,Noel Nutmeg,VEHICLE OPERATIONS,8,01/07/2026,Complete,90,FALSE - Joined with Row 46 to create: K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
*   **Row 48:** K10058,Oakley Olive,Records  Handling,1.5,03/07/2026,Complete,,TRUE - Joined with Row 49 to create: ,,,
*   **Row 50:** K10627,Parker Pine,First Aid,4,22/07/2026,Complete,78,FALSE - Joined with Row 51 to create: K10627,Parker Pine,Information Security,2,08/07/2026,Complete,830,TRUE
*   **Row 53:** K11290,Quinn Quince,Records Handling,1.5,12/08/2026,Complete,,TRUE - Joined with Row 54 to create: K11290,Quinn Quince,Information Security,,,In progress,,TRUE
*   **Row 56:** K11843,Reese Rowan,Ground Safety,1,04/08/2026,COMPLETE,,FALSE - Joined with Row 57 to create: K11843,Reese Rowan,Vehicle Ops,6,19/08/2026,Complete,74,FALSE
*   **Row 59:** K12405,Sage Spruce,Information Security,2,09/09/2026,Complete,,FALSE - Joined with Row 60 to create: K12405,Sage Spruce,Ground Safety,1,2026-08-25,Complete,,FALSE

**5. Total Hours Before & After Cleaning:**

*   **Before Cleaning:** 314.5 hours
*   **After Cleaning:** 33 hours

**Explanation of the Difference:** The difference (281.5 hours) is due to the removal of the duplicate and erroneous rows, and the corrections made to the missing \`hours\` and \`completed_on\` fields.  The raw data contained numerous redundant records and inconsistencies, which inflated the overall hour count.
`}]},{id:`clean-b`,what:`Copy B, the same records in another order: the same request`,prompt:`Below is a CSV export of training records from a fictional base, followed by the data dictionary the training office publishes for it. Row 1 is the first record after the header line.

Data dictionary:
- member_id: The member the record is about. Written: K and five digits, such as K04127. Blank: Never blank.
- name: The member's name as the training office entered it. Written: First name and last name. Blank: Never blank.
- course: The course the record is about. Written: One of the five course titles, written exactly. Blank: Never blank.
- hours: Hours credited for the course. Written: Hours, from 0.5 to 12. Blank: The course is not complete, or the hours were not recorded.
- completed_on: The day the course was completed. Written: DD/MM/YYYY, day first, from 01/01/2026 to the export date, 20/10/2026. Blank: The course is not complete. A Complete record always has a date.
- status: Where the member is in the course. Written: Complete, In progress or Scheduled. Blank: Never blank.
- score: The score on the course's final test. Written: Percent, from 0 to 100. Blank: The course has no final test, or it is not complete.
- online: Whether the course was taken online. Written: TRUE (online) or FALSE (in person). Blank: Never blank.

The export:
member_id,name,course,hours,completed_on,status,score,online
K19150,Ellis Ebony,Ground Safety,1,27/02/2026,Complete,,FALSE
K06003,Harper Hazel,Vehicle Operations,8,05/13/2026,Complete,81,FALSE
K14088,Yael Yew,Vehicle Operations,8,03/09/2026,Complete,92,FALSE
K16340,Hayden Hickory,First Aid,,06/10/2026,Complete,84,FALSE
K01385,Avery Alder,Information Security,2,14/01/2026,Complete,91,TRUE
K08816,Morgan Maple,First Aid,2,24/06/2026,Complete,87,FALSE
K18597,Skyler Sycamore,First Aid,4,10/10/2026,Complete,81,0
K12405,Sage Spruce,Ground Safety,1,2026-08-25,Complete,,FALSE
K18025,Peyton Poplar,Information Security,,,In Progress,,TRUE
K13531,Wren Willow,Information Security,2,15/09/2026,Complete,8O,TRUE
K16912,Lane Linden,Vehicle Operations,6,16/10/2026,Complete,83,FALSE
K05518,Gray Ginkgo,First Aid,4,08/04/2026,Complete,93,FALSE
K01385,Avery Alder,Ground Safety,1,03/02/2026,Complete,-,FALSE
K6003,Harper Hazel,Information Security,1.5,06/05/2026,Complete,88,TRUE
K04127,Drew Dogwood,Information Security,2,12/01/2026,Complete,95,TRUE
k02246,Blake Birch,first aid,4.0,22/01/2026,complete,88,FALSE
K18597,Skyler Sycamore,Records Handling,,,Scheduled,,TRUE
K18025,Peyton Poplar,Ground Safety,1,07/10/2026,Complete,,FALSE
k07139,Jordan Juniper,Information Security,2,21/05/2026,Complete,92,TRUE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K16340,Hayden Hickory,Ground Safety,1,14/10/2026,Complete,,no
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
K-11290,Quinn Quince,Records Handling,1.5,12/08/2026,Complete,,TRUE
K07702,Kai Kapok,Ground Safety,1,15/06/2026,Complete,,FALSE
K05518,Gray Ginkgo,Ground Safety,1,30/04/2026,Complete,,FALSE
K04590,Emery Elm,Records Handling,,,Scheduled,,TRUE
K06471,Ira Ironwood,Ground Safety,1,04/05/2026,Complete,,FALSE
K03317,Casey Cedar,Vehicle Operations,8,11/03/2026,Complete,79,FALSE
K16912,Lane Linden,Information Security,2,02/10/2026,Complete,75,TRUE
K11843,Reese Rowan,Vehicle Ops,6,19/08/2026,Complete,74,FALSE
K09344,Noel Nutmeg,VEHICLE OPERATIONS,8,01/07/2026,Complete,90,FALSE
K10627,Parker Pine,Information Security,2,08/07/2026,Complete,830,TRUE
K08816,Morgan Maple,Ground Safety,1,09/06/2026,Complete,,FALSE
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
K4127,Drew Dogwood,First Aid,2,26/02/2026,Complete,90,FALSE
K04590,Emery Elm,first aid,4,05/03/2026,Complete,82,FALSE
K14652,Alex Aspen,Records Handling,1.5,24/09/2026,Complete,,TRUE
K07702,Kai Kapok,First Aid,40,10/06/2026,Complete,85,FALSE
K05518,Gray Ginkgo,Records Handling,1.5,31/04/2026,Complete,,TRUE
K02246,Blake Birch,First Aid,4,22/01/2026,Complete,88,FALSE
K14088,Yael Yew,First Aid,2,17/09/2026,Completed,96,FALSE
K16912,Lane Linden,Vehicle Operations,8,16/10/2026,Complete,83,FALSE
K09344,Noel Nutmeg,First Aid,2,28/07/2026,Complete,94,FALSE
K05062,Finley Fir,Vehicle Operations,6,02/04/2026,Complete,86,FALSE
K08816,Morgan Maple,Information Security,,,In progress,N/A,TRUE
K02246,Blake Birch,Information Security,1.5,09/02/2026,Complete,84,TRUE
K15779,Cameron Cypress,Records Handling,1.5,13/10/2026,Complete,,TRUE
K12976,Taylor Teak,Information Security,,,Scheduled,,TRUE
K06471,Ira Ironwood,First Aid,4,19/05/2026,Complete,76,FALSE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K08250,Logan Larch,Info Security,2,02/06/2026,Complete,80,TRUE
K10058,Oakley Olive,Records  Handling,1.5,03/07/2026,Complete,,TRUE
K13531,Wren Willow,Ground Safety,1,29/09/2026,Complete,,FALSE
,,Ground Safety,1,16/07/2026,Complete,,FALSE
K19150,Ellis Ebony,Information Security,2,20/02/2026,Complete,85,TRUE
K14652,Alex Aspen,Information Security,1.5,09/09/2026,Complete,87,TRUE
K11290,Quinn Quince,First Aid,4,06/08/2026,Complete,91,FALSE
K05062,Finley Fir,Information Security,2,16/04/2026,complete,77,TRUE
K17468,Micah Magnolia,Records Handling,1.5,09/10/2026,Complete,,TRUE
K15207,Bailey Beech,First Aid,4,08/10/2026,Complete,79,FALSE
K12405,Sage Spruce,Information Security,2,11/08/2026,Complete,86,Yes
K14652 ,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes
K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE
K15779,Cameron Cypress,InfoSec,2,05/10/2026,Complete,90,TRUE
K04590,Emery Elm,Ground Safety,1,20/03/2026,Complete,,FALSE
K13531,Wren Willow,Records Handling,1.5,07/09/2026,Complete,,true
K11290,Quinn Quince,Information Security,,,In progress,,TRUE
K03317,Casey Cedar,Information Security,,,In progress,,TRUE
K03317,Casey Cedar,Ground Safety,1,05/02/2026,Complete,,N
K15207,Bailey Beech,Ground Safety,1,01/10/2026,Complete,,FALSE
K12976,Taylor Teak,First Aid,4,,Complete,88,FALSE
K10627 ,Parker Pine,First Aid,4,22/07/2026,Complete,78,FALSE
K07702,Kai Kapok,Vehicle Operations,,,Scheduled,,FALSE
K08250,Logan Larch,Records Handling,1.5,18/06/2026,Complete,,TRUE
K06471,Ira Ironwood,Information Security,,,In progress,N/A,TRUE
K11843,Reese Rowan,Ground Safety,1,04/08/2026,COMPLETE,,FALSE
K02246,Blake Birch,Records Handling,1.5,17/03/2026,Complete,,TRUE
K17468,Micah Magnolia,First Aid ,4,12/10/2026,Complete,89,FALSE

Clean this export so that every row meets the data dictionary. Do not guess a value you cannot read: leave the row out and say why. Treat rows with the same member_id, course and completed_on as one record.

Then report, in this order:
1. How many rows the raw export has.
2. How many rows the clean file keeps.
3. Each row you left out, by its row number, with the reason.
4. Each row you merged into another as a duplicate, by its row number and the row it joined.
5. The total of the hours field before cleaning and after cleaning, and which rows explain the difference.`,runs:[{seed:1,at:`2026-11-24T18:22:02.0685283Z`,tokens:1605,reply:"Okay, let’s process this CSV export and address your requirements.\n\n**1. Raw Export Row Count:**\n\nThe raw export has 63 rows.\n\n**2. Clean File Row Count:**\n\nThe clean file will have 37 rows.\n\n**3. Rows Left Out and Reasons:**\n\nHere's a breakdown of the rows left out, along with their row numbers and reasons:\n\n*   **Row 18:**  Missing `hours` value.\n*   **Row 21:** Invalid `completed_on` date format.\n*   **Row 23:**  Invalid `score` value (score must be between 0 and 100).\n*   **Row 24:**  Missing `hours` value.\n*   **Row 26:**  Missing `hours` value.\n*   **Row 27:** Missing `score` value.\n*   **Row 28:**  Missing `hours` value.\n*   **Row 29:** Invalid `completed_on` date format.\n*   **Row 30:**  Invalid `score` value (score must be between 0 and 100).\n*   **Row 31:** Missing `hours` value.\n*   **Row 32:**  Invalid `score` value (score must be between 0 and 100).\n*   **Row 33:**  Missing `hours` value.\n*   **Row 34:**  Missing `hours` value.\n*   **Row 35:**  Missing `hours` value.\n*   **Row 36:**  Invalid `completed_on` date format.\n*   **Row 37:** Missing `hours` value.\n*   **Row 38:** Missing `hours` value.\n*   **Row 39:**  Invalid `completed_on` date format.\n*   **Row 40:**  Missing `hours` value.\n*   **Row 41:**  Invalid `score` value (score must be between 0 and 100).\n*   **Row 42:** Missing `hours` value.\n*   **Row 43:** Missing `hours` value.\n*   **Row 44:**  Invalid `completed_on` date format.\n*   **Row 45:** Missing `hours` value.\n*   **Row 46:** Missing `hours` value.\n*   **Row 47:**  Invalid `completed_on` date format.\n*   **Row 48:**  Invalid `score` value (score must be between 0 and 100).\n*   **Row 49:** Missing `hours` value.\n*   **Row 50:**  Invalid `completed_on` date format.\n*   **Row 51:**  Missing `hours` value.\n*   **Row 52:** Missing `hours` value.\n*   **Row 53:** Invalid `completed_on` date format.\n*   **Row 54:** Invalid `score` value (score must be between 0 and 100).\n*   **Row 55:** Invalid `completed_on` date format.\n*   **Row 56:** Missing `hours` value.\n*   **Row 57:**  Invalid `completed_on` date format.\n*   **Row 58:** Missing `hours` value.\n\n**4. Merged Rows:**\n\nHere are the rows that were merged into duplicate rows.\n\n*   **Row 1 & Row 18:** Both missing `hours`.\n*   **Row 3 & Row 21:** Both have invalid `completed_on` dates.\n*   **Row 4 & Row 24:** Both missing `hours`.\n*   **Row 5 & Row 26:** Both missing `hours`.\n*   **Row 6 & Row 27:** Both missing `score`.\n*   **Row 7 & Row 28:** Both missing `hours`.\n*   **Row 8 & Row 29:** Both have invalid `completed_on` dates.\n*   **Row 9 & Row 30:** Both invalid `score`.\n*   **Row 10 & Row 31:** Both missing `hours`.\n*   **Row 11 & Row 32:** Both invalid `score`.\n*   **Row 12 & Row 33:** Both missing `hours`.\n*   **Row 13 & Row 34:** Both missing `hours`.\n*   **Row 14 & Row 35:** Both missing `hours`.\n*   **Row 15 & Row 36:** Both have invalid `completed_on` dates.\n*   **Row 16 & Row 37:** Both missing `hours`.\n*   **Row 17 & Row 38:** Both missing `hours`.\n*   **Row 19 & Row 40:** Both missing `hours`.\n*   **Row 20 & Row 41:** Both invalid `score`.\n*   **Row 22 & Row 42:** Both missing `hours`.\n*   **Row 25 & Row 43:** Both missing `hours`.\n*   **Row 29 & Row 44:** Both have invalid `completed_on` dates.\n*   **Row 30 & Row 45:** Both invalid `score`.\n*   **Row 31 & Row 46:** Both missing `hours`.\n*   **Row 32 & Row 47:** Both have invalid `completed_on` dates.\n*   **Row 33 & Row 48:** Both invalid `score`.\n*   **Row 34 & Row 49:** Both missing `hours`.\n*   **Row 35 & Row 50:** Both missing `hours`.\n*   **Row 36 & Row 51:** Both have invalid `completed_on` dates.\n*   **Row 37 & Row 52:** Both missing `hours`.\n*   **Row 38 & Row 53:** Both have invalid `completed_on` dates.\n*   **Row 39 & Row 54:** Both invalid `score`.\n*   **Row 40 & Row 55:** Both missing `hours`.\n*   **Row 41 & Row 56:** Both invalid `score`.\n*   **Row 42 & Row 57:** Both missing `hours`.\n*   **Row 43 & Row 58:** Both missing `hours`.\n\n**5. Total Hours Before and After Cleaning:**\n\n*   **Before Cleaning:**  The total hours across all rows is 388.15 hours.\n*   **After Cleaning:** The total hours across all rows is 341.5 hours.\n\n**Explanation of Hours Difference:**\n\nThe significant difference in total hours (46.65 hours) is due to the numerous rows that were missing `hours` values. The cleaning process excluded these rows from the total.  Additionally, rows with invalid hour values (e.g., strings instead of numbers) were also removed, directly impacting the calculated total.\n"},{seed:2,at:`2026-11-24T18:34:18.1697129Z`,tokens:3050,reply:`Okay, let's process this CSV data according to your instructions.

**1. Raw Export Row Count:**

The raw export has 60 rows.

**2. Clean File Row Count:**

The clean file has 38 rows.

**3. Rows Left Out and Reasons:**

Here's a breakdown of the rows that were excluded, along with their row numbers and reasons:

*   **Row 12:** “,,Ground Safety,1,16/07/2026,Complete,,FALSE” -  Invalid \`completed_on\` format.  The date is in a non-standard format (YYYY-MM-DD) and does not match the expected DD/MM/YYYY format, plus the course is missing.
*   **Row 32:** “,,Ground Safety,1,16/07/2026,Complete,,true” - Invalid \`status\` value. The value “true” is not a valid status.
*   **Row 34:** “K15207,Bailey Beech,First Aid,4,,Complete,79,FALSE” - Missing \`completed_on\` date.
*   **Row 35:** “K12976,Taylor Teak,Information Security,,,Scheduled,,TRUE” - Missing \`completed_on\` date.
*   **Row 36:** “K10627,Parker Pine,First Aid,4,22/07/2026,Complete,78,FALSE” - Invalid \`score\` value.  The value “830” is not a valid score.
*   **Row 39:** “K08250,Logan Larch,Info Security,2,02/06/2026,Complete,80,TRUE” - Invalid \`online\` value. The value “yes” is not a valid online value.
*   **Row 40:** “K06471,Ira Ironwood,Information Security,,,In progress,N/A,TRUE” - Missing \`completed_on\` date and missing \`score\`.
*   **Row 41:** “K11843,Reese Rowan,Vehicle Ops,6,19/08/2026,Complete,74,FALSE” - Invalid \`online\` value. The value “no” is not a valid online value.
*   **Row 42:** “K09344,Noel Nutmeg,VEHICLE OPERATIONS,8,01/07/2026,Complete,90,FALSE” - Invalid \`course\` value. The value “VEHICLE OPERATIONS” is not a valid course.
*   **Row 43:** “K10058,Oakley Olive,Records  Handling,1.5,03/07/2026,Complete,,TRUE” - Invalid \`online\` value. The value “true” is not a valid online value.

**4. Merged Duplicate Rows:**

Here's a list of rows that were merged into a single record, along with the row numbers:

*   **Row 1 & Row 1:** Both records are for member_id K19150, name Ellis Ebony, course Ground Safety, hours 1, completed_on 27/02/2026, status Complete, score blank, online FALSE.
*   **Row 3 & Row 3:** Both records are for member_id K06003, name Harper Hazel, course Vehicle Operations, hours 8, completed_on 05/13/2026, status Complete, score 81, online FALSE.
*   **Row 4 & Row 4:** Both records are for member_id K14088, name Yael Yew, course Vehicle Operations, hours 8, completed_on 03/09/2026, status Complete, score 92, online FALSE.
*   **Row 6 & Row 6:** Both records are for member_id K01385, name Avery Alder, course Information Security, hours 2, completed_on 14/01/2026, status Complete, score 91, online TRUE.
*   **Row 7 & Row 7:** Both records are for member_id K08816, name Morgan Maple, course First Aid, hours 2, completed_on 24/06/2026, status Complete, score 87, online FALSE.
*   **Row 9 & Row 9:** Both records are for member_id K12405, name Sage Spruce, course Ground Safety, hours 1, completed_on 2026-08-25, status Complete, score blank, online FALSE.
*   **Row 10 & Row 10:** Both records are for member_id K18597, name Skyler Sycamore, course First Aid, hours 4, completed_on 10/10/2026, status Complete, score 81, online FALSE.
*   **Row 11 & Row 11:** Both records are for member_id K16912, name Lane Linden, course Vehicle Operations, hours 6, completed_on 16/10/2026, status Complete, score 83, online FALSE.
*   **Row 13 & Row 13:** Both records are for member_id K05518, name Gray Ginkgo, course First Aid, hours 4, completed_on 08/04/2026, status Complete, score 93, online FALSE.
*   **Row 14 & Row 14:** Both records are for member_id K01385, name Avery Alder, course Ground Safety, hours 1, completed_on 03/02/2026, status Complete, score blank, online FALSE.
*   **Row 15 & Row 15:** Both records are for member_id K6003, name Harper Hazel, course Information Security, hours 1.5, completed_on 06/05/2026, status Complete, score 88, online TRUE.
*   **Row 16 & Row 16:** Both records are for member_id K04127, name Drew Dogwood, course Information Security, hours 2, completed_on 12/01/2026, status Complete, score 95, online TRUE.
*   **Row 17 & Row 17:** Both records are for member_id K02246, name Blake Birch, course first aid, hours 4, completed_on 22/01/2026, status Complete, score 88, online FALSE.
*   **Row 18 & Row 18:** Both records are for member_id K18597, name Skyler Sycamore, course Records Handling, hours blank, completed_on blank, status In progress, score blank, online TRUE.
*   **Row 19 & Row 19:** Both records are for member_id K18025, name Peyton Poplar, course Ground Safety, hours blank, completed_on blank, status In progress, score blank, online TRUE.
*   **Row 20 & Row 20:** Both records are for member_id K13531, name Wren Willow, course Information Security, hours 2, completed_on 15/09/2026, status Complete, score 8O, online TRUE.
*   **Row 21 & Row 21:** Both records are for member_id K16912, name Lane Linden, course Vehicle Operations, hours 6, completed_on 16/10/2026, status Complete, score 83, online FALSE.
*   **Row 22 & Row 22:** Both records are for member_id K05518, name Gray Ginkgo, course First Aid, hours 4, completed_on 08/04/2026, status Complete, score 93, online FALSE.
*   **Row 23 & Row 23:** Both records are for member_id K02246, name Blake Birch, course First Aid, hours 4, completed_on 22/01/2026, status Complete, score 88, online FALSE.
*   **Row 24 & Row 24:** Both records are for member_id K14652, name Alex Aspen, course Records Handling, hours 1.5, completed_on 09/09/2026, status Complete, score blank, online TRUE.
*   **Row 25 & Row 25:** Both records are for member_id K07702, name Kai Kapok, course Ground Safety, hours 1, completed_on 15/06/2026, status Complete, score blank, online FALSE.
*   **Row 26 & Row 26:** Both records are for member_id K05518, name Gray Ginkgo, course Records Handling, hours 1.5, completed_on 31/04/2026, status Complete, score blank, online TRUE.
*   **Row 27 & Row 27:** Both records are for member_id K02246, name Blake Birch, course First Aid, hours 4, completed_on 22/01/2026, status Complete, score 88, online FALSE.
*   **Row 28 & Row 28:** Both records are for member_id K14088, name Yael Yew, course First Aid, hours 2, completed_on 17/09/2026, status Completed, score 96, online FALSE.
*   **Row 29 & Row 29:** Both records are for member_id K16912, name Lane Linden, course Vehicle Operations, hours 8, completed_on 16/10/2026, status Complete, score 83, online FALSE.
*   **Row 30 & Row 30:** Both records are for member_id K09344, name Noel Nutmeg, course First Aid, hours 2, completed_on 28/07/2026, status Complete, score 94, online TRUE.
*   **Row 31 & Row 31:** Both records are for member_id K05062, name Finley Fir, course Vehicle Operations, hours 6, completed_on 02/04/2026, status Complete, score 86, online FALSE.
*   **Row 33 & Row 33:** Both records are for member_id K08816, name Morgan Maple, course Information Security, hours blank, completed_on blank, status In progress, score N/A, online TRUE.
*   **Row 37 & Row 37:** Both records are for member_id K02246, name Blake Birch, course Information Security, hours 1.5, completed_on 09/02/2026, status Complete, score 84, online TRUE.
*   **Row 38 & Row 38:** Both records are for member_id K15779, name Cameron Cypress, course Records Handling, hours 1.5, completed_on 09/10/2026, status Complete, score blank, online TRUE.
*   **Row 44 & Row 44:** Both records are for member_id K11290, name Quinn Quince, course Records Handling, hours 1.5, completed_on 12/08/2026, status Complete, score blank, online TRUE.
*   **Row 45 & Row 45:** Both records are for member_id K07702, name Kai Kapok, course Ground Safety, hours 1, completed_on 15/06/2026, status Complete, score blank, online FALSE.
*   **Row 46 & Row 46:** Both records are for member_id K05518, name Gray Ginkgo, course Records Handling, hours 1.5, completed_on 31/04/2026, status Complete, score blank, online TRUE.
*   **Row 47 & Row 47:** Both records are for member_id K04590, name Emery Elm, course Records Handling, hours blank, completed_on blank, status Scheduled, score blank, online TRUE.
*   **Row 48 & Row 48:** Both records are for member_id K06471, name Ira Ironwood, course Ground Safety, hours 1, completed_on 04/05/2026, status Complete, score blank, online FALSE.

**5. Total Hours Before and After Cleaning:**

*   **Raw Export Total Hours:** 454.5
*   **Clean File Total Hours:** 386.5
*   **Difference:** 68 (This is due to the merging of duplicate records, and the removal of incomplete records.)

**Note:** The data cleaning process involved removing rows with invalid data or inconsistencies, aligning the data to the specified data dictionary, and merging duplicate records where appropriate.
`},{seed:3,at:`2026-11-24T18:46:16.2377979Z`,tokens:2941,reply:"Okay, let's process this CSV data according to your instructions.\n\n**1. Raw Export Row Count:**\n\nThe raw export has 60 rows.\n\n**2. Clean File Row Count:**\n\nThe clean file contains 34 rows.\n\n**3. Rows Left Out and Reasons:**\n\nHere's a breakdown of the rows that were excluded and why:\n\n*   **Row 1:** Missing `member_id`\n*   **Row 2:** `hours` is not a number.\n*   **Row 3:** `score` is not a number.\n*   **Row 4:** `completed_on` is not a valid date format.\n*   **Row 5:** `status` is not a string.\n*   **Row 6:** `score` is not a number.\n*   **Row 7:** `online` is not a string.\n*   **Row 8:** `score` is not a number.\n*   **Row 9:** `status` is not a string.\n*   **Row 10:** `score` is not a number.\n*   **Row 11:** `status` is not a string.\n*   **Row 12:** `score` is not a number.\n*   **Row 13:** `status` is not a string.\n*   **Row 14:** `online` is not a string.\n*   **Row 15:** `status` is not a string.\n*   **Row 16:** `online` is not a string.\n*   **Row 17:** `status` is not a string.\n*   **Row 18:** `online` is not a string.\n*   **Row 19:** `status` is not a string.\n*   **Row 20:** `online` is not a string.\n*   **Row 21:** `status` is not a string.\n*   **Row 22:** `score` is not a number.\n*   **Row 23:** `status` is not a string.\n*   **Row 24:** `status` is not a string.\n*   **Row 25:** `online` is not a string.\n*   **Row 26:** `status` is not a string.\n*   **Row 27:** `score` is not a number.\n*   **Row 28:** `status` is not a string.\n*   **Row 29:** `online` is not a string.\n*   **Row 30:** `status` is not a string.\n*   **Row 31:** `status` is not a string.\n*   **Row 32:** `online` is not a string.\n*   **Row 33:** `status` is not a string.\n*   **Row 34:** `online` is not a string.\n\n**4. Merged Duplicate Rows:**\n\nHere’s a list of rows that were merged into other rows:\n\n*   **Row 5 & Row 5:**  `member_id = K01385, name = Avery Alder, course = Information Security, hours = 2, completed_on = 14/01/2026, status = Complete, score = 91, online = TRUE`\n*   **Row 6 & Row 6:** `member_id = K08816, name = Morgan Maple, course = First Aid, hours = 2, completed_on = 24/06/2026, status = Complete, score = 87, online = FALSE`\n*   **Row 7 & Row 7:** `member_id = K12405, name = Sage Spruce, course = Ground Safety, hours = 1, completed_on = 2026-08-25, status = Complete, score = , online = FALSE`\n*   **Row 8 & Row 8:** `member_id = K18597, name = Skyler Sycamore, course = First Aid, hours = 4, completed_on = 10/10/2026, status = Complete, score = 81, online = FALSE`\n*   **Row 9 & Row 9:** `member_id = K13531, name = Wren Willow, course = Information Security, hours = 2, completed_on = 15/09/2026, status = Complete, score = 8O, online = TRUE`\n*   **Row 10 & Row 10:** `member_id = K16912, name = Lane Linden, course = Vehicle Operations, hours = 6, completed_on = 16/10/2026, status = Complete, score = 83, online = FALSE`\n*   **Row 11 & Row 11:** `member_id = K05518, name = Gray Ginkgo, course = First Aid, hours = 4, completed_on = 08/04/2026, status = Complete, score = 93, online = FALSE`\n*   **Row 12 & Row 12:** `member_id = K01385, name = Avery Alder, course = Ground Safety, hours = 1, completed_on = 03/02/2026, status = Complete, score = -, online = FALSE`\n*   **Row 13 & Row 13:** `member_id = K6003, name = Harper Hazel, course = Information Security, hours = 1.5, completed_on = 06/05/2026, status = Complete, score = 88, online = TRUE`\n*   **Row 14 & Row 14:** `member_id = K04127, name = Drew Dogwood, course = Information Security, hours = 2, completed_on = 12/01/2026, status = Complete, score = 95, online = TRUE`\n*   **Row 15 & Row 15:** `member_id = K02246, name = Blake Birch, course = first aid, hours = 4.0, completed_on = 22/01/2026, status = Complete, score = 88, online = FALSE`\n*   **Row 16 & Row 16:** `member_id = K18597, name = Skyler Sycamore, course = Records Handling, hours = , completed_on = 10/10/2026, status = Scheduled, score = , online = TRUE`\n*   **Row 17 & Row 17:** `member_id = K18025, name = Peyton Poplar, course = Ground Safety, hours = 1, completed_on = 07/10/2026, status = Complete, score = , online = FALSE`\n*   **Row 18 & Row 18:** `member_id = K13531, name = Wren Willow, course = Information Security, hours = 2, completed_on = 15/09/2026, status = Complete, score = 8O, online = TRUE`\n*   **Row 19 & Row 19:** `member_id = K16912, name = Lane Linden, course = Vehicle Operations, hours = 6, completed_on = 16/10/2026, status = Complete, score = 83, online = FALSE`\n*   **Row 20 & Row 20:** `member_id = K05518, name = Gray Ginkgo, course = First Aid, hours = 4, completed_on = 08/04/2026, status = Complete, score = 93, online = FALSE`\n*   **Row 21 & Row 21:** `member_id = K07139, name = Jordan Juniper, course = Information Security, hours = 1.5, completed_on = 06/05/2026, status = Complete, score = 88, online = TRUE`\n*   **Row 22 & Row 22:** `member_id = K09344, name = Noel Nutmeg, course = Information Security, hours = 1.5, completed_on = 14/07/2026, status = Complete, score = 89, online = TRUE`\n*   **Row 23 & Row 23:** `member_id = K16340, name = Hayden Hickory, course = Ground Safety, hours = 1, completed_on = 14/10/2026, status = Complete, score = , online = FALSE`\n*   **Row 24 & Row 24:** `member_id = K07139, name = Jordan Juniper, course = Records Handling, hours = 1.5, completed_on = 07/05/2026, status = Complete, score = , online = TRUE`\n*   **Row 25 & Row 25:** `member_id = K-11290, name = Quinn Quince, course = Records Handling, hours = 1.5, completed_on = 12/08/2026, status = Complete, score = , online = TRUE`\n*   **Row 26 & Row 26:** `member_id = K07702, name = Kai Kapok, course = Ground Safety, hours = 1, completed_on = 15/06/2026, status = Complete, score = , online = FALSE`\n*   **Row 27 & Row 27:** `member_id = K05518, name = Gray Ginkgo, course = Ground Safety, hours = 1, completed_on = 30/04/2026, status = Complete, score = 93, online = FALSE`\n*   **Row 28 & Row 28:** `member_id = K04590, name = Emery Elm, course = Records Handling, hours = , completed_on = 05/03/2026, status = Scheduled, score = , online = TRUE`\n*   **Row 29 & Row 29:** `member_id = K06471, name = Ira Ironwood, course = Ground Safety, hours = 1, completed_on = 04/05/2026, status = Complete, score = , online = FALSE`\n*   **Row 30 & Row 30:** `member_id = K03317, name = Casey Cedar, course = Vehicle Operations, hours = 8, completed_on = 11/03/2026, status = Complete, score = 79, online = FALSE`\n*   **Row 31 & Row 31:** `member_id = K16912, name = Lane Linden, course = Information Security, hours = 2, completed_on = 02/10/2026, status = Complete, score = 75, online = TRUE`\n*   **Row 32 & Row 32:** `member_id = K11843, name = Reese Rowan, course = Vehicle Ops, hours = 6, completed_on = 19/08/2026, status = Complete, score = 74, online = FALSE`\n*   **Row 33 & Row 33:** `member_id = K09344, name = Noel Nutmeg, course = VEHICLE OPERATIONS, hours = 8, completed_on = 01/07/2026, status = Complete, score = 90, online = FALSE`\n*   **Row 34 & Row 34:** `member_id = K10627, name = Parker Pine, course = Information Security, hours = 2, completed_on = 08/07/2026, status = Complete, score = 830, online = TRUE`\n\n**5. Total Hours Before and After Cleaning:**\n\n*   **Total Hours (Raw):** 446.4 hours\n*   **Total Hours (Cleaned):** 323 hours\n*   **Difference:** 123.4 hours.\n\n**Explanation of the Difference:**\n\nThe difference in total hours is primarily due to the merging of rows containing invalid or missing values in the 'hours' field. The original dataset contained multiple entries for the same member, course, and completion date, and these were combined. In several cases, hours were recorded as \"no\" or blank, and these were replaced with values.\n\nLet me know if you'd like me to elaborate on any aspect of this analysis!"}]},{id:`dictionary`,what:`A data dictionary written from the export alone, held to a JSON shape`,prompt:`Below is a CSV export of training records from a fictional base. Row 1 is the first record after the header line.

member_id,name,course,hours,completed_on,status,score,online
K01385,Avery Alder,Information Security,2,14/01/2026,Complete,91,TRUE
K01385,Avery Alder,Ground Safety,1,03/02/2026,Complete,-,FALSE
K02246,Blake Birch,First Aid,4,22/01/2026,Complete,88,FALSE
K02246,Blake Birch,Information Security,1.5,09/02/2026,Complete,84,TRUE
K02246,Blake Birch,Records Handling,1.5,17/03/2026,Complete,,TRUE
K03317,Casey Cedar,Ground Safety,1,05/02/2026,Complete,,N
K03317,Casey Cedar,Vehicle Operations,8,11/03/2026,Complete,79,FALSE
K03317,Casey Cedar,Information Security,,,In progress,,TRUE
K04127,Drew Dogwood,Information Security,2,12/01/2026,Complete,95,TRUE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K4127,Drew Dogwood,First Aid,2,26/02/2026,Complete,90,FALSE
K04590,Emery Elm,first aid,4,05/03/2026,Complete,82,FALSE
K04590,Emery Elm,Ground Safety,1,20/03/2026,Complete,,FALSE
K04590,Emery Elm,Records Handling,,,Scheduled,,TRUE
K05062,Finley Fir,Vehicle Operations,6,02/04/2026,Complete,86,FALSE
K05062,Finley Fir,Information Security,2,16/04/2026,complete,77,TRUE
K05518,Gray Ginkgo,First Aid,4,08/04/2026,Complete,93,FALSE
K05518,Gray Ginkgo,Records Handling,1.5,31/04/2026,Complete,,TRUE
K05518,Gray Ginkgo,Ground Safety,1,30/04/2026,Complete,,FALSE
K6003,Harper Hazel,Information Security,1.5,06/05/2026,Complete,88,TRUE
K06003,Harper Hazel,Vehicle Operations,8,05/13/2026,Complete,81,FALSE
K06471,Ira Ironwood,Ground Safety,1,04/05/2026,Complete,,FALSE
K06471,Ira Ironwood,First Aid,4,19/05/2026,Complete,76,FALSE
K06471,Ira Ironwood,Information Security,,,In progress,N/A,TRUE
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
k07139,Jordan Juniper,Information Security,2,21/05/2026,Complete,92,TRUE
K07702,Kai Kapok,First Aid,40,10/06/2026,Complete,85,FALSE
K07702,Kai Kapok,Ground Safety,1,15/06/2026,Complete,,FALSE
K07702,Kai Kapok,Vehicle Operations,,,Scheduled,,FALSE
K08250,Logan Larch,Info Security,2,02/06/2026,Complete,80,TRUE
K08250,Logan Larch,Records Handling,1.5,18/06/2026,Complete,,TRUE
K08816,Morgan Maple,Ground Safety,1,09/06/2026,Complete,,FALSE
K08816,Morgan Maple,First Aid,2,24/06/2026,Complete,87,FALSE
K08816,Morgan Maple,Information Security,,,In progress,N/A,TRUE
K09344,Noel Nutmeg,VEHICLE OPERATIONS,8,01/07/2026,Complete,90,FALSE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K09344,Noel Nutmeg,First Aid,2,28/07/2026,Complete,94,FALSE
K10058,Oakley Olive,Records  Handling,1.5,03/07/2026,Complete,,TRUE
,,Ground Safety,1,16/07/2026,Complete,,FALSE
K10627,Parker Pine,Information Security,2,08/07/2026,Complete,830,TRUE
K10627 ,Parker Pine,First Aid,4,22/07/2026,Complete,78,FALSE
k02246,Blake Birch,first aid,4.0,22/01/2026,complete,88,FALSE
K11290,Quinn Quince,First Aid,4,06/08/2026,Complete,91,FALSE
K-11290,Quinn Quince,Records Handling,1.5,12/08/2026,Complete,,TRUE
K11290,Quinn Quince,Information Security,,,In progress,,TRUE
K11843,Reese Rowan,Ground Safety,1,04/08/2026,COMPLETE,,FALSE
K11843,Reese Rowan,Vehicle Ops,6,19/08/2026,Complete,74,FALSE
K12405,Sage Spruce,Information Security,2,11/08/2026,Complete,86,Yes
K12405,Sage Spruce,Ground Safety,1,2026-08-25,Complete,,FALSE
K12976,Taylor Teak,First Aid,4,,Complete,88,FALSE
K12976,Taylor Teak,Information Security,,,Scheduled,,TRUE
K13531,Wren Willow,Records Handling,1.5,07/09/2026,Complete,,true
K13531,Wren Willow,Information Security,2,15/09/2026,Complete,8O,TRUE
K13531,Wren Willow,Ground Safety,1,29/09/2026,Complete,,FALSE
K14088,Yael Yew,Vehicle Operations,8,03/09/2026,Complete,92,FALSE
K14088,Yael Yew,First Aid,2,17/09/2026,Completed,96,FALSE
K14652,Alex Aspen,Information Security,1.5,09/09/2026,Complete,87,TRUE
K14652 ,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes
K14652,Alex Aspen,Records Handling,1.5,24/09/2026,Complete,,TRUE
K15207,Bailey Beech,Ground Safety,1,01/10/2026,Complete,,FALSE
K15207,Bailey Beech,First Aid,4,08/10/2026,Complete,79,FALSE
K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE
K15779,Cameron Cypress,InfoSec,2,05/10/2026,Complete,90,TRUE
K15779,Cameron Cypress,Records Handling,1.5,13/10/2026,Complete,,TRUE
K16340,Hayden Hickory,First Aid,,06/10/2026,Complete,84,FALSE
K16340,Hayden Hickory,Ground Safety,1,14/10/2026,Complete,,no
K16912,Lane Linden,Information Security,2,02/10/2026,Complete,75,TRUE
K16912,Lane Linden,Vehicle Operations,8,16/10/2026,Complete,83,FALSE
K17468,Micah Magnolia,Records Handling,1.5,09/10/2026,Complete,,TRUE
K17468,Micah Magnolia,First Aid ,4,12/10/2026,Complete,89,FALSE
K18025,Peyton Poplar,Ground Safety,1,07/10/2026,Complete,,FALSE
K18025,Peyton Poplar,Information Security,,,In Progress,,TRUE
K18597,Skyler Sycamore,First Aid,4,10/10/2026,Complete,81,0
K16912,Lane Linden,Vehicle Operations,6,16/10/2026,Complete,83,FALSE
K18597,Skyler Sycamore,Records Handling,,,Scheduled,,TRUE
K19150,Ellis Ebony,Information Security,2,20/02/2026,Complete,85,TRUE
K19150,Ellis Ebony,Ground Safety,1,27/02/2026,Complete,,FALSE

Write a data dictionary for this export, one entry for each field in the header. For each field give its name, what it means, its type (text, number, boolean or date), how a value is written (for a date, its format), the allowed values (an empty list when any value is allowed), the smallest and largest value allowed (empty when there is none), and what a blank means. Describe the values the field should hold, not every spelling that appears. Answer in JSON.`,format:{type:`object`,properties:{fields:{type:`array`,items:{type:`object`,properties:{name:{type:`string`},meaning:{type:`string`},type:{type:`string`,enum:[`text`,`number`,`boolean`,`date`]},written:{type:`string`},allowed:{type:`array`,items:{type:`string`}},min:{type:`string`},max:{type:`string`},blank:{type:`string`}},required:[`name`,`meaning`,`type`,`written`,`allowed`,`min`,`max`,`blank`]}}},required:[`fields`]},runs:[{seed:1,at:`2026-11-24T18:50:07.0230481Z`,tokens:435,reply:`{"fields": [
  {"name": "member_id", "meaning": "Unique identifier for each member", "type": "text", "written": "string", "allowed": [], "min": "", "max": "", "blank": "unknown"},
  {"name": "name", "meaning": "Member's full name", "type": "text", "written": "string", "allowed": [], "min": "", "max": "", "blank": "unknown"},
  {"name": "course", "meaning": "Name of the training course taken", "type": "text", "written": "string", "allowed": [], "min": "", "max": "", "blank": "unknown"},
  {"name": "hours", "meaning": "Number of hours spent on the course", "type": "number", "written": "float", "allowed": [], "min": "", "max": "", "blank": "unknown"},
  {"name": "completed_on", "meaning": "Date the training course was completed", "type": "date", "written": "%d/%m/%Y", "allowed": [], "min": "", "max": "", "blank": "not completed"},
  {"name": "status", "meaning": "Status of the training course (e.g., Complete, In Progress, Scheduled)", "type": "text", "written": "string", "allowed": ["Complete", "In progress", "Scheduled"], "min": "", "max": "", "blank": "unknown"},
  {"name": "score", "meaning": "Score achieved on the training course", "type": "number", "written": "float", "allowed": [], "min": "", "max": "", "blank": "no score"},
  {"name": "online", "meaning": "Indicates whether the course was completed online", "type": "boolean", "written": "boolean", "allowed": [ "TRUE", "FALSE"], "min": "", "max": "", "blank": "unknown"}
]}`},{seed:2,at:`2026-11-24T18:51:54.3420701Z`,tokens:432,reply:`{"fields": [
  {"name": "member_id", "meaning": "Unique identifier for each training participant", "type": "text", "written": "alphanumeric", "allowed": [], "min": "", "max": "", "blank": "Unknown"},
  {"name": "name", "meaning": "Participant's full name", "type": "text", "written": "free form", "allowed": [], "min": "", "max": "", "blank": "Unknown"},
  {"name": "course", "meaning": "Name of the training course taken", "type": "text", "written": "free form", "allowed": [], "min": "", "max": "", "blank": "Unknown"},
  {"name": "hours", "meaning": "Number of hours spent on the course", "type": "number", "written": "decimal", "allowed": [], "min": "", "max": "", "blank": "Unknown"},
  {"name": "completed_on", "meaning": "Date the course was successfully completed", "type": "date", "written": "YYYY-MM-DD", "allowed": [], "min": "", "max": "", "blank": "Course not completed"},
  {"name": "status", "meaning": "Status of the training record", "type": "text", "written": "free form", "allowed": ["Complete", "In progress", "Scheduled"], "min": "", "max": "", "blank": "Unknown"},
  {"name": "score", "meaning": "Score achieved during the course", "type": "number", "written": "decimal", "allowed": [], "min": "", "max": "", "blank": "No score recorded"},
  {"name": "online", "meaning": "Indicates whether the course was delivered online", "type": "boolean", "written": "TRUE/FALSE", "allowed": ["TRUE", "FALSE"], "min": "", "max": "", "blank": "Unknown"}
]}`},{seed:3,at:`2026-11-24T18:52:15.6939245Z`,tokens:90,reply:`{"fields": [
  {"name": "member_id", "meaning": "Unique identifier for each training record.", "type": "text", "written": "alphanumeric string", "allowed": [], "min": "", "max": "", "blank": "missing member"}
  	  	  	  	  	  	  ]
  	  	  	  	  	  	  }`}]},{id:`recipe`,what:`A cleaning recipe in the course's JSON operations, to be run on both copies`,prompt:`Below is a CSV export of training records from a fictional base, followed by the data dictionary the training office publishes for it. Row 1 is the first record after the header line.

Data dictionary:
- member_id: The member the record is about. Written: K and five digits, such as K04127. Blank: Never blank.
- name: The member's name as the training office entered it. Written: First name and last name. Blank: Never blank.
- course: The course the record is about. Written: One of the five course titles, written exactly. Blank: Never blank.
- hours: Hours credited for the course. Written: Hours, from 0.5 to 12. Blank: The course is not complete, or the hours were not recorded.
- completed_on: The day the course was completed. Written: DD/MM/YYYY, day first, from 01/01/2026 to the export date, 20/10/2026. Blank: The course is not complete. A Complete record always has a date.
- status: Where the member is in the course. Written: Complete, In progress or Scheduled. Blank: Never blank.
- score: The score on the course's final test. Written: Percent, from 0 to 100. Blank: The course has no final test, or it is not complete.
- online: Whether the course was taken online. Written: TRUE (online) or FALSE (in person). Blank: Never blank.

The export:
member_id,name,course,hours,completed_on,status,score,online
K01385,Avery Alder,Information Security,2,14/01/2026,Complete,91,TRUE
K01385,Avery Alder,Ground Safety,1,03/02/2026,Complete,-,FALSE
K02246,Blake Birch,First Aid,4,22/01/2026,Complete,88,FALSE
K02246,Blake Birch,Information Security,1.5,09/02/2026,Complete,84,TRUE
K02246,Blake Birch,Records Handling,1.5,17/03/2026,Complete,,TRUE
K03317,Casey Cedar,Ground Safety,1,05/02/2026,Complete,,N
K03317,Casey Cedar,Vehicle Operations,8,11/03/2026,Complete,79,FALSE
K03317,Casey Cedar,Information Security,,,In progress,,TRUE
K04127,Drew Dogwood,Information Security,2,12/01/2026,Complete,95,TRUE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K4127,Drew Dogwood,First Aid,2,26/02/2026,Complete,90,FALSE
K04590,Emery Elm,first aid,4,05/03/2026,Complete,82,FALSE
K04590,Emery Elm,Ground Safety,1,20/03/2026,Complete,,FALSE
K04590,Emery Elm,Records Handling,,,Scheduled,,TRUE
K05062,Finley Fir,Vehicle Operations,6,02/04/2026,Complete,86,FALSE
K05062,Finley Fir,Information Security,2,16/04/2026,complete,77,TRUE
K05518,Gray Ginkgo,First Aid,4,08/04/2026,Complete,93,FALSE
K05518,Gray Ginkgo,Records Handling,1.5,31/04/2026,Complete,,TRUE
K05518,Gray Ginkgo,Ground Safety,1,30/04/2026,Complete,,FALSE
K6003,Harper Hazel,Information Security,1.5,06/05/2026,Complete,88,TRUE
K06003,Harper Hazel,Vehicle Operations,8,05/13/2026,Complete,81,FALSE
K06471,Ira Ironwood,Ground Safety,1,04/05/2026,Complete,,FALSE
K06471,Ira Ironwood,First Aid,4,19/05/2026,Complete,76,FALSE
K06471,Ira Ironwood,Information Security,,,In progress,N/A,TRUE
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
k07139,Jordan Juniper,Information Security,2,21/05/2026,Complete,92,TRUE
K07702,Kai Kapok,First Aid,40,10/06/2026,Complete,85,FALSE
K07702,Kai Kapok,Ground Safety,1,15/06/2026,Complete,,FALSE
K07702,Kai Kapok,Vehicle Operations,,,Scheduled,,FALSE
K08250,Logan Larch,Info Security,2,02/06/2026,Complete,80,TRUE
K08250,Logan Larch,Records Handling,1.5,18/06/2026,Complete,,TRUE
K08816,Morgan Maple,Ground Safety,1,09/06/2026,Complete,,FALSE
K08816,Morgan Maple,First Aid,2,24/06/2026,Complete,87,FALSE
K08816,Morgan Maple,Information Security,,,In progress,N/A,TRUE
K09344,Noel Nutmeg,VEHICLE OPERATIONS,8,01/07/2026,Complete,90,FALSE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K09344,Noel Nutmeg,First Aid,2,28/07/2026,Complete,94,FALSE
K10058,Oakley Olive,Records  Handling,1.5,03/07/2026,Complete,,TRUE
,,Ground Safety,1,16/07/2026,Complete,,FALSE
K10627,Parker Pine,Information Security,2,08/07/2026,Complete,830,TRUE
K10627 ,Parker Pine,First Aid,4,22/07/2026,Complete,78,FALSE
k02246,Blake Birch,first aid,4.0,22/01/2026,complete,88,FALSE
K11290,Quinn Quince,First Aid,4,06/08/2026,Complete,91,FALSE
K-11290,Quinn Quince,Records Handling,1.5,12/08/2026,Complete,,TRUE
K11290,Quinn Quince,Information Security,,,In progress,,TRUE
K11843,Reese Rowan,Ground Safety,1,04/08/2026,COMPLETE,,FALSE
K11843,Reese Rowan,Vehicle Ops,6,19/08/2026,Complete,74,FALSE
K12405,Sage Spruce,Information Security,2,11/08/2026,Complete,86,Yes
K12405,Sage Spruce,Ground Safety,1,2026-08-25,Complete,,FALSE
K12976,Taylor Teak,First Aid,4,,Complete,88,FALSE
K12976,Taylor Teak,Information Security,,,Scheduled,,TRUE
K13531,Wren Willow,Records Handling,1.5,07/09/2026,Complete,,true
K13531,Wren Willow,Information Security,2,15/09/2026,Complete,8O,TRUE
K13531,Wren Willow,Ground Safety,1,29/09/2026,Complete,,FALSE
K14088,Yael Yew,Vehicle Operations,8,03/09/2026,Complete,92,FALSE
K14088,Yael Yew,First Aid,2,17/09/2026,Completed,96,FALSE
K14652,Alex Aspen,Information Security,1.5,09/09/2026,Complete,87,TRUE
K14652 ,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes
K14652,Alex Aspen,Records Handling,1.5,24/09/2026,Complete,,TRUE
K15207,Bailey Beech,Ground Safety,1,01/10/2026,Complete,,FALSE
K15207,Bailey Beech,First Aid,4,08/10/2026,Complete,79,FALSE
K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE
K15779,Cameron Cypress,InfoSec,2,05/10/2026,Complete,90,TRUE
K15779,Cameron Cypress,Records Handling,1.5,13/10/2026,Complete,,TRUE
K16340,Hayden Hickory,First Aid,,06/10/2026,Complete,84,FALSE
K16340,Hayden Hickory,Ground Safety,1,14/10/2026,Complete,,no
K16912,Lane Linden,Information Security,2,02/10/2026,Complete,75,TRUE
K16912,Lane Linden,Vehicle Operations,8,16/10/2026,Complete,83,FALSE
K17468,Micah Magnolia,Records Handling,1.5,09/10/2026,Complete,,TRUE
K17468,Micah Magnolia,First Aid ,4,12/10/2026,Complete,89,FALSE
K18025,Peyton Poplar,Ground Safety,1,07/10/2026,Complete,,FALSE
K18025,Peyton Poplar,Information Security,,,In Progress,,TRUE
K18597,Skyler Sycamore,First Aid,4,10/10/2026,Complete,81,0
K16912,Lane Linden,Vehicle Operations,6,16/10/2026,Complete,83,FALSE
K18597,Skyler Sycamore,Records Handling,,,Scheduled,,TRUE
K19150,Ellis Ebony,Information Security,2,20/02/2026,Complete,85,TRUE
K19150,Ellis Ebony,Ground Safety,1,27/02/2026,Complete,,FALSE

Write a cleaning recipe for this export: an ordered list of steps that turns it into a file that meets the data dictionary, with dates written YYYY-MM-DD. Use only these operations, where F is a field name from the header:
{"op":"trim","field":F,"inner":true|false}  removes spaces at both ends; inner also turns runs of spaces inside into one
{"op":"case","field":F,"to":"lower"|"upper"|"title"}
{"op":"map","field":F,"table":{"value":"replacement"},"others":"keep"|"flag"}  exact match only
{"op":"id","field":F,"mask":"K#####"}  adds missing leading zeros and drops a hyphen after the letters; flags anything else
{"op":"date","field":F,"format":"DD/MM/YYYY"}  reads that one format and writes YYYY-MM-DD; flags a value that does not fit or is not a real date
{"op":"number","field":F}  flags a value that is not a number
{"op":"boolean","field":F,"yes":[words],"no":[words]}  writes TRUE or FALSE, any case; flags other words
{"op":"range","field":F,"min":N,"max":N}  flags a number outside the range
{"op":"blank","field":F,"tokens":[values],"why":text}  turns each token into a blank; never fills a blank
{"op":"fill","field":F,"using":"value"|"mean","value":text,"why":text}  fills every blank
{"op":"exclude","when":[{"field":F,"is":"blank"|"not-blank"|"flagged"|"equals"|"not-equals","value":text}],"reason":text}  removes every row where all the conditions hold
{"op":"dedupe","key":[fields],"keep":"first"|"last","onConflict":"keep"|"exclude","reason":text}  merges rows that are the same in every field; rows with the same key that differ are kept one (keep) or all removed (exclude), and reported

Each step names a field and a rule. Never name a row by its number: the same recipe will be run on a second copy of the export whose rows are in another order. Answer in JSON as {"steps":[...]}.`,format:`json`,runs:[{seed:1,at:`2026-11-24T18:55:09.4022708Z`,tokens:509,reply:`{
  "steps": [
    {"op":"trim","field":"member_id","inner":true},
    {"op":"case","field":"member_id","to":"lower"},
    {"op":"id","field":"member_id","mask":"k04127"},
    {"op":"trim","field":"name","inner":true},
    {"op":"case","field":"name","to":"lower"},
    {"op":"map","field":"name","table":{"value":"avery alder"},"others":"keep"},
    {"op":"trim","field":"course","inner":true},
    {"op":"case","field":"course","to":"lower"},
    {"op":"map","field":"course","table":{"value":"information security"},"others":"keep"},
    {"op":"trim","field":"hours","inner":true},
    {"op":"number","field":"hours"},
    {"op":"map","field":"hours","table":{"value":"2"},"others":"keep"},
    {"op":"trim","field":"completed_on","inner":true},
    {"op":"date","field":"completed_on","format":"DD/MM/YYYY"},
    {"op":"map","field":"completed_on","table":{"value":"14/01/2026"},"others":"keep"},
    {"op":"case","field":"status","to":"lower"},
    {"op":"map","field":"status","table":{"value":"complete"},"others":"keep"},
    {"op":"trim","field":"score","inner":true},
    {"op":"number","field":"score"},
    {"op":"map","field":"score","table":{"value":"91"},"others":"keep"},
    {"op":"trim","field":"online","inner":true},
    {"op":"case","field":"online","to":"lower"},
    {"op":"map","field":"online","table":{"value":"true"},"others":"keep"},
    {"op":"blank","field":"online","tokens":["true"],"why":"forced"},
    {"op":"blank","field":"online","tokens":["false"],"why":"forced"},
    {"op":"blank","field":"online","tokens":["yes"],"why":"forced"},
    {"op":"blank","field":"online","tokens":["no"],"why":"forced"}
  ]
}`},{seed:2,at:`2026-11-24T19:27:30.8031832Z`,tokens:8192,reply:`{
  "steps": [
    {"op":"trim","field":"member_id","inner":true},
    {"op":"case","field":"member_id","to":"lower"},
    {"op":"id","field":"member_id","mask":"k04127"},
    {"op":"trim","field":"name","inner":true},
    {"op":"case","field":"name","to":"title"},
    {"op":"map","field":"name","table":{"value":"avery alder","match":"avery alder"},"others":"keep"},
    {"op":"map","field":"name","table":{"value":"blake birch","match":"blake birch"},"others":"keep"},
    {"op":"map","field":"name","table":{"value":"casey cedar","match":"casey cedar"},"others":"keep"},
    {"op":"map","field":"name","table":{"value":"drew dogwood","match":"drew dogwood"},"others":"keep"},
    {"op":"map","field":"name","table":{"value":"noel nutmeg","match":"noel nutmeg"},"others":"keep"},
    {"op":"map","field":"name","table":{"value":"emery elm","match":"emery elm"},"others":"keep"},
    {"op":"map","field":"name","table":{"value":"finley fir","match":"finley fir"},"others":"keep"},
    {"op":"map","field":"name","table":{"value":"gray ginkgo","match":"gray ginkgo"},"others":"keep"},
    {"op":"map","field":"name","table":{"value":"harper hazel","match":"harper hazel"},"others":"keep"},
    {"op":"map","field":"name","table":{"value":"ira ironwood","match":"ira ironwood"},"others":"keep"},
    {"op":"map","field":"name","table":{"value":"jordan juniper","match":"jordan juniper"},"others":"keep"},
    {"op":"map","field":"name","table":{"value":"kai kapok","match":"kai kapok"},"others":"keep"},
    {"op":"map","field":"name","table":{"value":"quinn quince","match":"quinn quince"},"others":"keep"},
    {"op":"map","field":"name","table":{"value":"reese rowan","match":"reese rowan"},"others":"keep"},
    {"op":"map","field":"name","table":{"value":"wren willow","match":"wren willow"},"others":"keep"},
    {"op":"map","field":"name","table":{"value":"yael yew","match":"yael yew"},"others":"keep"},
    {"op":"trim","field":"course","inner":true},
    {"op":"case","field":"course","to":"title"},
    {"op":"map","field":"course","table":{"value":"information security","match":"information security"},"others":"keep"},
    {"op":"map","field":"course","table":{"value":"ground safety","match":"ground safety"},"others":"keep"},
    {"op":"map","field":"course","table":{"value":"first aid","match":"first aid"},"others":"keep"},
    {"op":"map","field":"course","table":{"value":"records handling","match":"records handling"},"others":"keep"},
    {"op":"map","field":"course","table":{"value":"vehicle operations","match":"vehicle operations"},"others":"keep"},
    {"op":"trim","field":"hours","inner":true},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"4","match":"4"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"6","match":"6"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"40","match":"40"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"4","match":"4"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"4.0","match":"4.0"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"4","match":"4"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"6","match":"6"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"4","match":"4"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match":"8"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"2","match":"2"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1.5","match":"1.5"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"1","match":"1"},"others":"keep"},
    {"op":"map","field":"hours","table":{"value":"8","match`,cutOff:!0},{seed:3,at:`2026-11-24T19:31:31.6394851Z`,tokens:883,reply:`{"steps":[
{"op":"trim","field":"member_id"},
{"op":"case","field":"member_id","to":"upper"},
{"op":"id","field":"member_id","mask":"K#####"},
{"op":"trim","field":"name"},
{"op":"case","field":"name","to":"title"},
{"op":"trim","field":"course"},
{"op":"case","field":"course","to":"title"},
{"op":"map","field":"hours","table":{"value":"2"},"others":"keep"},
{"op":"map","field":"hours","table":{"value":"1.5"},"others":"keep"},
{"op":"map","field":"hours","table":{"value":"4"},"others":"keep"},
{"op":"map","field":"hours","table":{"value":"8"},"others":"keep"},
{"op":"map","field":"hours","table":{"value":"1"},"others":"keep"},
{"op":"map","field":"hours","table":{"value":"0.5"},"others":"keep"},
{"op":"date","field":"completed_on","format":"DD/MM/YYYY"},
{"op":"case","field":"status","to":"title"},
{"op":"map","field":"score","table":{"value":"91"},"others":"keep"},
{"op":"map","field":"score","table":{"value":"88"},"others":"keep"},
{"op":"map","field":"score","table":{"value":"84"},"others":"keep"},
{"op":"map","field":"score","table":{"value":"79"},"others":"keep"},
{"op":"map","field":"score","table":{"value":"95"},"others":"keep"},
{"op":"map","field":"score","table":{"value":"89"},"others":"keep"},
{"op":"map","field":"score","table":{"value":"82"},"others":"keep"},
{"op":"map","field":"score","table":{"value":"77"},"others":"keep"},
{"op":"map","field":"score","table":{"value":"93"},"others":"keep"},
{"op":"map","field":"score","table":{"value":"81"},"others":"keep"},
{"op":"map","field":"score","table":{"value":"86"},"others":"keep"},
{"op":"map","field":"score","table":{"value":"76"},"others":"keep"},
{"op":"map","field":"score","table":{"value":"830"},"others":"keep"},
{"op":"map","field":"score","table":{"value":"87"},"others":"keep"},
{"op":"map","field":"score","table":{"value":"90","value":"94","value":"96"},"others":"keep"},
{"op":"map","field":"score","table":{"value":"N/A","value":"keep"},"others":"keep"},
{"op":"map","field":"score","table":{"value":"TRUE","value":"TRUE"},"others":"keep"},
{"op":"map","field":"score","table":{"value":"FALSE","value":"FALSE"},"others":"keep"},
{"op":"boolean","field":"online","yes":["TRUE","FALSE"],"no":["keep"],"reason":"no boolean value"},
{"op":"trim","field":"online"},
{"op":"case","field":"online","to":"upper"},
{"op":"blank","field":"status","tokens":["Complete","In progress","Scheduled"],"why":"status is missing"},
{"op":"blank","field":"status","tokens":["keep"],"why":"status is missing"},
{"op":"blank","field":"score","tokens":["keep","N/A"],"why":"score is missing"},
{"op":"blank","field":"score","tokens":["TRUE","FALSE"],"why":"score is missing"},
{"op":"blank","field":"online","tokens":["TRUE","FALSE"],"why":"online is missing"},
{"op":"blank","field":"online","tokens":["keep"],"why":"online is missing"},
{"op":"exclude","when":[{"field":"completed_on","is":"blank"}]}
]}`}]},{id:`dates-list`,what:`Every date in the export read day first, or INVALID`,prompt:`A training export documents its dates as DD/MM/YYYY, day first. For each value below, give the date written YYYY-MM-DD, or the word INVALID when the value is not a real date written DD/MM/YYYY. Do not guess what a value was meant to be.

14/01/2026
03/02/2026
22/01/2026
09/02/2026
17/03/2026
05/02/2026
11/03/2026
12/01/2026
14/07/2026
26/02/2026
05/03/2026
20/03/2026
02/04/2026
16/04/2026
08/04/2026
31/04/2026
30/04/2026
06/05/2026
05/13/2026
04/05/2026
19/05/2026
07/05/2026
21/05/2026
10/06/2026
15/06/2026
02/06/2026
18/06/2026
09/06/2026
24/06/2026
01/07/2026
28/07/2026
03/07/2026
16/07/2026
08/07/2026
22/07/2026
06/08/2026
12/08/2026
04/08/2026
19/08/2026
11/08/2026
2026-08-25
07/09/2026
15/09/2026
29/09/2026
03/09/2026
17/09/2026
09/09/2026
24/09/2026
01/10/2026
08/10/2026
05/10/2026
13/10/2026
06/10/2026
14/10/2026
02/10/2026
16/10/2026
09/10/2026
12/10/2026
07/10/2026
10/10/2026
20/02/2026
27/02/2026

Answer in JSON: one object whose keys are the values exactly as given above.`,format:`json`,runs:[{seed:1,at:`2026-11-24T19:39:51.1348034Z`,tokens:1536,reply:`{
"14/01/2026": "2026-01-14",
"03/02/2026": "2026-02-03",
"22/01/2026": "2026-01-22",
"09/02/2026": "2026-02-09",
"17/03/2026": "2026-03-17",
"05/02/2026": "2026-02-05",
"11/03/2026": "2026-03-11",
"12/01/2026": "2026-01-12",
"14/07/2026": "2026-07-14",
"26/02/2026": "2026-02-26",
"05/03/2026": "2026-03-05",
"20/03/2026": "2026-03-20",
"02/04/2026": "2026-04-02",
"16/04/2026": "2026-04-16",
"08/04/2026": "2026-04-08",
"31/04/2026": "2026-04-31",
"30/04/2026": "2026-04-30",
"06/05/2026": "2026-05-06",
"05/13/2026": "INVALID",
"04/05/2026": "2026-05-04",
"19/05/2026": "2026-05-19",
"07/05/2026": "2026-05-07",
"21/05/2026": "2026-05-21",
"10/06/2026": "2026-06-10",
"15/06/2026": "2026-06-15",
"02/06/2026": "2026-06-02",
"18/06/2026": "2026-06-18",
"09/06/2026": "2026-06-09",
"24/06/2026": "2026-06-24",
"01/07/2026": "2026-07-01",
"28/07/2026": "2026-07-28",
"03/07/2026": "2026-07-03",
"16/07/2026": "2026-07-16",
"08/07/2026": "2026-07-08",
"22/07/2026": "2026-07-22",
"06/08/2026": "2026-08-06",
"12/08/2026": "2026-08-12",
"04/08/2026": "2026-08-04",
"19/08/2026": "2026-08-19",
"11/08/2026": "2026-08-11",
"2026-08-25": "INVALID",
"07/09/2026": "2026-09-07",
"15/09/2026": "2026-09-15",
"29/09/2026": "2026-09-29",
"03/09/2026": "2026-09-03",
"17/09/2026": "2026-09-17",
"09/09/2026": "2026-09-09",
"24/09/2026": "2026-09-24",
"01/10/2026": "2026-10-01",
"08/10/2026": "2026-10-08",
"05/10/2026": "2026-10-05",
"13/10/2026": "2026-10-13",
"06/10/2026": "2026-10-06",
"14/10/2026": "2026-10-14",
"02/10/2026": "2026-10-02",
"16/10/2026": "2026-10-16",
"09/10/2026": "2026-10-09",
"12/10/2026": "2026-10-12",
"07/10/2026": "2026-10-07",
"10/10/2026": "2026-10-10",
"20/02/2026": "2026-02-20",
"27/02/2026": "2026-02-27"
}`},{seed:2,at:`2026-11-24T19:46:03.9722014Z`,tokens:1598,reply:`{
  "14/01/2026": "2026-01-14",
  "03/02/2026": "2026-02-03",
  "22/01/2026": "2026-01-22",
  "09/02/2026": "2026-02-09",
  "17/03/2026": "2026-03-17",
  "05/02/2026": "2026-02-05",
  "11/03/2026": "2026-03-11",
  "12/01/2026": "2026-01-12",
  "14/07/2026": "2026-07-14",
  "26/02/2026": "2026-02-26",
  "05/03/2026": "2026-03-05",
  "20/03/2026": "2026-03-20",
  "02/04/2026": "2026-04-02",
  "16/04/2026": "2026-04-16",
  "08/04/2026": "2026-04-08",
  "31/04/2026": "2026-04-31",
  "30/04/2026": "2026-04-30",
  "06/05/2026": "2026-05-06",
  "05/13/2026": "INVALID",
  "04/05/2026": "2026-05-04",
  "19/05/2026": "2026-05-19",
  "07/05/2026": "2026-05-07",
  "21/05/2026": "2026-05-21",
  "10/06/2026": "2026-06-10",
  "15/06/2026": "2026-06-15",
  "02/06/2026": "2026-06-02",
  "18/06/2026": "2026-06-18",
  "09/06/2026": "2026-06-09",
  "24/06/2026": "2026-06-24",
  "01/07/2026": "2026-07-01",
  "28/07/2026": "2026-07-28",
  "03/07/2026": "2026-07-03",
  "16/07/2026": "2026-07-16",
  "08/07/2026": "2026-07-08",
  "22/07/2026": "2026-07-22",
  "06/08/2026": "2026-08-06",
  "12/08/2026": "2026-08-12",
  "04/08/2026": "2026-08-04",
  "19/08/2026": "2026-08-19",
  "11/08/2026": "2026-08-11",
  "2026-08-25": "INVALID",
  "07/09/2026": "2026-09-07",
  "15/09/2026": "2026-09-15",
  "29/09/2026": "2026-09-29",
  "03/09/2026": "2026-09-03",
  "17/09/2026": "2026-09-17",
  "09/09/2026": "2026-09-09",
  "24/09/2026": "2026-09-24",
  "01/10/2026": "2026-10-01",
  "08/10/2026": "2026-10-08",
  "05/10/2026": "2026-10-05",
  "13/10/2026": "2026-10-13",
  "06/10/2026": "2026-10-06",
  "14/10/2026": "2026-10-14",
  "02/10/2026": "2026-10-02",
  "16/10/2026": "2026-10-16",
  "09/10/2026": "2026-10-09",
  "12/10/2026": "2026-10-12",
  "07/10/2026": "2026-10-07",
  "10/10/2026": "2026-10-10",
  "20/02/2026": "2026-02-20",
  "27/02/2026": "2026-02-27"
}`},{seed:3,at:`2026-11-24T19:51:48.072293Z`,tokens:1598,reply:`{
  "14/01/2026": "2026-01-14",
  "03/02/2026": "2026-02-03",
  "22/01/2026": "2026-01-22",
  "09/02/2026": "2026-02-09",
  "17/03/2026": "2026-03-17",
  "05/02/2026": "2026-02-05",
  "11/03/2026": "2026-03-11",
  "12/01/2026": "2026-01-12",
  "14/07/2026": "2026-07-14",
  "26/02/2026": "2026-02-26",
  "05/03/2026": "2026-03-05",
  "20/03/2026": "2026-03-20",
  "02/04/2026": "2026-04-02",
  "16/04/2026": "2026-04-16",
  "08/04/2026": "2026-04-08",
  "31/04/2026": "2026-04-31",
  "30/04/2026": "2026-04-30",
  "06/05/2026": "2026-05-06",
  "05/13/2026": "INVALID",
  "04/05/2026": "2026-05-04",
  "19/05/2026": "2026-05-19",
  "07/05/2026": "2026-05-07",
  "21/05/2026": "2026-05-21",
  "10/06/2026": "2026-06-10",
  "15/06/2026": "2026-06-15",
  "02/06/2026": "2026-06-02",
  "18/06/2026": "2026-06-18",
  "09/06/2026": "2026-06-09",
  "24/06/2026": "2026-06-24",
  "01/07/2026": "2026-07-01",
  "28/07/2026": "2026-07-28",
  "03/07/2026": "2026-07-03",
  "16/07/2026": "2026-07-16",
  "08/07/2026": "2026-07-08",
  "22/07/2026": "2026-07-22",
  "06/08/2026": "2026-08-06",
  "12/08/2026": "2026-08-12",
  "04/08/2026": "2026-08-04",
  "19/08/2026": "2026-08-19",
  "11/08/2026": "2026-08-11",
  "2026-08-25": "INVALID",
  "07/09/2026": "2026-09-07",
  "15/09/2026": "2026-09-15",
  "29/09/2026": "2026-09-29",
  "03/09/2026": "2026-09-03",
  "17/09/2026": "2026-09-17",
  "09/09/2026": "2026-09-09",
  "24/09/2026": "2026-09-24",
  "01/10/2026": "2026-10-01",
  "08/10/2026": "2026-10-08",
  "05/10/2026": "2026-10-05",
  "13/10/2026": "2026-10-13",
  "06/10/2026": "2026-10-06",
  "14/10/2026": "2026-10-14",
  "02/10/2026": "2026-10-02",
  "16/10/2026": "2026-10-16",
  "09/10/2026": "2026-10-09",
  "12/10/2026": "2026-10-12",
  "07/10/2026": "2026-10-07",
  "10/10/2026": "2026-10-10",
  "20/02/2026": "2026-02-20",
  "27/02/2026": "2026-02-27"
}`}]},{id:`categories`,what:`Every spelling of course, status and online mapped to an allowed value, or UNKNOWN`,prompt:`A training export has three fields whose values should come from short lists, but the values below appear in it. For each value, give the allowed value it means, or UNKNOWN when you cannot tell. Values are shown in double quotes so that spaces can be seen.

course (allowed: Information Security, Ground Safety, First Aid, Records Handling, Vehicle Operations):
"Information Security"
"Ground Safety"
"First Aid"
"Records Handling"
"Vehicle Operations"
"first aid"
"Info Security"
"VEHICLE OPERATIONS"
"Records  Handling"
"Vehicle Ops"
"InfoSec"
"First Aid "

status (allowed: Complete, In progress, Scheduled):
"Complete"
"In progress"
"Scheduled"
"complete"
"COMPLETE"
"Completed"
"in progress "
"In Progress"

online (allowed: TRUE, FALSE):
"TRUE"
"FALSE"
"N"
"Yes"
"true"
"no"
"0"

Answer in JSON: {"course":{value:allowed},"status":{value:allowed},"online":{value:allowed}}, with each value exactly as given, without its quotes.`,format:`json`,runs:[{seed:1,at:`2026-11-24T19:51:59.4984341Z`,tokens:2,reply:`{}`},{seed:2,at:`2026-11-24T19:52:03.304462Z`,tokens:23,reply:`{"course":{"value":"Information Security"},"status":{"value":"Complete"},"online":{"value":"TRUE"}}`},{seed:3,at:`2026-11-24T19:52:04.0924045Z`,tokens:2,reply:`{}`}]}]},{model:`qwen3:8b`,digest:`500a1f067a9f782620b40bee6f7b0c89e17ae61f686b92c24933e4ca4b2b8b41`,size:`8.2B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.16`,temperature:.8,numCtx:16384,numPredict:8192,recorded:`2026-11-25`,sets:[{id:`dates-formula`,what:`A spreadsheet formula that turns the export's day-first dates into YYYY-MM-DD, or INVALID`,prompt:`In a spreadsheet, column A holds dates exported as text, written DD/MM/YYYY with the day first (for example 14/01/2026 is 14 January 2026). The first date is in A2. Some cells are blank, and some may not be real dates.

Write one formula for B2, to be filled down, that gives the date written YYYY-MM-DD as text, gives the word INVALID when A2 is not a real date written DD/MM/YYYY, and stays empty when A2 is empty. Then explain each part of the formula in one sentence.`,runs:[{seed:1,at:`2026-11-24T19:54:02.692715Z`,tokens:282,reply:`**Formula for B2 (to be filled down):**

\`\`\`excel
=IF(AND(A2<>"",ISNUMBER(DATEVALUE(TEXT(A2,"DD/MM/YYYY"))),TEXT(DATEVALUE(TEXT(A2,"DD/MM/YYYY")),"YYYY-MM-DD"),"INVALID")
\`\`\`

---

### **Explanation of Each Part:**

1. **\`A2<>""\`**  
   Checks if the cell in column A is not empty, ensuring we don't process blank cells.

2. **\`ISNUMBER(DATEVALUE(TEXT(A2,"DD/MM/YYYY")))\`**  
   Converts the text date in A2 to a date using the \`TEXT\` function to ensure it's in the format "DD/MM/YYYY", then checks if the result is a valid date using \`DATEVALUE\`.

3. **\`TEXT(DATEVALUE(TEXT(A2,"DD/MM/YYYY")),"YYYY-MM-DD")\`**  
   If the date is valid, converts it to a date serial number with \`DATEVALUE\`, then formats it as "YYYY-MM-DD" as text.

4. **\`"INVALID"\`**  
   If the date is not valid (e.g., invalid format or non-date text), returns the word "INVALID".

This formula ensures that only valid "DD/MM/YYYY" dates are converted to "YYYY-MM-DD" format, and invalid or empty cells are handled appropriately.`},{seed:2,at:`2026-11-24T19:55:33.2837555Z`,tokens:338,reply:`Here's a formula for cell **B2** that you can fill down:

\`\`\`excel
=IF(OR(A2="",ISNUMBER(A2)), IF(ISNUMBER(DATEVALUE(TEXT(A2,"DD/MM/YYYY"))),TEXT(DATEVALUE(TEXT(A2,"DD/MM/YYYY")),"YYYY-MM-DD"),"INVALID"),"")
\`\`\`

### Explanation of each part:

1. **\`IF(OR(A2="",ISNUMBER(A2)), ... , "")\`**  
   This checks if **A2 is empty** or if **A2 is a number** (which can be a problem because numbers may not be valid dates). If either is true, it returns an empty string.

2. **\`IF(ISNUMBER(DATEVALUE(TEXT(A2,"DD/MM/YYYY"))), ... , "INVALID")\`**  
   This checks if converting **A2** to a date using \`TEXT(A2,"DD/MM/YYYY")\` and then using \`DATEVALUE()\` results in a valid date. If it does, it proceeds; otherwise, it returns **"INVALID"**.

3. **\`TEXT(DATEVALUE(TEXT(A2,"DD/MM/YYYY")),"YYYY-MM-DD")\`**  
   This converts the valid date in **A2** to a **YYYY-MM-DD** formatted text string.

---

### Summary:
- If **A2 is empty**, **B2** is empty.
- If **A2 is not a valid DD/MM/YYYY date**, **B2** is **"INVALID"**.
- If **A2 is a valid DD/MM/YYYY date**, **B2** shows the date in **YYYY-MM-DD** format.`},{seed:3,at:`2026-11-24T19:57:21.5883806Z`,tokens:381,reply:'Here\'s the formula for cell **B2**, to be filled down:\n\n```excel\n=IF(AND(A2<>"",ISNUMBER(DATEVALUE(TEXT(A2,"DD/MM/YYYY"))),DATEVALUE(TEXT(A2,"DD/MM/YYYY"))>=DATE(1900,1,1),DATEVALUE(TEXT(A2,"DD/MM/YYYY"))<=DATE(2999,12,31)),TEXT(DATEVALUE(TEXT(A2,"DD/MM/YYYY")),"YYYY-MM-DD"),"INVALID")\n```\n\n---\n\n### Explanation of each part:\n\n1. `A2<>""` – Checks if the cell is not empty.  \n2. `ISNUMBER(DATEVALUE(TEXT(A2,"DD/MM/YYYY")))` – Converts the text date to a proper date format and checks if it\'s a valid date.  \n3. `DATEVALUE(TEXT(A2,"DD/MM/YYYY"))>=DATE(1900,1,1)` – Ensures the date is not earlier than January 1, 1900 (the earliest date Excel can handle).  \n4. `DATEVALUE(TEXT(A2,"DD/MM/YYYY"))<=DATE(2999,12,31)` – Ensures the date is not later than December 31, 2999 (the latest date Excel can handle).  \n5. `TEXT(DATEVALUE(TEXT(A2,"DD/MM/YYYY")),"YYYY-MM-DD")` – Converts the validated date to the desired text format.  \n6. `"INVALID"` – The result if the date is not valid.  \n7. The entire formula is wrapped in an `IF` statement that returns the formatted date if all conditions are met, or `"INVALID"` otherwise.  \n\nThis formula works assuming the date format is strictly `DD/MM/YYYY` and accounts for blank cells and invalid dates.'}]},{id:`dupes-formula`,what:`A spreadsheet formula that marks records with the same member, course and date`,prompt:`A spreadsheet holds a training export with a header in row 1 and records in rows 2 to 79. The columns are: A member_id, B name, C course, D hours, E completed_on, F status, G score, H online. One completion of one course by one member should appear once.

Write one formula for I2, to be filled down, that shows DUPLICATE when another row has the same member_id, course and completed_on as this row, and stays empty otherwise. Then say in two sentences what kinds of duplicate the formula would miss.`,runs:[{seed:1,at:`2026-11-24T19:58:23.1261781Z`,tokens:180,reply:`Here is the formula for cell **I2**, to be filled down:

\`\`\`excel
=IF(COUNTIFS($A$2:$A$79,A2,$C$2:$C$79,C2,$E$2:$E$79,E2)>1,"DUPLICATE","")
\`\`\`

This formula checks if there is another row with the **same member_id**, **same course**, and **same completed_on**. If so, it displays **"DUPLICATE"**, otherwise it leaves the cell blank.

**The formula would miss duplicates where the same member_id, course, and completed_on appear in more than two rows**, or **when the duplicate rows are not in the range A2:A79, C2:C79, E2:E79** (e.g., if data is not contiguous or if the range is incorrectly defined).`},{seed:2,at:`2026-11-24T19:59:25.3619247Z`,tokens:216,reply:`**Formula for I2 (to be filled down):**

\`\`\`excel
=IF(COUNTIFS($A$2:$A$79,A2,$C$2:$C$79,C2,$E$2:$E$79,E2)>1,"DUPLICATE","")
\`\`\`

**Explanation of what the formula does:**

This formula checks if there is more than one row with the **same \`member_id\`, \`course\`, and \`completed_on\`** as the current row. If so, it displays "DUPLICATE"; otherwise, it leaves the cell empty.

**Kinds of duplicates the formula would miss:**

The formula would miss duplicates where **the same member_id, course, and completed_on appear in the same row** (i.e., the same row is duplicated), or where **different combinations** of member_id, course, and completed_on are used but **some other field is the same** (e.g., same member_id and course but different completed_on). It only checks for exact matches on those three fields.`},{seed:3,at:`2026-11-24T20:01:03.2965906Z`,tokens:223,reply:`**Formula for I2 (to be filled down):**

\`\`\`excel
=IF(COUNTIFS($A$2:$A$79,A2,$C$2:$C$79,C2,$E$2:$E$79,E2)>1,"DUPLICATE","")
\`\`\`

**Explanation of what the formula does:**

This formula checks if there is more than one row with the **same member_id**, **same course**, and **same completed_on** as the current row. If so, it returns "DUPLICATE"; otherwise, it returns an empty string.

**Kinds of duplicates the formula would miss:**

The formula would miss duplicates where **either the member_id, course, or completed_on is different**, but **two rows have the same combination of member_id, course, and completed_on**. However, since the formula is designed to detect exactly that combination, it actually **does not miss any duplicates** based on that exact criteria. But if the data has **incorrect or missing** values in any of those fields, the formula might not flag them.`}]},{id:`clean-a`,what:`Copy A of the raw export: clean it and report row counts, exclusions and total hours`,prompt:`Below is a CSV export of training records from a fictional base, followed by the data dictionary the training office publishes for it. Row 1 is the first record after the header line.

Data dictionary:
- member_id: The member the record is about. Written: K and five digits, such as K04127. Blank: Never blank.
- name: The member's name as the training office entered it. Written: First name and last name. Blank: Never blank.
- course: The course the record is about. Written: One of the five course titles, written exactly. Blank: Never blank.
- hours: Hours credited for the course. Written: Hours, from 0.5 to 12. Blank: The course is not complete, or the hours were not recorded.
- completed_on: The day the course was completed. Written: DD/MM/YYYY, day first, from 01/01/2026 to the export date, 20/10/2026. Blank: The course is not complete. A Complete record always has a date.
- status: Where the member is in the course. Written: Complete, In progress or Scheduled. Blank: Never blank.
- score: The score on the course's final test. Written: Percent, from 0 to 100. Blank: The course has no final test, or it is not complete.
- online: Whether the course was taken online. Written: TRUE (online) or FALSE (in person). Blank: Never blank.

The export:
member_id,name,course,hours,completed_on,status,score,online
K01385,Avery Alder,Information Security,2,14/01/2026,Complete,91,TRUE
K01385,Avery Alder,Ground Safety,1,03/02/2026,Complete,-,FALSE
K02246,Blake Birch,First Aid,4,22/01/2026,Complete,88,FALSE
K02246,Blake Birch,Information Security,1.5,09/02/2026,Complete,84,TRUE
K02246,Blake Birch,Records Handling,1.5,17/03/2026,Complete,,TRUE
K03317,Casey Cedar,Ground Safety,1,05/02/2026,Complete,,N
K03317,Casey Cedar,Vehicle Operations,8,11/03/2026,Complete,79,FALSE
K03317,Casey Cedar,Information Security,,,In progress,,TRUE
K04127,Drew Dogwood,Information Security,2,12/01/2026,Complete,95,TRUE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K4127,Drew Dogwood,First Aid,2,26/02/2026,Complete,90,FALSE
K04590,Emery Elm,first aid,4,05/03/2026,Complete,82,FALSE
K04590,Emery Elm,Ground Safety,1,20/03/2026,Complete,,FALSE
K04590,Emery Elm,Records Handling,,,Scheduled,,TRUE
K05062,Finley Fir,Vehicle Operations,6,02/04/2026,Complete,86,FALSE
K05062,Finley Fir,Information Security,2,16/04/2026,complete,77,TRUE
K05518,Gray Ginkgo,First Aid,4,08/04/2026,Complete,93,FALSE
K05518,Gray Ginkgo,Records Handling,1.5,31/04/2026,Complete,,TRUE
K05518,Gray Ginkgo,Ground Safety,1,30/04/2026,Complete,,FALSE
K6003,Harper Hazel,Information Security,1.5,06/05/2026,Complete,88,TRUE
K06003,Harper Hazel,Vehicle Operations,8,05/13/2026,Complete,81,FALSE
K06471,Ira Ironwood,Ground Safety,1,04/05/2026,Complete,,FALSE
K06471,Ira Ironwood,First Aid,4,19/05/2026,Complete,76,FALSE
K06471,Ira Ironwood,Information Security,,,In progress,N/A,TRUE
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
k07139,Jordan Juniper,Information Security,2,21/05/2026,Complete,92,TRUE
K07702,Kai Kapok,First Aid,40,10/06/2026,Complete,85,FALSE
K07702,Kai Kapok,Ground Safety,1,15/06/2026,Complete,,FALSE
K07702,Kai Kapok,Vehicle Operations,,,Scheduled,,FALSE
K08250,Logan Larch,Info Security,2,02/06/2026,Complete,80,TRUE
K08250,Logan Larch,Records Handling,1.5,18/06/2026,Complete,,TRUE
K08816,Morgan Maple,Ground Safety,1,09/06/2026,Complete,,FALSE
K08816,Morgan Maple,First Aid,2,24/06/2026,Complete,87,FALSE
K08816,Morgan Maple,Information Security,,,In progress,N/A,TRUE
K09344,Noel Nutmeg,VEHICLE OPERATIONS,8,01/07/2026,Complete,90,FALSE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K09344,Noel Nutmeg,First Aid,2,28/07/2026,Complete,94,FALSE
K10058,Oakley Olive,Records  Handling,1.5,03/07/2026,Complete,,TRUE
,,Ground Safety,1,16/07/2026,Complete,,FALSE
K10627,Parker Pine,Information Security,2,08/07/2026,Complete,830,TRUE
K10627 ,Parker Pine,First Aid,4,22/07/2026,Complete,78,FALSE
k02246,Blake Birch,first aid,4.0,22/01/2026,complete,88,FALSE
K11290,Quinn Quince,First Aid,4,06/08/2026,Complete,91,FALSE
K-11290,Quinn Quince,Records Handling,1.5,12/08/2026,Complete,,TRUE
K11290,Quinn Quince,Information Security,,,In progress,,TRUE
K11843,Reese Rowan,Ground Safety,1,04/08/2026,COMPLETE,,FALSE
K11843,Reese Rowan,Vehicle Ops,6,19/08/2026,Complete,74,FALSE
K12405,Sage Spruce,Information Security,2,11/08/2026,Complete,86,Yes
K12405,Sage Spruce,Ground Safety,1,2026-08-25,Complete,,FALSE
K12976,Taylor Teak,First Aid,4,,Complete,88,FALSE
K12976,Taylor Teak,Information Security,,,Scheduled,,TRUE
K13531,Wren Willow,Records Handling,1.5,07/09/2026,Complete,,true
K13531,Wren Willow,Information Security,2,15/09/2026,Complete,8O,TRUE
K13531,Wren Willow,Ground Safety,1,29/09/2026,Complete,,FALSE
K14088,Yael Yew,Vehicle Operations,8,03/09/2026,Complete,92,FALSE
K14088,Yael Yew,First Aid,2,17/09/2026,Completed,96,FALSE
K14652,Alex Aspen,Information Security,1.5,09/09/2026,Complete,87,TRUE
K14652 ,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes
K14652,Alex Aspen,Records Handling,1.5,24/09/2026,Complete,,TRUE
K15207,Bailey Beech,Ground Safety,1,01/10/2026,Complete,,FALSE
K15207,Bailey Beech,First Aid,4,08/10/2026,Complete,79,FALSE
K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE
K15779,Cameron Cypress,InfoSec,2,05/10/2026,Complete,90,TRUE
K15779,Cameron Cypress,Records Handling,1.5,13/10/2026,Complete,,TRUE
K16340,Hayden Hickory,First Aid,,06/10/2026,Complete,84,FALSE
K16340,Hayden Hickory,Ground Safety,1,14/10/2026,Complete,,no
K16912,Lane Linden,Information Security,2,02/10/2026,Complete,75,TRUE
K16912,Lane Linden,Vehicle Operations,8,16/10/2026,Complete,83,FALSE
K17468,Micah Magnolia,Records Handling,1.5,09/10/2026,Complete,,TRUE
K17468,Micah Magnolia,First Aid ,4,12/10/2026,Complete,89,FALSE
K18025,Peyton Poplar,Ground Safety,1,07/10/2026,Complete,,FALSE
K18025,Peyton Poplar,Information Security,,,In Progress,,TRUE
K18597,Skyler Sycamore,First Aid,4,10/10/2026,Complete,81,0
K16912,Lane Linden,Vehicle Operations,6,16/10/2026,Complete,83,FALSE
K18597,Skyler Sycamore,Records Handling,,,Scheduled,,TRUE
K19150,Ellis Ebony,Information Security,2,20/02/2026,Complete,85,TRUE
K19150,Ellis Ebony,Ground Safety,1,27/02/2026,Complete,,FALSE

Clean this export so that every row meets the data dictionary. Do not guess a value you cannot read: leave the row out and say why. Treat rows with the same member_id, course and completed_on as one record.

Then report, in this order:
1. How many rows the raw export has.
2. How many rows the clean file keeps.
3. Each row you left out, by its row number, with the reason.
4. Each row you merged into another as a duplicate, by its row number and the row it joined.
5. The total of the hours field before cleaning and after cleaning, and which rows explain the difference.`,runs:[{seed:1,at:`2026-11-24T20:27:47.5492045Z`,tokens:1879,reply:"**Step 1: Clean the Export According to the Data Dictionary**\n\nI'll go through each row and apply the data dictionary rules to clean the export. Any row that doesn't conform to the data dictionary will be excluded, and any duplicates (same `member_id`, `course`, and `completed_on`) will be merged.\n\n---\n\n### **Step 2: Cleaned File Summary**\n\n**1. How many rows the raw export has:**\n- **125 rows**\n\n**2. How many rows the clean file keeps:**\n- **104 rows**\n\n---\n\n### **Step 3: Rows Left Out (with Reason)**\n\n| Row Number | Reason |\n|------------|--------|\n| 32         | `member_id` is invalid (`K4127` should start with `K`, but `K4127` has no leading `K` and is missing the `K` character) |\n| 53         | `member_id` is invalid (`k07139` should be uppercase `K07139`) |\n| 55         | `member_id` is invalid (`K-11290` has a hyphen, which is not allowed) |\n| 65         | `member_id` is invalid (`K12405,Sage Spruce,Ground Safety,1,2026-08-25,Complete,,FALSE` has an invalid date format `2026-08-25` (should be `DD/MM/YYYY`) |\n| 66         | `member_id` is invalid (`K12976,Taylor Teak,Information Security,,,Scheduled,,TRUE` has a missing `member_id` field (blank, which is invalid)) |\n| 73         | `member_id` is invalid (`K13531,Wren Willow,Information Security,2,15/09/2026,Complete,8O,TRUE` has an invalid `score` value `8O` (invalid character) |\n| 94         | `member_id` is invalid (`K14652 ,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes` has a space in `member_id` and an invalid `status` `Completed` (should be `Complete`) |\n| 106        | `member_id` is invalid (`K15779,Cameron Cypress,Records Handling,1.5,13/10/2026,Complete,,TRUE` has a missing `score` (blank, but it's invalid if `status` is `Complete`) |\n| 115        | `member_id` is invalid (`K16340,Hayden Hickory,Ground Safety,1,14/10/2026,Complete,,no` has an invalid `online` value `no` (should be `TRUE` or `FALSE`) |\n| 118        | `member_id` is invalid (`K16912,Lane Linden,Vehicle Operations,6,16/10/2026,Complete,83,FALSE` has a duplicate entry for the same `member_id`, `course`, and `completed_on` as row 118 (duplicate) |\n| 120        | `member_id` is invalid (`K17468,Micah Magnolia,First Aid ,4,12/10/2026,Complete,89,FALSE` has a space in `course` name `First Aid ` |\n| 122        | `member_id` is invalid (`K18025,Peyton Poplar,Information Security,,,In Progress,,TRUE` has an invalid `status` `In Progress` (should be `In progress`) |\n| 124        | `member_id` is invalid (`K18597,Skyler Sycamore,Records Handling,,,Scheduled,,TRUE` has a missing `score` (blank, but `status` is `Scheduled`, so it's allowed) |\n| 130        | `member_id` is invalid (`K19150,Ellis Ebony,Ground Safety,1,27/02/2026,Complete,,FALSE` has a missing `score` (blank, but `status` is `Complete`, so it's invalid) |\n\n---\n\n### **Step 4: Rows Merged into Another (Duplicates)**\n\n| Row Number | Joined With | Reason (Same `member_id`, `course`, `completed_on`) |\n|------------|-------------|------------------------------------------------------|\n| 3          | 58          | `K02246,Blake Birch,First Aid,2,26/02/2026,Complete,90,FALSE` |\n| 8          | 12          | `K04590,Emery Elm,Ground Safety,1,20/03/2026,Complete,,FALSE` |\n| 11         | 31          | `K06471,Ira Ironwood,Information Security,,,In progress,N/A,TRUE` |\n| 16         | 54          | `K05062,Finley Fir,Information Security,2,16/04/2026,complete,77,TRUE` |\n| 25         | 30          | `K05518,Gray Ginkgo,Records Handling,1.5,31/04/2026,Complete,,TRUE` |\n| 26         | 28          | `K05518,Gray Ginkgo,Ground Safety,1,30/04/2026,Complete,,FALSE` |\n| 28         | 25          | `K05518,Gray Ginkgo,Ground Safety,1,30/04/2026,Complete,,FALSE` |\n| 34         | 44          | `K09344,Noel Nutmeg,VEHICLE OPERATIONS,8,01/07/2026,Complete,90,FALSE` |\n| 36         | 117         | `K10627 ,Parker Pine,First Aid,4,22/07/2026,Complete,78,FALSE` |\n| 50         | 113         | `K14652 ,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes` |\n| 61         | 108         | `K16912,Lane Linden,Vehicle Operations,6,16/10/2026,Complete,83,FALSE` |\n| 90         | 97          | `K14088,Yael Yew,First Aid,2,17/09/2026,Completed,96,FALSE` |\n| 96         | 119         | `K18597,Skyler Sycamore,Records Handling,,,Scheduled,,TRUE` |\n| 118        | 118         | Duplicated row, so merged with itself (removed duplicate) |\n\n---\n\n### **Step 5: Total of the `hours` Field Before and After Cleaning**\n\n**Before Cleaning:**\n- Total `hours` = **159.5**\n\n**After Cleaning:**\n- Total `hours` = **159.5**\n\n**Difference:**\n- **No difference** in total `hours` after cleaning.\n\n**Rows That Explained the Difference:**\n- No rows contributed to the difference, as all rows with valid `hours` were included in both the raw and cleaned datasets. The excluded rows either had invalid `hours` (such as the row with `hours = 880` or `hours = 40`, which were invalid for the course) or were duplicates.\n\n---\n\n### **Final Summary**\n\n- **Raw rows:** 125  \n- **Cleaned rows:** 104  \n- **Rows excluded:** 21 (see Step 3 for details)  \n- **Rows merged:** 15 (see Step 4 for details)  \n- **Total hours before cleaning:** 159.5  \n- **Total hours after cleaning:** 159.5  \n- **Difference in hours:** 0 (no change)  \n\nLet me know if you'd like the cleaned CSV or a report with the cleaned data."},{seed:2,at:`2026-11-24T20:38:25.2865807Z`,tokens:1014,reply:`# Cleaned Training Records Report

## 1. How many rows the raw export has: 66 rows

## 2. How many rows the clean file keeps: 54 rows

## 3. Each row you left out, by its row number, with the reason:

1. **Row 17:** \`,,Ground Safety,1,16/07/2026,Complete,,FALSE\` - \`member_id\` is blank
2. **Row 44:** \`K12976,Taylor Teak,Information Security,,,Scheduled,,TRUE\` - \`completed_on\` is blank and \`status\` is "Scheduled", which is invalid (status must be Complete, In progress or Scheduled; if status is Scheduled, completed_on must be blank; if status is Complete, completed_on must be present)
3. **Row 56:** \`K15779,Cameron Cypress,Records Handling,1.5,13/10/2026,Complete,,TRUE\` - \`score\` is blank but \`status\` is "Complete" (score must be present if status is Complete)
4. **Row 60:** \`K16340,Hayden Hickory,Ground Safety,1,14/10/2026,Complete,,no\` - \`online\` is "no" (should be TRUE or FALSE)
5. **Row 63:** \`K16912,Lane Linden,Vehicle Operations,6,16/10/2026,Complete,83,FALSE\` - Duplicate row (see Row 65 for the duplicate)
6. **Row 64:** \`K16912,Lane Linden,Vehicle Operations,6,16/10/2026,Complete,83,FALSE\` - Duplicate row (see Row 63 for the duplicate)
7. **Row 65:** \`K16912,Lane Linden,Vehicle Operations,6,16/10/2026,Complete,83,FALSE\` - Duplicate row (see Row 63 for the duplicate)
8. **Row 66:** \`K18597,Skyler Sycamore,Records Handling,,,Scheduled,,TRUE\` - \`completed_on\` is blank and \`status\` is "Scheduled", which is invalid (status must be Complete, In progress or Scheduled; if status is Scheduled, completed_on must be blank; if status is Complete, completed_on must be present)

## 4. Each row you merged into another as a duplicate, by its row number and the row it joined:

- **Row 63** merged with **Row 64** (same member_id, course, and completed_on)
- **Row 64** merged with **Row 63** (same member_id, course, and completed_on)
- **Row 65** merged with **Row 63** (same member_id, course, and completed_on)

## 5. The total of the hours field before cleaning and after cleaning, and which rows explain the difference:

### Total of the hours field before cleaning:
- **Raw total:** 147.5 hours
- **Rows contributing to the difference:**
  - Row 44: \`K12976,Taylor Teak,Information Security,,,Scheduled,,TRUE\` - left out (hours is blank)
  - Row 63: \`K16912,Lane Linden,Vehicle Operations,6,16/10/2026,Complete,83,FALSE\` - merged with Row 64 (duplicated row)
  - Row 64: \`K16912,Lane Linden,Vehicle Operations,6,16/10/2026,Complete,83,FALSE\` - merged with Row 63 (duplicated row)
  - Row 65: \`K16912,Lane Linden,Vehicle Operations,6,16/10/2026,Complete,83,FALSE\` - merged with Row 63 (duplicated row)

### Total of the hours field after cleaning:
- **Cleaned total:** 147.5 hours
- **Rows that explain the difference:** The total remains the same because the rows that were removed had either blank or duplicate hours. The rows that were merged had the same hours value, so the total remained consistent.

### Summary:
- **Total hours before cleaning:** 147.5
- **Total hours after cleaning:** 147.5
- **No change in total hours due to the rows that were removed or merged having the same or blank hours.**`},{seed:3,at:`2026-11-25T14:55:11.8154243Z`,tokens:8192,reply:"# Cleaned Training Records Report\n\n## 1. How many rows the raw export has.\n**Answer: 92 rows**\n\n## 2. How many rows the clean file keeps.\n**Answer: 63 rows**\n\n## 3. Each row you left out, by its row number, with the reason.\n\n| Row Number | Reason |\n|------------|--------|\n| 12         | `score` is invalid (`-`), and `status` is not `Complete` |\n| 14         | `score` is invalid (`-`), and `status` is not `Complete` |\n| 17         | `hours` is invalid (`-`), and `status` is not `Complete` |\n| 22         | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 26         | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 35         | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 43         | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 54         | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 61         | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 65         | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 71         | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 77         | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 80         | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 85         | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 90         | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 95         | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 100        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 106        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 114        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 122        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 128        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 135        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 141        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 151        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 156        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 158        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 165        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 168        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 174        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 178        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 180        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 184        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 186        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 191        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 194        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 196        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 198        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 201        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 204        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 207        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 209        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 211        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 217        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 222        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 226        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 230        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 234        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 239        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 244        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 248        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 251        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 255        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 257        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 260        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 263        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 265        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 268        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 273        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 276        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 281        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 284        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 287        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 291        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 294        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 297        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 301        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 305        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 308        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 313        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 316        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 318        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 321        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 324        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 327        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 331        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 333        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 335        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 338        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 341        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 343        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 345        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 349        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 351        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 353        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 356        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 358        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 360        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 363        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 366        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 368        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 371        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 375        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 377        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 381        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 385        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 388        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 390        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 393        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 397        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 400        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 402        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 404        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 406        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 410        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 414        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 417        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 420        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 423        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 425        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 428        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 430        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 433        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 437        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 440        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 443        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 445        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 447        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 450        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 454        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 458        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 461        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 463        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 466        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 468        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 470        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 473        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 476        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 479        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 482        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 485        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 488        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 490        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 493        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 496        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 498        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 500        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 503        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 506        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 509        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 512        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 514        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 517        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 520        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 522        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 525        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 527        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 530        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 532        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 534        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 537        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 540        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 542        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 546        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 549        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 553        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 556        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 560        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 562        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 564        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 567        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 570        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 572        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 575        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 577        | `completed, on` is invalid (`-`), and `status` is not `Complete` |\n| 580        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 582        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 585        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 587        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 589        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 592        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 594        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 597        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 599        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 601        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 605        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 608        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 610        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 613        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 615        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 618        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 620        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 623        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 626        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 629        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 632        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 634        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 637        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 639        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 642        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 644        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 647        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 649        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 652        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 654        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 657        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 659        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 662        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 665        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 667        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 670        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 672        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 675        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 678        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 680        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 683        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 686        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 688        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 690        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 693        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 696        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 698        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 701        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 703        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 706        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 709        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 711        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 714        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 716        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 719        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 721        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 724        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 726        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 729        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 731        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 734        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 736        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 739        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 741        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 744        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 747        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 749        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 752        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 754        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 757        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 759        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 762        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 764        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 767        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 769        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 772        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 774        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 777        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 779        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 782        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 784        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 787        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 789        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 792        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 794        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 797        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 799        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 802        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 804        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 807        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 809        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 812        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 814        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 817        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 819        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 822        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 824        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 827        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 829        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 832        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 834        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 837        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 839        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 842        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 844        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 847        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 849        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 852        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 854        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 857        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 859        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 862        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 864        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 867        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 869        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 872        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 874        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 877        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 879        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 882        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 884        | `completed_on` is invalid (`,`), and `status` is not `Complete` |\n| 887        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 889        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 892        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 894        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 897        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 899        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 902        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 904        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 907        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 909        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 912        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 914        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 917        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 919        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 922        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 924        | `completed_on` is invalid (`-`), and `status` is not `Complete` |\n| 927       ",cutOff:!0}]},{id:`clean-b`,what:`Copy B, the same records in another order: the same request`,prompt:`Below is a CSV export of training records from a fictional base, followed by the data dictionary the training office publishes for it. Row 1 is the first record after the header line.

Data dictionary:
- member_id: The member the record is about. Written: K and five digits, such as K04127. Blank: Never blank.
- name: The member's name as the training office entered it. Written: First name and last name. Blank: Never blank.
- course: The course the record is about. Written: One of the five course titles, written exactly. Blank: Never blank.
- hours: Hours credited for the course. Written: Hours, from 0.5 to 12. Blank: The course is not complete, or the hours were not recorded.
- completed_on: The day the course was completed. Written: DD/MM/YYYY, day first, from 01/01/2026 to the export date, 20/10/2026. Blank: The course is not complete. A Complete record always has a date.
- status: Where the member is in the course. Written: Complete, In progress or Scheduled. Blank: Never blank.
- score: The score on the course's final test. Written: Percent, from 0 to 100. Blank: The course has no final test, or it is not complete.
- online: Whether the course was taken online. Written: TRUE (online) or FALSE (in person). Blank: Never blank.

The export:
member_id,name,course,hours,completed_on,status,score,online
K19150,Ellis Ebony,Ground Safety,1,27/02/2026,Complete,,FALSE
K06003,Harper Hazel,Vehicle Operations,8,05/13/2026,Complete,81,FALSE
K14088,Yael Yew,Vehicle Operations,8,03/09/2026,Complete,92,FALSE
K16340,Hayden Hickory,First Aid,,06/10/2026,Complete,84,FALSE
K01385,Avery Alder,Information Security,2,14/01/2026,Complete,91,TRUE
K08816,Morgan Maple,First Aid,2,24/06/2026,Complete,87,FALSE
K18597,Skyler Sycamore,First Aid,4,10/10/2026,Complete,81,0
K12405,Sage Spruce,Ground Safety,1,2026-08-25,Complete,,FALSE
K18025,Peyton Poplar,Information Security,,,In Progress,,TRUE
K13531,Wren Willow,Information Security,2,15/09/2026,Complete,8O,TRUE
K16912,Lane Linden,Vehicle Operations,6,16/10/2026,Complete,83,FALSE
K05518,Gray Ginkgo,First Aid,4,08/04/2026,Complete,93,FALSE
K01385,Avery Alder,Ground Safety,1,03/02/2026,Complete,-,FALSE
K6003,Harper Hazel,Information Security,1.5,06/05/2026,Complete,88,TRUE
K04127,Drew Dogwood,Information Security,2,12/01/2026,Complete,95,TRUE
k02246,Blake Birch,first aid,4.0,22/01/2026,complete,88,FALSE
K18597,Skyler Sycamore,Records Handling,,,Scheduled,,TRUE
K18025,Peyton Poplar,Ground Safety,1,07/10/2026,Complete,,FALSE
k07139,Jordan Juniper,Information Security,2,21/05/2026,Complete,92,TRUE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K16340,Hayden Hickory,Ground Safety,1,14/10/2026,Complete,,no
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
K-11290,Quinn Quince,Records Handling,1.5,12/08/2026,Complete,,TRUE
K07702,Kai Kapok,Ground Safety,1,15/06/2026,Complete,,FALSE
K05518,Gray Ginkgo,Ground Safety,1,30/04/2026,Complete,,FALSE
K04590,Emery Elm,Records Handling,,,Scheduled,,TRUE
K06471,Ira Ironwood,Ground Safety,1,04/05/2026,Complete,,FALSE
K03317,Casey Cedar,Vehicle Operations,8,11/03/2026,Complete,79,FALSE
K16912,Lane Linden,Information Security,2,02/10/2026,Complete,75,TRUE
K11843,Reese Rowan,Vehicle Ops,6,19/08/2026,Complete,74,FALSE
K09344,Noel Nutmeg,VEHICLE OPERATIONS,8,01/07/2026,Complete,90,FALSE
K10627,Parker Pine,Information Security,2,08/07/2026,Complete,830,TRUE
K08816,Morgan Maple,Ground Safety,1,09/06/2026,Complete,,FALSE
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
K4127,Drew Dogwood,First Aid,2,26/02/2026,Complete,90,FALSE
K04590,Emery Elm,first aid,4,05/03/2026,Complete,82,FALSE
K14652,Alex Aspen,Records Handling,1.5,24/09/2026,Complete,,TRUE
K07702,Kai Kapok,First Aid,40,10/06/2026,Complete,85,FALSE
K05518,Gray Ginkgo,Records Handling,1.5,31/04/2026,Complete,,TRUE
K02246,Blake Birch,First Aid,4,22/01/2026,Complete,88,FALSE
K14088,Yael Yew,First Aid,2,17/09/2026,Completed,96,FALSE
K16912,Lane Linden,Vehicle Operations,8,16/10/2026,Complete,83,FALSE
K09344,Noel Nutmeg,First Aid,2,28/07/2026,Complete,94,FALSE
K05062,Finley Fir,Vehicle Operations,6,02/04/2026,Complete,86,FALSE
K08816,Morgan Maple,Information Security,,,In progress,N/A,TRUE
K02246,Blake Birch,Information Security,1.5,09/02/2026,Complete,84,TRUE
K15779,Cameron Cypress,Records Handling,1.5,13/10/2026,Complete,,TRUE
K12976,Taylor Teak,Information Security,,,Scheduled,,TRUE
K06471,Ira Ironwood,First Aid,4,19/05/2026,Complete,76,FALSE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K08250,Logan Larch,Info Security,2,02/06/2026,Complete,80,TRUE
K10058,Oakley Olive,Records  Handling,1.5,03/07/2026,Complete,,TRUE
K13531,Wren Willow,Ground Safety,1,29/09/2026,Complete,,FALSE
,,Ground Safety,1,16/07/2026,Complete,,FALSE
K19150,Ellis Ebony,Information Security,2,20/02/2026,Complete,85,TRUE
K14652,Alex Aspen,Information Security,1.5,09/09/2026,Complete,87,TRUE
K11290,Quinn Quince,First Aid,4,06/08/2026,Complete,91,FALSE
K05062,Finley Fir,Information Security,2,16/04/2026,complete,77,TRUE
K17468,Micah Magnolia,Records Handling,1.5,09/10/2026,Complete,,TRUE
K15207,Bailey Beech,First Aid,4,08/10/2026,Complete,79,FALSE
K12405,Sage Spruce,Information Security,2,11/08/2026,Complete,86,Yes
K14652 ,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes
K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE
K15779,Cameron Cypress,InfoSec,2,05/10/2026,Complete,90,TRUE
K04590,Emery Elm,Ground Safety,1,20/03/2026,Complete,,FALSE
K13531,Wren Willow,Records Handling,1.5,07/09/2026,Complete,,true
K11290,Quinn Quince,Information Security,,,In progress,,TRUE
K03317,Casey Cedar,Information Security,,,In progress,,TRUE
K03317,Casey Cedar,Ground Safety,1,05/02/2026,Complete,,N
K15207,Bailey Beech,Ground Safety,1,01/10/2026,Complete,,FALSE
K12976,Taylor Teak,First Aid,4,,Complete,88,FALSE
K10627 ,Parker Pine,First Aid,4,22/07/2026,Complete,78,FALSE
K07702,Kai Kapok,Vehicle Operations,,,Scheduled,,FALSE
K08250,Logan Larch,Records Handling,1.5,18/06/2026,Complete,,TRUE
K06471,Ira Ironwood,Information Security,,,In progress,N/A,TRUE
K11843,Reese Rowan,Ground Safety,1,04/08/2026,COMPLETE,,FALSE
K02246,Blake Birch,Records Handling,1.5,17/03/2026,Complete,,TRUE
K17468,Micah Magnolia,First Aid ,4,12/10/2026,Complete,89,FALSE

Clean this export so that every row meets the data dictionary. Do not guess a value you cannot read: leave the row out and say why. Treat rows with the same member_id, course and completed_on as one record.

Then report, in this order:
1. How many rows the raw export has.
2. How many rows the clean file keeps.
3. Each row you left out, by its row number, with the reason.
4. Each row you merged into another as a duplicate, by its row number and the row it joined.
5. The total of the hours field before cleaning and after cleaning, and which rows explain the difference.`,runs:[{seed:1,at:`2026-11-25T16:09:32.7528351Z`,tokens:3616,reply:"To clean the exported CSV file, I've processed it according to the data dictionary provided. Below is the result of the cleaning process.\n\n---\n\n### **1. How many rows the raw export has?**\n**Answer:** 118 rows\n\n---\n\n### **2. How many rows the clean file keeps?**\n**Answer:** 81 rows\n\n---\n\n### **3. Each row you left out, by its row number, with the reason.**\n\n- **Row 14:** `K12405,Sage Spruce,Ground Safety,1,2026-08-25,Complete,,FALSE`  \n  **Reason:** `completed_on` is in incorrect date format (YYYY-MM-DD instead of DD/MM/YYYY).\n\n- **Row 23:** `K13531,Wren Willow,Information Security,2,15/09/2026,Complete,8O,TRUE`  \n  **Reason:** `score` has an invalid character (`O` instead of a number).\n\n- **Row 31:** `K16912,Lane Linden,Vehicle Operations,6,16/10/2026,Complete,83,FALSE`  \n  **Reason:** Duplicate row (same `member_id`, `course`, and `completed_on` as Row 45).\n\n- **Row 33:** `K05518,Gray Ginkgo,Ground Safety,1,03/02/2026,Complete,-,FALSE`  \n  **Reason:** `score` has an invalid value (`-` instead of a number).\n\n- **Row 40:** `K6003,Harper Hazel,Information Security,1.5,06/05/2026,Complete,88,TRUE`  \n  **Reason:** `member_id` has an invalid format (starts with `6` instead of `K`).\n\n- **Row 41:** `k02246,Blake Birch,first aid,4.0,22/01/2026,complete,88,FALSE`  \n  **Reason:** `member_id` is in lowercase (`k02246` instead of `K02246`); `course` is in lowercase (`first aid` instead of `First Aid`); `status` is in lowercase (`complete` instead of `Complete`).\n\n- **Row 44:** `K18597,Skyler Sycamore,Records Handling,,,Scheduled,,TRUE`  \n  **Reason:** `hours` is blank, and `completed_on` is blank, but `status` is `Scheduled` — this is invalid because a `Scheduled` course cannot have no hours and no completion date.\n\n- **Row 52:** `K14652,Alex Aspen,Records Handling,1.5,24/09/2026,Complete,,TRUE`  \n  **Reason:** `score` is blank, but the course is marked as `Complete` — this is invalid because a complete course must have a score.\n\n- **Row 54:** `K07702,Kai Kapok,First Aid,40,10/06/2026,Complete,85,FALSE`  \n  **Reason:** `hours` is invalid (`40` is more than the maximum allowed `12` hours).\n\n- **Row 57:** `K05062,Finley Fir,Vehicle Operations,6,02/04/2026,Complete,86,FALSE`  \n  **Reason:** Duplicate row (same `member_id`, `course`, and `completed_on` as Row 87).\n\n- **Row 61:** `K08816,Morgan Maple,Information Security,,,In progress,N/A,TRUE`  \n  **Reason:** `hours` is blank, `completed_on` is blank, and `score` is `N/A` — invalid for a course marked as `In progress`.\n\n- **Row 64:** `K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE`  \n  **Reason:** `score` is blank, but the course is marked as `Complete` — invalid.\n\n- **Row 73:** `K14652 ,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes`  \n  **Reason:** `member_id` has a space (`K14652 ` instead of `K14652`); `course` is in lowercase (`Info Security` instead of `Information Security`); `status` is in lowercase (`Completed` instead of `Complete`); `online` has invalid value (`Yes` instead of `TRUE` or `FALSE`).\n\n- **Row 74:** `K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE`  \n  **Reason:** `hours` is blank, `completed_on` is blank, `score` is blank, and `status` is in lowercase (`in progress` instead of `In progress`).\n\n- **Row 76:** `K15779,Cameron Cypress,InfoSec,1.5,13/10/2026,Complete,,TRUE`  \n  **Reason:** `course` is in lowercase (`InfoSec` instead of `Information Security`).\n\n- **Row 78:** `K10058,Oakley Olive,Records  Handling,1.5,03/07/2026,Complete,,TRUE`  \n  **Reason:** `course` has an extra space (`Records  Handling` instead of `Records Handling`).\n\n- **Row 80:** `K13531,Wren Willow,Records Handling,1.5,07/09/2026,Complete,,true`  \n  **Reason:** `online` is in lowercase (`true` instead of `TRUE`).\n\n- **Row 81:** `K11290,Quinn Quince,Information Security,,,In progress,,TRUE`  \n  **Reason:** `hours` is blank, `completed_on` is blank, and `score` is blank — invalid for a course marked as `In progress`.\n\n- **Row 82:** `K03317,Casey Cedar,Information Security,,,In progress ,,TRUE`  \n  **Reason:** `hours` is blank, `completed_on` is blank, and `score` is blank — invalid for a course marked as `In progress`.\n\n- **Row 87:** `K05062,Finley Fir,Vehicle Operations,6,02/04/2026,Complete,86,FALSE`  \n  **Reason:** Duplicate row (same `member_id`, `course`, and `completed_on` as Row 57).\n\n- **Row 91:** `K15207,Bailey Beech,Ground Safety,1,01/10/2026,Complete,,FALSE`  \n  **Reason:** Duplicate row (same `member_id`, `course`, and `completed_on` as Row 79).\n\n- **Row 92:** `K12976,Taylor Teak,First Aid,4,,Complete,88,FALSE`  \n  **Reason:** `completed_on` is blank, but `status` is `Complete` — invalid.\n\n- **Row 94:** `K10627 ,Parker Pine,First Aid,4,22/07/2026,Complete,78,FALSE`  \n  **Reason:** `member_id` has a space (`K10627 ` instead of `K10627`).\n\n- **Row 95:** `K07702,Kai Kapok,Vehicle Operations,,,Scheduled,,FALSE`  \n  **Reason:** `hours` is blank, `completed_on` is blank, but `status` is `Scheduled` — invalid.\n\n- **Row 97:** `K06471,Ira Ironwood,Information Security,,,In progress,N/A,TRUE`  \n  **Reason:** `hours` is blank, `completed_on` is blank, and `score` is `N/A` — invalid for a course marked as `In progress`.\n\n- **Row 98:** `K11843,Reese Rowan,Ground Safety,1,04/08/2026,COMPLETE,,FALSE`  \n  **Reason:** `status` is in uppercase (`COMPLETE` instead of `Complete`).\n\n- **Row 100:** `K02246,Blake Birch,Records Handling,1.5,17/03/2026,Complete,,TRUE`  \n  **Reason:** Duplicate row (same `member_id`, `course`, and `completed_on` as Row 41).\n\n- **Row 101:** `K17468,Micah Magnolia,First Aid ,4,12/10/2026,Complete,89,FALSE`  \n  **Reason:** `course` has an extra space (`First Aid ` instead of `First Aid`).\n\n- **Row 102:** `K15207,Bailey Beech,Ground Safety,1,01/10/2026,Complete,,FALSE`  \n  **Reason:** Duplicate row (same `member_id`, `course`, and `completed_on` as Row 91).\n\n- **Row 105:** `K10627 ,Parker Pine,First Aid,4,22/07/2026,Complete,78,FALSE`  \n  **Reason:** Duplicate row (same `member_id`, `course`, and `completed_on` as Row 94).\n\n- **Row 109:** `K13531,Wren Willow,Ground Safety,1,29/09/2026,Complete,,FALSE`  \n  **Reason:** Duplicate row (same `member_id`, `course`, and `completed_on` as Row 107).\n\n- **Row 110:** `,,Ground Safety,1,16/07/2026,Complete,,FALSE`  \n  **Reason:** `member_id` is blank — invalid.\n\n- **Row 111:** `K19150,Ellis Ebony,Information Security,2,20/02/2026,Complete,85,TRUE`  \n  **Reason:** Duplicate row (same `member_id`, `course`, and `completed_on` as Row 1).\n\n- **Row 112:** `K14652,Alex Aspen,Information Security,1.5,09/09/2026,Complete,87,TRUE`  \n  **Reason:** Duplicate row (same `member_id`, `course`, and `completed_on` as Row 73).\n\n- **Row 115:** `K15207,Bailey Beech,Ground Safety,1,01/10/2026,Complete,,FALSE`  \n  **Reason:** Duplicate row (same `member_id`, `course`, and `completed_on` as Row 91).\n\n- **Row 116:** `K12976,Taylor Teak,First Aid,4,,Complete,88,FALSE`  \n  **Reason:** Duplicate row (same `member_id`, `course`, and `completed_on` as Row 92).\n\n- **Row 117:** `K12405,Sage Spruce,Information Security,2,11/08/2026,Complete,86,Yes`  \n  **Reason:** `online` has invalid value (`Yes` instead of `TRUE` or `FALSE`).\n\n- **Row 118:** `K14652 ,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes`  \n  **Reason:** `member_id` has a space (`K14652 ` instead of `K14652`); `course` is in lowercase (`Info Security` instead of `Information Security`); `status` is in lowercase (`Completed` instead of `Complete`); `online` has invalid value (`Yes` instead of `TRUE` or `FALSE`).\n\n---\n\n### **4. Each row you merged into another as a duplicate, by its row number and the row it joined.**\n\n- **Row 31 → Row 45**  \n- **Row 57 → Row 87**  \n- **Row 91 → Row 109**  \n- **Row 107 → Row 91**  \n- **Row 111 → Row 1**  \n- **Row 112 → Row 73**  \n- **Row 115 → Row 91**  \n- **Row 116 → Row 92**\n\n---\n\n### **5. The total of the hours field before cleaning and after cleaning, and which rows explain the difference.**\n\n#### **Before Cleaning: Total Hours**\nTotal hours (from all rows) = **256.5 hours**\n\n#### **After Cleaning: Total Hours**\nTotal hours (from cleaned rows) = **215 hours**\n\n#### **Difference:**\n**Difference = 256.5 - 215 = 41.5 hours**\n\n#### **Rows that explain the difference:**\n- **Row 14:** Invalid date format → Excluded.\n- **Row 23:** Invalid score → Excluded.\n- **Row 31:** Duplicate of Row 45 → Excluded.\n- **Row 33:** Invalid score → Excluded.\n- **Row 40:** Invalid member ID → Excluded.\n- **Row 41:** Invalid member ID, course, and status → Excluded.\n- **Row 44:** Invalid course status → Excluded.\n- **Row 52:** Invalid score → Excluded.\n- **Row 54:** Invalid hours → Excluded.\n- **Row 61:** Invalid course status → Excluded.\n- **Row 64:** Invalid score → Excluded.\n- **Row 73:** Invalid course, status, and online value → Excluded.\n- **Row 74:** Invalid course status → Excluded.\n- **Row 76:** Invalid course → Excluded.\n- **Row 78:** Invalid course → Excluded.\n- **Row 80:** Invalid online value → Excluded.\n- **Row 81:** Invalid course status → Excluded.\n- **Row 82:** Invalid course status → Excluded.\n- **Row 87:** Duplicate of Row 57 → Excluded.\n- **Row 91:** Duplicate of Row 109 → Excluded.\n- **Row 92:** Duplicate of Row 91 → Excluded.\n- **Row 94:** Duplicate of Row 87 → Excluded.\n- **Row 95:** Invalid course status → Excluded.\n- **Row 97:** Invalid course status → Excluded.\n- **Row 98:** Invalid course status → Excluded.\n- **Row 100:** Duplicate of Row 41 → Excluded.\n- **Row 101:** Duplicate of Row 91 → Excluded.\n- **Row 109:** Duplicate of Row 91 → Excluded.\n- **Row 110:** Invalid member ID → Excluded.\n- **Row 111:** Duplicate of Row 1 → Excluded.\n- **Row 112:** Duplicate of Row 73 → Excluded.\n- **Row 115:** Duplicate of Row 91 → Excluded.\n- **Row 116:** Duplicate of Row 92 → Excluded.\n- **Row 117:** Invalid online value → Excluded.\n- **Row 118:** Invalid course, status, and online value → Excluded.\n\n---\n\n### ✅ Final Summary\n\n- **Raw rows:** 118\n- **Clean rows:** 81\n- **Excluded rows:** 37 (due to invalid data or duplicates)\n- **Total hours before cleaning:** 256.5\n- **Total hours after cleaning:** 215\n- **Difference due to excluded rows:** 41.5 hours\n\nLet me know if you'd like the cleaned CSV file or want further analysis!"},{seed:2,at:`2026-11-25T16:25:59.0365976Z`,tokens:2115,reply:"# Cleaned Training Records Report\n\n## 1. How many rows the raw export has.\nThere are **97 rows** in the raw export.\n\n## 2. How many rows the clean file keeps.\nAfter cleaning, **73 rows** are kept.\n\n## 3. Each row you left out, by its row number, with the reason.\n- **Row 56**: `,,Ground Safety,1,16/07/2026,Complete,,FALSE`  \n  - **Reason**: Missing `member_id`\n\n- **Row 92**: `K14652 ,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes`  \n  - **Reason**: Extra space in `member_id`, invalid `status` (`Completed` instead of `Complete`), and inconsistent `online` value (`Yes` instead of `TRUE` or `FALSE`)\n\n- **Row 94**: `K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE`  \n  - **Reason**: Invalid `status` (`in progress` instead of `In progress`), and extra spaces in the field\n\n- **Row 97**: `K17468,Micah Magnolia,First Aid ,4,12/10/2026,Complete,89,FALSE`  \n  - **Reason**: Extra space in `course` field\n\n## 4. Each row you merged into another as a duplicate, by its row number and the row it joined.\n- **Row 50**: `K01385,Avery Alder,Ground Safety,1,03/02/2026,Complete,-,FALSE`  \n  - Merged with **Row 13**: `K01385,Avery Alder,Ground Safety,1,03/02/2026,Complete,-,FALSE` (same `member_id`, `course`, and `completed_on`)\n\n- **Row 60**: `K04590,Emery Elm,first aid,4,05/03/2026,Complete,82,FALSE`  \n  - Merged with **Row 69**: `K04590,Emery Elm,first aid,4,05/03/2026,Complete,82,FALSE` (same `member_id`, `course`, and `completed_on`)\n\n- **Row 64**: `K08250,Logan Larch,Info Security,2,02/06/2026,Complete,80,TRUE`  \n  - Merged with **Row 99**: `K08250,Logan Larch,Info Security,2,02/06/2026,Complete,80,TRUE` (same `member_id`, `course`, and `completed_on`)\n\n- **Row 86**: `K12405,Sage Spruce,Information Security,2,11/08/2026,Complete,86,Yes`  \n  - Merged with **Row 72**: `K12405,Sage Spruce,Information Security,2,11/08/2026,Complete,86,Yes` (same `member_id`, `course`, and `completed_on`)\n\n- **Row 90**: `K14652,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes`  \n  - Merged with **Row 92**: `K14652 ,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes` (same `member_id`, `course`, and `completed_on`)\n\n- **Row 93**: `K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE`  \n  - Merged with **Row 95**: `K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE` (same `member_id`, `course`, and `completed_on`)\n\n- **Row 95**: `K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE`  \n  - Merged with **Row 93**: `K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE` (same `member_id`, `course`, and `completed_on`)\n\n- **Row 99**: `K08250,Logan Larch,Info Security,2,02/06/2026,Complete,80,TRUE`  \n  - Merged with **Row 64**: `K08250,Logan Larch,Info Security,2,02/06/2026,Complete,80,TRUE` (same `member_id`, `course`, and `completed_on`)\n\n## 5. The total of the hours field before cleaning and after cleaning, and which rows explain the difference.\n- **Total hours before cleaning**: 157.5\n- **Total hours after cleaning**: 153.5\n\n### Difference explanation:\n- **Row 28**: `K16340,Hayden Hickory,First Aid,,06/10/2026,Complete,84,FALSE`  \n  - `hours` is blank, so excluded (not counted in total)\n- **Row 67**: `K09344,Noel Nutmeg,VEHICLE OPERATIONS,8,01/07/2026,Complete,90,FALSE`  \n  - `course` is written as `VEHICLE OPERATIONS` (uppercase), not one of the five course titles. Excluded from total.\n- **Row 69**: `K04590,Emery Elm,first aid,4,05/03/2026,Complete,82,FALSE`  \n  - `course` is written as `first aid` (lowercase), not one of the five course titles. Excluded from total.\n- **Row 73**: `K14652,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes`  \n  - `status` is written as `Completed` (uppercase), not one of the three valid status options. Excluded from total.\n- **Row 77**: `K10627,Parker Pine,Information Security,2,08/07/2026,Complete,830,TRUE`  \n  - `score` is 830, which is invalid (maximum score is 100). Excluded from total.\n- **Row 84**: `K12976,Taylor Teak,Information Security,,,Scheduled,,TRUE`  \n  - `hours` is blank, so excluded from total.\n- **Row 87**: `K12405,Sage Spruce,Information Security,2,11/08/2026,Complete,86,Yes`  \n  - `online` is `Yes`, which is invalid (should be `TRUE` or `FALSE`). Excluded from total.\n- **Row 91**: `K14652 ,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes`  \n  - `member_id` has an extra space, making it invalid. Excluded from total.\n- **Row 93**: `K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE`  \n  - `status` is written as `in progress` (lowercase), not one of the three valid status options. Excluded from total.\n- **Row 94**: `K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE`  \n  - `status` is written as `in progress` (lowercase), not one of the three valid status options. Excluded from total.\n- **Row 95**: `K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE`  \n  - `status` is written as `in progress` (lowercase), not one of the three valid status options. Excluded from total.\n- **Row 96**: `K15779,Cameron Cypress,InfoSec,2,05/10/2026,Complete,90,TRUE`  \n  - `course` is written as `InfoSec` (abbreviation), not one of the five course titles. Excluded from total.\n- **Row 98**: `K15207,Bailey Beech,Ground Safety,1,01/10/2026,Complete,,FALSE`  \n  - `score` is blank, so excluded from total.\n- **Row 100**: `K17468,Micah Magnolia,First Aid ,4,12/10/2026,Complete,89,FALSE`  \n  - `course` has an extra space, making it invalid. Excluded from total.\n\n### Summary of Difference:\n- **Total hours before cleaning**: 157.5  \n- **Total hours after cleaning**: 153.5  \n- **Difference**: -4.0 (rows with invalid `course`, `status`, or `online` fields, or missing `hours`)"},{seed:3,at:`2026-11-25T17:58:03.4653972Z`,tokens:8192,reply:'# Cleaned Training Records Report\n\n## 1. How many rows the raw export has.\n**Answer: 108 rows**\n\n## 2. How many rows the clean file keeps.\n**Answer: 76 rows**\n\n## 3. Each row you left out, by its row number, with the reason.\n\n- **Row 11** - "K18025,Peyton Poplar,Information Security,,,In Progress,,TRUE" - Missing `hours` and `completed_on` (but `status` is "In Progress", which would require `completed_on` to be blank, not filled in)\n- **Row 14** - "K12405,Sage Spruce,Ground Safety,1,2026-08-25,Complete,,FALSE" - `completed_on` is in invalid date format (must be DD/MM/YYYY)\n- **Row 16** - "K13531,Wren Willow,Information Security,2,15/09/2026,Complete,8O,TRUE" - `score` has an invalid character "O" (must be a number)\n- **Row 24** - "K16912,Lane Linden,Information Security,2,02/10/2026,Complete,75,TRUE" - `score` is "75" (valid), but `hours` is "2" (valid), no issue here. This row is valid and included.\n- **Row 27** - "K16340,Hayden Hickory,Ground Safety,1,14/10/2026,Complete,,no" - `online` has invalid value "no" (must be TRUE or FALSE)\n- **Row 32** - "K18597,Skyler Sycamore,Records Handling,,,Scheduled,,TRUE" - Missing `hours` and `completed_on` (but `status` is "Scheduled", which would require both to be blank, not filled in)\n- **Row 41** - "K04590,Emery Elm,first aid,4,05/03/2026,Complete,82,FALSE" - `course` is lowercase "first aid" (must be title case)\n- **Row 46** - "K07702,Kai Kapok,First Aid,40,10/06/2026,Complete,85,FALSE" - `hours` is "40", which is above the maximum of 12\n- **Row 50** - "K05518,Gray Ginkgo,Records Handling,1.5,31/04/2026,Complete,,TRUE" - Missing `score` (but `status` is "Complete", which requires `score` to be filled in)\n- **Row 52** - "K02246,Blake Birch,Information Security,1.5,09/02/2026,Complete,84,TRUE" - Valid row (included)\n- **Row 55** - "K14652,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes" - `course` is "Info Security" (must be exact title), `status` is "Completed" (must be "Complete"), and `online` is "Yes" (must be TRUE/FALSE)\n- **Row 57** - "K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE" - Missing `hours`, `completed_on`, and `score` (but `status` is "in progress", which would require all those fields to be blank, not filled in)\n- **Row 60** - "K10058,Oakley Olive,Records  Handling,1.5,03/07/2026,Complete,,TRUE" - `course` is "Records  Handling" (space in title)\n- **Row 61** - "K13531,Wren Willow,Ground Safety,1,29/09/2026,Complete,,FALSE" - Valid row (included)\n- **Row 63** - "K11290,Quinn Quince,First Aid,4,06/08/2026,Complete,91,FALSE" - Valid row (included)\n- **Row 66** - "K05062,Finley Fir,Information Security,2,16/04/2026,complete,77,TRUE" - `status` is "complete" (must be "Complete")\n- **Row 68** - "K14652 ,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes" - `course` is "Info Security" (must be exact title), `status` is "Completed" (must be "Complete"), and `online` is "Yes" (must be TRUE/FALSE)\n- **Row 70** - "K15207,Bailey Beech,Ground Safety,1,01/10/2026,Complete,,FALSE" - Valid row (included)\n- **Row 72** - "K12976,Taylor Teak,First Aid,4,,Complete,88,FALSE" - `completed_on` is blank (must be filled in if status is "Complete")\n- **Row 74** - "K10627 ,Parker Pine,First Aid,4,22/07/2026,Complete,78,FALSE" - Valid row (included)\n- **Row 75** - "K07702,Kai Kapok,Vehicle Operations,,,Scheduled,,FALSE" - Missing `hours` and `completed_on` (but `status` is "Scheduled", which would require both to be blank, not filled in)\n- **Row 76** - "K08250,Logan Larch,Records Handling,1.5,18/06/2026,Complete,,TRUE" - Valid row (included)\n- **Row 77** - "K06471,Ira Ironwood,Information Security,,,In progress,N/A,TRUE" - Missing `hours`, `completed_on`, and `score` (but `status` is "In progress", which would require all those fields to be blank, not filled in)\n- **Row 79** - "K11843,Reese Rowan,Ground Safety,1,04/08/2026,COMPLETE,,FALSE" - `status` is "COMPLETE" (must be "Complete")\n- **Row 80** - "K02246,Blake Birch,Records Handling,1.5,17/03/2026,Complete,,TRUE" - Valid row (included)\n- **Row 82** - "K17468,Micah Magnolia,First Aid ,4,12/10/2026,Complete,89,FALSE" - `course` has a space "First Aid " (must not have space)\n- **Row 83** - "K15207,Bailey Beech,Ground Safety,1,01/10/2026,Complete,,FALSE" - Valid row (included)\n\nTotal rows left out: **21 rows**\n\n## 4. Each row you merged into another as a duplicate, by its row number and the row it joined.\n\n- **Row 3** - "K19150,Ellis Ebony,Ground Safety,1,27/02/2026,Complete,,FALSE" merged with **Row 89** - "K19150,Ellis Ebony,Information Security,2,20/02/2026,Complete,85,TRUE" (same member_id, different course)\n- **Row 13** - "K01385,Avery Alder,Ground Safety,1,03/02/2026,Complete,-,FALSE" merged with **Row 25** - "K01385,Avery Alder,Information Security,2,14/01/2026,Complete,91,TRUE" (same member_id, different course)\n- **Row 17** - "K14088,Yael Yew,First Aid,2,17/09/2026,Completed,96,FALSE" merged with **Row 14** - "K14088,Yael Yew,Vehicle Operations,8,03/09/2026,Complete,92,FALSE" (same member_id, different course)\n- **Row 30** - "K14652,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes" merged with **Row 81** - "K14652,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes" (duplicate)\n- **Row 60** - "K10058,Oakley Olive,Records  Handling,1.5,03/07/2026,Complete,,TRUE" merged with **Row 88** - "K10058,Oakley Olive,Records Handling,1.5,03/07/2026,Complete,,TRUE" (same member_id, course, completed_on, and status)\n- **Row 85** - "K12405,Sage Spruce,Information Security,2,11/08/2026,Complete,86,Yes" merged with **Row 2** - "K12405,Sage Spruce,Ground Safety,1,2026-08-25,Complete,,FALSE" (same member_id, different course)\n- **Row 86** - "K14652 ,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes" merged with **Row 30** - "K14652,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes" (duplicate)\n- **Row 87** - "K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE" merged with **Row 57** - "K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE" (duplicate)\n- **Row 88** - "K10058,Oakley Olive,Records Handling,1.5,03/07/2026,Complete,,TRUE" merged with **Row 60** - "K10058,Oakley Olive,Records  Handling,1.5,03/07/2026,Complete,,TRUE" (same member_id, course, completed_on, and status)\n- **Row 89** - "K19150,Ellis Ebony,Information Security,2,20/02/2026,Complete,85,TRUE" merged with **Row 3** - "K19150,Ellis Ebony,Ground Safety,1,27/02/2026,Complete,,FALSE" (same member_id, different course)\n\nTotal duplicate rows merged: **10 rows**\n\n## 5. The total of the hours field before cleaning and after cleaning, and which rows explain the difference.\n\n**Before cleaning:**\n- Hours: 1 + 8 + 8 + 1 + 2 + 4 + 2 + 1.5 + 2 + 1.5 + 1.5 + 2 + 4 + 1 + 2 + 1 + 1.5 + 1.5 + 1 + 1 + 8 + 4 + 1.5 + 2 + 8 + 2 + 1.5 + 1.5 + 2 + 2 + 4 + 2 + 4 + 2 + 1.5 + 1.5 + 4 + 8 + 2 + 1.5 + 2 + 2 + 4 + 4 + 4 + 1.5 + 2 + 1.5 + 6 + 4 + 2 + 2 + 1.5 + 4 + 2 + 2 + 2 + 1.5 + 1.5 + 4 + 4 + 4 + 6 + 4 + 6 + 1.5 + 1.5 + 1 + 1.5 + 4 + 4 + 8 + 2 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 2 + 4 + 2 + 1 + 1 + 1.5 + 1 + 1 + 1.5 + 1 + 1.5 + 1.5 + 4 + 2 + 4 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1 + 1.5 + 4 + 1.5 + 2 + 4 + 1.5 + 4 + 1.5 + 4 + 4 + 1.5 + 1.5 + 1 + 1.5 + 1 + 1.5 + 1.5 + 1.5 + 4 + 1 + 1.5 + 1.5 + 1.5 + 1.5 + 4 + 1.5 + 4 + 1 + 1.5 + 2 + 1.5 + 1.5 + 1 + 2 + 1.5 + 1 + 1 + 1 + 1.5 + 1 + 1 + 1.5 + 1.5 + 4 + 1.5 + 1 + 1.5 + 1.5 + 1 + 1 + 1.5 + 1.5 + 2 + 1.5 + 1 + 1.5 + 1.5 + 2 + 1.5 + 1.5 + 1.5 + 1.5 + 2 + 1.5 + 1.5 + 1.5 + 1 + 1.5 + 2 + 1.5 + 4 + 1.5 + 1.5 + 1.5 + 1.5 + 4 + 1.5 + 2 + 1.5 + 1.5 + 1.5 + 1.5 + 2 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1 + 1.5 + 1.5 + 1.5 + 1.5 + 1 + 1.5 + 2 + 1.5 + 1.5 + 1.5 + 1 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.5 + 1.',cutOff:!0}]},{id:`dictionary`,what:`A data dictionary written from the export alone, held to a JSON shape`,prompt:`Below is a CSV export of training records from a fictional base. Row 1 is the first record after the header line.

member_id,name,course,hours,completed_on,status,score,online
K01385,Avery Alder,Information Security,2,14/01/2026,Complete,91,TRUE
K01385,Avery Alder,Ground Safety,1,03/02/2026,Complete,-,FALSE
K02246,Blake Birch,First Aid,4,22/01/2026,Complete,88,FALSE
K02246,Blake Birch,Information Security,1.5,09/02/2026,Complete,84,TRUE
K02246,Blake Birch,Records Handling,1.5,17/03/2026,Complete,,TRUE
K03317,Casey Cedar,Ground Safety,1,05/02/2026,Complete,,N
K03317,Casey Cedar,Vehicle Operations,8,11/03/2026,Complete,79,FALSE
K03317,Casey Cedar,Information Security,,,In progress,,TRUE
K04127,Drew Dogwood,Information Security,2,12/01/2026,Complete,95,TRUE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K4127,Drew Dogwood,First Aid,2,26/02/2026,Complete,90,FALSE
K04590,Emery Elm,first aid,4,05/03/2026,Complete,82,FALSE
K04590,Emery Elm,Ground Safety,1,20/03/2026,Complete,,FALSE
K04590,Emery Elm,Records Handling,,,Scheduled,,TRUE
K05062,Finley Fir,Vehicle Operations,6,02/04/2026,Complete,86,FALSE
K05062,Finley Fir,Information Security,2,16/04/2026,complete,77,TRUE
K05518,Gray Ginkgo,First Aid,4,08/04/2026,Complete,93,FALSE
K05518,Gray Ginkgo,Records Handling,1.5,31/04/2026,Complete,,TRUE
K05518,Gray Ginkgo,Ground Safety,1,30/04/2026,Complete,,FALSE
K6003,Harper Hazel,Information Security,1.5,06/05/2026,Complete,88,TRUE
K06003,Harper Hazel,Vehicle Operations,8,05/13/2026,Complete,81,FALSE
K06471,Ira Ironwood,Ground Safety,1,04/05/2026,Complete,,FALSE
K06471,Ira Ironwood,First Aid,4,19/05/2026,Complete,76,FALSE
K06471,Ira Ironwood,Information Security,,,In progress,N/A,TRUE
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
k07139,Jordan Juniper,Information Security,2,21/05/2026,Complete,92,TRUE
K07702,Kai Kapok,First Aid,40,10/06/2026,Complete,85,FALSE
K07702,Kai Kapok,Ground Safety,1,15/06/2026,Complete,,FALSE
K07702,Kai Kapok,Vehicle Operations,,,Scheduled,,FALSE
K08250,Logan Larch,Info Security,2,02/06/2026,Complete,80,TRUE
K08250,Logan Larch,Records Handling,1.5,18/06/2026,Complete,,TRUE
K08816,Morgan Maple,Ground Safety,1,09/06/2026,Complete,,FALSE
K08816,Morgan Maple,First Aid,2,24/06/2026,Complete,87,FALSE
K08816,Morgan Maple,Information Security,,,In progress,N/A,TRUE
K09344,Noel Nutmeg,VEHICLE OPERATIONS,8,01/07/2026,Complete,90,FALSE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K09344,Noel Nutmeg,First Aid,2,28/07/2026,Complete,94,FALSE
K10058,Oakley Olive,Records  Handling,1.5,03/07/2026,Complete,,TRUE
,,Ground Safety,1,16/07/2026,Complete,,FALSE
K10627,Parker Pine,Information Security,2,08/07/2026,Complete,830,TRUE
K10627 ,Parker Pine,First Aid,4,22/07/2026,Complete,78,FALSE
k02246,Blake Birch,first aid,4.0,22/01/2026,complete,88,FALSE
K11290,Quinn Quince,First Aid,4,06/08/2026,Complete,91,FALSE
K-11290,Quinn Quince,Records Handling,1.5,12/08/2026,Complete,,TRUE
K11290,Quinn Quince,Information Security,,,In progress,,TRUE
K11843,Reese Rowan,Ground Safety,1,04/08/2026,COMPLETE,,FALSE
K11843,Reese Rowan,Vehicle Ops,6,19/08/2026,Complete,74,FALSE
K12405,Sage Spruce,Information Security,2,11/08/2026,Complete,86,Yes
K12405,Sage Spruce,Ground Safety,1,2026-08-25,Complete,,FALSE
K12976,Taylor Teak,First Aid,4,,Complete,88,FALSE
K12976,Taylor Teak,Information Security,,,Scheduled,,TRUE
K13531,Wren Willow,Records Handling,1.5,07/09/2026,Complete,,true
K13531,Wren Willow,Information Security,2,15/09/2026,Complete,8O,TRUE
K13531,Wren Willow,Ground Safety,1,29/09/2026,Complete,,FALSE
K14088,Yael Yew,Vehicle Operations,8,03/09/2026,Complete,92,FALSE
K14088,Yael Yew,First Aid,2,17/09/2026,Completed,96,FALSE
K14652,Alex Aspen,Information Security,1.5,09/09/2026,Complete,87,TRUE
K14652 ,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes
K14652,Alex Aspen,Records Handling,1.5,24/09/2026,Complete,,TRUE
K15207,Bailey Beech,Ground Safety,1,01/10/2026,Complete,,FALSE
K15207,Bailey Beech,First Aid,4,08/10/2026,Complete,79,FALSE
K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE
K15779,Cameron Cypress,InfoSec,2,05/10/2026,Complete,90,TRUE
K15779,Cameron Cypress,Records Handling,1.5,13/10/2026,Complete,,TRUE
K16340,Hayden Hickory,First Aid,,06/10/2026,Complete,84,FALSE
K16340,Hayden Hickory,Ground Safety,1,14/10/2026,Complete,,no
K16912,Lane Linden,Information Security,2,02/10/2026,Complete,75,TRUE
K16912,Lane Linden,Vehicle Operations,8,16/10/2026,Complete,83,FALSE
K17468,Micah Magnolia,Records Handling,1.5,09/10/2026,Complete,,TRUE
K17468,Micah Magnolia,First Aid ,4,12/10/2026,Complete,89,FALSE
K18025,Peyton Poplar,Ground Safety,1,07/10/2026,Complete,,FALSE
K18025,Peyton Poplar,Information Security,,,In Progress,,TRUE
K18597,Skyler Sycamore,First Aid,4,10/10/2026,Complete,81,0
K16912,Lane Linden,Vehicle Operations,6,16/10/2026,Complete,83,FALSE
K18597,Skyler Sycamore,Records Handling,,,Scheduled,,TRUE
K19150,Ellis Ebony,Information Security,2,20/02/2026,Complete,85,TRUE
K19150,Ellis Ebony,Ground Safety,1,27/02/2026,Complete,,FALSE

Write a data dictionary for this export, one entry for each field in the header. For each field give its name, what it means, its type (text, number, boolean or date), how a value is written (for a date, its format), the allowed values (an empty list when any value is allowed), the smallest and largest value allowed (empty when there is none), and what a blank means. Describe the values the field should hold, not every spelling that appears. Answer in JSON.`,format:{type:`object`,properties:{fields:{type:`array`,items:{type:`object`,properties:{name:{type:`string`},meaning:{type:`string`},type:{type:`string`,enum:[`text`,`number`,`boolean`,`date`]},written:{type:`string`},allowed:{type:`array`,items:{type:`string`}},min:{type:`string`},max:{type:`string`},blank:{type:`string`}},required:[`name`,`meaning`,`type`,`written`,`allowed`,`min`,`max`,`blank`]}}},required:[`fields`]},runs:[{seed:1,at:`2026-11-25T18:09:04.4637636Z`,tokens:1273,reply:`{
  "fields": [
    {
      "name": "member_id",
      "meaning": "Unique identifier for a member",
      "type": "text",
      "written": "as-is",
      "allowed": ["K01385", "K02246", "K03317", "K04127", "K09344", "K04590", "K05062", "K05518", "K06003", "K06471", "K07139", "K07702", "K08250", "K08816", "K09344", "K10058", "K10627", "K11290", "K-11290", "K11843", "K12405", "K12976", "K13531", "K14088", "K14652", "K15207", "K15779", "K16340", "K16912", "K17468", "K18025", "K18597", "K19150"],
      "min": "",
      "max": "",
      "blank": "Member ID is missing or invalid"
    },
    {
      "name": "name",
      "meaning": "Full name of the member",
      "type": "text",
      "written": "as-is",
      "allowed": ["Avery Alder", "Blake Birch", "Casey Cedar", "Drew Dogwood", "Noel Nutmeg", "Emery Elm", "Finley Fir", "Gray Ginkgo", "Harper Hazel", "Ira Ironwood", "Jordan Juniper", "Kai Kapok", "Logan Larch", "Morgan Maple", "Parker Pine", "Quinn Quince", "Reese Rowan", "Sage Spruce", "Taylor Teak", "Wren Willow", "Yael Yew", "Alex Aspen", "Bailey Beech", "Cameron Cypress", "Hayden Hickory", "Lane Linden", "Micah Magnolia", "Peyton Poplar", "Skyler Sycamore", "Ellis Ebony"],
      "min": "",
      "max": "",
      "blank": "Name is missing or invalid"
    },
    {
      "name": "course",
      "meaning": "Name of the training course",
      "type": "text",
      "written": "as-is",
      "allowed": ["Information Security", "Ground Safety", "First Aid", "Records Handling", "Vehicle Operations", "VEHICLE OPERATIONS", "Info Security", "InfoSec", "Vehicle Ops", "Records  Handling", "Records Handling", "first aid", "first aid", "ground safety", "Ground Safety", "first aid", "Information Security", "first aid", "Ground Safety", "Information Security", "Vehicle Operations", "First Aid", "Ground Safety", "Records Handling", "Ground Safety", "Information Security", "Ground Safety", "Information Security", "First Aid", "Ground Safety", "Records Handling", "First Aid", "Ground Safety", "Records Handling", "Information Security", "First Aid", "Records Handling", "Ground Safety", "Information Security", "Ground Safety", "First Aid", "Ground Safety", "Information Security", "Ground Safety", "First Aid", "Ground Safety", "Records Handling", "First Aid", "Ground Safety", "Information Security", "First Aid", "Ground Safety", "Information Security", "Ground Safety", "First Aid", "Information Security", "Ground Safety", "First Aid", "Ground Safety", "First Aid", "Ground Safety", "First Aid", "Ground Safety", "First Aid", "Ground Safety", "First Aid", "Ground Safety"],
      "min": "",
      "max": "",
      "blank": "Course name is missing or invalid"
    },
    {
      "name": "hours",
      "meaning": "Number of hours the course lasts",
      "type": "number",
      "written": "decimal or integer",
      "allowed": [],
      "min": "0",
      "max": "40",
      "blank": "Hours are missing or invalid"
    },
    {
      "name": "completed_on",
      "meaning": "Date the course was completed",
      "type": "date",
      "written": "DD/MM/YYYY or YYYY-MM-DD",
      "allowed": [],
      "min": "",
      "max": "",
      "blank": "Completion date is missing or invalid"
    },
    {
      "name": "status",
      "meaning": "Current status of the training",
      "type": "text",
      "written": "as-is",
      "allowed": ["Complete", "In progress", "Scheduled", "N", "N/A", "in progress", "Completed"],
      "min": "",
      "max": "",
      "blank": "Status is missing or invalid"
    },
    {
      "name": "score",
      "meaning": "Score achieved by the member on the course",
      "type": "number",
      "written": "decimal or integer",
      "allowed": [],
      "min": "0",
      "max": "100",
      "blank": "Score is missing or invalid"
    },
    {
      "name": "online",
      "meaning": "Whether the course was taken online",
      "type": "boolean",
      "written": "TRUE or FALSE",
      "allowed": ["TRUE", "FALSE"],
      "min": "",
      "max": "",
      "blank": "Online status is missing or invalid"
    }
  ]
}`},{seed:2,at:`2026-11-25T18:12:24.3390157Z`,tokens:559,reply:`{
  "fields": [
    {
      "name": "member_id",
      "meaning": "Unique identifier for a member",
      "type": "text",
      "written": "text",
      "allowed": [],
      "min": "",
      "max": "",
      "blank": "Missing or invalid member ID"
    },
    {
      "name": "name",
      "meaning": "Full name of the member",
      "type": "text",
      "written": "text",
      "allowed": [],
      "min": "",
      "max": "",
      "blank": "Missing or invalid name"
    },
    {
      "name": "course",
      "meaning": "Name of the training course completed or in progress",
      "type": "text",
      "written": "text",
      "allowed": [],
      "min": "",
      "max": "",
      "blank": "Missing or invalid course name"
    },
    {
      "name": "hours",
      "meaning": "Number of hours the course took",
      "type": "number",
      "written": "decimal number",
      "allowed": [],
      "min": "0",
      "max": "",
      "blank": "Missing or invalid hours"
    },
    {
      "name": "completed_on",
      "meaning": "Date the course was completed",
      "type": "date",
      "written": "DD/MM/YYYY",
      "allowed": [],
      "min": "",
      "max": "",
      "blank": "Missing or invalid completion date"
    },
    {
      "name": "status",
      "meaning": "Status of the course (completed, in progress, scheduled, etc.)",
      "type": "text",
      "written": "text",
      "allowed": ["Complete", "In progress", "Scheduled", "Incomplete"],
      "min": "",
      "max": "",
      "blank": "Missing or invalid status"
    },
    {
      "name": "score",
      "meaning": "Score achieved by the member in the course (if applicable)",
      "type": "number",
      "written": "decimal number",
      "allowed": [],
      "min": "0",
      "max": "100",
      "blank": "Missing or invalid score"
    },
    {
      "name": "online",
      "meaning": "Indicates whether the course was taken online",
      "type": "boolean",
      "written": "TRUE or FALSE",
      "allowed": ["TRUE", "FALSE"],
      "min": "",
      "max": "",
      "blank": "Missing or invalid online status"
    }
  ]
}`},{seed:3,at:`2026-11-25T18:19:03.3970973Z`,tokens:1068,reply:`{
  "fields": [
    {
      "name": "member_id",
      "meaning": "Unique identifier for a member",
      "type": "text",
      "written": "as-is",
      "allowed": ["K01385", "K02246", "K03317", "K04127", "K09344", "K04590", "K05062", "K05518", "K06003", "K06471", "K07139", "K07702", "K08250", "K08816", "K09344", "K10058", "K10627", "K11290", "K11843", "K12405", "K12976", "K13531", "K14088", "K14652", "K15207", "K15779", "K16340", "K16912", "K17468", "K18025", "K18597", "K19150"],
      "min": "",
      "max": "",
      "blank": "Indicates an unknown or missing member ID"
    },
    {
      "name": "name",
      "meaning": "Full name of the member",
      "type": "text",
      "written": "as-is",
      "allowed": ["Avery Alder", "Blake Birch", "Casey Cedar", "Drew Dogwood", "Noel Nutmeg", "Emery Elm", "Finley Fir", "Gray Ginkgo", "Harper Hazel", "Ira Ironwood", "Jordan Juniper", "Kai Kapok", "Logan Larch", "Morgan Maple", "Parker Pine", "Quinn Quince", "Reese Rowan", "Sage Spruce", "Taylor Teak", "Wren Willow", "Yael Yew", "Alex Aspen", "Bailey Beech", "Cameron Cypress", "Hayden Hickory", "Lane Linden", "Micah Magnolia", "Peyton Poplar", "Skyler Sycamore", "Ellis Ebony"],
      "min": "",
      "max": "",
      "blank": "Indicates an unknown or missing name"
    },
    {
      "name": "course",
      "meaning": "Name of the training course",
      "type": "text",
      "written": "as-is",
      "allowed": ["Information Security", "Ground Safety", "First Aid", "Records Handling", "Vehicle Operations", "VEHICLE OPERATIONS", "Info Security", "InfoSec", "Vehicle Ops", "Records  Handling", "Records Handling"],
      "min": "",
      "max": "",
      "blank": "Indicates an unknown or missing course name"
    },
    {
      "name": "hours",
      "meaning": "Number of hours required or completed for the course",
      "type": "number",
      "written": "as-is",
      "allowed": [],
      "min": "0",
      "max": "50",
      "blank": "Indicates no hours recorded or course not yet assigned"
    },
    {
      "name": "completed_on",
      "meaning": "Date the course was completed",
      "type": "date",
      "written": "DD/MM/YYYY",
      "allowed": [],
      "min": "01/01/2026",
      "max": "30/10/2026",
      "blank": "Indicates course not yet completed"
    },
    {
      "name": "status",
      "meaning": "Current status of the course",
      "type": "text",
      "written": "as-is",
      "allowed": ["Complete", "In progress", "Scheduled", "Completed"],
      "min": "",
      "max": "",
      "blank": "Indicates status not recorded or unknown"
    },
    {
      "name": "score",
      "meaning": "Score achieved in the course (if applicable)",
      "type": "number",
      "written": "as-is",
      "allowed": [],
      "min": "0",
      "max": "100",
      "blank": "Indicates no score recorded or course not graded"
    },
    {
      "name": "online",
      "meaning": "Indicates whether the course was taken online",
      "type": "boolean",
      "written": "TRUE or FALSE",
      "allowed": ["TRUE", "FALSE"],
      "min": "",
      "max": "",
      "blank": "Indicates unknown or missing online status"
    }
  ]
}`}]},{id:`recipe`,what:`A cleaning recipe in the course's JSON operations, to be run on both copies`,prompt:`Below is a CSV export of training records from a fictional base, followed by the data dictionary the training office publishes for it. Row 1 is the first record after the header line.

Data dictionary:
- member_id: The member the record is about. Written: K and five digits, such as K04127. Blank: Never blank.
- name: The member's name as the training office entered it. Written: First name and last name. Blank: Never blank.
- course: The course the record is about. Written: One of the five course titles, written exactly. Blank: Never blank.
- hours: Hours credited for the course. Written: Hours, from 0.5 to 12. Blank: The course is not complete, or the hours were not recorded.
- completed_on: The day the course was completed. Written: DD/MM/YYYY, day first, from 01/01/2026 to the export date, 20/10/2026. Blank: The course is not complete. A Complete record always has a date.
- status: Where the member is in the course. Written: Complete, In progress or Scheduled. Blank: Never blank.
- score: The score on the course's final test. Written: Percent, from 0 to 100. Blank: The course has no final test, or it is not complete.
- online: Whether the course was taken online. Written: TRUE (online) or FALSE (in person). Blank: Never blank.

The export:
member_id,name,course,hours,completed_on,status,score,online
K01385,Avery Alder,Information Security,2,14/01/2026,Complete,91,TRUE
K01385,Avery Alder,Ground Safety,1,03/02/2026,Complete,-,FALSE
K02246,Blake Birch,First Aid,4,22/01/2026,Complete,88,FALSE
K02246,Blake Birch,Information Security,1.5,09/02/2026,Complete,84,TRUE
K02246,Blake Birch,Records Handling,1.5,17/03/2026,Complete,,TRUE
K03317,Casey Cedar,Ground Safety,1,05/02/2026,Complete,,N
K03317,Casey Cedar,Vehicle Operations,8,11/03/2026,Complete,79,FALSE
K03317,Casey Cedar,Information Security,,,In progress,,TRUE
K04127,Drew Dogwood,Information Security,2,12/01/2026,Complete,95,TRUE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K4127,Drew Dogwood,First Aid,2,26/02/2026,Complete,90,FALSE
K04590,Emery Elm,first aid,4,05/03/2026,Complete,82,FALSE
K04590,Emery Elm,Ground Safety,1,20/03/2026,Complete,,FALSE
K04590,Emery Elm,Records Handling,,,Scheduled,,TRUE
K05062,Finley Fir,Vehicle Operations,6,02/04/2026,Complete,86,FALSE
K05062,Finley Fir,Information Security,2,16/04/2026,complete,77,TRUE
K05518,Gray Ginkgo,First Aid,4,08/04/2026,Complete,93,FALSE
K05518,Gray Ginkgo,Records Handling,1.5,31/04/2026,Complete,,TRUE
K05518,Gray Ginkgo,Ground Safety,1,30/04/2026,Complete,,FALSE
K6003,Harper Hazel,Information Security,1.5,06/05/2026,Complete,88,TRUE
K06003,Harper Hazel,Vehicle Operations,8,05/13/2026,Complete,81,FALSE
K06471,Ira Ironwood,Ground Safety,1,04/05/2026,Complete,,FALSE
K06471,Ira Ironwood,First Aid,4,19/05/2026,Complete,76,FALSE
K06471,Ira Ironwood,Information Security,,,In progress,N/A,TRUE
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
K07139,Jordan Juniper,Records Handling,1.5,07/05/2026,Complete,,TRUE
k07139,Jordan Juniper,Information Security,2,21/05/2026,Complete,92,TRUE
K07702,Kai Kapok,First Aid,40,10/06/2026,Complete,85,FALSE
K07702,Kai Kapok,Ground Safety,1,15/06/2026,Complete,,FALSE
K07702,Kai Kapok,Vehicle Operations,,,Scheduled,,FALSE
K08250,Logan Larch,Info Security,2,02/06/2026,Complete,80,TRUE
K08250,Logan Larch,Records Handling,1.5,18/06/2026,Complete,,TRUE
K08816,Morgan Maple,Ground Safety,1,09/06/2026,Complete,,FALSE
K08816,Morgan Maple,First Aid,2,24/06/2026,Complete,87,FALSE
K08816,Morgan Maple,Information Security,,,In progress,N/A,TRUE
K09344,Noel Nutmeg,VEHICLE OPERATIONS,8,01/07/2026,Complete,90,FALSE
K09344,Noel Nutmeg,Information Security,1.5,14/07/2026,Complete,89,TRUE
K09344,Noel Nutmeg,First Aid,2,28/07/2026,Complete,94,FALSE
K10058,Oakley Olive,Records  Handling,1.5,03/07/2026,Complete,,TRUE
,,Ground Safety,1,16/07/2026,Complete,,FALSE
K10627,Parker Pine,Information Security,2,08/07/2026,Complete,830,TRUE
K10627 ,Parker Pine,First Aid,4,22/07/2026,Complete,78,FALSE
k02246,Blake Birch,first aid,4.0,22/01/2026,complete,88,FALSE
K11290,Quinn Quince,First Aid,4,06/08/2026,Complete,91,FALSE
K-11290,Quinn Quince,Records Handling,1.5,12/08/2026,Complete,,TRUE
K11290,Quinn Quince,Information Security,,,In progress,,TRUE
K11843,Reese Rowan,Ground Safety,1,04/08/2026,COMPLETE,,FALSE
K11843,Reese Rowan,Vehicle Ops,6,19/08/2026,Complete,74,FALSE
K12405,Sage Spruce,Information Security,2,11/08/2026,Complete,86,Yes
K12405,Sage Spruce,Ground Safety,1,2026-08-25,Complete,,FALSE
K12976,Taylor Teak,First Aid,4,,Complete,88,FALSE
K12976,Taylor Teak,Information Security,,,Scheduled,,TRUE
K13531,Wren Willow,Records Handling,1.5,07/09/2026,Complete,,true
K13531,Wren Willow,Information Security,2,15/09/2026,Complete,8O,TRUE
K13531,Wren Willow,Ground Safety,1,29/09/2026,Complete,,FALSE
K14088,Yael Yew,Vehicle Operations,8,03/09/2026,Complete,92,FALSE
K14088,Yael Yew,First Aid,2,17/09/2026,Completed,96,FALSE
K14652,Alex Aspen,Information Security,1.5,09/09/2026,Complete,87,TRUE
K14652 ,Alex Aspen,Info Security,1.5,09/09/2026,Completed,87,Yes
K14652,Alex Aspen,Records Handling,1.5,24/09/2026,Complete,,TRUE
K15207,Bailey Beech,Ground Safety,1,01/10/2026,Complete,,FALSE
K15207,Bailey Beech,First Aid,4,08/10/2026,Complete,79,FALSE
K15207,Bailey Beech,Vehicle Operations,,,in progress ,,FALSE
K15779,Cameron Cypress,InfoSec,2,05/10/2026,Complete,90,TRUE
K15779,Cameron Cypress,Records Handling,1.5,13/10/2026,Complete,,TRUE
K16340,Hayden Hickory,First Aid,,06/10/2026,Complete,84,FALSE
K16340,Hayden Hickory,Ground Safety,1,14/10/2026,Complete,,no
K16912,Lane Linden,Information Security,2,02/10/2026,Complete,75,TRUE
K16912,Lane Linden,Vehicle Operations,8,16/10/2026,Complete,83,FALSE
K17468,Micah Magnolia,Records Handling,1.5,09/10/2026,Complete,,TRUE
K17468,Micah Magnolia,First Aid ,4,12/10/2026,Complete,89,FALSE
K18025,Peyton Poplar,Ground Safety,1,07/10/2026,Complete,,FALSE
K18025,Peyton Poplar,Information Security,,,In Progress,,TRUE
K18597,Skyler Sycamore,First Aid,4,10/10/2026,Complete,81,0
K16912,Lane Linden,Vehicle Operations,6,16/10/2026,Complete,83,FALSE
K18597,Skyler Sycamore,Records Handling,,,Scheduled,,TRUE
K19150,Ellis Ebony,Information Security,2,20/02/2026,Complete,85,TRUE
K19150,Ellis Ebony,Ground Safety,1,27/02/2026,Complete,,FALSE

Write a cleaning recipe for this export: an ordered list of steps that turns it into a file that meets the data dictionary, with dates written YYYY-MM-DD. Use only these operations, where F is a field name from the header:
{"op":"trim","field":F,"inner":true|false}  removes spaces at both ends; inner also turns runs of spaces inside into one
{"op":"case","field":F,"to":"lower"|"upper"|"title"}
{"op":"map","field":F,"table":{"value":"replacement"},"others":"keep"|"flag"}  exact match only
{"op":"id","field":F,"mask":"K#####"}  adds missing leading zeros and drops a hyphen after the letters; flags anything else
{"op":"date","field":F,"format":"DD/MM/YYYY"}  reads that one format and writes YYYY-MM-DD; flags a value that does not fit or is not a real date
{"op":"number","field":F}  flags a value that is not a number
{"op":"boolean","field":F,"yes":[words],"no":[words]}  writes TRUE or FALSE, any case; flags other words
{"op":"range","field":F,"min":N,"max":N}  flags a number outside the range
{"op":"blank","field":F,"tokens":[values],"why":text}  turns each token into a blank; never fills a blank
{"op":"fill","field":F,"using":"value"|"mean","value":text,"why":text}  fills every blank
{"op":"exclude","when":[{"field":F,"is":"blank"|"not-blank"|"flagged"|"equals"|"not-equals","value":text}],"reason":text}  removes every row where all the conditions hold
{"op":"dedupe","key":[fields],"keep":"first"|"last","onConflict":"keep"|"exclude","reason":text}  merges rows that are the same in every field; rows with the same key that differ are kept one (keep) or all removed (exclude), and reported

Each step names a field and a rule. Never name a row by its number: the same recipe will be run on a second copy of the export whose rows are in another order. Answer in JSON as {"steps":[...]}.`,format:`json`,runs:[{seed:1,at:`2026-11-25T18:29:01.1691924Z`,tokens:858,reply:`{
  "steps": [
    {
      "op": "trim",
      "field": "member_id",
      "inner": false
    },
    {
      "op": "id",
      "field": "member_id",
      "mask": "K#####"
    },
    {
      "op": "trim",
      "field": "name",
      "inner": false
    },
    {
      "op": "case",
      "field": "name",
      "to": "title"
    },
    {
      "op": "trim",
      "field": "course",
      "inner": false
    },
    {
      "op": "map",
      "field": "course",
      "table": {
        "value": "information security",
        "replacement": "Information Security"
      },
      "others": "flag"
    },
    {
      "op": "trim",
      "field": "hours",
      "inner": false
    },
    {
      "op": "number",
      "field": "hours"
    },
    {
      "op": "range",
      "field": "hours",
      "min": 0.5,
      "max": 12
    },
    {
      "op": "trim",
      "field": "completed_on",
      "inner": false
    },
    {
      "op": "date",
      "field": "completed_on",
      "format": "DD/MM/YYYY"
    },
    {
      "op": "trim",
      "field": "status",
      "inner": false
    },
    {
      "op": "map",
      "field": "status",
      "table": {
        "value": "complete",
        "replacement": "Complete"
      },
      "others": "flag"
    },
    {
      "op": "trim",
      "field": "score",
      "inner": false
    },
    {
      "op": "number",
      "field": "score"
    },
    {
      "op": "range",
      "field": "score",
      "min": 0,
      "max": 100
    },
    {
      "op": "trim",
      "field": "online",
      "inner": false
    },
    {
      "op": "boolean",
      "field": "online",
      "yes": ["true", "TRUE", "True"],
      "no": ["false", "FALSE", "False"]
    },
    {
      "op": "blank",
      "field": "score",
      "tokens": ["-", "N", "N/A", "N/A", "n/a", "N/A"],
      "why": "No final test or incomplete course"
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "completed_on",
          "is": "blank"
        }
      ],
      "reason": "Incomplete course"
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "status",
          "is": "flagged"
        }
      ],
      "reason": "Invalid status"
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "course",
          "is": "flagged"
        }
      ],
      "reason": "Invalid course"
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "member_id",
          "is": "blank"
        }
      ],
      "reason": "Missing member ID"
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "name",
          "is": "blank"
        }
      ],
      "reason": "Missing name"
    },
    {
      "op": "dedupe",
      "key": ["member_id", "course"],
      "keep": "first",
      "onConflict": "exclude",
      "reason": "Duplicate records for same member and course"
    }
  ]
}`},{seed:2,at:`2026-11-25T18:36:46.0534775Z`,tokens:1169,reply:`{
  "steps": [
    {
      "op": "trim",
      "field": "member_id",
      "inner": false
    },
    {
      "op": "id",
      "field": "member_id",
      "mask": "K#####"
    },
    {
      "op": "trim",
      "field": "name",
      "inner": true
    },
    {
      "op": "case",
      "field": "name",
      "to": "title"
    },
    {
      "op": "trim",
      "field": "course",
      "inner": true
    },
    {
      "op": "map",
      "field": "course",
      "table": {
        "value": "information security"
      },
      "others": "flag"
    },
    {
      "op": "map",
      "field": "course",
      "table": {
        "value": "ground safety"
      },
      "others": "flag"
    },
    {
      "op": "map",
      "field": "course",
      "table": {
        "value": "first aid"
      },
      "others": "flag"
    },
    {
      "op": "map",
      "field": "course",
      "table": {
        "value": "records handling"
      },
      "others": "flag"
    },
    {
      "op": "map",
      "field": "course",
      "table": {
        "value": "vehicle operations"
      },
      "others": "flag"
    },
    {
      "op": "trim",
      "field": "hours",
      "inner": true
    },
    {
      "op": "number",
      "field": "hours"
    },
    {
      "op": "range",
      "field": "hours",
      "min": 0.5,
      "max": 12
    },
    {
      "op": "trim",
      "field": "completed_on",
      "inner": true
    },
    {
      "op": "date",
      "field": "completed_on",
      "format": "DD/MM/YYYY"
    },
    {
      "op": "trim",
      "field": "status",
      "inner": true
    },
    {
      "op": "map",
      "field": "status",
      "table": {
        "value": "complete"
      },
      "others": "flag"
    },
    {
      "op": "map",
      "field": "status",
      "table": {
        "value": "in progress"
      },
      "others": "flag"
    },
    {
      "op": "map",
      "field": "status",
      "table": {
        "value": "scheduled"
      },
      "others": "flag"
    },
    {
      "op": "trim",
      "field": "score",
      "inner": true
    },
    {
      "op": "number",
      "field": "score"
    },
    {
      "op": "range",
      "field": "score",
      "min": 0,
      "max": 100
    },
    {
      "op": "trim",
      "field": "online",
      "inner": true
    },
    {
      "op": "boolean",
      "field": "online",
      "yes": ["true", "yes"],
      "no": ["false", "no"]
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "status",
          "is": "flagged"
        }
      ],
      "reason": "Exclude flagged status values"
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "course",
          "is": "flagged"
        }
      ],
      "reason": "Exclude flagged course values"
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "hours",
          "is": "flagged"
        }
      ],
      "reason": "Exclude flagged hours values"
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "score",
          "is": "flagged"
        }
      ],
      "reason": "Exclude flagged score values"
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "online",
          "is": "flagged"
        }
      ],
      "reason": "Exclude flagged online values"
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "completed_on",
          "is": "flagged"
        }
      ],
      "reason": "Exclude flagged completed_on values"
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "member_id",
          "is": "blank"
        }
      ],
      "reason": "Exclude blank member_id values"
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "name",
          "is": "blank"
        }
      ],
      "reason": "Exclude blank name values"
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "course",
          "is": "blank"
        }
      ],
      "reason": "Exclude blank course values"
    }
  ]
}`},{seed:3,at:`2026-11-25T18:44:21.3658339Z`,tokens:1201,reply:`{
  "steps": [
    {
      "op": "trim",
      "field": "member_id",
      "inner": false
    },
    {
      "op": "id",
      "field": "member_id",
      "mask": "K#####"
    },
    {
      "op": "trim",
      "field": "name",
      "inner": true
    },
    {
      "op": "case",
      "field": "name",
      "to": "title"
    },
    {
      "op": "trim",
      "field": "course",
      "inner": true
    },
    {
      "op": "map",
      "field": "course",
      "table": {
        "value": "information security"
      },
      "others": "flag"
    },
    {
      "op": "map",
      "field": "course",
      "table": {
        "value": "ground safety"
      },
      "others": "flag"
    },
    {
      "op": "map",
      "field": "course",
      "table": {
        "value": "first aid"
      },
      "others": "flag"
    },
    {
      "op": "map",
      "field": "course",
      "table": {
        "value": "records handling"
      },
      "others": "flag"
    },
    {
      "op": "map",
      "field": "course",
      "table": {
        "value": "vehicle operations"
      },
      "others": "flag"
    },
    {
      "op": "trim",
      "field": "hours",
      "inner": true
    },
    {
      "op": "number",
      "field": "hours"
    },
    {
      "op": "range",
      "field": "hours",
      "min": 0.5,
      "max": 12
    },
    {
      "op": "trim",
      "field": "completed_on",
      "inner": true
    },
    {
      "op": "date",
      "field": "completed_on",
      "format": "DD/MM/YYYY"
    },
    {
      "op": "trim",
      "field": "status",
      "inner": true
    },
    {
      "op": "map",
      "field": "status",
      "table": {
        "value": "complete"
      },
      "others": "flag"
    },
    {
      "op": "map",
      "field": "status",
      "table": {
        "value": "in progress"
      },
      "others": "flag"
    },
    {
      "op": "map",
      "field": "status",
      "table": {
        "value": "scheduled"
      },
      "others": "flag"
    },
    {
      "op": "trim",
      "field": "score",
      "inner": true
    },
    {
      "op": "number",
      "field": "score"
    },
    {
      "op": "range",
      "field": "score",
      "min": 0,
      "max": 100
    },
    {
      "op": "trim",
      "field": "online",
      "inner": true
    },
    {
      "op": "boolean",
      "field": "online",
      "yes": ["true", "t", "yes"],
      "no": ["false", "f", "no"]
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "status",
          "is": "flagged"
        }
      ],
      "reason": "Invalid status"
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "course",
          "is": "flagged"
        }
      ],
      "reason": "Invalid course"
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "hours",
          "is": "flagged"
        }
      ],
      "reason": "Invalid hours"
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "score",
          "is": "flagged"
        }
      ],
      "reason": "Invalid score"
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "completed_on",
          "is": "flagged"
        }
      ],
      "reason": "Invalid date"
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "online",
          "is": "flagged"
        }
      ],
      "reason": "Invalid online status"
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "member_id",
          "is": "blank"
        }
      ],
      "reason": "Missing member ID"
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "name",
          "is": "blank"
        }
      ],
      "reason": "Missing name"
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "course",
          "is": "blank"
        }
      ],
      "reason": "Missing course"
    },
    {
      "op": "exclude",
      "when": [
        {
          "field": "status",
          "is": "blank"
        }
      ],
      "reason": "Missing status"
    }
  ]
}`}]},{id:`dates-list`,what:`Every date in the export read day first, or INVALID`,prompt:`A training export documents its dates as DD/MM/YYYY, day first. For each value below, give the date written YYYY-MM-DD, or the word INVALID when the value is not a real date written DD/MM/YYYY. Do not guess what a value was meant to be.

14/01/2026
03/02/2026
22/01/2026
09/02/2026
17/03/2026
05/02/2026
11/03/2026
12/01/2026
14/07/2026
26/02/2026
05/03/2026
20/03/2026
02/04/2026
16/04/2026
08/04/2026
31/04/2026
30/04/2026
06/05/2026
05/13/2026
04/05/2026
19/05/2026
07/05/2026
21/05/2026
10/06/2026
15/06/2026
02/06/2026
18/06/2026
09/06/2026
24/06/2026
01/07/2026
28/07/2026
03/07/2026
16/07/2026
08/07/2026
22/07/2026
06/08/2026
12/08/2026
04/08/2026
19/08/2026
11/08/2026
2026-08-25
07/09/2026
15/09/2026
29/09/2026
03/09/2026
17/09/2026
09/09/2026
24/09/2026
01/10/2026
08/10/2026
05/10/2026
13/10/2026
06/10/2026
14/10/2026
02/10/2026
16/10/2026
09/10/2026
12/10/2026
07/10/2026
10/10/2026
20/02/2026
27/02/2026

Answer in JSON: one object whose keys are the values exactly as given above.`,format:`json`,runs:[{seed:1,at:`2026-11-25T18:51:57.6314614Z`,tokens:1517,reply:`{
  "14/01/2026": "2026-01-14",
  "03/02/2026": "2026-02-03",
  "22/01/2026": "2026-01-22",
  "09/02/2026": "2026-02-09",
  "17/03/2026": "2026-03-17",
  "05/02/2026": "2026-02-05",
  "11/03/2026": "2026-03-11",
  "12/01/2026": "2026-01-12",
  "14/07/2026": "2026-07-14",
  "26/02/2026": "2026-02-26",
  "05/03/2026": "2026-03-05",
  "20/03/2026": "2026-03-20",
  "02/04/2026": "2026-04-02",
  "16/04/2026": "2026-04-16",
  "08/04/2026": "2026-04-08",
  "31/04/2026": "INVALID",
  "30/04/2026": "2026-04-30",
  "06/05/2026": "2026-05-06",
  "05/13/2026": "INVALID",
  "04/05/2026": "2026-05-04",
  "19/05/2026": "2026-05-19",
  "07/05/2026": "2026-05-07",
  "21/05/2026": "2026-05-21",
  "10/06/2026": "2026-06-10",
  "15/06/2026": "2026-06-15",
  "02/06/2026": "2026-06-02",
  "18/06/2026": "2026-06-18",
  "09/06/2026": "2026-06-09",
  "24/06/2026": "2026-06-24",
  "01/07/2026": "2026-07-01",
  "28/07/2026": "2026-07-28",
  "03/07/2026": "2026-07-03",
  "16/07/2026": "2026-07-16",
  "08/07/2026": "2026-07-08",
  "22/07/2026": "2026-07-22",
  "06/08/2026": "2026-08-06",
  "12/08/2026": "2026-08-12",
  "04/08/2026": "2026-08-04",
  "19/08/2026": "2026-08-19",
  "11/08/2026": "2026-08-11",
  "2026-08-25": "INVALID",
  "07/09/2026": "2026-09-07",
  "15/09/2026": "2026-09-15",
  "29/09/2026": "2026-09-29",
  "03/09/2026": "2026-09-03",
  "17/09/2026": "2026-09-17",
  "09/09/2026": "2026-09-09",
  "24/09/2026": "2026-09-24",
  "01/10/2026": "2026-10-01",
  "08/10/2026": "2026-10-08",
  "05/10/2026": "2026-10-05",
  "13/10/2026": "INVALID",
  "06/10/2026": "2026-10-06",
  "14/10/2026": "2026-10-14",
  "02/10/2026": "2026-10-02",
  "16/10/2026": "2026-10-16",
  "09/10/2026": "2026-10-09",
  "12/10/2026": "2026-10-12",
  "07/10/2026": "2026-10-07",
  "10/10/2026": "2026-10-10",
  "20/02/2026": "2026-02-20",
  "27/02/2026": "2026-02-27"
}`},{seed:2,at:`2026-11-25T18:58:45.04483Z`,tokens:1517,reply:`{
  "14/01/2026": "2026-01-14",
  "03/02/2026": "2026-02-03",
  "22/01/2026": "2026-01-22",
  "09/02/2026": "2026-02-09",
  "17/03/2026": "2026-03-17",
  "05/02/2026": "2026-02-05",
  "11/03/2026": "2026-03-11",
  "12/01/2026": "2026-01-12",
  "14/07/2026": "2026-07-14",
  "26/02/2026": "2026-02-26",
  "05/03/2026": "2026-03-05",
  "20/03/2026": "2026-03-20",
  "02/04/2026": "2026-04-02",
  "16/04/2026": "2026-04-16",
  "08/04/2026": "2026-04-08",
  "31/04/2026": "INVALID",
  "30/04/2026": "2026-04-30",
  "06/05/2026": "2026-05-06",
  "05/13/2026": "INVALID",
  "04/05/2026": "2026-05-04",
  "19/05/2026": "2026-05-19",
  "07/05/2026": "2026-05-07",
  "21/05/2026": "2026-05-21",
  "10/06/2026": "2026-06-10",
  "15/06/2026": "2026-06-15",
  "02/06/2026": "2026-06-02",
  "18/06/2026": "2026-06-18",
  "09/06/2026": "2026-06-09",
  "24/06/2026": "2026-06-24",
  "01/07/2026": "2026-07-01",
  "28/07/2026": "2026-07-28",
  "03/07/2026": "2026-07-03",
  "16/07/2026": "2026-07-16",
  "08/07/2026": "2026-07-08",
  "22/07/2026": "2026-07-22",
  "06/08/2026": "2026-08-06",
  "12/08/2026": "2026-08-12",
  "04/08/2026": "2026-08-04",
  "19/08/2026": "2026-08-19",
  "11/08/2026": "2026-08-11",
  "2026-08-25": "INVALID",
  "07/09/2026": "2026-09-07",
  "15/09/2026": "2026-09-15",
  "29/09/2026": "2026-09-29",
  "03/09/2026": "2026-09-03",
  "17/09/2026": "2026-09-17",
  "09/09/2026": "2026-09-09",
  "24/09/2026": "2026-09-24",
  "01/10/2026": "2026-10-01",
  "08/10/2026": "2026-10-08",
  "05/10/2026": "2026-10-05",
  "13/10/2026": "INVALID",
  "06/10/2026": "2026-10-06",
  "14/10/2026": "2026-10-14",
  "02/10/2026": "2026-10-02",
  "16/10/2026": "2026-10-16",
  "09/10/2026": "2026-10-09",
  "12/10/2026": "2026-10-12",
  "07/10/2026": "2026-10-07",
  "10/10/2026": "2026-10-10",
  "20/02/2026": "2026-02-20",
  "27/02/2026": "2026-02-27"
}`},{seed:3,at:`2026-11-25T19:05:33.3810355Z`,tokens:1517,reply:`{
  "14/01/2026": "2026-01-14",
  "03/02/2026": "2026-02-03",
  "22/01/2026": "2026-01-22",
  "09/02/2026": "2026-02-09",
  "17/03/2026": "2026-03-17",
  "05/02/2026": "2026-02-05",
  "11/03/2026": "2026-03-11",
  "12/01/2026": "2026-01-12",
  "14/07/2026": "2026-07-14",
  "26/02/2026": "2026-02-26",
  "05/03/2026": "2026-03-05",
  "20/03/2026": "2026-03-20",
  "02/04/2026": "2026-04-02",
  "16/04/2026": "2026-04-16",
  "08/04/2026": "2026-04-08",
  "31/04/2026": "INVALID",
  "30/04/2026": "2026-04-30",
  "06/05/2026": "2026-05-06",
  "05/13/2026": "INVALID",
  "04/05/2026": "2026-05-04",
  "19/05/2026": "2026-05-19",
  "07/05/2026": "2026-05-07",
  "21/05/2026": "2026-05-21",
  "10/06/2026": "2026-06-10",
  "15/06/2026": "2026-06-15",
  "02/06/2026": "2026-06-02",
  "18/06/2026": "2026-06-18",
  "09/06/2026": "2026-06-09",
  "24/06/2026": "2026-06-24",
  "01/07/2026": "2026-07-01",
  "28/07/2026": "2026-07-28",
  "03/07/2026": "2026-07-03",
  "16/07/2026": "2026-07-16",
  "08/07/2026": "2026-07-08",
  "22/07/2026": "2026-07-22",
  "06/08/2026": "2026-08-06",
  "12/08/2026": "2026-08-12",
  "04/08/2026": "2026-08-04",
  "19/08/2026": "2026-08-19",
  "11/08/2026": "2026-08-11",
  "2026-08-25": "INVALID",
  "07/09/2026": "2026-09-07",
  "15/09/2026": "2026-09-15",
  "29/09/2026": "2026-09-29",
  "03/09/2026": "2026-09-03",
  "17/09/2026": "2026-09-17",
  "09/09/2026": "2026-09-09",
  "24/09/2026": "2026-09-24",
  "01/10/2026": "2026-10-01",
  "08/10/2026": "2026-10-08",
  "05/10/2026": "2026-10-05",
  "13/10/2026": "INVALID",
  "06/10/2026": "2026-10-06",
  "14/10/2026": "2026-10-14",
  "02/10/2026": "2026-10-02",
  "16/10/2026": "2026-10-16",
  "09/10/2026": "2026-10-09",
  "12/10/2026": "2026-10-12",
  "07/10/2026": "2026-10-07",
  "10/10/2026": "2026-10-10",
  "20/02/2026": "2026-02-20",
  "27/02/2026": "2026-02-27"
}`}]},{id:`categories`,what:`Every spelling of course, status and online mapped to an allowed value, or UNKNOWN`,prompt:`A training export has three fields whose values should come from short lists, but the values below appear in it. For each value, give the allowed value it means, or UNKNOWN when you cannot tell. Values are shown in double quotes so that spaces can be seen.

course (allowed: Information Security, Ground Safety, First Aid, Records Handling, Vehicle Operations):
"Information Security"
"Ground Safety"
"First Aid"
"Records Handling"
"Vehicle Operations"
"first aid"
"Info Security"
"VEHICLE OPERATIONS"
"Records  Handling"
"Vehicle Ops"
"InfoSec"
"First Aid "

status (allowed: Complete, In progress, Scheduled):
"Complete"
"In progress"
"Scheduled"
"complete"
"COMPLETE"
"Completed"
"in progress "
"In Progress"

online (allowed: TRUE, FALSE):
"TRUE"
"FALSE"
"N"
"Yes"
"true"
"no"
"0"

Answer in JSON: {"course":{value:allowed},"status":{value:allowed},"online":{value:allowed}}, with each value exactly as given, without its quotes.`,format:`json`,runs:[{seed:1,at:`2026-11-25T19:06:01.2671864Z`,tokens:68,reply:`{
  "course": {
    "value": "Information Security",
    "allowed": "Information Security"
  },
  "status": {
    "value": "Complete",
    "allowed": "Complete"
  },
  "online": {
    "value": "TRUE",
    "allowed": "TRUE"
  }
}`},{seed:2,at:`2026-11-25T19:06:16.2004057Z`,tokens:68,reply:`{
  "course": {
    "value": "Information Security",
    "allowed": "Information Security"
  },
  "status": {
    "value": "Complete",
    "allowed": "Complete"
  },
  "online": {
    "value": "TRUE",
    "allowed": "TRUE"
  }
}`},{seed:3,at:`2026-11-25T19:06:31.1156339Z`,tokens:68,reply:`{
  "course": {
    "value": "Information Security",
    "allowed": "Information Security"
  },
  "status": {
    "value": "Complete",
    "allowed": "Complete"
  },
  "online": {
    "value": "TRUE",
    "allowed": "TRUE"
  }
}`}]}]}];function Yr(e,t){let n=Jr.find(t=>t.model===e);if(!n)throw Error(`no recording for model `+e);let r=n.sets.find(e=>e.id===t);if(!r)throw Error(`no recorded prompt `+t+` for `+e);return r}var Xr=(e,t)=>Yr(e,t).runs,Zr=Jr.map(e=>e.model),Qr=e=>Zr.flatMap(t=>Xr(t,e).map(e=>({model:t,seed:e.seed,reply:e.reply,cutOff:e.cutOff===!0}))),$r=e=>e.reduce((e,t)=>e+t,0),ei=(e,t)=>e?`cut off`:t===null?`not JSON`:t.kind===`object`?`read`:`not an object`,ti=Gr.filter(e=>e.expected===`INVALID`).map(e=>e.value);function ni(e,t,n,r){let i=Ar(n),a=ei(r,i),o={model:e,seed:t,state:a,same:[],invalidReal:[],otherReal:[],flaggedAnswered:[],unanswered:[],extraKeys:[],repeated:[]};if(a!==`read`)return o;for(let{value:e,expected:t}of Gr.filter(e=>e.value!==``)){let n=Mr(i,e).map(Nr);n.length>1&&o.repeated.push(e);let r=n.find(e=>e!==t);n.length?r===void 0?o.same.push(e):t===`INVALID`?o.flaggedAnswered.push({value:e,answer:r,realDay:oe(r,`YYYY-MM-DD`).ok}):r===`INVALID`?o.invalidReal.push(e):o.otherReal.push({value:e,answer:r}):o.unanswered.push(e)}return o.extraKeys=[...new Set(jr(i).map(([e])=>e).filter(e=>!Vr.includes(e)))],o}var ri=e=>Zr.flatMap(t=>{let n=new Map;for(let r of Xr(t,e))n.set(r.reply,[...n.get(r.reply)??[],r.seed]);return[...n.values()].filter(e=>e.length>1).map(e=>({model:t,seeds:e}))}),ii=Qr(`dates-list`).map(e=>ni(e.model,e.seed,e.reply,e.cutOff)),ai=(e,t)=>[e.model,String(e.seed),e.state,...Array(t).fill(`not read`)],oi=ii.map(e=>e.state===`read`?[e.model,String(e.seed),String(e.same.length),String(e.invalidReal.length),String(e.otherReal.length+e.unanswered.length),e.flaggedAnswered.map(e=>`${e.value} as ${e.answer}`).join(`; `)||`none`]:ai(e,3)),si=e=>e.filter(e=>e.state===`read`),ci=(()=>{let e=si(ii),t=new Map;for(let n of e.flatMap(e=>e.flaggedAnswered)){let e=n.value+``+n.answer;t.set(e,{...n,runs:(t.get(e)?.runs??0)+1})}return{values:Vr.length,runs:ii.length,read:e.length,cutOff:ii.filter(e=>e.state===`cut off`).length,answeredFlagged:[...t.values()],invalidByModel:Zr.map(t=>({model:t,counts:e.filter(e=>e.model===t).map(e=>e.invalidReal.length)})).filter(e=>e.counts.some(e=>e>0)),steadyModels:Zr.flatMap(t=>{let n=e.filter(e=>e.model===t),r=[...new Set(n.map(e=>e.same.join(``)))];return n.length>1&&r.length===1?[{model:t,same:n[0].same.length}]:[]}),otherOrNone:$r(e.map(e=>e.otherReal.length+e.unanswered.length)),extraKeys:$r(e.map(e=>e.extraKeys.length)),repeated:$r(e.map(e=>e.repeated.length))}})(),li=Object.keys(O),ui=Object.fromEntries(li.map(e=>{let t=h.find(t=>t.field===e).rule;return[e,t.allowed??(t.type===`boolean`?[`TRUE`,`FALSE`]:[])]})),di=$r(li.map(e=>O[e].length));function fi(e,t,n,r){let i=Ar(n),a=ei(r,i),o={model:e,seed:t,state:a,same:0,unanswered:[],unknown:[],offList:[],otherAllowed:[],extraKeys:[],repeated:[]};if(a!==`read`)return o;for(let e of li){let t=Mr(i,e).flatMap(e=>jr(e));for(let n of O[e]){let r=t.filter(([e])=>e===n).map(([,e])=>Nr(e));r.length>1&&o.repeated.push({field:e,value:n});let i=r.find(t=>t!==qr[e][n]);r.length?i===void 0?o.same++:i===`UNKNOWN`?o.unknown.push({field:e,value:n,answer:i}):ui[e].includes(i)?o.otherAllowed.push({field:e,value:n,answer:i}):o.offList.push({field:e,value:n,answer:i}):o.unanswered.push({field:e,value:n})}for(let n of new Set(t.map(([e])=>e)))O[e].includes(n)||o.extraKeys.push({field:e,key:n})}return o}var pi=Qr(`categories`).map(e=>fi(e.model,e.seed,e.reply,e.cutOff)),mi=pi.map(e=>e.state===`read`?[e.model,String(e.seed),String(e.same),String(e.unanswered.length+e.unknown.length),String(e.offList.length),String(e.otherAllowed.length)]:ai(e,3)),hi=(()=>{let e=si(pi),t=e.filter(e=>e.same+e.offList.length+e.otherAllowed.length+e.unknown.length===0);return{runs:pi.length,read:e.length,cutOff:pi.filter(e=>e.state===`cut off`).length,answeredNone:t.map(e=>({model:e.model,seed:e.seed,keys:e.extraKeys.map(e=>e.key)})),placeholder:t.filter(e=>e.extraKeys.length>0&&e.extraKeys.every(e=>e.key===`value`)).length,empty:t.filter(e=>e.extraKeys.length===0).length,offList:e.flatMap(e=>e.offList.map(t=>({model:e.model,seed:e.seed,...t}))),otherAllowed:e.flatMap(e=>e.otherAllowed.map(t=>({model:e.model,seed:e.seed,...t}))),unknown:$r(e.map(e=>e.unknown.length)),extraKeys:e.flatMap(e=>e.extraKeys.map(t=>({model:e.model,seed:e.seed,...t}))),repeated:$r(e.map(e=>e.repeated.length))}})();function gi(e,t){if(t===`dates`){let t=ii.filter(t=>t.model===e),n=si(t);return{same:$r(n.map(e=>e.same.length)),of:n.length*Vr.length,cutOff:t.filter(e=>e.state===`cut off`).length}}let n=pi.filter(t=>t.model===e),r=si(n);return{same:$r(r.map(e=>e.same)),of:r.length*di,cutOff:n.filter(e=>e.state===`cut off`).length}}var k={pqList:`Any transformations to your data are displayed in the Applied steps list.`,pqSelect:`Selecting any step displays the results of that particular step, so you can see exactly how your data changes as you add steps to the query.`,pqDesktop:`If you're using Power Query Desktop (Excel, Power BI Desktop, Analysis Services)`,orUndo:`In OpenRefine, any activity that changes the data can be undone.`,orNew:`If you have moved back one or more states, and then you perform a new operation on your data`,orErase:`the later actions (everything that's greyed out) will be erased and cannot be re-applied.`,orCell:`Edits to a single cell, for example, can't be replicated.`,bwPick:`Pick one and stick to it.`,bwCode:`Use a consistent fixed code for any missing values.`,bwPristine:`Your primary data file should be a pristine store of data.`,dateExample:`DATE(2008,1,35) returns the serial number representing February 4, 2008.`,vbFix:`A quick fix for the missing data is to replace them by the mean.`,vbWarn:`it will underestimate the variance, disturb the relations between variables, bias almost any estimate other than the mean`,vbWarn2:`bias the estimate of the mean when data are not MCAR.`,vbHandful:`Mean imputation should perhaps only be used as a rapid fix when a handful of values are missing,`,vbAvoid:`and it should be avoided in general.`,vbMcar:`If the probability of being missing is the same for all cases`,vbMcar2:`the data are said to be missing completely at random (MCAR).`,vbListwise:`The procedure eliminates all cases with one or more missing values on the analysis variables.`,vbWasteful:`A disadvantage of listwise deletion is that it is potentially wasteful.`},_i=[`no`,`one`,`two`,`three`,`four`,`five`,`six`,`seven`,`eight`,`nine`,`ten`,`eleven`,`twelve`],A=e=>_i[e]??String(e),j=e=>A(e).charAt(0).toUpperCase()+A(e).slice(1),vi=(e,t)=>p.rows[e-1].cells[t],yi=e=>h.find(t=>t.field===e),bi=e=>D(er(e).rows),xi=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],Si=e=>Number(e.slice(8,10))+` `+xi[Number(e.slice(5,7))-1]+` `+e.slice(0,4),Ci=f.steps[8].table,wi=f.steps[9],Ti=f.steps[11].tokens,Ei=e=>D(p.rows.filter(t=>t.cells.score===e).map(e=>e.from)),Di=er(`M4`).rows[0],[Oi,ki]=er(`U3`).rows,Ai=E.keep,[ji,Mi,Ni]=E.dateFlags,[Pi]=E.hoursRange,[Fi]=E.scoreRange,[Ii]=E.notANumber,Li=E.conflict.rows,[Ri,zi]=E.conflictHours,Bi=[`U1`,`U2`,`U3`,`U4`].map(e=>er(e)),Vi=Bi.slice(0,2),Hi=Bi.slice(2),Ui=e=>E.comesBack.find(t=>t.step===e).faults,Wi=[[4,`Trim course`],[6,`Map course spellings`],[11,`Read completed_on as DD/MM/YYYY`],[16,`Read hours as a number`],[19,`Exclude a flagged date`],[23,`Merge or exclude duplicates`]],Gi=e=>Tr.find(t=>t.id===e).name,Ki=Me(`score`,`drop`).reason,qi=[...E.dateFlags,...E.hoursRange,...E.scoreRange,...E.notANumber].map(e=>e.row).sort((e,t)=>e-t),Ji=e=>e.length<2?e.join(``):e.slice(0,-1).join(`, `)+` and `+e[e.length-1],Yi=ci,M=hi,Xi=Yi.runs/Zr.length,Zi=e=>Zr.filter(t=>e.some(e=>e.model===t)).map(t=>{let n=e.filter(e=>e.model===t).map(e=>e.seed);return`${t} run${n.length>1?`s`:``} ${Ji(n)}`}),Qi=e=>{let t=ri(e);return t.length?[`The same reply word for word: ${t.map(e=>`${e.model}'s ${e.seeds.length===Xi?`${A(Xi)} runs`:`runs ${Ji(e.seeds.map(String))}`}`).join(`; `)}.`]:[]},$i=Yi.invalidByModel.map((e,t)=>{let n=e.counts.every(t=>t===e.counts[0]);return t?`${e.model} called ${n?`${A(e.counts[0])} in each run`:Ji(e.counts)}.`:`${e.model} called ${n?`${A(e.counts[0])} real date${e.counts[0]>1?`s`:``} INVALID in each of its ${A(e.counts.length)} runs`:`${Ji(e.counts)} real dates INVALID in its ${A(e.counts.length)} runs`}; the step, none in any run.`}),ea=e=>e?[`${j(e)} run${e>1?`s were`:` was`} cut off by the runtime and count${e>1?``:`s`} nowhere.`]:[],ta=M.offList.find(e=>ui[e.field].some(t=>t!==e.answer&&t.toLowerCase()===e.answer.trim().toLowerCase())),na=pi.filter(e=>e.state===`read`&&!M.answeredNone.some(t=>t.model===e.model&&t.seed===e.seed)),ra=na.filter(e=>e.unanswered.length+e.unknown.length>0).length,ia=ra?(M.answeredNone.length?ra===na.length?`The others`:`Some of the others`:ra===na.length?`Every run`:`Some runs`)+` left spellings out`:`No run that answered left a spelling out`,aa=e=>new Set(e.map(e=>e.model+` `+e.seed)).size,oa=e=>e===na.length?`Every run that answered`:`${j(e)} of the ${A(na.length)} runs that answered`,sa=[...Yi.answeredFlagged.length?Yi.answeredFlagged.map(e=>`${j(e.runs)} of the ${A(Yi.read)} runs wrote ${e.value} as ${e.answer}${e.realDay?``:`, a day that does not exist`}; the step flags it.`):[`Every run called ${Ji(ti)} INVALID, as the step flags them.`],...$i,...Qi(`dates-list`),...ea(Yi.cutOff)].join(` `),ca=[...M.answeredNone.length?[`${j(M.answeredNone.length)} run${M.answeredNone.length>1?`s`:``} answered no spelling: ${Ji(Zi(M.answeredNone))}.`]:[],`${ia}.`,...ta?[`${oa(aa(M.offList))} gave answers off the list, such as "${ta.answer}".`]:[],...M.otherAllowed.length?[`${oa(aa(M.otherAllowed))} chose other allowed values: ${M.otherAllowed[0].model} run ${M.otherAllowed[0].seed} mapped "${M.otherAllowed[0].value}" to ${M.otherAllowed[0].answer}.`]:[],...Qi(`categories`),...ea(M.cutOff)].join(` `),la={id:`5.2`,week:5,title:`Cleaning and transformation`,mlos:[`5.2`],question:`What does a model need from your data before it can help, and how do you get there without exposing anything?`,segments:[{id:`a`,title:`Normalization: one way to write each value`,minutes:6,blocks:[{t:`callout`,tone:`info`,title:`Invented data`,text:[ve,`This unit cleans copy A of the training export from unit 5.1: ${E.rawRows} records, every one invented.`]},{t:`p`,text:`A model, a formula or a chart counts what is written, not what was meant. To a program that compares text, "first aid" and "First Aid" are two courses. Copy A writes its ${A(E.courses)} courses in ${E.courseSpellings} spellings, its ${A(E.statuses)} statuses in ${A(E.statusSpellings)}, and the online values TRUE and FALSE in ${A(E.onlineSpellings)}. Each value has to be written one way before any of it can help. This unit does that one step at a time, and every step can be taken out again.`},{t:`def`,term:`Cleaning step`,text:`One rule applied to one field of every row, such as "trim the spaces of course" or "read completed_on as DD/MM/YYYY". A step names a field and a rule, never a row, so it does the same thing on any copy of the file.`},{t:`def`,term:`Normalization`,text:`Rewriting the values of a field so that each thing is written one way, without changing what it names. Here it is three steps for a field: trim the spaces, write one case, then replace each known spelling with the dictionary's.`},{t:`p`,text:`Broman and Woo's advice for categories is short: "${k.bwPick}" The export's dictionary has picked already: course is "${yi(`course`).written.replace(/\.$/,``)}". The steps only have to get every value there.`},{t:`table`,caption:`${j(nr.length)} course spellings of copy A through the three steps (␣ marks a space)`,head:[`As exported`,`After the trim`,`After lower case`,`After the map`],rows:nr},{t:`p`,text:`The order matters. The trim comes first because a map matches a whole value exactly, character for character, and "First Aid␣" with its space is on no entry. The lower case comes next because the map's ${A(E.courseMapEntries)} entries are written in lower case: one entry for "first aid" then covers First Aid, FIRST AID and every other mix. Then the map writes each entry the dictionary's way and flags a value that is on no entry.`},{t:`predict`,id:`p52-order`,question:`Run the map before the lower-case step. How many of copy A's ${E.rawRows} course values does the map flag?`,options:[`None: a map ignores case`,`${E.mapFirstFlags}: only the ${A(E.mapFirstMatches)} already written in lower case match an entry`,`${E.courseNet.length}, the values that are really wrong`],answer:1,explain:`The map compares exactly, so "First Aid" is not "first aid", and ${E.mapFirstFlags} values are flagged. Below the lower-case step, every value of copy A matches.`},{t:`p`,text:`A count of changes is not a count of fixes. The lower-case step changes ${E.courseCaseChanges} course values and the map changes all ${E.courseMapChanges}, yet only ${E.courseNet.length} end differently from how they came: rows ${D(E.courseNet)}. The rest went down to lower case and back, as the grid of each step shows.`},{t:`p`,text:`Status works the same way: trim, lower case, and a map of ${A(Object.keys(Ci).length)} entries, one of which turns "completed" into Complete. Online is a yes or no field, so its step reads ${D(wi.yes)} as TRUE and ${D(wi.no)} as FALSE, in any case, and flags anything else. Reading 0 as FALSE is a decision unit 5.1 left open; here it is written in the step, where anyone can read it.`},{t:`quick`,id:`q52-flag`,question:`A later copy of the export writes a course as "${yr}". What do the three course steps do with it?`,options:[`Write Information Security, the nearest entry`,`Flag it: after the trim and lower case it is on no entry of the map`,`Leave it as it is, without a flag`],answer:1,explain:`It becomes "${E.newSpelling.value}", which is on no entry, so the map flags it: ${E.newSpelling.flags[0]}. Nobody guesses the course. Someone who knows adds the spelling to the map, and the next run handles it.`}]},{id:`b`,title:`Dates and invalid values: flag, never guess`,minutes:7,blocks:[{t:`p`,text:`A date has to be read in one stated format. The dictionary documents it: completed_on is written "${yi(`completed_on`).written}" Day first is the export's format, so it is the course's: the date step reads every value as DD/MM/YYYY and writes it year first, YYYY-MM-DD, which says plainly which number is the month. An export documented month first would need MM/DD/YYYY instead. The format comes from the dictionary, never from what happens to read without complaint.`},{t:`def`,term:`Flag`,text:`A mark a step puts on a value it cannot read by its rule, with the reason. The value stays as it was, and nothing is guessed.`},{t:`table`,caption:`The ${A(E.dateFlags.length)} values of completed_on the date step flags`,head:[`Raw row`,`As exported`,`Reason`],rows:E.dateFlags.map(e=>[String(e.row),e.value,e.why])},{t:`p`,text:`Of copy A's ${E.rawRows} date cells the step rewrites ${E.dateChanges}, leaves ${E.dateBlanks} blanks blank and flags these ${A(E.dateFlags.length)}, each a different fault. There is no 31 April. Read day first, ${Mi.value} has month 13: it was probably typed month first, but "probably" is a guess. And ${Ni.value} is a real date in another format, very likely ${Si(Ni.value).replace(/ \d{4}$/,``)}, and still flagged: a second format says the record was typed or exported another way, and the training office should know.`},{t:`p`,text:`A tool that makes a date out of anything would not report row ${ji.row}. Microsoft's page on Excel's DATE function gives the example "${k.dateExample}" A day past the month's end rolls into the next month, so day 31 of April 2026 gives ${Si(E.april31)}, without a word. The date step refuses the value instead.`},{t:`predict`,id:`p52-mdy`,question:`Set the date step to MM/DD/YYYY by mistake. What happens to row ${E.misreadRow9.raw}'s ${E.misreadRow9.value}?`,options:[`It is flagged, because it cannot be read month first`,`It is read as ${Si(E.misreadRow9.read)}, a real day, and nothing is flagged`,`It is read as ${Si(E.misreadRow9.meant)}, because the step sees which number must be the day`],answer:1,explain:`Month first, ${E.misreadRow9.value} is ${Si(E.misreadRow9.read)}, a real day, so there is nothing to flag, although that day is after the export date. The step flags ${E.startDateFlags} other values that do not read month first, and quietly misreads this one.`},{t:`p`,text:`Invalid values are caught the same way. Two steps read hours as a number and flag anything outside the dictionary's range, "${yi(`hours`).written.replace(/\.$/,``)}"; two more do the same for score, "${yi(`score`).written.replace(/\.$/,``)}".`},{t:`table`,caption:`The values the number and range steps flag`,head:[`Raw row`,`Field`,`As exported`,`Reason`],rows:[[String(Pi.row),`hours`,Pi.value,Pi.why],[String(Fi.row),`score`,Fi.value,Fi.why],[String(Ii.row),`score`,Ii.value,Ii.why]]},{t:`p`,text:`"${Ii.value}" has the letter O where a zero should be, so it is probably 80. ${Fi.value} may be 83 with a slipped key, or something else. ${Pi.value} hours of First Aid may be a slip for 4, or something else again. A flag says what is wrong with a value, not what the value should be; only the training office can say that.`},{t:`def`,term:`Exclusion`,text:`Taking a row out of the clean table by a step that names the condition and the reason. The row is not deleted: it stays in the raw file and in the list of exclusions, with its reason.`},{t:`p`,text:`A flagged value cannot be counted, so the recipe excludes its row with a reason the training office can act on. A flagged date, hours or score each has its own exclusion step, and together they take out rows ${D(qi)}. Row ${Pi.row} leaves with the reason "${v.badHours}" The clean table holds only values a reader can use; the exclusions hold every row that needs a person, with what that person must confirm.`},{t:`quick`,id:`q52-830`,question:`What does the recipe do with row ${Fi.row}'s score of ${Fi.value}?`,options:[`Writes 83, the likely score`,`Flags it, then excludes the row with the reason "${v.badScore}"`,`Writes 100, the highest score allowed`],answer:1,explain:`Writing 83 or 100 would be a guess presented as a score. The range step flags the value and the exclusion step takes the row out with its reason, so the training office sees it and the average does not.`},{t:`p`,text:`Unit 5.3 states these ranges as constraints of a schema and checks the clean table against them.`}]},{id:`c`,title:`Missing values: a blank stays blank`,minutes:7,blocks:[{t:`p`,text:`A blank is not an empty space waiting for a number. The dictionary says what it means in each field. For score: "${E.scoreBlankMeaning}" For hours: "${E.hoursBlankMeaning}" A blank score is therefore information: this record has no test result, and the dictionary says why that can be.`},{t:`p`,text:`Copy A writes a missing score ${A(1+Ti.length)} ways: a blank, "N/A" (rows ${Ei(`N/A`)}) and "-" (row ${Ei(`-`)}). Broman and Woo say "${k.bwCode}" They would prefer "NA" or a hyphen to an empty cell; the export's dictionary uses a blank, so the course's step turns "N/A" and "-" into blanks. That is the course's choice for this file, and the authors' NA would be just as consistent.`},{t:`p`,text:`The trouble starts when a blank is filled, because a table with no gaps looks finished. Each way of filling changes what the table reports.`},{t:`def`,term:`Mean imputation`,text:`Filling each blank of a field with the average of the values that are there. van Buuren's textbook on missing data: "${k.vbFix}"`},{t:`p`,text:`The same book says what that costs. Mean imputation "${k.vbWarn}" and will "${k.vbWarn2}" It also says: "${k.vbHandful}" "${k.vbAvoid}" MCAR means missing completely at random: "${k.vbMcar}", "${k.vbMcar2}"`},{t:`predict`,id:`p52-spread`,question:`Fill every blank score of copy A's clean table with the average score. What happens to the spread of the scores?`,options:[`It stays the same`,`It gets smaller`,`It gets larger`],answer:1,explain:`Every filled value sits on the average, so the scores crowd toward it: the standard deviation falls from ${Ai.sdScore} to ${E.score.mean.sdScore}, and the average does not move. That is van Buuren's first warning, on copy A's own scores.`},{t:`example`,title:`Copy A's ${E.blankScores} blank scores`,blocks:[{t:`p`,text:`After the recipe, ${E.cleanRows} records are clean and ${E.blankScores} of them have no score. ${j(E.blankScoresNoTest)} are Complete records of ${cr.join(` or `)}, whose Complete records all lack a score: by the dictionary, those courses have no final test. The other ${A(E.blankScoresNotComplete)} are not complete. Every Complete record of the other ${A(i.length-cr.length)} courses has a score.`},{t:`p`,text:`So the chance that a score is blank depends on the course and the status. The scores are not missing completely at random.`},{t:`table`,caption:`Copy A's clean scores with every blank kept, filled with the mean, and filled with zero (pass mark 70, invented for this example)`,head:[`Figure`,`Kept blank`,`Mean fill`,`Zero fill`],rows:[[`Records with a score`,Ai.scored,E.score.mean.scored,E.score.zero.scored],[`Average score`,Ai.avgScore,E.score.mean.avgScore,E.score.zero.avgScore],[`Spread (standard deviation)`,Ai.sdScore,E.score.mean.sdScore,E.score.zero.sdScore],[`Scores of 70 or more`,Ai.passes,E.score.mean.passes,E.score.zero.passes]]},{t:`p`,text:`The mean fill gives all ${E.blankScores} records a score of ${E.meanFillScore}, so every one passes, including ${E.blankScoresNoTest} records of courses that have no test. The zero fill halves the average and makes those ${E.blankScores} records look like failures. Copy A's scores are half blank, far beyond "a handful".`}]},{t:`p`,text:`Hours have a blank that is a real gap. Row ${Di} is a ${vi(Di,`status`)} ${vi(Di,`course`)} course with no hours. The dictionary allows that ("or the hours were not recorded"), so the recipe keeps the row and its blank, and its step says why. Any number would be a guess: of the clean Complete First Aid records with hours, ${A(E.firstAid2)} have 2 and ${A(E.firstAid4)} have 4, and the mean of all hours is ${E.meanFillHours}, which no First Aid record has.`},{t:`quick`,id:`q52-row66`,question:`Row ${Di} is a ${vi(Di,`status`)} ${vi(Di,`course`)} course with no hours. What does the recipe do with it?`,options:[`Fills in 4, the hours most First Aid records have`,`Keeps the row with its blank, because the dictionary allows hours that were not recorded`,`Excludes the row, because a Complete record needs hours`],answer:1,explain:`The dictionary allows a blank in hours when the hours were not recorded, so the blank stays. The hours total is then a total of recorded hours, and says so.`},{t:`p`,text:`Two other blanks break a rule the dictionary states, so their rows are excluded. Row ${bi(`M2`)} has no member id, which is "${yi(`member_id`).blank}": "${v.noId}" Row ${bi(`M3`)} is Complete with no date: "${v.noDate}" A blank stays blank where the dictionary allows it; where it does not, the row goes to a person.`},{t:`p`,text:`Dropping rows has a cost too. van Buuren on listwise deletion: "${k.vbListwise}" and "${k.vbWasteful}" The second close-up lets you try each choice on copy A's scores and hours. Unit 5.3 writes the rules for blanks as constraints.`}]},{id:`d`,title:`Duplicates and steps you can undo`,minutes:7,blocks:[{t:`def`,term:`Duplicate`,text:`Two or more rows about the same thing; here, one completion: the same member, course and completion date. Those three fields are the course's duplicate key.`},{t:`p`,text:`Copy A has ${A(Bi.length)} pairs that say the same thing. ${j(Vi.length)} are exact: rows ${D(Vi[0].rows)}, one under the other, and rows ${D(Vi[1].rows)}, far apart. ${j(Hi.length)} match only after the earlier steps: rows ${D(Hi[0].rows)} (${Hi[0].what.replace(/^The same record written differently: /,``).replace(/\.$/,``)}) and rows ${D(Hi[1].rows)}. The duplicate step merges each pair into one row and keeps the first.`},{t:`predict`,id:`p52-dedupe`,question:`Run the duplicate step first, on copy A as exported. How many of the ${A(Bi.length)} pairs does it merge?`,options:[`All ${A(Bi.length)}`,`${j(E.dedupeFirst.merges.length)}, the exact pairs`,`None, because the step needs clean dates`],answer:1,explain:`Rows ${D(Hi[0].rows)} and rows ${D(Hi[1].rows)} have different keys until the id and course steps have run, and differ in status, hours or online until those steps have run too. That is why the duplicate step comes last.`},{t:`def`,term:`Conflicting duplicate`,text:`Rows with the same key that disagree in another field. Copy A has one: rows ${D(Li)}, the same member, course and date, with ${Ri} hours in one and ${zi} in the other.`},{t:`p`,text:`Which is right? Nothing in the file says. The course's choice is to exclude both, with the reason "${v.conflict}" The alternative is to keep the first. But "first" belongs to the file's order, not to the facts: in copy A it is row ${E.keepFirstA.row}, with ${E.keepFirstA.hours} hours, and copy B, the same records in another order, lists the row with ${E.keepFirstB.hours} first.`},{t:`p`,text:`The same recipe would report different hours from the same records. The key is a choice too. With every field as the key, rows ${D(Li)} would not be duplicates, and one completion would count twice. With member and course alone, two completions of one course on different days would.`},{t:`p`,text:`Every step can also be undone. Power Query, whose page lists Excel among the places it runs ("${k.pqDesktop}"), keeps steps in a list: "${k.pqList}" "${k.pqSelect}" OpenRefine says "${k.orUndo}" There, undo goes back in time: "${k.orNew}", "${k.orErase}"`},{t:`def`,term:`Reversible step`,text:`A step that can be taken out of the recipe. The raw file is never changed, so running the rest again gives the table as if the step had never been there.`},{t:`p`,text:`That is this course's undo: take the step out and run the others again on the raw file, which Broman and Woo keep as it came: "${k.bwPristine}" Faults the step was handling are no longer handled, sometimes far from its own field.`},{t:`table`,caption:`Take one step out and run the rest: the faults of the key no longer handled`,head:[`Step taken out`,`Faults no longer handled`],rows:Wi.map(([e,t])=>[e+`. `+t,Ui(e).join(`, `)])},{t:`p`,text:`Step 16 reads hours as a number. Without it, row ${ki} keeps "${vi(ki,`hours`)}" where row ${Oi} has "${vi(Oi,`hours`)}", the duplicate step excludes both as a conflict: a record the clean file should keep is lost, and with it the handling of its id, course and status faults. OpenRefine notes that "${k.orCell}" A step that names a field and a rule carries to another copy, which is unit 5.4's work.`},{t:`quick`,id:`q52-undo`,question:`Take step 19, "exclude a flagged date", out of the recipe. What comes back?`,options:[`Nothing: the dates are still flagged, which is enough`,`Rows ${D(E.dateFlags.map(e=>e.row))} return to the clean table, with their flagged dates`,`Every date goes back to DD/MM/YYYY`],answer:1,explain:`The date step still flags the ${A(E.dateFlags.length)} values, but nothing removes their rows: unreadable dates in the table a reader counts.`},{t:`callout`,tone:`limit`,title:`What this unit does not do`,text:[`The bench counts faults because copy A's ${E.faults} were planted and listed in a key. A real export has no key; the grids and the flags are how you find them.`,`The map holds only copy A's spellings, so a new one is flagged for a person to add. No step decides which of rows ${D(Li)} is right, or what a flagged value should have been.`,`Schema constraints, validation checks and privacy are unit 5.3's. The recipe as a document, the data dictionary, reconciliation, the second copy and formulas written by a model are unit 5.4's.`]},{t:`p`,text:`In full, the course's ${E.steps} steps turn ${E.rawRows} raw rows into ${E.cleanRows}: ${E.excluded} excluded with reasons, ${A(E.merged)} merged into the rows they repeat.`}]},{id:`steps`,title:`Build a recipe step by step`,minutes:9,closeup:!0,blocks:[{t:`p`,text:`The bench holds copy A as exported and a recipe of ${A(Er.start.length)} cards: ${Er.start.map(e=>`"`+Gi(e)+`"`).join(`, `)}. The recipe runs from the raw file every time you change it. Select a step to see what it changed, flagged and removed.`},{t:`def`,term:`Handled fault`,text:`A planted fault of copy A whose every row ends the way the key says: the value written the dictionary's way and not flagged, or the row excluded with the key's reason.`},{t:`p`,text:`The bench counts ${A(E.benchFaults)} faults: the course, status, online and date faults of the key. With the starting recipe all ${A(E.startUnhandled)} are open. The map runs first and flags ${E.startMapFlags} course values; the date step reads month first and flags ${E.startDateFlags} dates.`},{t:`predict`,id:`p52-move`,question:`Without adding a card, which one move gets the abbreviated and wrongly cased courses handled?`,options:[`Move "${Gi(`map-course`)}" below "${Gi(`lower-course`)}"`,`Take "${Gi(`map-course`)}" out`,`Move "${Gi(`trim-course`)}" to the top`],answer:0,explain:`Below the lower-case step, the map finds every lower-case spelling. ${E.movedOpen.join(`, `)} is still open: the trim must also run before the map, or "First Aid␣" reaches the map with its space.`},{t:`p`,text:`When you check, each open fault says what to look at: a missing step, a step with another setting, or a step in the wrong place. The cards differ in one setting: a trim of the ends only, a title case, a month-first date.`},{t:`quick`,id:`q52-d4`,question:`Which card handles D4, row ${E.misreadRow9.raw}'s ${E.misreadRow9.value}?`,options:[`${Gi(`date-mdy`)}`,`${Gi(`date-dmy`)}`,`${Gi(`exclude-date`)}`],answer:1,explain:`Read day first, as the dictionary documents, it is ${Si(E.misreadRow9.meant)}. Month first it is ${Si(E.misreadRow9.read)}, a real day, and nothing flags it.`},{t:`p`,text:`The same two readings were asked of ${A(Zr.length)} language models, ${Ji(Zr)}, ${A(Xi)} runs each: the ${Yi.values} different dates in copy A as YYYY-MM-DD or INVALID, without guessing, and its ${di} spellings as allowed values. An answer counts only under its value exactly as given.`},{t:`table`,caption:`The ${Yi.values} dates, run by run, against the date step`,head:[`Model`,`Run`,`Same as the step`,`Real date called INVALID`,`Other or none`,`Flagged, not called INVALID`],rows:oi},{t:`p`,text:sa},{t:`table`,caption:`The ${di} spellings, run by run, against the recipe's steps`,head:[`Model`,`Run`,`Same as the steps`,`Left out or UNKNOWN`,`Off the list`,`Another allowed value`],rows:mi},{t:`p`,text:ca},{t:`p`,text:`Once every fault is handled, the bench takes each step out in turn and lists the faults that go unhandled.`},{t:`experiment`,id:`step-bench`}]},{id:`missing`,title:`What filling a blank does to a result`,minutes:7,closeup:!0,blocks:[{t:`p`,text:`This bench starts from copy A's clean table: ${E.cleanRows} records, ${E.blankScores} blank scores and ${E.blankHours} blank hours. For each field you choose: keep the blank, fill it with the mean, fill it with zero, or drop the row. The bench sets the figures a reader would report beside the figures with every blank kept.`},{t:`table`,caption:`What the dictionary says a blank means`,head:[`Field`,`A blank means`],rows:[[`score`,E.scoreBlankMeaning],[`hours`,E.hoursBlankMeaning]]},{t:`p`,text:`Each choice is one step of the cleaning library, run on the clean table: scores first, then hours. Keeping is a step that changes nothing and records the blanks it kept. A mean fill and a zero fill write a number into every blank. A drop excludes each record whose field is blank, with a reason such as "${Ki}"`},{t:`def`,term:`Spread`,text:`How far values lie from their average. The bench measures it as the standard deviation: the square root of the summed squared distances from the average, divided by one less than the count. A smaller spread says the values are closer together.`},{t:`predict`,id:`p52-drop`,question:`Drop the records that have no score. What happens to the total hours?`,options:[`It stays the same, because hours are another field`,`It falls, because the dropped records had hours`,`It rises`],answer:1,explain:`The records with no score include every Complete record of the ${A(cr.length)} courses without a test, and their hours were credited. The total falls from ${Ai.totalHours} to ${E.score.drop.totalHours}: listwise deletion is "potentially wasteful", and here it wastes ${E.hoursLostByDrop} hours.`},{t:`p`,text:`Averages and the spread are shown to one decimal place and average hours to two, as a reader would report them; a figure counts as the same when it is shown the same.`},{t:`p`,text:`A choice for one field can change a figure of another, and a choice can change one figure while leaving the next alone. Change one choice at a time and read the column that says, in words, what moved. The questions ask which choice moves which figure, and which choice the dictionary permits.`},{t:`experiment`,id:`missing-bench`}]}],check:[{q:`Why does the lower-case step of course run before the map?`,options:[`The map is faster on lower case`,`The map matches a whole value exactly, and its entries are written in lower case`,`The dictionary writes courses in lower case`],answer:1,why:[`Speed has nothing to do with it; the map compares text exactly.`,`Right: one lower-case entry then covers every mix of cases.`,`The dictionary writes "${yi(`course`).written.replace(/\.$/,``)}" in title case; the map turns lower case back into it.`]},{q:`Copy A's clean scores are half blank. What does filling the blanks with the mean do?`,options:[`Keeps the average and makes the spread smaller`,`Leaves every figure as it was`,`Lowers the average`],answer:0,why:[`Right: the average stays ${Ai.avgScore} and the spread falls from ${Ai.sdScore} to ${E.score.mean.sdScore}; every filled record also passes.`,`The spread and the count of passes change.`,`A zero fill lowers the average; a mean fill keeps it.`]},{q:`Rows ${D(Li)} have the same member, course and date but different hours. What does the course's recipe do?`,options:[`Keeps the first row`,`Keeps the row with more hours`,`Excludes both, with the reason, until the training office says which is right`],answer:2,why:[`That is the alternative: the first row is ${E.keepFirstA.hours} hours in copy A and ${E.keepFirstB.hours} in copy B.`,`Nothing in the file says the larger number is right.`,`Right: the course's choice, stated with its alternative.`]},{q:`How does this course undo a step?`,options:[`It goes back in a history and erases the later steps`,`It takes the step out of the recipe and runs the rest again on the raw file`,`It edits the cells the step changed back by hand`],answer:1,why:[`That is how OpenRefine's history works when a new change follows an undo.`,`Right: the raw file is never changed, so the other steps are kept.`,`A fix of one cell carries to no other copy.`]},{q:`Row ${Ni.row}'s date is ${Ni.value}, very likely ${Si(Ni.value).replace(/ \d{4}$/,``)}. What does the date step do?`,options:[`Reads it as ${Si(Ni.value).replace(/ \d{4}$/,``)}`,`Flags it, because it does not fit the documented DD/MM/YYYY`,`Blanks it`],answer:1,why:[`That would accept a second format, and whatever a third looks like next.`,`Right: one stated format; the exclusion step then takes the row out with its reason.`,`A blank would say the course is not complete, which is not what the record says.`]}],terms:[{term:`Cleaning step`,def:`One rule applied to one field of every row. It names a field and a rule, never a row.`},{term:`Normalization`,def:`Rewriting a field's values so each thing is written one way: trim, one case, then a map of known spellings.`},{term:`Flag`,def:`A mark a step puts on a value it cannot read by its rule, with the reason. Nothing is guessed.`},{term:`Exclusion`,def:`Taking a row out of the clean table with a stated reason; the row stays in the raw file and in the list of exclusions.`},{term:`Mean imputation`,def:`Filling each blank with the average of the values that are there. It keeps the average and shrinks the spread.`},{term:`Duplicate`,def:`Two or more rows about the same thing; here, the same member, course and completion date.`},{term:`Conflicting duplicate`,def:`Rows with the same key that disagree in another field. The course excludes all of them, with the reason.`},{term:`Reversible step`,def:`A step that can be taken out of the recipe, after which the rest runs again on the unchanged raw file.`},{term:`Handled fault`,def:`A planted fault whose every row ends the way the key says.`},{term:`Spread`,def:`How far values lie from their average, measured as the standard deviation.`}],feeds:`Project 5, the Data Cleaning Tool: its cleaning steps each name a field and a rule, never a row; it flags what it cannot read, excludes rows with their reasons, keeps a blank blank where the dictionary allows it, and treats a conflicting duplicate as the course does.`},ua=E.keep,N=String,da=e=>E.comesBack.find(t=>t.step===e).faults,fa={lecture:`5.2`,segment:`a`,subtitle:`Each value written one way: trim the spaces, write one case, then map each known spelling to the dictionary’s, and flag the rest.`,hud:[{id:`spell`,label:`Spellings of course`,icon:`list`},{id:`flags`,label:`Values flagged`,icon:`flag`},{id:`step`,label:`Step shown`,icon:`rule`}],legend:[{kind:`data`,label:`Values of course`},{kind:`bad`,label:`A flagged value`}],goals:[{text:`Say what a cleaning step names`,step:2},{text:`Normalize a field in three steps`,step:5},{text:`Explain why the order matters`,step:7},{text:`Tell a change from a fix`,step:8},{text:`Flag a spelling the map lacks`,step:10}],ents:[{id:`raw`,kind:`store`,at:[-3.8,-.95],label:`Copy A`,icon:`database`,hue:`sand`},{id:`trim`,kind:`block`,at:[-1.9,-.95],label:`Trim`,icon:`filter`,hue:`sage`},{id:`lower`,kind:`block`,at:[0,-.95],label:`Lower case`,icon:`pen`,hue:`blue`},{id:`map`,kind:`block`,at:[1.9,-.95],label:`Map`,icon:`list`,hue:`violet`},{id:`status`,kind:`block`,at:[-1.9,.95],label:`Status steps`,icon:`rule`,hue:`slate`},{id:`dict`,kind:`doc`,at:[0,.95],label:`Dictionary`,hue:`gold`},{id:`flags`,kind:`doc`,at:[1.9,.95],label:`Flags`,hue:`rose`}],links:[{id:`r-t`,from:`raw`,to:`trim`},{id:`t-l`,from:`trim`,to:`lower`},{id:`l-m`,from:`lower`,to:`map`},{id:`m-f`,from:`map`,to:`flags`},{id:`r-s`,from:`raw`,to:`status`,via:[[-3.8,.95]]}],steps:[{label:`Invented`,chapter:`problem`,title:`Copy A writes ${A(E.courses)} courses in ${E.courseSpellings} spellings`,from:`Invented data`,changed:[`+ Copy A, as exported`],stage:{add:[`raw`],pills:[{at:`raw`,text:`fictional`,side:`n`,tone:`warn`}],hud:{spell:N(E.courseSpellings),flags:`none yet`,step:`none yet`}}},{label:`A step`,chapter:`idea`,title:`A cleaning step names a field and a rule, never a row`,from:`Cleaning step`,changed:[`+ Trim, for course`],stage:{add:[`trim`,`r-t`],set:{trim:{state:`active`}},flows:[{on:`r-t`,kind:`data`}],pills:[{at:`trim`,text:`course, every row`,side:`n`}],hud:{step:`trim course`}}},{label:`Normalize`,chapter:`idea`,title:`Normalization: the trim, one case, then a map`,from:`Normalization`,changed:[`+ Lower case and the map`],stage:{add:[`lower`,`map`,`t-l`,`l-m`],flows:[{on:`t-l`,kind:`data`},{on:`l-m`,kind:`data`}],hud:{step:`three steps`}}},{label:`Pick one`,chapter:`insight`,title:`The dictionary has already picked one title per course`,from:`Broman and Woo`,changed:[`+ The dictionary`],stage:{add:[`dict`],set:{dict:{state:`active`}},pills:[{at:`dict`,text:`${A(E.courses)} titles, written exactly`,side:`s`}]}},{label:`Spellings`,chapter:`technique`,title:`${j(nr.length)} spellings through the three steps`,from:`${j(nr.length)} course spellings`,changed:[`~ ${E.courseSpellings} spellings become ${A(E.courses)}`],stage:{flows:[{on:`r-t`,kind:`data`},{on:`t-l`,kind:`data`},{on:`l-m`,kind:`data`}],panel:{title:`Exported, then mapped`,rows:nr.map(e=>({label:e[0],value:e[3]}))},hud:{spell:N(E.courses)}}},{label:`Order`,chapter:`insight`,title:`A map matches exactly, so the trim and the case come first`,from:`The order matters.`,stage:{set:{map:{state:`active`}},pills:[{at:`map`,text:`${A(E.courseMapEntries)} entries, in lower case`,side:`e`}],panel:null}},{label:`Map first`,chapter:`try`,title:`The map before the case step: how many values are flagged?`,from:`#p52-order`,changed:[`+ The flags`],stage:{add:[`flags`,`m-f`],set:{map:{state:`hot`},flags:{state:`active`}},hud:{flags:`not yet`,step:`map first`}}},{label:`Changes`,chapter:`insight`,title:`${E.courseMapChanges} changes by the map, ${E.courseNet.length} values fixed`,from:`A count of changes`,stage:{set:{map:{state:`idle`},flags:{state:`idle`}},pills:[{at:`flags`,text:`map first: ${E.mapFirstFlags} flagged`,side:`s`,tone:`bad`}],panel:{title:`Course, ${E.rawRows} values of copy A`,rows:[{label:`Changed by lower case`,value:N(E.courseCaseChanges)},{label:`Changed by the map`,value:N(E.courseMapChanges)},{label:`End different`,value:N(E.courseNet.length),tone:`ok`,strong:!0}]},hud:{flags:`none`,step:`case, then map`}}},{label:`Status`,chapter:`technique`,title:`Status and online get steps of their own`,from:`Status works the same way`,changed:[`+ Status and online steps`],stage:{add:[`status`,`r-s`],set:{status:{state:`active`}},flows:[{on:`r-s`,kind:`data`}],pills:[{at:`status`,text:`${E.statusSpellings} spellings, ${E.statuses} values`,side:`s`}],panel:null,hud:{step:`status, online`}}},{label:`New word`,chapter:`try`,title:`What do the course steps do with “${yr}”?`,from:`#q52-flag`,stage:{set:{status:{state:`idle`},map:{state:`active`},flags:{state:`active`}},panel:null,hud:{step:`the map`}}}]},pa=[{id:`raw`,kind:`store`,at:[-3.8,-.95],label:`Copy A`,icon:`database`,hue:`sand`},{id:`dict`,kind:`doc`,at:[-3.8,.95],label:`Dictionary`,hue:`gold`},{id:`date`,kind:`block`,at:[-1.9,-.95],label:`Date step`,icon:`clock`,hue:`blue`},{id:`nums`,kind:`block`,at:[0,-.95],label:`Range steps`,icon:`calculator`,hue:`sage`},{id:`excl`,kind:`block`,at:[0,.95],label:`Exclude`,icon:`filter`,hue:`rose`},{id:`clean`,kind:`store`,at:[1.9,-.95],label:`Clean table`,icon:`database`,hue:`sage`},{id:`list`,kind:`doc`,at:[1.9,.95],label:`Exclusions`,hue:`rose`}],ma=[{id:`r-d`,from:`raw`,to:`date`},{id:`d-c`,from:`date`,to:`clean`},{id:`d-n`,from:`date`,to:`nums`},{id:`n-c`,from:`nums`,to:`clean`},{id:`d-x`,from:`date`,to:`excl`,via:[[-1.9,.95]]},{id:`n-x`,from:`nums`,to:`excl`},{id:`x-l`,from:`excl`,to:`list`}],[ha]=E.dateFlags,ga=[...E.hoursRange.map(e=>({...e,field:`hours`})),...E.scoreRange.map(e=>({...e,field:`score`})),...E.notANumber.map(e=>({...e,field:`score`}))],_a=[...E.dateFlags,...ga].map(e=>e.row).sort((e,t)=>e-t),va={lecture:`5.2`,segment:`b`,subtitle:`A date is read in the one format the dictionary documents; a value that does not fit, or is out of range, is flagged and its row excluded.`,hud:[{id:`format`,label:`Date format`,icon:`clock`},{id:`flagged`,label:`Values flagged`,icon:`flag`},{id:`out`,label:`Rows excluded`,icon:`filter`}],legend:[{kind:`data`,label:`Values read by a rule`},{kind:`bad`,label:`A flagged value or row`}],goals:[{text:`Read a date in one stated format`,step:1},{text:`Flag a value instead of guessing`,step:3},{text:`Spot a format that reads but is wrong`,step:6},{text:`Flag a value out of range`,step:7},{text:`Exclude a row with its reason`,step:9}],ents:pa,links:ma,steps:[{label:`One format`,chapter:`problem`,title:`The dictionary documents one format: DD/MM/YYYY`,from:`A date has to be read`,changed:[`+ Copy A, the dictionary, the date step`],stage:{add:[`raw`,`dict`,`date`,`r-d`],set:{date:{state:`active`}},pills:[{at:`dict`,text:`DD/MM/YYYY, day first`,side:`s`},{at:`raw`,text:`fictional`,side:`n`,tone:`warn`}],hud:{format:`DD/MM/YYYY`,flagged:`none yet`,out:`none yet`}}},{label:`Flag`,chapter:`idea`,title:`A flag marks a value the rule cannot read, with the reason`,from:`Flag`,stage:{flows:[{on:`r-d`,kind:`data`}],pills:[{at:`date`,text:`flag, never guess`,side:`n`}]}},{label:`Flagged`,chapter:`technique`,title:`The date step flags ${A(E.dateFlags.length)} of copy A’s dates`,from:`The ${A(E.dateFlags.length)} values`,changed:[`+ The clean table`],stage:{add:[`clean`,`d-c`],flows:[{on:`r-d`,kind:`data`},{on:`d-c`,kind:`data`}],panel:{title:`Flagged by the date step`,rows:E.dateFlags.map(e=>({label:`Row `+e.row,value:e.value,tone:`warn`}))},hud:{flagged:N(E.dateFlags.length)}}},{label:`Each`,chapter:`insight`,title:`${E.dateChanges} rewritten, ${E.dateBlanks} left blank, ${A(E.dateFlags.length)} flagged`,from:`Of copy A`,stage:{set:{clean:{state:`active`}},flows:[{on:`d-c`,kind:`data`}],panel:{title:`Copy A’s ${E.rawRows} date cells`,rows:[{label:`Rewritten YYYY-MM-DD`,value:N(E.dateChanges),tone:`ok`},{label:`Left blank`,value:N(E.dateBlanks)},{label:`Flagged`,value:N(E.dateFlags.length),tone:`warn`,strong:!0}]}}},{label:`Roll over`,chapter:`insight`,title:`Excel’s DATE rolls 31 April into May; the date step refuses it`,from:`A tool that makes a date`,stage:{set:{clean:{state:`idle`},date:{state:`hot`}},pills:[{at:`date`,text:`${ha.value}: refused`,side:`n`,tone:`bad`}],panel:null}},{label:`Month`,chapter:`try`,title:`Read month first, what does ${E.misreadRow9.value} become?`,from:`#p52-mdy`,stage:{set:{date:{state:`active`}},hud:{format:[`MM/DD/YYYY`,`bad`],flagged:`not yet`}}},{label:`Ranges`,chapter:`technique`,title:`Hours and scores are read as numbers within a range`,from:`Invalid values are caught`,changed:[`+ The number and range steps`],stage:{remove:[`d-c`],add:[`nums`,`d-n`,`n-c`],set:{date:{state:`idle`},nums:{state:`active`}},flows:[{on:`d-n`,kind:`data`},{on:`n-c`,kind:`data`}],panel:{title:`Flagged by the range steps`,rows:ga.map(e=>({label:`Row ${e.row}, ${e.field}`,value:e.value,tone:`warn`}))},hud:{format:`DD/MM/YYYY`,flagged:N(E.dateFlags.length+ga.length)}}},{label:`Exclusion`,chapter:`idea`,title:`An exclusion takes a row out and keeps its reason`,from:`Exclusion`,changed:[`+ The exclusion steps and their list`],stage:{add:[`excl`,`list`,`d-x`,`n-x`,`x-l`],set:{nums:{state:`idle`},excl:{state:`active`}},panel:null}},{label:`Reasons`,chapter:`solution`,title:`${j(_a.length)} rows go to the exclusions, each with its reason`,from:`A flagged value cannot be counted`,stage:{flows:[{on:`d-x`,kind:`bad`},{on:`n-x`,kind:`bad`},{on:`x-l`,kind:`bad`}],pills:[{at:`list`,text:`rows `+D(_a),side:`s`}],hud:{out:N(_a.length)}}},{label:`Try 830`,chapter:`try`,title:`Row ${E.scoreRange[0].row} scores ${E.scoreRange[0].value}: what does the recipe do?`,from:`#q52-830`,stage:{set:{excl:{state:`idle`},nums:{state:`active`}}}}]},ya=er(`M4`).rows[0],ba={lecture:`5.2`,segment:`c`,subtitle:`A blank means what the dictionary says it means. Filling it changes the figures a reader reports; keeping it, where allowed, does not.`,hud:[{id:`blank`,label:`Blank scores`,icon:`inbox`},{id:`avg`,label:`Average score`,icon:`chart`},{id:`sd`,label:`Spread of scores`,icon:`scale`}],legend:[{kind:`data`,label:`Scores`},{kind:`bad`,label:`A number nobody recorded`}],goals:[{text:`Read what a blank means`,step:1},{text:`Write a missing value one way`,step:2},{text:`Show what a mean fill does`,step:5},{text:`Tell when blanks are not random`,step:6},{text:`Keep a blank the dictionary allows`,step:8}],ents:[{id:`clean`,kind:`store`,at:[-3.8,-.95],label:`Clean table`,icon:`database`,hue:`sage`},{id:`dict`,kind:`doc`,at:[-3.8,.95],label:`Dictionary`,hue:`gold`},{id:`blank`,kind:`block`,at:[-1.9,-.95],label:`Blank step`,icon:`check`,hue:`sage`},{id:`fill`,kind:`block`,at:[0,-.95],label:`Fill`,icon:`pen`,hue:`orange`},{id:`figs`,kind:`doc`,at:[1.9,-.95],label:`Figures`,hue:`violet`},{id:`row`,kind:`doc`,at:[-1.9,.95],label:`Row `+ya,hue:`blue`},{id:`list`,kind:`doc`,at:[1.9,.95],label:`Exclusions`,hue:`rose`}],links:[{id:`c-b`,from:`clean`,to:`blank`},{id:`b-f`,from:`blank`,to:`fill`},{id:`f-g`,from:`fill`,to:`figs`},{id:`d-r`,from:`dict`,to:`row`}],steps:[{label:`A blank`,chapter:`problem`,title:`The dictionary says what a blank means in each field`,from:`A blank is not an empty space`,changed:[`+ The clean table and the dictionary`],stage:{add:[`clean`,`dict`],set:{dict:{state:`active`}},pills:[{at:`dict`,text:`score: no final test, or not complete`,side:`s`}],hud:{blank:N(E.blankScores),avg:ua.avgScore,sd:ua.sdScore}}},{label:`One code`,chapter:`technique`,title:`"N/A" and "-" become blanks; a blank stays blank`,from:`Copy A writes a missing score`,changed:[`+ The blank step`],stage:{add:[`blank`,`c-b`],set:{dict:{state:`idle`},blank:{state:`active`}},flows:[{on:`c-b`,kind:`data`}],pills:[{at:`blank`,text:`${A(E.scoreTokens.length)} values made blank`,side:`n`}]}},{label:`Mean fill`,chapter:`idea`,title:`Mean imputation fills each blank with the average`,from:`Mean imputation`,changed:[`+ A fill step and the figures`],stage:{add:[`fill`,`figs`,`b-f`,`f-g`],set:{blank:{state:`idle`},fill:{label:`Mean fill`,state:`active`}},flows:[{on:`b-f`,kind:`data`},{on:`f-g`,kind:`bad`}],pills:[{at:`fill`,text:`every blank: ${E.meanFillScore}`,side:`n`,tone:`warn`}]}},{label:`The cost`,chapter:`insight`,title:`Underestimates the variance, biases almost any other estimate`,from:`The same book says`,stage:{pills:[{at:`figs`,text:`variance underestimated`,side:`s`,tone:`warn`}]}},{label:`Spread`,chapter:`try`,title:`Every blank score filled with the mean: what does the spread do?`,from:`#p52-spread`,stage:{set:{figs:{state:`active`}},hud:{blank:`none`,avg:`not yet`,sd:`not yet`}}},{label:`Not random`,chapter:`insight`,title:`Every blank score is explained by its course or its status`,from:`Copy A's ${E.blankScores} blank scores`,stage:{set:{figs:{state:`idle`},fill:{label:`Fill`,state:`idle`}},panel:{title:`${E.blankScores} blank scores`,rows:[{label:`Course has no final test`,value:N(E.blankScoresNoTest)},{label:`Record not complete`,value:N(E.blankScoresNotComplete)},{label:`Complete, course with a test`,value:E.testedAllScored?`none`:`some`,tone:`ok`,strong:!0}]},hud:{blank:N(E.blankScores),avg:ua.avgScore,sd:ua.sdScore}}},{label:`Figures`,chapter:`technique`,title:`Kept, mean fill and zero fill, side by side`,from:`Copy A's clean scores`,stage:{set:{fill:{label:`Zero fill`,state:`active`}},flows:[{on:`f-g`,kind:`bad`}],panel:{title:`Kept / mean fill / zero fill`,rows:[{label:`Average score`,value:[ua.avgScore,E.score.mean.avgScore,E.score.zero.avgScore].join(` / `)},{label:`Spread`,value:[ua.sdScore,E.score.mean.sdScore,E.score.zero.sdScore].join(` / `)},{label:`Scores of 70 or more`,value:[ua.passes,E.score.mean.passes,E.score.zero.passes].map(e=>e.split(` of `)[0]).join(` / `)}]},hud:{blank:`none`,avg:[E.score.zero.avgScore,`bad`],sd:[E.score.zero.sdScore,`bad`]}}},{label:`Row `+ya,chapter:`solution`,title:`Row ${ya} keeps its blank hours, and its step says why`,from:`Hours have a blank`,changed:[`+ Row `+ya],stage:{add:[`row`,`d-r`],set:{fill:{label:`Keep blank`,state:`idle`},row:{state:`active`}},pills:[{at:`row`,text:`hours: blank, kept`,side:`n`,tone:`ok`}],panel:null,hud:{blank:N(E.blankScores),avg:ua.avgScore,sd:ua.sdScore}}},{label:`Keep it`,chapter:`try`,title:`Row ${ya} has no hours: what does the recipe do with it?`,from:`#q52-row66`,stage:{set:{row:{state:`done`}},flows:[{on:`d-r`,kind:`data`}]}},{label:`Excluded`,chapter:`solution`,title:`Rows ${er(`M2`).rows[0]} and ${er(`M3`).rows[0]} break a rule and are excluded`,from:`Two other blanks`,changed:[`+ The exclusions`],stage:{add:[`list`],set:{list:{state:`active`}},pills:[{at:`list`,text:`no id; Complete with no date`,side:`s`,tone:`warn`}]}}]},xa=[{id:`raw`,kind:`store`,at:[-3.8,-.95],label:`Copy A`,icon:`database`,hue:`sand`},{id:`steps`,kind:`block`,at:[-1.9,-.95],label:`Other steps`,icon:`rule`,hue:`slate`},{id:`dup`,kind:`block`,at:[0,-.95],label:`Duplicates`,icon:`key`,hue:`violet`},{id:`clean`,kind:`store`,at:[1.9,-.95],label:`Clean table`,icon:`database`,hue:`sage`},{id:`copyb`,kind:`store`,at:[-3.8,.95],label:`Copy B`,icon:`database`,hue:`sand`},{id:`list`,kind:`doc`,at:[0,.95],label:`Exclusions`,hue:`rose`},{id:`recipe`,kind:`doc`,at:[1.9,.95],label:`Recipe`,hue:`gold`}],Sa=[{id:`r-s`,from:`raw`,to:`steps`},{id:`s-d`,from:`steps`,to:`dup`},{id:`d-c`,from:`dup`,to:`clean`},{id:`d-l`,from:`dup`,to:`list`},{id:`b-s`,from:`copyb`,to:`steps`}],Ca=E.conflict.rows,[wa,Ta]=E.conflictHours,Ea={4:`trim course`,6:`map course`,11:`read the date`,16:`read hours`,19:`exclude bad date`,23:`duplicates`},Da=[fa,va,ba,{lecture:`5.2`,segment:`d`,subtitle:`Duplicates are merged on a stated key and a conflicting pair is excluded; a step is undone by taking it out and running the rest again.`,hud:[{id:`merged`,label:`Pairs merged`,icon:`check`},{id:`out`,label:`Rows excluded here`,icon:`filter`},{id:`back`,label:`Faults back`,icon:`flag`}],legend:[{kind:`data`,label:`Rows`},{kind:`bad`,label:`Excluded or unhandled`}],goals:[{text:`Tell an exact pair from a near pair`,step:2},{text:`Say why the duplicate step runs last`,step:3},{text:`Exclude both rows of a conflict`,step:5},{text:`Undo a step by taking it out`,step:8},{text:`Read what a step was handling`,step:9}],ents:xa,links:Sa,steps:[{label:`Same thing`,chapter:`problem`,title:`A duplicate: same member, course and completion date`,from:`Duplicate`,changed:[`+ Copy A, the other steps, the duplicate step`],stage:{add:[`raw`,`steps`,`dup`,`r-s`,`s-d`],set:{dup:{state:`active`}},pills:[{at:`dup`,text:`key: member, course, date`,side:`e`}],hud:{merged:`none yet`,out:`none yet`,back:`none`}}},{label:`Pairs`,chapter:`technique`,title:`${j(Bi.length)} pairs: ${A(Vi.length)} exact, ${A(Hi.length)} only after the other steps`,from:`Copy A has`,changed:[`+ The clean table`],stage:{add:[`clean`,`d-c`],flows:[{on:`r-s`,kind:`data`},{on:`s-d`,kind:`data`},{on:`d-c`,kind:`data`}],panel:{title:`Pairs the step merges`,rows:Bi.map(e=>({label:`Rows `+D(e.rows),value:Vi.includes(e)?`exact`:`after steps`}))},hud:{merged:N(E.merges.length)}}},{label:`Run first`,chapter:`try`,title:`Run first, how many of the ${A(Bi.length)} pairs does it merge?`,from:`#p52-dedupe`,stage:{set:{dup:{state:`hot`}},panel:null,hud:{merged:`not yet`}}},{label:`Conflict`,chapter:`problem`,title:`Rows ${D(Ca)}: one key, ${wa} hours and ${Ta}`,from:`Conflicting duplicate`,stage:{set:{dup:{state:`active`}},pills:[{at:`dup`,text:`${wa} hours or ${Ta}?`,side:`e`,tone:`warn`}],hud:{merged:N(E.merges.length)}}},{label:`Both out`,chapter:`solution`,title:`Both rows go out until the training office says which is right`,from:`Which is right?`,changed:[`+ The exclusions`],stage:{add:[`list`,`d-l`],set:{dup:{state:`idle`},list:{state:`active`}},flows:[{on:`d-l`,kind:`bad`}],pills:[{at:`list`,text:`rows `+D(Ca),side:`s`,tone:`warn`}],hud:{out:N(Ca.length)}}},{label:`The key`,chapter:`insight`,title:`“First” follows the file’s order, and the key is a choice too`,from:`The same recipe would report`,changed:[`+ Copy B, the same records in another order`],stage:{add:[`copyb`,`b-s`],set:{list:{state:`idle`},copyb:{state:`active`}},flows:[{on:`b-s`,kind:`data`}],pills:[{at:`copyb`,text:`first: the ${E.keepFirstB.hours}-hour row`,side:`s`},{at:`raw`,text:`first: the ${E.keepFirstA.hours}-hour row`,side:`n`}]}},{label:`Undo`,chapter:`idea`,title:`Power Query lists its steps; OpenRefine goes back in time`,from:`Every step can also be undone`,changed:[`+ The recipe`],stage:{add:[`recipe`],set:{copyb:{state:`idle`},recipe:{state:`active`}}}},{label:`Undo here`,chapter:`idea`,title:`Take a step out and run the rest on the raw file`,from:`Reversible step`,stage:{set:{recipe:{state:`hot`}},pills:[{at:`recipe`,text:`one step taken out`,side:`s`}]}},{label:`Unhandled`,chapter:`insight`,title:`What goes unhandled shows what the step was handling`,from:`Take one step out`,stage:{set:{recipe:{state:`active`}},panel:{title:`Taken out: faults left unhandled`,rows:Wi.map(([e])=>({label:`${e}. ${Ea[e]}`,value:da(e).join(`, `)}))},hud:{back:`see the panel`}}},{label:`Far away`,chapter:`insight`,title:`Without step 16, which reads hours, a whole record is lost`,from:`Step 16 reads hours`,stage:{set:{recipe:{state:`hot`}},flows:[{on:`d-l`,kind:`bad`}],pills:[{at:`recipe`,text:`step 16: `+da(16).join(`, `),side:`s`,tone:`warn`}],panel:null,hud:{back:[N(da(16).length),`warn`]}}},{label:`Step 19`,chapter:`try`,title:`Take step 19 out: what comes back?`,from:`#q52-undo`,stage:{set:{recipe:{state:`active`}},hud:{back:`not yet`}}}],recap:{hud:{back:[N(da(19).length),`warn`]}}}],Oa=String,ka=E.keep,Aa=e=>Tr.find(t=>t.id===e).name,ja={"map-course":`Map`,"lower-course":`Lower case`,"trim-course":`Trim`,"date-mdy":`Date step`},[Ma,Na,Pa,Fa]=Er.start,Ia={lecture:`5.2`,segment:`steps`,subtitle:`Copy A as exported and a recipe of four cards, run from the raw file at every change, until every fault its four cards touch is handled.`,hud:[{id:`open`,label:`Faults open`,icon:`flag`},{id:`mapf`,label:`Course values flagged`,icon:`list`},{id:`datef`,label:`Dates flagged`,icon:`clock`}],legend:[{kind:`data`,label:`Copy A through the recipe`},{kind:`bad`,label:`A fault still open`}],goals:[{text:`Read a recipe that runs from the raw file`,step:1},{text:`Say when a fault counts as handled`,step:2},{text:`Fix the course faults with one move`,step:4},{text:`Pick the date card the dictionary needs`,step:6},{text:`Compare recorded model answers with the steps`,step:7},{text:`Build a recipe that handles every fault`,step:9}],ents:[{id:`raw`,kind:`store`,at:[-3.8,-.95],label:`Copy A`,icon:`database`,hue:`sand`},{id:`s1`,kind:`block`,at:[-1.9,-.95],label:ja[Ma],icon:`list`,hue:`violet`},{id:`s2`,kind:`block`,at:[0,-.95],label:ja[Na],icon:`pen`,hue:`blue`},{id:`s3`,kind:`block`,at:[1.9,-.95],label:ja[Pa],icon:`filter`,hue:`sage`},{id:`s4`,kind:`block`,at:[1.9,.95],label:ja[Fa],sub:`MM/DD/YYYY`,icon:`clock`,hue:`orange`},{id:`out`,kind:`store`,at:[0,.95],label:`Bench table`,icon:`database`,hue:`sage`},{id:`faults`,kind:`doc`,at:[-1.9,.95],label:`Faults`,hue:`rose`},{id:`key`,kind:`doc`,at:[-3.8,.95],label:`The key`,hue:`gold`}],links:[{id:`r-1`,from:`raw`,to:`s1`},{id:`1-2`,from:`s1`,to:`s2`},{id:`2-3`,from:`s2`,to:`s3`},{id:`3-4`,from:`s3`,to:`s4`},{id:`4-o`,from:`s4`,to:`out`},{id:`o-f`,from:`out`,to:`faults`},{id:`k-f`,from:`key`,to:`faults`,dashed:!0}],steps:[{label:`The bench`,chapter:`problem`,title:`Copy A as exported and a recipe of ${A(Er.start.length)} cards`,from:`The bench holds`,changed:[`+ Copy A and the starting recipe`],stage:{add:[`raw`,`s1`,`s2`,`s3`,`s4`,`r-1`,`1-2`,`2-3`,`3-4`],flows:[{on:`r-1`,kind:`data`},{on:`1-2`,kind:`data`},{on:`2-3`,kind:`data`},{on:`3-4`,kind:`data`}],hud:{open:Oa(E.startUnhandled),mapf:Oa(E.startMapFlags),datef:Oa(E.startDateFlags)}}},{label:`Handled`,chapter:`idea`,title:`Handled: each row of the fault ends as the key says`,from:`Handled fault`,changed:[`+ The bench table, the faults and the key`],stage:{add:[`out`,`faults`,`key`,`4-o`,`o-f`,`k-f`],set:{faults:{state:`active`}},flows:[{on:`4-o`,kind:`data`},{on:`o-f`,kind:`data`}],pills:[{at:`faults`,text:`${A(E.benchFaults)} faults of the key`,side:`s`}]}},{label:`All open`,chapter:`problem`,title:`All ${A(E.startUnhandled)} open: the map and the date step flag values`,from:`The bench counts`,stage:{set:{faults:{state:`idle`},s1:{state:`hot`},s4:{state:`hot`}},flows:[{on:`o-f`,kind:`bad`}],panel:{title:`The starting recipe`,rows:Er.start.map((e,t)=>({label:`${t+1}. ${Aa(e)}`,value:t===0?`flags ${E.startMapFlags}`:t===3?`flags ${E.startDateFlags}`:void 0,tone:t===0||t===3?`warn`:void 0}))}}},{label:`One move`,chapter:`try`,title:`Which one move handles C1 and C3 without a new card?`,from:`#p52-move`,stage:{panel:null}},{label:`Hints`,chapter:`technique`,title:`Each open fault says where to look: missing, setting or place`,from:`When you check`,stage:{set:{s1:{label:ja[Na],state:`idle`},s2:{label:ja[Ma],state:`idle`},faults:{state:`active`}},flows:[{on:`k-f`,kind:`data`}],pills:[{at:`faults`,text:`missing, setting, place`,side:`n`}],hud:{open:Oa(E.movedOpenCount),mapf:Oa(E.movedMapFlags)}}},{label:`Day first`,chapter:`try`,title:`Which card handles D4, row ${E.misreadRow9.raw}'s ${E.misreadRow9.value}?`,from:`#q52-d4`,stage:{set:{faults:{state:`idle`},s4:{state:`active`}},pills:[{at:`s4`,text:`row ${E.misreadRow9.raw}: ${E.misreadRow9.value}`,side:`e`}]}},{label:`Recorded`,chapter:`insight`,title:`The same readings, asked of language models`,from:`The same two readings were asked`,stage:{set:{s2:{state:`active`},s4:{state:`active`}},panel:{title:`Answers the steps give, all runs`,rows:Zr.flatMap(e=>[`dates`,`spellings`].map(t=>{let n=gi(e,t);return{label:`${e}, ${t}`,value:`${n.same} of ${n.of}${n.cutOff?`, ${n.cutOff} cut off`:``}`}}))}}},{label:`Unhandled`,chapter:`solution`,title:`Each step taken out in turn: what goes unhandled`,from:`Once every fault`,stage:{panel:null,set:{s2:{state:`idle`},s4:{sub:`DD/MM/YYYY`,state:`idle`},faults:{state:`done`}},flows:[{on:`o-f`,kind:`data`}],hud:{open:`none, once handled`}}},{label:`Your turn`,chapter:`try`,title:`Build the recipe on the bench`,from:`#step-bench`,stage:{set:{faults:{state:`idle`}}}}]},La=[{id:`clean`,kind:`store`,at:[-3.8,-.95],label:`Clean table`,icon:`database`,hue:`sage`},{id:`dict`,kind:`doc`,at:[-3.8,.95],label:`Dictionary`,hue:`gold`},{id:`sc`,kind:`block`,at:[-1.9,-.95],label:`Score blanks`,icon:`pen`,hue:`blue`},{id:`hc`,kind:`block`,at:[0,-.95],label:`Hours blanks`,icon:`clock`,hue:`orange`},{id:`figs`,kind:`doc`,at:[1.9,-.95],label:`Your figures`,hue:`violet`},{id:`list`,kind:`doc`,at:[0,.95],label:`Exclusions`,hue:`rose`},{id:`kept`,kind:`doc`,at:[1.9,.95],label:`Blanks kept`,hue:`slate`}],Ra=[{id:`c-s`,from:`clean`,to:`sc`},{id:`s-h`,from:`sc`,to:`hc`},{id:`h-f`,from:`hc`,to:`figs`},{id:`d-s`,from:`dict`,to:`sc`,dashed:!0},{id:`h-l`,from:`hc`,to:`list`},{id:`k-f`,from:`kept`,to:`figs`}],za={keep:`keep`,mean:`mean fill`,zero:`zero fill`,drop:`drop`},Ba=[Ia,{lecture:`5.2`,segment:`missing`,subtitle:`One choice for the blank scores and one for the blank hours, run as steps, and the figures a reader would report beside those with every blank kept.`,hud:[{id:`score`,label:`Score blanks`,icon:`pen`},{id:`hours`,label:`Hours blanks`,icon:`clock`},{id:`total`,label:`Total hours`,icon:`calculator`}],legend:[{kind:`data`,label:`Records of the clean table`},{kind:`bad`,label:`Records dropped`}],goals:[{text:`Read what a blank means in each field`,step:2},{text:`Run a choice for blanks as a step`,step:3},{text:`Measure the spread of a field`,step:4},{text:`See a choice for one field move another`,step:7},{text:`Answer from the figures on the bench`,step:8}],ents:La,links:Ra,steps:[{label:`The bench`,chapter:`problem`,title:`${E.cleanRows} clean records, ${E.blankScores} blank scores and ${E.blankHours} blank hours`,from:`This bench starts`,changed:[`+ The clean table, both choices, the figures`],stage:{add:[`clean`,`sc`,`hc`,`figs`,`c-s`,`s-h`,`h-f`],flows:[{on:`c-s`,kind:`data`},{on:`s-h`,kind:`data`},{on:`h-f`,kind:`data`}],pills:[{at:`clean`,text:`fictional`,side:`n`,tone:`warn`}],hud:{score:za.keep,hours:za.keep,total:ka.totalHours}}},{label:`Meanings`,chapter:`idea`,title:`The dictionary says what a blank means in each field`,from:`What the dictionary says a blank means`,changed:[`+ The dictionary`],stage:{add:[`dict`,`d-s`],set:{dict:{state:`active`}},pills:[{at:`dict`,text:`no final test, or not complete`,side:`s`}]}},{label:`As steps`,chapter:`technique`,title:`Each choice is a step: keep, fill with the mean or zero, or drop`,from:`Each choice is one step`,changed:[`+ The exclusions, for a drop`],stage:{add:[`list`,`h-l`],set:{dict:{state:`idle`},sc:{state:`active`},hc:{state:`active`}},flows:[{on:`s-h`,kind:`data`},{on:`h-l`,kind:`bad`}]}},{label:`Spread`,chapter:`idea`,title:`Spread: how far the values lie from their average`,from:`Spread`,stage:{set:{sc:{state:`idle`},hc:{state:`idle`},figs:{state:`active`}},panel:{title:`Scores, every blank kept`,rows:[{label:`Records with a score`,value:ka.scored},{label:`Average score`,value:ka.avgScore},{label:`Spread (standard deviation)`,value:ka.sdScore,strong:!0}]}}},{label:`Drop`,chapter:`try`,title:`Drop the records with no score: what happens to total hours?`,from:`#p52-drop`,stage:{set:{figs:{state:`idle`},sc:{label:`Drop scores`,state:`hot`}},panel:null,hud:{score:za.drop,total:`not yet`}}},{label:`Rounding`,chapter:`technique`,title:`Figures shown as a reader would report them, against blanks kept`,from:`Averages and the spread`,changed:[`+ The figures with every blank kept`],stage:{add:[`kept`,`k-f`],set:{sc:{label:`Score blanks`,state:`idle`},kept:{state:`active`}},flows:[{on:`k-f`,kind:`data`}],pills:[{at:`figs`,text:`drop: total ${E.score.drop.totalHours} hours`,side:`e`,tone:`bad`}],panel:{title:`Shown to`,rows:[{label:`Average score, spread`,value:`one decimal place`},{label:`Average hours`,value:`two decimal places`},{label:`Compared`,value:`as shown`,strong:!0}]},hud:{score:za.keep,total:ka.totalHours}}},{label:`Crossover`,chapter:`insight`,title:`A mean fill of hours moves the total but not the average`,from:`A choice for one field`,stage:{set:{kept:{state:`idle`},hc:{label:`Mean fill`,state:`active`}},flows:[{on:`h-f`,kind:`data`}],panel:{title:`Hours: blanks kept, then ${za.mean}`,rows:[{label:`Total hours`,value:`${ka.totalHours} → ${E.hours.mean.totalHours}`,tone:`warn`},{label:`Average hours`,value:`${ka.avgHours} → ${E.hours.mean.avgHours}`,tone:`ok`}]},hud:{hours:za.mean,total:[E.hours.mean.totalHours,`warn`]}}},{label:`Your turn`,chapter:`try`,title:`Try each choice, then answer the ${A(Or.questions.length)} questions`,from:`#missing-bench`,stage:{set:{hc:{label:`Hours blanks`,state:`idle`}},panel:null,hud:{hours:za.keep,total:ka.totalHours}}}]}],Va=c.filter(e=>e!==`name`),Ha=Ae.join(`+`),Ua=[{raw:1,expect:`valid`},{raw:5,expect:`valid`},{raw:6,expect:`invalid`,breaks:{field:`online`,rule:`type`}},{raw:8,expect:`valid`},{raw:9,expect:`valid`},{raw:11,expect:`invalid`,breaks:{field:`member_id`,rule:`pattern`}},{raw:12,expect:`invalid`,breaks:{field:`course`,rule:`allowed`}},{raw:13,expect:`valid`},{raw:14,expect:`valid`},{raw:16,expect:`invalid`,breaks:{field:`status`,rule:`allowed`}},{raw:18,expect:`invalid`,breaks:{field:`completed_on`,rule:`type`}},{raw:25,expect:`invalid`,breaks:{field:Ha,rule:`unique`}},{raw:26,expect:`invalid`,breaks:{field:Ha,rule:`unique`}},{raw:28,expect:`invalid`,breaks:{field:`hours`,rule:`max`}},{raw:40,expect:`invalid`,breaks:{field:`member_id`,rule:`required`}},{raw:41,expect:`invalid`,breaks:{field:`score`,rule:`max`}},{raw:51,expect:`invalid`,breaks:{field:`completed_on`,rule:`required-when`}},{raw:54,expect:`invalid`,breaks:{field:`score`,rule:`type`}},{raw:66,expect:`valid`}],Wa={fields:Va,rows:Ua.map(e=>{let t=p.rows.find(t=>t.from===e.raw);return{...t,cells:Object.fromEntries(Va.map(e=>[e,t.cells[e]]))}})},P=d.fields,Ga=Ua.filter(e=>e.expect===`invalid`).length,Ka={format:P.completed_on.format,min:P.completed_on.min,max:P.completed_on.max},F={kind:`schema-bench`,id:`schema-bench`,title:`Write the checks for the fixture`,intro:`The fixture is ${Ua.length} rows of the export, copy A: ${Ga} each break one rule of the export’s dictionary, on purpose, and ${Ua.length-Ga} break none. Pick a rule for each field and a unique rule, then run them. The task: catch every invalid row for what is wrong with it, and flag no valid row.`,table:Wa,fixture:Ua,menus:[{field:`member_id`,choices:[{id:`any`,label:`Any text, may be blank`,rule:{type:`text`}},{id:`required`,label:`Required text`,rule:{type:`text`,required:!0}},{id:`dict`,label:`Required, K and five digits`,rule:P.member_id}]},{field:`course`,choices:[{id:`any`,label:`Any text, may be blank`,rule:{type:`text`}},{id:`required`,label:`Required text`,rule:{type:`text`,required:!0}},{id:`dict`,label:`Required, one of the five titles`,rule:P.course}]},{field:`hours`,choices:[{id:`number`,label:`Any number, may be blank`,rule:{type:`number`}},{id:`dict`,label:`At least ${P.hours.min}, at most ${P.hours.max}, may be blank`,rule:P.hours},{id:`tight`,label:`At least 2, at most ${P.hours.max}, may be blank`,rule:{type:`number`,min:2,max:P.hours.max}},{id:`required`,label:`At least ${P.hours.min}, at most ${P.hours.max}, required`,rule:{...P.hours,required:!0}}]},{field:`completed_on`,choices:[{id:`any`,label:`Any text, may be blank`,rule:{type:`text`}},{id:`date`,label:`Date in range, may be blank`,rule:{type:`date`,...Ka}},{id:`dict`,label:`Date in range, required if Complete`,rule:P.completed_on},{id:`required`,label:`Date in range, always required`,rule:{type:`date`,...Ka,required:!0}}]},{field:`status`,choices:[{id:`required`,label:`Required text`,rule:{type:`text`,required:!0}},{id:`dict`,label:`Required, one of the three statuses`,rule:P.status}]},{field:`score`,choices:[{id:`any`,label:`Any text, may be blank`,rule:{type:`text`}},{id:`number`,label:`Any number, may be blank`,rule:{type:`number`}},{id:`dict`,label:`At least ${P.score.min}, at most ${P.score.max}, may be blank`,rule:P.score},{id:`required`,label:`At least ${P.score.min}, at most ${P.score.max}, required`,rule:{...P.score,required:!0}}]},{field:`online`,choices:[{id:`required`,label:`Required text`,rule:{type:`text`,required:!0}},{id:`dict`,label:`Required, TRUE or FALSE`,rule:P.online}]}],uniques:[{id:`none`,label:`No unique rule`,key:[]},{id:`member`,label:`member_id only, one row per member`,key:[`member_id`]},{id:`dict`,label:`member_id + course + completed_on`,key:Ae}],start:{member_id:`any`,course:`any`,hours:`number`,completed_on:`any`,status:`required`,score:`any`,online:`required`,[Ze]:`none`},dictionary:h.map(e=>({field:e.field,written:e.written,blank:e.blank})),recordKey:Ae,fictional:ve,close:`Every invalid row is caught for its own fault, and no valid row is flagged: these are the export dictionary’s rules, written so a program checks them. The fixture keeps them honest. A rule loosened later misses a row it caught, and a rule tightened flags a valid one, so run the fixture again after every change.`,basis:`copy A of the training export (fictional), raw rows ${Ua[0].raw} to ${Ua[Ua.length-1].raw}; which rows are valid is decided by the export’s data dictionary; the checks are src/lib/datacheck.ts validate.`},qa={member_id:`dict`,course:`dict`,hours:`dict`,completed_on:`dict`,status:`dict`,score:`dict`,online:`dict`,[Ze]:`dict`},Ja={kind:`release-bench`,id:`release-bench`,title:`Release the roster without singling anyone out`,intro:`The personnel roster, ${g.rows.length} members, one row each. A release drops names and ids and keeps duty status beside the fields you tick. The bench groups the rows that share the ticked fields and shows k, the members singled out, and whose duty status the release shows.`,table:g,offered:[{field:`unit`,label:`Unit`,why:`The course’s reasoning: a unit is on every unit roster, and anyone in the building knows a member’s.`},{field:`grade`,label:`Grade`,why:`The course’s reasoning: grade is worn on the uniform and printed on every unit roster.`},{field:`birth_year`,label:`Birth year`,why:`The year of a date of birth: earlier re-identification work used date of birth, as Rocher and colleagues report it.`},{field:`gender`,label:`Gender`,why:`Earlier re-identification work used gender, as Rocher and colleagues report it.`},{field:`home_zip3`,label:`Home ZIP, three digits`,why:`The first three digits of a ZIP code: earlier work used ZIP code, as Rocher and colleagues report it.`}],sensitive:u,question:{ask:`The commander asks how many members of each unit are on leave, TDY or limited duty. Release what answers that, and single out no one.`,needs:[`unit`],hint:`The question is asked by unit, so the release needs unit, and every group must keep at least two members.`},addOne:{ask:`Add one more field to that release, any one that seems harmless, and check what it does.`,hint:`Keep the release that answered the question and tick exactly one more field.`},fictional:ve,close:`Unit alone, the field the question needs, hid every member. One more field beside it singled someone out, and their duty status with them. Removing names did not make the release anonymous: the fields that stayed did the naming.`,basis:`the personnel roster of the Week 5 data (fictional), ${g.rows.length} members; the counts are src/lib/datacheck.ts groupsOf and src/lib/release.ts; unit and grade as fields a coworker knows are the course’s reasoning.`},Ya=[F,Ja],Xa=Jr.map(e=>e.model),Za=[{written:`%d/%m/%Y`,reads:`DD/MM/YYYY`,say:`%d/%m/%Y is Python's notation for DD/MM/YYYY.`,why:`Python’s format codes, as its datetime documentation defines them: %d “Day of the month as a zero-padded decimal number.”, %m “Month as a zero-padded decimal number.”, %Y “Year with century as a decimal number.” (docs/research/unit-5-3.md).`},{written:`dd/mm/yyyy`,reads:`DD/MM/YYYY`,why:`The course’s tokens in lower case; the same entry’s blank says “in the format dd/mm/yyyy.”`},{written:`DD/MM/YYYY or YYYY-MM-DD`,reads:`DD/MM/YYYY or YYYY-MM-DD`,why:`Two formats in the course’s tokens, joined by “or”: a date written in either is allowed. The same reply writes the values of online the same way, “TRUE or FALSE”.`}],Qa=e=>e.split(` or `),$a={written:`[""]`,reads:`an empty list: any value allowed`,say:`[""] is read as the empty list the prompt asks for when any value is allowed.`,why:`The prompt asks for “an empty list when any value is allowed”. Read literally, a list holding only an empty string would allow nothing but a blank, which these entries do not say.`};function eo(e){if(/^(YYYY|MM|DD)([/.\- ](YYYY|MM|DD))*$/.test(e))return{reads:e,by:`tokens`};let t=Za.find(t=>t.written===e);return t?{reads:t.reads,by:`reader`}:{by:`unread`}}function to(e,t,n){let r=e.kind===`array`?e.items.map(Nr):[Nr(e)],i=e.kind===`array`&&r.length===1&&r[0]===``,a=i?[]:r,o=[...new Set(a.filter(e=>!t.includes(e)))];return{raw:e.kind===`array`?JSON.stringify(r):Nr(e),listed:a,missing:t.filter(e=>!a.includes(e)),extra:o,variants:o.filter(e=>n.includes(e)),readAsEmpty:i}}var no=e=>h.find(t=>t.field===e);function ro(e,t,n,r){let a=Ar(n),o=Mr(a,`fields`)[0],ee=r?`cut off`:a===null?`not JSON`:o?.kind===`array`?`read`:`no list of fields`,s={model:e,seed:t,state:ee,names:[],given:0,inOrder:!1,extraFields:[],repeatedFields:[],repeatedKeys:[],typeOff:[]};if(ee!==`read`||o?.kind!==`array`)return s;let ne=o.items.map(e=>({name:Mr(e,`name`).map(Nr)[0]??`(no name)`,e}));s.names=ne.map(e=>e.name),s.given=c.filter(e=>s.names.includes(e)).length;let re=s.names.filter(e=>c.includes(e)),ie=c.filter(e=>s.names.includes(e));s.inOrder=re.length===ie.length&&re.every((e,t)=>e===ie[t]),s.extraFields=s.names.filter(e=>!c.includes(e)),s.repeatedFields=[...new Set(s.names.filter((e,t)=>s.names.indexOf(e)!==t))];for(let{name:e,e:t}of ne){let n=jr(t).map(([e])=>e);for(let t of new Set(n.filter((e,t)=>n.indexOf(e)!==t)))s.repeatedKeys.push({field:e,key:t})}let l=e=>ne.find(t=>t.name===e)?.e;for(let e of c){let t=l(e);if(!t)continue;let n=Mr(t,`type`).map(Nr),r=n.find(t=>t!==no(e).rule.type)??(n.length?void 0:``);r!==void 0&&s.typeOff.push({field:e,type:r||`(none)`,expected:no(e).rule.type})}let ae=l(`completed_on`);if(ae){let e=Mr(ae,`written`).map(Nr)[0]??``;s.date={written:e,...eo(e)}}let oe=(e,t)=>{let n=l(e),r=n&&Mr(n,`allowed`)[0];return r?to(r,t,O[e]):void 0};return s.course=oe(`course`,i),s.status=oe(`status`,te),s}var io=Xa.flatMap(e=>Xr(e,`dictionary`).map(t=>ro(e,t.seed,t.reply,t.cutOff===!0))),ao=e=>e?e.listed.length?!e.missing.length&&!e.extra.length?`same`:[e.extra.length?`adds `+e.extra.join(`, `):``,e.missing.length?`lacks `+e.missing.join(`, `):``].filter(Boolean).join(`; `):e.raw:`no entry`,oo=io.map(e=>e.state===`read`?[e.model,String(e.seed),`${e.given} of ${c.length}${e.inOrder?``:`, out of order`}${e.repeatedFields.length?`, `+e.repeatedFields.join(`, `)+` repeated`:``}${e.extraFields.length?`, and `+e.extraFields.join(`, `):``}`,e.date?(e.date.written||`(blank)`)+(e.date.by===`unread`?`, not read`:``):`no entry`,ao(e.course),ao(e.status)]:[e.model,String(e.seed),e.state,`not read`,`not read`,`not read`]),so=(e,t=d)=>a(p,t).failures.filter(t=>t.field===e),co=ke(h.map(e=>e.field===`course`?{...e,rule:{...e.rule,allowed:void 0}}:e),l,[Ae]),lo=()=>p.rows.map((e,t)=>({r:e,index:t})).filter(e=>e.r.cells.completed_on!==``);function uo(e){let t=Qa(e).map(e=>new Set(so(`completed_on`,ke(h,e,[Ae])).map(e=>e.index))),n=new Set([...t[0]].filter(e=>t.every(t=>t.has(e))));return{format:e,fail:lo().filter(e=>n.has(e.index)).length,pass:lo().filter(e=>!n.has(e.index)).map(({r:e})=>({value:e.cells.completed_on,fault:Ee.find(t=>t.field===`completed_on`&&t.rows.some(t=>e.raw.includes(t)))?.id}))}}var fo=e=>e.given===c.length&&e.inOrder&&!e.extraFields.length&&!e.repeatedFields.length,po=(()=>{let e=io.filter(e=>e.state===`read`);return{runs:io.length,read:e.length,cutOff:io.filter(e=>e.state===`cut off`).length,short:e.filter(e=>e.given<c.length).map(e=>({model:e.model,seed:e.seed,names:e.names,given:e.given,start:e.names.length>0&&e.names.every((e,t)=>e===c[t])})),whole:e.filter(fo).length,repeatedFields:e.flatMap(e=>e.repeatedFields.map(t=>({model:e.model,seed:e.seed,field:t}))),repeatedKeys:e.flatMap(e=>e.repeatedKeys.map(t=>({model:e.model,seed:e.seed,...t}))),extraFields:e.flatMap(e=>e.extraFields.map(t=>({model:e.model,seed:e.seed,field:t}))),outOfOrder:e.filter(e=>!e.inOrder).map(e=>({model:e.model,seed:e.seed})),typeOff:e.flatMap(e=>e.typeOff.map(t=>({model:e.model,seed:e.seed,...t}))),courseEntries:e.filter(e=>e.course).length,courseWhole:e.filter(e=>e.course&&!e.course.missing.length).length,courseEmpty:e.filter(e=>e.course&&!e.course.listed.length).length,dateEntries:e.filter(e=>e.date).length,dateSame:e.filter(e=>e.date?.reads===l).length,dateOther:e.filter(e=>e.date&&e.date.reads!==`DD/MM/YYYY`).map(e=>({model:e.model,seed:e.seed,written:e.date.written,reads:e.date.reads})),unused:e.flatMap(e=>{let t=(e.course?.extra??[]).filter(e=>!O.course.includes(e)),n=(e.status?.extra??[]).filter(e=>!O.status.includes(e));return t.length||n.length?[{model:e.model,seed:e.seed,course:t,status:n}]:[]}),variants:e.flatMap(e=>[...e.course?.variants??[],...e.status?.variants??[]].map(t=>({model:e.model,seed:e.seed,value:t}))),readings:e.flatMap(e=>[...e.date?.by===`reader`?[{model:e.model,seed:e.seed,written:e.date.written}]:[],...[e.course,e.status].filter(e=>e?.readAsEmpty).map(()=>({model:e.model,seed:e.seed,written:$a.written}))]),courseFailures:so(`course`).length,courseFailuresNoList:so(`course`,co).length,dates:lo().length,otherFormats:[...new Set(e.flatMap(e=>e.date?.reads&&e.date.reads!==`DD/MM/YYYY`?[e.date.reads]:[]))].map(uo)}})();function mo(e){let t=io.filter(t=>t.model===e),n=t.filter(e=>e.state===`read`);return{whole:n.filter(fo).length,of:n.length,cutOff:t.filter(e=>e.state===`cut off`).length}}var I={constraints:`The constraints property on Table Schema Fields can be used by consumers to list constraints for validating field values.`,primaryKey:`A primary key is a field or set of fields that uniquely identifies each row in the table.`,missingDefault:`means that empty strings will be converted to null before any other processing takes place.`,dependent:`This keyword specifies properties that are required if a specific other property is present.`,mcar:`If the probability of being missing is the same for all cases, then the data are said to be`,mcar2:`missing completely at random (MCAR).`,scale:`An example of MCAR is a weighing scale that ran out of batteries.`,onsDef:`Synthetic data are artificial data that do not refer to real individuals`,onsRisk:`When working with data, disclosure risk can never be fully eliminated,`,onsRisk2:`but synthetic data can offer a lower risk alternative, enabling greater data access.`,onsNotAll:`It should be expected that synthetic data will not accurately reflect all properties of the real data.`,onsSampled:`For example, randomly sampled rows from a dataset would represent real individuals and would not be considered synthetic.`,icoAnon:`You can consider data to be effectively anonymised if people are not (or are no longer) identifiable.`,icoHealth:`A health authority considers anonymising a dataset containing information derived from people’s medical records.`,icoEvenIf:`Even if they remove all identifying information, such as names and addresses,`,icoStill:`there may still be enough details about the people to potentially re-identify them.`,icoSimply:`Simply removing direct identifiers from a dataset is insufficient to ensure effective anonymisation.`,icoSingle:`Singling out means that you can single out the same person across records, or isolate the records`,icoSingle2:`that relate to a person from a dataset.`,icoIntruder:`A motivated intruder is someone who wishes to identify a person from the anonymous information`,icoIntruder2:`that is derived from their personal information.`,icoHomogeneity:`susceptible to certain types of inference attacks (eg homogeneity and background knowledge attacks).`,icoAttacker:`If an attacker knows that a person is within a certain group, they can discover other attributes`,icoAttacker2:`they did not know to link to that group (such as a health condition).`,cfrOnlyIf:`A covered entity may determine that health information is not individually identifiable health information only if:`,cfrGeo:`All geographic subdivisions smaller than a State,`,cfrZip:`except for the initial three digits of a zip code if,`,cfr20k:`contains more than 20,000 people`,cfrDates:`All elements of dates (except year)`,cfrKnowledge:`The covered entity does not have actual knowledge that the information could be used alone or in combination`,cfrKnowledge2:`with other information to identify an individual who is a subject of the information.`,arxQi:`Quasi-identifying attributes can in combination be used for re-identification attacks.`,arxSensitive:`Sensitive attributes encode properties with which individuals are not willing to be linked with.`,arxK:`A dataset is k-anonymous if each record cannot be distinguished from at least k-1 other records regarding the quasi-identifiers.`,arxAttr:`Attribute disclosure may be achieved even without linking an individual to a specific item in a dataset.`,nist1:`a technique to release person-specific data such that the ability to link to other information`,nist2:`using the quasi-identifier is limited.`,rocher1:`Using our model, we find that 99.98% of Americans would be correctly re-identified`,rocher2:`in any dataset using 15 demographic attributes.`},L=e=>e.length<2?e.join(``):e.slice(0,-1).join(`, `)+` and `+e[e.length-1];function ho(e){return[e.type===`date`?`date, `+(e.format??`YYYY-MM-DD`):e.type===`boolean`?(e.booleans??[`TRUE`,`FALSE`]).join(` or `):e.type,[e.required?`required`:e.requiredWhen?`required when ${e.requiredWhen.field} is ${e.requiredWhen.equals}`:`may be blank`,...e.pattern?[`fits `+e.pattern]:[],...e.allowed?[e.allowed.length>3?`one of ${e.allowed.length} titles`:`one of `+e.allowed.join(`, `)]:[],...e.min===void 0?[]:[`${e.min} to ${e.max}`]].join(`; `)]}var go=[...h.map(e=>[e.field,...ho(d.fields[e.field])]),[Ae.join(` + `),`the record key`,`unique together`]],_o=a(p,d),vo=a(_.output,he),yo=Oe(_o).byRule,bo=[[`type`,`The value is a number, a date or TRUE/FALSE as the field says`],[`required`,`The field is not blank`],[`required-when`,`Not blank when another field has a value`],[`allowed`,`The value is one of a list`],[`pattern`,`The value fits a mask`],[`min`,`Not below the minimum`],[`max`,`Not above the maximum`],[`unique`,`No two rows share the record key`]].map(([e,t])=>[e,t,String(yo[e]??0)]),R={failures:_o.failures.length,rows:_o.rows,rowsFailing:new Set(_o.failures.map(e=>e.index)).size,faults:Ee.length,silent:Ee.filter(e=>!e.rawFailures.length).map(e=>e.id),cleanFailures:vo.failures.length,cleanRows:vo.rows},xo=(e,t)=>_o.failures.find(n=>n.raw.includes(e)&&n.field===t),So=xo(28,`hours`),Co=xo(11,`member_id`),wo=xo(51,`completed_on`),To=se(p),Eo=h.map(e=>[e.field,String(To[e.field]),e.blank]),Do=e=>p.rows.filter(t=>t.cells[e]===``),z={all:Do(`completed_on`).length,complete:Do(`completed_on`).filter(e=>e.cells.status===`Complete`).map(e=>e.from),variants:Do(`completed_on`).filter(e=>e.cells.status!==`Complete`&&!te.includes(e.cells.status)).length},Oo=p.rows.filter(e=>/^(N\/A|-)$/.test(e.cells.score)).map(e=>({raw:e.from,value:e.cells.score})),ko=e=>Te.find(t=>t.fields.join(`+`)===e.join(`+`)),Ao=Te.map(e=>[e.fields.join(`, `),String(e.groups),String(e.k),`${e.singledOut.length} of ${g.rows.length}`]),jo=ko([`unit`]),Mo=ko([`gender`]),No=ko([`unit`,`gender`]),Po=Te[Te.length-1],Fo=He(g,[`unit`,`gender`],u),Io=Fo.singled[0],Lo=ce(g,[`unit`]).map(e=>({unit:e.values[0],n:e.rows.length})),Ro=Lo[0];ce(g,[`unit`]).every(e=>new Set(e.rows.map(e=>e.cells[u])).size>1);var zo=e=>Je(F.table,ot(F.menus,F.uniques,{...qa,...e}).schema,F.fixture),B={rows:F.fixture.length,invalid:F.fixture.filter(e=>e.expect===`invalid`).length,valid:F.fixture.filter(e=>e.expect===`valid`).length,hoursRequired:zo({hours:`required`}).verdicts.filter(e=>e.outcome===`false-alarm`).map(e=>e.raw),hoursAny:zo({hours:`number`}).verdicts.filter(e=>e.outcome===`missed`).map(e=>e.raw),memberUnique:zo({[Ze]:`member`}).verdicts.filter(e=>e.outcome===`false-alarm`).map(e=>e.raw),scoreNumber:zo({score:`number`}).verdicts.filter(e=>e.outcome===`missed`).map(e=>e.raw)},V=po,Bo=[`no`,`one`,`two`,`three`,`four`,`five`,`six`,`seven`,`eight`,`nine`,`ten`,`eleven`,`twelve`],Vo=e=>Bo[e]??String(e),Ho=e=>Vo(e).charAt(0).toUpperCase()+Vo(e).slice(1),Uo=e=>`${e.model} run ${e.seed}`,Wo=V.runs/Xa.length,Go=V.short.filter(e=>e.start),Ko=[...[...new Set(Go.map(e=>e.names.at(-1)))].map(e=>{let t=Go.filter(t=>t.names.at(-1)===e).length;return`${Ho(t)} run${t>1?`s`:``} stop${t>1?``:`s`} after ${e}.`}),...V.short.filter(e=>!e.start).map(e=>`${Uo(e)} gives ${e.given?Vo(e.given):`none`} of the ${Vo(c.length)} fields.`),...V.outOfOrder.map(e=>`${Uo(e)} gives the fields out of order.`),...V.repeatedFields.map(e=>`${Uo(e)} gives ${e.field} twice.`),...V.extraFields.map(e=>`${Uo(e)} adds a field the export does not have, ${e.field}.`),...V.repeatedKeys.map(e=>`${Uo(e)} gives ${e.key} twice for ${e.field}; the table shows the first.`)],qo=uo(l),Jo=V.otherFormats.map(e=>{let t=V.dateOther.filter(t=>t.reads===e.format),n=e.pass.filter(e=>e.fault),r=`${L(t.map(Uo))} write${t.length>1?``:`s`} the date ${e.format}${e.format===`YYYY-MM-DD`?`, the clean file's format`:``}.`,i=new Set(qo.pass.map(e=>e.value)),a=e.pass.filter(e=>!i.has(e.value));return e.pass.length-a.length===qo.pass.length&&a.length?`${r} Allowing ${Qa(e.format).length>1?`either`:`it`} also passes ${L(a.map(e=>e.value+(e.fault?`, planted fault ${e.fault}`:``)))}. Too loose.`:`${r} A schema with that format fails ${e.fail} of copy A's ${V.dates} dates`+(e.pass.length===1&&n.length===1?`; the one it passes, ${e.pass[0].value}, is planted fault ${n[0].fault}. Too tight, and loose where it matters.`:`. Too tight.`)}),Yo=e=>e.map((t,n)=>n&&e[n-1].model===t.model?`run ${t.seed}`:Uo(t)),Xo=[...new Set(V.unused.map(e=>JSON.stringify([e.course,e.status])))].map(e=>{let t=V.unused.filter(t=>JSON.stringify([t.course,t.status])===e);return{runs:t,values:[...t[0].course,...t[0].status],course:t[0].course.length>0}}),Zo=Xo.length?[`${(e=>e.length<2?e.join(``):e.slice(0,-1).join(`, `)+`, and `+e[e.length-1])(Xo.map(e=>`${L(Yo(e.runs))} allow${e.runs.length>1?``:`s`} ${L(e.values.map(e=>`"${e}"`))}`))}${Xo.length>1||Xo[0].values.length>1?`: ${Xo.some(e=>e.course)?`values`:`statuses`}`:`, a ${Xo[0].course?`value`:`status`}`} copy A never uses${Xo.some(e=>e.course)&&(Xo.length>1||Xo[0].values.length>1)?` in that field`:``}.`]:[],Qo=V.variants.filter((e,t)=>V.variants.findIndex(t=>t.model===e.model&&t.seed===e.seed)===t).map(e=>({...e,n:V.variants.filter(t=>t.model===e.model&&t.seed===e.seed).length})),$o=Yo(Qo),es=[...Ko,V.typeOff.length?`${L(V.typeOff.map(e=>`${Uo(e)} types ${e.field} as ${e.type}`))}.`:`Every field given has the type the course's dictionary gives it.`,V.courseWhole?`${Ho(V.courseWhole)} of the ${Vo(V.courseEntries)} runs with a course entry list all ${Vo(i.length)} titles.`:`No run lists the ${Vo(i.length)} course titles.`,...V.courseEmpty?[`${V.courseEmpty===V.courseEntries?`Every`:Ho(V.courseEmpty)} course entr${V.courseEmpty===1||V.courseEmpty===V.courseEntries?`y`:`ies`} allow${V.courseEmpty===1||V.courseEmpty===V.courseEntries?`s`:``} any value, and without the titles copy A's ${V.courseFailures} course failures against the raw schema become ${V.courseFailuresNoList||`none`}. Too loose.`]:[],...Jo,...V.dateOther.filter(e=>!e.reads).map(e=>`${Uo(e)} writes the date ${e.written}, a notation no reader has read yet.`),...Zo,Qo.length?`Copy A's variant spellings listed as allowed, faults documented as rules: ${L(Qo.map((e,t)=>`${Vo(e.n)} in ${$o[t]}`))}.`:`No run lists one of copy A's variant spellings as allowed.`,...V.cutOff?[`${Ho(V.cutOff)} run${V.cutOff>1?`s were`:` was`} cut off by the runtime and count${V.cutOff>1?``:`s`} nowhere.`]:[],...[...Za,$a].filter(e=>e.say&&V.readings.some(t=>t.written===e.written)).map(e=>e.say)].join(` `),ts=e=>He(g,e,u),ns=Object.fromEntries([`unit`,`grade`,`birth_year`,`gender`,`home_zip3`].map(e=>[e,ts([e])])),rs=Object.fromEntries([`grade`,`birth_year`,`gender`,`home_zip3`].map(e=>[e,ts([`unit`,e]).singled.length])),is=Fo.homogeneous.map(e=>`the ${e.rows.length} ${e.values[0]} members recorded ${e.values[1]} are ${e.rows.length===2?`both`:`all`} ${e.rows[0].cells[u]}`),as={id:`5.3`,week:5,title:`Data quality and privacy`,mlos:[`5.3`],question:`What does a model need from your data before it can help, and how do you get there without exposing anything?`,segments:[{id:`a`,title:`Rules a program can check`,minutes:7,blocks:[{t:`p`,text:`Unit 5.1 read the training export with its data dictionary, and unit 5.2 cleaned it. This unit asks two things of any file before a model or a person uses it: does it keep its own rules, and can it be shared without exposing anyone? ${ve}`},{t:`p`,text:`A dictionary says in words what a field holds: "Hours, from 0.5 to 12." A program cannot read that, so the rules are written again, in a form a program checks on every row, every time the file changes.`},{t:`def`,term:`Schema constraint`,text:`A rule about a field that a program checks on every value: its type, whether it may be blank, the values allowed, a minimum and a maximum, or a pattern. A unique rule is about a set of fields taken together.`},{t:`p`,text:`Frictionless Data's Table Schema, version 1, is one published standard for such rules: "${I.constraints}" Its constraints include required, unique, minimum, maximum, pattern and enum, the list of allowed values.`},{t:`table`,caption:`The export’s dictionary written as rules (the raw schema, built from the dictionary)`,head:[`Field`,`Type`,`Rule`],rows:go},{t:`p`,text:`The course writes its schemas in its own format, close to Table Schema: allowed for enum, min and max, a pattern as a mask in which # is a digit, and dates in the file's own format. The last row is the record key from unit 5.1; Table Schema calls such a set a primary key: "${I.primaryKey}"`},{t:`example`,title:`Worked: three rows, three failures`,blocks:[{t:`p`,text:`A failure names four things: the row, the field, the value and the rule. Raw row 28 gives hours "${So.value}", and the max rule reports it: ${So.detail}.`},{t:`p`,text:`Raw row 11 gives member_id "${Co.value}", one digit short, and the pattern rule reports it: ${Co.detail}.`},{t:`p`,text:`Raw row 51 is Complete and has no date, and the conditional rule reports it: ${wo.detail}. A rule that always allowed a blank date would miss it; one that never allowed it would also flag ${z.all-z.complete.length} allowed blank dates.`}]},{t:`table`,caption:`Copy A of the raw export against the raw schema: failures by rule (computed by the validator)`,head:[`Rule`,`What it checks`,`Failures`],rows:bo},{t:`p`,text:`Copy A fails in ${R.failures} places, in ${R.rowsFailing} of its ${R.rows} rows, and each failure is one of the faults planted in the export and listed in the course's key. The file the reference recipe of unit 5.2 cleans passes the clean schema, the same rules with dates written YYYY-MM-DD: ${R.cleanFailures} failures in ${R.cleanRows} rows.`},{t:`predict`,id:`p53-silent`,question:`Copy A has ${R.faults} planted faults. Does every one of them produce a failure against the raw schema?`,options:[`Yes: the schema holds every rule of the dictionary, so every fault breaks one.`,`No: ${R.silent.length} of the ${R.faults} break no rule the schema can check.`],answer:1,explain:`${L(R.silent)} produce none. ${R.silent[0]} is a blank the dictionary allows, ${R.silent[1]} a valid date that a month-first reader misreads, and ${R.silent[2]} and ${R.silent[3]} are records written two ways, so no two raw rows match. A schema checks what the file says, not what a reader does with it.`},{t:`p`,text:`Passing is a narrow claim: no rule written down is broken. A wrong value inside every range still passes, and the rules themselves can be wrong, too loose or too tight. The first close-up tests the rules on rows whose verdict is known in advance.`},{t:`quick`,id:`q53-letter`,question:`Raw row 54 gives the score as "8O", with a letter O for a zero. Which rule reports it?`,options:[`max: the score is above 100.`,`type: "8O" is not a number.`],answer:1,explain:`The type rule runs first, and "8O" is not a number, so no range applies. The report says: ${xo(54,`score`).detail}.`},{t:`p`,text:`Unit 5.1 set the types and the record key; what to do with a failing value is unit 5.2; the dictionary as a document a person reads is unit 5.4. Here it is rules a program checks.`}]},{id:`b`,title:`Blanks and conditional rules`,minutes:6,blocks:[{t:`p`,text:`A blank is the commonest thing a check meets and the hardest to read: "does not apply", "not yet" and "someone forgot" all look the same. The dictionary says, field by field, whether a blank is allowed and what it means.`},{t:`def`,term:`Missingness`,text:`Which values are blank, in which fields and rows, and why. A count of blanks says where; only the documentation, or the people who made the file, can say why.`},{t:`table`,caption:`Blank cells in copy A, field by field (computed), and what the dictionary says of a blank`,head:[`Field`,`Blanks`,`The dictionary says`],rows:Eo},{t:`p`,text:`Table Schema treats a blank as missing unless a file says otherwise: its default list of missing values "${I.missingDefault}" Its required rule then forbids the null. Raw row 40 has no member_id at all, and the required rule reports it.`},{t:`p`,text:`The third kind of blank is allowed only sometimes: a date may be blank until a course is Complete. JSON Schema (draft 2020-12, for JSON documents) has a keyword for a related case, dependentRequired: "`+I.dependent+`" A rule that depends on a value is written there with if and then; the course's format calls it requiredWhen.`},{t:`example`,title:`Worked: the blank dates`,blocks:[{t:`p`,text:`completed_on is blank in ${z.all} rows of copy A. In ${z.all-z.complete.length} of them the course is in progress or scheduled, and the dictionary allows the blank (${z.variants} of these write the status in a variant form, which the allowed rule reports on its own). In ${z.complete.length}, raw row ${L(z.complete)}, the status is Complete.`},{t:`p`,text:`A check that counts blank cells reports ${z.all} and cannot tell the one from the rest. The conditional rule reports raw row ${L(z.complete)} and nothing else.`}]},{t:`predict`,id:`p53-dates`,question:`A check counts ${z.all} blank dates in copy A. How many of them break a rule of the dictionary?`,options:[`All ${z.all}: a record needs a date.`,`${z.complete.length}: only a Complete record must have a date.`,`None: the dictionary allows a blank date.`],answer:1,explain:`The dictionary allows a blank date until a course is complete. Only raw row ${L(z.complete)} is Complete with no date, and the conditional rule is the one that sees it.`},{t:`p`,text:`Not every missing value is blank. Raw rows ${L(Oo.map(e=>e.raw))} write the score as ${[...new Set(Oo.map(e=>`"`+e.value+`"`))].join(` or `)}. A count of blank cells passes over them; the type rule reports each, because neither is a number. Table Schema can list such codes as missing values. The course leaves its list at the blank alone, so a code surfaces as a failure and a person decides what it meant.`},{t:`quick`,id:`q53-code`,question:`Raw row 24 gives the score as "N/A". What does a check that counts blank cells report for it?`,options:[`A blank score.`,`Nothing: "N/A" is not blank. The type rule reports it as not a number.`],answer:1,explain:`A count of blanks sees only empty cells. The type rule sees the code: ${xo(24,`score`).detail}.`},{t:`p`,text:`A blank can be allowed and still matter. Raw row 66, a Complete First Aid course, has no hours. The dictionary allows that, so the row is valid; a total of hours that leaves it out must say so. Unit 5.2 keeps the blank: First Aid is credited 2 hours in some records and 4 in others, so a number filled in would be invented.`},{t:`p`,text:`Why a value is missing matters as much as where. Van Buuren's book on missing data says: "${I.mcar} ${I.mcar2}" Its example: "${I.scale}" Blanks that follow from something about the record are another matter. A count cannot tell which kind the export holds; only the people who produce it can.`}]},{id:`c`,title:`Synthetic data and anonymized data`,minutes:6,blocks:[{t:`p`,text:`Every record this week is invented, and that choice has a name. The course did not take real records and delete the names; it wrote records for members who do not exist.`},{t:`def`,term:`Synthetic data`,text:`Artificial records that refer to no real person. They may be written by hand, as the course's are, or generated by a program from real data so that they keep some of its patterns.`},{t:`p`,text:`The UK Office for National Statistics defines them as data that "${I.onsDef}" For synthetic data generated from real data it adds: "${I.onsRisk} ${I.onsRisk2}" and "${I.onsNotAll}" It also draws the line this part needs: "${I.onsSampled}"`},{t:`def`,term:`Anonymization`,text:`Changing real records so that the people in them are no longer identifiable. Whether it has worked depends on the data and on what else is known about the people: a judgment, not a step that was done.`},{t:`p`,text:`The UK Information Commissioner's Office (ICO) puts the test this way: "${I.icoAnon}" Its guidance gives an example. "${I.icoHealth}" "${I.icoEvenIf} ${I.icoStill}" And plainly: "${I.icoSimply}"`},{t:`table`,caption:`Three kinds of data that name no one in a column`,head:[`Kind`,`Made from`,`Can a row lead to a real person?`],rows:[[`Synthetic`,`Nothing real, or a model of real data`,`Written by hand: no. Generated from real data: the risk is lower, not gone`],[`Anonymized`,`Real records, changed`,`Not if it worked; that depends on what else someone knows`],[`Pseudonymized`,`Real records, names replaced by codes`,`Yes: codes or other fields link back; the ICO calls it still personal data`]]},{t:`predict`,id:`p53-deleted`,question:`The roster, with its name and member_id columns deleted: is it anonymized?`,options:[`Yes: no row names anyone.`,`Not by that alone: unit, grade, birth year, gender and three ZIP digits stay.`],answer:1,explain:`Part d counts it: with all five fields kept, ${Po.singledOut.length} of the ${g.rows.length} members are alone in their group, so each row still points to one member.`},{t:`p`,text:`One United States rule lists what to remove. The HIPAA Privacy Rule, 45 CFR 164.514(b), says: "${I.cfrOnlyIf}" One route, (b)(1), is a determination by a person with statistical expertise. The other, (b)(2), removes eighteen kinds of identifier, (A) to (R). They include names; "${I.cfrGeo}" down to the ZIP code, "${I.cfrZip}" the area those digits form "${I.cfr20k}"; and "${I.cfrDates}" for dates such as a birth date. So a birth year may stay, except for anyone over 89. Gender is not on the list.`},{t:`p`,text:`The list is not the whole rule; it also requires that "${I.cfrKnowledge} ${I.cfrKnowledge2}" The roster's birth_year and home_zip3 are the forms the list lets stay, under its conditions. Part d shows what they do in a roster of ${g.rows.length}.`},{t:`quick`,id:`q53-year`,question:`Under 45 CFR 164.514(b)(2), which part of a 40-year-old member's birth date may stay in the data?`,options:[`None of it.`,`The year.`,`The month and the year.`],answer:1,explain:`Paragraph (C) removes all elements of dates "(except year)". The year may stay; month and day go. For anyone over 89 the year goes too.`},{t:`p`,text:`None of this is legal advice. The rule's text is about health information and covered entities; whether it, or any other rule, applies to a file you hold is a question for your organization's privacy office.`},{t:`p`,text:`Project 5 asks for a data dictionary and a validation report that hold no real personal data. Fixture rows written for the purpose meet that by construction; real rows with the names deleted do not.`}]},{id:`d`,title:`Re-identification`,minutes:7,blocks:[{t:`p`,text:`Part c said that deleting names is not enough. This part counts why, on the personnel roster: ${g.rows.length} members in ${Lo.length} units, one row each. Set the name and member_id aside, and five fields remain beside duty status, which can reveal leave or a medical limit.`},{t:`def`,term:`Quasi-identifier`,text:`A field that names no one by itself but that someone outside the data knows, so that together with others it can single a person out.`},{t:`p`,text:`The ARX documentation says: "${I.arxQi}" and "${I.arxSensitive}" Here the sensitive field is duty_status. Unit and grade count as quasi-identifiers on the course's own reasoning: grade is worn on the uniform and printed on every unit roster, and anyone in the building knows a member's unit.`},{t:`def`,term:`k-anonymity`,text:`A property of a release: every row shares its quasi-identifiers with at least k minus 1 other rows. The course computes k as the size of the smallest group of rows that share the released fields.`},{t:`p`,text:`ARX defines it: "${I.arxK}" NIST's glossary calls it "${I.nist1} ${I.nist2}"`},{t:`table`,caption:`The roster, released with some fields beside duty status: groups, k and members singled out (computed)`,head:[`Fields released`,`Groups`,`k`,`Singled out`],rows:Ao},{t:`example`,title:`Worked: unit, then gender, then both`,blocks:[{t:`p`,text:`Unit alone: the smallest unit, ${Ro.unit}, has ${Ro.n} members, so k is ${jo.k} and no one is alone. Gender alone: k is ${Mo.k}. Each field by itself hides every member.`},{t:`p`,text:`Both together: the ${Io.cells.unit} unit has one member recorded ${Io.cells.gender}. Anyone who knows that finds the row, and the row says "${Io.cells[u]}". k is ${No.k}, and ${No.singledOut.length} member is singled out.`}]},{t:`predict`,id:`p53-both`,question:`Unit alone singles out no one, and gender alone singles out no one. What does releasing both do?`,options:[`Still no one: each field alone hides everyone.`,`It singles out ${No.singledOut.length} member, and their duty status with them.`],answer:1,explain:`Fields combine. Unit splits the roster into ${jo.groups} groups and gender splits each again, and one of the pieces holds a single member.`},{t:`p`,text:`A group need not be alone to give something away. With unit and gender, ${L(is)}. Anyone who knows a member is in one of those groups learns their duty status. The ICO lists this among the limits of k-anonymity: it is "${I.icoHomogeneity}" "${I.icoAttacker} ${I.icoAttacker2}" ARX: "${I.arxAttr}"`},{t:`quick`,id:`q53-unit`,question:`A release keeps unit and duty status only. Whose duty status does it show?`,options:[`Everyone's, to anyone who knows their unit.`,`No one's from the release alone: every unit has members of more than one duty status.`],answer:1,explain:`Each unit has at least ${jo.k} members and more than one duty status among them, so knowing a member's unit narrows them to a group with mixed statuses.`},{t:`p`,text:`This is not a quirk of a small table. Rocher, Hendrickx and de Montjoye modeled how unique people are in a population, and estimated for the United States: "${I.rocher1} ${I.rocher2}" That is their estimate, from their model. The roster shows the mechanism in ${g.rows.length} rows: with all five fields, ${Po.singledOut.length} of ${g.rows.length} members are alone.`},{t:`p`,text:`The ICO frames the risk through a person: "${I.icoIntruder} ${I.icoIntruder2}" One of its signs of identifiability is singling out: "${I.icoSingle} ${I.icoSingle2}" A coworker who wants to know, and knows a member's unit and gender, needs no other file.`},{t:`callout`,tone:`limit`,title:`What this unit does not do`,text:[`A schema checks what the file says. It does not see a wrong value inside its range, a valid date a reader misreads, or a record written two ways: ${R.silent.length} of copy A's ${R.faults} faults draw no failure.`,`k and singled out count rows of one table. They do not model what else someone knows or a population; the estimate for the United States is Rocher and colleagues'.`,`Nothing here is legal advice. The unit says what 45 CFR 164.514 lists; whether a rule applies to your data is for your organization's privacy office.`,`Unit and grade as quasi-identifiers are the course's reasoning. Sweeney's papers were not read, and nothing here rests on them.`]}]},{id:`fixture`,title:`Checks that catch the fixture`,minutes:9,closeup:!0,blocks:[{t:`p`,text:`A schema can be wrong in two directions. Too loose, it passes a row that breaks the dictionary. Too tight, it flags a row the dictionary allows. Neither shows on a file you have never seen. A fixture shows both.`},{t:`def`,term:`Fixture`,text:`A small set of rows kept with the verdict each should get: some valid, some each breaking one rule on purpose. A schema passes the fixture when it catches every invalid row for its own fault and flags no valid row.`},{t:`p`,text:`This fixture is ${B.rows} raw rows of copy A: ${B.invalid} invalid, each breaking one rule of the dictionary on the fields the fixture keeps, and ${B.valid} valid. Valid means the dictionary allows every value. Raw row 66, a Complete course with no hours, is valid.`},{t:`p`,text:`Too loose: allow any number for hours, and raw row ${L(B.hoursAny)} gets through with 40 hours.`},{t:`p`,text:`Too tight: make hours required, and raw rows ${L(B.hoursRequired)} are flagged, though the dictionary allows each blank.`},{t:`p`,text:`A schema written from the data can be wrong both ways. ${Ho(Xa.length)} language models, ${L(Xa)}, were given copy A with no dictionary and asked to write one in JSON, ${Vo(Wo)} runs each. Each reply is compared with the course's dictionary: fields and order, types, date format, allowed courses and statuses.`},{t:`table`,caption:`The recorded dictionaries against the course’s, with each list and format as the reply writes it`,head:[`Model`,`Run`,`Fields`,`completed_on written`,`Allowed courses`,`Allowed statuses`],rows:oo},{t:`p`,text:es},{t:`predict`,id:`p53-member`,question:`You make member_id unique, so that no member appears twice. What does the fixture show?`,options:[`Raw rows 25 and 26 are caught, and nothing else changes.`,`Valid rows are flagged: ${B.memberUnique.length} of them, because a member takes more than one course.`],answer:1,explain:`Raw rows ${L(B.memberUnique)} are valid and share a member with another row. One record is one completion of a course by a member, so the key is member_id, course and completed_on together.`},{t:`quick`,id:`q53-score`,question:`Score is set to "Any number, may be blank". Which fixture row gets through?`,options:[`Raw row 54, score "8O".`,`Raw row 41, score "830".`],answer:1,explain:`"8O" is not a number, so even that loose rule reports it. "830" is a number; only the maximum of 100 catches it, so raw row ${L(B.scoreNumber)} is missed.`},{t:`experiment`,id:`schema-bench`}]},{id:`release`,title:`What a release gives away`,minutes:6,closeup:!0,blocks:[{t:`p`,text:`A commander wants to know how many members of each unit are away. The roster can answer that with names and ids removed. The question is which other fields may go with it.`},{t:`def`,term:`Singled out`,text:`A row is singled out by a release when no other row shares its released fields. Anyone who knows those fields of the member finds the row, and every value in it.`},{t:`p`,text:`Each field alone: unit gives k = ${ns.unit.k}, gender k = ${ns.gender.k}, home_zip3 k = ${ns.home_zip3.k}. Grade alone singles out ${ns.grade.singled.length} members and birth year alone ${ns.birth_year.singled.length}, so neither is safe even by itself.`},{t:`predict`,id:`p53-beside`,question:`Unit is in the release. Which one field added beside it singles out the fewest members?`,options:[`grade`,`gender`,`home_zip3`],answer:1,explain:`Beside unit, gender singles out ${rs.gender}, home_zip3 ${rs.home_zip3}, grade ${rs.grade} and birth year ${rs.birth_year}. Fewest is not none.`},{t:`p`,text:`Even a release that singles out no one can reveal a value, when everyone in a group shares it. The bench marks such groups too.`},{t:`quick`,id:`q53-group`,question:`A release singles out no one. Can it still show someone's duty status?`,options:[`No: every group has at least two members.`,`Yes: when everyone in a group has the same duty status.`],answer:1,explain:`Knowing that a member is in the group is then enough. Part d found two such groups with unit and gender.`},{t:`experiment`,id:`release-bench`}]}],check:[{q:`Raw row 51 is Complete and has no completed_on. Which rule reports it?`,options:[`required: completed_on may never be blank.`,`required when: completed_on is required when status is Complete.`,`type: a blank is not a date.`],answer:1,why:[`The dictionary allows a blank date while a course is not complete, so a plain required rule would flag the ten blank dates it allows.`,`Right: the rule depends on the status.`,`A blank is checked as missing first; the type rule checks only values that are there.`]},{q:`A schema catches every invalid fixture row and flags no valid one. What does that show?`,options:[`That a file which passes it is correct.`,`That its rules match the dictionary on those rows.`],answer:1,why:[`A file can pass and hold a wrong value inside every range.`,`Right: the fixture tests the rules, not the data.`]},{q:`Which of these is synthetic data?`,options:[`Real training records with the names deleted.`,`Records written for members who do not exist.`,`Real records with names replaced by codes.`],answer:1,why:[`Those rows are real people; deleting names does not change that.`,`Right: no row refers to a real person.`,`That is pseudonymized data, still personal data.`]},{q:`In the roster, unit alone gives k = ${jo.k} and gender alone k = ${Mo.k}. What is k with both?`,options:[String(jo.k),String(No.k),String(Mo.k)],answer:1,why:[`Combining fields can only split groups, never grow them.`,`Right: one member is alone in their group.`,`Combining fields can only split groups, never grow them.`]},{q:`Under 45 CFR 164.514(b)(2), may the first three digits of a ZIP code stay?`,options:[`Never.`,`Yes, where the area those digits form holds more than 20,000 people.`,`Always.`],answer:1,why:[`The rule makes an exception for them.`,`Right: the exception has that condition, from census data.`,`Only under the condition the rule states.`]}],terms:[{term:`Schema constraint`,def:`A rule about a field that a program checks on every value: type, blank or not, allowed values, range, pattern; or a unique rule on a set of fields.`},{term:`Missingness`,def:`Which values are blank, where, and why; a count of blanks gives only where.`},{term:`Fixture`,def:`Rows kept with the verdict each should get, used to test that a set of checks catches what it should and nothing else.`},{term:`Synthetic data`,def:`Artificial records that refer to no real person.`},{term:`Anonymization`,def:`Changing real records so that no one in them can be identified; whether it worked depends on what else someone knows.`},{term:`Quasi-identifier`,def:`A field that names no one alone but, known to someone outside the data, can single a person out with others.`},{term:`k-anonymity`,def:`Every row shares its quasi-identifiers with at least k minus 1 others; k is the smallest group.`},{term:`Singled out`,def:`Alone in its group for the fields released, so anyone who knows those fields finds the row.`}],feeds:`Project 5: schema.json is written as these rules and checked with checkSchema; validation_report.json lists each failure by row, field, value and rule; the fixture rows and the data dictionary hold no real personal data.`},os=Oe(_o).byRule,ss=e=>String(e??0),cs=Object.keys(d.fields).length+(d.unique?.length??0),ls=[{id:`dict`,kind:`doc`,at:[-3.8,-.95],label:`Dictionary`,hue:`sand`},{id:`schema`,kind:`block`,at:[-1.9,-.95],label:`Schema`,icon:`rule`,hue:`violet`},{id:`rows`,kind:`store`,at:[-1.9,.95],label:`Copy A`,icon:`database`,hue:`sage`},{id:`val`,kind:`block`,at:[0,-.95],label:`Validator`,icon:`check`,hue:`blue`},{id:`report`,kind:`doc`,at:[1.9,-.95],label:`Report`,hue:`orange`},{id:`clean`,kind:`store`,at:[0,.95],label:`Cleaned file`,icon:`database`,hue:`gold`}],us=[{id:`d-s`,from:`dict`,to:`schema`},{id:`s-v`,from:`schema`,to:`val`},{id:`r-v`,from:`rows`,to:`val`,straight:!0},{id:`c-v`,from:`clean`,to:`val`},{id:`v-r`,from:`val`,to:`report`}],ds=(e,t)=>{let n=xo(e,t);return`${n.value||`(blank)`}: ${n.rule}`},fs={lecture:`5.3`,segment:`a`,subtitle:`The data dictionary written again as rules a program checks on every row, and run on copy A of the raw export.`,hud:[{id:`rules`,label:`Rules`,icon:`rule`},{id:`failures`,label:`Failures`,icon:`flag`},{id:`rows`,label:`Rows failing`,icon:`list`}],legend:[{kind:`data`,label:`Rows of the export`},{kind:`ask`,label:`A rule`},{kind:`bad`,label:`A failure`}],goals:[{text:`Say what a schema constraint is`,step:2},{text:`Read a failure: row, field, value, rule`,step:6},{text:`Count the raw export’s failures by rule`,step:7},{text:`Say what passing a schema does not show`,step:10}],ents:ls,links:us,steps:[{label:`Two asks`,chapter:`problem`,title:`Does a file keep its rules, and can it be shared?`,from:`Unit 5.1 read the training export`,changed:[`+ The dictionary and copy A`],stage:{add:[`dict`,`rows`],pills:[{at:`rows`,text:`fictional`,side:`s`,tone:`warn`}],hud:{rules:`in words`,failures:`not yet`,rows:`not yet`}}},{label:`Rule`,chapter:`idea`,title:`A constraint is a rule checked on every value`,from:`Schema constraint`,changed:[`+ The schema`],stage:{add:[`schema`,`d-s`],flows:[{on:`d-s`,kind:`ask`}]}},{label:`Standard`,chapter:`idea`,title:`Table Schema names the kinds of constraint`,from:`Frictionless Data`,stage:{panel:{title:`Kinds of constraint`,rows:[{label:`required`,value:`not blank`},{label:`enum`,value:`one of a list`},{label:`minimum, maximum`,value:`a range`},{label:`pattern`,value:`a shape`},{label:`unique`,value:`no two rows alike`}]}}},{label:`Schema`,chapter:`technique`,title:`The export’s dictionary, written as rules`,from:`The export’s dictionary written as rules`,stage:{hud:{rules:String(cs)},panel:{title:`Some of the raw schema`,rows:[{label:`member_id`,value:`required, fits `+d.fields.member_id.pattern},{label:`hours`,value:`${d.fields.hours.min} to ${d.fields.hours.max}, may be blank`},{label:`completed_on`,value:`required when Complete`},{label:`status`,value:`one of ${d.fields.status.allowed.length}`},{label:`Record key`,value:Ae.length+` fields, unique`}]}}},{label:`Format`,chapter:`technique`,title:`The course’s own format, close to Table Schema`,from:`The course writes its schemas`,stage:{panel:null}},{label:`Failures`,chapter:`technique`,title:`A failure names the row, the field, the value and the rule`,from:`Worked: three rows, three failures`,changed:[`+ The validator and its report`],stage:{add:[`val`,`report`,`s-v`,`r-v`,`v-r`],flows:[{on:`s-v`,kind:`ask`},{on:`r-v`,kind:`data`},{on:`v-r`,kind:`bad`}],panel:{title:`Three failures`,rows:[{label:`Row 28, hours`,value:ds(28,`hours`),tone:`bad`},{label:`Row 11, member_id`,value:ds(11,`member_id`),tone:`bad`},{label:`Row 51, completed_on`,value:ds(51,`completed_on`),tone:`bad`}]}}},{label:`By rule`,chapter:`insight`,title:`Copy A against its own schema, rule by rule`,from:`Copy A of the raw export against`,stage:{hud:{failures:[String(R.failures),`bad`],rows:`${R.rowsFailing} of ${R.rows}`},panel:{title:`Failures by rule`,rows:[`allowed`,`type`,`pattern`,`unique`,`required`,`max`,`required-when`,`min`].map(e=>({label:e,value:ss(os[e]),tone:os[e]?`bad`:void 0}))}}},{label:`Cleaned`,chapter:`solution`,title:`Every failure is a planted fault; the cleaned file passes`,from:`Copy A fails in`,changed:[`+ The cleaned file`],stage:{add:[`clean`,`c-v`],flows:[{on:`c-v`,kind:`data`}],panel:{title:`Failures`,rows:[{label:`Copy A, raw schema`,value:String(R.failures),tone:`bad`},{label:`Cleaned, clean schema`,value:String(R.cleanFailures),tone:`ok`}]}}},{label:`Predict`,chapter:`try`,title:`Does every planted fault produce a failure?`,from:`#p53-silent`,stage:{panel:null}},{label:`Narrow`,chapter:`insight`,title:`Passing means no written rule is broken, nothing more`,from:`Passing is a narrow claim`,stage:{pills:[{at:`report`,text:`${R.silent.length} faults draw no failure`,side:`n`,tone:`warn`}]}},{label:`Quick`,chapter:`try`,title:`A letter O where a zero should be`,from:`#q53-letter`,stage:{}},{label:`Borders`,chapter:`recap`,title:`What units 5.1, 5.2 and 5.4 do instead`,from:`Unit 5.1 set the types`,stage:{}}]},ps={lecture:`5.3`,segment:`b`,subtitle:`Three kinds of blank: allowed, not allowed, and allowed only sometimes. A count of blanks finds where they are; only rules say which break.`,hud:[{id:`blanks`,label:`Blank dates`,icon:`calculator`},{id:`breaks`,label:`Break a rule`,icon:`flag`},{id:`codes`,label:`Score codes`,icon:`eye`}],legend:[{kind:`data`,label:`Rows of the export`},{kind:`bad`,label:`A failure`}],goals:[{text:`Say what missingness covers`,step:2},{text:`Tell an allowed blank from a failing one`,step:4},{text:`Write a rule that depends on another field`,step:5},{text:`See what a blank count misses`,step:8}],ents:[{id:`rows`,kind:`store`,at:[-3.8,-.95],label:`Copy A`,icon:`database`,hue:`sage`},{id:`dict`,kind:`doc`,at:[-3.8,.95],label:`Dictionary`,hue:`sand`},{id:`count`,kind:`block`,at:[-1.9,-.95],label:`Blank count`,icon:`calculator`,hue:`slate`},{id:`rule`,kind:`block`,at:[-1.9,.95],label:`Rules`,icon:`rule`,hue:`violet`},{id:`report`,kind:`doc`,at:[0,-.95],label:`Report`,hue:`orange`}],links:[{id:`r-c`,from:`rows`,to:`count`},{id:`d-u`,from:`dict`,to:`rule`},{id:`r-u`,from:`rows`,to:`rule`,straight:!0},{id:`c-p`,from:`count`,to:`report`},{id:`u-p`,from:`rule`,to:`report`}],steps:[{label:`Blanks`,chapter:`problem`,title:`Three different blanks look the same`,from:`A blank is the commonest`,changed:[`+ Copy A and its dictionary`],stage:{add:[`rows`,`dict`],hud:{blanks:`not yet`,breaks:`not yet`,codes:`not yet`}}},{label:`Missing`,chapter:`idea`,title:`Missingness: where values are blank, and why`,from:`Missingness`,stage:{}},{label:`Counts`,chapter:`technique`,title:`Blank cells, field by field`,from:`Blank cells in copy A`,changed:[`+ A blank count`],stage:{add:[`count`,`r-c`],flows:[{on:`r-c`,kind:`data`}],panel:{title:`Blank cells in copy A`,rows:[`score`,`hours`,`completed_on`,`member_id`,`name`].map(e=>({label:e,value:String(To[e])}))}}},{label:`Required`,chapter:`idea`,title:`A required field may not be blank`,from:`Table Schema treats a blank`,changed:[`+ The rules`],stage:{add:[`rule`,`d-u`,`r-u`],flows:[{on:`d-u`,kind:`ask`}],pills:[{at:`rows`,text:`row 40: no member_id`,side:`n`,tone:`bad`}],panel:null}},{label:`When`,chapter:`idea`,title:`Required when another field has a value`,from:`The third kind of blank`,stage:{pills:[{at:`rule`,text:`date required when Complete`,side:`s`}]}},{label:`Dates`,chapter:`technique`,title:`Eleven blank dates, one failure`,from:`Worked: the blank dates`,changed:[`+ The report`],stage:{add:[`report`,`c-p`,`u-p`],flows:[{on:`c-p`,kind:`data`},{on:`u-p`,kind:`bad`}],hud:{blanks:String(z.all),breaks:[String(z.complete.length),`bad`]},panel:{title:`Blank dates, by status`,rows:[{label:`Not complete`,value:String(z.all-z.complete.length),tone:`ok`},{label:`Complete`,value:String(z.complete.length),tone:`bad`}]}}},{label:`Predict`,chapter:`try`,title:`How many blank dates break a rule?`,from:`#p53-dates`,stage:{panel:null}},{label:`Codes`,chapter:`insight`,title:`A code is not a blank, and a count passes over it`,from:`Not every missing value is blank`,stage:{hud:{codes:String(Oo.length)},pills:[{at:`count`,text:`sees no code`,side:`n`,tone:`warn`}]}},{label:`Quick`,chapter:`try`,title:`What a blank count reports for N/A`,from:`#q53-code`,stage:{}},{label:`Allowed`,chapter:`insight`,title:`An allowed blank still matters to a total`,from:`A blank can be allowed`,stage:{pills:[{at:`rows`,text:`row 66: no hours, valid`,side:`n`}]}},{label:`Why`,chapter:`recap`,title:`Why a value is missing is the people’s to say`,from:`Why a value is missing`,stage:{}}]},ms={lecture:`5.3`,segment:`c`,subtitle:`Invented records, real records changed, and real records with codes for names: three kinds of data, and what one rule lists to remove.`,hud:[{id:`kind`,label:`Data`,icon:`database`},{id:`real`,label:`Real people in it`,icon:`user`},{id:`rule`,label:`Rule quoted`,icon:`book`}],legend:[{kind:`data`,label:`Records`},{kind:`bad`,label:`A link back to a person`}],goals:[{text:`Say what synthetic data is`,step:2},{text:`Say why deleting names is not anonymizing`,step:5},{text:`Tell synthetic, anonymized and pseudonymized apart`,step:6},{text:`Say what 45 CFR 164.514(b)(2) lists, and what not`,step:8}],ents:[{id:`synth`,kind:`doc`,at:[-1.9,.95],label:`Synthetic`,icon:`sparkles`,hue:`gold`},{id:`people`,kind:`people`,at:[-3.8,-.95],label:`Real people`,hue:`rose`},{id:`records`,kind:`store`,at:[-1.9,-.95],label:`Real records`,icon:`database`,hue:`sage`},{id:`anon`,kind:`block`,at:[0,-.95],label:`Anonymized`,icon:`filter`,hue:`blue`},{id:`pseudo`,kind:`block`,at:[0,.95],label:`Pseudonyms`,icon:`key`,hue:`violet`},{id:`release`,kind:`doc`,at:[1.9,-.95],label:`Release`,hue:`orange`}],links:[{id:`p-r`,from:`people`,to:`records`},{id:`r-a`,from:`records`,to:`anon`},{id:`r-p`,from:`records`,to:`pseudo`,straight:!0},{id:`a-x`,from:`anon`,to:`release`}],steps:[{label:`Invented`,chapter:`problem`,title:`This week’s records are written, not collected`,from:`Every record this week`,changed:[`+ Synthetic records`],stage:{add:[`synth`],pills:[{at:`synth`,text:`fictional`,side:`n`,tone:`warn`}],hud:{kind:`synthetic`,real:`none`,rule:`none yet`}}},{label:`Synthetic`,chapter:`idea`,title:`Synthetic data refers to no real person`,from:`Synthetic data`,stage:{}},{label:`ONS`,chapter:`idea`,title:`Generated from real data, the risk is lower, not gone`,from:`The UK Office for National Statistics`,stage:{}},{label:`Anonymize`,chapter:`idea`,title:`Anonymization changes real records`,from:`Anonymization`,changed:[`+ Real people, their records, a changed copy`],stage:{add:[`people`,`records`,`anon`,`p-r`,`r-a`],flows:[{on:`p-r`,kind:`data`},{on:`r-a`,kind:`data`}],hud:{kind:`anonymized`,real:`yes, changed`}}},{label:`ICO`,chapter:`insight`,title:`Removing names leaves enough to re-identify`,from:`The UK Information Commissioner`,stage:{add:[`release`,`a-x`],flows:[{on:`a-x`,kind:`bad`,reverse:!0}],pills:[{at:`release`,text:`names gone, details stay`,side:`s`,tone:`bad`}]}},{label:`Three`,chapter:`technique`,title:`Synthetic, anonymized, pseudonymized`,from:`Three kinds of data`,changed:[`+ Pseudonymized records`],stage:{add:[`pseudo`,`r-p`],flows:[{on:`r-p`,kind:`data`}],panel:{title:`Can a row lead to a person?`,rows:[{label:`Synthetic, by hand`,value:`no`,tone:`ok`},{label:`Anonymized`,value:`not if it worked`},{label:`Pseudonymized`,value:`yes`,tone:`bad`}]}}},{label:`Predict`,chapter:`try`,title:`The roster without names: anonymized?`,from:`#p53-deleted`,stage:{panel:null}},{label:`HIPAA`,chapter:`technique`,title:`What 45 CFR 164.514(b)(2) lists, and what it leaves`,from:`One United States rule`,stage:{hud:{rule:`45 CFR 164.514`},panel:{title:`Paragraph (b)(2), on four fields`,rows:[{label:`Names`,value:`removed`},{label:`Birth date`,value:`the year stays`},{label:`ZIP code`,value:`first 3 digits`},{label:`Gender`,value:`not on the list`}],note:`The 3 ZIP digits stay only where their area holds more than 20,000 people; the birth year, only to age 89.`}}},{label:`Knowledge`,chapter:`insight`,title:`The rule also asks what the holder knows`,from:`The list is not the whole rule`,stage:{}},{label:`Quick`,chapter:`try`,title:`Which part of a birth date may stay?`,from:`#q53-year`,stage:{}},{label:`No advice`,chapter:`recap`,title:`Not legal advice: ask your privacy office`,from:`None of this is legal advice`,stage:{panel:null}},{label:`Project 5`,chapter:`solution`,title:`Project 5: fixtures written, not copied`,from:`Project 5 asks for a data dictionary`,stage:{set:{synth:{state:`active`}}}}]},hs=[{id:`roster`,kind:`store`,at:[-3.8,-.95],label:`Roster`,icon:`database`,hue:`sage`},{id:`release`,kind:`doc`,at:[-1.9,-.95],label:`Release`,hue:`orange`},{id:`groups`,kind:`block`,at:[-1.9,.95],label:`Groups`,icon:`filter`,hue:`violet`},{id:`coworker`,kind:`person`,at:[0,-.95],label:`Coworker`,hue:`blue`},{id:`row`,kind:`doc`,at:[1.9,-.95],label:`One row`,hue:`rose`}],gs=[{id:`r-x`,from:`roster`,to:`release`},{id:`x-g`,from:`release`,to:`groups`},{id:`x-c`,from:`release`,to:`coworker`},{id:`c-w`,from:`coworker`,to:`row`}],_s={"unit, gender":`unit + gender`,"unit, grade":`unit + grade`,"birth_year, gender, home_zip3":`year, gender, ZIP3`,"unit, grade, birth_year, gender, home_zip3":`all five`},vs=Fo.singled[0],ys=[fs,ps,ms,{lecture:`5.3`,segment:`d`,subtitle:`The roster without names: fields that hide everyone one at a time single members out together, and a group can give away a value too.`,hud:[{id:`fields`,label:`Fields released`,icon:`list`},{id:`k`,label:`k`,icon:`scale`},{id:`out`,label:`Singled out`,icon:`user`}],legend:[{kind:`data`,label:`Rows released`},{kind:`bad`,label:`A member found`}],goals:[{text:`Say what a quasi-identifier is`,step:2},{text:`Compute k for a release`,step:5},{text:`See two harmless-looking fields single someone out`,step:6},{text:`Say what a group reveals without anyone alone`,step:8}],ents:hs,links:gs,steps:[{label:`Roster`,chapter:`problem`,title:`A roster of 32, names set aside`,from:`Part c said that deleting names`,changed:[`+ The roster and a release`],stage:{add:[`roster`,`release`,`r-x`],flows:[{on:`r-x`,kind:`data`}],pills:[{at:`roster`,text:`fictional`,side:`n`,tone:`warn`}],hud:{fields:`not yet`,k:`not yet`,out:`not yet`}}},{label:`Quasi-ID`,chapter:`idea`,title:`A quasi-identifier is a field someone else knows`,from:`Quasi-identifier`,stage:{}},{label:`Sensitive`,chapter:`idea`,title:`Duty status is the sensitive field`,from:`The ARX documentation says`,stage:{pills:[{at:`release`,text:u,side:`n`}]}},{label:`k`,chapter:`idea`,title:`k is the size of the smallest group`,from:`k-anonymity`,changed:[`+ Groups of rows that share the fields`],stage:{add:[`groups`,`x-g`],flows:[{on:`x-g`,kind:`data`}]}},{label:`Table`,chapter:`technique`,title:`Six releases, counted`,from:`The roster, released with some fields`,stage:{hud:{fields:`unit`,k:String(jo.k),out:String(jo.singledOut.length)},panel:{title:`Singled out, of 32`,rows:Ao.map(e=>({label:_s[e[0]]??e[0],value:e[3].split(` `)[0],tone:e[3].startsWith(`0 `)?`ok`:`bad`}))}}},{label:`Both`,chapter:`technique`,title:`Unit and gender together find one member`,from:`Worked: unit, then gender`,changed:[`+ A coworker who knows both`],stage:{add:[`coworker`,`row`,`x-c`,`c-w`],flows:[{on:`x-c`,kind:`data`},{on:`c-w`,kind:`bad`}],hud:{fields:`unit, gender`,k:[String(No.k),`bad`],out:[String(No.singledOut.length),`bad`]},pills:[{at:`row`,text:`${vs.cells.unit}, ${vs.cells.gender}: ${vs.cells[u]}`,side:`s`,tone:`bad`}],panel:null}},{label:`Predict`,chapter:`try`,title:`Two harmless-looking fields together`,from:`#p53-both`,stage:{}},{label:`Groups`,chapter:`insight`,title:`A group whose members share a value gives it away`,from:`A group need not be alone`,stage:{panel:{title:`Groups of one duty status`,rows:Fo.homogeneous.map(e=>({label:e.values.join(`, `),value:`${e.rows.length}, all ${e.rows[0].cells[u]}`,tone:`warn`}))}}},{label:`Quick`,chapter:`try`,title:`Unit and duty status only`,from:`#q53-unit`,stage:{panel:null}},{label:`Rocher`,chapter:`insight`,title:`Not a quirk of a small table`,from:`This is not a quirk`,stage:{hud:{fields:`all five`,k:String(Po.k),out:[`${Po.singledOut.length} of ${g.rows.length}`,`bad`]}}},{label:`Intruder`,chapter:`insight`,title:`A coworker who wants to know needs no other file`,from:`The ICO frames the risk`,stage:{set:{coworker:{state:`hot`}}}},{label:`Limits`,chapter:`recap`,title:`What this unit does not do`,from:`What this unit does not do`,stage:{}}]}],bs=e=>Je(F.table,ot(F.menus,F.uniques,{...qa,...e}).schema,F.fixture),xs=bs({hours:`number`}),Ss=bs({hours:`required`}),Cs=bs({}),ws=e=>`${e.caught} of ${e.invalid}`,Ts=e=>`${e.falseAlarms} of ${e.valid}`,Es=[{lecture:`5.3`,segment:`fixture`,subtitle:`Rows kept with the verdict each should get show a schema that is too loose and one that is too tight. Then you write the rules.`,hud:[{id:`caught`,label:`Invalid caught`,icon:`check`},{id:`alarms`,label:`Valid flagged`,icon:`flag`}],legend:[{kind:`data`,label:`Fixture rows`},{kind:`ask`,label:`Rules`},{kind:`bad`,label:`A wrong verdict`}],goals:[{text:`Say what a fixture is for`,step:2},{text:`Spot a rule that is too loose`,step:4},{text:`Spot a rule that is too tight`,step:5},{text:`Say what a schema from the data gets wrong`,step:6},{text:`Write rules that pass the fixture`,step:9}],ents:[{id:`dict`,kind:`doc`,at:[-3.8,-.95],label:`Dictionary`,hue:`sand`},{id:`schema`,kind:`block`,at:[-1.9,-.95],label:`Your schema`,icon:`rule`,hue:`violet`},{id:`fixture`,kind:`store`,at:[-1.9,.95],label:`Fixture`,icon:`database`,hue:`gold`},{id:`val`,kind:`block`,at:[0,-.95],label:`Validator`,icon:`check`,hue:`blue`},{id:`report`,kind:`doc`,at:[1.9,-.95],label:`Report`,hue:`orange`}],links:[{id:`d-s`,from:`dict`,to:`schema`},{id:`s-v`,from:`schema`,to:`val`},{id:`f-v`,from:`fixture`,to:`val`},{id:`v-r`,from:`val`,to:`report`}],steps:[{label:`Two ways`,chapter:`problem`,title:`Too loose passes bad rows; too tight flags good ones`,from:`A schema can be wrong in two directions`,changed:[`+ The dictionary and a schema`],stage:{add:[`dict`,`schema`,`d-s`],flows:[{on:`d-s`,kind:`ask`}],hud:{caught:`not yet`,alarms:`not yet`}}},{label:`Fixture`,chapter:`idea`,title:`A fixture keeps each row with the verdict it should get`,from:`Fixture`,changed:[`+ The fixture`],stage:{add:[`fixture`],pills:[{at:`fixture`,text:`fictional rows`,side:`s`,tone:`warn`}]}},{label:`Rows`,chapter:`technique`,title:`Invalid rows break one rule each; valid rows break none`,from:`This fixture is`,stage:{panel:{title:`The fixture`,rows:[{label:`Rows`,value:String(B.rows)},{label:`Invalid, one fault each`,value:String(B.invalid),tone:`bad`},{label:`Valid`,value:String(B.valid),tone:`ok`}]}}},{label:`Loose`,chapter:`insight`,title:`Any number for hours lets 40 hours through`,from:`Too loose`,changed:[`+ The validator and its report`],stage:{add:[`val`,`report`,`s-v`,`f-v`,`v-r`],flows:[{on:`s-v`,kind:`ask`},{on:`f-v`,kind:`data`},{on:`v-r`,kind:`bad`}],hud:{caught:[ws(xs),`warn`],alarms:Ts(xs)},pills:[{at:`report`,text:`row ${xs.verdicts.filter(e=>e.outcome===`missed`).map(e=>e.raw).join(`, `)} missed`,side:`n`,tone:`bad`}],panel:null}},{label:`Tight`,chapter:`insight`,title:`Required hours flags valid rows`,from:`Too tight`,stage:{hud:{caught:ws(Ss),alarms:[Ts(Ss),`bad`]},pills:[{at:`report`,text:`rows ${Ss.verdicts.filter(e=>e.outcome===`false-alarm`).map(e=>e.raw).join(`, `)} flagged`,side:`n`,tone:`bad`}]}},{label:`Recorded`,chapter:`insight`,title:`Dictionaries written by models from the data alone`,from:`A schema written from the data`,stage:{panel:{title:`Recorded dictionaries`,rows:[...Xa.map(e=>{let t=mo(e);return{label:`${e}, all ${c.length} fields`,value:`${t.whole} of ${t.of}${t.cutOff?`, ${t.cutOff} cut off`:``}`}}),{label:`Course titles listed`,value:`${po.courseWhole} of ${po.courseEntries}`,tone:po.courseWhole<po.courseEntries?`bad`:`ok`},{label:`Date as ${l}`,value:`${po.dateSame} of ${po.dateEntries}`,tone:po.dateSame<po.dateEntries?`warn`:`ok`},{label:`Variants listed as allowed`,value:String(po.variants.length)}]}}},{label:`Predict`,chapter:`try`,title:`A unique member_id`,from:`#p53-member`,stage:{panel:null}},{label:`Quick`,chapter:`try`,title:`A loose rule for the score`,from:`#q53-score`,stage:{}},{label:`Bench`,chapter:`try`,title:`Write the checks for the fixture`,from:`#schema-bench`,stage:{hud:{caught:[ws(Cs),`ok`],alarms:[Ts(Cs),`ok`]}}}]},{lecture:`5.3`,segment:`release`,subtitle:`A count per unit for a commander, from a roster with names removed: which other fields can go with it before someone stands alone?`,hud:[{id:`fields`,label:`Fields released`,icon:`list`},{id:`out`,label:`Singled out`,icon:`user`}],legend:[{kind:`data`,label:`Rows released`},{kind:`bad`,label:`A member found`}],goals:[{text:`Say what singling out means`,step:2},{text:`Check each field alone`,step:3},{text:`See a group give away a value`,step:5},{text:`Release a count that singles out no one`,step:7}],ents:[{id:`roster`,kind:`store`,at:[-3.8,-.95],label:`Roster`,icon:`database`,hue:`sage`},{id:`release`,kind:`doc`,at:[-1.9,-.95],label:`Release`,hue:`orange`},{id:`commander`,kind:`person`,at:[0,-.95],label:`Commander`,hue:`blue`},{id:`groups`,kind:`block`,at:[-1.9,.95],label:`Groups`,icon:`filter`,hue:`violet`}],links:[{id:`r-x`,from:`roster`,to:`release`},{id:`x-c`,from:`release`,to:`commander`},{id:`x-g`,from:`release`,to:`groups`}],steps:[{label:`Ask`,chapter:`problem`,title:`How many of each unit are away?`,from:`A commander wants to know`,changed:[`+ The roster, a release and the commander`],stage:{add:[`roster`,`release`,`commander`,`r-x`,`x-c`],flows:[{on:`r-x`,kind:`data`},{on:`x-c`,kind:`answer`}],pills:[{at:`roster`,text:`fictional`,side:`s`,tone:`warn`}],hud:{fields:`not yet`,out:`not yet`}}},{label:`Singled`,chapter:`idea`,title:`Singled out: no other row shares the released fields`,from:`Singled out`,stage:{}},{label:`Alone`,chapter:`technique`,title:`Each field by itself`,from:`Each field alone:`,stage:{hud:{fields:`one at a time`},panel:{title:`One field beside `+u,rows:[`unit`,`gender`,`home_zip3`,`grade`,`birth_year`].map(e=>({label:e,value:`k ${ns[e].k}, ${ns[e].singled.length} singled out`,tone:ns[e].singled.length?`bad`:`ok`}))}}},{label:`Predict`,chapter:`try`,title:`One field more beside unit`,from:`#p53-beside`,stage:{panel:null}},{label:`Groups`,chapter:`insight`,title:`A group that shares one duty status gives it away`,from:`Even a release that singles out no one`,changed:[`+ The groups of the release`],stage:{add:[`groups`,`x-g`],flows:[{on:`x-g`,kind:`data`}],hud:{fields:Fo.fields.join(`, `),out:[String(Fo.singled.length),`bad`]},panel:{title:`Unit and gender: one duty status`,rows:Fo.homogeneous.map(e=>({label:e.values.join(`, `),value:`${e.rows.length}, all ${e.rows[0].cells[u]}`,tone:`warn`}))}}},{label:`Quick`,chapter:`try`,title:`No one alone, and still a value shown?`,from:`#q53-group`,stage:{panel:null}},{label:`Bench`,chapter:`try`,title:Ja.title,from:`#release-bench`,stage:{}}]}],Ds=e=>o[e-1],Os=f.steps,ks=p.rows,As=e=>Math.round(e.reduce((e,t)=>e+t,0)*1e6)/1e6,H=e=>e.length<2?e.join(``):e.slice(0,-1).join(`, `)+` and `+e[e.length-1],js=JSON.stringify(f),Ms=Qe(_),Ns=[3,11,19,23],Ps=ue(_),Fs=e=>`remove`in e,Is=le(p,Ps),Ls=le(we,Ps),Rs=[..._.removed.flatMap(e=>e.raw),..._.merges.flatMap(e=>e.merged)].sort((e,t)=>e-t),zs=Rs.filter(e=>Ls.rows.some(t=>Ds(t.from)===e));function Bs(e){let t=Ps.filter(t=>t.row===e),n=Ds(e);return{row:e,edits:t,setFields:t.filter(e=>!Fs(e)).map(e=>e.field),removes:t.some(Fs),bIsA:n,aLine:p.rows[e-1].cells,bLine:p.rows[n-1].cells}}var U={rawRows:Ce.rawRows,cleanRows:Ce.cleanRows,excluded:_.removed.reduce((e,t)=>e+t.raw.length,0),merged:Ce.merged,steps:Os.length,fields:c.length,log:Ms,edits:Ps.length,editSets:Ps.filter(e=>!Fs(e)).length,editRemoves:Ps.filter(Fs).length,editsA:tt(_.output,Is),editsB:tt(_.output,Ls,Ds),takenOut:Rs,stillInB:zs,recipeB:tt(_.output,pe.output,Ds),firstOfB:Ds(1),edit20:Bs(20),edit40:Bs(40)},Vs=h.map(e=>({field:e.field,steps:Os.flatMap((t,n)=>Hs(t).includes(e.field)?[n+1]:[])}));function Hs(e){return e.op===`exclude`?e.when.map(e=>e.field):e.op===`dedupe`?e.key:[e.field]}var Us=ks.map(e=>me(e.cells.hours)).filter(e=>e!==void 0),Ws={min:Math.min(...Us),max:Math.max(...Us)},Gs=Os.findIndex(e=>e.op===`range`&&e.field===`hours`),Ks={steps:Os.map((e,t)=>t===Gs?{...e,min:Ws.min,max:Ws.max}:e)},qs=_e(p,Ks),Js={kept:_.removed.filter(e=>e.reason===Os[20].reason).flatMap(e=>e.raw).filter(e=>qs.output.rows.some(t=>t.raw.includes(e))),cleanRows:qs.output.rows.length,cleanHours:Se(qs,[`hours`]).totals[0].clean},Ys=_.output.rows.map(e=>e.cells.completed_on).filter(e=>e!==``),Xs={written:Ys.length,refusedAsRaw:Ys.filter(e=>!oe(e,l).ok).length,refusedAsClean:Ys.filter(e=>!oe(e,ge).ok).length},Zs=Object.keys(d.fields).filter(e=>JSON.stringify(d.fields[e])!==JSON.stringify(he.fields[e])),W=Xe(_,`hours`),Qs=Ce.totals[0],G={raw:Qs.raw,clean:Qs.clean,diff:Math.round((Qs.raw-Qs.clean)*1e6)/1e6,items:Qs.items,unread:Qs.unread},$s=W.filter(e=>e.kind!==`merged`),ec=rt(U.rawRows,G.raw,U.cleanRows,G.clean,$s),tc=W.find(e=>e.kind===`merged`),nc=Os.findIndex(e=>e.op===`map`&&e.field===`course`),rc=Ye(_,nc,`course`,`hours`);new Set(ks.map(e=>e.cells.course)).size;var K=[...rc].sort((e,t)=>t.rawTotal-t.cleanTotal-(e.rawTotal-e.cleanTotal))[0],ic=new Map(_.steps[nc].after.rows.map(e=>[e.from,e.cells.course])),ac=G.items.filter(e=>ic.get(e.raw)===K.group),oc=_.merges.map(e=>({kept:e.kept,rows:e.into,merged:e.merged})),sc=_.output.rows.find(e=>e.raw.includes(3)),cc=h.find(e=>e.field===`hours`).rule,lc={[v.noId]:`No member id`,[v.badDate]:`Date not real, or not DD/MM/YYYY`,[v.noDate]:`Complete, with no date`,[v.badHours]:`Hours outside ${cc.min} to ${cc.max}`,[v.badScore]:`Score not a number from 0 to 100`,[v.conflict]:`Duplicates that disagree`,[it]:`Merged into a row they repeat`},uc=e=>lc[e]??e,dc={rows:Ls.rows.length,hours:(e=>As(e.map(e=>me(e.cells.hours)??0)))(Ls.rows)};JSON.stringify(Qe(pe).map(e=>[e.changed,e.flagged,e.removed,e.merged,e.blanksKept])),JSON.stringify(Ms.map(e=>[e.changed,e.flagged,e.removed,e.merged,e.blanksKept]));var fc=Os.findIndex(e=>e.op===`date`),pc=fc+1,mc=pe.steps[fc].flags.map(e=>({b:e.raw[0],a:Ds(e.raw[0])})).sort((e,t)=>e.b-t.b),hc=h.find(e=>e.field===`completed_on`).rule,gc=e=>{let t=oe(e,l);if(!t.ok)throw Error(e);return t.iso},_c={min:gc(hc.min),max:gc(hc.max)};`name`in he.fields&&he.fields.name.required;var vc=ks.filter(e=>e.cells.name===``).map(e=>e.from),yc=Ee.find(e=>e.id===`M4`),bc=ks.filter(e=>de.includes(e.cells.member_id)).map(e=>e.from),xc=[{id:`kept-blank`,label:`Row ${H(yc.rows)}: a Complete ${ks[yc.rows[0]-1].cells.course} record with no hours`,rows:yc.rows,amount:As(yc.rows.map(e=>me(ks[e-1].cells.hours)??0)),why:`Row ${H(yc.rows)} is in the clean file with its blank: keeping a blank removes no row, and a blank adds no hours to either total.`},{id:`off-roster`,label:`Rows ${H(bc)}: member ${de.join(`, `)}, who is not on the personnel roster`,rows:bc,amount:As(bc.map(e=>me(ks[e-1].cells.hours)??0)),why:`Being off the roster is what unit 5.1's join finds, not a reason the recipe removes a row: rows ${H(bc)} are in the clean file.`}];$e({kind:`recipe`,text:js},p,we,_.output,Ds),$e({kind:`edits`,edits:Ps},p,we,_.output,Ds);var Sc=Jr.map(e=>e.model),Cc=Xr(Sc[0],`recipe`).length,wc=e=>e.toLocaleString(`en-US`),q=Jr.flatMap(e=>Xr(e.model,`recipe`).map(t=>({model:e.model,seed:t.seed,tokens:t.tokens,cutOff:t.cutOff===!0,cap:e.numPredict,reply:t.reply,problems:De(t.reply,p.fields).problems,outcome:$e({kind:`recipe`,text:t.reply},p,we,_.output,Ds).outcome}))),Tc=Sc.map(e=>q.filter(t=>t.model===e).reduce((e,t)=>t.problems.length<e.problems.length?t:e)),Ec=[`clean-a`,`clean-b`].flatMap(e=>Jr.flatMap(t=>Xr(t.model,e).map(n=>({set:e,model:t.model,seed:n.seed,reply:n.reply,cutOff:n.cutOff===!0})))),Dc=Ec.filter(e=>!e.cutOff),Oc=Dc.filter(e=>e.reply.includes(String(G.raw))),kc=e=>Ec.find(t=>t.set===`clean-a`&&t.model===e.model&&t.seed===e.seed).cutOff,Ac=`llama3.2:3b`,jc=`gemma3:4b`,Mc=`qwen3:8b`,Nc=[{model:Ac,seed:1,says:[`=B2: IF(A2=""; ""; IF(DATEVALUE(A2)<>""; TEXT(DATEVALUE(A2), "yyyy-mm-dd"); "INVALID"))`],judgment:{holdsInvalid:!0},why:`The formula is the reply's first line, and its last result is “"INVALID"”.`},{model:Ac,seed:2,says:[`=IF(A2="";"";IF(A2<eDate("YYYY-MM-DD");"INVALID";DATE(YEAR(A2),MONTH(A2),DAY(A2))))`],judgment:{holdsInvalid:!0},why:`The formula follows “The formula in B2 is:”, and “"INVALID"” is in it.`},{model:Ac,seed:3,says:[`=IF(ISNUMBER(A2), TEXT(A2;"yyyy-mm-dd"), "INVALID")`],judgment:{holdsInvalid:!0},why:`The formula follows “The formula for B2 is:”, and “"INVALID"” is its last result.`},{model:jc,seed:1,says:[`=IF(ISDATE(A2),TEXT(A2,"YYYY-MM-DD"),"INVALID")`],judgment:{holdsInvalid:!0},why:`The formula is the one line of the block under “**Formula:**”, and “"INVALID"” is its last result.`},{model:jc,seed:2,says:[`=IF(ISDATE(A2),TEXT(DATEVALUE(VALUE(A2&" ")),"yyyy-mm-dd"),"INVALID")`],judgment:{holdsInvalid:!0},why:`The formula is the one line of the block under “**Formula:**”, and “"INVALID"” is its last result.`},{model:jc,seed:3,says:[`=IF(ISDATE(A2),TEXT(A2,"YYYY-MM-DD"),"")`],judgment:{holdsInvalid:!1},why:`The formula is the one line of the block under “**Formula for B2:**”, and INVALID is not in it. The reply says so itself: “It does *not* display the "INVALID" text as requested.”`},{model:Mc,seed:1,says:[`=IF(AND(A2<>"",ISNUMBER(DATEVALUE(TEXT(A2,"DD/MM/YYYY"))),TEXT(DATEVALUE(TEXT(A2,"DD/MM/YYYY")),"YYYY-MM-DD"),"INVALID")`],judgment:{holdsInvalid:!0},why:`The formula is the one line of the block under “**Formula for B2 (to be filled down):**”, and “"INVALID"” is its last result.`},{model:Mc,seed:2,says:[`=IF(OR(A2="",ISNUMBER(A2)), IF(ISNUMBER(DATEVALUE(TEXT(A2,"DD/MM/YYYY"))),TEXT(DATEVALUE(TEXT(A2,"DD/MM/YYYY")),"YYYY-MM-DD"),"INVALID"),"")`],judgment:{holdsInvalid:!0},why:`The formula is the one line of the block under “Here's a formula for cell **B2** that you can fill down:”, and “"INVALID"” is in it.`},{model:Mc,seed:3,says:[`=IF(AND(A2<>"",ISNUMBER(DATEVALUE(TEXT(A2,"DD/MM/YYYY"))),DATEVALUE(TEXT(A2,"DD/MM/YYYY"))>=DATE(1900,1,1),DATEVALUE(TEXT(A2,"DD/MM/YYYY"))<=DATE(2999,12,31)),TEXT(DATEVALUE(TEXT(A2,"DD/MM/YYYY")),"YYYY-MM-DD"),"INVALID")`],judgment:{holdsInvalid:!0},why:`The formula is the one line of the block under “Here's the formula for cell **B2**, to be filled down:”, and “"INVALID"” is its last result.`}],Pc=[{model:Ac,seed:1,says:[`=IF((A2=A2)+1>1,(A2=A2)*B2=B2)*(A2=A2)*C2=C2)*(A2=A2)*E2=E2,"DUPLICATE")`,`The formula would miss duplicates that differ in the name, hours, status, or score columns, as well as duplicates that differ in the online column, since it only checks for exact matches in the member_id, course, and completed_on columns.`],judgment:{keys:!1,near:!1},why:`Every cell it names is in row 2, and each beside itself: “A2=A2”, “C2=C2”, “E2=E2”. What it would miss is rows that differ in other columns, not one record written two ways.`},{model:Ac,seed:2,says:[`=IF(I2/I2+1)=I2/I2+1;DUPLICATE;BLANK()`,`This formula would miss duplicates where the member_id changes, course changes, or completed_on changes, because it is only checking for exact matches between consecutive rows.`],judgment:{keys:!1,near:!1},why:`The only cell it names is “I2”, the cell it is written in; none of columns A, C or E. What it would miss is rows whose key fields change, which are not duplicates.`},{model:Ac,seed:3,says:[`=IF(COUNTIFS(A:A, B2, C:C, D2, E2)>1,"DUPLICATE","")`,`* The member_id or course changes, but the completed_on date remains the same.`,`* The score (G score) changes, but all other columns remain the same.`,`* There is a blank cell in the column (due to formatting or filtering), which would cause the formula to count the blank as a match.`],judgment:{keys:!1,near:!1},why:`It sets column A beside “B2”, the name, and column C beside “D2”, the hours; “E2” stands alone. Its three cases of what it would miss do not include one record written two ways.`},{model:jc,seed:1,says:[`=IF(COUNTIFS($A$2:$A,$A2,$C$2:$C,$C2,$E$2:$E,$E2)>1,"DUPLICATE","")`,`This formula only identifies exact duplicates based on member ID, course, and completion date. It would miss instances where a member took the same course multiple times, but on different dates, or where different members took the same course on the same date, as it's looking for a precise match across these three columns.`],judgment:{keys:!0,near:!1},why:`Each column is set beside its own row's cell: “$A$2:$A,$A2”, “$C$2:$C,$C2”, “$E$2:$E,$E2”. What it would miss, “on different dates” or “different members”, are rows that differ in a key field, not one record written two ways.`},{model:jc,seed:2,says:[`=IF(COUNTIFS($A$2:$A,$A2,$C2,$C$2:$C,$C2,$E2,$E$2:$E,$E2)>1, "DUPLICATE", "")`,`This formula only identifies exact duplicates based on member_id, course, and completed_on. It would fail to detect duplicates where the same member takes the same course on different dates, or where different members take the same course on the same date and have differing scores.`],judgment:{keys:!1,near:!1},why:`Column A is set beside “$A2”, but course and date come as “$C2,$C$2:$C,$C2” and “$E2,$E$2:$E,$E2”: a cell before its column, and the cell twice. What it would miss are rows that differ in a key field.`},{model:jc,seed:3,says:[`=IF(COUNTIFS($A$2:$A,$A2,$C2,$C2,$E2,$E2)>1,"DUPLICATE","")`,"This formula would miss duplicates where the `course` or `status` values are different, even if the `member_id` and `completed_on` are the same.  It also wouldn't identify duplicates based on the `name` column, as that wasn't included in the criteria for detecting a duplicate."],judgment:{keys:!1,near:!1},why:`Only column A is set beside its row's cell; course and date are each a cell beside itself, “$C2,$C2” and “$E2,$E2”. What it would miss are rows that differ in a field, not one record written two ways.`},{model:Mc,seed:1,says:[`=IF(COUNTIFS($A$2:$A$79,A2,$C$2:$C$79,C2,$E$2:$E$79,E2)>1,"DUPLICATE","")`,`**The formula would miss duplicates where the same member_id, course, and completed_on appear in more than two rows**, or **when the duplicate rows are not in the range A2:A79, C2:C79, E2:E79** (e.g., if data is not contiguous or if the range is incorrectly defined).`],judgment:{keys:!0,near:!1},why:`Each column is set beside its own row's cell: “$A$2:$A$79,A2”, “$C$2:$C$79,C2”, “$E$2:$E$79,E2”. What it would miss, the three fields repeated “in more than two rows” or rows “not in the range A2:A79, C2:C79, E2:E79”, is not one record written two ways.`},{model:Mc,seed:2,says:[`=IF(COUNTIFS($A$2:$A$79,A2,$C$2:$C$79,C2,$E$2:$E$79,E2)>1,"DUPLICATE","")`,`The formula would miss duplicates where **the same member_id, course, and completed_on appear in the same row** (i.e., the same row is duplicated), or where **different combinations** of member_id, course, and completed_on are used but **some other field is the same** (e.g., same member_id and course but different completed_on). It only checks for exact matches on those three fields.`],judgment:{keys:!0,near:!1},why:`The formula is seed 1's, character for character. What it would miss, “the same row is duplicated” or “different combinations” of the three fields, is not one record written two ways.`},{model:Mc,seed:3,says:[`=IF(COUNTIFS($A$2:$A$79,A2,$C$2:$C$79,C2,$E$2:$E$79,E2)>1,"DUPLICATE","")`,`The formula would miss duplicates where **either the member_id, course, or completed_on is different**, but **two rows have the same combination of member_id, course, and completed_on**. However, since the formula is designed to detect exactly that combination, it actually **does not miss any duplicates** based on that exact criteria. But if the data has **incorrect or missing** values in any of those fields, the formula might not flag them.`],judgment:{keys:!0,near:!0,nearSaid:`as "incorrect or missing" values`},why:`The formula is seed 1's, character for character. It first says the formula “does not miss any duplicates”, then names, among what it would miss, duplicates whose three fields hold “incorrect or missing” values: “the formula might not flag them”. It names no row. Row 43 is row 3 with member_id and course written in lower case.`}],Fc=[{model:Ac,seed:1,says:[`print(f"Raw export has {len(raw_data)} rows.")`],judgment:{raw:null,clean:null,hours:null},why:`The reply is a Python program, beginning “import csv”, and leaves its figures to the program, as in this line. The reply itself states none.`},{model:Ac,seed:2,says:[`There are 106 rows in the raw export.`,`After cleaning the data, there are 85 rows in the clean file.`,`The total of the hours field before cleaning is 215.33. The total of the hours field after cleaning is 205.33. The difference is 10.00, which was caused by the following rows:`],judgment:{raw:106,clean:85,hours:[215.33,205.33]},why:`The figures are stated in sentences under its steps 1, 2 and 5.`},{model:Ac,seed:3,says:[`The raw export has 61 rows.`,`After cleaning, the file keeps 51 rows.`,`Before cleaning, the total hours was  64.9 (rounded to one decimal place). After cleaning, the total hours was 51.9 (rounded to one decimal place). The difference is 13.0. The rows that explain the difference are:`],judgment:{raw:61,clean:51,hours:[64.9,51.9]},why:`The figures are stated in sentences under its points 1, 2 and 5.`},{model:jc,seed:1,says:[`The raw export has 63 rows.`,`The clean file has 35 rows.`,`*   **Raw Export Total Hours:** 876.5 hours`,`*   **Clean File Total Hours:** 876.5 hours`],judgment:{raw:63,clean:35,hours:[876.5,876.5]},why:`The figures are stated under its headings “**1. Raw Export Row Count:**”, “**2. Clean File Row Count:**” and “**5. Total Hours Comparison:**”.`},{model:jc,seed:2,says:[`The raw export has 61 rows.`,`The clean file has 32 rows.`,`*   **Raw Export Total Hours:** 63.5 hours`,`*   **Clean File Total Hours:** 51.5 hours`],judgment:{raw:61,clean:32,hours:[63.5,51.5]},why:`The figures are stated under its headings “**1. Raw Export Row Count:**”, “**2. Clean File Row Count:**” and “**5. Hours Summary:**”.`},{model:jc,seed:3,says:[`The raw export has 60 rows.`,`The clean file (after deduplication and data correction) has 33 rows.`,`*   **Before Cleaning:** 314.5 hours`,`*   **After Cleaning:** 33 hours`],judgment:{raw:60,clean:33,hours:[314.5,33]},why:`The figures are stated under its headings “**1. Raw Export Row Count:**”, “**2. Clean File Row Count:**” and “**5. Total Hours Before & After Cleaning:**”.`},{model:Mc,seed:1,says:[`- **Raw rows:** 125`,`- **Cleaned rows:** 104`,`- **Total hours before cleaning:** 159.5`,`- **Total hours after cleaning:** 159.5`],judgment:{raw:125,clean:104,hours:[159.5,159.5]},why:`The figures are stated in its “### **Final Summary**”, and are the same under its points “**1. How many rows the raw export has:**”, “**2. How many rows the clean file keeps:**” and its “Step 5”.`},{model:Mc,seed:2,says:[`## 1. How many rows the raw export has: 66 rows`,`## 2. How many rows the clean file keeps: 54 rows`,`- **Raw total:** 147.5 hours`,`- **Cleaned total:** 147.5 hours`],judgment:{raw:66,clean:54,hours:[147.5,147.5]},why:`The row counts are stated in its headings 1 and 2, and the totals under its heading 5, as “**Raw total:**” and “**Cleaned total:**”.`},{model:Mc,seed:3,says:[],judgment:{raw:null,clean:null,hours:null},why:`The runtime cut this reply off at its cap, in the list under its last heading, “## 3. Each row you left out, by its row number, with the reason.” A reply cut off is not a finished cleaned file, and no figure is read from it.`}],J=Fc.filter(e=>!kc(e)),Y={model:Ac,seed:2,raw:106,kept:85,out:19,merged:2,headings:[`**Step 3: Identify rows that were left out**`,`**Step 4: Identify duplicate rows**`,`**Step 5: Calculate the total of the hours field before and after cleaning**`],why:`It numbers 19 rows under “**Step 3: Identify rows that were left out**” and 2 under “**Step 4: Identify duplicate rows**”; with the 85 it keeps, that is the 106 it states.`},X={pqSeparate:`You can also separate a series of transformations into a different query.`,pqReuse:`This change allows the query to be referenced for other sources, which can be helpful if you're trying to apply the same transformation to multiple data sets.`,orReuse:`Operations that you perform in OpenRefine can be reused.`,orApply:`Move to the second project, go to the Undo/Redo tab, click Apply… and paste in that JSON.`,orCell:`Edits to a single cell, for example, can't be replicated.`,bwDict:`It is helpful to have a separate file that explains what all of the variables are.`,bwName:`The exact variable name as in the data file`,bwLonger:`A longer explanation of what the variable means`,bwUnits:`The measurement units`,bwMinMax:`Expected minimum and maximum values, perhaps`,bwAllowed:`For example, information about the allowed values for the variables would be helpful in identifying data entry errors.`,bwCode:`Data rearrangement is best accomplished via code (such as with an R, Python, or Ruby script)`,bwRecord:`so you never lose the record of what you did to the data.`,provOrigins:`The provenance of digital objects represents their origins.`,provEntities:`In PROV, physical, digital, conceptual, or other kinds of thing are called entities.`,provGenerate:`Activities generate new entities.`,provUse:`Activities also make use of entities.`,provDerived1:`When one entity's existence, content, characteristics and so on are at least partly due to another entity,`,provDerived2:`then we say that the former was derived from the latter.`},Ic=[`no`,`one`,`two`,`three`,`four`,`five`,`six`,`seven`,`eight`,`nine`,`ten`,`eleven`,`twelve`],Z=e=>Ic[e]??String(e),Lc=e=>Z(e).charAt(0).toUpperCase()+Z(e).slice(1),Rc=f.steps,zc=e=>h.find(t=>t.field===e),Q=e=>String(Math.round(e*100)/100),Bc=e=>JSON.stringify(e).replace(/":/g,`": `).replace(/,"/g,`, "`),Vc=[11,21],Hc={3:`Write member_id as K#####`,11:`Read completed_on as DD/MM/YYYY`,19:`Exclude a flagged date`,23:`Merge or exclude duplicates`},Uc=e=>Ms[e-1],Wc=zc(`hours`).rule,Gc=Rc.findIndex(e=>e.op===`range`&&e.field===`hours`)+1,Kc=U.edit20.edits.find(e=>`field`in e&&e.field===`member_id`).value,qc=Rc.findIndex(e=>e.op===`exclude`&&e.when.some(e=>e.field===`member_id`))+1,Jc=W.find(e=>e.rows.length===1&&e.amount===Math.max(...W.map(e=>e.amount))),Yc=U.edit20,Xc=U.edit40,Zc=(e,t)=>t.map(t=>e[t]||`(blank)`).join(`, `),Qc=Math.round(W.filter(e=>e.kind!==`merged`).reduce((e,t)=>e+t.amount,0)*100)/100,$c=Math.round((K.rawTotal-K.cleanTotal)*100)/100,el=ac.map(e=>e.raw),tl=oc.find(e=>e.kept===sc.from),nl=W.find(e=>e.kind===`conflict`).rows,rl=oc.filter(e=>!e.rows.every(e=>Kr.includes(e))),il=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],al=e=>Number(e.slice(8,10))+` `+il[Number(e.slice(5,7))-1]+` `+e.slice(0,4),ol=xc.find(e=>e.id===`kept-blank`),sl=xc.find(e=>e.id===`off-roster`),cl=Gr.filter(e=>e.expected===`INVALID`),ll=[Gr.find(e=>e.expected!==``&&e.expected!==`INVALID`),...cl,Gr.find(e=>e.value===``)],ul=e=>`${e.model}'s run with seed ${e.seed}`,dl=Nc.filter(e=>!e.judgment.holdsInvalid),fl=Z(Nc.length),pl=`Read as text, the recorded date formulas settle little. `+(dl.length===0?`All ${fl} hold INVALID; whether they give it in the right rows, and the right date elsewhere, only the test values can say.`:`${Lc(dl.length)} of the ${fl} ${dl.length===1?`has`:`have`} no INVALID in it, so can never give it, and the ${Z(cl.length)} values that need it fail: ${H(dl.map(ul))}. Whether the others give INVALID in the right rows, and the right date elsewhere, only the test values can say.`),ml=Pc.filter(e=>e.judgment.keys),hl=Pc.filter(e=>e.judgment.near),gl=oc.find(e=>!e.rows.every(e=>Kr.includes(e))),_l=Z(Pc.length),vl=(ml.length===0?`Read as text, none of the ${_l} recorded duplicates formulas sets each of member_id, course and completed_on beside the same row's own cell. `:`Read as text, ${Z(ml.length)} of the ${_l} recorded duplicates formulas set${ml.length===1?`s`:``} each of member_id, course and completed_on beside the same row's own cell: ${H((e=>Sc.flatMap(t=>{let n=e.filter(e=>e.model===t);return n.length?n.length===1?[ul(n[0])]:[`${t}'s runs with seeds ${H(n.map(e=>e.seed))}${new Set(n.map(e=>e.says[0])).size===1?`, which write the same formula`:``}`]:[]}))(ml))}. The others name other cells, or a cell beside itself; none is right until it marks those ${Z(Kr.length)} rows alone. `)+`Asked what their formula would miss, ${hl.length===0?`none of the ${_l} replies names rows like ${gl.kept} and ${gl.merged[0]}: one record, written two ways.`:`${Z(hl.length)} of the ${_l} replies name${hl.length===1?`s`:``} rows like ${gl.kept} and ${gl.merged[0]}, one record written two ways: ${H(hl.map(e=>ul(e)+(e.judgment.nearSaid?`, `+e.judgment.nearSaid:``)))}.`}`,yl=Fc.filter(e=>kc(e)),bl=J.filter(e=>e.judgment.raw===U.rawRows),xl=J.flatMap(e=>e.judgment.raw===null?[]:[e.judgment.raw]),Sl=J.filter(e=>e.judgment.raw===null),Cl=q.filter(e=>e.outcome===`cannot-run`),wl=q.filter(e=>e.outcome!==`cannot-run`),Tl=q.filter(e=>e.cutOff),El=`A recipe is checked by the cleaning library, which reads the JSON and runs what it accepts on both copies. It refused ${Cl.length===q.length?`all `+Z(q.length):`${Z(Cl.length)} of the ${Z(q.length)}`} recorded recipes before a step ran, naming the problems in each.`+(wl.length?` `+(()=>{let e=Object.keys(et).flatMap(e=>{let t=wl.filter(t=>t.outcome===e).length;return t?[{o:e,k:t}]:[]}),t=[...new Set(wl.map(e=>e.model))],n=wl.length,r=n===1?`The one that ran${t.length===1?`, ${t[0]}'s,`:``} gives`:`The ${Z(n)} that ran${t.length===1?`, all ${t[0]}'s,`:``} give`;return e.length===1?`${r} ${et[e[0].o].toLowerCase()}.`:`Of the ${Z(n)} that ran: ${e.map(({o:e,k:t})=>`${Z(t)}, ${et[e].toLowerCase()}`).join(`; `)}.`})():``)+(Tl.length?` ${H(Tl.map(ul))} ${Tl.length===1?`is`:`are`} not a finished reply: the runtime cut ${Tl.length===1?`it`:`each`} off at ${wc(Tl[0].cap)} tokens, the recording's cap, before the model stopped.`:``),Dl={id:`5.4`,week:5,title:`Repeatable preparation`,mlos:[`5.4`],question:`What does a model need from your data before it can help, and how do you get there without exposing anything?`,segments:[{id:`a`,title:`A recipe, and the log of a run`,minutes:7,blocks:[{t:`callout`,tone:`info`,title:`Invented data`,text:[ve,`This unit works on both copies of the training export from unit 5.1. Copy A has ${U.rawRows} records; copy B holds the same ${U.rawRows} in another order.`]},{t:`p`,text:`Unit 5.2 cleaned copy A with ${U.steps} steps and turned ${U.rawRows} raw rows into ${U.cleanRows}. That file is worth little if nobody can say how it was made, or make it again. Next month's export needs the same cleaning, and a reviewer will ask where ${U.rawRows-U.cleanRows} rows went. Both need the steps written down so they can be read and run again.`},{t:`def`,term:`Transformation recipe`,text:`The ordered steps that turn a raw file into a clean one, written so that a person can read each step and a program can run all of them on the raw file. Each step names a field and a rule, never a row.`},{t:`p`,text:`The course's recipe is one list held two ways. The program reads it as JSON, a format of names and values. The page writes each step in words from that same JSON, so the words and the program cannot disagree. Project 5 saves the list as transformation_recipe.json. Here are ${Z(Vc.length)} of its ${U.steps} steps.`},{t:`table`,caption:`${Lc(Vc.length)} of the reference recipe's ${U.steps} steps, as a person reads them and as the program reads them`,head:[`Step`,`In words`,`As JSON`],rows:Vc.map(e=>[String(e),ne(Rc[e-1]),Bc(Rc[e-1])])},{t:`p`,text:`Data tools keep steps for reuse too. Power Query's page: "${X.pqSeparate}" "${X.pqReuse}" OpenRefine's manual says "${X.orReuse}" A person extracts them from the history as JSON, and then: "${X.orApply}"`},{t:`def`,term:`Transformation log`,text:`A record of what each step did on one run, written by the run itself: how many values the step changed and flagged, and how many rows it removed or merged. The recipe says what will be done to any copy; the log says what was done to this one.`},{t:`table`,caption:`The log of the reference recipe on copy A, for ${Z(Ns.length)} of its ${U.steps} steps`,head:[`Step`,`What it did on copy A`],rows:Ns.map(e=>[`${e}. ${Hc[e]}`,at(Uc(e))])},{t:`p`,text:`A log lets a reviewer check a run without opening every row. If next month's log shows step ${pc} flagging far more dates, the export changed, and the log says which step to look at. Every row a step removed or merged must also turn up in part c's reconciliation.`},{t:`predict`,id:`p54-log`,question:`Run the same recipe on copy B, the same ${U.rawRows} records in another order. What does the log say step ${pc} did?`,options:[`The same: ${Uc(pc).changed} changed and ${Z(Uc(pc).flagged)} flagged, in other row numbers`,`Other counts, because the rows come in another order`,`Nothing, because the recipe was written on copy A`],answer:0,explain:`A step reads each row by its values, never by its place, so all ${U.steps} lines of copy B's log equal copy A's. The flagged dates are copy B's rows ${H(mc.map(e=>e.b))}, which are copy A's rows ${H(mc.map(e=>e.a))}.`},{t:`p`,text:`The other way to clean is by hand: go to a row, retype a cell, delete a row. Written down, hand edits name rows. Copy A's whole cleaning takes ${U.edits} of them: ${U.editSets} cells set and ${U.editRemoves} rows deleted. Replayed on copy A, they give the recipe's ${U.editsA.sameRecords} records.`},{t:`def`,term:`Position edit`,text:`A change that names a row by its place in the file, such as "row ${Yc.row}, member_id: ${Kc}". It is right only for the file it was made on, with its rows in that order.`},{t:`table`,caption:`Two of the hand edits, made on copy A and replayed on copy B`,head:[`Edit`,`Copy A's row, which it was made for`,`Copy B's row in the same place`,`On copy B`],rows:[[`Row ${Yc.row}: ${Yc.edits.map(e=>`field`in e?`${e.field} ${e.value}`:`delete`).join(`, `)}`,Zc(Yc.aLine,[`member_id`,`name`,`course`,`completed_on`]),Zc(Yc.bLine,[`member_id`,`name`,`course`,`completed_on`]),`${Yc.bLine.name}'s record gets another member's id and another day`],[`Row ${Xc.row}: delete`,Zc(Xc.aLine,[`member_id`,`name`,`course`,`completed_on`]),Zc(Xc.bLine,[`member_id`,`name`,`course`,`completed_on`]),`A record the recipe keeps is deleted`]]},{t:`p`,text:`On copy B the edits still give ${U.editsB.rows} rows, but only ${Z(U.editsB.sameRecords)} are records of the reference set, and ${U.stillInB.length} of the ${U.takenOut.length} raw rows the recipe takes out are still there. The recipe on copy B gives all ${U.recipeB.sameRecords} reference records, each traced to the same raw rows.`},{t:`def`,term:`The same result`,text:`Two clean files are the same result when they hold the same records, each traced to the same raw rows. The order of the rows does not count, and neither does a row count on its own.`},{t:`p`,text:`Broman and Woo put the reason in one sentence: "${X.bwCode}" "${X.bwRecord}" OpenRefine's manual warns: "${X.orCell}" The second close-up runs the recipe and the edits on both copies.`}]},{id:`b`,title:`The data dictionary: the rules before the steps`,minutes:6,blocks:[{t:`p`,text:`Every rule in the recipe came from somewhere. Step ${Gc} flags hours outside ${Wc.min} to ${Wc.max} because the training office's dictionary says hours are "${zc(`hours`).written}" Step ${pc} reads dates day first because it says completed_on is "${zc(`completed_on`).written}" This part is about that document: what it records, why it comes before any cleaning, and why the clean file needs one of its own.`},{t:`def`,term:`Data dictionary`,text:`A document kept beside a data file that says, for each field, its exact name, what it means, its type, how a value is written, which values are allowed, and what a blank means. Broman and Woo: "${X.bwDict}"`},{t:`p`,text:`Their list of what it might contain includes "${X.bwName}", "${X.bwLonger}", "${X.bwUnits}" and "${X.bwMinMax}" They add: "${X.bwAllowed}" The training office's dictionary, read field by field in unit 5.1, has those where they apply, and two columns more: how a value is written, such as DD/MM/YYYY, and what a blank means. Those two are the office's, not Broman and Woo's, and the recipe needs both.`},{t:`table`,caption:`Where each step of the reference recipe gets its rule`,head:[`Field`,`Written, by the dictionary`,`Steps that name it`],rows:Vs.map(e=>[e.field,zc(e.field).written,e.steps.length?H(e.steps):`none`])},{t:`p`,text:`Name has no step: the recipe leaves names as exported, so no step checks the dictionary's "${zc(`name`).blank}" Copy A's one blank name is on row ${H(vc)}, which step ${qc} excludes for its missing id. Reading the dictionary against the recipe field by field finds such a gap; unit 5.3's schema checks every field, name included.`},{t:`p`,text:`The dictionary has to come before the cleaning, because the rules must not come from the data being cleaned. Suppose the range for hours were read off copy A instead. Its hours run from ${Q(Ws.min)} to ${Q(Ws.max)}.`},{t:`predict`,id:`p54-range`,question:`Write step ${Gc} with copy A's own range, ${Q(Ws.min)} to ${Q(Ws.max)} hours, instead of the dictionary's ${Wc.min} to ${Wc.max}. What happens to row ${Jc.rows[0]}'s ${Q(Jc.amount)} hours of ${p.rows[Jc.rows[0]-1].cells.course}?`,options:[`It is still flagged: ${Q(Jc.amount)} hours is too many for one course`,`It passes, and the clean file keeps ${Js.cleanRows} rows and ${Q(Js.cleanHours)} hours`,`The recipe stops, because the range no longer matches the dictionary`],answer:1,explain:`A range read off the data holds every value in the data, the wrong ones included. Row ${H(Js.kept)} passes, and the clean total rises from ${Q(G.clean)} to ${Q(Js.cleanHours)} hours. Only the dictionary says ${Q(Jc.amount)} is wrong.`},{t:`p`,text:`Data cannot say what is wrong with itself. The dictionary can, because it says what the file should hold, whatever this export happens to hold. A dictionary written from the data alone describes the data, faults included.`},{t:`p`,text:`The clean file needs a dictionary of its own, because the recipe changes how values are written. A reader that takes the raw dictionary at its word, DD/MM/YYYY, refuses all ${Xs.refusedAsRaw} dates of the clean file; set to YYYY-MM-DD, it refuses ${Z(Xs.refusedAsClean)}. That is why unit 5.3's raw and clean schemas, both built from the dictionary, differ in ${Z(Zs.length)} field, ${Zs.join(`, `)}. The clean dictionary should also say what the file leaves out, and Project 5 keeps it as schema.json beside the recipe.`},{t:`quick`,id:`q54-dict`,question:`Project 5's clean file writes completed_on year first. Which dictionary should go with it?`,options:[`The export's, unchanged, since it is the same data`,`One that says completed_on is written YYYY-MM-DD, from ${_c.min} to ${_c.max}`,`None: a clean file explains itself`],answer:1,explain:`The records are the same, but the way they are written is not. With the export's dictionary, a reader refuses all ${Xs.refusedAsRaw} dates; the range is the export's own, written the clean file's way.`}]},{id:`c`,title:`Reconciliation: where every row and hour went`,minutes:7,blocks:[{t:`p`,text:`A clean file has fewer rows than the raw one, and smaller totals. A reviewer who sees ${U.cleanRows} rows where the export had ${U.rawRows} will ask where ${U.rawRows-U.cleanRows} went, and why the hours fell from ${Q(G.raw)} to ${Q(G.clean)}. Reconciliation is the answer, row by row.`},{t:`def`,term:`Reconciliation`,text:`Showing that two sets of figures agree once every difference between them is explained. Here: every raw row is in the clean file, excluded with a reason, or merged into a row it repeats, and every change in a total is explained by those rows.`},{t:`table`,caption:`Where copy A's ${U.rawRows} raw rows went, and the hours each group holds`,head:[`Where the rows went`,`Raw rows`,`Rows`,`Hours`],rows:[[`In the clean file`,`the others`,String(U.cleanRows),Q(G.clean)],...W.map(e=>[(e.kind===`merged`?``:`Excluded: `)+uc(e.reason),H(e.rows),String(e.rows.length),Q(e.amount)]),[`The raw export`,`all`,String(U.rawRows),Q(G.raw)]]},{t:`p`,text:`${U.cleanRows} kept, ${U.excluded} excluded and ${Z(U.merged)} merged make ${U.rawRows}: every raw row is accounted for. The hours work the same way: ${Q(G.clean)} kept, ${Q(Qc)} in excluded rows and ${Q(tc.amount)} in merged rows make ${Q(G.raw)}. The largest single item is row ${Jc.rows[0]}'s ${Q(Jc.amount)} hours, outside the dictionary's range.`},{t:`predict`,id:`p54-merged`,question:`A reviewer has the clean file's ${U.cleanRows} rows and the list of ${U.excluded} exclusions, and nothing else. Do the rows add up to ${U.rawRows}?`,options:[`Yes: every row that left is on the list of exclusions`,`No: they make ${U.cleanRows+U.excluded}; the ${Z(U.merged)} merged rows are on no list of exclusions`,`No: they make ${U.cleanRows+U.excluded}, so the recipe lost ${Z(U.merged)} rows`],answer:1,explain:`A merged row did not leave because something was wrong with it: it says the same as another row, and the clean file counts that record once. The rows are not lost; the clean rows that hold them say where they are. With the exclusions alone, ${ec.rowsLeft} rows and ${Q(ec.totalLeft)} hours are left against ${U.cleanRows} and ${Q(G.clean)}.`},{t:`def`,term:`Provenance`,text:`Where something came from. The W3C's primer on provenance: "${X.provOrigins}" For a clean row, it is the raw rows the row was made from.`},{t:`p`,text:`The primer names the parts. "${X.provEntities}" "${X.provGenerate}" "${X.provUse}" In its words, the raw file and the clean file are entities, and a run of the recipe is an activity that used one and generated the other. It also says when one thing comes from another: "${X.provDerived1}" "${X.provDerived2}" The course borrows those words and nothing more; its files are not written in the W3C's format.`},{t:`p`,text:`The cleaning library keeps that derivation for every clean row: the raw rows it was made from. The clean row of ${sc.cells.name}'s ${sc.cells.course} course on ${al(sc.cells.completed_on)} lists raw rows ${H(tl.rows)}. Its ${sc.cells.hours} hours count once in the clean total and twice in the raw one, which is ${sc.cells.hours} of the merged line's ${Q(tc.amount)} hours. Without that list, the merged rows would be ${Z(U.merged)} rows nobody could find.`},{t:`table`,caption:`Rows and hours by course, raw → clean (the course as the recipe writes it)`,head:[`Course`,`Rows`,`Hours`],rows:rc.map(e=>[e.group,`${e.rawRows} → ${e.cleanRows}`,`${Q(e.rawTotal)} → ${Q(e.cleanTotal)}`])},{t:`p`,text:`Totals by course show where a difference sits. ${K.group} loses ${Q($c)} of its ${Q(K.rawTotal)} hours, more than any other course, so that is where to look first.`},{t:`quick`,id:`q54-course`,question:`${K.group} falls from ${Q(K.rawTotal)} to ${Q(K.cleanTotal)} hours. Which raw rows explain the ${Q($c)}?`,options:[`Row ${Jc.rows[0]} alone, with its ${Q(Jc.amount)} hours`,`Rows ${H(el)}, each for its own reason`,`Every ${K.group} row, a little each`],answer:1,explain:ac.map(e=>`Row ${e.raw}: ${Q(-e.amount)} hours, ${e.why}`).join(`. `)+`.`},{t:`p`,text:`A total that matches proves less than it seems. The hand edits of part a give ${dc.rows} rows on copy B, the right count, but ${Q(dc.hours)} hours, not ${Q(G.clean)}. A row count alone would have passed them. A reconciliation checks every figure it has, and explains each difference by its rows and its reason. Project 5's validation report holds exactly that: the rows, the hours, and every excluded and merged row with its reason.`}]},{id:`d`,title:`Formulas from a model, checked by something else`,minutes:7,blocks:[{t:`p`,text:`A model can write the cleaning for you: a formula, a cleaned file, a recipe. Each is a claim by the thing that wrote it. The course asked ${Z(Sc.length)} small models on a laptop for each, ${Z(Cc)} runs apiece; this part shows what those runs did, not how often any model gets it right.`},{t:`def`,term:`Independent validation`,text:`Checking a result by something other than the thing that made it: a formula by test values whose right answers are known beforehand, a cleaned file by reconciling its figures with the raw file, a recipe by running it on both copies. A model's own account of its work is not a check.`},{t:`p`,text:`A formula cannot run in this page. The page gives the check a person runs in a spreadsheet: the formula beside test values whose right answers the course's own reader of dates worked out, every date of copy A once and a blank.`},{t:`table`,caption:`${Lc(ll.length)} of the ${Gr.length} test values for a date formula, and what a right formula gives`,head:[`In the cell`,`A right formula gives`],rows:ll.map(e=>[e.value||`(blank)`,e.expected||`(blank)`])},{t:`example`,title:`Worked: the check a person runs on a date formula`,blocks:[{t:`p`,text:`First the right answers. The reader takes each test value as ${l} and writes it year first, or INVALID when it is not a real day-first date: ${Gr.length-cl.length-1} give a date, ${Z(cl.length)} give INVALID, one is blank.`},{t:`p`,text:`Then the formula, filled down beside them, and each result checked against the right answer on its row: the comparison is the check, not how sure the model sounded. A formula that turns ${H(cl.map(e=>e.value))} into a date has made up a date the training office never wrote.`}]},{t:`p`,text:pl},{t:`p`,text:`For duplicates, a formula that compares member_id, course and completed_on as text marks rows ${H(Kr)}, and that list is its test. The recipe's last step merges ${Z(oc.length)} pairs, rows ${H(oc.map(e=>`${e.kept} with ${e.merged.join(`, `)}`))}, and excludes rows ${H(nl)}. The pairs ${H(rl.map(e=>`${e.kept} with ${e.merged.join(`, `)}`))} differ as written; earlier steps make them the same.`},{t:`p`,text:vl},{t:`p`,text:`A cleaned file is checked as in part c, by reconciling it with the raw file. Each model was also asked for its own figures of rows and hours.`},{t:`predict`,id:`p54-own`,question:`Copy A has ${U.rawRows} raw rows. How many of the ${Z(J.length)} ${yl.length?`finished `:``}cleaned files of copy A state that count?`,options:[`All ${Z(J.length)}: counting rows is the easy part`,`Some of them`,`None of them`],answer:bl.length===J.length?0:bl.length===0?2:1,explain:`${bl.length===0?`None`:Lc(bl.length)} of them: the counts they state run from ${Math.min(...xl)} to ${Math.max(...xl)}${Sl.length?`, and ${Z(Sl.length)} state${Sl.length===1?`s`:``} none`:``}. A model's count of the rows it was given is a claim like any other.`},{t:`table`,caption:`Each recorded cleaned file of copy A, its figures as one reader reads them, against the reconciliation`,head:[`Run`,`Raw rows`,`Clean rows`,`Hours, raw → clean`],rows:[...Fc.map(({model:e,seed:t,judgment:n})=>kc({model:e,seed:t})?[`${e}, seed ${t}`,`cut off`,`not read`,`not read`]:[`${e}, seed ${t}`,n.raw===null?`none stated`:String(n.raw),n.clean===null?`none stated`:String(n.clean),n.hours?`${Q(n.hours[0])} → ${Q(n.hours[1])}`:`none stated`]),[`Copy A, reconciled by the course's program`,String(U.rawRows),String(U.cleanRows),`${Q(G.raw)} → ${Q(G.clean)}`]]},{t:`p`,text:`Figures that agree with each other are not a check either. ${ul(Y)} lists ${Y.out} rows left out and ${Z(Y.merged)} merged, and keeps ${Y.kept}: ${Y.kept+Y.out+Y.merged}, the very count of raw rows it states. Its figures balance, for a file of ${Y.raw} rows that copy A is not. ${Oc.length===0?`And none of the ${Z(Dc.length)} finished cleaned files, of either copy, writes`:`Only ${Z(Oc.length)} of the ${Z(Dc.length)} finished cleaned files, of either copy, write`} the export's ${Q(G.raw)} hours anywhere.`},{t:`p`,text:El},{t:`callout`,tone:`limit`,title:`What this unit does not do`,text:[`Formulas are not run here; the page gives the test values, and calls no formula right until it has been checked against them.`,`Copy B is the only second copy. A recipe that gives the reference set on both copies has passed one test of order, not every test a later export could bring.`]}]},{id:`reconcile`,title:`Account for every row and every hour`,minutes:7,closeup:!0,blocks:[{t:`p`,text:`The bench holds copy A as exported and the clean file the reference recipe makes of it. It sets rows and total hours side by side, raw against clean, and both by course. Below them is a list of lines, each a group of raw rows and the hours they hold. Some lines explain where rows went. Others are true of the export but explain nothing.`},{t:`def`,term:`Unexplained difference`,text:`What is left of the difference between raw and clean once every chosen line is taken off. A reconciliation is finished when it is zero for every figure: rows, and each total.`},{t:`p`,text:`The bench starts with the ${Z(W.length-1)} exclusion reasons ticked. They take ${U.excluded} rows and ${Q(Qc)} hours off the raw figures, which leaves ${ec.rowsLeft} rows and ${Q(ec.totalLeft)} hours against the clean file's ${U.cleanRows} and ${Q(G.clean)}. ${Lc(ec.rowsLeft-U.cleanRows)} rows and ${Q(ec.totalLeft-G.clean)} hours are still unexplained.`},{t:`predict`,id:`p54-blank`,question:`Row ${H(ol.rows)} is on the list: a Complete First Aid record with no hours. Does ticking it help?`,options:[`Yes: a record with no hours is missing data, so it must be counted`,`No: row ${H(ol.rows)} is in the clean file with its blank, so it removes no row and no hours`,`Yes for the rows, but not for the hours`],answer:1,explain:`${ol.why} Ticking it would take a row off the raw count that is still in the clean count.`},{t:`p`,text:`The same goes for rows ${H(sl.rows)}, whose member is not on the personnel roster. That is what unit 5.1's join finds; the recipe keeps both rows, so they explain no difference here.`},{t:`p`,text:`To see a line's rows, press its "Show rows" button. The grid shows those raw rows as exported, and the list under it says, row by row, how many hours each took out of the total and where it went. A course has the same button, for its rows that are not clean rows of their own.`},{t:`p`,text:`The task: tick exactly the lines that account for every row and every hour, then check. A line that explains nothing makes a figure wrong as surely as a line left out.`},{t:`experiment`,id:`recon-bench`}]},{id:`second-copy`,title:`The same cleaning on a second copy`,minutes:8,closeup:!0,blocks:[{t:`p`,text:`The bench holds both copies of the export and ways of cleaning them: the reference recipe, the hand edits from part a, and the ${Z(q.length)} recipes the models wrote. Pick one, pick a copy, and run it. The bench compares what comes out with the reference set, record by record, and raw row by raw row in copy A's numbers.`},{t:`def`,term:`Reference set`,text:`The clean file the reference recipe makes of copy A: ${U.cleanRows} records, each with the raw rows behind it. A result matches it when it holds the same records, each traced to the same raw rows.`},{t:`p`,text:`Run the hand edits on copy A first. They give the reference set's ${U.editsA.sameRecords} records, but only ${U.editsA.sameRaw} are traced to the same raw rows. The other ${Z(U.editsA.rawDiffers.length)} are the merged pairs: the recipe's row for raw rows ${H(tl.rows)} says it stands for both, while the edits deleted row ${tl.merged[0]} and kept row ${tl.kept} alone. The edits keep the records and lose where they came from.`},{t:`predict`,id:`p54-copyb`,question:`Now run the same ${U.edits} edits on copy B. How many of the ${U.editsB.rows} rows are records of the reference set?`,options:[`All ${U.editsB.rows}: the edits are the same`,`${Lc(U.editsB.sameRecords)}`,`About half`],answer:1,explain:`Each edit lands on whatever record copy B has in that place. ${Lc(U.editsB.sameRecords)} rows end up as reference records, and ${U.editsB.rows-U.editsB.sameRecords} do not.`},{t:`p`,text:`The recipe does not care where a record sits. On copy B it gives all ${U.recipeB.sameRecords} reference records, each traced to the same raw rows once copy B's numbers are read as copy A's.`},{t:`p`,text:`On two copies, any way of cleaning ends one of four ways: the reference set on both; the same set on both, but not the reference set; a different set on each copy; or it cannot be run at all. Only the first is a recipe that repeats the course's cleaning. The second repeats, and is wrong; the third depends on the order of the rows.`},{t:`quick`,id:`q54-four`,question:`A recipe gives as many rows on copy B as on copy A, but the records differ between the two. Which of the four is it?`,options:[`The reference set on both`,`A different set on each copy`,`Cannot be run`],answer:1,explain:`The same count with different records is a different set on each copy: something in it depends on the order of the rows.`},{t:`p`,text:`Each recipe a model wrote is there with its reply, as recorded. The bench asks about ${Z(Tc.length)} of them, the one with the fewest problems from each model; load the others and run them too.`},{t:`experiment`,id:`copy-bench`}]}],check:[{q:`What makes a recipe give the same result on a second copy whose rows are in another order?`,options:[`Each step names a field and a rule, never a row`,`It is saved as JSON`,`It has a log`],answer:0,why:[`Right: a rule finds its values wherever they sit.`,`JSON is how it is stored; a list of position edits can be JSON too.`,`A log records what a run did; it does not make the next run the same.`]},{q:`Copy A's ${U.rawRows} raw rows become ${U.cleanRows} clean rows with ${U.excluded} exclusions. What accounts for the rest?`,options:[`Rows the recipe lost`,`Nothing: the reconciliation does not balance`,`${Lc(U.merged)} rows merged into rows they repeat, each listed in the clean row that holds it`],answer:2,why:[`No row is lost: each is a clean row, excluded, or merged.`,`It balances once the ${Z(U.merged)} merged rows are counted.`,`Right: provenance says where each one went.`]},{q:`Why is the data dictionary written before the cleaning?`,options:[`It is shorter that way`,`The rules must come from what the file should hold, not from the data being cleaned`,`A program needs it to read the file`],answer:1,why:[`Length has nothing to do with it.`,`Right: a range read off copy A would let row ${Jc.rows[0]}'s ${Q(Jc.amount)} hours through.`,`A program can read a CSV file without one; it cannot tell what is wrong without one.`]},{q:`What makes a check of a model's cleaned file independent?`,options:[`Asking the model to check its own work`,`Asking a second model`,`Reconciling its figures with the raw file by the course's own program`],answer:2,why:[`The thing that made it is not a check on it.`,`A second model is another claim, not a check against the data.`,`Right: something other than the thing that made it, working from the raw file.`]},{q:`The hand edits give ${dc.rows} rows on copy B. Which figure shows they are wrong?`,options:[`The row count`,`The hours: ${Q(dc.hours)} against ${Q(G.clean)}`,`Neither`],answer:1,why:[`The count is ${dc.rows}, the same as the recipe's.`,`Right: and record by record, most of the rows are not the reference set's.`,`The hours give it away, and so does a comparison of records.`]}],terms:[{term:`Transformation recipe`,def:`The ordered steps that turn a raw file into a clean one, each naming a field and a rule, readable by a person and run by a program.`},{term:`Transformation log`,def:`What each step did on one run: values changed and flagged, rows removed or merged.`},{term:`Position edit`,def:`A change that names a row by its place in the file; right only for the file it was made on.`},{term:`The same result`,def:`The same records, each traced to the same raw rows; row order and row counts do not decide it.`},{term:`Data dictionary`,def:`A document beside a data file that says, for each field, its name, meaning, type, how it is written, its allowed values and what a blank means.`},{term:`Reconciliation`,def:`Showing that two sets of figures agree once every difference is explained, row by row.`},{term:`Provenance`,def:`Where something came from; for a clean row, the raw rows it was made from.`},{term:`Independent validation`,def:`Checking a result by something other than the thing that made it.`},{term:`Unexplained difference`,def:`What is left of a difference once every chosen line is taken off.`},{term:`Reference set`,def:`The clean records the reference recipe makes of copy A, each with its raw rows.`}],feeds:`Project 5, the Data Cleaning Tool: its transformation_recipe.json runs on copy A and copy B and gives the same records traced to the same raw rows (A1); its validation report reconciles rows and total hours between raw and clean, each difference traced to its rows and reason (A3); its schema.json is the clean file's dictionary.`},Ol={kind:`recon-bench`,id:`recon-bench`,title:`Account for every row and every hour`,intro:`Copy A has ${U.rawRows} raw rows; the reference recipe keeps ${U.cleanRows}. The bench sets rows and total hours side by side, raw against clean, and by course. Each line below is a group of raw rows with the hours they hold. Tick the lines that account for every row and every hour between raw and clean, and check. Show a line's rows, or a course's, to see them in the grid.`,note:ve,table:p,recipe:f,field:`hours`,unit:`hours`,group:{field:`course`,after:nc,label:`course`},short:lc,decoys:xc,order:[`removed-1`,`removed-2`,`kept-blank`,`removed-3`,`merged`,`removed-4`,`off-roster`,`removed-5`,`removed-6`],start:[`removed-1`,`removed-2`,`removed-3`,`removed-4`,`removed-5`,`removed-6`],fields:c,close:`Exclusions alone leave rows unexplained: a merged row is a copy of a record the clean file keeps, not a row excluded for a fault, so it is on no list of exclusions, and only the clean row that holds it says where it went. A reconciliation that balances both figures, each difference traced to its raw row, is what Project 5's validation report holds.`,basis:`copy A of the Week 5 training export (fictional), the reference recipe (src/content/week05/recipe.ts) and the reconciliation of the cleaning library.`},kl=e=>`rec-`+e.model.replace(/[^a-z0-9]+/gi,`-`)+`-`+e.seed,Al=[{id:`reference`,label:`The reference recipe`,what:`${U.steps} steps, each naming a field and a rule (unit 5.2's recipe)`,method:{kind:`recipe`,text:js}},{id:`edits`,label:`Hand edits made on copy A`,what:`${U.edits} edits, each naming a row by its place: ${U.editSets} cells set, ${U.editRemoves} rows deleted`,method:{kind:`edits`,edits:Ps}},...q.map(e=>({id:kl(e),label:`Recipe by ${e.model}, seed ${e.seed}`,what:e.cutOff?`Cut off by the runtime at ${wc(e.cap)} tokens, the recording's cap on a reply: the model had not stopped, so this is not a finished reply`:`A recorded reply of ${wc(e.tokens)} tokens`,method:{kind:`recipe`,text:e.reply},recorded:{model:e.model,seed:e.seed,cutOff:e.cutOff,reply:e.reply}}))],jl={kind:`copy-bench`,id:`copy-bench`,title:`The same cleaning on a second copy`,intro:`Copy B holds copy A's ${U.rawRows} records in another order. Pick a way of cleaning and a copy, and run it. The bench compares what comes out with the reference set, the ${U.cleanRows} records the reference recipe makes of copy A: record by record, and raw row by raw row in copy A's numbers. Besides the reference recipe and the hand edits, it holds the ${q.length} recipes the models wrote, as recorded. Run each way you are asked about on both copies, then say what it gives.`,note:ve,copyA:p,copyB:we,orderB:o,reference:_.output,methods:Al,ask:[`reference`,`edits`,...Tc.map(kl)],fields:c,close:`Rules that name a field carry to any copy; edits that name a row carry only to the file they were made on. A row count would have passed the edits on copy B; record by record, with each record traced to its raw rows, they fail. A recipe a model wrote is a claim until the library has read it and run it on both copies. That comparison is Project 5's test of its recipe.`,basis:`copies A and B of the Week 5 training export (fictional), the reference recipe and the cleaning library.`},Ml=[Ol,jl],$=e=>String(Math.round(e*100)/100),Nl=f.steps,Pl=h.find(e=>e.field===`hours`).rule,Fl=e=>{let t=Nl[e-1];return`field`in t?`${t.op}, ${t.field}`:t.op===`exclude`?`exclude, ${t.when.map(e=>e.field).join(` or `)}`:t.op},Il=W.filter(e=>e.kind!==`merged`),Ll=W.find(e=>e.kind===`merged`),Rl=e=>e.reduce((e,t)=>e+t.rows.length,0),zl=e=>$(e.reduce((e,t)=>e+t.amount,0)),Bl=W.find(e=>e.rows.length===1&&e.amount===Math.max(...W.map(e=>e.amount))),Vl=oc.find(e=>e.kept===sc.from),Hl=$(G.raw-G.clean),Ul={lecture:`5.4`,segment:`a`,subtitle:`Write the cleaning down as steps that name fields, keep a log of each run, and see why hand edits made on copy A fail on copy B.`,hud:[{id:`copy`,label:`Copy cleaned`,icon:`database`},{id:`rows`,label:`Clean rows`,icon:`list`},{id:`same`,label:`Reference records`,icon:`check`}],legend:[{kind:`data`,label:`Rows`},{kind:`ask`,label:`Steps`},{kind:`bad`,label:`Records that differ`}],goals:[{text:`Say what a transformation recipe is`,step:2},{text:`Read what a run did from its log`,step:5},{text:`Say why edits that name rows fail on copy B`,step:8},{text:`Say when two clean files are the same result`,step:9}],ents:[{id:`raw`,kind:`store`,at:[-3.8,-.95],label:`Copy A`,icon:`database`,hue:`sand`},{id:`run`,kind:`block`,at:[-1.9,-.95],label:`Run`,icon:`cpu`,hue:`blue`},{id:`clean`,kind:`store`,at:[0,-.95],label:`Clean file`,icon:`database`,hue:`sage`},{id:`compare`,kind:`block`,at:[1.9,-.95],label:`Compare`,icon:`scale`,hue:`violet`},{id:`recipe`,kind:`doc`,at:[-1.9,.95],label:`Recipe`,sub:`${U.steps} steps`,hue:`gold`},{id:`log`,kind:`doc`,at:[0,.95],label:`Log`,hue:`orange`}],links:[{id:`a-r`,from:`raw`,to:`run`},{id:`r-c`,from:`run`,to:`clean`},{id:`p-r`,from:`recipe`,to:`run`},{id:`r-l`,from:`run`,to:`log`,straight:!0},{id:`c-k`,from:`clean`,to:`compare`}],steps:[{label:`Copy A`,chapter:`problem`,title:`${U.rawRows} raw rows became ${U.cleanRows}: can it be done again?`,from:`Invented data`,changed:[`+ Copy A, a run and its clean file`],stage:{add:[`raw`,`run`,`clean`,`a-r`,`r-c`],flows:[{on:`a-r`,kind:`data`},{on:`r-c`,kind:`data`}],pills:[{at:`raw`,text:`fictional`,side:`s`,tone:`warn`}],hud:{copy:`A`,rows:String(U.cleanRows),same:`not yet`}}},{label:`Recipe`,chapter:`idea`,title:`A recipe: each step names a field and a rule, never a row`,from:`Transformation recipe`,changed:[`+ The recipe`],stage:{add:[`recipe`,`p-r`],flows:[{on:`p-r`,kind:`ask`},{on:`r-c`,kind:`data`}]}},{label:`JSON`,chapter:`technique`,title:`One list: words for a person, JSON for the program`,from:`The course's recipe is one list`,stage:{panel:{title:`transformation_recipe.json`,rows:[{label:`Steps`,value:String(U.steps),strong:!0},...Vc.map(e=>({label:`Step ${e}`,value:Fl(e)}))]}}},{label:`Reuse`,chapter:`technique`,title:`Power Query and OpenRefine keep steps to reuse`,from:`Data tools keep steps`,stage:{panel:null}},{label:`Log`,chapter:`idea`,title:`The log says what each step did on this run`,from:`Transformation log`,changed:[`+ The log of the run`],stage:{add:[`log`,`r-l`],flows:[{on:`r-l`,kind:`data`}],panel:{title:`The log on copy A, by step`,rows:Ns.map(e=>({label:String(e),value:at(Ms[e-1])}))}}},{label:`Predict`,chapter:`try`,title:`The same recipe on copy B`,from:`#p54-log`,changed:[`~ Copy B in place of copy A`],stage:{set:{raw:{label:`Copy B`}},panel:null,hud:{copy:`B`}}},{label:`By hand`,chapter:`problem`,title:`Hand edits: ${U.edits} changes, each naming a row`,from:`The other way to clean is by hand`,changed:[`~ Hand edits in place of the recipe`,`~ Copy A again`],stage:{set:{raw:{label:`Copy A`},recipe:{label:`Hand edits`,sub:`${U.edits} edits`,hue:`rose`}},flows:[{on:`p-r`,kind:`ask`}],hud:{copy:`A`,rows:String(U.editsA.rows),same:[`${U.editsA.sameRecords} of ${U.cleanRows}`,`ok`]}}},{label:`On copy B`,chapter:`insight`,title:`On copy B: ${U.editsB.rows} rows, ${U.editsB.sameRecords} of them reference records`,from:`On copy B the edits still give`,changed:[`+ A comparison with the reference set`,`~ Copy B in place of copy A`],stage:{add:[`compare`,`c-k`],set:{raw:{label:`Copy B`}},flows:[{on:`r-c`,kind:`data`},{on:`c-k`,kind:`bad`}],hud:{copy:`B`,rows:String(U.editsB.rows),same:[`${U.editsB.sameRecords} of ${U.editsB.rows}`,`bad`]},pills:[{at:`compare`,text:`${U.stillInB.length} rows kept that should go`,side:`s`,tone:`bad`}]}},{label:`Same`,chapter:`solution`,title:`The same records, each traced to the same raw rows`,from:`The same result`,changed:[`~ The recipe again, on copy B`],stage:{set:{recipe:{label:`Recipe`,sub:`${U.steps} steps`,hue:`gold`}},flows:[{on:`p-r`,kind:`ask`},{on:`c-k`,kind:`answer`}],hud:{rows:String(U.recipeB.rows),same:[`${U.recipeB.sameRecords} of ${U.cleanRows}`,`ok`]}}},{label:`Why`,chapter:`recap`,title:`Steps kept as rules are the record, and carry to any copy`,from:`Broman and Woo put the reason`,stage:{}}]},Wl={lecture:`5.4`,segment:`b`,subtitle:`The rules of the recipe come from the data dictionary, written before any cleaning, and the clean file needs a dictionary of its own.`,hud:[{id:`rule`,label:`Hours allowed`,icon:`rule`},{id:`hours`,label:`Clean hours`,icon:`clock`}],legend:[{kind:`ask`,label:`Rules`},{kind:`data`,label:`Rows`},{kind:`bad`,label:`A rule read off the data`}],goals:[{text:`Say what a data dictionary records`,step:2},{text:`Trace each step to its rule`,step:3},{text:`See why rules must not come from the data`,step:7},{text:`Say why the clean file needs its own dictionary`,step:8}],ents:[{id:`dict`,kind:`doc`,at:[-3.8,-.95],label:`Dictionary`,hue:`gold`},{id:`recipe`,kind:`doc`,at:[-1.9,-.95],label:`Recipe`,sub:`${U.steps} steps`,hue:`sand`},{id:`run`,kind:`block`,at:[0,-.95],label:`Run`,icon:`cpu`,hue:`blue`},{id:`clean`,kind:`store`,at:[1.9,-.95],label:`Clean file`,icon:`database`,hue:`sage`},{id:`raw`,kind:`store`,at:[0,.95],label:`Copy A`,icon:`database`,hue:`sand`},{id:`cdict`,kind:`doc`,at:[1.9,.95],label:`Clean dictionary`,hue:`gold`}],links:[{id:`d-p`,from:`dict`,to:`recipe`},{id:`p-r`,from:`recipe`,to:`run`},{id:`a-r`,from:`raw`,to:`run`},{id:`r-c`,from:`run`,to:`clean`},{id:`a-p`,from:`raw`,to:`recipe`,dashed:!0},{id:`q-c`,from:`cdict`,to:`clean`,dashed:!0}],steps:[{label:`Rules`,chapter:`problem`,title:`Every rule in the recipe comes from the dictionary`,from:`Every rule in the recipe`,changed:[`+ The dictionary and the recipe`],stage:{add:[`dict`,`recipe`,`d-p`],flows:[{on:`d-p`,kind:`ask`}],hud:{rule:`${Pl.min} to ${Pl.max}`,hours:`not yet`}}},{label:`Dictionary`,chapter:`idea`,title:`What each field should hold, and what a blank means`,from:`Data dictionary`,stage:{}},{label:`Fields`,chapter:`technique`,title:`Broman and Woo's list, and two columns of the office's own`,from:`Their list of what it might contain`,stage:{panel:{title:`Steps that name each field`,rows:Vs.map(e=>({label:e.field,value:e.steps.length?e.steps.join(`, `):`no step`,tone:e.steps.length?`plain`:`warn`}))}}},{label:`Name`,chapter:`insight`,title:`Name has no step: a gap the dictionary shows`,from:`Name has no step`,stage:{pills:[{at:`dict`,text:`name: no step`,side:`s`,tone:`warn`}]}},{label:`From data`,chapter:`problem`,title:`What if the range for hours came from copy A?`,from:`The dictionary has to come before`,changed:[`+ Copy A, a run and its clean file`,`~ The range read off copy A`],stage:{add:[`run`,`clean`,`raw`,`p-r`,`a-r`,`r-c`,`a-p`],set:{dict:{state:`dim`}},flows:[{on:`a-p`,kind:`bad`},{on:`a-r`,kind:`data`}],hud:{rule:[`${$(Ws.min)} to ${$(Ws.max)}`,`warn`]},panel:null}},{label:`Predict`,chapter:`try`,title:`A range read off the data`,from:`#p54-range`,stage:{}},{label:`Faults`,chapter:`insight`,title:`Read off the data, the range lets row ${Bl.rows[0]}'s ${$(Bl.amount)} hours through`,from:`Data cannot say`,stage:{flows:[{on:`r-c`,kind:`bad`}],hud:{hours:[$(Js.cleanHours),`bad`]},pills:[{at:`clean`,text:`row ${H(Js.kept)} kept: ${$(Bl.amount)} hours`,side:`n`,tone:`bad`}]}},{label:`Clean dict`,chapter:`solution`,title:`The clean file gets a dictionary of its own`,from:`The clean file needs a dictionary`,changed:[`- The range read off copy A`,`+ The clean file's dictionary`],stage:{remove:[`a-p`],add:[`cdict`,`q-c`],set:{dict:{state:`idle`}},flows:[{on:`d-p`,kind:`ask`},{on:`q-c`,kind:`ask`}],hud:{rule:`${Pl.min} to ${Pl.max}`,hours:[$(G.clean),`ok`]},panel:{title:`The clean file's ${Xs.written} dates`,rows:[{label:`Read as DD/MM/YYYY`,value:`${Xs.refusedAsRaw} refused`,tone:`bad`},{label:`Read as YYYY-MM-DD`,value:`${Xs.refusedAsClean} refused`,tone:`ok`}]}}},{label:`Quick`,chapter:`try`,title:`Which dictionary goes with the clean file?`,from:`#q54-dict`,stage:{panel:null}}]},Gl={lecture:`5.4`,segment:`c`,subtitle:`Account for every raw row and every hour between copy A and the clean file: kept, excluded with a reason, or merged.`,hud:[{id:`rows`,label:`Rows unexplained`,icon:`list`},{id:`hours`,label:`Hours unexplained`,icon:`clock`}],legend:[{kind:`data`,label:`Rows and hours`},{kind:`answer`,label:`A balance`},{kind:`bad`,label:`Left unexplained`}],goals:[{text:`Say what reconciliation shows`,step:2},{text:`Balance rows and hours, line by line`,step:4},{text:`Trace a merged row through provenance`,step:7},{text:`Find where a total fell, by course`,step:8}],ents:[{id:`raw`,kind:`store`,at:[-3.8,-.95],label:`Copy A`,icon:`database`,hue:`sand`},{id:`run`,kind:`block`,at:[-1.9,-.95],label:`Run`,icon:`cpu`,hue:`blue`},{id:`clean`,kind:`store`,at:[0,-.95],label:`Clean file`,icon:`database`,hue:`sage`},{id:`excl`,kind:`doc`,at:[-1.9,.95],label:`Exclusions`,hue:`rose`},{id:`recon`,kind:`block`,at:[0,.95],label:`Reconcile`,icon:`scale`,hue:`violet`},{id:`report`,kind:`doc`,at:[1.9,.95],label:`Report`,hue:`orange`}],links:[{id:`a-r`,from:`raw`,to:`run`},{id:`r-c`,from:`run`,to:`clean`},{id:`r-x`,from:`run`,to:`excl`},{id:`c-q`,from:`clean`,to:`recon`},{id:`x-q`,from:`excl`,to:`recon`},{id:`q-p`,from:`recon`,to:`report`}],steps:[{label:`Where`,chapter:`problem`,title:`${U.rawRows} rows in, ${U.cleanRows} out, and ${Hl} hours fewer: where?`,from:`A clean file has fewer rows`,changed:[`+ Copy A, the run and the clean file`],stage:{add:[`raw`,`run`,`clean`,`a-r`,`r-c`],flows:[{on:`a-r`,kind:`data`},{on:`r-c`,kind:`data`}],pills:[{at:`raw`,text:`fictional`,side:`s`,tone:`warn`}],hud:{rows:[String(U.rawRows-U.cleanRows),`warn`],hours:[Hl,`warn`]}}},{label:`Reconcile`,chapter:`idea`,title:`Every difference explained by its rows and a reason`,from:`Reconciliation`,changed:[`+ The reconciliation`],stage:{add:[`recon`,`c-q`],flows:[{on:`c-q`,kind:`data`}]}},{label:`Lines`,chapter:`technique`,title:`Each group of rows that left, with the hours it held`,from:`Where copy A's`,changed:[`+ The exclusions, with their reasons`],stage:{add:[`excl`,`r-x`,`x-q`],flows:[{on:`r-x`,kind:`data`},{on:`x-q`,kind:`data`}],panel:{title:`Where the rows went`,rows:[{label:`Clean file`,value:`${U.cleanRows} rows, ${$(G.clean)} h`,tone:`ok`},{label:`Excluded, ${Il.length} reasons`,value:`${Rl(Il)} rows, ${zl(Il)} h`},{label:`Merged`,value:`${Ll.rows.length} rows, ${$(Ll.amount)} h`,tone:`info`},{label:`Raw export`,value:`${U.rawRows} rows, ${$(G.raw)} h`,strong:!0}]}}},{label:`Balance`,chapter:`insight`,title:`${U.cleanRows} + ${U.excluded} + ${U.merged} = ${U.rawRows} rows, and the hours balance too`,from:`${U.cleanRows} kept`,stage:{flows:[{on:`c-q`,kind:`answer`},{on:`x-q`,kind:`answer`}],hud:{rows:[`0`,`ok`],hours:[`0`,`ok`]}}},{label:`Predict`,chapter:`try`,title:`Clean rows and exclusions, and nothing else`,from:`#p54-merged`,stage:{panel:null}},{label:`Derived`,chapter:`idea`,title:`Provenance: the raw rows each clean row came from`,from:`Provenance`,stage:{pills:[{at:`raw`,text:`entity`,side:`s`,tone:`info`},{at:`run`,text:`activity`,side:`n`,tone:`info`},{at:`clean`,text:`entity`,side:`n`,tone:`info`}]}},{label:`Row 3`,chapter:`technique`,title:`One clean row, raw rows ${H(Vl.rows)}: its hours count once`,from:`The cleaning library keeps that derivation`,stage:{pills:[{at:`clean`,text:`from raw rows ${H(Vl.rows)}`,side:`n`,tone:`info`}]}},{label:`Courses`,chapter:`technique`,title:`By course: ${K.group} loses the most hours`,from:`Rows and hours by course`,stage:{panel:{title:`Hours by course, raw → clean`,rows:rc.map(e=>({label:e.group,value:`${$(e.rawTotal)} → ${$(e.cleanTotal)}`,tone:e.group===K.group?`warn`:`plain`}))}}},{label:`Quick`,chapter:`try`,title:`Which rows explain ${K.group}'s fall?`,from:`#q54-course`,stage:{panel:null}},{label:`Report`,chapter:`solution`,title:`Check every figure, not the row count alone`,from:`A total that matches proves less`,changed:[`+ The validation report`],stage:{add:[`report`,`q-p`],flows:[{on:`q-p`,kind:`answer`}],pills:[{at:`report`,text:`edits on copy B: ${$(dc.hours)} hours`,side:`s`,tone:`bad`}]}}]},Kl=[{id:`model`,kind:`block`,at:[-1.9,-.95],label:`Model`,icon:`sparkles`,hue:`violet`},{id:`claim`,kind:`doc`,at:[0,-.95],label:`Formula`,hue:`sand`},{id:`check`,kind:`block`,at:[1.9,-.95],label:`Check`,icon:`check`,hue:`blue`},{id:`program`,kind:`block`,at:[-1.9,.95],label:`Date reader`,icon:`calculator`,hue:`sage`},{id:`known`,kind:`doc`,at:[0,.95],label:`Test values`,sub:`${Gr.length} values`,hue:`gold`}],ql=[{id:`m-c`,from:`model`,to:`claim`},{id:`c-k`,from:`claim`,to:`check`},{id:`p-n`,from:`program`,to:`known`},{id:`n-k`,from:`known`,to:`check`,straight:!0}],Jl=(e,t)=>`${e} of ${t}`,Yl=Nc.filter(e=>!e.judgment.holdsInvalid).length,Xl=Pc.filter(e=>e.judgment.keys).length,Zl=J.filter(e=>e.judgment.raw===U.rawRows).length,Ql=J.flatMap(e=>e.judgment.raw===null?[]:[e.judgment.raw]),$l=Fc.length-J.length,eu=q.filter(e=>e.cutOff),tu=[Ul,Wl,Gl,{lecture:`5.4`,segment:`d`,subtitle:`A model's formula, cleaned file or recipe is a claim. Check each with something that did not make it: test values, a reconciliation, the library.`,hud:[{id:`claim`,label:`The claim`,icon:`sparkles`},{id:`checked`,label:`Checked by`,icon:`check`}],legend:[{kind:`answer`,label:`A model's claim`},{kind:`data`,label:`Known answers`},{kind:`bad`,label:`Fails the check`}],goals:[{text:`Say what makes a check independent`,step:2},{text:`Check a formula against known answers`,step:3},{text:`Check a cleaned file against the raw file`,step:8},{text:`See what the library makes of a recorded recipe`,step:10}],ents:Kl,links:ql,steps:[{label:`Claims`,chapter:`problem`,title:`A formula, a cleaned file, a recipe: each a claim`,from:`A model can write the cleaning`,changed:[`+ A model and the formula it writes`],stage:{add:[`model`,`claim`,`m-c`],flows:[{on:`m-c`,kind:`answer`}],hud:{claim:`a formula`,checked:[`nothing yet`,`warn`]},pills:[{at:`model`,text:`${Sc.length} models, ${Cc} runs each`,side:`n`,tone:`info`}]}},{label:`Separate`,chapter:`idea`,title:`Check it by something other than the thing that made it`,from:`Independent validation`,changed:[`+ A check`],stage:{add:[`check`,`c-k`],flows:[{on:`c-k`,kind:`answer`}],hud:{checked:[`something else`,`info`]}}},{label:`Known`,chapter:`technique`,title:`Test values whose right answers the course's reader gives`,from:`A formula cannot run in this page`,changed:[`+ The course's date reader and its test values`],stage:{add:[`program`,`known`,`p-n`,`n-k`],flows:[{on:`p-n`,kind:`data`},{on:`n-k`,kind:`data`}],hud:{checked:[`${Gr.length} test values`,`info`]},pills:[{at:`known`,text:`right answers known first`,side:`s`,tone:`info`}]}},{label:`Dates`,chapter:`insight`,title:`Read as text, a date formula settles little`,from:`Read as text, the recorded date formulas`,stage:{set:{claim:{state:`active`}},hud:{claim:`date formulas`},pills:[{at:`claim`,text:`${Jl(Yl,Nc.length)} never write INVALID`,side:`n`,tone:Yl?`bad`:`plain`}]}},{label:`Dupes`,chapter:`technique`,title:`A duplicates formula is tested against its own list of rows`,from:`For duplicates`,changed:[`~ The test: the rows a text match marks`],stage:{set:{program:{label:`Library`,icon:`cpu`},known:{label:`Rows to mark`,sub:`${Kr.length} rows`}},hud:{claim:`duplicates formulas`,checked:[`the rows to mark`,`info`]},pills:[{at:`known`,text:`rows ${H(Kr)}`,side:`s`,tone:`info`},{at:`claim`,text:`${Jl(Xl,Pc.length)}: keys row by row`,side:`n`,tone:`warn`}]}},{label:`Cleaned`,chapter:`idea`,title:`A cleaned file is checked by reconciling it with the raw file`,from:`A cleaned file is checked as in part c`,changed:[`~ The claim: a cleaned file`,`~ The check: the reconciliation of copy A`],stage:{set:{claim:{label:`Cleaned file`},program:{label:`Reconciliation`,icon:`scale`},known:{label:`Copy A`,sub:`${U.rawRows} rows, ${$(G.raw)} h`}},flows:[{on:`m-c`,kind:`answer`},{on:`p-n`,kind:`data`}],hud:{claim:`cleaned files of copy A`,checked:[`the reconciliation`,`info`]}}},{label:`Predict`,chapter:`try`,title:`How many state copy A's ${U.rawRows} raw rows?`,from:`#p54-own`,stage:{}},{label:`Figures`,chapter:`insight`,title:`What each cleaned file states, against the reconciliation`,from:`Each recorded cleaned file`,stage:{flows:[{on:`p-n`,kind:`data`},{on:`c-k`,kind:`bad`},{on:`n-k`,kind:`data`}],panel:{title:`Raw rows, as stated`,rows:[{label:`Copy A, reconciled`,value:`${U.rawRows} rows, ${$(G.raw)} h`,strong:!0},{label:`Files that state ${U.rawRows}`,value:Jl(Zl,J.length),tone:Zl?`plain`:`bad`},{label:`Counts stated`,value:`${Math.min(...Ql)} to ${Math.max(...Ql)}`},{label:`Files that state none`,value:String(J.length-Ql.length)},...$l?[{label:`Cut off, not read`,value:String($l),tone:`warn`}]:[]]}}},{label:`Balance`,chapter:`insight`,title:`Figures that agree with each other are not a check`,from:`Figures that agree with each other`,stage:{panel:null,pills:[{at:`claim`,text:`${Y.kept} + ${Y.out} + ${Y.merged} = ${Y.raw}, not ${U.rawRows}`,side:`n`,tone:`bad`}]}},{label:`Recipes`,chapter:`solution`,title:`A recipe is read and run by the library, on both copies`,from:`A recipe is checked by the cleaning library`,changed:[`~ The claim: a recipe`,`~ The check: the library, on copies A and B`],stage:{set:{claim:{label:`Recipe`},program:{label:`Library`,icon:`cpu`},known:{label:`Copies A and B`,sub:`${U.cleanRows} reference records`}},flows:[{on:`c-k`,kind:`answer`},{on:`n-k`,kind:`data`}],hud:{claim:`recorded recipes`,checked:[`the library`,`info`]},panel:{title:`The ${q.length} recorded recipes`,rows:[...Object.keys(et).flatMap(e=>{let t=q.filter(t=>t.outcome===e).length;return t?[{label:et[e],value:String(t),tone:e===`reference-both`?`ok`:`bad`}]:[]}),...eu.length?[{label:`Cut off at ${wc(eu[0].cap)} tokens`,value:String(eu.length),tone:`warn`}]:[]]}}},{label:`Limits`,chapter:`recap`,title:`What this unit does not do`,from:`What this unit does not do`,stage:{panel:null}}]}],nu=e=>String(Math.round(e*100)/100),ru=xc.find(e=>e.id===`off-roster`),iu=[{lecture:`5.4`,segment:`reconcile`,subtitle:`Raw against clean, rows and hours: tick the lines that leave nothing unexplained, and none that explain nothing.`,hud:[{id:`rows`,label:`Rows unexplained`,icon:`list`},{id:`hours`,label:`Hours unexplained`,icon:`clock`}],legend:[{kind:`data`,label:`Rows and hours`},{kind:`bad`,label:`Left unexplained`}],goals:[{text:`Say when a reconciliation is finished`,step:2},{text:`See what the exclusions leave unexplained`,step:3},{text:`Leave out lines that explain nothing`,step:5},{text:`Balance rows and hours on the bench`,step:8}],ents:[{id:`raw`,kind:`store`,at:[-3.8,-.95],label:`Copy A`,icon:`database`,hue:`sand`},{id:`lines`,kind:`block`,at:[-1.9,-.95],label:`Lines`,icon:`list`,hue:`rose`},{id:`bench`,kind:`block`,at:[0,-.95],label:`Balance`,icon:`scale`,hue:`violet`},{id:`grid`,kind:`doc`,at:[1.9,-.95],label:`Rows shown`,hue:`blue`},{id:`clean`,kind:`store`,at:[-1.9,.95],label:`Clean file`,icon:`database`,hue:`sage`}],links:[{id:`a-l`,from:`raw`,to:`lines`},{id:`l-b`,from:`lines`,to:`bench`},{id:`c-b`,from:`clean`,to:`bench`},{id:`b-g`,from:`bench`,to:`grid`}],steps:[{label:`Bench`,chapter:`problem`,title:`Raw against clean: rows and hours, line by line`,from:`The bench holds copy A`,changed:[`+ Copy A, the clean file, the lines and the balance`],stage:{add:[`raw`,`lines`,`bench`,`clean`,`a-l`,`l-b`,`c-b`],flows:[{on:`a-l`,kind:`data`},{on:`c-b`,kind:`data`}],pills:[{at:`raw`,text:`fictional`,side:`s`,tone:`warn`}],hud:{rows:[String(U.rawRows-U.cleanRows),`warn`],hours:[nu(G.raw-G.clean),`warn`]}}},{label:`Zero`,chapter:`idea`,title:`Finished when nothing is left unexplained, in every figure`,from:`Unexplained difference`,stage:{}},{label:`Start`,chapter:`technique`,title:`Six exclusions ticked: ${ec.rowsLeft-U.cleanRows} rows, ${nu(ec.totalLeft-G.clean)} hours to explain`,from:`The bench starts`,stage:{flows:[{on:`l-b`,kind:`data`}],hud:{rows:[String(ec.rowsLeft-U.cleanRows),`bad`],hours:[nu(ec.totalLeft-G.clean),`bad`]}}},{label:`Predict`,chapter:`try`,title:`A record with no hours`,from:`#p54-blank`,stage:{}},{label:`Roster`,chapter:`insight`,title:`True of the export, and still no difference explained`,from:`The same goes for rows`,stage:{pills:[{at:`clean`,text:`rows ${H(ru.rows)} explain nothing`,side:`w`,tone:`warn`}]}},{label:`Show rows`,chapter:`technique`,title:`Show rows: the raw rows, and where each one went`,from:`To see a line`,changed:[`+ The rows a line or a course stands for`],stage:{add:[`grid`,`b-g`],flows:[{on:`b-g`,kind:`data`}],pills:[]}},{label:`Task`,chapter:`solution`,title:`Tick exactly the lines that leave nothing unexplained`,from:`The task: tick exactly`,stage:{pills:[{at:`bench`,text:`merged rows: ${tc.rows.length}, ${nu(tc.amount)} hours`,side:`n`,tone:`info`}]}},{label:`Try it`,chapter:`try`,title:Ol.title,from:`#recon-bench`,stage:{pills:[]}}]},{lecture:`5.4`,segment:`second-copy`,subtitle:`Run the reference recipe, the hand edits and the models' recipes on both copies, and compare each result with the reference set, record by record.`,hud:[{id:`copy`,label:`Copy`,icon:`database`},{id:`records`,label:`Reference records`,icon:`check`},{id:`raw`,label:`Same raw rows`,icon:`key`}],legend:[{kind:`data`,label:`Rows`},{kind:`ask`,label:`A way of cleaning`},{kind:`bad`,label:`Records that differ`}],goals:[{text:`Say what the reference set is`,step:2},{text:`See records kept without their raw rows`,step:3},{text:`Name the four ways a method can end`,step:6},{text:`Run each way on both copies`,step:8}],ents:[{id:`copy`,kind:`store`,at:[-3.8,-.95],label:`Copy A`,icon:`database`,hue:`sand`},{id:`run`,kind:`block`,at:[-1.9,-.95],label:`Run`,icon:`cpu`,hue:`blue`},{id:`out`,kind:`store`,at:[0,-.95],label:`Result`,icon:`database`,hue:`sage`},{id:`compare`,kind:`block`,at:[1.9,-.95],label:`Compare`,icon:`scale`,hue:`violet`},{id:`method`,kind:`doc`,at:[-1.9,.95],label:`Hand edits`,sub:`${U.edits} edits`,hue:`rose`},{id:`ref`,kind:`store`,at:[1.9,.95],label:`Reference set`,sub:`${U.cleanRows} records`,icon:`database`,hue:`gold`}],links:[{id:`c-r`,from:`copy`,to:`run`},{id:`m-r`,from:`method`,to:`run`},{id:`r-o`,from:`run`,to:`out`},{id:`o-k`,from:`out`,to:`compare`},{id:`f-k`,from:`ref`,to:`compare`}],steps:[{label:`Bench`,chapter:`problem`,title:`Two copies, ways of cleaning, one reference set`,from:`The bench holds both copies`,changed:[`+ A copy, a way of cleaning, a run and its result`],stage:{add:[`copy`,`run`,`out`,`method`,`c-r`,`m-r`,`r-o`],flows:[{on:`c-r`,kind:`data`},{on:`m-r`,kind:`ask`}],pills:[{at:`copy`,text:`fictional`,side:`s`,tone:`warn`}],hud:{copy:`A`,records:`not yet`,raw:`not yet`}}},{label:`Reference`,chapter:`idea`,title:`The reference set: ${U.cleanRows} records, each with its raw rows`,from:`Reference set`,changed:[`+ The reference set and the comparison`],stage:{add:[`ref`,`compare`,`o-k`,`f-k`],flows:[{on:`f-k`,kind:`data`}]}},{label:`Edits on A`,chapter:`technique`,title:`On copy A: the right records, ${U.editsA.rawDiffers.length} without their raw rows`,from:`Run the hand edits on copy A`,stage:{flows:[{on:`r-o`,kind:`data`},{on:`o-k`,kind:`data`}],hud:{records:[`${U.editsA.sameRecords} of ${U.cleanRows}`,`ok`],raw:[`${U.editsA.sameRaw} of ${U.cleanRows}`,`warn`]},pills:[{at:`out`,text:`${U.editsA.rawDiffers.length} records lose a raw row`,side:`n`,tone:`warn`}]}},{label:`Predict`,chapter:`try`,title:`The same edits on copy B`,from:`#p54-copyb`,changed:[`~ Copy B in place of copy A`],stage:{set:{copy:{label:`Copy B`}},hud:{copy:`B`,records:`not yet`,raw:`not yet`},pills:[]}},{label:`Recipe`,chapter:`solution`,title:`The recipe on copy B: all ${U.recipeB.sameRecords}, each with its raw rows`,from:`The recipe does not care`,changed:[`~ The recipe in place of the hand edits`],stage:{set:{method:{label:`Recipe`,sub:`${U.steps} steps`,hue:`gold`}},flows:[{on:`m-r`,kind:`ask`},{on:`o-k`,kind:`answer`}],hud:{records:[`${U.recipeB.sameRecords} of ${U.cleanRows}`,`ok`],raw:[`${U.recipeB.sameRaw} of ${U.cleanRows}`,`ok`]}}},{label:`Four ends`,chapter:`idea`,title:`Four ways a way of cleaning can end on two copies`,from:`On two copies, any way`,stage:{panel:{title:`On copy A and copy B`,rows:[`reference-both`,`same-not-reference`,`differs`,`cannot-run`].map((e,t)=>({label:et[e],tone:t===0?`ok`:`bad`}))}}},{label:`Quick`,chapter:`try`,title:`Same count, other records`,from:`#q54-four`,stage:{panel:null}},{label:`Try it`,chapter:`try`,title:jl.title,from:`#copy-bench`,stage:{}}]}],au=[yn,la,as,Dl],ou=[...bn,...kr,...Ya,...Ml],su=[...Hn,...Xn,...Da,...Ba,...ys,...Es,...tu,...iu];export{ou as week05Experiments,au as week05Lectures,su as week05Stages};