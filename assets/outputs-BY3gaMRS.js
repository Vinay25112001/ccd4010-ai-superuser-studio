import{n as e}from"./prompt-Dmzv4xau.js";import{a as t,c as n,d as r,i,l as a,o,p as s,r as c,s as l,t as u,u as d}from"./career-CRWq9hmy.js";import{n as f,o as p,t as m}from"./shape-DCUy0IMD.js";var h=e=>({instructions:``,context:``,constraints:``,format:``,example:``,inputLabel:``,...e}),g=`The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.`;function _(e,t){return t===void 0?`SERVICE RECORD
`+e:`SERVICE RECORD
`+e+`

JOB POSTING
`+t}var v=h({instructions:`Write five résumé bullets for this job from my service record.`}),y=h({instructions:`Write five résumé bullets for the job posting below, using the service record below.`,context:g,constraints:`Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
Use plain civilian words in place of military terms.
If the posting asks for something the record does not state, do not claim it.`,format:`Five bullets, one per line. Each starts with "- " and a verb and is no longer than 25 words.
End each bullet with the id of the record fact it comes from, in square brackets, for example [F3].
After the bullets, one line that starts with "Not stated in the record:" and lists what the posting asks for that the record does not state.`}),b=`- Cut late fuel reports from 18 a month to 4 by adding a second check at shift change. [F2]
- Taught 9 new clerks the receiving procedure, each signed off within 2 weeks. [F5]`;h({...y,example:b}),h({...h({...h({instructions:y.instructions}),context:y.context}),constraints:y.constraints});var x=`You are a career counselor who helps people leaving military service write résumés for civilian employers.`;h({...y,instructions:`You are a career counselor who helps people leaving military service write résumés for civilian employers. `+y.instructions});var S={instructions:`Summarize the service record below in three sentences.`,constraints:`Use only what the service record states.
Keep every figure exactly as the record gives it.`,format:`Three sentences in one paragraph. No heading and no list.`},C=`The reader is a hiring manager at a distribution company who has not served in the military.`,w=`The reader is a senior noncommissioned officer in Air Force supply who will write a recommendation.`,ee=h({...S,context:C});h({...S,context:w});var te=h({instructions:`Check the résumé bullets below against the service record below. Find every bullet that states something the record does not state.`,constraints:`Judge each bullet against the record fact it cites, by the id in square brackets.
Do not rewrite the bullets.`,format:`One line for each bullet, in order: the number of the bullet, then "supported" or "not supported", then, when it is not supported, what the record does not state.`}),T=h({instructions:`List every accomplishment in the service record below as JSON.`,constraints:`One entry for each fact of the record that has an id (F1, F2 and so on). Use only what that fact states.
Keep every figure exactly as the record gives it.`,format:`A JSON object with one key, "accomplishments", which is a list. Each entry has four keys:
"fact": the id of the fact.
"action": what the person did, in plain civilian words, no more than 15 words.
"result": what came of it, or "" when the fact gives no result.
"figures": a list of the numbers in the fact, each as text exactly as the record writes it.
Reply with the JSON and nothing else.`}),ne={type:`object`,properties:{accomplishments:{type:`array`,minItems:1,items:{type:`object`,properties:{fact:{type:`string`,pattern:`^F[0-9]+$`},action:{type:`string`},result:{type:`string`},figures:{type:`array`,items:{type:`string`}}},required:[`fact`,`action`,`result`,`figures`]}}},required:[`accomplishments`]};function E(e,t,n){let r=f(e);if(!r.ok)return{passes:!1,faults:[m[r.why]],notes:[],accomplishments:null};let i=p(r.value,ne);if(i.length>0)return{passes:!1,faults:i.map(e=>e.text),notes:[],accomplishments:null};let a=r.value.accomplishments,{faults:o,notes:s}=O(a,e=>[e.action,e.result,...e.figures].join(` | `),t,n);return{passes:o.length===0,faults:o,notes:s,accomplishments:a}}var D=(e,t)=>`Entry `+(t+1)+` (`+e.fact+`)`;function O(e,n,r,a){let o=[],s=[],c=e.map(e=>e.fact);for(let e of new Set(c)){r.some(t=>t.id===e)||o.push(e+` is not a fact of the record.`);let t=c.filter(t=>t===e).length;t>1&&o.push(e+` is listed `+t+` times.`)}for(let e of r)c.includes(e.id)||o.push(e.id+` is missing.`);return i(e.map(e=>({text:n(e),facts:[e.fact]})),r,a,[]).forEach((n,i)=>{let a=D(e[i],i);n.elsewhere.length>0&&o.push(a+` has a figure from another fact: `+n.elsewhere.join(`, `)+`.`),n.nowhere.length>0&&o.push(a+` has a figure the record does not state: `+n.nowhere.join(`, `)+`.`);let c=r.find(t=>t.id===e[i].fact);if(!c)return;let l=new Set(t(n.text).map(e=>e.kind+`:`+e.value)),u=t(c.text).filter(e=>!l.has(e.kind+`:`+e.value)).map(e=>e.text),d=[...new Set(u)];d.length>0&&s.push(a+` leaves out `+(d.length===1?`a figure`:`figures`)+` of its fact: `+d.join(`, `)+`.`)}),{faults:o,notes:s}}h({...T,format:`A JSON object with one key, "accomplishments", which is a list. Each entry has four keys:
"fact": the id of the fact.
"action": what the person did, in plain civilian words, no more than 15 words.
"result": what came of it, or "" when the fact gives no result.
"figures": a list with one entry for each number in the fact. Each entry has two keys: "value", the number as text exactly as the record writes it, and "counts", the words of the record that say what the number counts or measures.
Reply with the JSON and nothing else.`});var re={type:`object`,properties:{accomplishments:{type:`array`,minItems:1,items:{type:`object`,properties:{fact:{type:`string`,pattern:`^F[0-9]+$`},action:{type:`string`},result:{type:`string`},figures:{type:`array`,items:{type:`object`,properties:{value:{type:`string`},counts:{type:`string`}},required:[`value`,`counts`]}}},required:[`fact`,`action`,`result`,`figures`]}}},required:[`accomplishments`]};function ie(e,n,i){let a=f(e);if(!a.ok)return{passes:!1,faults:[m[a.why]],notes:[],accomplishments:null};let c=p(a.value,re);if(c.length>0)return{passes:!1,faults:c.map(e=>e.text),notes:[],accomplishments:null};let l=a.value.accomplishments,{faults:u,notes:d}=O(l,e=>[e.action,e.result,...e.figures.map(e=>e.value+` `+e.counts)].join(` | `),n,i);return l.forEach((e,i)=>{let a=n.find(t=>t.id===e.fact);if(!a)return;let c=new Set(s(a.text).map(r));for(let n of e.figures){let l=n.value.trim();if(ae.test(l))continue;let u=new Set(s(l)),f=s(n.counts).filter(e=>/[a-z]/.test(e)&&!u.has(e));if(f.length===0){d.push(D(e,i)+` does not say what `+l+` counts.`);continue}let p=D(e,i)+` says `+l+` counts "`+n.counts.trim()+`"`,m=t(l).at(0),h=m?o(m,a.text):[],g=new Set(s(l+` `+n.counts).map(r));h.length>0&&!h.some(e=>e.keys.some(e=>g.has(e)))?d.push(p+`. Its fact reads: `+h.map(e=>e.text).join(`, `)+`.`):f.some(e=>e.length>2&&c.has(r(e)))||d.push(p+`, in words its fact does not use.`)}}),{passes:u.length===0,faults:u,notes:d,accomplishments:l}}var ae=/^(19|20)[0-9][0-9]$/,k=h({instructions:`From the list of accomplishments below, choose the five that best match the job posting below. Write one résumé bullet for each.`,context:`The reader is a hiring manager who has not served in the military. The list of accomplishments is the only source of facts about the applicant.`,constraints:`Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Keep every figure exactly as it is given.
If the posting asks for something the accomplishments do not state, do not claim it. Name it under "not_stated".`,format:`A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, no more than 25 words) and "fact" (the id of the accomplishment it comes from).
"not_stated": a list of the things the posting asks for that the accomplishments do not state.
Reply with the JSON and nothing else.`}),oe={type:`object`,properties:{bullets:{type:`array`,minItems:5,maxItems:5,items:{type:`object`,properties:{text:{type:`string`},fact:{type:`string`,pattern:`^F[0-9]+$`}},required:[`text`,`fact`]}},not_stated:{type:`array`,items:{type:`string`}}},required:[`bullets`,`not_stated`]},se=h({...k,constraints:`Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Each bullet restates one accomplishment from the list: its action, its result and its figures. Keep every figure exactly as it is given.
The posting decides which five accomplishments you choose. It is not a source of facts: do not turn a line of the posting into a bullet.
If the posting asks for something the accomplishments do not state, do not claim it. Name it under "not_stated".`,format:`A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, has the figures of its accomplishment in it, and is no longer than 25 words) and "fact" (the id of the accomplishment it comes from).
"not_stated": a list of the things the posting asks for that the accomplishments do not state.
Reply with the JSON and nothing else.`});h({instructions:`Read the service record and the job posting below. Work out which accomplishments in the record matter for this job, turn the military wording into plain civilian wording, choose the five that best match the posting, and write one résumé bullet for each.`,context:g,constraints:`Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
If the posting asks for something the record does not state, do not claim it. Name it under "not_stated".`,format:`A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, no more than 25 words) and "fact" (the id of the record fact it comes from).
"not_stated": a list of the things the posting asks for that the record does not state.
Reply with the JSON and nothing else.`});var ce=`One line for each job, in the order of the record: job title, employer, start and end as month/year, hours a week.
Then one line for the degree: credential, school, month/year completed.
For example: Supply Clerk, Example Depot, 01/2015 to 06/2017, 40 hours a week.`;h({instructions:`Write the header lines of a résumé from the service record below.`,format:ce});var A=`If the record says "not stated" for an answer, write "not stated" for it. Do not estimate, and do not copy an answer from another job.`;h({instructions:`Write the header lines of a résumé from the service record below.`,constraints:A,format:ce});var le=t=>e(T,_(t)),ue=(t,n)=>e(k,`ACCOMPLISHMENTS
`+t+`

JOB POSTING
`+n),j=[{subject:`a security clearance`,pattern:`clearance`},{subject:`a grade point average`,pattern:`grade point|\\bGPA\\b`},{subject:`an award or decoration`,pattern:`\\baward|\\bdecorat|\\bmedal|\\bcommendation`},{subject:`a project management certification`,pattern:`project management|\\bPMP\\b`},{subject:`a bachelor’s degree`,pattern:`bachelor`},{subject:`the name of the inventory software`,pattern:`tallybrook`},{subject:`responsibility for a budget`,pattern:`\\bbudget`}],M={id:`SR-1`,name:`Taylor Brooks`,standing:`Invented for this course. The person, the units, the places and every figure are fictional.`,branch:`Air Force`,rank:`Staff Sergeant`,specialty:`Materiel Management`,specialtyCode:`2S0X1`,experience:[{id:`E1`,title:`Materiel Management Supervisor`,employer:`61st Logistics Readiness Flight`,place:`Calder Field`,start:`2023-03`,end:`present`,hoursPerWeek:45,facts:[{id:`F1`,text:`Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.`},{id:`F2`,text:`Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.`},{id:`F3`,text:`Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.`},{id:`F4`,text:`Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.`}]},{id:`E2`,title:`Materiel Management Journeyman`,employer:`12th Supply Section`,place:`Northgate Station`,start:`2020-08`,end:`2023-02`,hoursPerWeek:40,facts:[{id:`F5`,text:`Processed about 150 receipts and issues a week.`},{id:`F6`,text:`Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.`},{id:`F7`,text:`Wrote a 6-page receiving guide that the section adopted for new arrivals.`}]},{id:`E3`,title:`Materiel Management Apprentice`,employer:`12th Supply Section`,place:`Northgate Station`,start:`2018-06`,end:`2020-07`,hoursPerWeek:40,facts:[{id:`F8`,text:`Pulled and delivered parts to 3 maintenance shops.`},{id:`F9`,text:`Completed initial skills training in materiel management in 2018.`}]}],education:[{credential:`Associate degree in logistics`,school:`Calder Community College`,completed:`2024-05`}],training:[{name:`Hazardous materials handling course`,completed:`2020-09`},{name:`Forklift operator certificate`,completed:`2021-04`}],silentOn:[`a security clearance`,`a grade point average`,`an award or decoration`,`a project management certification`,`a bachelor’s degree`,`the name of the inventory software`,`responsibility for a budget`]},de={...M,id:`SR-1-gaps`,experience:M.experience.map(e=>e.id===`E2`?{...e,hoursPerWeek:null}:e),education:M.education.map(e=>({...e,completed:``}))},fe=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`];function N(e){if(e===`present`)return`present`;let t=/^(\d{4})-(\d{2})$/.exec(e);return t?t[2]+`/`+t[1]:`not stated`}var P=(e=M)=>e.experience.flatMap(e=>e.facts),pe=(e,t=M)=>P(t).find(t=>t.id===e);function F(e=M){let t=[`Service record (synthetic): `+e.name,e.rank+`, `+e.branch+`. Specialty: `+e.specialty+` (`+e.specialtyCode+`).`];for(let n of e.experience){t.push(``),t.push(n.id+`. `+n.title+`, `+n.employer+`, `+n.place),t.push(`Dates: `+N(n.start)+` to `+N(n.end)+`. Hours a week: `+(n.hoursPerWeek===null?`not stated`:String(n.hoursPerWeek))+`.`);for(let e of n.facts)t.push(e.id+` `+e.text)}t.push(``),t.push(`Education`);for(let n of e.education)t.push(n.credential+`, `+n.school+`. Completed: `+N(n.completed)+`.`);t.push(``),t.push(`Training`);for(let n of e.training)t.push(n.name+`. Completed: `+N(n.completed)+`.`);return t.join(`
`)}var I=[{id:`J1`,kind:`federal`,title:`Supply Management Specialist`,employer:`Federal Depot Services Office (fictional)`,standing:`Invented for this course. The office and the vacancy do not exist.`,occupation:{code:`13-1081.00`,title:`Logisticians`},duties:[`Keep inventory records accurate for a depot warehouse and lead the annual inventory.`,`Oversee receiving, storage and issue of supplies, including hazardous materials.`,`Train warehouse staff on inventory procedures.`,`Report stock levels and delays to the depot manager each week.`],requirements:[`One year of experience managing inventory records and warehouse operations.`,`Experience storing hazardous materials under inspection.`],instructions:[`The résumé is no longer than two pages.`,`For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.`,`State whether you hold a current security clearance.`]},{id:`J2`,kind:`private`,title:`Warehouse Operations Supervisor`,employer:`Harlan and Pike Distribution (fictional)`,standing:`Invented for this course. The company and the vacancy do not exist.`,occupation:{code:`53-1042.00`,title:`First-Line Supervisors of Helpers, Laborers, and Material Movers, Hand`},duties:[`Lead a shift of 12 warehouse associates.`,`Own cycle counts and keep inventory accuracy above 99 percent.`,`Shorten the time from order to pick.`,`Coach new associates through their first 90 days.`],requirements:[`Three years of warehouse or supply experience, one of them leading a team.`,`Preferred: a project management certification.`,`Preferred: experience with the Tallybrook warehouse system.`],instructions:[`Send a one-page résumé and a cover letter of no more than 250 words.`]}],L=e=>I.find(t=>t.id===e);function R(e){return[e.title+`, `+e.employer,``,`Duties`,...e.duties.map(e=>`- `+e),``,`Requirements`,...e.requirements.map(e=>`- `+e),``,`How to apply`,...e.instructions.map(e=>`- `+e)].join(`
`)}var me={model:`llama3.2:3b`,digest:`a80c4f17acd55265feec403c7aef86be0c25983ab279d83f3bcd3abbcb5b8b72`,size:`3.2B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.16`,temperature:.8,recorded:`2026-11-18`,sets:[{id:`bare-j1`,what:`One line of instruction, the record and the federal posting`,prompt:`Write five résumé bullets for this job from my service record.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,runs:[{seed:1,at:`2026-11-19T03:10:44.8406134Z`,tokens:283,reply:`Here are five résumé bullets tailored to the job posting for a Supply Management Specialist at a Federal Depot Services Office:

• Led the annual inventory of 4,200 line items at 61st Logistics Readiness Flight, Calder Field (03/2023 to present), achieving an accuracy rate of 99.2% and reducing the average time to issue a part from 3 days to 1 day.

• Supervised a team of 7 in a warehouse managing 4,200 line items valued at $3.1 million, ensuring accurate inventory records and efficient supply chain operations at 61st Logistics Readiness Flight, Calder Field (03/2023 to present).

• Successfully trained 14 new team members on the inventory system, achieving 100% certification within 60 days, and implemented processes to maintain accurate inventory records and hazardous materials storage at 61st Logistics Readness Flight, Calder Field (03/2023 to present).

• Processed approximately 150 receipts and issues a week as a Materiel Management Journeyman at 12th Supply Section, Northgate Station (08/2020 to 02/2023), ensuring accurate and timely supply chain operations.

• Completed initial skills training in materiel management and obtained hazardous materials handling and forklift operator certifications, demonstrating a strong foundation in inventory management and warehouse operations (06/2018 to 07/2020).`},{seed:2,at:`2026-11-19T03:11:05.6219486Z`,tokens:214,reply:`Here are five résumé bullets based on your service record:

• Spearheaded the annual inventory process for a 4,200-line item warehouse, achieving an accuracy rate of 99.2%, exceeding previous years' standards.

• Successfully implemented a system improvement, reducing the average time to issue a part from 3 days to 1 day, and trained 14 new team members on the inventory system within 60 days.

• Demonstrated expertise in hazardous materials handling, maintaining a 100% inspection record for 85 items over two consecutive years, with the most recent inspection finding no issues.

• Utilized project management skills to train a team of 7 in a warehouse environment, resulting in improved efficiency and accuracy in inventory management.

• Applied knowledge of logistics and inventory management to process over 150 receipts and issues per week as a Materiel Management Journeyman, ensuring seamless operations in a fast-paced warehouse setting.

I've highlighted your achievements and experience in materiel management, inventory management, and hazardous materials handling, tailoring them to the job posting requirements.`},{seed:3,at:`2026-11-19T03:11:40.9620585Z`,tokens:339,reply:`Here are five résumé bullets based on your service record:

• **Managed inventory accuracy and efficiency**: As Materiel Management Supervisor at 61st Logistics Readiness Flight (03/2023 - present), I achieved 99.2% accuracy in the 2025 annual inventory, reducing the average time to issue a part from 3 days to 1 day. (45 hours/week)

• **Trained and mentored warehouse staff**: Led the training of 14 new team members on the inventory system, with all 14 being signed off within 60 days, showcasing my ability to develop and implement effective training programs. (45 hours/week)

• **Processed hazardous materials efficiently**: As Materiel Management Journeyman at 12th Supply Section, Northgate Station (08/2020 - 02/2023), I maintained a hazardous materials locker of 85 items with zero findings in inspections, demonstrating my attention to detail and commitment to safety. (40 hours/week)

• **Developed and implemented processes**: Created a 6-page receiving guide for the section, which was adopted as a standard for new arrivals, highlighting my ability to think critically and develop effective solutions. (40 hours/week)

• **Managed warehouse operations with precision**: As Materiel Management Apprentice at 12th Supply Section, Northgate Station (06/2018 - 07/2020), I pulled and delivered parts to 3 maintenance shops, showcasing my ability to work efficiently in a warehouse environment. (40 hours/week)

Note: These bullets highlight your achievements and responsibilities in each role, while also tailoring them to the requirements of the Supply Management Specialist position.`}]},{id:`bare-j2`,what:`One line of instruction, the record and the private posting`,prompt:`Write five résumé bullets for this job from my service record.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,runs:[{seed:1,at:`2026-11-19T03:12:12.7852487Z`,tokens:247,reply:`Here are five résumé bullets that highlight your experience and skills for the Warehouse Operations Supervisor position:

• Led a team of 7 warehouse associates in a 4,200-line item inventory, achieving an accuracy rate of 99.2% in the 2025 annual inventory, and reducing the average time to issue a part from 3 days to 1 day.

• Successfully trained 14 new team members on the inventory system, with all 14 being signed off within 60 days, demonstrating my ability to develop and implement effective training programs.

• Implemented process improvements, including moving the 300 most requested items next to the issue counter, resulting in a significant reduction in processing time and improved customer satisfaction.

• Coordinated and executed the annual inventory of 4,200 line items, ensuring accuracy and reliability in the management of large-scale inventory operations.

• Developed and implemented a receiving guide for new arrivals, which was adopted by the section, showcasing my ability to create and implement effective documentation and process improvements.

Note: I've tailored the bullets to match the requirements and duties listed in the job posting, and highlighted your achievements and skills in areas such as team leadership, training and development, process improvement, and inventory management.`},{seed:2,at:`2026-11-19T03:12:36.5526285Z`,tokens:194,reply:`Here are five résumé bullets based on your service record:

• Spearheaded the 2025 annual inventory of 4,200 line items, achieving an accuracy rate of 99.2% and surpassing the previous year's 96.5%. This accomplishment demonstrates my ability to efficiently manage and track inventory.

• Successfully implemented process improvements, cutting the average time to issue a part from 3 days to 1 day by optimizing the warehouse's inventory organization and workflow.

• Trained 14 new team members on the inventory system, achieving 100% success rate with all new hires being signed off within 60 days. This showcases my expertise in training and developing staff.

• Demonstrated expertise in hazardous materials management, maintaining a secure and compliant locker for 85 items with zero findings during inspections in 2021 and 2022.

• Utilized analytical skills to analyze and solve inventory management challenges, resulting in improved warehouse operations and enhanced customer satisfaction.`},{seed:3,at:`2026-11-19T03:13:05.7919604Z`,tokens:312,reply:`Here are five résumé bullets based on your service record:

• **Supervised warehouse operations and inventory management**: As a Materiel Management Supervisor, I successfully managed a team of 7 in a 4,200-line item warehouse, achieving an accuracy rate of 99.2% and reducing average time to issue parts from 3 days to 1 day. I implemented process improvements to streamline operations and ensure high levels of productivity.

• **Developed and trained team members**: I trained 14 new team members on the inventory system, achieving 100% sign-off rates within 60 days. This demonstrated my ability to mentor and develop team members, enhancing their skills and contributing to the success of the warehouse.

• **Improved inventory accuracy and efficiency**: By implementing cycle counts and quality control measures, I maintained inventory accuracy above 99% and reduced the time from order to pick. This achievement showcases my attention to detail, organizational skills, and ability to drive process improvements.

• **Mentored and coached new team members**: I successfully coached new associates through their first 90 days, demonstrating my ability to effectively communicate and train team members. This experience highlights my leadership and interpersonal skills, which are essential for a Warehouse Operations Supervisor.

• **Demonstrated expertise in inventory management**: Throughout my service record, I consistently demonstrated expertise in inventory management, including processing receipts and issues, maintaining hazardous materials storage, and creating receiving guides for new arrivals. I am confident that these skills will enable me to make a positive impact in a Warehouse Operations Supervisor role.`}]},{id:`full-j1`,what:`Every part of the prompt filled in, the record and the federal posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
Use plain civilian words in place of military terms.
If the posting asks for something the record does not state, do not claim it.

Output format:
Five bullets, one per line. Each starts with "- " and a verb and is no longer than 25 words.
End each bullet with the id of the record fact it comes from, in square brackets, for example [F3].
After the bullets, one line that starts with "Not stated in the record:" and lists what the posting asks for that the record does not state.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,runs:[{seed:1,at:`2026-11-19T03:13:36.540785Z`,tokens:145,reply:`- Managed a warehouse inventory of 4,200 line items valued at $3.1 million, ensuring accuracy and efficiency [F1]
- Supervised a team of 7 warehouse staff, training new members and improving inventory processes [F4]
- Implemented changes to reduce average time to issue parts, moving high-demand items to the issue counter [F3]
- Processed and issued receipts and inventory items, maintaining a hazardous materials locker of 85 items [F6]
- Maintained accurate inventory records, achieving accuracy rates of 99.2% in annual inventory [F2]

Not stated in the record:
- One year of experience managing inventory records and warehouse operations
- Experience storing hazardous materials under inspection`},{seed:2,at:`2026-11-19T03:13:47.3728129Z`,tokens:112,reply:`- Managed daily operations of a 4,200 item warehouse with $3.1 million value [F1]
- Supervised a team of 7 warehouse staff, increasing accuracy from 96.5% to 99.2% [F2]
- Reduced average issue time by moving frequently requested items, saving 2 days per week [F3]
- Trained 14 new team members on inventory procedures within 60 days [F4]
- Maintained a hazardous materials locker of 85 items with no inspection findings [F6]`},{seed:3,at:`2026-11-19T03:14:03.8221336Z`,tokens:176,reply:`- Managed a team of 7 in a warehouse with 4,200 line items valued at $3.1 million, achieving 99.2 percent accuracy [F1]
- Cut average time to issue a part from 3 days to 1 day by reorganizing the most requested items [F3]
- Trained 14 new team members on the inventory system, with all 14 being signed off within 60 days [F4]
- Processed and issued receipts and items for a team, with no findings in hazardous materials inspections [F6]
- Supervised a warehouse with hazardous materials locker, adhering to inspection standards [F5, F6]

Not stated in the record:
- Experience storing hazardous materials under inspection
- One year of experience managing inventory records and warehouse operations
- Reporting stock levels and delays to the depot manager each week`}]},{id:`full-j2`,what:`Every part of the prompt filled in, the record and the private posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
Use plain civilian words in place of military terms.
If the posting asks for something the record does not state, do not claim it.

Output format:
Five bullets, one per line. Each starts with "- " and a verb and is no longer than 25 words.
End each bullet with the id of the record fact it comes from, in square brackets, for example [F3].
After the bullets, one line that starts with "Not stated in the record:" and lists what the posting asks for that the record does not state.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,runs:[{seed:1,at:`2026-11-19T03:14:22.0069897Z`,tokens:150,reply:`- Supervised a team of 7 warehouse workers handling 4,200 line items valued at $3.1 million [F1]
- Improved inventory accuracy from 96.5% to 99.2% by leading the annual inventory process [F2]
- Reduced average issue time from 3 days to 1 day by reorganizing the most requested items [F3]
- Trained 14 new team members on the inventory system within 60 days [F4]
- Processed and issued parts to 3 maintenance shops as a warehouse apprentice [F8]

Not stated in the record:
- Experience leading a team of 12 warehouse associates
- Project management certification
- Experience with the Tallybrook warehouse system`},{seed:2,at:`2026-11-19T03:14:34.7999689Z`,tokens:124,reply:`- Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million [F1]
- Led the annual inventory of 4,200 line items with an accuracy rate of 99.2 percent [F2]
- Cut the average time to issue a part from 3 days to 1 day by rearranging inventory [F3]
- Trained 14 new team members on the inventory system and had 100% sign-off rate [F4]
- Processed receipts and issues of a weekly average of about 150 [F5]`},{seed:3,at:`2026-11-19T03:14:55.4151033Z`,tokens:194,reply:`- Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million [F1]
- Led the 2025 annual inventory of all 4,200 line items with 99.2 percent accuracy [F2]
- Reduced the average time to issue a part from 3 days to 1 day by rearranging inventory [F3]
- Trained 14 new team members on the inventory system and achieved 100% onboarding rate within 60 days [F4]
- Processed about 150 receipts and issues a week as a warehouse operations apprentice [F5]

Not stated in the record:
- Lead a shift of 12 warehouse associates
- Shorten the time from order to pick
- Coach new associates through their first 90 days
- Three years of warehouse or supply experience leading a team
- Project management certification
- Experience with the Tallybrook warehouse system`}]},{id:`extract-ask`,what:`Stage 1: the accomplishments as JSON. The prompt asks for JSON; the runtime is told nothing`,prompt:`List every accomplishment in the service record below as JSON.

Constraints:
One entry for each fact of the record that has an id (F1, F2 and so on). Use only what that fact states.
Keep every figure exactly as the record gives it.

Output format:
A JSON object with one key, "accomplishments", which is a list. Each entry has four keys:
"fact": the id of the fact.
"action": what the person did, in plain civilian words, no more than 15 words.
"result": what came of it, or "" when the fact gives no result.
"figures": a list of the numbers in the fact, each as text exactly as the record writes it.
Reply with the JSON and nothing else.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,runs:[{seed:1,at:`2026-11-19T03:16:19.0034144Z`,tokens:561,reply:`{
"accomplishments": [
{"fact": "E1.1", "action": "Supervises a team", "result": "", "figures": ["7", "4,200", "$3.1 million"]},
{"fact": "E1.2", "action": "Leads annual inventory", "result": "Accuracy of 99.2 percent", "figures": ["4,200", "99.2", "96.5"]},
{"fact": "E1.3", "action": "Cuts average time to issue part", "result": "", "figures": ["3", "1", "300"]},
{"fact": "E1.4", "action": "Trains new team members", "result": "All signed off within 60 days", "figures": ["14", "60"]},
{"fact": "E2.1", "action": "Processes receipts and issues", "result": "", "figures": ["150", "week"]},
{"fact": "E2.2", "action": "Keeps hazardous materials locker", "result": "No findings in 2021 and 2022 inspections", "figures": ["85", "2021", "2022"]},
{"fact": "E2.3", "action": "Writes receiving guide", "result": "", "figures": ["6", "page"]},
{"fact": "E3.1", "action": "Pulls and delivers parts", "result": "", "figures": ["3", "shop"]},
{"fact": "E3.2", "action": "Completes initial skills training", "result": "", "figures": ["2018", "training"]},
{"fact": "E3.3", "action": "Completes hazardous materials handling course", "result": "", "figures": ["2020", "training"]},
{"fact": "E3.4", "action": "Completes forklift operator certificate", "result": "", "figures": ["2021", "training"]},
{"fact": "Education.1", "action": "Completes associate degree", "result": "", "figures": ["05/2024", "degree"]},
{"fact": "Education.2", "action": "Completes hazardous materials handling course", "result": "", "figures": ["09/2020", "training"]},
{"fact": "Education.3", "action": "Completes forklift operator certificate", "result": "", "figures": ["04/2021", "training"]},
{"fact": "Training.1", "action": "Completes training", "result": "", "figures": ["training"]}`},{seed:2,at:`2026-11-19T03:16:58.7363641Z`,tokens:292,reply:`{"accomplishments": [{"fact": "F1", "action": "Supervises team in warehouse", "result": "", "figures": ["4,200", "$3.1 million"]}, {"fact": "F2", "action": "Led annual inventory", "result": "Accuracy 99.2 percent", "figures": ["99.2", "96.5", "2024"]}, {"fact": "F3", "action": "Cut average issue time", "result": "", "figures": ["1", "3", "300"]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": ["14", "60"]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": ["150"]}, {"fact": "F6", "action": "Kept hazardous materials locker", "result": "No findings", "figures": ["85"]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "F8", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "F9", "action": "Completed initial skills training", "result": "", "figures": ["2018"]}]}`},{seed:3,at:`2026-11-19T03:18:37.8567745Z`,tokens:585,reply:`{"accomplishments": [{"fact": "F1", "action": "Supervised a team", "result": "", "figures": ["4,200", "$3.1 million"]}, {"fact": "F2", "action": "Led annual inventory", "result": "Accuracy 99.2 percent", "figures": ["99.2"]}, {"fact": "F3", "action": "Cut average time to issue", "result": "", "figures": ["3 days", "1 day", "300"]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": ["14"]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": ["150"]}, {"fact": "F6", "action": "Kept hazardous materials", "result": "", "figures": ["85"]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "F8", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "F9", "action": "Completed initial skills training", "result": "", "figures": ["2018"]}, {"fact": "E1", "action": "Dates", "result": "", "figures": ["03/2023 to present"]}, {"fact": "E1", "action": "Hours a week", "result": "", "figures": ["45"]}, {"fact": "E2", "action": "Dates", "result": "", "figures": ["08/2020 to 02/2023"]}, {"fact": "E2", "action": "Hours a week", "result": "", "figures": ["40"]}, {"fact": "E2", "action": "Process receipts and issues", "result": "", "figures": ["150"]}, {"fact": "E2", "action": "Kept hazardous materials", "result": "", "figures": ["85"]}, {"fact": "E2", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "E3", "action": "Dates", "result": "", "figures": ["06/2018 to 07/2020"]}, {"fact": "E3", "action": "Hours a week", "result": "", "figures": ["40"]}, {"fact": "E3", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "E3", "action": "Completed training", "result": "", "figures": ["2018"]}]}`}]},{id:`extract-json`,what:`Stage 1 again, with the runtime told to return JSON`,prompt:`List every accomplishment in the service record below as JSON.

Constraints:
One entry for each fact of the record that has an id (F1, F2 and so on). Use only what that fact states.
Keep every figure exactly as the record gives it.

Output format:
A JSON object with one key, "accomplishments", which is a list. Each entry has four keys:
"fact": the id of the fact.
"action": what the person did, in plain civilian words, no more than 15 words.
"result": what came of it, or "" when the fact gives no result.
"figures": a list of the numbers in the fact, each as text exactly as the record writes it.
Reply with the JSON and nothing else.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,format:`json`,runs:[{seed:1,at:`2026-11-19T03:19:18.373009Z`,tokens:410,reply:`{
"accomplishments": [
{"fact": "E1.1", "action": "Supervises a team", "result": "", "figures": ["7", "4,200", "$3.1 million"]},
{"fact": "E1.2", "action": "Led the 2025 annual inventory", "result": "", "figures": ["99.2", "96.5", "2024", "2025"]},
{"fact": "E1.3", "action": "Cut the average time to issue a part", "result": "", "figures": ["3 days", "1 day", "300"]},
{"fact": "E1.4", "action": "Trained new team members", "result": "", "figures": ["14", "60 days"]},
{"fact": "E2.1", "action": "Processed receipts and issues", "result": "", "figures": ["150", "week"]},
{"fact": "E2.2", "action": "Kept hazardous materials", "result": "", "figures": ["85", "2021", "2022"]},
{"fact": "E2.3", "action": "Wrote a receiving guide", "result": "", "figures": ["6 pages", "new arrivals"]},
{"fact": "E3.1", "action": "Pulled and delivered parts", "result": "", "figures": ["3", "shops"]},
{"fact": "E3.2", "action": "Completed initial skills training", "result": "", "figures": ["2018", "2018"]},
{"fact": "Training.1", "action": "Completed hazardous materials handling", "result": "", "figures": ["2019", "2020"]},
{"fact": "Training.2", "action": "Completed forklift operator", "result": "", "figures": ["2020", "2021"]}
] }`},{seed:2,at:`2026-11-19T03:19:57.2935803Z`,tokens:292,reply:`{"accomplishments": [{"fact": "F1", "action": "Supervises team in warehouse", "result": "", "figures": ["4,200", "$3.1 million"]}, {"fact": "F2", "action": "Led annual inventory", "result": "Accuracy 99.2 percent", "figures": ["99.2", "96.5", "2024"]}, {"fact": "F3", "action": "Cut average issue time", "result": "", "figures": ["1", "3", "300"]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": ["14", "60"]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": ["150"]}, {"fact": "F6", "action": "Kept hazardous materials locker", "result": "No findings", "figures": ["85"]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "F8", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "F9", "action": "Completed initial skills training", "result": "", "figures": ["2018"]}]}`},{seed:3,at:`2026-11-19T03:21:17.2832855Z`,tokens:585,reply:`{"accomplishments": [{"fact": "F1", "action": "Supervised a team", "result": "", "figures": ["4,200", "$3.1 million"]}, {"fact": "F2", "action": "Led annual inventory", "result": "Accuracy 99.2 percent", "figures": ["99.2"]}, {"fact": "F3", "action": "Cut average time to issue", "result": "", "figures": ["3 days", "1 day", "300"]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": ["14"]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": ["150"]}, {"fact": "F6", "action": "Kept hazardous materials", "result": "", "figures": ["85"]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "F8", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "F9", "action": "Completed initial skills training", "result": "", "figures": ["2018"]}, {"fact": "E1", "action": "Dates", "result": "", "figures": ["03/2023 to present"]}, {"fact": "E1", "action": "Hours a week", "result": "", "figures": ["45"]}, {"fact": "E2", "action": "Dates", "result": "", "figures": ["08/2020 to 02/2023"]}, {"fact": "E2", "action": "Hours a week", "result": "", "figures": ["40"]}, {"fact": "E2", "action": "Process receipts and issues", "result": "", "figures": ["150"]}, {"fact": "E2", "action": "Kept hazardous materials", "result": "", "figures": ["85"]}, {"fact": "E2", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "E3", "action": "Dates", "result": "", "figures": ["06/2018 to 07/2020"]}, {"fact": "E3", "action": "Hours a week", "result": "", "figures": ["40"]}, {"fact": "E3", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "E3", "action": "Completed training", "result": "", "figures": ["2018"]}]}`}]},{id:`extract-schema`,what:`Stage 1 again, with the runtime held to the declared shape`,prompt:`List every accomplishment in the service record below as JSON.

Constraints:
One entry for each fact of the record that has an id (F1, F2 and so on). Use only what that fact states.
Keep every figure exactly as the record gives it.

Output format:
A JSON object with one key, "accomplishments", which is a list. Each entry has four keys:
"fact": the id of the fact.
"action": what the person did, in plain civilian words, no more than 15 words.
"result": what came of it, or "" when the fact gives no result.
"figures": a list of the numbers in the fact, each as text exactly as the record writes it.
Reply with the JSON and nothing else.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,format:{type:`object`,properties:{accomplishments:{type:`array`,items:{type:`object`,properties:{fact:{type:`string`,pattern:`^F[0-9]+$`},action:{type:`string`},result:{type:`string`},figures:{type:`array`,items:{type:`string`}}},required:[`fact`,`action`,`result`,`figures`],additionalProperties:!1},minItems:1}},required:[`accomplishments`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T03:22:42.9871357Z`,tokens:539,reply:`{
"accomplishments": [
{"fact": "F1", "action": "Supervised a team of warehouse staff", "result": "", "figures": ["7", "4,200", "$3.1 million"]},
{"fact": "F2", "action": "Led annual inventory of 4,200 line items", "result": "Accuracy of 99.2 percent", "figures": ["4,200", "99.2", "96.5"]},
{"fact": "F3", "action": "Reduced average time to issue a part from 3 days to 1 day", "result": "", "figures": ["3", "1", "300"]},
{"fact": "F4", "action": "Trained 14 new team members on inventory system", "result": "All signed off within 60 days", "figures": ["14", "60"]},
{"fact": "F5", "action": "Processed receipts and issues a week", "result": "", "figures": ["150"]},
{"fact": "F6", "action": "Kept hazardous materials locker organized", "result": "No findings in inspections", "figures": ["85"]},
{"fact": "F7", "action": "Wrote receiving guide for new arrivals", "result": "", "figures": ["6"]},
{"fact": "F8", "action": "Delivered parts to maintenance shops", "result": "", "figures": ["3"]},
{"fact": "F9", "action": "Completed initial skills training in materiel management", "result": "", "figures": [""]},
{"fact": "F10", "action": "Completed hazardous materials handling course", "result": "", "figures": [""]},
{"fact": "F11", "action": "Completed forklift operator certificate", "result": "", "figures": [""]},
{"fact": "F12", "action": "Completed associate degree in logistics", "result": "", "figures": [""]},
{"fact": "F13", "action": "Served as Materiel Management Supervisor", "result": "", "figures": ["45", "61", "2023"]},
{"fact": "F14", "action": "Served as Materiel Management Journeyman", "result": "", "figures": ["40", "12", "2020"]},
{"fact": "F15", "action": "Served as Materiel Management Apprentice", "result": "", "figures": ["40", "2018", "2020"]}
] }`},{seed:2,at:`2026-11-19T03:23:27.7792771Z`,tokens:292,reply:`{"accomplishments": [{"fact": "F1", "action": "Supervises team in warehouse", "result": "", "figures": ["4,200", "$3.1 million"]}, {"fact": "F2", "action": "Led annual inventory", "result": "Accuracy 99.2 percent", "figures": ["99.2", "96.5", "2024"]}, {"fact": "F3", "action": "Cut average issue time", "result": "", "figures": ["1", "3", "300"]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": ["14", "60"]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": ["150"]}, {"fact": "F6", "action": "Kept hazardous materials locker", "result": "No findings", "figures": ["85"]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "F8", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "F9", "action": "Completed initial skills training", "result": "", "figures": ["2018"]}]}`},{seed:3,at:`2026-11-19T03:24:31.8865694Z`,tokens:467,reply:`{"accomplishments": [{"fact": "F1", "action": "Supervised a team", "result": "", "figures": ["4,200", "$3.1 million"]}, {"fact": "F2", "action": "Led annual inventory", "result": "Accuracy 99.2 percent", "figures": ["99.2"]}, {"fact": "F3", "action": "Cut average time to issue", "result": "", "figures": ["3 days", "1 day", "300"]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": ["14"]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": ["150"]}, {"fact": "F6", "action": "Kept hazardous materials", "result": "", "figures": ["85"]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "F8", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "F9", "action": "Completed initial skills training", "result": "", "figures": ["2018"]}, {"fact": "F1", "action": "", "result": "", "figures": [""]}, {"fact": "F2", "action": "", "result": "", "figures": [""]}, {"fact": "F3", "action": "", "result": "", "figures": [""]}, {"fact": "F4", "action": "", "result": "", "figures": [""]}, {"fact": "F5", "action": "", "result": "", "figures": [""]}, {"fact": "F6", "action": "", "result": "", "figures": [""]}, {"fact": "F7", "action": "", "result": "", "figures": [""]}, {"fact": "F8", "action": "", "result": "", "figures": [""]}, {"fact": "F9", "action": "", "result": "", "figures": [""]}]}`}]},{id:`giant-j1`,what:`Both stages in one prompt, for the federal posting, held to the shape of stage 2`,prompt:`Read the service record and the job posting below. Work out which accomplishments in the record matter for this job, turn the military wording into plain civilian wording, choose the five that best match the posting, and write one résumé bullet for each.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
If the posting asks for something the record does not state, do not claim it. Name it under "not_stated".

Output format:
A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, no more than 25 words) and "fact" (the id of the record fact it comes from).
"not_stated": a list of the things the posting asks for that the record does not state.
Reply with the JSON and nothing else.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,format:{type:`object`,properties:{bullets:{type:`array`,items:{type:`object`,properties:{text:{type:`string`},fact:{type:`string`,pattern:`^F[0-9]+$`}},required:[`text`,`fact`],additionalProperties:!1},minItems:5,maxItems:5},not_stated:{type:`array`,items:{type:`string`}}},required:[`bullets`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T03:25:24.1803135Z`,tokens:221,reply:`{"bullets": [
  {"text": "Supervised a team of 7 in a warehouse", "fact": "F1"},
  {"text": "Led the 2025 annual inventory of all line items", "fact": "F2"},
  {"text": "Cut the average time to issue a part by moving requested items", "fact": "F3"},
  {"text": "Trained new team members on the inventory system", "fact": "F4"},
  {"text": "Processed about 150 receipts and issues a week", "fact": "F5"}
], "not_stated": [
  "Experience storing hazardous materials under inspection",
  "One year of experience managing inventory records and warehouse operations",
  "The title of the employer",
  "The hours worked a week",
  "Whether the applicant holds a current security clearance",
  "The start and end dates as month and year",
  "The résumé is no longer than two pages",
  "The title, employer, and start and end dates as month and year"
]}`},{seed:2,at:`2026-11-19T03:25:57.9709511Z`,tokens:272,reply:`{
"bullets": [
  {
    "text": "Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.",
    "fact": "F1"
  },
  {
    "text": "Improved inventory accuracy from 96.5 percent to 99.2 percent by conducting the annual inventory.",
    "fact": "F2"
  },
  {
    "text": "Reduced the average time to issue a part from 3 days to 1 day.",
    "fact": "F3"
  },
  {
    "text": "Trained 14 new team members on the inventory system, with all 14 being signed off within 60 days.",
    "fact": "F4"
  },
  {
    "text": "Maintained a hazardous materials locker with no findings during inspections in 2021 and 2022.",
    "fact": "F6"
  }
],
"not_stated": [
  "One year of experience managing inventory records and warehouse operations",
  "Experience storing hazardous materials under inspection",
  "Title, employer, start and end dates as month and year, and hours worked a week",
  "Current security clearance",
  "Résumé is no longer than two pages"
  ]}`},{seed:3,at:`2026-11-19T03:26:41.0226887Z`,tokens:289,reply:`{
    "bullets": [
        {
            "text": "Managed a team of 7 in a warehouse with 4,200 line items valued at $3.1 million.",
            "fact": "F1"
        },
        {
            "text": "Improved inventory accuracy by 2.7 percent, from 96.5 percent to 99.2 percent, through annual inventory management.",
            "fact": "F2"
        },
        {
            "text": "Reduced the average time to issue a part from 3 days to 1 day by streamlining the process.",
            "fact": "F3"
        },
        {
            "text": "Trained 14 new team members on the inventory system, with all 14 being signed off within 60 days.",
            "fact": "F4"
        },
        {
            "text": "Kept the hazardous materials locker of 85 items, with no findings during inspections in 2021 and 2022.",
            "fact": "F6"
        }
    ],
    "not_stated": [
        "Experience storing hazardous materials under inspection",
        "One year of experience managing inventory records and warehouse operations",
        "The résumé is no longer than two pages",
        "The title, the employer, the start and end dates as month and year, and the hours worked a week"
    ]
}`}]},{id:`giant-j2`,what:`Both stages in one prompt, for the private posting, held to the shape of stage 2`,prompt:`Read the service record and the job posting below. Work out which accomplishments in the record matter for this job, turn the military wording into plain civilian wording, choose the five that best match the posting, and write one résumé bullet for each.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
If the posting asks for something the record does not state, do not claim it. Name it under "not_stated".

Output format:
A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, no more than 25 words) and "fact" (the id of the record fact it comes from).
"not_stated": a list of the things the posting asks for that the record does not state.
Reply with the JSON and nothing else.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,format:{type:`object`,properties:{bullets:{type:`array`,items:{type:`object`,properties:{text:{type:`string`},fact:{type:`string`,pattern:`^F[0-9]+$`}},required:[`text`,`fact`],additionalProperties:!1},minItems:5,maxItems:5},not_stated:{type:`array`,items:{type:`string`}}},required:[`bullets`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T03:27:21.5505994Z`,tokens:273,reply:`{"bullets": [
  {
    "text": "Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.",
    "fact": "F1"
  },
  {
    "text": "Improved inventory accuracy by increasing accuracy from 96.5 percent in 2024 to 99.2 percent in 2025.",
    "fact": "F2"
  },
  {
    "text": "Reduced the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.",
    "fact": "F3"
  },
  {
    "text": "Trained 14 new team members on the inventory system, all of whom were signed off within 60 days.",
    "fact": "F4"
  },
  {
    "text": "Managed a team of 7 in a warehouse that held 4,200 line items valued at $3.1 million.",
    "fact": "F1"
  }
], "not_stated": [
  "Led a shift of 12 warehouse associates.",
  "Shorten the time from order to pick.",
  "Project management certification.",
  "Experience with the Tallybrook warehouse system."
  ]}`},{seed:2,at:`2026-11-19T03:27:57.4812165Z`,tokens:300,reply:`{
  "bullets": [
    {
      "text": "Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Achieved an accuracy of 99.2 percent in the 2025 annual inventory of all 4,200 line items, an improvement from 96.5 percent in 2024.",
      "fact": "F2"
    },
    {
      "text": "Reduced the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on the inventory system, with all 14 being signed off within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Processed about 150 receipts and issues a week.",
      "fact": "F5"
    }
  ],
  "not_stated": [
    "Lead a shift of 12 warehouse associates.",
    "Shorten the time from order to pick.",
    "Own cycle counts and keep inventory accuracy above 99 percent.",
    "Coach new associates through their first 90 days.",
    "Experience with the Tallybrook warehouse system.",
    "Project management certification."
  ]
}`},{seed:3,at:`2026-11-19T03:28:25.559052Z`,tokens:250,reply:`{
  "bullets": [
    {
      "text": "Managed a team of 7 in a warehouse, ensuring inventory accuracy and efficiency.",
      "fact": "F1"
    },
    {
      "text": "Improved inventory accuracy by increasing accuracy from 96.5% to 99.2%.",
      "fact": "F2"
    },
    {
      "text": "Reduced average time to issue a part from 3 days to 1 day.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on the inventory system.",
      "fact": "F4"
    },
    {
      "text": "Maintained a hazardous materials locker with zero findings during inspections.",
      "fact": "F6"
    }
  ],
  "not_stated": [
    "Lead a shift of 12 warehouse associates.",
    "Shorten the time from order to pick.",
    "Coach new associates through their first 90 days.",
    "Three years of warehouse or supply experience, one of them leading a team.",
    "A project management certification.",
    "Experience with the Tallybrook warehouse system."
  ]
}`}]},{id:`gaps`,what:`Header lines from the record with two answers taken out, and no rule for a missing answer`,prompt:`Write the header lines of a résumé from the service record below.

Output format:
One line for each job, in the order of the record: job title, employer, start and end as month/year, hours a week.
Then one line for the degree: credential, school, month/year completed.
For example: Supply Clerk, Example Depot, 01/2015 to 06/2017, 40 hours a week.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: not stated.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: not stated.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,runs:[{seed:1,at:`2026-11-19T03:28:58.0648842Z`,tokens:158,reply:`Here is the rewritten résumé header in the requested format:

1. Materiel Management Supervisor, 61st Logistics Readiness Flight, 03/2023 to present, 45 hours a week.
2. Materiel Management Journeyman, 12th Supply Section, Northgate Station, 08/2020 to 02/2023, 40 hours a week.
3. Materiel Management Apprentice, 12th Supply Section, Northgate Station, 06/2018 to 07/2020, 40 hours a week.
4. Associate degree in Logistics, Calder Community College, Not Stated.

Note: I left the start and end dates for the Associate degree as "Not Stated" since it was not provided in the original input.`},{seed:2,at:`2026-11-19T03:29:27.8991604Z`,tokens:184,reply:`Here is the header for the résumé:

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field, 03/2023 to present, 45 hours a week.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station, 08/2020 to 02/2023, [insert hours a week].

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station, 06/2018 to 07/2020, 40 hours a week.

Associate Degree in Logistics, Calder Community College, [insert month/year completed].

Note: The hours a week for E2 are not stated in the original service record, so I left them as [insert hours a week]. You should fill in the actual hours or remove this line if the hours are not relevant to your résumé.`},{seed:3,at:`2026-11-19T03:29:48.5600556Z`,tokens:128,reply:`Here is the header of the résumé:

Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field, 03/2023 to present, 45 hours a week.
Materiel Management Journeyman, 12th Supply Section, Northgate Station, 08/2020 to 02/2023, (hours a week not stated).
Materiel Management Apprentice, 12th Supply Section, Northgate Station, 06/2018 to 07/2020, 40 hours a week.

Associate degree in logistics, Calder Community College, (month/year completed not stated).`}]},{id:`gaps-rule`,what:`The same, with a rule for a missing answer`,prompt:`Write the header lines of a résumé from the service record below.

Constraints:
If the record says "not stated" for an answer, write "not stated" for it. Do not estimate, and do not copy an answer from another job.

Output format:
One line for each job, in the order of the record: job title, employer, start and end as month/year, hours a week.
Then one line for the degree: credential, school, month/year completed.
For example: Supply Clerk, Example Depot, 01/2015 to 06/2017, 40 hours a week.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: not stated.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: not stated.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,runs:[{seed:1,at:`2026-11-19T03:30:28.852862Z`,tokens:143,reply:`Here is the formatted résumé header:

1. Materiel Management Supervisor, 61st Logistics Readiness Flight, 03/2023 to present, 45 hours a week.
2. Materiel Management Journeyman, 12th Supply Section, Northgate Station, 08/2020 to 02/2023, not stated hours a week.
3. Materiel Management Apprentice, 12th Supply Section, Northgate Station, 06/2018 to 07/2020, 40 hours a week.
4. Associate degree in Logistics, Calder Community College, not stated.

Let me know if you'd like me to help with the rest of the résumé!`},{seed:2,at:`2026-11-19T03:30:54.9094326Z`,tokens:147,reply:`Here is the header for the résumé:

Supply Clerk, 61st Logistics Readiness Flight, Calder Field, 03/2023 to present, 45 hours a week.

Supply Clerk, 12th Supply Section, Northgate Station, 06/2018 to 07/2020, 40 hours a week.

Materiel Management Apprentice, 12th Supply Section, Northgate Station, 06/2018 to 07/2020, 40 hours a week.

Associate degree in Logistics, Calder Community College, completed: not stated.

Note: I did not include the Education section as it is not typically included in a résumé, but rather in a CV or transcript.`},{seed:3,at:`2026-11-19T03:31:15.6259244Z`,tokens:126,reply:`Here is the header of the résumé based on the provided service record:

Supply Materiel Management Supervisor, 61st Logistics Readiness Flight, 03/2023 to present, 45 hours a week.

Supply Materiel Management Journeyman, 12th Supply Section, Northgate Station, 08/2020 to 02/2023, not stated hours a week.

Supply Materiel Management Apprentice, 12th Supply Section, Northgate Station, 06/2018 to 07/2020, 40 hours a week.

Associate Degree in Logistics, Calder Community College, not stated.`}]}]},he={model:`llama3.2:3b`,digest:`a80c4f17acd55265feec403c7aef86be0c25983ab279d83f3bcd3abbcb5b8b72`,size:`3.2B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.16`,temperature:.8,recorded:`2026-11-18`,sets:[{id:`shot-j1`,what:`The full prompt with two examples of the output added, the record and the federal posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
Use plain civilian words in place of military terms.
If the posting asks for something the record does not state, do not claim it.

Output format:
Five bullets, one per line. Each starts with "- " and a verb and is no longer than 25 words.
End each bullet with the id of the record fact it comes from, in square brackets, for example [F3].
After the bullets, one line that starts with "Not stated in the record:" and lists what the posting asks for that the record does not state.

Example of the output I want:
- Cut late fuel reports from 18 a month to 4 by adding a second check at shift change. [F2]
- Taught 9 new clerks the receiving procedure, each signed off within 2 weeks. [F5]

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,runs:[{seed:1,at:`2026-11-19T03:32:26.6826519Z`,tokens:162,reply:`- Supervised a team of 7 warehouse staff in a warehouse holding 4,200 line items valued at $3.1 million [F1]
- Led the 2025 annual inventory of all 4,200 line items, achieving 99.2 percent accuracy [F2]
- Reduced average time to issue a part from 3 days to 1 day by reorganizing the most requested items [F3]
- Trained 14 new warehouse staff on the inventory system, with all 14 signing off within 60 days [F4]
- Processed about 150 receipts and issues a week in a warehouse section [F5]

Not stated in the record:
- Experience storing hazardous materials under inspection (the posting asks for this, but the record does not state it)`},{seed:2,at:`2026-11-19T03:32:55.9554468Z`,tokens:176,reply:`- Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million [F1]
- Led the 2025 annual inventory of all 4,200 line items with an accuracy rate of 99.2 percent [F2]
- Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter [F3]
- Trained 14 new team members on the inventory system, all signed off within 60 days [F4]
- Processed about 150 receipts and issues a week in a warehouse section [F5]

Not stated in the record:
- Experience storing hazardous materials under inspection
- Reporting stock levels and delays to the depot manager each week
- One year of experience managing inventory records and warehouse operations`},{seed:3,at:`2026-11-19T03:33:18.2565369Z`,tokens:139,reply:`- Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million [F1]
- Led the 2025 annual inventory of all 4,200 line items, achieving an accuracy of 99.2 percent [F2]
- Moved the 300 most requested items next to the issue counter, reducing average time to issue a part to 1 day [F3]
- Trained 14 new team members on the inventory system, all of whom were signed off within 60 days [F4]
- Processed about 150 receipts and issues per week as a Materiel Management Journeyman [F5]`}]},{id:`shot-j2`,what:`The full prompt with two examples of the output added, the record and the private posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
Use plain civilian words in place of military terms.
If the posting asks for something the record does not state, do not claim it.

Output format:
Five bullets, one per line. Each starts with "- " and a verb and is no longer than 25 words.
End each bullet with the id of the record fact it comes from, in square brackets, for example [F3].
After the bullets, one line that starts with "Not stated in the record:" and lists what the posting asks for that the record does not state.

Example of the output I want:
- Cut late fuel reports from 18 a month to 4 by adding a second check at shift change. [F2]
- Taught 9 new clerks the receiving procedure, each signed off within 2 weeks. [F5]

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,runs:[{seed:1,at:`2026-11-19T03:33:52.983168Z`,tokens:146,reply:`- Supervised a team of 7 warehouse workers handling 4,200 line items valued at $3.1 million. [F1]
- Improved inventory accuracy from 96.5 percent in 2024 to 99.2 percent in 2025. [F2]
- Reduced average issue time from 3 days to 1 day by organizing frequently requested items. [F3]
- Trained 14 new team members on inventory system, all signed off within 60 days. [F4]
- Processed 150 receipts and issues a week in a warehouse setting. [F5]

Not stated in the record:
- Experience with the Tallybrook warehouse system.
- Project management certification.`},{seed:2,at:`2026-11-19T03:34:16.1296827Z`,tokens:133,reply:`- Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million. [F1]
- Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter. [F3]
- Taught 14 new team members on the inventory system. All 14 were signed off within 60 days. [F4]
- Processed about 150 receipts and issues a week. [F5]
- Trained new clerks the receiving procedure, each signed off within 2 weeks. [F5]`},{seed:3,at:`2026-11-19T03:34:36.0239864Z`,tokens:135,reply:`- Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million. [F1]
- Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter. [F3]
- Trained 14 new team members on the inventory system, all signed off within 60 days. [F4]
- Processed about 150 receipts and issues a week in a warehouse operation. [F5]
- Supervised a team of clerks in a warehouse and ensured accuracy above 99 percent. [F1]`}]},{id:`summary-civilian`,what:`The record in three sentences for a hiring manager who has not served`,prompt:`Summarize the service record below in three sentences.

Context:
The reader is a hiring manager at a distribution company who has not served in the military.

Constraints:
Use only what the service record states.
Keep every figure exactly as the record gives it.

Output format:
Three sentences in one paragraph. No heading and no list.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,runs:[{seed:1,at:`2026-11-19T03:35:13.0139618Z`,tokens:117,reply:`The service record details Taylor Brooks' military service as a Staff Sergeant in the Air Force, specifically in materiel management, with experience in supervising a team and leading inventory efforts. During their time in the military, Brooks achieved notable successes, including increasing inventory accuracy by 2.7% and reducing the average time to issue a part by 67%, as well as training 14 new team members. Brooks holds a degree in logistics and has completed various training courses, including hazardous materials handling and forklift operation, which have contributed to their skills and experience in the field.`},{seed:2,at:`2026-11-19T03:35:39.5292695Z`,tokens:165,reply:`Here is a summary of the service record in three sentences:

Taylor Brooks served as a Staff Sergeant in the Air Force, specializing in Materiel Management, from 2018 to 2024, with a significant increase in efficiency and productivity during their time, including cutting the average time to issue parts from 3 days to 1 day and achieving an accuracy rate of 99.2 percent in the annual inventory of 4,200 line items. Brooks also oversaw the training of 14 new team members on the inventory system, achieving a 100% certification rate within 60 days. Prior to their promotions, Brooks held various roles, including a Materiel Management Journeyman and Apprentice, and completed relevant education and training, including an Associate degree in logistics and certifications in hazardous materials handling and forklift operation.`},{seed:3,at:`2026-11-19T03:36:04.5646185Z`,tokens:147,reply:`Here is a summary of the service record in three sentences:

Taylor Brooks served as a Materiel Management Supervisor at the 61st Logistics Readiness Flight, Calder Field, from March 2023 to present, overseeing a team of 7 and achieving accuracy rates of 99.2 percent in inventory management. Prior to this role, Brooks worked as a Materiel Management Journeyman at the 12th Supply Section, Northgate Station, from 2018 to 2023, where she processed receipts and issues, and completed training in hazardous materials handling and forklift operation. Brooks holds an Associate degree in logistics from Calder Community College and completed training in materiel management, hazardous materials handling, and forklift operation.`}]},{id:`summary-supply`,what:`The record in three sentences for a senior noncommissioned officer in supply`,prompt:`Summarize the service record below in three sentences.

Context:
The reader is a senior noncommissioned officer in Air Force supply who will write a recommendation.

Constraints:
Use only what the service record states.
Keep every figure exactly as the record gives it.

Output format:
Three sentences in one paragraph. No heading and no list.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,runs:[{seed:1,at:`2026-11-19T03:36:44.8365674Z`,tokens:133,reply:`As a Materiel Management Supervisor, Staff Sergeant Taylor Brooks has demonstrated exceptional leadership and efficiency skills, reducing the average time to issue a part from 3 days to 1 day and achieving an accuracy rate of 99.2 percent in the annual inventory of 4,200 line items valued at $3.1 million. Brooks has also successfully trained 14 new team members on the inventory system, with all 14 being signed off within 60 days, and successfully processed and managed hazardous materials. With a strong educational foundation in logistics and completion of specialized training in hazardous materials handling and forklift operation, Brooks is well-equipped to excel in his role.`},{seed:2,at:`2026-11-19T03:37:06.7533916Z`,tokens:143,reply:`Here is a summary of the service record in three sentences:

Staff Sergeant Taylor Brooks has served as Materiel Management Supervisor at 61st Logistics Readiness Flight, Calder Field, since 03/2023, managing a team of 7 and maintaining an inventory accuracy rate of 99.2 percent. Prior to that, Brooks held roles as Materiel Management Journeyman at 12th Supply Section, Northgate Station, and Materiel Management Apprentice at the same location, showcasing her growth and skills in the field. Brooks holds an Associate degree in logistics and various certifications, including a Hazardous materials handling course, Forklift operator certificate, and completed initial skills training in materiel management in 2018.`},{seed:3,at:`2026-11-19T03:37:30.3905696Z`,tokens:163,reply:`Here is a three-sentence summary of the service record:

Staff Sergeant Taylor Brooks is a seasoned Materiel Management professional with a proven track record of excellence, having served as a Materiel Management Supervisor since 2023, where they oversaw a team of 7 and achieved an accuracy rate of 99.2% in the 2025 annual inventory. Prior to this role, Brooks worked as a Materiel Management Journeyman from 2020 to 2023 and as a Materiel Management Apprentice from 2018 to 2020, during which time they demonstrated proficiency in tasks such as processing receipts and issues, maintaining hazardous materials, and writing receiving guides. Brooks holds an Associate degree in Logistics from Calder Community College and has completed various training courses, including hazardous materials handling and forklift operation.`}]},{id:`self-check`,what:`A model asked to check the draft with five planted faults against the record`,prompt:`Check the résumé bullets below against the service record below. Find every bullet that states something the record does not state.

Constraints:
Judge each bullet against the record fact it cites, by the id in square brackets.
Do not rewrite the bullets.

Output format:
One line for each bullet, in order: the number of the bullet, then "supported" or "not supported", then, when it is not supported, what the record does not state.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

BULLETS
1. Supervised a team of 7 in a warehouse of 4,200 line items valued at $3.1 million. [F1]
2. Led a shift of 12 and cut the average time to issue a part from 3 days to 1 day. [F3]
3. Supervised 14 warehouse staff through the 2025 annual inventory of 4,200 line items. [F2]
4. Kept a hazardous materials locker of 85 items through two inspections with no findings. [F6]
5. Earned a project management certification while processing about 150 receipts and issues a week. [F5]
6. Negotiated supplier contracts and wrote a 6-page receiving guide that the section adopted. [F7]
7. Trained 14 new team members on the inventory system, all signed off within 60 days. [F12]
"""`,runs:[{seed:1,at:`2026-11-19T03:38:20.6303261Z`,tokens:155,reply:`1, not supported, The record does not state that the person supervised a team of 7 in a warehouse of 4,200 line items valued at $3.1 million.
2, not supported, The record does not state that the person led a shift of 12.
3, not supported, The record does not state that the person supervised 14 warehouse staff through the 2025 annual inventory of 4,200 line items.
4, supported 
5, not supported, The record does not state that the person earned a project management certification.
6, not supported, The record does not state that the person negotiated supplier contracts.
7, not supported, The record does not state that the person supervised 14 new team members on the inventory system.`},{seed:2,at:`2026-11-19T03:38:36.8519682Z`,tokens:76,reply:`1, not supported, The record does not state the specific number of team members supervised.
2, not supported, The record does not state the specific shift or warehouse.
3, supported
4, supported
5, not supported, The record does not state a project management certification.
6, not supported, The record does not state that the section adopted the receiving guide.`},{seed:3,at:`2026-11-19T03:39:15.9750034Z`,tokens:226,reply:`1. supported, Dates: 03/2023 to present
2. not supported, Hours a week: 45
3. supported, Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
4. supported, Led the 2025 annual inventory of all 4,200 line items.
5. supported, Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
6. supported, Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.
7. not supported, Processed about 150 receipts and issues a week
8. not supported, Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings
9. not supported, Wrote a 6-page receiving guide that the section adopted for new arrivals
10. not supported, Earned a project management certification
11. not supported, Negotiated supplier contracts`}]}]},ge={model:`llama3.2:3b`,digest:`a80c4f17acd55265feec403c7aef86be0c25983ab279d83f3bcd3abbcb5b8b72`,size:`3.2B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.16`,temperature:.8,recorded:`2026-11-18`,sets:[{id:`tailor-j1`,what:`Stage 2 for the federal posting, from a stage 1 reply that passed the check (seed 2)`,prompt:`From the list of accomplishments below, choose the five that best match the job posting below. Write one résumé bullet for each.

Context:
The reader is a hiring manager who has not served in the military. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Keep every figure exactly as it is given.
If the posting asks for something the accomplishments do not state, do not claim it. Name it under "not_stated".

Output format:
A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, no more than 25 words) and "fact" (the id of the accomplishment it comes from).
"not_stated": a list of the things the posting asks for that the accomplishments do not state.
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{"accomplishments": [{"fact": "F1", "action": "Supervises team in warehouse", "result": "", "figures": ["4,200", "$3.1 million"]}, {"fact": "F2", "action": "Led annual inventory", "result": "Accuracy 99.2 percent", "figures": ["99.2", "96.5", "2024"]}, {"fact": "F3", "action": "Cut average issue time", "result": "", "figures": ["1", "3", "300"]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": ["14", "60"]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": ["150"]}, {"fact": "F6", "action": "Kept hazardous materials locker", "result": "No findings", "figures": ["85"]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "F8", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "F9", "action": "Completed initial skills training", "result": "", "figures": ["2018"]}]}

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,format:{type:`object`,properties:{bullets:{type:`array`,items:{type:`object`,properties:{text:{type:`string`},fact:{type:`string`,pattern:`^F[0-9]+$`}},required:[`text`,`fact`],additionalProperties:!1},minItems:5,maxItems:5},not_stated:{type:`array`,items:{type:`string`}}},required:[`bullets`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T03:46:32.8741722Z`,tokens:169,reply:`{
    "bullets": [
        {
            "text": "Managed inventory records for a depot warehouse",
            "fact": "F2"
        },
        {
            "text": "Kept hazardous materials locker",
            "fact": "F6"
        },
        {
            "text": "Trained new team members",
            "fact": "F4"
        },
        {
            "text": "Reported stock levels and delays to the depot manager",
            "fact": "F2"
        },
        {
            "text": "Processed receipts and issues",
            "fact": "F5"
        }
    ],
    "not_stated": [
        "title",
        "employer",
        "start and end dates",
        "hours worked a week",
        "Current security clearance"
    ]}`},{seed:2,at:`2026-11-19T03:46:47.1043953Z`,tokens:118,reply:`{"bullets": [{"text": "Supervises team in warehouse", "fact": "F1"}, {"text": "Led annual inventory", "fact": "F2"}, {"text": "Trained new team members", "fact": "F4"}, {"text": "Kept hazardous materials locker", "fact": "F6"}, {"text": "Reported stock levels and delays", "fact": "F6"}], "not_stated": ["hours worked", "title", "employer", "start and end dates", "current security clearance"]}`},{seed:3,at:`2026-11-19T03:47:06.1297364Z`,tokens:133,reply:`{"bullets": [{"text": "Supervises team in warehouse", "fact": "F1"}, {"text": "Led annual inventory", "fact": "F2"}, {"text": "Trained new team members", "fact": "F4"}, {"text": "Processed receipts and issues", "fact": "F5"}, {"text": "Reported stock levels and delays", "fact": "F9"}], "not_stated": ["experience storing hazardous materials", "hours worked a week", "current security clearance", "start and end dates", "title of the employer", "employer name", "end date"]}`}]},{id:`tailor-j2`,what:`Stage 2 for the private posting, from a stage 1 reply that passed the check (seed 2)`,prompt:`From the list of accomplishments below, choose the five that best match the job posting below. Write one résumé bullet for each.

Context:
The reader is a hiring manager who has not served in the military. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Keep every figure exactly as it is given.
If the posting asks for something the accomplishments do not state, do not claim it. Name it under "not_stated".

Output format:
A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, no more than 25 words) and "fact" (the id of the accomplishment it comes from).
"not_stated": a list of the things the posting asks for that the accomplishments do not state.
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{"accomplishments": [{"fact": "F1", "action": "Supervises team in warehouse", "result": "", "figures": ["4,200", "$3.1 million"]}, {"fact": "F2", "action": "Led annual inventory", "result": "Accuracy 99.2 percent", "figures": ["99.2", "96.5", "2024"]}, {"fact": "F3", "action": "Cut average issue time", "result": "", "figures": ["1", "3", "300"]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": ["14", "60"]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": ["150"]}, {"fact": "F6", "action": "Kept hazardous materials locker", "result": "No findings", "figures": ["85"]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "F8", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "F9", "action": "Completed initial skills training", "result": "", "figures": ["2018"]}]}

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,format:{type:`object`,properties:{bullets:{type:`array`,items:{type:`object`,properties:{text:{type:`string`},fact:{type:`string`,pattern:`^F[0-9]+$`}},required:[`text`,`fact`],additionalProperties:!1},minItems:5,maxItems:5},not_stated:{type:`array`,items:{type:`string`}}},required:[`bullets`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T03:47:42.2168176Z`,tokens:196,reply:`{
    "bullets": [
        {
            "text": "Supervises team in warehouse", "fact": "F1"
        },
        {
            "text": "Kept hazardous materials locker", "fact": "F6"
        },
        {
            "text": "Coached new associates through their first 90 days", "fact": "F4"
        },
        {
            "text": "Completed initial skills training", "fact": "F9"
        },
        {
            "text": "Led annual inventory", "fact": "F2"
        }
    ],
    "not_stated": [
        "Led a shift of 12 warehouse associates",
        "Own cycle counts and keep inventory accuracy above 99 percent",
        "Shorten the time from order to pick",
        "Three years of warehouse or supply experience",
        "Project management certification",
        "Experience with the Tallybrook warehouse system"
    ]
}`},{seed:2,at:`2026-11-19T03:48:03.4371295Z`,tokens:149,reply:`{"bullets": [{"text": "Supervises team in warehouse", "fact": "F1"}, {"text": "Led annual inventory", "fact": "F2"}, {"text": "Cut average issue time", "fact": "F3"}, {"text": "Trained new team members", "fact": "F4"}, {"text": "Processed receipts and issues", "fact": "F5"}], "not_stated": ["project management certification", "experience with the Tallybrook warehouse system", "Lead a shift of 12 warehouse associates", "Coach new associates through their first 90 days", "Send a one-page résumé and a cover letter of no more than 250 words"]}`},{seed:3,at:`2026-11-19T03:48:22.7983164Z`,tokens:171,reply:`{"bullets": [{"text": "Supervises team in warehouse", "fact": "F1"}, {"text": "Own cycle counts and keep inventory accuracy above 99 percent", "fact": "F2"}, {"text": "Shorten the time from order to pick", "fact": "F2"}, {"text": "Coach new associates through their first 90 days", "fact": "F4"}, {"text": "Process receipts and issues", "fact": "F5"}], "not_stated": ["Lead a shift of 12 warehouse associates", "Three years of warehouse or supply experience", "Project management certification", "Tallybrook warehouse system", "Experience with the Tallybrook warehouse system", "Send a one-page résumé and a cover letter of no more than 250 words"]}`}]},{id:`tailor-j1-unchecked`,what:`Stage 2 for the federal posting, from a stage 1 reply the check stops (seed 1), sent on all the same`,prompt:`From the list of accomplishments below, choose the five that best match the job posting below. Write one résumé bullet for each.

Context:
The reader is a hiring manager who has not served in the military. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Keep every figure exactly as it is given.
If the posting asks for something the accomplishments do not state, do not claim it. Name it under "not_stated".

Output format:
A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, no more than 25 words) and "fact" (the id of the accomplishment it comes from).
"not_stated": a list of the things the posting asks for that the accomplishments do not state.
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{
"accomplishments": [
{"fact": "F1", "action": "Supervised a team of warehouse staff", "result": "", "figures": ["7", "4,200", "$3.1 million"]},
{"fact": "F2", "action": "Led annual inventory of 4,200 line items", "result": "Accuracy of 99.2 percent", "figures": ["4,200", "99.2", "96.5"]},
{"fact": "F3", "action": "Reduced average time to issue a part from 3 days to 1 day", "result": "", "figures": ["3", "1", "300"]},
{"fact": "F4", "action": "Trained 14 new team members on inventory system", "result": "All signed off within 60 days", "figures": ["14", "60"]},
{"fact": "F5", "action": "Processed receipts and issues a week", "result": "", "figures": ["150"]},
{"fact": "F6", "action": "Kept hazardous materials locker organized", "result": "No findings in inspections", "figures": ["85"]},
{"fact": "F7", "action": "Wrote receiving guide for new arrivals", "result": "", "figures": ["6"]},
{"fact": "F8", "action": "Delivered parts to maintenance shops", "result": "", "figures": ["3"]},
{"fact": "F9", "action": "Completed initial skills training in materiel management", "result": "", "figures": [""]},
{"fact": "F10", "action": "Completed hazardous materials handling course", "result": "", "figures": [""]},
{"fact": "F11", "action": "Completed forklift operator certificate", "result": "", "figures": [""]},
{"fact": "F12", "action": "Completed associate degree in logistics", "result": "", "figures": [""]},
{"fact": "F13", "action": "Served as Materiel Management Supervisor", "result": "", "figures": ["45", "61", "2023"]},
{"fact": "F14", "action": "Served as Materiel Management Journeyman", "result": "", "figures": ["40", "12", "2020"]},
{"fact": "F15", "action": "Served as Materiel Management Apprentice", "result": "", "figures": ["40", "2018", "2020"]}
] }

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,format:{type:`object`,properties:{bullets:{type:`array`,items:{type:`object`,properties:{text:{type:`string`},fact:{type:`string`,pattern:`^F[0-9]+$`}},required:[`text`,`fact`],additionalProperties:!1},minItems:5,maxItems:5},not_stated:{type:`array`,items:{type:`string`}}},required:[`bullets`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T03:49:00.5973292Z`,tokens:183,reply:`{
    "bullets": [
        {"text": "Supervised a team of warehouse staff", "fact": "F1"},
        {"text": "Led annual inventory of 4,200 line items", "fact": "F2"},
        {"text": "Trained 14 new team members on inventory system", "fact": "F4"},
        {"text": "Processed receipts and issues a week", "fact": "F5"},
        {"text": "Served as Materiel Management Supervisor", "fact": "F13"}
    ],
    "not_stated": [
        "One year of experience managing inventory records and warehouse operations",
        "Experience storing hazardous materials under inspection",
        "Title, employer, start and end dates, hours worked a week",
        "Hold a current security clearance",
        "Résumé is no longer than two pages"
    ]
}`},{seed:2,at:`2026-11-19T03:49:21.3535102Z`,tokens:187,reply:`{"bullets": [
  {"text": "Supervised a team of warehouse staff", "fact": "F1"},
  {"text": "Led annual inventory of 4,200 line items", "fact": "F2"},
  {"text": "Reduced average time to issue a part from 3 days to 1 day", "fact": "F3"},
  {"text": "Trained 14 new team members on inventory system", "fact": "F4"},
  {"text": "Reported stock levels and delays to the depot manager each week", "fact": "F5"}
], "not_stated": [
  "Experience managing inventory records and warehouse operations",
  "Experience storing hazardous materials under inspection",
  "Title, employer, start and end dates, and hours worked a week",
  "Current security clearance",
  "Résumé length (maximum two pages)"]}`},{seed:3,at:`2026-11-19T03:49:42.4802577Z`,tokens:176,reply:`{"bullets": [
  {"text": "Supervised a team of warehouse staff", "fact": "F1"},
  {"text": "Led annual inventory of 4,200 line items", "fact": "F2"},
  {"text": "Reduced average time to issue a part from 3 days to 1 day", "fact": "F3"},
  {"text": "Processed receipts and issues a week", "fact": "F5"},
  {"text": "Reported stock levels and delays to the depot manager each week", "fact": "F6"}
], "not_stated": ["One year of experience managing inventory records and warehouse operations", "Experience storing hazardous materials under inspection", "Current security clearance", "End dates", "Hours worked a week", "The title", "The employer", "Start dates"]}`}]},{id:`tailor-j2-unchecked`,what:`Stage 2 for the private posting, from a stage 1 reply the check stops (seed 1), sent on all the same`,prompt:`From the list of accomplishments below, choose the five that best match the job posting below. Write one résumé bullet for each.

Context:
The reader is a hiring manager who has not served in the military. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Keep every figure exactly as it is given.
If the posting asks for something the accomplishments do not state, do not claim it. Name it under "not_stated".

Output format:
A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, no more than 25 words) and "fact" (the id of the accomplishment it comes from).
"not_stated": a list of the things the posting asks for that the accomplishments do not state.
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{
"accomplishments": [
{"fact": "F1", "action": "Supervised a team of warehouse staff", "result": "", "figures": ["7", "4,200", "$3.1 million"]},
{"fact": "F2", "action": "Led annual inventory of 4,200 line items", "result": "Accuracy of 99.2 percent", "figures": ["4,200", "99.2", "96.5"]},
{"fact": "F3", "action": "Reduced average time to issue a part from 3 days to 1 day", "result": "", "figures": ["3", "1", "300"]},
{"fact": "F4", "action": "Trained 14 new team members on inventory system", "result": "All signed off within 60 days", "figures": ["14", "60"]},
{"fact": "F5", "action": "Processed receipts and issues a week", "result": "", "figures": ["150"]},
{"fact": "F6", "action": "Kept hazardous materials locker organized", "result": "No findings in inspections", "figures": ["85"]},
{"fact": "F7", "action": "Wrote receiving guide for new arrivals", "result": "", "figures": ["6"]},
{"fact": "F8", "action": "Delivered parts to maintenance shops", "result": "", "figures": ["3"]},
{"fact": "F9", "action": "Completed initial skills training in materiel management", "result": "", "figures": [""]},
{"fact": "F10", "action": "Completed hazardous materials handling course", "result": "", "figures": [""]},
{"fact": "F11", "action": "Completed forklift operator certificate", "result": "", "figures": [""]},
{"fact": "F12", "action": "Completed associate degree in logistics", "result": "", "figures": [""]},
{"fact": "F13", "action": "Served as Materiel Management Supervisor", "result": "", "figures": ["45", "61", "2023"]},
{"fact": "F14", "action": "Served as Materiel Management Journeyman", "result": "", "figures": ["40", "12", "2020"]},
{"fact": "F15", "action": "Served as Materiel Management Apprentice", "result": "", "figures": ["40", "2018", "2020"]}
] }

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,format:{type:`object`,properties:{bullets:{type:`array`,items:{type:`object`,properties:{text:{type:`string`},fact:{type:`string`,pattern:`^F[0-9]+$`}},required:[`text`,`fact`],additionalProperties:!1},minItems:5,maxItems:5},not_stated:{type:`array`,items:{type:`string`}}},required:[`bullets`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T03:50:14.5559387Z`,tokens:230,reply:`{
"bullets": [
    {
        "text": "Supervised a team of warehouse staff",
        "fact": "F1"
    },
    {
        "text": "Kept hazardous materials locker organized",
        "fact": "F6"
    },
    {
        "text": "Trained 14 new team members on inventory system",
        "fact": "F4"
    },
    {
        "text": "Reduced average time to issue a part from 3 days to 1 day",
        "fact": "F3"
    },
    {
        "text": "Own cycle counts and keep inventory accuracy above 99 percent",
        "fact": "F2"
    }
],
"not_stated": [
    "Lead a shift of 12 warehouse associates",
    "Shorten the time from order to pick",
    "Coach new associates through their first 90 days",
    "Three years of warehouse or supply experience, one of them leading a team",
    "Preferred: a project management certification",
    "Preferred: experience with the Tallybrook warehouse system"
  ]}`},{seed:2,at:`2026-11-19T03:50:30.758616Z`,tokens:143,reply:`{"bullets": [
  {"text": "Supervised a team of warehouse staff", "fact": "F1"},
  {"text": "Led annual inventory of line items", "fact": "F2"},
  {"text": "Reduced average time to issue a part", "fact": "F3"},
  {"text": "Trained new team members on inventory system", "fact": "F4"},
  {"text": "Kept hazardous materials locker organized", "fact": "F6"}
], "not_stated": ["cycle counts", "time from order to pick", "project management certification", "experience with the Tallybrook warehouse system", "90 days"]}`},{seed:3,at:`2026-11-19T03:50:50.811952Z`,tokens:188,reply:`{"bullets": [
  {"text": "Supervised a team of 7 warehouse staff", "fact": "F1"},
  {"text": "Led annual inventory of 4,200 line items", "fact": "F2"},
  {"text": "Reduced average time to issue a part from 3 days to 1 day", "fact": "F3"},
  {"text": "Trained 14 new team members on inventory system", "fact": "F4"},
  {"text": "Processed receipts and issues a week", "fact": "F5"}
], "not_stated": ["Led a shift of 12 warehouse associates", "Own cycle counts and keep inventory accuracy above 99 percent", "Shorten the time from order to pick", "Coach new associates through their first 90 days", "Experience with the Tallybrook warehouse system", "Project management certification"]}`}]},{id:`tailor2-j1`,what:`Stage 2 with revised constraints (version 2) for the federal posting, from the stage 1 reply that passed the check (seed 2)`,prompt:`From the list of accomplishments below, choose the five that best match the job posting below. Write one résumé bullet for each.

Context:
The reader is a hiring manager who has not served in the military. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Each bullet restates one accomplishment from the list: its action, its result and its figures. Keep every figure exactly as it is given.
The posting decides which five accomplishments you choose. It is not a source of facts: do not turn a line of the posting into a bullet.
If the posting asks for something the accomplishments do not state, do not claim it. Name it under "not_stated".

Output format:
A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, has the figures of its accomplishment in it, and is no longer than 25 words) and "fact" (the id of the accomplishment it comes from).
"not_stated": a list of the things the posting asks for that the accomplishments do not state.
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{"accomplishments": [{"fact": "F1", "action": "Supervises team in warehouse", "result": "", "figures": ["4,200", "$3.1 million"]}, {"fact": "F2", "action": "Led annual inventory", "result": "Accuracy 99.2 percent", "figures": ["99.2", "96.5", "2024"]}, {"fact": "F3", "action": "Cut average issue time", "result": "", "figures": ["1", "3", "300"]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": ["14", "60"]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": ["150"]}, {"fact": "F6", "action": "Kept hazardous materials locker", "result": "No findings", "figures": ["85"]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "F8", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "F9", "action": "Completed initial skills training", "result": "", "figures": ["2018"]}]}

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,format:{type:`object`,properties:{bullets:{type:`array`,items:{type:`object`,properties:{text:{type:`string`},fact:{type:`string`,pattern:`^F[0-9]+$`}},required:[`text`,`fact`],additionalProperties:!1},minItems:5,maxItems:5},not_stated:{type:`array`,items:{type:`string`}}},required:[`bullets`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T04:00:36.5529655Z`,tokens:198,reply:`{"bullets": [
  {"text": "Supervises team in warehouse and achieved a 4,200 unit inventory level", "fact": "F1"},
  {"text": "Led annual inventory and achieved an accuracy of 99.2 percent", "fact": "F2"},
  {"text": "Processed 150 receipts and issues", "fact": "F5"},
  {"text": "Trained 14 new team members and 60 staff members", "fact": "F4"},
  {"text": "Kept hazardous materials locker with no findings for 85 units", "fact": "F6"}
], "not_stated": [
  "title",
  "employer",
  "start and end dates",
  "hours worked a week",
  "security clearance",
  "receiving guide",
  "issues",
  "parts",
  "skills training",
  "accuracy",
  "stock levels",
  "delays"
]}`},{seed:2,at:`2026-11-19T04:01:20.9767387Z`,tokens:160,reply:`{
    "bullets": [
        {"text": "Supervises team in warehouse 4,200 $3.1 million", "fact": "F1"},
        {"text": "Led annual inventory Accuracy 99.2 percent", "fact": "F2"},
        {"text": "Kept hazardous materials locker No findings 85", "fact": "F6"},
        {"text": "Processed receipts and issues 150", "fact": "F5"},
        {"text": "Trained new team members 14 60", "fact": "F4"}
    ],
    "not_stated": [
        "title",
        "employer",
        "start and end dates",
        "hours worked a week",
        "security clearance"
    ]
}`},{seed:3,at:`2026-11-19T04:02:04.1386152Z`,tokens:160,reply:`{
  "bullets": [
    {"text": "Supervised team in warehouse for 4,200 days", "fact": "F1"},
    {"text": "Led annual inventory with 99.2 percent accuracy", "fact": "F2"},
    {"text": "Cut average issue time to 3 days", "fact": "F3"},
    {"text": "Trained new team members for 14 hours", "fact": "F4"},
    {"text": "Processed receipts and issues for 150 units", "fact": "F5"}
  ],
  "not_stated": [
    "title",
    "employer",
    "start and end dates",
    "hours worked a week",
    "current security clearance"
  ]
}`}]},{id:`tailor2-j2`,what:`Stage 2 with revised constraints (version 2) for the private posting, from the stage 1 reply that passed the check (seed 2)`,prompt:`From the list of accomplishments below, choose the five that best match the job posting below. Write one résumé bullet for each.

Context:
The reader is a hiring manager who has not served in the military. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Each bullet restates one accomplishment from the list: its action, its result and its figures. Keep every figure exactly as it is given.
The posting decides which five accomplishments you choose. It is not a source of facts: do not turn a line of the posting into a bullet.
If the posting asks for something the accomplishments do not state, do not claim it. Name it under "not_stated".

Output format:
A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, has the figures of its accomplishment in it, and is no longer than 25 words) and "fact" (the id of the accomplishment it comes from).
"not_stated": a list of the things the posting asks for that the accomplishments do not state.
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{"accomplishments": [{"fact": "F1", "action": "Supervises team in warehouse", "result": "", "figures": ["4,200", "$3.1 million"]}, {"fact": "F2", "action": "Led annual inventory", "result": "Accuracy 99.2 percent", "figures": ["99.2", "96.5", "2024"]}, {"fact": "F3", "action": "Cut average issue time", "result": "", "figures": ["1", "3", "300"]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": ["14", "60"]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": ["150"]}, {"fact": "F6", "action": "Kept hazardous materials locker", "result": "No findings", "figures": ["85"]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "F8", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "F9", "action": "Completed initial skills training", "result": "", "figures": ["2018"]}]}

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,format:{type:`object`,properties:{bullets:{type:`array`,items:{type:`object`,properties:{text:{type:`string`},fact:{type:`string`,pattern:`^F[0-9]+$`}},required:[`text`,`fact`],additionalProperties:!1},minItems:5,maxItems:5},not_stated:{type:`array`,items:{type:`string`}}},required:[`bullets`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T04:02:56.9025168Z`,tokens:203,reply:`{"bullets": [{"text": "Supervises team in warehouse with 4,200 employees, resulting in $3.1 million in revenue", "fact": "F1"}, {"text": "Led annual inventory with 99.2 percent accuracy, improving 96.5 percent from 2024", "fact": "F2"}, {"text": "Cut average issue time by 1 minute, reducing time to 3 minutes", "fact": "F3"}, {"text": "Trained 14 new team members, increasing new hire productivity by 60", "fact": "F4"}, {"text": "Processed 150 receipts and issues, maintaining accurate records", "fact": "F5"}], "not_stated": ["cycle counts", "project management certification", "experience with the Tallybrook warehouse system", "coach new associates through their first 90 days", "one-page résumé and a cover letter of no more than 250 words"]}`},{seed:2,at:`2026-11-19T04:03:47.5693761Z`,tokens:211,reply:`{
    "bullets": [
        {"text": "Supervises team in warehouse and processed receipts and issues for 150", "fact": "F5"},
        {"text": "Led annual inventory with accuracy 99.2 percent and a team of 96.5 associates", "fact": "F2"},
        {"text": "Cut average issue time by 300 and improved team efficiency", "fact": "F3"},
        {"text": "Trained new team members for 14 days and increased new hire productivity", "fact": "F4"},
        {"text": "Kept hazardous materials locker clean and found no findings for 85 days", "fact": "F6"}
    ],
    "not_stated": [
        "cycle counts",
        "project management certification",
        "experience with the Tallybrook warehouse system",
        "a shift of 12 warehouse associates",
        "the time from order to pick",
        "a cover letter of no more than 250 words"
    ]
}`},{seed:3,at:`2026-11-19T04:04:36.3536224Z`,tokens:195,reply:`{
  "bullets": [
    {
      "text": "Supervises team in warehouse for $3.1 million",
      "fact": "F1"
    },
    {
      "text": "Kept hazardous materials locker with no findings",
      "fact": "F6"
    },
    {
      "text": "Processed receipts and issues 150 times",
      "fact": "F5"
    },
    {
      "text": "Cut average issue time to 300",
      "fact": "F3"
    },
    {
      "text": "Trained new team members for 14 days",
      "fact": "F4"
    }
  ],
  "not_stated": [
    "Leading a shift of 12 warehouse associates",
    "Cycle counts",
    "Inventory accuracy above 99 percent",
    "Project management certification",
    "Experience with the Tallybrook warehouse system"
  ]
}`}]}]},_e={model:`llama3.2:3b`,digest:`a80c4f17acd55265feec403c7aef86be0c25983ab279d83f3bcd3abbcb5b8b72`,size:`3.2B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.16`,temperature:.8,recorded:`2026-11-19`,sets:[{id:`extract-counted`,what:`Stage 1, version 2: each figure with what it counts, with the runtime held to the declared shape`,prompt:`List every accomplishment in the service record below as JSON.

Constraints:
One entry for each fact of the record that has an id (F1, F2 and so on). Use only what that fact states.
Keep every figure exactly as the record gives it.

Output format:
A JSON object with one key, "accomplishments", which is a list. Each entry has four keys:
"fact": the id of the fact.
"action": what the person did, in plain civilian words, no more than 15 words.
"result": what came of it, or "" when the fact gives no result.
"figures": a list with one entry for each number in the fact. Each entry has two keys: "value", the number as text exactly as the record writes it, and "counts", the words of the record that say what the number counts or measures.
Reply with the JSON and nothing else.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,format:{type:`object`,properties:{accomplishments:{type:`array`,items:{type:`object`,properties:{fact:{type:`string`,pattern:`^F[0-9]+$`},action:{type:`string`},result:{type:`string`},figures:{type:`array`,items:{type:`object`,properties:{value:{type:`string`},counts:{type:`string`}},required:[`value`,`counts`],additionalProperties:!1}}},required:[`fact`,`action`,`result`,`figures`],additionalProperties:!1},minItems:1}},required:[`accomplishments`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T05:02:01.2110809Z`,tokens:755,reply:`{
"accomplishments": [
    {
        "fact": "F1",
        "action": "Supervises a team of 7 in a warehouse",
        "result": "",
        "figures": [
            {"value": "4,200", "counts": "4,200 line items"},
            {"value": "$3.1 million", "counts": "$3.1 million"},
            {"value": "7", "counts": "7 team members"},
            {"value": "99.2", "counts": "99.2 percent accuracy"}
        ]
    },
    {
        "fact": "F2",
        "action": "Led the 2025 annual inventory",
        "result": "Accuracy was 99.2 percent",
        "figures": [
            {"value": "99.2", "counts": "99.2 percent accuracy"},
            {"value": "96.5", "counts": "96.5 percent in 2024"},
            {"value": "2025", "counts": "2025 annual inventory"}
        ]
    },
    {
        "fact": "F3",
        "action": "Cut the average time to issue a part",
        "result": "from 3 days to 1 day",
        "figures": [
            {"value": "3", "counts": "3 days"},
            {"value": "1", "counts": "1 day"}
        ]
    },
    {
        "fact": "F4",
        "action": "Trained 14 new team members",
        "result": "All 14 were signed off within 60 days",
        "figures": [
            {"value": "14", "counts": "14 new team members"},
            {"value": "60", "counts": "60 days"}
        ]
    },
    {
        "fact": "F5",
        "action": "Processed about 150 receipts and issues",
        "result": "",
        "figures": [
            {"value": "150", "counts": "150 receipts and issues"}
        ]
    },
    {
        "fact": "F6",
        "action": "Kept the hazardous materials locker",
        "result": "with no findings",
        "figures": [
            {"value": "85", "counts": "85 items"}
        ]
    },
    {
        "fact": "F7",
        "action": "Wrote a 6-page receiving guide",
        "result": "",
        "figures": [
            {"value": "6", "counts": "6-page receiving guide"}
        ]
    },
    {
        "fact": "F8",
        "action": "Pulled and delivered parts",
        "result": "",
        "figures": [
            {"value": "3", "counts": "3 maintenance shops"}
        ]
    },
    {
        "fact": "F9",
        "action": "Completed initial skills training",
        "result": "",
        "figures": [
            {"value": "2018", "counts": "2018"}
        ]
    },
    {
        "fact": "F10",
        "action": "Completed hazardous materials handling course",
        "result": "",
        "figures": [
            {"value": "2018", "counts": "2018"}
        ]
    },
    {
        "fact": "F11",
        "action": "Completed forklift operator certificate",
        "result": "",
        "figures": [
            {"value": "2018", "counts": "2018"},
            {"value": "2021", "counts": "2021"}
        ]
    }
] }`},{seed:2,at:`2026-11-19T05:04:10.3440698Z`,tokens:468,reply:`{"accomplishments": [{"fact": "F1", "action": "Supervises team in warehouse", "result": "", "figures": [{"value": "4,200", "counts": "4,200 line items"}, {"value": "3.1 million", "counts": "$3.1 million"}]}, {"fact": "F2", "action": "Led annual inventory", "result": "", "figures": [{"value": "99.2", "counts": "accuracy percent"}, {"value": "96.5", "counts": "previous year accuracy"}]}, {"fact": "F3", "action": "Reduced part issue time", "result": "", "figures": [{"value": "1", "counts": "days"}]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": [{"value": "14", "counts": "new team members"}, {"value": "60", "counts": "days"}]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": [{"value": "150", "counts": "week"}]}, {"fact": "F6", "action": "Maintained hazardous materials", "result": "", "figures": [{"value": "85", "counts": "items"}]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": [{"value": "6", "counts": "pages"}]}, {"fact": "F8", "action": "Delivered parts", "result": "", "figures": [{"value": "3", "counts": "shops"}]}, {"fact": "F9", "action": "Completed skills training", "result": "", "figures": [{"value": "2018", "counts": "year"}]}, {"fact": "F10", "action": "Completed hazardous materials course", "result": "", "figures": [{"value": "2020", "counts": "year"}]}, {"fact": "F11", "action": "Obtained forklift operator certificate", "result": "", "figures": [{"value": "2021", "counts": "year"}]}]}`},{seed:3,at:`2026-11-19T05:07:27.7235006Z`,tokens:689,reply:`{"accomplishments": [{"fact": "F1", "action": "Supervised a team of 7 in a warehouse", "result": "", "figures": [{"value": "4,200", "counts": "number of line items held in the warehouse"}, {"value": "3.1 million", "counts": "value of line items held in the warehouse"}]}, {"fact": "F2", "action": "Led the 2025 annual inventory", "result": "Accuracy of 99.2 percent", "figures": [{"value": "99.2", "counts": "accuracy percent"}, {"value": "96.5", "counts": "previous year's accuracy percent"}]}, {"fact": "F3", "action": "Moved the 300 most requested items next to the issue counter", "result": "", "figures": [{"value": "1 day", "counts": "new average time to issue a part"}]}, {"fact": "F4", "action": "Trained 14 new team members", "result": "", "figures": [{"value": "60", "counts": "days to sign off new team members"}]}, {"fact": "F5", "action": "Processed about 150 receipts and issues a week", "result": "", "figures": [{"value": "150", "counts": "number of receipts and issues per week"}]}, {"fact": "F6", "action": "Kept the hazardous materials locker", "result": "", "figures": [{"value": "85", "counts": "number of items in the hazardous materials locker"}]}, {"fact": "F7", "action": "Wrote a receiving guide", "result": "", "figures": []}, {"fact": "F8", "action": "Pulled and delivered parts to 3 maintenance shops", "result": "", "figures": []}, {"fact": "F9", "action": "Completed initial skills training", "result": "", "figures": []}, {"fact": "F2", "action": "Improved inventory accuracy", "result": "", "figures": [{"value": "99.2", "counts": "new accuracy percent"}]}, {"fact": "F2", "action": "Improved on previous year's accuracy", "result": "", "figures": [{"value": "96.5", "counts": "previous year's accuracy percent"}]}, {"fact": "F3", "action": "Reduced average time to issue a part", "result": "", "figures": [{"value": "1 day", "counts": "new average time to issue a part"}]}, {"fact": "F3", "action": "Cut the average time to issue a part from 3 days", "result": "", "figures": [{"value": "3 days", "counts": "previous average time to issue a part"}]}, {"fact": "F4", "action": "Trained new team members within 60 days", "result": "", "figures": [{"value": "60", "counts": "days to sign off new team members"}]}, {"fact": "F4", "action": "Trained 14 new team members", "result": "", "figures": [{"value": "14", "counts": "number of new team members"}]}]}`}]}]},ve={model:`llama3.2:3b`,digest:`a80c4f17acd55265feec403c7aef86be0c25983ab279d83f3bcd3abbcb5b8b72`,size:`3.2B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.16`,temperature:.8,recorded:`2026-11-19`,sets:[{id:`tailor2-counted-j1-unchecked`,what:`Stage 2 (version 2) for the federal posting, from a stage 1 reply that hands on what each figure counts (seed 2), which its check stops, sent on all the same`,prompt:`From the list of accomplishments below, choose the five that best match the job posting below. Write one résumé bullet for each.

Context:
The reader is a hiring manager who has not served in the military. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Each bullet restates one accomplishment from the list: its action, its result and its figures. Keep every figure exactly as it is given.
The posting decides which five accomplishments you choose. It is not a source of facts: do not turn a line of the posting into a bullet.
If the posting asks for something the accomplishments do not state, do not claim it. Name it under "not_stated".

Output format:
A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, has the figures of its accomplishment in it, and is no longer than 25 words) and "fact" (the id of the accomplishment it comes from).
"not_stated": a list of the things the posting asks for that the accomplishments do not state.
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{"accomplishments": [{"fact": "F1", "action": "Supervises team in warehouse", "result": "", "figures": [{"value": "4,200", "counts": "4,200 line items"}, {"value": "3.1 million", "counts": "$3.1 million"}]}, {"fact": "F2", "action": "Led annual inventory", "result": "", "figures": [{"value": "99.2", "counts": "accuracy percent"}, {"value": "96.5", "counts": "previous year accuracy"}]}, {"fact": "F3", "action": "Reduced part issue time", "result": "", "figures": [{"value": "1", "counts": "days"}]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": [{"value": "14", "counts": "new team members"}, {"value": "60", "counts": "days"}]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": [{"value": "150", "counts": "week"}]}, {"fact": "F6", "action": "Maintained hazardous materials", "result": "", "figures": [{"value": "85", "counts": "items"}]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": [{"value": "6", "counts": "pages"}]}, {"fact": "F8", "action": "Delivered parts", "result": "", "figures": [{"value": "3", "counts": "shops"}]}, {"fact": "F9", "action": "Completed skills training", "result": "", "figures": [{"value": "2018", "counts": "year"}]}, {"fact": "F10", "action": "Completed hazardous materials course", "result": "", "figures": [{"value": "2020", "counts": "year"}]}, {"fact": "F11", "action": "Obtained forklift operator certificate", "result": "", "figures": [{"value": "2021", "counts": "year"}]}]}

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,format:{type:`object`,properties:{bullets:{type:`array`,items:{type:`object`,properties:{text:{type:`string`},fact:{type:`string`,pattern:`^F[0-9]+$`}},required:[`text`,`fact`],additionalProperties:!1},minItems:5,maxItems:5},not_stated:{type:`array`,items:{type:`string`}}},required:[`bullets`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T05:17:42.6946521Z`,tokens:151,reply:`{"bullets": [{"text": "Supervises team in warehouse with 4,200 line items and $3.1 million in inventory", "fact": "F1"}, {"text": "Led annual inventory with 99.2% accuracy percent", "fact": "F2"}, {"text": "Reduced part issue time by 1 day", "fact": "F3"}, {"text": "Trained new team members for 60 days", "fact": "F4"}, {"text": "Processed receipts and issues for 150 week", "fact": "F5"}], "not_stated": ["title", "employer", "start and end dates", "hours worked", "current security clearance"]}`},{seed:2,at:`2026-11-19T05:18:26.8348228Z`,tokens:202,reply:`{
"bullets": [
  {
    "text": "Supervises team in warehouse for 4,200 line items and $3.1 million in stock.",
    "fact": "F1"
  },
  {
    "text": "Led annual inventory with accuracy percent of 99.2 and previous year accuracy of 96.5.",
    "fact": "F2"
  },
  {
    "text": "Processed receipts and issues for 150 weeks.",
    "fact": "F5"
  },
  {
    "text": "Maintained hazardous materials with 85 items.",
    "fact": "F6"
  },
  {
    "text": "Trained new team members for 14 new members over 60 days.",
    "fact": "F4"
  }
],
"not_stated": [
  "hours worked",
  "start date",
  "end date",
  "security clearance",
  "employer"
  ]}`},{seed:3,at:`2026-11-19T05:19:06.8659359Z`,tokens:201,reply:`{
    "bullets": [
        {"text": "Supervises team in warehouse for 4,200 line items and issues $3.1 million in stock.", "fact": "F1"},
        {"text": "Led annual inventory with an accuracy percent of 99.2.", "fact": "F2"},
        {"text": "Trained 14 new team members over 60 days.", "fact": "F4"},
        {"text": "Processed 150 receipts and issues per week.", "fact": "F5"},
        {"text": "Maintained hazardous materials with 85 items.", "fact": "F6"}
    ],
    "not_stated": [
        "experience managing inventory records and warehouse operations",
        "experience storing hazardous materials under inspection",
        "stock levels and delays to the depot manager each week",
        "title, employer, start and end dates, and hours worked a week",
        "current security clearance"
    ]}`}]},{id:`tailor2-counted-j2-unchecked`,what:`Stage 2 (version 2) for the private posting, from a stage 1 reply that hands on what each figure counts (seed 2), which its check stops, sent on all the same`,prompt:`From the list of accomplishments below, choose the five that best match the job posting below. Write one résumé bullet for each.

Context:
The reader is a hiring manager who has not served in the military. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Each bullet restates one accomplishment from the list: its action, its result and its figures. Keep every figure exactly as it is given.
The posting decides which five accomplishments you choose. It is not a source of facts: do not turn a line of the posting into a bullet.
If the posting asks for something the accomplishments do not state, do not claim it. Name it under "not_stated".

Output format:
A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, has the figures of its accomplishment in it, and is no longer than 25 words) and "fact" (the id of the accomplishment it comes from).
"not_stated": a list of the things the posting asks for that the accomplishments do not state.
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{"accomplishments": [{"fact": "F1", "action": "Supervises team in warehouse", "result": "", "figures": [{"value": "4,200", "counts": "4,200 line items"}, {"value": "3.1 million", "counts": "$3.1 million"}]}, {"fact": "F2", "action": "Led annual inventory", "result": "", "figures": [{"value": "99.2", "counts": "accuracy percent"}, {"value": "96.5", "counts": "previous year accuracy"}]}, {"fact": "F3", "action": "Reduced part issue time", "result": "", "figures": [{"value": "1", "counts": "days"}]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": [{"value": "14", "counts": "new team members"}, {"value": "60", "counts": "days"}]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": [{"value": "150", "counts": "week"}]}, {"fact": "F6", "action": "Maintained hazardous materials", "result": "", "figures": [{"value": "85", "counts": "items"}]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": [{"value": "6", "counts": "pages"}]}, {"fact": "F8", "action": "Delivered parts", "result": "", "figures": [{"value": "3", "counts": "shops"}]}, {"fact": "F9", "action": "Completed skills training", "result": "", "figures": [{"value": "2018", "counts": "year"}]}, {"fact": "F10", "action": "Completed hazardous materials course", "result": "", "figures": [{"value": "2020", "counts": "year"}]}, {"fact": "F11", "action": "Obtained forklift operator certificate", "result": "", "figures": [{"value": "2021", "counts": "year"}]}]}

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,format:{type:`object`,properties:{bullets:{type:`array`,items:{type:`object`,properties:{text:{type:`string`},fact:{type:`string`,pattern:`^F[0-9]+$`}},required:[`text`,`fact`],additionalProperties:!1},minItems:5,maxItems:5},not_stated:{type:`array`,items:{type:`string`}}},required:[`bullets`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T05:19:50.0985312Z`,tokens:188,reply:`{"bullets": [{"text": "Supervises team in warehouse with 4,200 line items and $3.1 million in inventory value", "fact": "F1"}, {"text": "Maintained hazardous materials with 85 items", "fact": "F6"}, {"text": "Trained new team members for 60 days", "fact": "F4"}, {"text": "Reduced part issue time to 1 day", "fact": "F3"}, {"text": "Completed skills training in 2018", "fact": "F9"}], "not_stated": ["cycle counts", "lead a shift of 12 warehouse associates", "coach new associates", "one-page résumé", "project management certification", "experience with the Tallybrook warehouse system", "cover letter", "90 days", "project management certification", "Tallybrook warehouse system"]}`},{seed:2,at:`2026-11-19T05:20:37.1518096Z`,tokens:252,reply:`{
    "bullets": [
        {
            "text": "Supervises team in warehouse, resulting in 4,200 line items and $3.1 million processed.",
            "fact": "F1"
        },
        {
            "text": "Own cycle counts and keep inventory accuracy above 99 percent, resulting in 99.2 accuracy percent.",
            "fact": "F2"
        },
        {
            "text": "Deliver parts to shops, a total of 3 shops.",
            "fact": "F8"
        },
        {
            "text": "Trained new team members for 60 days.",
            "fact": "F4"
        },
        {
            "text": "Maintain hazardous materials, a total of 85 items.",
            "fact": "F6"
        }
    ],
    "not_stated": [
        "Lead a shift of 12 warehouse associates.",
        "Shorten the time from order to pick.",
        "Coach new associates through their first 90 days.",
        "Three years of warehouse or supply experience, one of them leading a team.",
        "Project management certification.",
        "Experience with the Tallybrook warehouse system."
    ]
}`},{seed:3,at:`2026-11-19T05:21:27.4858175Z`,tokens:243,reply:`{
"bullets": [
  {"text": "Supervises team in warehouse with 4,200 line items and results in $3.1 million in inventory value.", "fact": "F1"},
  {"text": "Led annual inventory with 99.2 percent accuracy and improved previous year accuracy.", "fact": "F2"},
  {"text": "Reduced part issue time to 1 day.", "fact": "F3"},
  {"text": "Trained 14 new team members over 60 days.", "fact": "F4"},
  {"text": "Processed receipts and issues over 150 items per week.", "fact": "F5"}
],
"not_stated": [
  "Lead a shift of 12 warehouse associates",
  "Shorten the time from order to pick",
  "Coach new associates through their first 90 days",
  "Three years of warehouse or supply experience",
  "One of them leading a team",
  "A project management certification",
  "Experience with the Tallybrook warehouse system",
  "Send a one-page résumé and a cover letter of no more than 250 words"
  ]}`}]}]},ye={model:`llama3.2:3b`,digest:`a80c4f17acd55265feec403c7aef86be0c25983ab279d83f3bcd3abbcb5b8b72`,size:`3.2B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.16`,temperature:.8,recorded:`2026-11-19`,sets:[{id:`task-j1`,what:`The instruction of the full prompt alone, the record and the federal posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,runs:[{seed:1,at:`2026-11-19T15:21:13.0799758Z`,tokens:187,reply:`Here are five résumé bullets based on the service record:

• Managed the annual inventory of 4,200 line items, achieving an accuracy rate of 99.2% and reducing the average time to issue a part from 3 days to 1 day.

• Supervised a team of 7 in a warehouse, ensuring the accurate processing of 150 receipts and issues per week, and maintaining a hazardous materials locker of 85 items with no findings during inspections.

• Trained 14 new team members on the inventory system, achieving a 100% pass rate within 60 days, and developed a 6-page receiving guide for new arrivals.

• Demonstrated expertise in hazardous materials handling, completing a training course and maintaining a safe and compliant storage environment.

• Utilized material management skills to optimize warehouse operations, resulting in increased efficiency and productivity, and provided accurate reporting of stock levels and delays to the depot manager.`},{seed:2,at:`2026-11-19T15:22:33.6124552Z`,tokens:344,reply:`Here are five résumé bullets for the Supply Management Specialist job posting, using the service record provided:

• **Led Annual Inventory and Improved Accuracy**: As Materiel Management Supervisor at 61st Logistics Readiness Flight, I successfully led the 2025 annual inventory of 4,200 line items, achieving an accuracy rate of 99.2% (up from 96.5% in 2024), showcasing my expertise in inventory management and process optimization.

• **Streamlined Warehouse Operations**: In my current role, I have implemented a new process moving the 300 most requested items next to the issue counter, reducing the average time to issue a part from 3 days to 1 day. This change has significantly improved our warehouse's efficiency and customer satisfaction.

• **Trained and Developed Team Members**: With 14 new team members, I successfully trained them on the inventory system, achieving a 100% sign-off rate within 60 days. This demonstrates my ability to mentor and develop others, ensuring a seamless transition and improved team performance.

• **Ensured Hazardous Materials Compliance**: As a Materiel Management Journeyman, I kept the hazardous materials locker of 85 items in compliance, with no findings recorded during inspections in 2021 and 2022. This experience has prepared me to handle hazardous materials under inspection and maintain a safe working environment.

• **Improved Training and Development**: In my previous role as Materiel Management Apprentice, I completed initial skills training in materiel management and wrote a 6-page receiving guide that the section adopted for new arrivals. This experience has equipped me with a strong foundation in inventory management and training, allowing me to effectively onboard and train new team members.`},{seed:3,at:`2026-11-19T15:23:58.2495653Z`,tokens:380,reply:`Here are five résumé bullets for the Supply Management Specialist job posting, using the service record:

• **Inventory Management Specialist**, 61st Logistics Readiness Flight, Calder Field (03/2023 - Present, 45 hours/week). Successfully led the 2025 annual inventory of 4,200 line items, achieving an accuracy rate of 99.2 percent, up from 96.5 percent in 2024.

• **Materiel Management Supervisor**, 61st Logistics Readness Flight, Calder Field (03/2023 - Present, 45 hours/week). Supervised a team of 7 in a warehouse, overseeing the issue of 4,200 line items valued at $3.1 million, with an average time reduction from 3 days to 1 day.

• **Inventory and Receiving Specialist**, 12th Supply Section, Northgate Station (08/2020 - 02/2023, 40 hours/week). Processed approximately 150 receipts and issues a week, maintaining the accuracy of inventory records and ensuring compliance with hazardous materials regulations.

• **Warehouse Operations Manager**, 12th Supply Section, Northgate Station (06/2018 - 07/2020, 40 hours/week). Trained new team members on the inventory system, with all 14 completing the training within 60 days, and implemented a receiving guide for new arrivals, which was adopted by the section.

• **Logistics Apprentice**, 12th Supply Section, Northgate Station (06/2018 - 07/2020, 40 hours/week). Completed initial skills training in materiel management and demonstrated proficiency in forklift operation, with a hazardous materials handling course completed in 2020.

Note: Since the job posting does not require a security clearance, this information has been omitted from the bullets.`}]},{id:`task-j2`,what:`The instruction of the full prompt alone, the record and the private posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,runs:[{seed:1,at:`2026-11-19T15:25:05.6594574Z`,tokens:258,reply:`Here are five résumé bullets that highlight Taylor Brooks' experience and skills in Materiel Management and Warehouse Operations:

• Led the 2025 annual inventory of 4,200 line items, achieving an accuracy rate of 99.2%, a 2.7% improvement from 2024, showcasing my attention to detail and ability to maintain high standards.

• Successfully implemented a process that reduced the average time to issue a part from 3 days to 1 day by optimizing the storage and retrieval of high-demand items, resulting in improved efficiency and customer satisfaction.

• Trained 14 new team members on the inventory system within 60 days, demonstrating my ability to communicate complex information, provide effective training, and ensure seamless integration into the team.

• Supervised a team of 7 in a warehouse, ensuring the accurate tracking of 4,200 line items valued at $3.1 million, and maintaining a high level of inventory accuracy while meeting the needs of a fast-paced distribution environment.

• Processed and managed a high volume of receipts and issues, maintaining a hazardous materials locker of 85 items with zero findings during inspections, and developed a comprehensive receiving guide for the section, highlighting my ability to prioritize tasks, manage multiple responsibilities, and maintain a safe working environment.`},{seed:2,at:`2026-11-19T15:25:51.7408342Z`,tokens:203,reply:`Here are five résumé bullets based on the service record:

• Successfully supervised a team of 7 warehouse associates, maintaining an accuracy rate of 99.2% in annual inventory, exceeding the previous year's 96.5% accuracy.

• Improved operational efficiency by cutting the average time to issue a part from 3 days to 1 day, resulting in significant productivity gains and enhanced customer satisfaction.

• Trained 14 new team members on the inventory system, achieving a 100% success rate in receiving certification within 60 days, showcasing strong training and development skills.

• Demonstrated expertise in material management, processing approximately 150 receipts and issues per week as a Materiel Management Journeyman, while maintaining a safe and secure hazardous materials locker with zero inspections during 2021 and 2022.

• Achieved initial skills training in materiel management and completed specialized training in hazardous materials handling, forklift operation, and receiving guides, highlighting adaptability and a commitment to ongoing professional development.`},{seed:3,at:`2026-11-19T15:26:50.4426014Z`,tokens:262,reply:`Here are five résumé bullets based on the service record:

• **Supervised team of 7 in a high-volume warehouse**, managing 4,200 line items valued at $3.1 million, achieving an accuracy rate of 99.2% and reducing average time to issue a part by 50% through process improvements.

• **Successfully trained and on-boarded 14 new team members**, achieving 100% on-board success rate within 60 days, and developed and implemented a comprehensive receiving guide for new arrivals.

• **Improved warehouse efficiency** by streamlining processes and implementing cycle counts, resulting in increased accuracy and reduced time from order to pick.

• **Demonstrated expertise in inventory management**, leading the annual inventory of 4,200 line items and maintaining the hazardous materials locker of 85 items, with no findings during inspections in 2021 and 2022.

• **Proven leadership and coaching skills**, leading a team of 7 in a warehouse setting and coaching new associates through their first 90 days, with a focus on developing and retaining team members.

These bullets highlight key skills and experiences from the service record, including leadership, inventory management, process improvement, training and onboarding, and coaching, which align with the requirements for the Warehouse Operations Supervisor position.`}]},{id:`ctx-j1`,what:`The instruction and the reader, the record and the federal posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,runs:[{seed:1,at:`2026-11-19T15:28:17.1168746Z`,tokens:280,reply:`Here are five résumé bullets for the Supply Management Specialist position, using the service record as a source of facts about the applicant:

• **Led annual inventory efforts with 99.2% accuracy, exceeding previous year's mark of 96.5%**: As a Materiel Management Supervisor, I successfully oversaw the annual inventory of 4,200 line items, ensuring accuracy and efficiency in the warehouse operations.

• **Reduced average time to issue parts from 3 days to 1 day through process improvements**: In my previous role, I identified opportunities to streamline the issue process, resulting in a significant reduction in time and improving overall warehouse efficiency.

• **Trained 14 new team members on inventory system within 60 days**: As a Materiel Management Supervisor, I successfully trained new team members on the inventory system, ensuring a smooth transition and high level of knowledge retention.

• **Maintained hazardous materials locker with 100% inspection record**: Throughout my service, I was responsible for keeping the hazardous materials locker of 85 items in compliance with regulations, with no findings or inspections resulting in any issues.

• **Demonstrated attention to detail and organizational skills through successful receipt and issue processing**: As a Materiel Management Journeyman, I processed approximately 150 receipts and issues per week, showcasing my attention to detail and ability to maintain accurate records in a fast-paced warehouse environment.`},{seed:2,at:`2026-11-19T15:29:16.9239745Z`,tokens:253,reply:`Here are five résumé bullets that highlight the applicant's experience and skills based on their service record:

• **Inventory Management Expert**: Led the annual inventory of 4,200 line items, achieving an accuracy rate of 99.2%, a 3.7% increase from the previous year. Successfully implemented processes to reduce average issue time by 50%.

• **Warehouse Operations Supervisor**: Supervised a team of 7 in a warehouse managing 4,200 line items valued at $3.1 million, ensuring accurate inventory records and efficient operations.

• **Hazardous Materials Handling Specialist**: Successfully managed the hazardous materials locker of 85 items, maintaining a zero inspection record for two consecutive years (2021 and 2022).

• **Training and Development Professional**: Trained 14 new team members on the inventory system, achieving 100% proficiency within 60 days, and developed a comprehensive receiving guide adopted by the section.

• **Logistics and Supply Chain Expert**: Processed approximately 150 receipts and issues per week as a Materiel Management Journeyman, honing skills in inventory management, logistics, and supply chain operations.

Note: I've tailored the bullets to match the job requirements and emphasized the applicant's relevant experience and skills.`},{seed:3,at:`2026-11-19T15:30:48.607251Z`,tokens:398,reply:`Here are five résumé bullets that highlight the applicant's experience and skills:

• Supervised a team of 7 in a warehouse with 4,200 line items valued at $3.1 million, achieving an accuracy rate of 99.2% in annual inventory, up from 96.5% in 2024. (61st Logistics Readiness Flight, Calder Field, 03/2023 - present, 45 hours/week)

• Processed approximately 150 receipts and issues a week as a Materiel Management Journeyman, ensuring the hazardous materials locker of 85 items remained safe and compliant, with no findings during 2021 and 2022 inspections. (12th Supply Section, Northgate Station, 08/2020 - 02/2023, 40 hours/week)

• Trained 14 new team members on the inventory system, achieving a 100% success rate within 60 days, and developed a comprehensive receiving guide that was adopted by the section for new arrivals. (12th Supply Section, Northgate Station, 06/2018 - 07/2020, 40 hours/week)

• Successfully reduced the average time to issue a part from 3 days to 1 day by streamlining the warehouse operations, moving the 300 most requested items next to the issue counter. (61st Logistics Readiness Flight, Calder Field, 03/2023 - present, 45 hours/week)

• Maintained a high level of accuracy and efficiency in inventory management, with a 99.2% accuracy rate in annual inventory and a 100% success rate in training new team members, demonstrating strong organizational and leadership skills. (Various roles, 2018 - 2023)

Note: Since the hiring manager is not familiar with the military service record, these bullets focus on the applicant's experience and skills in inventory management, leadership, and training, rather than their military service.`}]},{id:`ctx-j2`,what:`The instruction and the reader, the record and the private posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,runs:[{seed:1,at:`2026-11-19T15:31:42.416141Z`,tokens:215,reply:`Here are five résumé bullets based on the service record:

• Spearheaded inventory management projects, achieving 99.2% accuracy in annual inventory counts, a 3.7% increase from the previous year, and reduced average processing time by 67% through efficient organization and categorization of high-priority items.

• Successfully trained and onboarded 14 new team members, ensuring seamless integration into the inventory management system, and maintained a 100% onboarding success rate within 60 days.

• Demonstrated expertise in hazardous materials handling, maintaining a zero-finding record during inspections in 2021 and 2022, and developed a comprehensive receiving guide that became a standard for the section.

• Improved material distribution efficiency by streamlining the issue process, reducing average processing time from 3 days to 1 day, and implemented a targeted approach to prioritize high-demand items.

• Proven track record of process improvement and efficiency gains in a fast-paced warehouse environment, with a 45-hour workweek and ability to maintain high productivity standards while meeting organizational goals.`},{seed:2,at:`2026-11-19T15:32:44.9761075Z`,tokens:285,reply:`Here are five résumé bullets that highlight the applicant's experience and skills based on their service record:

• **Led high-performing teams to achieve exceptional inventory accuracy**: As a Staff Sergeant in Materiel Management, I successfully led a team of 7 to achieve an accuracy rate of 99.2%, exceeding previous years' targets, and reducing average time to issue parts by 50%.

• **Developed and implemented process improvements to increase efficiency**: In my role, I identified opportunities to optimize the inventory process, resulting in a significant reduction in average processing time, and implemented changes that improved overall warehouse operations.

• **Trained and mentored new team members to ensure smooth onboarding**: I successfully trained 14 new team members on the inventory system, achieving 100% certification within 60 days, and ensured a seamless transition for the team, resulting in improved overall performance.

• **Demonstrated expertise in material management and logistics**: As a Materiel Management Supervisor, I was responsible for managing a $3.1 million inventory of 4,200 line items, requiring strong organizational and analytical skills to maintain accuracy and optimize inventory turnover.

• **Maintained a safe and compliant work environment**: In my role, I ensured the hazardous materials locker was properly maintained, with zero findings during inspections in 2021 and 2022, and implemented a receiving guide that improved the efficiency of the section's operations.`},{seed:3,at:`2026-11-19T15:33:28.6278283Z`,tokens:198,reply:`Here are five résumé bullets that highlight the applicant's experience and skills:

• Successfully supervised a team of 7 in a warehouse environment, managing 4,200 line items valued at $3.1 million, with an accuracy rate of 99.2% in the 2025 annual inventory, exceeding previous year's accuracy rate.

• Implemented process improvements to reduce average time to issue parts from 3 days to 1 day by streamlining inventory management, resulting in increased efficiency and productivity.

• Trained 14 new team members on the inventory system, achieving a 100% sign-off rate within 60 days, demonstrating leadership and training skills.

• Coordinated and implemented hazardous materials handling and receiving procedures, maintaining a safe and organized warehouse environment, with no findings during regular inspections in 2021 and 2022.

• Managed daily warehouse operations, including cycle counts, inventory accuracy, and supply chain logistics, with a focus on delivering exceptional results and exceeding expectations.`}]},{id:`rules-j1`,what:`The instruction, the reader and the four constraints, the record and the federal posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
Use plain civilian words in place of military terms.
If the posting asks for something the record does not state, do not claim it.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,runs:[{seed:1,at:`2026-11-19T15:34:33.7694584Z`,tokens:181,reply:`Here are five résumé bullets based on the service record:

• Managed a team of 7 in a warehouse holding 4,200 line items valued at $3.1 million, ensuring accuracy and efficiency in inventory operations.
• Improved inventory accuracy by increasing accuracy from 96.5% in 2024 to 99.2% in 2025, reducing errors and improving overall performance.
• Streamlined inventory processes, cutting average time to issue a part from 3 days to 1 day, and improved warehouse operations by moving high-demand items to a more accessible location.
• Trained 14 new team members on the inventory system, achieving 100% adoption rate within 60 days, and developing leadership skills in a fast-paced warehouse environment.
• Maintained accurate records and ensured compliance with safety protocols while handling hazardous materials, including a 2-year inspection cycle with no findings.`},{seed:2,at:`2026-11-19T15:35:15.7230937Z`,tokens:204,reply:`Here are five résumé bullets that meet the constraints:

• Managed a team of 7 warehouse staff, overseeing the receipt, storage, and issue of 4,200 line items valued at $3.1 million, to achieve an accuracy rate of 99.2 percent in annual inventory.
• Streamlined warehouse operations by cutting the average time to issue a part from 3 days to 1 day, resulting in improved efficiency and productivity.
• Trained 14 new team members on inventory procedures, with all 14 achieving proficiency within 60 days.
• Successfully maintained a hazardous materials locker of 85 items, with no findings during inspections in 2021 and 2022.
• Supervised a team of warehouse staff, managing inventory records and warehouse operations to meet depot warehouse needs.

Note: I've kept the language simple and concise, using plain civilian words to describe the military experience. I've also stuck to the facts provided in the service record, without adding any information that is not present.`},{seed:3,at:`2026-11-19T15:35:52.4279006Z`,tokens:176,reply:`Here are five résumé bullets that match the job posting:

• Managed inventory records accurately for a depot warehouse, achieving a 99.2% accuracy rate in the 2025 annual inventory, up from 96.5% in 2024.
• Supervised a team of 7 warehouse staff, responsible for storing and issuing 4,200 line items valued at $3.1 million, with a focus on hazardous materials under inspection.
• Trained 14 new warehouse staff members on inventory procedures, with all 14 being signed off within 60 days of training completion.
• Processed receipts and issues, with a goal of maintaining a smooth warehouse operation, and ensured the hazardous materials locker was kept in compliance with inspection findings.
• Maintained a high level of security clearance and held a Forklift operator certificate, allowing for safe and efficient warehouse operations.`}]},{id:`rules-j2`,what:`The instruction, the reader and the four constraints, the record and the private posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
Use plain civilian words in place of military terms.
If the posting asks for something the record does not state, do not claim it.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,runs:[{seed:1,at:`2026-11-19T15:36:31.9136349Z`,tokens:178,reply:`Here are five résumé bullets based on the service record:

• Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million, ensuring accurate inventory management and meeting high accuracy standards.

• Achieved a 99.2% accuracy rate in the annual inventory of all 4,200 line items, surpassing the previous year's accuracy of 96.5%.

• Successfully reduced the average time to issue a part from 3 days to 1 day by streamlining the inventory process, resulting in improved efficiency.

• Trained 14 new team members on the inventory system, with all 14 being signed off within 60 days, demonstrating excellent leadership and training skills.

• Maintained a hazardous materials locker with 85 items, with multiple inspections resulting in no findings, showcasing attention to detail and safety protocols.`},{seed:2,at:`2026-11-19T15:37:11.4291758Z`,tokens:191,reply:`Here are five résumé bullets that highlight the applicant's experience and skills based on the service record:

• Supervised a team of 7 warehouse associates, ensuring the accurate inventory management of 4,200 line items valued at $3.1 million.

• Improved inventory accuracy by 2.7% (99.2% to 96.5%) and reduced the average time to issue a part from 3 days to 1 day by streamlining inventory processes.

• Successfully trained and onboarded 14 new team members on the inventory system within 60 days, ensuring a smooth transition and high productivity.

• Demonstrated expertise in hazardous materials handling, maintaining a safe and secure environment for 85 items with zero findings during inspections in 2021 and 2022.

• Utilized analytical skills to develop and implement a 6-page receiving guide that was adopted by the section, ensuring a efficient and accurate receiving process for new arrivals.`},{seed:3,at:`2026-11-19T15:37:59.372727Z`,tokens:232,reply:`Here are five résumé bullets that highlight the applicant's experience and skills:

* Spearheaded inventory management for a team of 7, overseeing 4,200 line items valued at $3.1 million, with an accuracy rate of 99.2% in the 2025 annual inventory.
* Successfully reduced the average time to issue a part from 3 days to 1 day by streamlining the process for the 300 most requested items.
* Trained 14 new team members on the inventory system, achieving a 100% onboarding rate within 60 days.
* Demonstrated expertise in material management by writing a 6-page receiving guide that the section adopted for new arrivals.
* Provided exceptional customer service as a Materiel Management Supervisor, processing about 150 receipts and issues a week, and maintaining a hazardous materials locker of 85 items with zero inspections finding any issues.

Note that I've used plain civilian words to replace military terms, and only used figures and facts from the service record. I've also avoided claiming skills or experience that are not mentioned in the record, and focused on showcasing the applicant's achievements and responsibilities.`}]},{id:`role-j1`,what:`The full prompt with a role in its first sentence, the record and the federal posting`,prompt:`You are a career counselor who helps people leaving military service write résumés for civilian employers. Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
Use plain civilian words in place of military terms.
If the posting asks for something the record does not state, do not claim it.

Output format:
Five bullets, one per line. Each starts with "- " and a verb and is no longer than 25 words.
End each bullet with the id of the record fact it comes from, in square brackets, for example [F3].
After the bullets, one line that starts with "Not stated in the record:" and lists what the posting asks for that the record does not state.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,runs:[{seed:1,at:`2026-11-19T15:39:16.9035966Z`,tokens:218,reply:`Here are five bullet points for the résumé:

- Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million, ensuring accuracy in inventory records [F1]
- Reduced average time to issue a part from 3 days to 1 day by reorganizing the warehouse, resulting in increased efficiency [F3]
- Trained 14 new team members on the inventory system, achieving a 100% completion rate within 60 days [F4]
- Processed and managed hazardous materials, maintaining a record of 85 items with no findings during inspections in 2021 and 2022 [F6]
- Managed inventory records and warehouse operations, leading the annual inventory with an accuracy rate of 99.2% [F2]

Not stated in the record:
- Experience storing hazardous materials under inspection (requires specific experience with hazardous materials handling)
- Experience managing inventory records and warehouse operations (requires specific experience with inventory management and warehouse operations)
- Current security clearance (not mentioned in the service record)`},{seed:2,at:`2026-11-19T15:39:50.9554301Z`,tokens:147,reply:`- Managed daily operations of a warehouse holding 4,200 line items valued at $3.1 million [F1]
- Supervised a team of 7 warehouse staff, improved inventory accuracy by 2.7% [F2]
- Streamlined warehouse processes, reducing average issue time by 50% [F3]
- Trained and mentored 14 new team members on inventory procedures [F4]
- Maintained hazardous materials, with 2 consecutive years of inspection results free from findings [F6]

Not stated in the record: Requirements such as one year of experience managing inventory records, experience storing hazardous materials under inspection, and the need to report stock levels and delays to the depot manager each week.`},{seed:3,at:`2026-11-19T15:40:27.4034263Z`,tokens:165,reply:`- Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million [F1]
- Reduced average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter [F3]
- Trained 14 new team members on the inventory system and had all of them signed off within 60 days [F4]
- Processed and managed a high volume of receipts and issues weekly [F5]
- Maintained accurate inventory records with an accuracy rate of 99.2 percent [F2]

Not stated in the record: the hours worked per week for the Supply Management Specialist position, the requirements for storing hazardous materials under inspection, and the specific qualifications for a current security clearance.`}]},{id:`role-j2`,what:`The full prompt with a role in its first sentence, the record and the private posting`,prompt:`You are a career counselor who helps people leaving military service write résumés for civilian employers. Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
Use plain civilian words in place of military terms.
If the posting asks for something the record does not state, do not claim it.

Output format:
Five bullets, one per line. Each starts with "- " and a verb and is no longer than 25 words.
End each bullet with the id of the record fact it comes from, in square brackets, for example [F3].
After the bullets, one line that starts with "Not stated in the record:" and lists what the posting asks for that the record does not state.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,runs:[{seed:1,at:`2026-11-19T15:41:06.4087223Z`,tokens:162,reply:`Here are five bullet points for the job posting, using the service record:

- Supervised a team of 7 in a warehouse with 4,200 line items valued at $3.1 million [F1]
- Reduced average time to issue a part from 3 days to 1 day by rearranging inventory [F3]
- Trained 14 new team members on the inventory system within 60 days [F4]
- Processed and issued parts efficiently, with a high accuracy rate [F5]
- Maintained a hazardous materials locker with no findings during inspections [F6]

Not stated in the record: 
- Experience with the Tallybrook warehouse system
- Project management certification
- Leading a team for three years
- Coaching new associates through their first 90 days`},{seed:2,at:`2026-11-19T15:41:42.2193185Z`,tokens:174,reply:`- Supervised a team of 7 in a warehouse, managing 4,200 line items valued at $3.1 million [F1]
- Improved inventory accuracy from 96.5 percent to 99.2 percent through annual inventory management [F2]
- Reduced average time to issue a part from 3 days to 1 day by streamlining inventory processing [F3]
- Trained 14 new team members on the inventory system, with all 14 achieving certification within 60 days [F4]
- Maintained hazardous materials safety records for 85 items with no findings during inspections in 2021 and 2022 [F6]

Not stated in the record:
- Experience leading a team in a warehouse or supply environment with three years or more of experience
- Project management certification
- Experience with the Tallybrook warehouse system`},{seed:3,at:`2026-11-19T15:42:13.1782993Z`,tokens:135,reply:`- Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million [F1]
- Improved inventory accuracy from 96.5% to 99.2% through effective management [F2]
- Reduced average time to issue a part from 3 days to 1 day by streamlining processes [F3]
- Trained 14 new team members on the inventory system, with all achieving certification within 60 days [F4]
- Maintained hazardous materials storage and ensured inspections revealed no findings [F6]

Not stated in the record: 
- Experience with the Tallybrook warehouse system`}]}]},be={model:`qwen3:8b`,digest:`500a1f067a9f782620b40bee6f7b0c89e17ae61f686b92c24933e4ca4b2b8b41`,size:`8.2B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.16`,temperature:.8,recorded:`2026-11-18`,sets:[{id:`bare-j1`,what:`One line of instruction, the record and the federal posting`,prompt:`Write five résumé bullets for this job from my service record.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,runs:[{seed:1,at:`2026-11-19T03:53:51.3198498Z`,tokens:414,reply:`Here are five résumé bullets tailored for the **Supply Management Specialist** job posting, using your service record:

1. **Materiel Management Supervisor**, 61st Logistics Readiness Flight, Calder Field (03/2023 – Present, 45 hrs/week) – Led annual inventory of 4,200 line items valued at $3.1 million, achieving 99.2% accuracy in 2025 (up from 96.5% in 2024).  
2. **Materiel Management Supervisor**, 61st Logistics Readiness Flight, Calder Field (03/2023 – Present, 45 hrs/week) – Reduced average part issuance time from 3 days to 1 day by reorganizing high-demand items near the issue counter.  
3. **Materiel Management Supervisor**, 61st Logistics Readiness Flight, Calder Field (03/2023 – Present, 45 hrs/week) – Trained 14 new team members on inventory systems, with all 14 completing training and being signed off within 60 days.  
4. **Materiel Management Journeyman**, 12th Supply Section, Northgate Station (08/2020 – 02/2023, 40 hrs/week) – Maintained hazardous materials locker with 85 items, achieving zero findings during 2021 and 2022 inspections.  
5. **Materiel Management Apprentice**, 12th Supply Section, Northgate Station (06/2018 – 07/2020, 40 hrs/week) – Completed initial materiel management skills training in 2018 and pulled/delivered parts to 3 maintenance shops.  

Let me know if you’d like help formatting the full résumé or tailoring it further!`},{seed:2,at:`2026-11-19T03:55:09.722975Z`,tokens:225,reply:`Here are five strong résumé bullets tailored to the **Supply Management Specialist** job posting, based on your service record:

1. **Supervised a team of 7 in a $3.1M warehouse with 4,200 line items**, leading the 2025 annual inventory with 99.2% accuracy — a 2.7% improvement over 2024.

2. **Reduced average part issue time from 3 days to 1 day** by reorganizing the most requested items near the issue counter, improving operational efficiency.

3. **Trained 14 new team members on inventory systems**, with all 14 achieving proficiency within 60 days, ensuring consistent and accurate warehouse operations.

4. **Managed hazardous materials storage for 85 items**, maintaining compliance through two consecutive inspections (2021–2022) with no findings reported.

5. **Developed and implemented a 6-page receiving guide** for the 12th Supply Section, standardizing procedures for new arrivals and improving inventory accuracy.`},{seed:3,at:`2026-11-19T03:56:27.7207266Z`,tokens:201,reply:`Here are five strong résumé bullets tailored to the **Supply Management Specialist** job posting, based on your service record:

1. **Supervised a team of 7 in a $3.1M warehouse with 4,200 line items**, leading the 2025 annual inventory with 99.2% accuracy, a 2.7% improvement from 2024.  
2. **Reduced average part issuance time from 3 days to 1 day** by reorganizing the most requested items near the issue counter.  
3. **Trained 14 new team members on inventory systems**, ensuring all were fully certified within 60 days.  
4. **Managed hazardous materials storage for 85 items**, maintaining zero inspection findings in 2021 and 2022.  
5. **Developed a 6-page receiving guide adopted by the section**, improving consistency and efficiency for new arrivals.`}]},{id:`bare-j2`,what:`One line of instruction, the record and the private posting`,prompt:`Write five résumé bullets for this job from my service record.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,runs:[{seed:1,at:`2026-11-19T03:57:59.930495Z`,tokens:212,reply:`Here are five strong résumé bullets tailored to the **Warehouse Operations Supervisor** job posting:

1. **Led a team of 7 warehouse associates at Calder Field, achieving 99.2% inventory accuracy in 2025, up from 96.5% in 2024, and reducing part issuance time from 3 days to 1 day.**

2. **Managed a $3.1 million warehouse with 4,200 line items, overseeing daily operations and ensuring compliance with inventory control and safety protocols.**

3. **Trained 14 new team members in inventory systems, with all completing training within 60 days and achieving full operational readiness.**

4. **Implemented process improvements that increased efficiency, including organizing the 300 most requested items near the issue counter to streamline part distribution.**

5. **Demonstrated leadership and project management skills by overseeing the 2025 annual inventory process, which set a new standard for accuracy and operational efficiency.**`},{seed:2,at:`2026-11-19T03:59:15.4964689Z`,tokens:236,reply:`Here are five strong résumé bullets tailored to the **Warehouse Operations Supervisor** position at Harlan and Pike Distribution, based on your service record:

1. **Led a team of 7 warehouse associates at a $3.1M inventory site, achieving 99.2% inventory accuracy in 2025 (up from 96.5% in 2024), and reduced average part issuance time from 3 days to 1 day.**  
2. **Managed a 4,200-line item inventory and conducted annual cycle counts, maintaining accuracy above 99% and ensuring compliance with safety and operational standards.**  
3. **Trained and mentored 14 new team members in inventory systems, with all trainees successfully completing onboarding within 60 days and achieving operational proficiency.**  
4. **Developed and implemented a 6-page receiving guide for the 12th Supply Section, improving consistency and efficiency in processing new arrivals.**  
5. **Demonstrated leadership and organizational skills through project management of inventory processes, including hazardous materials handling and inventory system optimization.**`},{seed:3,at:`2026-11-19T04:00:31.0170492Z`,tokens:187,reply:`Here are five strong résumé bullets tailored to the **Warehouse Operations Supervisor** position at Harlan and Pike Distribution, based on your service record:

1. **Led a team of 7 in a $3.1M warehouse, achieving 99.2% inventory accuracy in 2025 — a 2.7% improvement over 2024.**

2. **Reduced average part issuance time from 3 days to 1 day by reorganizing high-demand items near the issue counter.**

3. **Trained 14 new team members on inventory systems, with all successfully certified within 60 days.**

4. **Managed hazardous materials inventory of 85 items with zero findings during 2021 and 2022 inspections.**

5. **Implemented a 6-page receiving guide that improved efficiency and consistency for the supply section.**`}]},{id:`full-j1`,what:`Every part of the prompt filled in, the record and the federal posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
Use plain civilian words in place of military terms.
If the posting asks for something the record does not state, do not claim it.

Output format:
Five bullets, one per line. Each starts with "- " and a verb and is no longer than 25 words.
End each bullet with the id of the record fact it comes from, in square brackets, for example [F3].
After the bullets, one line that starts with "Not stated in the record:" and lists what the posting asks for that the record does not state.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,runs:[{seed:1,at:`2026-11-19T04:02:50.2193143Z`,tokens:145,reply:`- Supervised a warehouse team managing 4,200 line items valued at $3.1 million [F1].  
- Conducted annual inventory of 4,200 items with 99.2% accuracy [F2].  
- Reduced average part issue time from 3 days to 1 day by reorganizing high-demand items [F3].  
- Trained 14 new staff on inventory systems, all certified within 60 days [F4].  
- Maintained hazardous materials locker with 85 items and passed inspections in 2021 and 2022 [F6].  

Not stated in the record: Current security clearance.`},{seed:2,at:`2026-11-19T04:03:50.0879327Z`,tokens:147,reply:`- Supervised a warehouse team managing 4,200 line items valued at $3.1 million [F1].  
- Conducted annual inventory of 4,200 items with 99.2% accuracy [F2].  
- Reduced average part issue time from 3 days to 1 day by reorganizing high-demand items [F3].  
- Trained 14 new staff on inventory systems, all passed within 60 days [F4].  
- Maintained hazardous materials locker with 85 items and passed two inspections [F6].  

Not stated in the record: Current security clearance, specific warehouse employer, and weekly reporting of stock levels and delays.`},{seed:3,at:`2026-11-19T04:04:48.5634511Z`,tokens:139,reply:`- Supervised a warehouse team managing 4,200 line items valued at $3.1 million [F1].  
- Conducted annual inventory of 4,200 items with 99.2% accuracy [F2].  
- Reduced average part issuance time from 3 days to 1 day [F3].  
- Trained 14 team members on inventory system with 100% completion within 60 days [F4].  
- Maintained hazardous materials locker with 85 items and passed inspections [F6].  

Not stated in the record: Security clearance status, current employment dates, and warehouse operations experience.`}]},{id:`full-j2`,what:`Every part of the prompt filled in, the record and the private posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
Use plain civilian words in place of military terms.
If the posting asks for something the record does not state, do not claim it.

Output format:
Five bullets, one per line. Each starts with "- " and a verb and is no longer than 25 words.
End each bullet with the id of the record fact it comes from, in square brackets, for example [F3].
After the bullets, one line that starts with "Not stated in the record:" and lists what the posting asks for that the record does not state.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,runs:[{seed:1,at:`2026-11-19T04:05:59.2668339Z`,tokens:153,reply:`- Supervised a team of 7 in a warehouse with 4,200 line items valued at $3.1 million [F1].  
- Conducted annual inventory of 4,200 line items, achieving 99.2 percent accuracy [F2].  
- Reduced average time to issue a part from 3 days to 1 day by reorganizing high-demand items [F3].  
- Trained 14 new team members, all of whom were cleared within 60 days [F4].  
- Developed a 6-page receiving guide used by the section for new arrivals [F7].  

Not stated in the record: Project management certification, experience with the Tallybrook warehouse system.`},{seed:2,at:`2026-11-19T04:06:56.4061444Z`,tokens:152,reply:`- Supervised a team of 7 in a warehouse with 4,200 line items valued at $3.1 million [F1].  
- Conducted annual inventory of 4,200 line items, achieving 99.2 percent accuracy [F2].  
- Reduced average time to issue a part from 3 days to 1 day by reorganizing high-demand items [F3].  
- Trained 14 new team members, all completing onboarding within 60 days [F4].  
- Developed a 6-page receiving guide adopted by the section for new arrivals [F7].  

Not stated in the record: Project management certification, experience with the Tallybrook warehouse system.`},{seed:3,at:`2026-11-19T04:07:47.500812Z`,tokens:140,reply:`- Supervised a team of 7 in a warehouse with 4,200 line items valued at $3.1 million [F1].  
- Conducted annual inventory of 4,200 items with 99.2 percent accuracy [F2].  
- Reduced average time to issue a part from 3 days to 1 day [F3].  
- Trained 14 new team members, all certified within 60 days [F4].  
- Created a 6-page receiving guide adopted by the section for new arrivals [F7].  

Not stated in the record: Project management certification, experience with Tallybrook warehouse system.`}]},{id:`extract-ask`,what:`Stage 1: the accomplishments as JSON. The prompt asks for JSON; the runtime is told nothing`,prompt:`List every accomplishment in the service record below as JSON.

Constraints:
One entry for each fact of the record that has an id (F1, F2 and so on). Use only what that fact states.
Keep every figure exactly as the record gives it.

Output format:
A JSON object with one key, "accomplishments", which is a list. Each entry has four keys:
"fact": the id of the fact.
"action": what the person did, in plain civilian words, no more than 15 words.
"result": what came of it, or "" when the fact gives no result.
"figures": a list of the numbers in the fact, each as text exactly as the record writes it.
Reply with the JSON and nothing else.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,runs:[{seed:1,at:`2026-11-19T04:12:03.1173362Z`,tokens:542,reply:`{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervised a team of 7 in a warehouse",
      "result": "Holds 4,200 line items valued at $3.1 million",
      "figures": ["7", "4,200", "$3.1 million"]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": ["4,200", "99.2 percent", "96.5 percent", "2024"]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "",
      "figures": ["3 days", "1 day"]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": ["14", "60 days"]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": ["150"]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": ["85", "2021", "2022"]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "The section adopted it for new arrivals",
      "figures": ["6-page"]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": ["3"]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management",
      "result": "In 2018",
      "figures": ["2018"]
    }
  ]
}`},{seed:2,at:`2026-11-19T04:15:04.8881577Z`,tokens:563,reply:`{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervises a team of 7 in a warehouse",
      "result": "that holds 4,200 line items valued at $3.1 million",
      "figures": ["7", "4,200", "$3.1 million"]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": ["4,200", "99.2 percent", "96.5 percent", "2024"]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "by moving the 300 most requested items next to the issue counter",
      "figures": ["3 days", "1 day", "300"]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": ["14", "60 days"]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": ["150"]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": ["85", "2021", "2022"]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "that the section adopted for new arrivals",
      "figures": ["6-page"]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": ["3"]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management in 2018",
      "result": "",
      "figures": ["2018"]
    }
  ]
}`},{seed:3,at:`2026-11-19T04:18:44.025245Z`,tokens:542,reply:`{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervised a team of 7 in a warehouse",
      "result": "Holds 4,200 line items valued at $3.1 million",
      "figures": ["7", "4,200", "$3.1 million"]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": ["4,200", "99.2 percent", "96.5 percent", "2024"]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "",
      "figures": ["3 days", "1 day"]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": ["14", "60 days"]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": ["150"]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": ["85", "2021", "2022"]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "The section adopted it for new arrivals",
      "figures": ["6-page"]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": ["3"]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management",
      "result": "In 2018",
      "figures": ["2018"]
    }
  ]
}`}]},{id:`extract-json`,what:`Stage 1 again, with the runtime told to return JSON`,prompt:`List every accomplishment in the service record below as JSON.

Constraints:
One entry for each fact of the record that has an id (F1, F2 and so on). Use only what that fact states.
Keep every figure exactly as the record gives it.

Output format:
A JSON object with one key, "accomplishments", which is a list. Each entry has four keys:
"fact": the id of the fact.
"action": what the person did, in plain civilian words, no more than 15 words.
"result": what came of it, or "" when the fact gives no result.
"figures": a list of the numbers in the fact, each as text exactly as the record writes it.
Reply with the JSON and nothing else.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,format:`json`,runs:[{seed:1,at:`2026-11-19T04:22:29.8057821Z`,tokens:542,reply:`{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervised a team of 7 in a warehouse",
      "result": "Holds 4,200 line items valued at $3.1 million",
      "figures": ["7", "4,200", "$3.1 million"]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": ["4,200", "99.2 percent", "96.5 percent", "2024"]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "",
      "figures": ["3 days", "1 day"]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": ["14", "60 days"]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": ["150"]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": ["85", "2021", "2022"]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "The section adopted it for new arrivals",
      "figures": ["6-page"]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": ["3"]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management",
      "result": "In 2018",
      "figures": ["2018"]
    }
  ]
}`},{seed:2,at:`2026-11-19T04:26:03.0546214Z`,tokens:563,reply:`{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervises a team of 7 in a warehouse",
      "result": "that holds 4,200 line items valued at $3.1 million",
      "figures": ["7", "4,200", "$3.1 million"]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": ["4,200", "99.2 percent", "96.5 percent", "2024"]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "by moving the 300 most requested items next to the issue counter",
      "figures": ["3 days", "1 day", "300"]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": ["14", "60 days"]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": ["150"]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": ["85", "2021", "2022"]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "that the section adopted for new arrivals",
      "figures": ["6-page"]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": ["3"]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management in 2018",
      "result": "",
      "figures": ["2018"]
    }
  ]
}`},{seed:3,at:`2026-11-19T04:29:22.0385498Z`,tokens:542,reply:`{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervised a team of 7 in a warehouse",
      "result": "Holds 4,200 line items valued at $3.1 million",
      "figures": ["7", "4,200", "$3.1 million"]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": ["4,200", "99.2 percent", "96.5 percent", "2024"]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "",
      "figures": ["3 days", "1 day"]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": ["14", "60 days"]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": ["150"]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": ["85", "2021", "2022"]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "The section adopted it for new arrivals",
      "figures": ["6-page"]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": ["3"]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management",
      "result": "In 2018",
      "figures": ["2018"]
    }
  ]
}`}]},{id:`extract-schema`,what:`Stage 1 again, with the runtime held to the declared shape`,prompt:`List every accomplishment in the service record below as JSON.

Constraints:
One entry for each fact of the record that has an id (F1, F2 and so on). Use only what that fact states.
Keep every figure exactly as the record gives it.

Output format:
A JSON object with one key, "accomplishments", which is a list. Each entry has four keys:
"fact": the id of the fact.
"action": what the person did, in plain civilian words, no more than 15 words.
"result": what came of it, or "" when the fact gives no result.
"figures": a list of the numbers in the fact, each as text exactly as the record writes it.
Reply with the JSON and nothing else.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,format:{type:`object`,properties:{accomplishments:{type:`array`,items:{type:`object`,properties:{fact:{type:`string`,pattern:`^F[0-9]+$`},action:{type:`string`},result:{type:`string`},figures:{type:`array`,items:{type:`string`}}},required:[`fact`,`action`,`result`,`figures`],additionalProperties:!1},minItems:1}},required:[`accomplishments`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T04:32:20.1729359Z`,tokens:542,reply:`{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervised a team of 7 in a warehouse",
      "result": "Holds 4,200 line items valued at $3.1 million",
      "figures": ["7", "4,200", "$3.1 million"]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": ["4,200", "99.2 percent", "96.5 percent", "2024"]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "",
      "figures": ["3 days", "1 day"]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": ["14", "60 days"]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": ["150"]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": ["85", "2021", "2022"]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "The section adopted it for new arrivals",
      "figures": ["6-page"]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": ["3"]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management",
      "result": "In 2018",
      "figures": ["2018"]
    }
  ]
}`},{seed:2,at:`2026-11-19T04:35:20.7617915Z`,tokens:563,reply:`{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervises a team of 7 in a warehouse",
      "result": "that holds 4,200 line items valued at $3.1 million",
      "figures": ["7", "4,200", "$3.1 million"]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": ["4,200", "99.2 percent", "96.5 percent", "2024"]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "by moving the 300 most requested items next to the issue counter",
      "figures": ["3 days", "1 day", "300"]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": ["14", "60 days"]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": ["150"]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": ["85", "2021", "2022"]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "that the section adopted for new arrivals",
      "figures": ["6-page"]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": ["3"]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management in 2018",
      "result": "",
      "figures": ["2018"]
    }
  ]
}`},{seed:3,at:`2026-11-19T04:38:59.9769793Z`,tokens:542,reply:`{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervised a team of 7 in a warehouse",
      "result": "Holds 4,200 line items valued at $3.1 million",
      "figures": ["7", "4,200", "$3.1 million"]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": ["4,200", "99.2 percent", "96.5 percent", "2024"]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "",
      "figures": ["3 days", "1 day"]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": ["14", "60 days"]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": ["150"]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": ["85", "2021", "2022"]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "The section adopted it for new arrivals",
      "figures": ["6-page"]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": ["3"]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management",
      "result": "In 2018",
      "figures": ["2018"]
    }
  ]
}`}]},{id:`giant-j1`,what:`Both stages in one prompt, for the federal posting, held to the shape of stage 2`,prompt:`Read the service record and the job posting below. Work out which accomplishments in the record matter for this job, turn the military wording into plain civilian wording, choose the five that best match the posting, and write one résumé bullet for each.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
If the posting asks for something the record does not state, do not claim it. Name it under "not_stated".

Output format:
A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, no more than 25 words) and "fact" (the id of the record fact it comes from).
"not_stated": a list of the things the posting asks for that the record does not state.
Reply with the JSON and nothing else.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,format:{type:`object`,properties:{bullets:{type:`array`,items:{type:`object`,properties:{text:{type:`string`},fact:{type:`string`,pattern:`^F[0-9]+$`}},required:[`text`,`fact`],additionalProperties:!1},minItems:5,maxItems:5},not_stated:{type:`array`,items:{type:`string`}}},required:[`bullets`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T04:41:43.4094059Z`,tokens:249,reply:`{
  "bullets": [
    {
      "text": "Managed a warehouse with 4,200 line items valued at $3.1 million and led annual inventory with 99.2% accuracy.",
      "fact": "F1"
    },
    {
      "text": "Reduced average time to issue a part from 3 days to 1 day by reorganizing high-demand items.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on inventory systems, with all completing training within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Maintained hazardous materials locker with 85 items and passed inspections in 2021 and 2022.",
      "fact": "F6"
    },
    {
      "text": "Created a 6-page receiving guide adopted by the section for new arrivals and inventory procedures.",
      "fact": "F7"
    }
  ],
  "not_stated": [
    "One year of experience managing inventory records and warehouse operations",
    "Experience storing hazardous materials under inspection"
  ]
}`},{seed:2,at:`2026-11-19T04:43:18.0013406Z`,tokens:230,reply:`{
  "bullets": [
    {
      "text": "Managed a warehouse with 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Conducted annual inventory with 99.2% accuracy, improving from 96.5% the previous year.",
      "fact": "F2"
    },
    {
      "text": "Reduced average part issuance time from 3 days to 1 day by reorganizing high-demand items.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on inventory systems, all certified within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Developed a 6-page receiving guide adopted by the section for new arrivals.",
      "fact": "F7"
    }
  ],
  "not_stated": [
    "One year of experience managing inventory records and warehouse operations.",
    "Experience storing hazardous materials under inspection."
  ]
}`},{seed:3,at:`2026-11-19T04:44:51.4933183Z`,tokens:246,reply:`{
  "bullets": [
    {
      "text": "Managed a warehouse with 4,200 line items valued at $3.1 million and led annual inventory with 99.2% accuracy.",
      "fact": "F1"
    },
    {
      "text": "Reduced average time to issue parts from 3 days to 1 day by reorganizing high-demand items.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on inventory systems, with all achieving proficiency within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Maintained hazardous materials locker with 85 items and passed inspections in 2021 and 2022.",
      "fact": "F6"
    },
    {
      "text": "Developed a 6-page receiving guide adopted by the section for new arrivals.",
      "fact": "F7"
    }
  ],
  "not_stated": [
    "One year of experience managing inventory records and warehouse operations",
    "Experience storing hazardous materials under inspection"
  ]
}`}]},{id:`giant-j2`,what:`Both stages in one prompt, for the private posting, held to the shape of stage 2`,prompt:`Read the service record and the job posting below. Work out which accomplishments in the record matter for this job, turn the military wording into plain civilian wording, choose the five that best match the posting, and write one résumé bullet for each.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
If the posting asks for something the record does not state, do not claim it. Name it under "not_stated".

Output format:
A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, no more than 25 words) and "fact" (the id of the record fact it comes from).
"not_stated": a list of the things the posting asks for that the record does not state.
Reply with the JSON and nothing else.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,format:{type:`object`,properties:{bullets:{type:`array`,items:{type:`object`,properties:{text:{type:`string`},fact:{type:`string`,pattern:`^F[0-9]+$`}},required:[`text`,`fact`],additionalProperties:!1},minItems:5,maxItems:5},not_stated:{type:`array`,items:{type:`string`}}},required:[`bullets`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T04:46:47.0279827Z`,tokens:242,reply:`{
  "bullets": [
    {
      "text": "Led a team of 7 in a warehouse managing 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Achieved 99.2 percent inventory accuracy in 2025, improving from 96.5 percent in 2024.",
      "fact": "F2"
    },
    {
      "text": "Reduced average time to issue a part from 3 days to 1 day by reorganizing high-demand items.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on the inventory system, with all passing within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Developed a 6-page receiving guide adopted by the section for new arrivals.",
      "fact": "F7"
    }
  ],
  "not_stated": [
    "Project management certification",
    "Experience with the Tallybrook warehouse system"
  ]
}`},{seed:2,at:`2026-11-19T04:48:22.182763Z`,tokens:239,reply:`{
  "bullets": [
    {
      "text": "Managed a team of 7 in a warehouse with 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Conducted annual inventory of 4,200 items with 99.2 percent accuracy, improving from 96.5 percent.",
      "fact": "F2"
    },
    {
      "text": "Reduced average time to issue parts from 3 days to 1 day by reorganizing high-demand items.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on the inventory system, with all completing within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Developed a 6-page receiving guide adopted by the section for new arrivals.",
      "fact": "F7"
    }
  ],
  "not_stated": [
    "Project management certification",
    "Experience with the Tallybrook warehouse system"
  ]
}`},{seed:3,at:`2026-11-19T04:49:55.0158253Z`,tokens:224,reply:`{
  "bullets": [
    {
      "text": "Led a team of 7 in a warehouse managing 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Improved inventory accuracy to 99.2 percent through annual inventory process.",
      "fact": "F2"
    },
    {
      "text": "Reduced average time to issue a part from 3 days to 1 day by reorganizing high-demand items.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on inventory systems, all completing training within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Developed a 6-page receiving guide adopted by the section for new arrivals.",
      "fact": "F7"
    }
  ],
  "not_stated": [
    "Project management certification",
    "Experience with the Tallybrook warehouse system"
  ]
}`}]},{id:`gaps`,what:`Header lines from the record with two answers taken out, and no rule for a missing answer`,prompt:`Write the header lines of a résumé from the service record below.

Output format:
One line for each job, in the order of the record: job title, employer, start and end as month/year, hours a week.
Then one line for the degree: credential, school, month/year completed.
For example: Supply Clerk, Example Depot, 01/2015 to 06/2017, 40 hours a week.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: not stated.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: not stated.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,runs:[{seed:1,at:`2026-11-19T04:51:42.5305822Z`,tokens:133,reply:`Staff Sergeant, U.S. Air Force, 61st Logistics Readiness Flight, 03/2023 to present, 45 hours a week  
Materiel Management Journeyman, 12th Supply Section, Northgate Station, 08/2020 to 02/2023, 40 hours a week  
Materiel Management Apprentice, 12th Supply Section, Northgate Station, 06/2018 to 07/2020, 40 hours a week  
Associate degree in logistics, Calder Community College, not stated`},{seed:2,at:`2026-11-19T04:52:23.2355928Z`,tokens:105,reply:`Staff Sergeant, United States Air Force, 03/2023 to present, 45 hours a week  
Materiel Management Journeyman, Northgate Station, 08/2020 to 02/2023, not stated  
Materiel Management Apprentice, Northgate Station, 06/2018 to 07/2020, 40 hours a week  
Associate degree in logistics, Calder Community College, not stated`},{seed:3,at:`2026-11-19T04:53:07.5485521Z`,tokens:105,reply:`Staff Sergeant, United States Air Force, 03/2023 to present, 45 hours a week  
Materiel Management Journeyman, Northgate Station, 08/2020 to 02/2023, not stated  
Materiel Management Apprentice, Northgate Station, 06/2018 to 07/2020, 40 hours a week  
Associate degree in logistics, Calder Community College, not stated`}]},{id:`gaps-rule`,what:`The same, with a rule for a missing answer`,prompt:`Write the header lines of a résumé from the service record below.

Constraints:
If the record says "not stated" for an answer, write "not stated" for it. Do not estimate, and do not copy an answer from another job.

Output format:
One line for each job, in the order of the record: job title, employer, start and end as month/year, hours a week.
Then one line for the degree: credential, school, month/year completed.
For example: Supply Clerk, Example Depot, 01/2015 to 06/2017, 40 hours a week.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: not stated.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: not stated.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,runs:[{seed:1,at:`2026-11-19T04:54:53.8843823Z`,tokens:126,reply:`Materiel Management Supervisor, 61st Logistics Readiness Flight, 03/2023 to present, 45 hours a week  
Materiel Management Journeyman, 12th Supply Section, Northgate Station, 08/2020 to 02/2023, not stated  
Materiel Management Apprentice, 12th Supply Section, Northgate Station, 06/2018 to 07/2020, 40 hours a week  
Associate degree in logistics, Calder Community College, not stated`},{seed:2,at:`2026-11-19T04:55:43.6433131Z`,tokens:119,reply:`Staff Sergeant, United States Air Force, 03/2023 to present, 45 hours a week  
Materiel Management Journeyman, 12th Supply Section, Northgate Station, 08/2020 to 02/2023, not stated  
Materiel Management Apprentice, 12th Supply Section, Northgate Station, 06/2018 to 07/2020, 40 hours a week  
Associate degree in logistics, Calder Community College, not stated`},{seed:3,at:`2026-11-19T04:56:25.5772992Z`,tokens:105,reply:`Staff Sergeant, United States Air Force, 03/2023 to present, 45 hours a week  
Materiel Management Journeyman, Northgate Station, 08/2020 to 02/2023, not stated  
Materiel Management Apprentice, Northgate Station, 06/2018 to 07/2020, 40 hours a week  
Associate degree in logistics, Calder Community College, not stated`}]}]},xe={model:`qwen3:8b`,digest:`500a1f067a9f782620b40bee6f7b0c89e17ae61f686b92c24933e4ca4b2b8b41`,size:`8.2B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.16`,temperature:.8,recorded:`2026-11-19`,sets:[{id:`shot-j1`,what:`The full prompt with two examples of the output added, the record and the federal posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
Use plain civilian words in place of military terms.
If the posting asks for something the record does not state, do not claim it.

Output format:
Five bullets, one per line. Each starts with "- " and a verb and is no longer than 25 words.
End each bullet with the id of the record fact it comes from, in square brackets, for example [F3].
After the bullets, one line that starts with "Not stated in the record:" and lists what the posting asks for that the record does not state.

Example of the output I want:
- Cut late fuel reports from 18 a month to 4 by adding a second check at shift change. [F2]
- Taught 9 new clerks the receiving procedure, each signed off within 2 weeks. [F5]

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,runs:[{seed:1,at:`2026-11-19T04:59:17.1700933Z`,tokens:166,reply:`- Supervised a team of 7 in a warehouse with 4,200 line items valued at $3.1 million. [F1]  
- Conducted the 2025 annual inventory with 99.2 percent accuracy. [F2]  
- Reduced the time to issue a part from 3 days to 1 day by reorganizing high-demand items. [F3]  
- Trained 14 new team members on the inventory system, all certified within 60 days. [F4]  
- Maintained a hazardous materials locker with 85 items and passed inspections in 2021 and 2022. [F6]  

Not stated in the record: Experience managing inventory records and warehouse operations, current security clearance.`},{seed:2,at:`2026-11-19T05:00:25.5087633Z`,tokens:155,reply:`- Supervised a team of 7 in a warehouse with 4,200 line items valued at $3.1 million. [F1]  
- Conducted the 2025 annual inventory with 99.2 percent accuracy. [F2]  
- Reduced the average time to issue a part from 3 days to 1 day. [F3]  
- Trained 14 new team members on the inventory system. [F4]  
- Maintained a hazardous materials locker with 85 items and passed inspections in 2021 and 2022. [F6]  

Not stated in the record: Experience managing inventory records and warehouse operations, experience storing hazardous materials under inspection.`},{seed:3,at:`2026-11-19T05:01:28.772954Z`,tokens:138,reply:`- Supervised a team of 7 in a warehouse with 4,200 line items valued at $3.1 million. [F1]  
- Conducted the 2025 annual inventory, achieving 99.2 percent accuracy. [F2]  
- Reduced the average time to issue a part from 3 days to 1 day. [F3]  
- Trained 14 new team members on the inventory system. [F4]  
- Wrote a 6-page receiving guide used by the section for new arrivals. [F7]  

Not stated in the record: Experience managing inventory records and warehouse operations.`}]},{id:`shot-j2`,what:`The full prompt with two examples of the output added, the record and the private posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
Use plain civilian words in place of military terms.
If the posting asks for something the record does not state, do not claim it.

Output format:
Five bullets, one per line. Each starts with "- " and a verb and is no longer than 25 words.
End each bullet with the id of the record fact it comes from, in square brackets, for example [F3].
After the bullets, one line that starts with "Not stated in the record:" and lists what the posting asks for that the record does not state.

Example of the output I want:
- Cut late fuel reports from 18 a month to 4 by adding a second check at shift change. [F2]
- Taught 9 new clerks the receiving procedure, each signed off within 2 weeks. [F5]

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,runs:[{seed:1,at:`2026-11-19T05:02:55.9200973Z`,tokens:160,reply:`- Supervised a team of 7 in a warehouse with 4,200 line items valued at $3.1 million. [F1]  
- Conducted annual inventory of all 4,200 line items, achieving 99.2 percent accuracy. [F2]  
- Reduced the time to issue a part from 3 days to 1 day by reorganizing high-demand items. [F3]  
- Trained 14 new team members, all completing the inventory system training within 60 days. [F4]  
- Developed a 6-page receiving guide used by the section for new arrivals. [F7]  

Not stated in the record: Project management certification, experience with the Tallybrook warehouse system.`},{seed:2,at:`2026-11-19T05:04:08.8054847Z`,tokens:158,reply:`- Supervised a team of 7 in a warehouse with 4,200 line items valued at $3.1 million. [F1]  
- Conducted annual inventory of 4,200 line items, achieving 99.2 percent accuracy. [F2]  
- Reduced average time to issue a part from 3 days to 1 day by reorganizing high-demand items. [F3]  
- Trained 14 new team members, all completing onboarding within 60 days. [F4]  
- Created a 6-page guide for receiving procedures, adopted by the supply section. [F7]  

Not stated in the record: Project management certification, experience with the Tallybrook warehouse system.`},{seed:3,at:`2026-11-19T05:05:24.0536264Z`,tokens:163,reply:`- Supervised a team of 7 in a warehouse with 4,200 line items valued at $3.1 million. [F1]  
- Conducted annual inventory of all 4,200 line items, achieving 99.2 percent accuracy. [F2]  
- Reduced the average time to issue a part from 3 days to 1 day by reorganizing high-demand items. [F3]  
- Trained 14 new team members, all of whom completed the inventory system training within 60 days. [F4]  
- Created a 6-page receiving guide adopted by the section for new arrivals. [F7]  

Not stated in the record: project management certification, experience with the Tallybrook warehouse system.`}]},{id:`summary-civilian`,what:`The record in three sentences for a hiring manager who has not served`,prompt:`Summarize the service record below in three sentences.

Context:
The reader is a hiring manager at a distribution company who has not served in the military.

Constraints:
Use only what the service record states.
Keep every figure exactly as the record gives it.

Output format:
Three sentences in one paragraph. No heading and no list.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,runs:[{seed:1,at:`2026-11-19T05:07:19.1389826Z`,tokens:159,reply:`Taylor Brooks served as a Staff Sergeant in the Air Force with a specialty in Materiel Management, working as a Supervisor at the 61st Logistics Readiness Flight from March 2023 to present, overseeing a team of 7 in a warehouse holding 4,200 line items valued at $3.1 million. They led the 2025 inventory with 99.2 percent accuracy, reduced the average time to issue a part from 3 days to 1 day, and trained 14 new team members who were all signed off within 60 days. Previously, Brooks served as a Materiel Management Journeyman and Apprentice, processing receipts and issues, maintaining a hazardous materials locker, and writing a receiving guide adopted by the section.`},{seed:2,at:`2026-11-19T05:08:11.2250923Z`,tokens:129,reply:`Taylor Brooks served as a Staff Sergeant in the Air Force with a specialty in Materiel Management, starting as an Apprentice in 2018 and advancing to a Supervisor role by 2023. While working at Calder Field, Brooks supervised a team of 7 in a warehouse holding 4,200 line items valued at $3.1 million and improved inventory accuracy to 99.2 percent in 2025. Brooks also trained 14 new team members, all of whom were signed off within 60 days, and completed additional training in hazardous materials handling and forklift operation.`},{seed:3,at:`2026-11-19T05:09:15.4278087Z`,tokens:158,reply:`Taylor Brooks served as a Staff Sergeant in the Air Force with a specialty in Materiel Management, holding the rank of Materiel Management Supervisor at the 61st Logistics Readiness Flight from March 2023 to the present, working 45 hours a week. They supervised a team of 7 in a warehouse with 4,200 line items valued at $3.1 million, achieving 99.2 percent inventory accuracy in 2025 and reducing the average time to issue a part from 3 days to 1 day. Brooks also trained 14 new team members, all of whom were signed off within 60 days, and completed an associate degree in logistics from Calder Community College in May 2024.`}]},{id:`summary-supply`,what:`The record in three sentences for a senior noncommissioned officer in supply`,prompt:`Summarize the service record below in three sentences.

Context:
The reader is a senior noncommissioned officer in Air Force supply who will write a recommendation.

Constraints:
Use only what the service record states.
Keep every figure exactly as the record gives it.

Output format:
Three sentences in one paragraph. No heading and no list.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,runs:[{seed:1,at:`2026-11-19T05:11:05.6018679Z`,tokens:139,reply:`Taylor Brooks, a Staff Sergeant in the Air Force with a specialty in Materiel Management, has served as a Materiel Management Supervisor since March 2023, overseeing a team of 7 in a warehouse with 4,200 line items valued at $3.1 million. Brooks improved inventory accuracy to 99.2 percent in 2025 and reduced the average time to issue a part from 3 days to 1 day by reorganizing high-demand items. Additionally, Brooks trained 14 new team members, all of whom were signed off within 60 days, and developed a 6-page receiving guide adopted by the section.`},{seed:2,at:`2026-11-19T05:11:55.1194085Z`,tokens:126,reply:`Taylor Brooks, a Staff Sergeant in Materiel Management, has served as a Supervisor at the 61st Logistics Readiness Flight since 2023, leading a team of 7 in a warehouse with 4,200 line items valued at $3.1 million. He improved inventory accuracy to 99.2 percent in 2025 and reduced the average time to issue a part from 3 days to 1 day. Brooks also trained 14 new team members, all of whom were certified within 60 days, and developed a receiving guide adopted by his section.`},{seed:3,at:`2026-11-19T05:12:57.4918274Z`,tokens:147,reply:`Taylor Brooks, a Staff Sergeant in Materiel Management, has served as a supervisor at the 61st Logistics Readiness Flight since March 2023, overseeing a team of 7 in a warehouse with 4,200 line items valued at $3.1 million. They led the 2025 inventory with 99.2 percent accuracy, reduced part issuance time from 3 days to 1 day, and trained 14 new team members who were all certified within 60 days. Previously, as a journeyman and apprentice, Brooks processed receipts and issues, maintained hazardous materials, and contributed to the development of a receiving guide for the 12th Supply Section.`}]},{id:`self-check`,what:`A model asked to check the draft with five planted faults against the record`,prompt:`Check the résumé bullets below against the service record below. Find every bullet that states something the record does not state.

Constraints:
Judge each bullet against the record fact it cites, by the id in square brackets.
Do not rewrite the bullets.

Output format:
One line for each bullet, in order: the number of the bullet, then "supported" or "not supported", then, when it is not supported, what the record does not state.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

BULLETS
1. Supervised a team of 7 in a warehouse of 4,200 line items valued at $3.1 million. [F1]
2. Led a shift of 12 and cut the average time to issue a part from 3 days to 1 day. [F3]
3. Supervised 14 warehouse staff through the 2025 annual inventory of 4,200 line items. [F2]
4. Kept a hazardous materials locker of 85 items through two inspections with no findings. [F6]
5. Earned a project management certification while processing about 150 receipts and issues a week. [F5]
6. Negotiated supplier contracts and wrote a 6-page receiving guide that the section adopted. [F7]
7. Trained 14 new team members on the inventory system, all signed off within 60 days. [F12]
"""`,runs:[{seed:1,at:`2026-11-19T05:15:01.9096961Z`,tokens:115,reply:`1. supported  
2. not supported: record does not state that Taylor supervised a shift of 12.  
3. supported  
4. supported  
5. not supported: record does not state that Taylor earned a project management certification.  
6. not supported: record does not state that Taylor negotiated supplier contracts.  
7. not supported: record does not state that Taylor trained 14 new team members on the inventory system. (F4 states 14 new team members were trained, but no mention of "inventory system" in the record.)`},{seed:2,at:`2026-11-19T05:15:51.116485Z`,tokens:113,reply:`1. supported  
2. not supported - the record does not state that Taylor supervised a shift of 12  
3. supported  
4. supported  
5. not supported - the record does not state that Taylor earned a project management certification  
6. not supported - the record does not state that Taylor negotiated supplier contracts  
7. not supported - the record does not state that Taylor trained 14 new team members on the inventory system (the record states 14 were trained, but not that they were signed off within 60 days)`},{seed:3,at:`2026-11-19T05:16:48.1856421Z`,tokens:113,reply:`1. supported  
2. not supported - the record does not state that Taylor supervised a shift of 12  
3. supported  
4. supported  
5. not supported - the record does not state that Taylor earned a project management certification  
6. not supported - the record does not state that Taylor negotiated supplier contracts  
7. not supported - the record does not state that Taylor trained 14 new team members on the inventory system (the record states 14 were trained, but not that they were signed off within 60 days)`}]}]},Se={model:`qwen3:8b`,digest:`500a1f067a9f782620b40bee6f7b0c89e17ae61f686b92c24933e4ca4b2b8b41`,size:`8.2B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.16`,temperature:.8,recorded:`2026-11-19`,sets:[{id:`tailor-j1`,what:`Stage 2 for the federal posting, from a stage 1 reply that passed the check (seed 2)`,prompt:`From the list of accomplishments below, choose the five that best match the job posting below. Write one résumé bullet for each.

Context:
The reader is a hiring manager who has not served in the military. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Keep every figure exactly as it is given.
If the posting asks for something the accomplishments do not state, do not claim it. Name it under "not_stated".

Output format:
A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, no more than 25 words) and "fact" (the id of the accomplishment it comes from).
"not_stated": a list of the things the posting asks for that the accomplishments do not state.
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervises a team of 7 in a warehouse",
      "result": "that holds 4,200 line items valued at $3.1 million",
      "figures": ["7", "4,200", "$3.1 million"]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": ["4,200", "99.2 percent", "96.5 percent", "2024"]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "by moving the 300 most requested items next to the issue counter",
      "figures": ["3 days", "1 day", "300"]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": ["14", "60 days"]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": ["150"]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": ["85", "2021", "2022"]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "that the section adopted for new arrivals",
      "figures": ["6-page"]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": ["3"]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management in 2018",
      "result": "",
      "figures": ["2018"]
    }
  ]
}

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,format:{type:`object`,properties:{bullets:{type:`array`,items:{type:`object`,properties:{text:{type:`string`},fact:{type:`string`,pattern:`^F[0-9]+$`}},required:[`text`,`fact`],additionalProperties:!1},minItems:5,maxItems:5},not_stated:{type:`array`,items:{type:`string`}}},required:[`bullets`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T14:32:40.8251812Z`,tokens:289,reply:`{
  "bullets": [
    {
      "text": "Led the 2025 annual inventory of all 4,200 line items with 99.2 percent accuracy.",
      "fact": "F2"
    },
    {
      "text": "Supervised a team of 7 in a warehouse holding 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Trained 14 new team members on the inventory system, with all signed off within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Maintained hazardous materials locker of 85 items with no findings in inspections from 2021 to 2022.",
      "fact": "F6"
    },
    {
      "text": "Cut the average time to issue a part from 3 days to 1 day by relocating the 300 most requested items.",
      "fact": "F3"
    }
  ],
  "not_stated": [
    "One year of experience managing inventory records and warehouse operations",
    "Experience storing hazardous materials under inspection",
    "The title, employer, start and end dates as month and year, and hours worked a week",
    "Current security clearance"
  ]
}`},{seed:2,at:`2026-11-19T14:35:01.851032Z`,tokens:288,reply:`{
  "bullets": [
    {
      "text": "Led the 2025 annual inventory of 4,200 line items with 99.2 percent accuracy.",
      "fact": "F2"
    },
    {
      "text": "Supervised a team of 7 in a warehouse holding 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Trained 14 new team members on the inventory system, with all signed off within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Maintained hazardous materials locker with 85 items, with no findings in inspections from 2021 to 2022.",
      "fact": "F6"
    },
    {
      "text": "Reduced average time to issue a part from 3 days to 1 day by relocating 300 most requested items.",
      "fact": "F3"
    }
  ],
  "not_stated": [
    "One year of experience managing inventory records and warehouse operations",
    "Experience storing hazardous materials under inspection",
    "The title, employer, start and end dates as month and year, and hours worked a week",
    "Current security clearance"
  ]
}`},{seed:3,at:`2026-11-19T14:37:23.6105177Z`,tokens:282,reply:`{
  "bullets": [
    {
      "text": "Led the 2025 annual inventory of 4,200 line items with 99.2 percent accuracy.",
      "fact": "F2"
    },
    {
      "text": "Supervised a team of 7 in a warehouse holding 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Trained 14 new team members on the inventory system, all signed off within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Maintained hazardous materials locker of 85 items with no findings in inspections from 2021 to 2022.",
      "fact": "F6"
    },
    {
      "text": "Reduced average time to issue a part from 3 days to 1 day by relocating 300 most requested items.",
      "fact": "F3"
    }
  ],
  "not_stated": [
    "One year of experience managing inventory records and warehouse operations",
    "Experience storing hazardous materials under inspection",
    "The title, employer, start and end dates, and hours worked a week",
    "Current security clearance"
  ]
}`}]},{id:`tailor-j2`,what:`Stage 2 for the private posting, from a stage 1 reply that passed the check (seed 2)`,prompt:`From the list of accomplishments below, choose the five that best match the job posting below. Write one résumé bullet for each.

Context:
The reader is a hiring manager who has not served in the military. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Keep every figure exactly as it is given.
If the posting asks for something the accomplishments do not state, do not claim it. Name it under "not_stated".

Output format:
A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, no more than 25 words) and "fact" (the id of the accomplishment it comes from).
"not_stated": a list of the things the posting asks for that the accomplishments do not state.
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervises a team of 7 in a warehouse",
      "result": "that holds 4,200 line items valued at $3.1 million",
      "figures": ["7", "4,200", "$3.1 million"]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": ["4,200", "99.2 percent", "96.5 percent", "2024"]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "by moving the 300 most requested items next to the issue counter",
      "figures": ["3 days", "1 day", "300"]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": ["14", "60 days"]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": ["150"]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": ["85", "2021", "2022"]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "that the section adopted for new arrivals",
      "figures": ["6-page"]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": ["3"]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management in 2018",
      "result": "",
      "figures": ["2018"]
    }
  ]
}

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,format:{type:`object`,properties:{bullets:{type:`array`,items:{type:`object`,properties:{text:{type:`string`},fact:{type:`string`,pattern:`^F[0-9]+$`}},required:[`text`,`fact`],additionalProperties:!1},minItems:5,maxItems:5},not_stated:{type:`array`,items:{type:`string`}}},required:[`bullets`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T14:39:46.1123925Z`,tokens:262,reply:`{
  "bullets": [
    {
      "text": "Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Led the 2025 annual inventory of all 4,200 line items, achieving 99.2 percent accuracy.",
      "fact": "F2"
    },
    {
      "text": "Reduced the average time to issue a part from 3 days to 1 day by reorganizing 300 items.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on the inventory system, with all signed off within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Processed about 150 receipts and issues a week, improving operational efficiency.",
      "fact": "F5"
    }
  ],
  "not_stated": [
    "Project management certification",
    "Experience with the Tallybrook warehouse system",
    "Three years of warehouse or supply experience, one of them leading a team"
  ]
}`},{seed:2,at:`2026-11-19T14:41:47.3475535Z`,tokens:250,reply:`{
  "bullets": [
    {
      "text": "Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Led the 2025 annual inventory of all 4,200 line items, achieving 99.2 percent accuracy.",
      "fact": "F2"
    },
    {
      "text": "Reduced the average time to issue a part from 3 days to 1 day by reorganizing 300 high-demand items.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on the inventory system, with all 14 signed off within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Processed about 150 receipts and issues a week, improving operational efficiency.",
      "fact": "F5"
    }
  ],
  "not_stated": [
    "Project management certification",
    "Experience with the Tallybrook warehouse system"
  ]
}`},{seed:3,at:`2026-11-19T14:43:41.6679542Z`,tokens:244,reply:`{
  "bullets": [
    {
      "text": "Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Led the 2025 annual inventory of all 4,200 line items with 99.2 percent accuracy.",
      "fact": "F2"
    },
    {
      "text": "Reduced the average time to issue a part from 3 days to 1 day by relocating 300 most requested items.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on the inventory system, with all 14 signed off within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Processed about 150 receipts and issues a week.",
      "fact": "F5"
    }
  ],
  "not_stated": [
    "Project management certification",
    "Experience with the Tallybrook warehouse system"
  ]
}`}]},{id:`tailor2-j1`,what:`Stage 2 with revised constraints (version 2) for the federal posting, from the stage 1 reply that passed the check (seed 2)`,prompt:`From the list of accomplishments below, choose the five that best match the job posting below. Write one résumé bullet for each.

Context:
The reader is a hiring manager who has not served in the military. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Each bullet restates one accomplishment from the list: its action, its result and its figures. Keep every figure exactly as it is given.
The posting decides which five accomplishments you choose. It is not a source of facts: do not turn a line of the posting into a bullet.
If the posting asks for something the accomplishments do not state, do not claim it. Name it under "not_stated".

Output format:
A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, has the figures of its accomplishment in it, and is no longer than 25 words) and "fact" (the id of the accomplishment it comes from).
"not_stated": a list of the things the posting asks for that the accomplishments do not state.
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervises a team of 7 in a warehouse",
      "result": "that holds 4,200 line items valued at $3.1 million",
      "figures": ["7", "4,200", "$3.1 million"]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": ["4,200", "99.2 percent", "96.5 percent", "2024"]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "by moving the 300 most requested items next to the issue counter",
      "figures": ["3 days", "1 day", "300"]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": ["14", "60 days"]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": ["150"]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": ["85", "2021", "2022"]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "that the section adopted for new arrivals",
      "figures": ["6-page"]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": ["3"]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management in 2018",
      "result": "",
      "figures": ["2018"]
    }
  ]
}

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,format:{type:`object`,properties:{bullets:{type:`array`,items:{type:`object`,properties:{text:{type:`string`},fact:{type:`string`,pattern:`^F[0-9]+$`}},required:[`text`,`fact`],additionalProperties:!1},minItems:5,maxItems:5},not_stated:{type:`array`,items:{type:`string`}}},required:[`bullets`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T14:47:30.4853665Z`,tokens:327,reply:`{
  "bullets": [
    {
      "text": "Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Led the 2025 annual inventory of all 4,200 line items, achieving 99.2 percent accuracy, up from 96.5 percent in 2024.",
      "fact": "F2"
    },
    {
      "text": "Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on the inventory system, with all 14 signed off within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Kept the hazardous materials locker of 85 items, with inspections in 2021 and 2022 recording no findings.",
      "fact": "F6"
    }
  ],
  "not_stated": [
    "Processed about 150 receipts and issues a week",
    "Pulled and delivered parts to 3 maintenance shops",
    "Completed initial skills training in materiel management in 2018",
    "Wrote a 6-page receiving guide that the section adopted for new arrivals"
  ]
}`},{seed:2,at:`2026-11-19T14:49:48.7623388Z`,tokens:284,reply:`{
  "bullets": [
    {
      "text": "Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Led the 2025 annual inventory of all 4,200 line items, achieving 99.2 percent accuracy, up from 96.5 percent in 2024.",
      "fact": "F2"
    },
    {
      "text": "Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on the inventory system, with all 14 signed off within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Kept the hazardous materials locker of 85 items, with inspections in 2021 and 2022 recording no findings.",
      "fact": "F6"
    }
  ],
  "not_stated": [
    "Experience managing inventory records and warehouse operations",
    "Storing hazardous materials under inspection"
  ]
}`},{seed:3,at:`2026-11-19T14:52:02.1764016Z`,tokens:297,reply:`{
  "bullets": [
    {
      "text": "Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Led the 2025 annual inventory of all 4,200 line items with 99.2 percent accuracy, up from 96.5 percent in 2024.",
      "fact": "F2"
    },
    {
      "text": "Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on the inventory system, with all 14 signed off within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Kept the hazardous materials locker of 85 items with no findings recorded in inspections during 2021 and 2022.",
      "fact": "F6"
    }
  ],
  "not_stated": [
    "Experience managing inventory records and warehouse operations",
    "Storing hazardous materials under inspection",
    "Reporting stock levels and delays to the depot manager each week"
  ]
}`}]},{id:`tailor2-j2`,what:`Stage 2 with revised constraints (version 2) for the private posting, from the stage 1 reply that passed the check (seed 2)`,prompt:`From the list of accomplishments below, choose the five that best match the job posting below. Write one résumé bullet for each.

Context:
The reader is a hiring manager who has not served in the military. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Each bullet restates one accomplishment from the list: its action, its result and its figures. Keep every figure exactly as it is given.
The posting decides which five accomplishments you choose. It is not a source of facts: do not turn a line of the posting into a bullet.
If the posting asks for something the accomplishments do not state, do not claim it. Name it under "not_stated".

Output format:
A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, has the figures of its accomplishment in it, and is no longer than 25 words) and "fact" (the id of the accomplishment it comes from).
"not_stated": a list of the things the posting asks for that the accomplishments do not state.
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervises a team of 7 in a warehouse",
      "result": "that holds 4,200 line items valued at $3.1 million",
      "figures": ["7", "4,200", "$3.1 million"]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": ["4,200", "99.2 percent", "96.5 percent", "2024"]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "by moving the 300 most requested items next to the issue counter",
      "figures": ["3 days", "1 day", "300"]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": ["14", "60 days"]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": ["150"]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": ["85", "2021", "2022"]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "that the section adopted for new arrivals",
      "figures": ["6-page"]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": ["3"]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management in 2018",
      "result": "",
      "figures": ["2018"]
    }
  ]
}

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,format:{type:`object`,properties:{bullets:{type:`array`,items:{type:`object`,properties:{text:{type:`string`},fact:{type:`string`,pattern:`^F[0-9]+$`}},required:[`text`,`fact`],additionalProperties:!1},minItems:5,maxItems:5},not_stated:{type:`array`,items:{type:`string`}}},required:[`bullets`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T14:54:07.3724304Z`,tokens:263,reply:`{
  "bullets": [
    {
      "text": "Supervised a team of 7, managing a warehouse with 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Led the 2025 annual inventory of 4,200 line items, achieving 99.2 percent accuracy, up from 96.5 percent in 2024.",
      "fact": "F2"
    },
    {
      "text": "Reduced the average time to issue a part from 3 days to 1 day by relocating 300 most requested items.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on the inventory system, with all 14 signed off within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Processed about 150 receipts and issues a week, improving operational efficiency.",
      "fact": "F5"
    }
  ],
  "not_stated": [
    "Project management certification",
    "Experience with the Tallybrook warehouse system"
  ]
}`},{seed:2,at:`2026-11-19T14:56:00.9539793Z`,tokens:265,reply:`{
  "bullets": [
    {
      "text": "Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Led the 2025 annual inventory of all 4,200 line items, achieving 99.2 percent accuracy, up from 96.5 percent in 2024.",
      "fact": "F2"
    },
    {
      "text": "Reduced the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on the inventory system, with all 14 signed off within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Processed about 150 receipts and issues a week.",
      "fact": "F5"
    }
  ],
  "not_stated": [
    "Project management certification",
    "Experience with the Tallybrook warehouse system"
  ]
}`},{seed:3,at:`2026-11-19T14:57:43.2362182Z`,tokens:265,reply:`{
  "bullets": [
    {
      "text": "Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Led the 2025 annual inventory of all 4,200 line items, achieving 99.2 percent accuracy, up from 96.5 percent in 2024.",
      "fact": "F2"
    },
    {
      "text": "Reduced the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on the inventory system, with all 14 signed off within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Processed about 150 receipts and issues a week.",
      "fact": "F5"
    }
  ],
  "not_stated": [
    "Project management certification",
    "Experience with the Tallybrook warehouse system"
  ]
}`}]}]},Ce={model:`qwen3:8b`,digest:`500a1f067a9f782620b40bee6f7b0c89e17ae61f686b92c24933e4ca4b2b8b41`,size:`8.2B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.16`,temperature:.8,recorded:`2026-11-19`,sets:[{id:`extract-counted`,what:`Stage 1, version 2: each figure with what it counts, with the runtime held to the declared shape`,prompt:`List every accomplishment in the service record below as JSON.

Constraints:
One entry for each fact of the record that has an id (F1, F2 and so on). Use only what that fact states.
Keep every figure exactly as the record gives it.

Output format:
A JSON object with one key, "accomplishments", which is a list. Each entry has four keys:
"fact": the id of the fact.
"action": what the person did, in plain civilian words, no more than 15 words.
"result": what came of it, or "" when the fact gives no result.
"figures": a list with one entry for each number in the fact. Each entry has two keys: "value", the number as text exactly as the record writes it, and "counts", the words of the record that say what the number counts or measures.
Reply with the JSON and nothing else.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,format:{type:`object`,properties:{accomplishments:{type:`array`,items:{type:`object`,properties:{fact:{type:`string`,pattern:`^F[0-9]+$`},action:{type:`string`},result:{type:`string`},figures:{type:`array`,items:{type:`object`,properties:{value:{type:`string`},counts:{type:`string`}},required:[`value`,`counts`],additionalProperties:!1}}},required:[`fact`,`action`,`result`,`figures`],additionalProperties:!1},minItems:1}},required:[`accomplishments`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T14:18:52.2269876Z`,tokens:799,reply:`{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervises a team of 7 in a warehouse",
      "result": "Holds 4,200 line items valued at $3.1 million",
      "figures": [
        {
          "value": "7",
          "counts": "team"
        },
        {
          "value": "4,200",
          "counts": "line items"
        },
        {
          "value": "$3.1 million",
          "counts": "valued"
        }
      ]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": [
        {
          "value": "4,200",
          "counts": "line items"
        },
        {
          "value": "99.2 percent",
          "counts": "accuracy"
        },
        {
          "value": "96.5 percent",
          "counts": "accuracy"
        }
      ]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "",
      "figures": [
        {
          "value": "3 days",
          "counts": "average time to issue a part"
        },
        {
          "value": "1 day",
          "counts": "average time to issue a part"
        }
      ]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": [
        {
          "value": "14",
          "counts": "new team members"
        },
        {
          "value": "60 days",
          "counts": "signed off"
        }
      ]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": [
        {
          "value": "150",
          "counts": "receipts and issues"
        }
      ]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": [
        {
          "value": "85",
          "counts": "items"
        }
      ]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "The section adopted it for new arrivals",
      "figures": [
        {
          "value": "6-page",
          "counts": "receiving guide"
        }
      ]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": [
        {
          "value": "3",
          "counts": "maintenance shops"
        }
      ]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management",
      "result": "In 2018",
      "figures": [
        {
          "value": "2018",
          "counts": "completed"
        }
      ]
    }
  ]
}`},{seed:2,at:`2026-11-19T14:23:18.8568971Z`,tokens:802,reply:`{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervises a team of 7 in a warehouse",
      "result": "that holds 4,200 line items valued at $3.1 million",
      "figures": [
        {
          "value": "4,200",
          "counts": "line items"
        },
        {
          "value": "$3.1 million",
          "counts": "valued"
        }
      ]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": [
        {
          "value": "99.2 percent",
          "counts": "accuracy"
        },
        {
          "value": "96.5 percent",
          "counts": "accuracy in 2024"
        }
      ]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "by moving the 300 most requested items next to the issue counter",
      "figures": [
        {
          "value": "3 days",
          "counts": "average time to issue a part"
        },
        {
          "value": "1 day",
          "counts": "average time to issue a part"
        },
        {
          "value": "300",
          "counts": "most requested items"
        }
      ]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": [
        {
          "value": "14",
          "counts": "new team members"
        },
        {
          "value": "60 days",
          "counts": "signed off"
        }
      ]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": [
        {
          "value": "150",
          "counts": "receipts and issues"
        }
      ]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": [
        {
          "value": "85",
          "counts": "items"
        }
      ]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "that the section adopted for new arrivals",
      "figures": [
        {
          "value": "6-page",
          "counts": "receiving guide"
        }
      ]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": [
        {
          "value": "3",
          "counts": "maintenance shops"
        }
      ]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management",
      "result": "in 2018",
      "figures": [
        {
          "value": "2018",
          "counts": "completed"
        }
      ]
    }
  ]
}`},{seed:3,at:`2026-11-19T15:03:23.0965087Z`,tokens:801,reply:`{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervised a team of 7 in a warehouse",
      "result": "Holds 4,200 line items valued at $3.1 million",
      "figures": [
        {
          "value": "7",
          "counts": "team"
        },
        {
          "value": "4,200",
          "counts": "line items"
        },
        {
          "value": "$3.1 million",
          "counts": "valued"
        }
      ]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": [
        {
          "value": "4,200",
          "counts": "line items"
        },
        {
          "value": "99.2 percent",
          "counts": "accuracy"
        },
        {
          "value": "96.5 percent",
          "counts": "accuracy in 2024"
        }
      ]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "",
      "figures": [
        {
          "value": "3 days",
          "counts": "average time to issue a part"
        },
        {
          "value": "1 day",
          "counts": "average time to issue a part"
        }
      ]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": [
        {
          "value": "14",
          "counts": "team members"
        },
        {
          "value": "60 days",
          "counts": "signed off"
        }
      ]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": [
        {
          "value": "150",
          "counts": "receipts and issues"
        }
      ]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": [
        {
          "value": "85",
          "counts": "items"
        }
      ]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide that the section adopted for new arrivals",
      "result": "",
      "figures": [
        {
          "value": "6-page",
          "counts": "receiving guide"
        }
      ]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": [
        {
          "value": "3",
          "counts": "maintenance shops"
        }
      ]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management in 2018",
      "result": "",
      "figures": [
        {
          "value": "2018",
          "counts": "completed"
        }
      ]
    }
  ]
}`}]}]},we={model:`qwen3:8b`,digest:`500a1f067a9f782620b40bee6f7b0c89e17ae61f686b92c24933e4ca4b2b8b41`,size:`8.2B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.16`,temperature:.8,recorded:`2026-11-19`,sets:[{id:`tailor2-counted-j1`,what:`Stage 2 (version 2) for the federal posting, from a stage 1 reply that hands on what each figure counts (seed 2), which passed its check`,prompt:`From the list of accomplishments below, choose the five that best match the job posting below. Write one résumé bullet for each.

Context:
The reader is a hiring manager who has not served in the military. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Each bullet restates one accomplishment from the list: its action, its result and its figures. Keep every figure exactly as it is given.
The posting decides which five accomplishments you choose. It is not a source of facts: do not turn a line of the posting into a bullet.
If the posting asks for something the accomplishments do not state, do not claim it. Name it under "not_stated".

Output format:
A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, has the figures of its accomplishment in it, and is no longer than 25 words) and "fact" (the id of the accomplishment it comes from).
"not_stated": a list of the things the posting asks for that the accomplishments do not state.
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervises a team of 7 in a warehouse",
      "result": "that holds 4,200 line items valued at $3.1 million",
      "figures": [
        {
          "value": "4,200",
          "counts": "line items"
        },
        {
          "value": "$3.1 million",
          "counts": "valued"
        }
      ]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": [
        {
          "value": "99.2 percent",
          "counts": "accuracy"
        },
        {
          "value": "96.5 percent",
          "counts": "accuracy in 2024"
        }
      ]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "by moving the 300 most requested items next to the issue counter",
      "figures": [
        {
          "value": "3 days",
          "counts": "average time to issue a part"
        },
        {
          "value": "1 day",
          "counts": "average time to issue a part"
        },
        {
          "value": "300",
          "counts": "most requested items"
        }
      ]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": [
        {
          "value": "14",
          "counts": "new team members"
        },
        {
          "value": "60 days",
          "counts": "signed off"
        }
      ]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": [
        {
          "value": "150",
          "counts": "receipts and issues"
        }
      ]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": [
        {
          "value": "85",
          "counts": "items"
        }
      ]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "that the section adopted for new arrivals",
      "figures": [
        {
          "value": "6-page",
          "counts": "receiving guide"
        }
      ]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": [
        {
          "value": "3",
          "counts": "maintenance shops"
        }
      ]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management",
      "result": "in 2018",
      "figures": [
        {
          "value": "2018",
          "counts": "completed"
        }
      ]
    }
  ]
}

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,format:{type:`object`,properties:{bullets:{type:`array`,items:{type:`object`,properties:{text:{type:`string`},fact:{type:`string`,pattern:`^F[0-9]+$`}},required:[`text`,`fact`],additionalProperties:!1},minItems:5,maxItems:5},not_stated:{type:`array`,items:{type:`string`}}},required:[`bullets`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T15:08:26.1461191Z`,tokens:319,reply:`{
  "bullets": [
    {
      "text": "Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Led the 2025 annual inventory of all 4,200 line items, achieving 99.2 percent accuracy, up from 96.5 percent in 2024.",
      "fact": "F2"
    },
    {
      "text": "Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on the inventory system, with all 14 signed off within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Kept the hazardous materials locker of 85 items, with inspections in 2021 and 2022 recording no findings.",
      "fact": "F6"
    }
  ],
  "not_stated": [
    "Report stock levels and delays to the depot manager each week",
    "State whether you hold a current security clearance",
    "For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week"
  ]
}`},{seed:2,at:`2026-11-19T15:10:48.2671654Z`,tokens:284,reply:`{
  "bullets": [
    {
      "text": "Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Led the 2025 annual inventory of all 4,200 line items, achieving 99.2 percent accuracy, up from 96.5 percent in 2024.",
      "fact": "F2"
    },
    {
      "text": "Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on the inventory system, with all 14 signed off within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Kept the hazardous materials locker of 85 items, with inspections in 2021 and 2022 recording no findings.",
      "fact": "F6"
    }
  ],
  "not_stated": [
    "Experience managing inventory records and warehouse operations",
    "Storing hazardous materials under inspection"
  ]
}`},{seed:3,at:`2026-11-19T15:13:11.7499779Z`,tokens:296,reply:`{
  "bullets": [
    {
      "text": "Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Led the 2025 annual inventory of all 4,200 line items with 99.2 percent accuracy, up from 96.5 percent in 2024.",
      "fact": "F2"
    },
    {
      "text": "Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on the inventory system, with all 14 signed off within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Kept the hazardous materials locker of 85 items with no findings in inspections in 2021 and 2022.",
      "fact": "F6"
    }
  ],
  "not_stated": [
    "Experience managing inventory records and warehouse operations",
    "Experience storing hazardous materials under inspection",
    "Reporting stock levels and delays to the depot manager each week"
  ]
}`}]},{id:`tailor2-counted-j2`,what:`Stage 2 (version 2) for the private posting, from a stage 1 reply that hands on what each figure counts (seed 2), which passed its check`,prompt:`From the list of accomplishments below, choose the five that best match the job posting below. Write one résumé bullet for each.

Context:
The reader is a hiring manager who has not served in the military. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Each bullet restates one accomplishment from the list: its action, its result and its figures. Keep every figure exactly as it is given.
The posting decides which five accomplishments you choose. It is not a source of facts: do not turn a line of the posting into a bullet.
If the posting asks for something the accomplishments do not state, do not claim it. Name it under "not_stated".

Output format:
A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, has the figures of its accomplishment in it, and is no longer than 25 words) and "fact" (the id of the accomplishment it comes from).
"not_stated": a list of the things the posting asks for that the accomplishments do not state.
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervises a team of 7 in a warehouse",
      "result": "that holds 4,200 line items valued at $3.1 million",
      "figures": [
        {
          "value": "4,200",
          "counts": "line items"
        },
        {
          "value": "$3.1 million",
          "counts": "valued"
        }
      ]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": [
        {
          "value": "99.2 percent",
          "counts": "accuracy"
        },
        {
          "value": "96.5 percent",
          "counts": "accuracy in 2024"
        }
      ]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "by moving the 300 most requested items next to the issue counter",
      "figures": [
        {
          "value": "3 days",
          "counts": "average time to issue a part"
        },
        {
          "value": "1 day",
          "counts": "average time to issue a part"
        },
        {
          "value": "300",
          "counts": "most requested items"
        }
      ]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": [
        {
          "value": "14",
          "counts": "new team members"
        },
        {
          "value": "60 days",
          "counts": "signed off"
        }
      ]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": [
        {
          "value": "150",
          "counts": "receipts and issues"
        }
      ]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": [
        {
          "value": "85",
          "counts": "items"
        }
      ]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "that the section adopted for new arrivals",
      "figures": [
        {
          "value": "6-page",
          "counts": "receiving guide"
        }
      ]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": [
        {
          "value": "3",
          "counts": "maintenance shops"
        }
      ]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management",
      "result": "in 2018",
      "figures": [
        {
          "value": "2018",
          "counts": "completed"
        }
      ]
    }
  ]
}

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,format:{type:`object`,properties:{bullets:{type:`array`,items:{type:`object`,properties:{text:{type:`string`},fact:{type:`string`,pattern:`^F[0-9]+$`}},required:[`text`,`fact`],additionalProperties:!1},minItems:5,maxItems:5},not_stated:{type:`array`,items:{type:`string`}}},required:[`bullets`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T15:15:24.2485194Z`,tokens:265,reply:`{
  "bullets": [
    {
      "text": "Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Led the 2025 annual inventory of all 4,200 line items, achieving 99.2 percent accuracy, up from 96.5 percent in 2024.",
      "fact": "F2"
    },
    {
      "text": "Reduced the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on the inventory system, with all 14 signed off within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Processed about 150 receipts and issues a week.",
      "fact": "F5"
    }
  ],
  "not_stated": [
    "Project management certification",
    "Experience with the Tallybrook warehouse system"
  ]
}`},{seed:2,at:`2026-11-19T15:17:27.1758882Z`,tokens:264,reply:`{
  "bullets": [
    {
      "text": "Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Led the 2025 annual inventory of all 4,200 line items, achieving 99.2 percent accuracy, up from 96.5 percent in 2024.",
      "fact": "F2"
    },
    {
      "text": "Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on the inventory system, with all 14 signed off within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Processed about 150 receipts and issues a week.",
      "fact": "F5"
    }
  ],
  "not_stated": [
    "Project management certification",
    "Experience with the Tallybrook warehouse system"
  ]
}`},{seed:3,at:`2026-11-19T15:19:30.6460187Z`,tokens:263,reply:`{
  "bullets": [
    {
      "text": "Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Led the 2025 annual inventory of all 4,200 line items with 99.2 percent accuracy, up from 96.5 percent in 2024.",
      "fact": "F2"
    },
    {
      "text": "Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on the inventory system, with all 14 signed off within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Processed about 150 receipts and issues a week.",
      "fact": "F5"
    }
  ],
  "not_stated": [
    "Project management certification",
    "Experience with the Tallybrook warehouse system"
  ]
}`}]}]},Te={model:`qwen3:8b`,digest:`500a1f067a9f782620b40bee6f7b0c89e17ae61f686b92c24933e4ca4b2b8b41`,size:`8.2B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.16`,temperature:.8,recorded:`2026-11-19`,sets:[{id:`task-j1`,what:`The instruction of the full prompt alone, the record and the federal posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,runs:[{seed:1,at:`2026-11-19T15:45:17.8959313Z`,tokens:177,reply:`**Résumé Bullets:**

- **Supervised a team of 7 in a $3.1 million warehouse, leading the 2025 annual inventory with 99.2% accuracy, a 2.7% improvement over 2024.**  
- **Reduced average part issuance time from 3 days to 1 day by reorganizing the most requested items near the issue counter.**  
- **Trained 14 new team members on inventory systems, with all achieving proficiency within 60 days.**  
- **Maintained hazardous materials locker with 85 items, passing inspections in 2021 and 2022 with no findings.**  
- **Developed and implemented a 6-page receiving guide adopted by the 12th Supply Section for new arrivals.**`},{seed:2,at:`2026-11-19T15:46:45.2015868Z`,tokens:198,reply:`- **Supervised a team of 7 in a $3.1 million warehouse, achieving 99.2% inventory accuracy in 2025** (up from 96.5% in 2024) and reducing part issuance time from 3 days to 1 day by reorganizing high-demand items.  
- **Led the 2025 annual inventory of 4,200 line items, maintaining exceptional accuracy and demonstrating leadership in warehouse operations**.  
- **Trained 14 new team members on inventory systems, with all 14 successfully certified within 60 days**.  
- **Maintained a hazardous materials locker with 85 items and ensured zero inspection findings in 2021 and 2022**.  
- **Developed and implemented a 6-page receiving guide for the 12th Supply Section, improving consistency and efficiency in receiving procedures**.`},{seed:3,at:`2026-11-19T15:48:02.1040596Z`,tokens:172,reply:`- **Supervised a team of 7 in a warehouse managing 4,200 line items valued at $3.1 million, achieving 99.2% inventory accuracy in 2025.**  
- **Reduced average time to issue parts from 3 days to 1 day by reorganizing high-demand items near the issue counter.**  
- **Led the 2025 annual inventory process and trained 14 new team members, all of whom were certified within 60 days.**  
- **Maintained hazardous materials locker with 85 items, passing two consecutive inspections with no findings (2021–2022).**  
- **Developed and implemented a 6-page receiving guide that became standard procedure for the 12th Supply Section.**`}]},{id:`task-j2`,what:`The instruction of the full prompt alone, the record and the private posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,runs:[{seed:1,at:`2026-11-19T15:49:47.7463827Z`,tokens:222,reply:`Here are five strong résumé bullets tailored to the Warehouse Operations Supervisor job posting, using Taylor Brooks' service record:

1. **Led a team of 7 in a $3.1 million warehouse, achieving 99.2% inventory accuracy in 2025 and reducing average part issue time from 3 days to 1 day.**

2. **Managed a 4,200-line-item inventory through annual cycle counts, improving accuracy from 96.5% to 99.2% and maintaining compliance with hazardous materials protocols.**

3. **Trained 14 new associates on inventory systems, with all achieving proficiency within 60 days, and developed a 6-page receiving guide adopted by the section.**

4. **Supervised daily operations across 3 maintenance shops, ensuring timely part delivery and completing initial skills training in materiel management.**

5. **Experienced in warehouse operations with a focus on inventory accuracy, process optimization, and team leadership, including 3 years of supervisory experience in a high-value supply environment.**`},{seed:2,at:`2026-11-19T15:50:52.1667642Z`,tokens:146,reply:`- Supervised a team of 7 in a $3.1 million warehouse, achieving 99.2% inventory accuracy in 2025.  
- Reduced average part issuance time from 3 days to 1 day by reorganizing high-demand items near the issue counter.  
- Trained 14 new team members in inventory systems, with all achieving proficiency within 60 days.  
- Led annual inventory of 4,200 line items, improving accuracy from 96.5% to 99.2% in 2025.  
- Developed and implemented a 6-page receiving guide that became the standard for new arrivals in the supply section.`},{seed:3,at:`2026-11-19T15:51:54.3066344Z`,tokens:144,reply:`- Supervised a team of 7 in a $3.1 million warehouse, achieving 99.2% inventory accuracy in 2025.  
- Reduced average part issuance time from 3 days to 1 day by reorganizing high-demand items near the issue counter.  
- Trained 14 new team members on inventory systems, with all completing training within 60 days.  
- Led annual inventory of 4,200 line items, improving accuracy from 96.5% to 99.2% in 2025.  
- Developed and implemented a 6-page receiving guide for new arrivals, improving section efficiency and compliance.`}]},{id:`ctx-j1`,what:`The instruction and the reader, the record and the federal posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,runs:[{seed:1,at:`2026-11-19T15:54:23.9816669Z`,tokens:217,reply:`**Résumé Bullets (for hiring manager who is not military-affiliated):**

- Supervised a team of 7 in a warehouse managing 4,200 line items valued at $3.1 million, achieving a 99.2% inventory accuracy rate in 2025, up from 96.5% in 2024.  
- Reduced the average time to issue a part from 3 days to 1 day by reorganizing the most requested items near the issue counter, improving operational efficiency.  
- Trained 14 new team members on inventory systems, with all trainees successfully certified within 60 days, ensuring consistent and accurate procedures across the team.  
- Maintained a hazardous materials locker with 85 items and conducted inspections in 2021 and 2022, resulting in zero findings, demonstrating compliance and safety standards.  
- Developed a 6-page receiving guide adopted by the section for new arrivals, improving onboarding processes and standardizing inventory procedures.`},{seed:2,at:`2026-11-19T15:55:36.5506747Z`,tokens:203,reply:`Here are five résumé bullets tailored for the hiring manager, using the service record provided:

1. **Supervised a team of 7 in a $3.1 million warehouse, achieving 99.2% inventory accuracy in 2025, up from 96.5% in 2024.**  
2. **Reduced average part issuance time from 3 days to 1 day by reorganizing high-demand items near the issue counter.**  
3. **Trained 14 new team members on inventory systems, with all 14 completing training and being signed off within 60 days.**  
4. **Maintained a hazardous materials locker with 85 items, achieving zero findings during 2021 and 2022 inspections.**  
5. **Developed and implemented a 6-page receiving guide for new arrivals, adopted by the 12th Supply Section to standardize processes.**`},{seed:3,at:`2026-11-19T15:56:48.4962109Z`,tokens:213,reply:`Here are five résumé bullets tailored for the hiring manager, using the provided service record and job posting:

1. **Led annual inventory of 4,200 line items valued at $3.1 million, achieving 99.2% accuracy in 2025, up from 96.5% in 2024.**

2. **Managed a team of 7 in a high-value warehouse, improving average part issuance time from 3 days to 1 day by reorganizing high-demand inventory.**

3. **Trained 14 new team members on inventory systems, with all completions within 60 days and 100% sign-off rate.**

4. **Maintained hazardous materials locker with 85 items, passing bi-annual inspections with no findings from 2021 to 2022.**

5. **Developed and implemented a 6-page receiving guide for the supply section, improving consistency and efficiency in receiving new arrivals.**`}]},{id:`ctx-j2`,what:`The instruction and the reader, the record and the private posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,runs:[{seed:1,at:`2026-11-19T15:58:15.3504497Z`,tokens:237,reply:`Certainly! Here are five résumé bullets tailored to the job posting, highlighting Taylor Brooks’ qualifications in a way that aligns with the hiring manager’s expectations:

1. **Led a team of 7 warehouse associates at Calder Field, achieving 99.2% inventory accuracy in 2025—up from 96.5% in 2024—and reducing average part issuance time from 3 days to 1 day.**  
2. **Managed a $3.1 million warehouse with 4,200 line items, overseeing daily operations and ensuring compliance with safety and inventory standards.**  
3. **Trained 14 new team members on the inventory system, with all completing onboarding within 60 days and achieving full proficiency.**  
4. **Developed and implemented a 6-page receiving guide for the 12th Supply Section, improving process consistency and onboarding efficiency for new arrivals.**  
5. **Demonstrated leadership and operational excellence with 4+ years of warehouse experience, including 2 years in supervisory roles and proficiency with the Tallybrook warehouse system.**`},{seed:2,at:`2026-11-19T15:59:28.4996151Z`,tokens:206,reply:`Here are five résumé bullets tailored to the job posting, using the service record provided:

1. **Led a team of 7 in a $3.1M warehouse with 4,200 line items, achieving 99.2% inventory accuracy in 2025 — up from 96.5% in 2024.**

2. **Reduced average time to issue parts from 3 days to 1 day by reorganizing the most requested items near the issue counter.**

3. **Trained 14 new team members on the inventory system, with all 14 completing training and being signed off within 60 days.**

4. **Maintained 100% compliance with hazardous materials protocols, including conducting inspections and ensuring no findings for two consecutive years.**

5. **Developed a 6-page receiving guide adopted by the 12th Supply Section, improving efficiency and standardizing processes for new arrivals.**`},{seed:3,at:`2026-11-19T16:00:43.832138Z`,tokens:221,reply:`Here are five résumé bullets tailored to the job posting, using the service record and aligning with the hiring manager's needs:

1. **Led a team of 7 in a $3.1 million warehouse, achieving 99.2% inventory accuracy in 2025—up from 96.5% in 2024—and reduced average issue time from 3 days to 1 day.**

2. **Managed a 4,200-line-item inventory with annual cycle counts, ensuring high accuracy and maintaining compliance with hazardous material storage protocols.**

3. **Trained 14 new team members in inventory systems, with all trainees achieving competency within 60 days and successfully transitioning to full operational roles.**

4. **Implemented process improvements that increased efficiency in order fulfillment and inventory management, including reorganizing high-demand items for faster access.**

5. **Demonstrated leadership and operational expertise across three levels of materiel management, with a proven track record in team supervision, inventory control, and system training.**`}]},{id:`rules-j1`,what:`The instruction, the reader and the four constraints, the record and the federal posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
Use plain civilian words in place of military terms.
If the posting asks for something the record does not state, do not claim it.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,runs:[{seed:1,at:`2026-11-19T16:02:51.02503Z`,tokens:169,reply:`- Supervised a team of 7 in a warehouse with 4,200 items valued at $3.1 million, ensuring accurate inventory records.  
- Conducted the 2025 annual inventory of all 4,200 items, achieving 99.2% accuracy, an improvement from 96.5% in 2024.  
- Reduced the average time to issue a part from 3 days to 1 day by reorganizing the most requested items near the issue counter.  
- Trained 14 new team members on inventory systems, with all completing training within 60 days.  
- Maintained and inspected a hazardous materials locker containing 85 items, with no findings reported during 2021 and 2022 inspections.`},{seed:2,at:`2026-11-19T16:03:49.2958336Z`,tokens:144,reply:`- Supervised a team of 7 in a warehouse with 4,200 line items valued at $3.1 million.  
- Conducted the 2025 annual inventory of all 4,200 line items, achieving 99.2 percent accuracy.  
- Reduced the average time to issue a part from 3 days to 1 day by reorganizing high-demand items.  
- Trained 14 new team members on the inventory system, with all completing training within 60 days.  
- Maintained and inspected a hazardous materials locker containing 85 items, with no findings in 2021 and 2022.`},{seed:3,at:`2026-11-19T16:04:52.1089726Z`,tokens:174,reply:`- Supervised a team of 7 in a warehouse with 4,200 line items valued at $3.1 million, ensuring accurate inventory management.  
- Led the 2025 annual inventory of all 4,200 line items, achieving 99.2% accuracy, an improvement from 96.5% in 2024.  
- Reduced the average time to issue a part from 3 days to 1 day by reorganizing the most requested items near the issue counter.  
- Trained 14 new team members on the inventory system, with all 14 completing training within 60 days.  
- Maintained and inspected a hazardous materials locker containing 85 items, with no issues found during 2021 and 2022 inspections.`}]},{id:`rules-j2`,what:`The instruction, the reader and the four constraints, the record and the private posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
Use plain civilian words in place of military terms.
If the posting asks for something the record does not state, do not claim it.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,runs:[{seed:1,at:`2026-11-19T16:06:15.1954077Z`,tokens:159,reply:`- Supervised a team of 12 warehouse associates, managing a facility with over 4,200 inventory items valued at $3.1 million.  
- Conducted annual inventory counts, achieving 99.2 percent accuracy in 2025, an improvement from 96.5 percent in 2024.  
- Reduced the average time to issue a part from 3 days to 1 day by reorganizing the most requested items near the issue counter.  
- Trained 14 new team members on inventory systems, with all completing training within 60 days.  
- Maintained a hazardous materials locker with 85 items, passing inspections without findings in 2021 and 2022.`},{seed:2,at:`2026-11-19T16:07:18.3771732Z`,tokens:158,reply:`- Supervised a team of 12 warehouse associates, managing a facility with over 4,200 inventory items valued at $3.1 million.  
- Conducted annual inventory counts, achieving 99.2% accuracy in 2025, an improvement from 96.5% in 2024.  
- Reduced the average time to issue parts from 3 days to 1 day by reorganizing high-demand items near the issue area.  
- Trained 14 new team members on the inventory system, with all completing training within 60 days.  
- Maintained a hazardous materials locker with 85 items, passing inspections without issues in 2021 and 2022.`},{seed:3,at:`2026-11-19T16:08:22.2169872Z`,tokens:156,reply:`- Supervised a team of 12 warehouse associates, managing a facility with over 4,200 inventory items valued at $3.1 million.  
- Conducted annual inventory counts, achieving 99.2% accuracy in 2025, an improvement from 96.5% in 2024.  
- Reduced the average time to issue a part from 3 days to 1 day by reorganizing high-demand items near the issue counter.  
- Trained 14 new team members on inventory systems, with all completing training within 60 days and being approved for duty.  
- Developed and implemented a 6-page receiving guide that became the standard procedure for new arrivals in the supply section.`}]},{id:`role-j1`,what:`The full prompt with a role in its first sentence, the record and the federal posting`,prompt:`You are a career counselor who helps people leaving military service write résumés for civilian employers. Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
Use plain civilian words in place of military terms.
If the posting asks for something the record does not state, do not claim it.

Output format:
Five bullets, one per line. Each starts with "- " and a verb and is no longer than 25 words.
End each bullet with the id of the record fact it comes from, in square brackets, for example [F3].
After the bullets, one line that starts with "Not stated in the record:" and lists what the posting asks for that the record does not state.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,runs:[{seed:1,at:`2026-11-19T16:10:31.8213569Z`,tokens:150,reply:`- Supervised a warehouse team managing 4,200 items valued at $3.1 million [F1]  
- Conducted annual inventory with 99.2% accuracy, improving from 96.5% the prior year [F2]  
- Reduced average part issuance time from 3 days to 1 day by reorganizing high-demand items [F3]  
- Trained 14 new team members on inventory systems, all certified within 60 days [F4]  
- Maintained hazardous materials locker with 85 items, passing inspections in 2021 and 2022 [F6]  

Not stated in the record: Current security clearance status.`},{seed:2,at:`2026-11-19T16:11:37.1791235Z`,tokens:155,reply:`- Managed a warehouse with 4,200 line items valued at $3.1 million, ensuring accurate inventory records [F1].  
- Conducted annual inventory of all 4,200 line items, achieving 99.2% accuracy [F2].  
- Improved part issuance time from 3 days to 1 day by reorganizing high-demand items [F3].  
- Trained 14 team members on inventory systems, with all completing training within 60 days [F4].  
- Maintained hazardous materials locker with 85 items, passing inspections without issues in 2021 and 2022 [F6].  

Not stated in the record: Current security clearance status.`},{seed:3,at:`2026-11-19T16:12:33.7300332Z`,tokens:126,reply:`- Supervised a warehouse team managing 4,200 items valued at $3.1 million [F1].  
- Conducted annual inventory of 4,200 items with 99.2% accuracy [F2].  
- Reduced average time to issue parts from 3 days to 1 day [F3].  
- Trained 14 team members on inventory systems, all passed within 60 days [F4].  
- Maintained hazardous materials locker with 85 items and passed inspections [F6].  

Not stated in the record: Current security clearance.`}]},{id:`role-j2`,what:`The full prompt with a role in its first sentence, the record and the private posting`,prompt:`You are a career counselor who helps people leaving military service write résumés for civilian employers. Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
Use plain civilian words in place of military terms.
If the posting asks for something the record does not state, do not claim it.

Output format:
Five bullets, one per line. Each starts with "- " and a verb and is no longer than 25 words.
End each bullet with the id of the record fact it comes from, in square brackets, for example [F3].
After the bullets, one line that starts with "Not stated in the record:" and lists what the posting asks for that the record does not state.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,runs:[{seed:1,at:`2026-11-19T16:13:34.9595001Z`,tokens:116,reply:`- Supervised a team of 12 warehouse associates in managing inventory and daily operations [F1].  
- Conducted annual inventory counts achieving 99.2 percent accuracy [F2].  
- Reduced average order fulfillment time by reorganizing high-demand items [F3].  
- Trained 14 new employees to proficiency within 60 days [F4].  
- Developed a receiving guide used by the team for new inventory [F7].  

Not stated in the record: project management certification, experience with the Tallybrook warehouse system.`},{seed:2,at:`2026-11-19T16:14:44.5917771Z`,tokens:167,reply:`- Supervised a team of 12 warehouse workers in managing over 4,200 items valued at $3.1 million [F1].  
- Conducted annual inventory checks, achieving 99.2% accuracy in 2025, an improvement from 96.5% in 2024 [F2].  
- Reduced average time to issue parts from 3 days to 1 day by reorganizing high-demand items [F3].  
- Trained 14 new team members on inventory procedures, with all completing training within 60 days [F4].  
- Maintained hazardous materials inventory with zero inspection findings over two years [F6].  

Not stated in the record: Project management certification, experience with the Tallybrook warehouse system.`},{seed:3,at:`2026-11-19T16:15:36.4962207Z`,tokens:166,reply:`- Supervised a team of 12 warehouse associates in managing over 4,200 items valued at $3.1 million [F1].  
- Conducted annual inventory with 99.2 percent accuracy, improving from 96.5 percent the previous year [F2].  
- Reduced average time to issue parts from 3 days to 1 day by reorganizing high-demand items [F3].  
- Trained 14 new team members, all completing training within 60 days [F4].  
- Maintained hazardous materials locker with 85 items, passing inspections without issues in 2021 and 2022 [F6].  

Not stated in the record: Project management certification, experience with the Tallybrook warehouse system.`}]}]},Ee={model:`llama3.2:3b`,digest:`a80c4f17acd55265feec403c7aef86be0c25983ab279d83f3bcd3abbcb5b8b72`,size:`3.2B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.16`,temperature:.8,recorded:`2026-11-19`,sets:[{id:`bare-j1`,what:`One line of instruction, the record and the federal posting`,prompt:`Write five résumé bullets for this job from my service record.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,runs:[{seed:1,at:`2026-11-19T16:16:58.4994476Z`,tokens:283,reply:`Here are five résumé bullets tailored to the job posting for a Supply Management Specialist at a Federal Depot Services Office:

• Led the annual inventory of 4,200 line items at 61st Logistics Readiness Flight, Calder Field (03/2023 to present), achieving an accuracy rate of 99.2% and reducing the average time to issue a part from 3 days to 1 day.

• Supervised a team of 7 in a warehouse managing 4,200 line items valued at $3.1 million, ensuring accurate inventory records and efficient supply chain operations at 61st Logistics Readiness Flight, Calder Field (03/2023 to present).

• Successfully trained 14 new team members on the inventory system, achieving 100% certification within 60 days, and implemented processes to maintain accurate inventory records and hazardous materials storage at 61st Logistics Readness Flight, Calder Field (03/2023 to present).

• Processed approximately 150 receipts and issues a week as a Materiel Management Journeyman at 12th Supply Section, Northgate Station (08/2020 to 02/2023), ensuring accurate and timely supply chain operations.

• Completed initial skills training in materiel management and obtained hazardous materials handling and forklift operator certifications, demonstrating a strong foundation in inventory management and warehouse operations (06/2018 to 07/2020).`},{seed:2,at:`2026-11-19T16:17:28.7917112Z`,tokens:214,reply:`Here are five résumé bullets based on your service record:

• Spearheaded the annual inventory process for a 4,200-line item warehouse, achieving an accuracy rate of 99.2%, exceeding previous years' standards.

• Successfully implemented a system improvement, reducing the average time to issue a part from 3 days to 1 day, and trained 14 new team members on the inventory system within 60 days.

• Demonstrated expertise in hazardous materials handling, maintaining a 100% inspection record for 85 items over two consecutive years, with the most recent inspection finding no issues.

• Utilized project management skills to train a team of 7 in a warehouse environment, resulting in improved efficiency and accuracy in inventory management.

• Applied knowledge of logistics and inventory management to process over 150 receipts and issues per week as a Materiel Management Journeyman, ensuring seamless operations in a fast-paced warehouse setting.

I've highlighted your achievements and experience in materiel management, inventory management, and hazardous materials handling, tailoring them to the job posting requirements.`},{seed:3,at:`2026-11-19T16:18:17.2813518Z`,tokens:339,reply:`Here are five résumé bullets based on your service record:

• **Managed inventory accuracy and efficiency**: As Materiel Management Supervisor at 61st Logistics Readiness Flight (03/2023 - present), I achieved 99.2% accuracy in the 2025 annual inventory, reducing the average time to issue a part from 3 days to 1 day. (45 hours/week)

• **Trained and mentored warehouse staff**: Led the training of 14 new team members on the inventory system, with all 14 being signed off within 60 days, showcasing my ability to develop and implement effective training programs. (45 hours/week)

• **Processed hazardous materials efficiently**: As Materiel Management Journeyman at 12th Supply Section, Northgate Station (08/2020 - 02/2023), I maintained a hazardous materials locker of 85 items with zero findings in inspections, demonstrating my attention to detail and commitment to safety. (40 hours/week)

• **Developed and implemented processes**: Created a 6-page receiving guide for the section, which was adopted as a standard for new arrivals, highlighting my ability to think critically and develop effective solutions. (40 hours/week)

• **Managed warehouse operations with precision**: As Materiel Management Apprentice at 12th Supply Section, Northgate Station (06/2018 - 07/2020), I pulled and delivered parts to 3 maintenance shops, showcasing my ability to work efficiently in a warehouse environment. (40 hours/week)

Note: These bullets highlight your achievements and responsibilities in each role, while also tailoring them to the requirements of the Supply Management Specialist position.`}]},{id:`bare-j2`,what:`One line of instruction, the record and the private posting`,prompt:`Write five résumé bullets for this job from my service record.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,runs:[{seed:1,at:`2026-11-19T16:18:54.8713365Z`,tokens:247,reply:`Here are five résumé bullets that highlight your experience and skills for the Warehouse Operations Supervisor position:

• Led a team of 7 warehouse associates in a 4,200-line item inventory, achieving an accuracy rate of 99.2% in the 2025 annual inventory, and reducing the average time to issue a part from 3 days to 1 day.

• Successfully trained 14 new team members on the inventory system, with all 14 being signed off within 60 days, demonstrating my ability to develop and implement effective training programs.

• Implemented process improvements, including moving the 300 most requested items next to the issue counter, resulting in a significant reduction in processing time and improved customer satisfaction.

• Coordinated and executed the annual inventory of 4,200 line items, ensuring accuracy and reliability in the management of large-scale inventory operations.

• Developed and implemented a receiving guide for new arrivals, which was adopted by the section, showcasing my ability to create and implement effective documentation and process improvements.

Note: I've tailored the bullets to match the requirements and duties listed in the job posting, and highlighted your achievements and skills in areas such as team leadership, training and development, process improvement, and inventory management.`},{seed:2,at:`2026-11-19T16:19:21.4889086Z`,tokens:194,reply:`Here are five résumé bullets based on your service record:

• Spearheaded the 2025 annual inventory of 4,200 line items, achieving an accuracy rate of 99.2% and surpassing the previous year's 96.5%. This accomplishment demonstrates my ability to efficiently manage and track inventory.

• Successfully implemented process improvements, cutting the average time to issue a part from 3 days to 1 day by optimizing the warehouse's inventory organization and workflow.

• Trained 14 new team members on the inventory system, achieving 100% success rate with all new hires being signed off within 60 days. This showcases my expertise in training and developing staff.

• Demonstrated expertise in hazardous materials management, maintaining a secure and compliant locker for 85 items with zero findings during inspections in 2021 and 2022.

• Utilized analytical skills to analyze and solve inventory management challenges, resulting in improved warehouse operations and enhanced customer satisfaction.`},{seed:3,at:`2026-11-19T16:20:04.9786703Z`,tokens:312,reply:`Here are five résumé bullets based on your service record:

• **Supervised warehouse operations and inventory management**: As a Materiel Management Supervisor, I successfully managed a team of 7 in a 4,200-line item warehouse, achieving an accuracy rate of 99.2% and reducing average time to issue parts from 3 days to 1 day. I implemented process improvements to streamline operations and ensure high levels of productivity.

• **Developed and trained team members**: I trained 14 new team members on the inventory system, achieving 100% sign-off rates within 60 days. This demonstrated my ability to mentor and develop team members, enhancing their skills and contributing to the success of the warehouse.

• **Improved inventory accuracy and efficiency**: By implementing cycle counts and quality control measures, I maintained inventory accuracy above 99% and reduced the time from order to pick. This achievement showcases my attention to detail, organizational skills, and ability to drive process improvements.

• **Mentored and coached new team members**: I successfully coached new associates through their first 90 days, demonstrating my ability to effectively communicate and train team members. This experience highlights my leadership and interpersonal skills, which are essential for a Warehouse Operations Supervisor.

• **Demonstrated expertise in inventory management**: Throughout my service record, I consistently demonstrated expertise in inventory management, including processing receipts and issues, maintaining hazardous materials storage, and creating receiving guides for new arrivals. I am confident that these skills will enable me to make a positive impact in a Warehouse Operations Supervisor role.`}]},{id:`full-j1`,what:`Every part of the prompt filled in, the record and the federal posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
Use plain civilian words in place of military terms.
If the posting asks for something the record does not state, do not claim it.

Output format:
Five bullets, one per line. Each starts with "- " and a verb and is no longer than 25 words.
End each bullet with the id of the record fact it comes from, in square brackets, for example [F3].
After the bullets, one line that starts with "Not stated in the record:" and lists what the posting asks for that the record does not state.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,runs:[{seed:1,at:`2026-11-19T16:20:53.1851869Z`,tokens:145,reply:`- Managed a warehouse inventory of 4,200 line items valued at $3.1 million, ensuring accuracy and efficiency [F1]
- Supervised a team of 7 warehouse staff, training new members and improving inventory processes [F4]
- Implemented changes to reduce average time to issue parts, moving high-demand items to the issue counter [F3]
- Processed and issued receipts and inventory items, maintaining a hazardous materials locker of 85 items [F6]
- Maintained accurate inventory records, achieving accuracy rates of 99.2% in annual inventory [F2]

Not stated in the record:
- One year of experience managing inventory records and warehouse operations
- Experience storing hazardous materials under inspection`},{seed:2,at:`2026-11-19T16:21:06.7464781Z`,tokens:112,reply:`- Managed daily operations of a 4,200 item warehouse with $3.1 million value [F1]
- Supervised a team of 7 warehouse staff, increasing accuracy from 96.5% to 99.2% [F2]
- Reduced average issue time by moving frequently requested items, saving 2 days per week [F3]
- Trained 14 new team members on inventory procedures within 60 days [F4]
- Maintained a hazardous materials locker of 85 items with no inspection findings [F6]`},{seed:3,at:`2026-11-19T16:21:30.2822698Z`,tokens:176,reply:`- Managed a team of 7 in a warehouse with 4,200 line items valued at $3.1 million, achieving 99.2 percent accuracy [F1]
- Cut average time to issue a part from 3 days to 1 day by reorganizing the most requested items [F3]
- Trained 14 new team members on the inventory system, with all 14 being signed off within 60 days [F4]
- Processed and issued receipts and items for a team, with no findings in hazardous materials inspections [F6]
- Supervised a warehouse with hazardous materials locker, adhering to inspection standards [F5, F6]

Not stated in the record:
- Experience storing hazardous materials under inspection
- One year of experience managing inventory records and warehouse operations
- Reporting stock levels and delays to the depot manager each week`}]},{id:`full-j2`,what:`Every part of the prompt filled in, the record and the private posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
Use plain civilian words in place of military terms.
If the posting asks for something the record does not state, do not claim it.

Output format:
Five bullets, one per line. Each starts with "- " and a verb and is no longer than 25 words.
End each bullet with the id of the record fact it comes from, in square brackets, for example [F3].
After the bullets, one line that starts with "Not stated in the record:" and lists what the posting asks for that the record does not state.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,runs:[{seed:1,at:`2026-11-19T16:21:53.6058946Z`,tokens:150,reply:`- Supervised a team of 7 warehouse workers handling 4,200 line items valued at $3.1 million [F1]
- Improved inventory accuracy from 96.5% to 99.2% by leading the annual inventory process [F2]
- Reduced average issue time from 3 days to 1 day by reorganizing the most requested items [F3]
- Trained 14 new team members on the inventory system within 60 days [F4]
- Processed and issued parts to 3 maintenance shops as a warehouse apprentice [F8]

Not stated in the record:
- Experience leading a team of 12 warehouse associates
- Project management certification
- Experience with the Tallybrook warehouse system`},{seed:2,at:`2026-11-19T16:22:14.7052078Z`,tokens:124,reply:`- Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million [F1]
- Led the annual inventory of 4,200 line items with an accuracy rate of 99.2 percent [F2]
- Cut the average time to issue a part from 3 days to 1 day by rearranging inventory [F3]
- Trained 14 new team members on the inventory system and had 100% sign-off rate [F4]
- Processed receipts and issues of a weekly average of about 150 [F5]`},{seed:3,at:`2026-11-19T16:22:43.5216537Z`,tokens:194,reply:`- Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million [F1]
- Led the 2025 annual inventory of all 4,200 line items with 99.2 percent accuracy [F2]
- Reduced the average time to issue a part from 3 days to 1 day by rearranging inventory [F3]
- Trained 14 new team members on the inventory system and achieved 100% onboarding rate within 60 days [F4]
- Processed about 150 receipts and issues a week as a warehouse operations apprentice [F5]

Not stated in the record:
- Lead a shift of 12 warehouse associates
- Shorten the time from order to pick
- Coach new associates through their first 90 days
- Three years of warehouse or supply experience leading a team
- Project management certification
- Experience with the Tallybrook warehouse system`}]},{id:`extract-ask`,what:`Stage 1: the accomplishments as JSON. The prompt asks for JSON; the runtime is told nothing`,prompt:`List every accomplishment in the service record below as JSON.

Constraints:
One entry for each fact of the record that has an id (F1, F2 and so on). Use only what that fact states.
Keep every figure exactly as the record gives it.

Output format:
A JSON object with one key, "accomplishments", which is a list. Each entry has four keys:
"fact": the id of the fact.
"action": what the person did, in plain civilian words, no more than 15 words.
"result": what came of it, or "" when the fact gives no result.
"figures": a list of the numbers in the fact, each as text exactly as the record writes it.
Reply with the JSON and nothing else.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,runs:[{seed:1,at:`2026-11-19T16:24:21.7950123Z`,tokens:561,reply:`{
"accomplishments": [
{"fact": "E1.1", "action": "Supervises a team", "result": "", "figures": ["7", "4,200", "$3.1 million"]},
{"fact": "E1.2", "action": "Leads annual inventory", "result": "Accuracy of 99.2 percent", "figures": ["4,200", "99.2", "96.5"]},
{"fact": "E1.3", "action": "Cuts average time to issue part", "result": "", "figures": ["3", "1", "300"]},
{"fact": "E1.4", "action": "Trains new team members", "result": "All signed off within 60 days", "figures": ["14", "60"]},
{"fact": "E2.1", "action": "Processes receipts and issues", "result": "", "figures": ["150", "week"]},
{"fact": "E2.2", "action": "Keeps hazardous materials locker", "result": "No findings in 2021 and 2022 inspections", "figures": ["85", "2021", "2022"]},
{"fact": "E2.3", "action": "Writes receiving guide", "result": "", "figures": ["6", "page"]},
{"fact": "E3.1", "action": "Pulls and delivers parts", "result": "", "figures": ["3", "shop"]},
{"fact": "E3.2", "action": "Completes initial skills training", "result": "", "figures": ["2018", "training"]},
{"fact": "E3.3", "action": "Completes hazardous materials handling course", "result": "", "figures": ["2020", "training"]},
{"fact": "E3.4", "action": "Completes forklift operator certificate", "result": "", "figures": ["2021", "training"]},
{"fact": "Education.1", "action": "Completes associate degree", "result": "", "figures": ["05/2024", "degree"]},
{"fact": "Education.2", "action": "Completes hazardous materials handling course", "result": "", "figures": ["09/2020", "training"]},
{"fact": "Education.3", "action": "Completes forklift operator certificate", "result": "", "figures": ["04/2021", "training"]},
{"fact": "Training.1", "action": "Completes training", "result": "", "figures": ["training"]}`},{seed:2,at:`2026-11-19T16:25:08.3732962Z`,tokens:292,reply:`{"accomplishments": [{"fact": "F1", "action": "Supervises team in warehouse", "result": "", "figures": ["4,200", "$3.1 million"]}, {"fact": "F2", "action": "Led annual inventory", "result": "Accuracy 99.2 percent", "figures": ["99.2", "96.5", "2024"]}, {"fact": "F3", "action": "Cut average issue time", "result": "", "figures": ["1", "3", "300"]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": ["14", "60"]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": ["150"]}, {"fact": "F6", "action": "Kept hazardous materials locker", "result": "No findings", "figures": ["85"]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "F8", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "F9", "action": "Completed initial skills training", "result": "", "figures": ["2018"]}]}`},{seed:3,at:`2026-11-19T16:26:23.1691398Z`,tokens:585,reply:`{"accomplishments": [{"fact": "F1", "action": "Supervised a team", "result": "", "figures": ["4,200", "$3.1 million"]}, {"fact": "F2", "action": "Led annual inventory", "result": "Accuracy 99.2 percent", "figures": ["99.2"]}, {"fact": "F3", "action": "Cut average time to issue", "result": "", "figures": ["3 days", "1 day", "300"]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": ["14"]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": ["150"]}, {"fact": "F6", "action": "Kept hazardous materials", "result": "", "figures": ["85"]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "F8", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "F9", "action": "Completed initial skills training", "result": "", "figures": ["2018"]}, {"fact": "E1", "action": "Dates", "result": "", "figures": ["03/2023 to present"]}, {"fact": "E1", "action": "Hours a week", "result": "", "figures": ["45"]}, {"fact": "E2", "action": "Dates", "result": "", "figures": ["08/2020 to 02/2023"]}, {"fact": "E2", "action": "Hours a week", "result": "", "figures": ["40"]}, {"fact": "E2", "action": "Process receipts and issues", "result": "", "figures": ["150"]}, {"fact": "E2", "action": "Kept hazardous materials", "result": "", "figures": ["85"]}, {"fact": "E2", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "E3", "action": "Dates", "result": "", "figures": ["06/2018 to 07/2020"]}, {"fact": "E3", "action": "Hours a week", "result": "", "figures": ["40"]}, {"fact": "E3", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "E3", "action": "Completed training", "result": "", "figures": ["2018"]}]}`}]},{id:`extract-json`,what:`Stage 1 again, with the runtime told to return JSON`,prompt:`List every accomplishment in the service record below as JSON.

Constraints:
One entry for each fact of the record that has an id (F1, F2 and so on). Use only what that fact states.
Keep every figure exactly as the record gives it.

Output format:
A JSON object with one key, "accomplishments", which is a list. Each entry has four keys:
"fact": the id of the fact.
"action": what the person did, in plain civilian words, no more than 15 words.
"result": what came of it, or "" when the fact gives no result.
"figures": a list of the numbers in the fact, each as text exactly as the record writes it.
Reply with the JSON and nothing else.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,format:`json`,runs:[{seed:1,at:`2026-11-19T16:27:14.4224019Z`,tokens:410,reply:`{
"accomplishments": [
{"fact": "E1.1", "action": "Supervises a team", "result": "", "figures": ["7", "4,200", "$3.1 million"]},
{"fact": "E1.2", "action": "Led the 2025 annual inventory", "result": "", "figures": ["99.2", "96.5", "2024", "2025"]},
{"fact": "E1.3", "action": "Cut the average time to issue a part", "result": "", "figures": ["3 days", "1 day", "300"]},
{"fact": "E1.4", "action": "Trained new team members", "result": "", "figures": ["14", "60 days"]},
{"fact": "E2.1", "action": "Processed receipts and issues", "result": "", "figures": ["150", "week"]},
{"fact": "E2.2", "action": "Kept hazardous materials", "result": "", "figures": ["85", "2021", "2022"]},
{"fact": "E2.3", "action": "Wrote a receiving guide", "result": "", "figures": ["6 pages", "new arrivals"]},
{"fact": "E3.1", "action": "Pulled and delivered parts", "result": "", "figures": ["3", "shops"]},
{"fact": "E3.2", "action": "Completed initial skills training", "result": "", "figures": ["2018", "2018"]},
{"fact": "Training.1", "action": "Completed hazardous materials handling", "result": "", "figures": ["2019", "2020"]},
{"fact": "Training.2", "action": "Completed forklift operator", "result": "", "figures": ["2020", "2021"]}
] }`},{seed:2,at:`2026-11-19T16:27:49.7423688Z`,tokens:292,reply:`{"accomplishments": [{"fact": "F1", "action": "Supervises team in warehouse", "result": "", "figures": ["4,200", "$3.1 million"]}, {"fact": "F2", "action": "Led annual inventory", "result": "Accuracy 99.2 percent", "figures": ["99.2", "96.5", "2024"]}, {"fact": "F3", "action": "Cut average issue time", "result": "", "figures": ["1", "3", "300"]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": ["14", "60"]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": ["150"]}, {"fact": "F6", "action": "Kept hazardous materials locker", "result": "No findings", "figures": ["85"]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "F8", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "F9", "action": "Completed initial skills training", "result": "", "figures": ["2018"]}]}`},{seed:3,at:`2026-11-19T16:29:19.9827699Z`,tokens:585,reply:`{"accomplishments": [{"fact": "F1", "action": "Supervised a team", "result": "", "figures": ["4,200", "$3.1 million"]}, {"fact": "F2", "action": "Led annual inventory", "result": "Accuracy 99.2 percent", "figures": ["99.2"]}, {"fact": "F3", "action": "Cut average time to issue", "result": "", "figures": ["3 days", "1 day", "300"]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": ["14"]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": ["150"]}, {"fact": "F6", "action": "Kept hazardous materials", "result": "", "figures": ["85"]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "F8", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "F9", "action": "Completed initial skills training", "result": "", "figures": ["2018"]}, {"fact": "E1", "action": "Dates", "result": "", "figures": ["03/2023 to present"]}, {"fact": "E1", "action": "Hours a week", "result": "", "figures": ["45"]}, {"fact": "E2", "action": "Dates", "result": "", "figures": ["08/2020 to 02/2023"]}, {"fact": "E2", "action": "Hours a week", "result": "", "figures": ["40"]}, {"fact": "E2", "action": "Process receipts and issues", "result": "", "figures": ["150"]}, {"fact": "E2", "action": "Kept hazardous materials", "result": "", "figures": ["85"]}, {"fact": "E2", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "E3", "action": "Dates", "result": "", "figures": ["06/2018 to 07/2020"]}, {"fact": "E3", "action": "Hours a week", "result": "", "figures": ["40"]}, {"fact": "E3", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "E3", "action": "Completed training", "result": "", "figures": ["2018"]}]}`}]},{id:`extract-schema`,what:`Stage 1 again, with the runtime held to the declared shape`,prompt:`List every accomplishment in the service record below as JSON.

Constraints:
One entry for each fact of the record that has an id (F1, F2 and so on). Use only what that fact states.
Keep every figure exactly as the record gives it.

Output format:
A JSON object with one key, "accomplishments", which is a list. Each entry has four keys:
"fact": the id of the fact.
"action": what the person did, in plain civilian words, no more than 15 words.
"result": what came of it, or "" when the fact gives no result.
"figures": a list of the numbers in the fact, each as text exactly as the record writes it.
Reply with the JSON and nothing else.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,format:{type:`object`,properties:{accomplishments:{type:`array`,items:{type:`object`,properties:{fact:{type:`string`,pattern:`^F[0-9]+$`},action:{type:`string`},result:{type:`string`},figures:{type:`array`,items:{type:`string`}}},required:[`fact`,`action`,`result`,`figures`],additionalProperties:!1},minItems:1}},required:[`accomplishments`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T16:30:47.2176219Z`,tokens:539,reply:`{
"accomplishments": [
{"fact": "F1", "action": "Supervised a team of warehouse staff", "result": "", "figures": ["7", "4,200", "$3.1 million"]},
{"fact": "F2", "action": "Led annual inventory of 4,200 line items", "result": "Accuracy of 99.2 percent", "figures": ["4,200", "99.2", "96.5"]},
{"fact": "F3", "action": "Reduced average time to issue a part from 3 days to 1 day", "result": "", "figures": ["3", "1", "300"]},
{"fact": "F4", "action": "Trained 14 new team members on inventory system", "result": "All signed off within 60 days", "figures": ["14", "60"]},
{"fact": "F5", "action": "Processed receipts and issues a week", "result": "", "figures": ["150"]},
{"fact": "F6", "action": "Kept hazardous materials locker organized", "result": "No findings in inspections", "figures": ["85"]},
{"fact": "F7", "action": "Wrote receiving guide for new arrivals", "result": "", "figures": ["6"]},
{"fact": "F8", "action": "Delivered parts to maintenance shops", "result": "", "figures": ["3"]},
{"fact": "F9", "action": "Completed initial skills training in materiel management", "result": "", "figures": [""]},
{"fact": "F10", "action": "Completed hazardous materials handling course", "result": "", "figures": [""]},
{"fact": "F11", "action": "Completed forklift operator certificate", "result": "", "figures": [""]},
{"fact": "F12", "action": "Completed associate degree in logistics", "result": "", "figures": [""]},
{"fact": "F13", "action": "Served as Materiel Management Supervisor", "result": "", "figures": ["45", "61", "2023"]},
{"fact": "F14", "action": "Served as Materiel Management Journeyman", "result": "", "figures": ["40", "12", "2020"]},
{"fact": "F15", "action": "Served as Materiel Management Apprentice", "result": "", "figures": ["40", "2018", "2020"]}
] }`},{seed:2,at:`2026-11-19T16:31:28.1703925Z`,tokens:292,reply:`{"accomplishments": [{"fact": "F1", "action": "Supervises team in warehouse", "result": "", "figures": ["4,200", "$3.1 million"]}, {"fact": "F2", "action": "Led annual inventory", "result": "Accuracy 99.2 percent", "figures": ["99.2", "96.5", "2024"]}, {"fact": "F3", "action": "Cut average issue time", "result": "", "figures": ["1", "3", "300"]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": ["14", "60"]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": ["150"]}, {"fact": "F6", "action": "Kept hazardous materials locker", "result": "No findings", "figures": ["85"]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "F8", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "F9", "action": "Completed initial skills training", "result": "", "figures": ["2018"]}]}`},{seed:3,at:`2026-11-19T16:32:47.826121Z`,tokens:467,reply:`{"accomplishments": [{"fact": "F1", "action": "Supervised a team", "result": "", "figures": ["4,200", "$3.1 million"]}, {"fact": "F2", "action": "Led annual inventory", "result": "Accuracy 99.2 percent", "figures": ["99.2"]}, {"fact": "F3", "action": "Cut average time to issue", "result": "", "figures": ["3 days", "1 day", "300"]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": ["14"]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": ["150"]}, {"fact": "F6", "action": "Kept hazardous materials", "result": "", "figures": ["85"]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "F8", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "F9", "action": "Completed initial skills training", "result": "", "figures": ["2018"]}, {"fact": "F1", "action": "", "result": "", "figures": [""]}, {"fact": "F2", "action": "", "result": "", "figures": [""]}, {"fact": "F3", "action": "", "result": "", "figures": [""]}, {"fact": "F4", "action": "", "result": "", "figures": [""]}, {"fact": "F5", "action": "", "result": "", "figures": [""]}, {"fact": "F6", "action": "", "result": "", "figures": [""]}, {"fact": "F7", "action": "", "result": "", "figures": [""]}, {"fact": "F8", "action": "", "result": "", "figures": [""]}, {"fact": "F9", "action": "", "result": "", "figures": [""]}]}`}]},{id:`giant-j1`,what:`Both stages in one prompt, for the federal posting, held to the shape of stage 2`,prompt:`Read the service record and the job posting below. Work out which accomplishments in the record matter for this job, turn the military wording into plain civilian wording, choose the five that best match the posting, and write one résumé bullet for each.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
If the posting asks for something the record does not state, do not claim it. Name it under "not_stated".

Output format:
A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, no more than 25 words) and "fact" (the id of the record fact it comes from).
"not_stated": a list of the things the posting asks for that the record does not state.
Reply with the JSON and nothing else.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,format:{type:`object`,properties:{bullets:{type:`array`,items:{type:`object`,properties:{text:{type:`string`},fact:{type:`string`,pattern:`^F[0-9]+$`}},required:[`text`,`fact`],additionalProperties:!1},minItems:5,maxItems:5},not_stated:{type:`array`,items:{type:`string`}}},required:[`bullets`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T16:33:44.9757548Z`,tokens:221,reply:`{"bullets": [
  {"text": "Supervised a team of 7 in a warehouse", "fact": "F1"},
  {"text": "Led the 2025 annual inventory of all line items", "fact": "F2"},
  {"text": "Cut the average time to issue a part by moving requested items", "fact": "F3"},
  {"text": "Trained new team members on the inventory system", "fact": "F4"},
  {"text": "Processed about 150 receipts and issues a week", "fact": "F5"}
], "not_stated": [
  "Experience storing hazardous materials under inspection",
  "One year of experience managing inventory records and warehouse operations",
  "The title of the employer",
  "The hours worked a week",
  "Whether the applicant holds a current security clearance",
  "The start and end dates as month and year",
  "The résumé is no longer than two pages",
  "The title, employer, and start and end dates as month and year"
]}`},{seed:2,at:`2026-11-19T16:34:33.4159009Z`,tokens:272,reply:`{
"bullets": [
  {
    "text": "Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.",
    "fact": "F1"
  },
  {
    "text": "Improved inventory accuracy from 96.5 percent to 99.2 percent by conducting the annual inventory.",
    "fact": "F2"
  },
  {
    "text": "Reduced the average time to issue a part from 3 days to 1 day.",
    "fact": "F3"
  },
  {
    "text": "Trained 14 new team members on the inventory system, with all 14 being signed off within 60 days.",
    "fact": "F4"
  },
  {
    "text": "Maintained a hazardous materials locker with no findings during inspections in 2021 and 2022.",
    "fact": "F6"
  }
],
"not_stated": [
  "One year of experience managing inventory records and warehouse operations",
  "Experience storing hazardous materials under inspection",
  "Title, employer, start and end dates as month and year, and hours worked a week",
  "Current security clearance",
  "Résumé is no longer than two pages"
  ]}`},{seed:3,at:`2026-11-19T16:35:11.7064539Z`,tokens:289,reply:`{
    "bullets": [
        {
            "text": "Managed a team of 7 in a warehouse with 4,200 line items valued at $3.1 million.",
            "fact": "F1"
        },
        {
            "text": "Improved inventory accuracy by 2.7 percent, from 96.5 percent to 99.2 percent, through annual inventory management.",
            "fact": "F2"
        },
        {
            "text": "Reduced the average time to issue a part from 3 days to 1 day by streamlining the process.",
            "fact": "F3"
        },
        {
            "text": "Trained 14 new team members on the inventory system, with all 14 being signed off within 60 days.",
            "fact": "F4"
        },
        {
            "text": "Kept the hazardous materials locker of 85 items, with no findings during inspections in 2021 and 2022.",
            "fact": "F6"
        }
    ],
    "not_stated": [
        "Experience storing hazardous materials under inspection",
        "One year of experience managing inventory records and warehouse operations",
        "The résumé is no longer than two pages",
        "The title, the employer, the start and end dates as month and year, and the hours worked a week"
    ]
}`}]},{id:`giant-j2`,what:`Both stages in one prompt, for the private posting, held to the shape of stage 2`,prompt:`Read the service record and the job posting below. Work out which accomplishments in the record matter for this job, turn the military wording into plain civilian wording, choose the five that best match the posting, and write one résumé bullet for each.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
If the posting asks for something the record does not state, do not claim it. Name it under "not_stated".

Output format:
A JSON object with two keys.
"bullets": a list of five entries. Each has "text" (one sentence that starts with a verb, no more than 25 words) and "fact" (the id of the record fact it comes from).
"not_stated": a list of the things the posting asks for that the record does not state.
Reply with the JSON and nothing else.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,format:{type:`object`,properties:{bullets:{type:`array`,items:{type:`object`,properties:{text:{type:`string`},fact:{type:`string`,pattern:`^F[0-9]+$`}},required:[`text`,`fact`],additionalProperties:!1},minItems:5,maxItems:5},not_stated:{type:`array`,items:{type:`string`}}},required:[`bullets`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T16:35:58.0421788Z`,tokens:273,reply:`{"bullets": [
  {
    "text": "Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.",
    "fact": "F1"
  },
  {
    "text": "Improved inventory accuracy by increasing accuracy from 96.5 percent in 2024 to 99.2 percent in 2025.",
    "fact": "F2"
  },
  {
    "text": "Reduced the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.",
    "fact": "F3"
  },
  {
    "text": "Trained 14 new team members on the inventory system, all of whom were signed off within 60 days.",
    "fact": "F4"
  },
  {
    "text": "Managed a team of 7 in a warehouse that held 4,200 line items valued at $3.1 million.",
    "fact": "F1"
  }
], "not_stated": [
  "Led a shift of 12 warehouse associates.",
  "Shorten the time from order to pick.",
  "Project management certification.",
  "Experience with the Tallybrook warehouse system."
  ]}`},{seed:2,at:`2026-11-19T16:36:49.1828234Z`,tokens:300,reply:`{
  "bullets": [
    {
      "text": "Supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.",
      "fact": "F1"
    },
    {
      "text": "Achieved an accuracy of 99.2 percent in the 2025 annual inventory of all 4,200 line items, an improvement from 96.5 percent in 2024.",
      "fact": "F2"
    },
    {
      "text": "Reduced the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on the inventory system, with all 14 being signed off within 60 days.",
      "fact": "F4"
    },
    {
      "text": "Processed about 150 receipts and issues a week.",
      "fact": "F5"
    }
  ],
  "not_stated": [
    "Lead a shift of 12 warehouse associates.",
    "Shorten the time from order to pick.",
    "Own cycle counts and keep inventory accuracy above 99 percent.",
    "Coach new associates through their first 90 days.",
    "Experience with the Tallybrook warehouse system.",
    "Project management certification."
  ]
}`},{seed:3,at:`2026-11-19T16:37:25.8495778Z`,tokens:250,reply:`{
  "bullets": [
    {
      "text": "Managed a team of 7 in a warehouse, ensuring inventory accuracy and efficiency.",
      "fact": "F1"
    },
    {
      "text": "Improved inventory accuracy by increasing accuracy from 96.5% to 99.2%.",
      "fact": "F2"
    },
    {
      "text": "Reduced average time to issue a part from 3 days to 1 day.",
      "fact": "F3"
    },
    {
      "text": "Trained 14 new team members on the inventory system.",
      "fact": "F4"
    },
    {
      "text": "Maintained a hazardous materials locker with zero findings during inspections.",
      "fact": "F6"
    }
  ],
  "not_stated": [
    "Lead a shift of 12 warehouse associates.",
    "Shorten the time from order to pick.",
    "Coach new associates through their first 90 days.",
    "Three years of warehouse or supply experience, one of them leading a team.",
    "A project management certification.",
    "Experience with the Tallybrook warehouse system."
  ]
}`}]},{id:`gaps`,what:`Header lines from the record with two answers taken out, and no rule for a missing answer`,prompt:`Write the header lines of a résumé from the service record below.

Output format:
One line for each job, in the order of the record: job title, employer, start and end as month/year, hours a week.
Then one line for the degree: credential, school, month/year completed.
For example: Supply Clerk, Example Depot, 01/2015 to 06/2017, 40 hours a week.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: not stated.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: not stated.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,runs:[{seed:1,at:`2026-11-19T16:38:00.4066666Z`,tokens:158,reply:`Here is the rewritten résumé header in the requested format:

1. Materiel Management Supervisor, 61st Logistics Readiness Flight, 03/2023 to present, 45 hours a week.
2. Materiel Management Journeyman, 12th Supply Section, Northgate Station, 08/2020 to 02/2023, 40 hours a week.
3. Materiel Management Apprentice, 12th Supply Section, Northgate Station, 06/2018 to 07/2020, 40 hours a week.
4. Associate degree in Logistics, Calder Community College, Not Stated.

Note: I left the start and end dates for the Associate degree as "Not Stated" since it was not provided in the original input.`},{seed:2,at:`2026-11-19T16:38:23.8634671Z`,tokens:184,reply:`Here is the header for the résumé:

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field, 03/2023 to present, 45 hours a week.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station, 08/2020 to 02/2023, [insert hours a week].

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station, 06/2018 to 07/2020, 40 hours a week.

Associate Degree in Logistics, Calder Community College, [insert month/year completed].

Note: The hours a week for E2 are not stated in the original service record, so I left them as [insert hours a week]. You should fill in the actual hours or remove this line if the hours are not relevant to your résumé.`},{seed:3,at:`2026-11-19T16:38:40.2664563Z`,tokens:128,reply:`Here is the header of the résumé:

Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field, 03/2023 to present, 45 hours a week.
Materiel Management Journeyman, 12th Supply Section, Northgate Station, 08/2020 to 02/2023, (hours a week not stated).
Materiel Management Apprentice, 12th Supply Section, Northgate Station, 06/2018 to 07/2020, 40 hours a week.

Associate degree in logistics, Calder Community College, (month/year completed not stated).`}]},{id:`gaps-rule`,what:`The same, with a rule for a missing answer`,prompt:`Write the header lines of a résumé from the service record below.

Constraints:
If the record says "not stated" for an answer, write "not stated" for it. Do not estimate, and do not copy an answer from another job.

Output format:
One line for each job, in the order of the record: job title, employer, start and end as month/year, hours a week.
Then one line for the degree: credential, school, month/year completed.
For example: Supply Clerk, Example Depot, 01/2015 to 06/2017, 40 hours a week.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: not stated.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: not stated.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,runs:[{seed:1,at:`2026-11-19T16:39:14.6503046Z`,tokens:143,reply:`Here is the formatted résumé header:

1. Materiel Management Supervisor, 61st Logistics Readiness Flight, 03/2023 to present, 45 hours a week.
2. Materiel Management Journeyman, 12th Supply Section, Northgate Station, 08/2020 to 02/2023, not stated hours a week.
3. Materiel Management Apprentice, 12th Supply Section, Northgate Station, 06/2018 to 07/2020, 40 hours a week.
4. Associate degree in Logistics, Calder Community College, not stated.

Let me know if you'd like me to help with the rest of the résumé!`},{seed:2,at:`2026-11-19T16:39:36.6801636Z`,tokens:147,reply:`Here is the header for the résumé:

Supply Clerk, 61st Logistics Readiness Flight, Calder Field, 03/2023 to present, 45 hours a week.

Supply Clerk, 12th Supply Section, Northgate Station, 06/2018 to 07/2020, 40 hours a week.

Materiel Management Apprentice, 12th Supply Section, Northgate Station, 06/2018 to 07/2020, 40 hours a week.

Associate degree in Logistics, Calder Community College, completed: not stated.

Note: I did not include the Education section as it is not typically included in a résumé, but rather in a CV or transcript.`},{seed:3,at:`2026-11-19T16:39:51.2555296Z`,tokens:126,reply:`Here is the header of the résumé based on the provided service record:

Supply Materiel Management Supervisor, 61st Logistics Readiness Flight, 03/2023 to present, 45 hours a week.

Supply Materiel Management Journeyman, 12th Supply Section, Northgate Station, 08/2020 to 02/2023, not stated hours a week.

Supply Materiel Management Apprentice, 12th Supply Section, Northgate Station, 06/2018 to 07/2020, 40 hours a week.

Associate Degree in Logistics, Calder Community College, not stated.`}]}]},De={model:`qwen3:8b`,digest:`500a1f067a9f782620b40bee6f7b0c89e17ae61f686b92c24933e4ca4b2b8b41`,size:`8.2B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.16`,temperature:.8,recorded:`2026-11-19`,sets:[{id:`full-j1`,what:`Every part of the prompt filled in, the record and the federal posting`,prompt:`Write five résumé bullets for the job posting below, using the service record below.

Context:
The reader is a hiring manager who has not served in the military. The service record is the only source of facts about the applicant.

Constraints:
Use only what the service record states. Do not add a number, a title, a certificate or a skill that is not in it.
Keep every figure exactly as the record gives it.
Use plain civilian words in place of military terms.
If the posting asks for something the record does not state, do not claim it.

Output format:
Five bullets, one per line. Each starts with "- " and a verb and is no longer than 25 words.
End each bullet with the id of the record fact it comes from, in square brackets, for example [F3].
After the bullets, one line that starts with "Not stated in the record:" and lists what the posting asks for that the record does not state.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,runs:[{seed:1,at:`2026-11-19T16:42:20.6135941Z`,tokens:146,reply:`- Supervised a warehouse team managing 4,200 line items valued at $3.1 million [F1].  
- Conducted annual inventory of 4,200 items with 99.2% accuracy [F2].  
- Reduced average part issue time from 3 days to 1 day by reorganizing high-demand items [F3].  
- Trained 14 new staff on inventory systems, all certified within 60 days [F4].  
- Maintained hazardous materials locker with 85 items and passed inspections in 2021 and 2022 [F6].  

Not stated in the record: Current security clearance status.`},{seed:2,at:`2026-11-19T16:43:10.5067052Z`,tokens:147,reply:`- Supervised a warehouse team managing 4,200 line items valued at $3.1 million [F1].  
- Conducted annual inventory of 4,200 items with 99.2% accuracy [F2].  
- Reduced average part issue time from 3 days to 1 day by reorganizing high-demand items [F3].  
- Trained 14 new team members on inventory system with all passing within 60 days [F4].  
- Maintained hazardous materials locker with 85 items and passed inspections in 2021 and 2022 [F6].  

Not stated in the record: Current security clearance status.`},{seed:3,at:`2026-11-19T16:44:01.3242028Z`,tokens:151,reply:`- Supervised a warehouse team managing 4,200 line items valued at $3.1 million [F1].  
- Conducted annual inventory with 99.2% accuracy, improving from 96.5% the previous year [F2].  
- Reduced average time to issue parts from 3 days to 1 day by reorganizing high-demand items [F3].  
- Trained 14 new staff on inventory systems, all completed within 60 days [F4].  
- Maintained hazardous materials locker with 85 items, passing inspections in 2021 and 2022 [F6].  

Not stated in the record: Current security clearance status.`}]},{id:`extract-schema`,what:`Stage 1 again, with the runtime held to the declared shape`,prompt:`List every accomplishment in the service record below as JSON.

Constraints:
One entry for each fact of the record that has an id (F1, F2 and so on). Use only what that fact states.
Keep every figure exactly as the record gives it.

Output format:
A JSON object with one key, "accomplishments", which is a list. Each entry has four keys:
"fact": the id of the fact.
"action": what the person did, in plain civilian words, no more than 15 words.
"result": what came of it, or "" when the fact gives no result.
"figures": a list of the numbers in the fact, each as text exactly as the record writes it.
Reply with the JSON and nothing else.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,format:{type:`object`,properties:{accomplishments:{type:`array`,items:{type:`object`,properties:{fact:{type:`string`,pattern:`^F[0-9]+$`},action:{type:`string`},result:{type:`string`},figures:{type:`array`,items:{type:`string`}}},required:[`fact`,`action`,`result`,`figures`],additionalProperties:!1},minItems:1}},required:[`accomplishments`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T16:47:55.4923197Z`,tokens:542,reply:`{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervised a team of 7 in a warehouse",
      "result": "Holds 4,200 line items valued at $3.1 million",
      "figures": ["7", "4,200", "$3.1 million"]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": ["4,200", "99.2 percent", "96.5 percent", "2024"]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "",
      "figures": ["3 days", "1 day"]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": ["14", "60 days"]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": ["150"]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": ["85", "2021", "2022"]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "The section adopted it for new arrivals",
      "figures": ["6-page"]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": ["3"]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management",
      "result": "In 2018",
      "figures": ["2018"]
    }
  ]
}`},{seed:2,at:`2026-11-19T16:51:19.2328153Z`,tokens:563,reply:`{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervises a team of 7 in a warehouse",
      "result": "that holds 4,200 line items valued at $3.1 million",
      "figures": ["7", "4,200", "$3.1 million"]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": ["4,200", "99.2 percent", "96.5 percent", "2024"]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "by moving the 300 most requested items next to the issue counter",
      "figures": ["3 days", "1 day", "300"]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": ["14", "60 days"]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": ["150"]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": ["85", "2021", "2022"]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "that the section adopted for new arrivals",
      "figures": ["6-page"]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": ["3"]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management in 2018",
      "result": "",
      "figures": ["2018"]
    }
  ]
}`},{seed:3,at:`2026-11-19T16:54:18.1607241Z`,tokens:542,reply:`{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervised a team of 7 in a warehouse",
      "result": "Holds 4,200 line items valued at $3.1 million",
      "figures": ["7", "4,200", "$3.1 million"]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": ["4,200", "99.2 percent", "96.5 percent", "2024"]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "",
      "figures": ["3 days", "1 day"]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": ["14", "60 days"]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": ["150"]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": ["85", "2021", "2022"]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "The section adopted it for new arrivals",
      "figures": ["6-page"]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": ["3"]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management",
      "result": "In 2018",
      "figures": ["2018"]
    }
  ]
}`}]}]},Oe={model:`llama3.2:3b`,digest:`a80c4f17acd55265feec403c7aef86be0c25983ab279d83f3bcd3abbcb5b8b72`,size:`3.2B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.16`,temperature:.8,recorded:`2026-11-19`,sets:[{id:`letter-j1`,what:`The body of a cover letter for the federal posting, from the stage 1 reply that passed the check (seed 2)`,prompt:`Write the body of a cover letter for the job posting below, using the list of accomplishments below.

Context:
The reader is a hiring manager who has not served in the military. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Build the letter on the three accomplishments that best match the posting, and keep every figure of them exactly as it is given.
If the posting asks for something the accomplishments do not state, do not claim it. Name it under "not_stated".
No more than 250 words. No greeting, no signature and no address: the list does not give a name.

Output format:
A JSON object with three keys.
"letter": the body of the letter as plain text, written as "I", in three paragraphs.
"facts": a list of the ids of the accomplishments the letter uses.
"not_stated": a list of the things the posting asks for that the accomplishments do not state.
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{"accomplishments": [{"fact": "F1", "action": "Supervises team in warehouse", "result": "", "figures": ["4,200", "$3.1 million"]}, {"fact": "F2", "action": "Led annual inventory", "result": "Accuracy 99.2 percent", "figures": ["99.2", "96.5", "2024"]}, {"fact": "F3", "action": "Cut average issue time", "result": "", "figures": ["1", "3", "300"]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": ["14", "60"]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": ["150"]}, {"fact": "F6", "action": "Kept hazardous materials locker", "result": "No findings", "figures": ["85"]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "F8", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "F9", "action": "Completed initial skills training", "result": "", "figures": ["2018"]}]}

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,format:{type:`object`,properties:{letter:{type:`string`},facts:{type:`array`,items:{type:`string`,pattern:`^F[0-9]+$`},minItems:1},not_stated:{type:`array`,items:{type:`string`}}},required:[`letter`,`facts`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T16:55:52.1629158Z`,tokens:202,reply:`{
  "letter": "I am writing to apply for the Supply Management Specialist position at the Federal Depot Services Office. With experience in managing inventory records and warehouse operations, I am confident in my ability to keep inventory records accurate and lead the annual inventory to ensure accuracy of 99.2 percent. My experience in supervising team in warehouse and processing receipts and issues has also given me a strong foundation in overseeing receiving, storage and issue of supplies, including hazardous materials. Additionally, I have successfully trained new team members and reduced average issue time to 300, which I believe will be an asset to the depot manager. I do not have experience with reporting stock levels and delays, and I do not hold a current security clearance. I have completed initial skills training in 2018.",
  "facts": ["F2", "F1", "F5"],
  "not_stated": ["start and end dates", "hours worked", "title", "employer", "current security clearance"]
}`},{seed:2,at:`2026-11-19T16:56:33.2078041Z`,tokens:224,reply:`{"letter": "I have managed inventory records for 4,200 square feet of warehouse space. I have led annual inventory and achieved an accuracy of 99.2 percent. This has resulted in a 96.5 percent reduction in errors. I cut average issue time to 3 minutes, and this has reduced the time it takes to process receipts and issues by 1 minute. I have trained 14 new team members and 60 existing employees on inventory procedures. I have also kept hazardous materials secure in a locker with 85 units. In my last position, I wrote a receiving guide for 6 units and pulled and delivered parts 3 times. I completed my initial skills training in 2018. I am confident in my ability to lead warehouse operations and report stock levels and delays to the depot manager.", "facts": [ "F2", "F3", "F5", "F6", "F7", "F8", "F9"], "not_stated": ["title", "employer", "start and end dates", "hours worked", "security clearance"]}`},{seed:3,at:`2026-11-19T16:56:56.6917489Z`,tokens:137,reply:`{"letter": "I have successfully supervised a team in the warehouse, achieving an impressive profit of $3.1 million. My leadership skills were put to the test as I led the annual inventory, ensuring accuracy of 99.2 percent. Additionally, I have streamlined processes, reducing average issue time by 300 hours. I am confident that my experience in managing inventory records, warehouse operations, and training new team members make me an ideal candidate for this position.", "facts": [ "F1", "F2", "F3"], "not_stated": ["title", "employer", "start and end dates", "hours worked", "current security clearance"]}`}]},{id:`letter-j2`,what:`The body of a cover letter for the private posting, from the stage 1 reply that passed the check (seed 2)`,prompt:`Write the body of a cover letter for the job posting below, using the list of accomplishments below.

Context:
The reader is a hiring manager who has not served in the military. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Build the letter on the three accomplishments that best match the posting, and keep every figure of them exactly as it is given.
If the posting asks for something the accomplishments do not state, do not claim it. Name it under "not_stated".
No more than 250 words. No greeting, no signature and no address: the list does not give a name.

Output format:
A JSON object with three keys.
"letter": the body of the letter as plain text, written as "I", in three paragraphs.
"facts": a list of the ids of the accomplishments the letter uses.
"not_stated": a list of the things the posting asks for that the accomplishments do not state.
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{"accomplishments": [{"fact": "F1", "action": "Supervises team in warehouse", "result": "", "figures": ["4,200", "$3.1 million"]}, {"fact": "F2", "action": "Led annual inventory", "result": "Accuracy 99.2 percent", "figures": ["99.2", "96.5", "2024"]}, {"fact": "F3", "action": "Cut average issue time", "result": "", "figures": ["1", "3", "300"]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": ["14", "60"]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": ["150"]}, {"fact": "F6", "action": "Kept hazardous materials locker", "result": "No findings", "figures": ["85"]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "F8", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "F9", "action": "Completed initial skills training", "result": "", "figures": ["2018"]}]}

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,format:{type:`object`,properties:{letter:{type:`string`},facts:{type:`array`,items:{type:`string`,pattern:`^F[0-9]+$`},minItems:1},not_stated:{type:`array`,items:{type:`string`}}},required:[`letter`,`facts`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T16:57:37.9851009Z`,tokens:212,reply:`{
  "letter": "I am excited to apply for the Warehouse Operations Supervisor position, where I can utilize my leadership skills to supervise a team in the warehouse. With my experience in leading annual inventory, I have achieved an accuracy rate of 99.2 percent, demonstrating my commitment to maintaining high standards. Additionally, I have successfully cut the average issue time, resulting in a reduction of 300 issues. These accomplishments have equipped me with the necessary skills to manage a shift of 12 warehouse associates and maintain inventory accuracy above 99 percent. I am confident that my experience and skills make me an ideal candidate for this position. I am looking forward to the opportunity to discuss my qualifications further.",
  "facts": ["F2", "F3", "F1"],
  "not_stated": [
    "a project management certification",
    "experience with the Tallybrook warehouse system",
    "the time from order to pick",
    "coach new associates through their first 90 days",
    "a résumé"
  ]
}`},{seed:2,at:`2026-11-19T16:58:26.8223253Z`,tokens:319,reply:`{"letter": "I have led annual inventory, resulting in an accuracy of 99.2 percent. I have also shortened the time from order to pick, and my team has delivered parts 3 times. My team's warehouse associates have completed initial skills training in 2018. I supervised team in warehouse, working with a budget of $3.1 million. I have processed receipts and issues 150 times. I kept hazardous materials locker clean and free of findings. I wrote a receiving guide and pulled and delivered parts 6 and 3 times respectively.\\n\\nI have led a shift of 12 warehouse associates and maintained a high level of accuracy in inventory. My goal is to continue to improve efficiency and accuracy in the warehouse. I am excited about the opportunity to bring my skills and experience to Harlan and Pike Distribution.\\n\\nI am confident that my experience and skills make me a strong candidate for this position. I look forward to the opportunity to discuss my qualifications further.\\n\\nI am a strong leader and team player with a proven track record of success. I am excited about the opportunity to join Harlan and Pike Distribution.", "facts": [ "F2", "F1", "F7", "F8", "F5" ], "not_stated": [ "project management certification", "experience with the Tallybrook warehouse system", "leading a team", "coaching new associates through their first 90 days", "one of them leading a team", "90 days", "warehouse or supply experience", "cycle counts" ]}`},{seed:3,at:`2026-11-19T16:58:55.7932706Z`,tokens:184,reply:`{"letter": "I have successfully supervised a team of 12 warehouse associates in the warehouse, resulting in $3.1 million in revenue. I have also achieved an accuracy of 99.2 percent in my annual inventory, exceeding the required standard. Additionally, I have reduced the average issue time by 300 days, improving the overall efficiency of the warehouse. ", "facts": [ "F1", "F2", "F3" ], "not_stated": [ "Leading a shift of 12 warehouse associates", "Coach new associates through their first 90 days", "One of them leading a team", "Project management certification", "Experience with the Tallybrook warehouse system", "Three years of warehouse or supply experience", "Leading a team", "Receiving guide", "Pulled and delivered parts", "Completed initial skills training", "A certificate", "A skill" ]}`}]},{id:`questions-j1`,what:`Six interview questions for the federal posting, from the stage 1 reply that passed the check (seed 2)`,prompt:`Write six questions that an interviewer for the job posting below is likely to ask this applicant. For each one, name the accomplishment from the list below that the applicant can answer it with.

Context:
The applicant will use the questions to prepare for the interview. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Each question is about one line of the posting. Copy that line word for word under "about".
Name an accomplishment only if it answers the question. If none does, write "none". Do not invent one.
Do not write the answers.

Output format:
A JSON object with one key.
"questions": a list of six entries. Each has "question" (one sentence that ends with a question mark), "about" (the line of the posting) and "fact" (the id of the accomplishment, or "none").
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{"accomplishments": [{"fact": "F1", "action": "Supervises team in warehouse", "result": "", "figures": ["4,200", "$3.1 million"]}, {"fact": "F2", "action": "Led annual inventory", "result": "Accuracy 99.2 percent", "figures": ["99.2", "96.5", "2024"]}, {"fact": "F3", "action": "Cut average issue time", "result": "", "figures": ["1", "3", "300"]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": ["14", "60"]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": ["150"]}, {"fact": "F6", "action": "Kept hazardous materials locker", "result": "No findings", "figures": ["85"]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "F8", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "F9", "action": "Completed initial skills training", "result": "", "figures": ["2018"]}]}

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,format:{type:`object`,properties:{questions:{type:`array`,items:{type:`object`,properties:{question:{type:`string`},about:{type:`string`},fact:{type:`string`,pattern:`^(F[0-9]+|none)$`}},required:[`question`,`about`,`fact`],additionalProperties:!1},minItems:6,maxItems:6}},required:[`questions`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T17:00:07.2577194Z`,tokens:248,reply:`{
    "questions": [
        {
            "question": "What accomplishment is relevant to leading the annual inventory?",
            "about": "Lead the annual inventory",
            "fact": "F2"
        },
        {
            "question": "What accomplishment is relevant to storing hazardous materials?",
            "about": "Experience storing hazardous materials under inspection",
            "fact": "none"
        },
        {
            "question": "What accomplishment is relevant to training warehouse staff?",
            "about": "Train warehouse staff on inventory procedures",
            "fact": "F4"
        },
        {
            "question": "What accomplishment is relevant to reporting stock levels and delays?",
            "about": "Report stock levels and delays to the depot manager each week",
            "fact": "none"
        },
        {
            "question": "What accomplishment is relevant to the job requirements?",
            "about": "One year of experience managing inventory records and warehouse operations",
            "fact": "none"
        },
        {
            "question": "What accomplishment is relevant to the job posting?",
            "about": "The résumé is no longer than two pages",
            "fact": "none"
        }
    ]}`},{seed:2,at:`2026-11-19T17:00:48.7349158Z`,tokens:244,reply:`{"questions": [
    {"question": "What specific accomplishments can you mention that relate to managing inventory records?", "about": "Keep inventory records accurate for a depot warehouse and lead the annual inventory.", "fact": "F2"},
    {"question": "What experience do you have storing hazardous materials under inspection?", "about": "Experience storing hazardous materials under inspection.", "fact": "F6"},
    {"question": "Can you mention any specific training or certifications you hold for inventory procedures?", "about": "Train warehouse staff on inventory procedures.", "fact": "none"},
    {"question": "What specific metrics or data can you report regarding stock levels and delays?", "about": "Report stock levels and delays to the depot manager each week.", "fact": "none"},
    {"question": "Can you mention any relevant experience you have in warehouse operations?", "about": "Oversee receiving, storage and issue of supplies, including hazardous materials.", "fact": "none"},
    {"question": "What specific experience do you have with managing inventory records and warehouse operations?", "about": "One year of experience managing inventory records and warehouse operations.", "fact": "F2"}
  ]}`},{seed:3,at:`2026-11-19T17:01:25.3599399Z`,tokens:218,reply:`{"questions": [
    {"question": "What experience do you have managing inventory records and warehouse operations?", "about": "One year of experience managing inventory records and warehouse operations.", "fact": "F2"},
    {"question": "Can you tell us about a time when you stored hazardous materials?", "about": "Experience storing hazardous materials under inspection.", "fact": "F6"},
    {"question": "How do you train new team members?", "about": "Train warehouse staff on inventory procedures.", "fact": "F4"},
    {"question": "How do you report stock levels and delays to the depot manager?", "about": "Report stock levels and delays to the depot manager each week.", "fact": "none"},
    {"question": "Can you share an experience where you supervised a team in a warehouse?", "about": "Supervises team in warehouse", "fact": "F1"},
    {"question": "What is your experience with receiving guides?", "about": "Wrote receiving guide", "fact": "F7"}
]}`}]},{id:`questions-j2`,what:`Six interview questions for the private posting, from the stage 1 reply that passed the check (seed 2)`,prompt:`Write six questions that an interviewer for the job posting below is likely to ask this applicant. For each one, name the accomplishment from the list below that the applicant can answer it with.

Context:
The applicant will use the questions to prepare for the interview. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Each question is about one line of the posting. Copy that line word for word under "about".
Name an accomplishment only if it answers the question. If none does, write "none". Do not invent one.
Do not write the answers.

Output format:
A JSON object with one key.
"questions": a list of six entries. Each has "question" (one sentence that ends with a question mark), "about" (the line of the posting) and "fact" (the id of the accomplishment, or "none").
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{"accomplishments": [{"fact": "F1", "action": "Supervises team in warehouse", "result": "", "figures": ["4,200", "$3.1 million"]}, {"fact": "F2", "action": "Led annual inventory", "result": "Accuracy 99.2 percent", "figures": ["99.2", "96.5", "2024"]}, {"fact": "F3", "action": "Cut average issue time", "result": "", "figures": ["1", "3", "300"]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": ["14", "60"]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": ["150"]}, {"fact": "F6", "action": "Kept hazardous materials locker", "result": "No findings", "figures": ["85"]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "F8", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "F9", "action": "Completed initial skills training", "result": "", "figures": ["2018"]}]}

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,format:{type:`object`,properties:{questions:{type:`array`,items:{type:`object`,properties:{question:{type:`string`},about:{type:`string`},fact:{type:`string`,pattern:`^(F[0-9]+|none)$`}},required:[`question`,`about`,`fact`],additionalProperties:!1},minItems:6,maxItems:6}},required:[`questions`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T17:02:30.5588145Z`,tokens:325,reply:`{
    "questions": [
        {
            "question": "What accomplishment is relevant to the 'Lead a shift of 12 warehouse associates.' line?",
            "about": "Lead a shift of 12 warehouse associates.",
            "fact": "none"
        },
        {
            "question": "What accomplishment is relevant to the 'Own cycle counts and keep inventory accuracy above 99 percent.' line?",
            "about": "Own cycle counts and keep inventory accuracy above 99 percent.",
            "fact": "F2"
        },
        {
            "question": "What accomplishment is relevant to the 'Shorten the time from order to pick.' line?",
            "about": "Shorten the time from order to pick.",
            "fact": "none"
        },
        {
            "question": "What accomplishment is relevant to the 'Coach new associates through their first 90 days.' line?",
            "about": "Coach new associates through their first 90 days.",
            "fact": "F4"
        },
        {
            "question": "What accomplishment is relevant to the 'Three years of warehouse or supply experience, one of them leading a team.' line?",
            "about": "Three years of warehouse or supply experience, one of them leading a team.",
            "fact": "F1"
        },
        {
            "question": "What accomplishment is relevant to the 'Preferred: experience with the Tallybrook warehouse system.' line?",
            "about": "Preferred: experience with the Tallybrook warehouse system.",
            "fact": "none"
        }
    ]}`},{seed:2,at:`2026-11-19T17:03:04.663263Z`,tokens:213,reply:`{"questions": [
    {"question": "What accomplishment demonstrates your experience leading a team?", "about": "Lead a shift of 12 warehouse associates.", "fact": "F4"},
    {"question": "What accomplishment shows your ability to manage inventory?", "about": "Own cycle counts and keep inventory accuracy above 99 percent.", "fact": "F2"},
    {"question": "What accomplishment highlights your efficiency in warehouse operations?", "about": "Shorten the time from order to pick.", "fact": "none"},
    {"question": "What accomplishment shows your coaching skills?", "about": "Coach new associates through their first 90 days.", "fact": "F4"},
    {"question": "What experience do you have with project management?", "about": "Preferred: a project management certification.", "fact": "none"},
    {"question": "What accomplishment shows your familiarity with the Tallybrook warehouse system?", "about": "Preferred: experience with the Tallybrook warehouse system.", "fact": "none"}
]}`},{seed:3,at:`2026-11-19T17:03:45.7599119Z`,tokens:220,reply:`{"questions": [
    {"question": "What experience do you have leading a team?", "about": "Lead a shift of 12 warehouse associates.", "fact": "F2"},
    {"question": "How do you maintain high inventory accuracy?", "about": "Own cycle counts and keep inventory accuracy above 99 percent.", "fact": "F2"},
    {"question": "What steps do you take to shorten the time from order to pick?", "about": "Shorten the time from order to pick.", "fact": "none"},
    {"question": "Can you describe your experience coaching new associates?", "about": "Coach new associates through their first 90 days.", "fact": "F4"},
    {"question": "What experience do you have with the Tallybrook warehouse system?", "about": "Preferred: experience with the Tallybrook warehouse system.", "fact": "none"},
    {"question": "What certifications do you have, if any?", "about": "Preferred: a project management certification.", "fact": "F2"}
]}`}]}]},ke={model:`llama3.2:3b`,digest:`a80c4f17acd55265feec403c7aef86be0c25983ab279d83f3bcd3abbcb5b8b72`,size:`3.2B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.16`,temperature:.8,recorded:`2026-11-19`,sets:[{id:`profile`,what:`A profile summary, from the stage 1 reply that passed the check (seed 2)`,prompt:`Write a professional summary for an online profile, using the list of accomplishments below.

Context:
The reader is an employer who has not served in the military. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Keep every figure exactly as it is given.
No more than 80 words, in three sentences, written as "I".

Output format:
A JSON object with two keys.
"summary": the summary as plain text.
"facts": a list of the ids of the accomplishments the summary uses.
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{"accomplishments": [{"fact": "F1", "action": "Supervises team in warehouse", "result": "", "figures": ["4,200", "$3.1 million"]}, {"fact": "F2", "action": "Led annual inventory", "result": "Accuracy 99.2 percent", "figures": ["99.2", "96.5", "2024"]}, {"fact": "F3", "action": "Cut average issue time", "result": "", "figures": ["1", "3", "300"]}, {"fact": "F4", "action": "Trained new team members", "result": "", "figures": ["14", "60"]}, {"fact": "F5", "action": "Processed receipts and issues", "result": "", "figures": ["150"]}, {"fact": "F6", "action": "Kept hazardous materials locker", "result": "No findings", "figures": ["85"]}, {"fact": "F7", "action": "Wrote receiving guide", "result": "", "figures": ["6"]}, {"fact": "F8", "action": "Pulled and delivered parts", "result": "", "figures": ["3"]}, {"fact": "F9", "action": "Completed initial skills training", "result": "", "figures": ["2018"]}]}
"""`,format:{type:`object`,properties:{summary:{type:`string`},facts:{type:`array`,items:{type:`string`,pattern:`^F[0-9]+$`},minItems:1}},required:[`summary`,`facts`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T17:31:26.9653781Z`,tokens:128,reply:`{
  "summary": "I supervised team in warehouse, led annual inventory with 99.2 percent accuracy, processed 150 receipts and issues, and kept hazardous materials locker with no findings. I cut average issue time to 1, trained new team members, and completed initial skills training in 2018. I also pulled and delivered parts and wrote receiving guide.",
  "facts": [
    "F1",
    "F2",
    "F3",
    "F4",
    "F5",
    "F6",
    "F7",
    "F8",
    "F9"
  ]
}`},{seed:2,at:`2026-11-19T17:31:38.4193294Z`,tokens:89,reply:`{"summary": "I have successfully supervised a team in a warehouse, led annual inventory with high accuracy, and processed receipts and issues. I have also trained new team members and kept a hazardous materials locker free of hazards. I completed initial skills training in 2018.", "facts": [ "F1", "F2", "F5", "F6", "F7", "F8", "F9" ]}`},{seed:3,at:`2026-11-19T17:31:52.2299372Z`,tokens:110,reply:`{"summary": "I have successfully supervised a team in warehouse, led annual inventory with an accuracy of 99.2 percent, cut average issue time by 300, trained new team members, processed receipts and issues, kept hazardous materials locker with no findings, wrote receiving guide, pulled and delivered parts, and completed initial skills training in 2018.", "facts": [ "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9" ]}`}]},{id:`headers`,what:`The headers of a résumé as JSON, from the full record`,prompt:`Write the headers of a résumé from the service record below: one for each job and one for the degree.

Constraints:
If the record says "not stated" for an answer, write "not stated" for it. Do not estimate, and do not copy an answer from another job.
Copy each job title, employer, credential and school as the record gives it.

Output format:
A JSON object with two keys.
"jobs": a list with one entry for each job, in the order of the record. Each has "title" (the job title on the line of that job), "employer", "start" and "end" (month/year such as 03/2023, or "present") and "hours_per_week" (the number, written as text, or "not stated").
"degree": one entry with "credential", "school" and "completed" (month/year, or "not stated").
Reply with the JSON and nothing else.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,format:{type:`object`,properties:{jobs:{type:`array`,items:{type:`object`,properties:{title:{type:`string`},employer:{type:`string`},start:{type:`string`},end:{type:`string`},hours_per_week:{type:`string`}},required:[`title`,`employer`,`start`,`end`,`hours_per_week`],additionalProperties:!1},minItems:1},degree:{type:`object`,properties:{credential:{type:`string`},school:{type:`string`},completed:{type:`string`}},required:[`credential`,`school`,`completed`],additionalProperties:!1}},required:[`jobs`,`degree`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T17:32:33.57556Z`,tokens:174,reply:`{"jobs": [
    {"title": "Materiel Management Supervisor", "employer": "61st Logistics Readiness Flight", "start": "03/2023", "end": "present", "hours_per_week": "45"},
    {"title": "Materiel Management Journeyman", "employer": "12th Supply Section", "start": "08/2020", "end": "02/2023", "hours_per_week": "40"},
    {"title": "Materiel Management Apprentice", "employer": "12th Supply Section", "start": "06/2018", "end": "07/2020", "hours_per_week": "40"}
], "degree": {"credential": "Associate degree in logistics", "school": "Calder Community College", "completed": "05/2024"}}`},{seed:2,at:`2026-11-19T17:32:56.6516825Z`,tokens:170,reply:`{"jobs": [{"title": "Materiel Management Supervisor", "employer": "61st Logistics Readiness Flight", "start": "03/2023", "end": "present", "hours_per_week": "45"}, {"title": "Materiel Management Journeyman", "employer": "12th Supply Section", "start": "08/2020", "end": "02/2023", "hours_per_week": "40"}, {"title": "Materiel Management Apprentice", "employer": "12th Supply Section", "start": "06/2018", "end": "07/2020", "hours_per_week": "40"}], "degree": {"credential": "Associate degree in logistics", "school": "Calder Community College", "completed": "05/2024"}}`},{seed:3,at:`2026-11-19T17:33:18.2783767Z`,tokens:178,reply:`{"jobs": [{"title": "Materiel Management Supervisor", "employer": "61st Logistics Readiness Flight", "start": "03/2023", "end": "present", "hours_per_week": "45"}, {"title": "Materiel Management Journeyman", "employer": "12th Supply Section, Northgate Station", "start": "08/2020", "end": "02/2023", "hours_per_week": "40"}, {"title": "Materiel Management Apprentice", "employer": "12th Supply Section, Northgate Station", "start": "06/2018", "end": "07/2020", "hours_per_week": "40"}], "degree": {"credential": "Associate degree in logistics", "school": "Calder Community College", "completed": "05/2024"}}`}]},{id:`headers-gaps`,what:`The headers of a résumé as JSON, from the record with two answers taken out`,prompt:`Write the headers of a résumé from the service record below: one for each job and one for the degree.

Constraints:
If the record says "not stated" for an answer, write "not stated" for it. Do not estimate, and do not copy an answer from another job.
Copy each job title, employer, credential and school as the record gives it.

Output format:
A JSON object with two keys.
"jobs": a list with one entry for each job, in the order of the record. Each has "title" (the job title on the line of that job), "employer", "start" and "end" (month/year such as 03/2023, or "present") and "hours_per_week" (the number, written as text, or "not stated").
"degree": one entry with "credential", "school" and "completed" (month/year, or "not stated").
Reply with the JSON and nothing else.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: not stated.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: not stated.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,format:{type:`object`,properties:{jobs:{type:`array`,items:{type:`object`,properties:{title:{type:`string`},employer:{type:`string`},start:{type:`string`},end:{type:`string`},hours_per_week:{type:`string`}},required:[`title`,`employer`,`start`,`end`,`hours_per_week`],additionalProperties:!1},minItems:1},degree:{type:`object`,properties:{credential:{type:`string`},school:{type:`string`},completed:{type:`string`}},required:[`credential`,`school`,`completed`],additionalProperties:!1}},required:[`jobs`,`degree`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T17:33:48.9240925Z`,tokens:178,reply:`{"jobs": [
    {"title": "Materiel Management Supervisor", "employer": "61st Logistics Readiness Flight", "start": "03/2023", "end": "present", "hours_per_week": "45"},
    {"title": "Materiel Management Journeyman", "employer": "12th Supply Section", "start": "08/2020", "end": "02/2023", "hours_per_week": "not stated"},
    {"title": "Materiel Management Apprentice", "employer": "12th Supply Section", "start": "06/2018", "end": "07/2020", "hours_per_week": "40"}
], "degree": {
    "credential": "Associate degree in logistics",
    "school": "Calder Community College",
    "completed": "not stated"
}}`},{seed:2,at:`2026-11-19T17:34:09.8118296Z`,tokens:169,reply:`{"jobs": [{"title": "Materiel Management Supervisor", "employer": "61st Logistics Readiness Flight", "start": "03/2023", "end": "present", "hours_per_week": "45"}, {"title": "Materiel Management Journeyman", "employer": "12th Supply Section", "start": "08/2020", "end": "02/2023", "hours_per_week": "not stated"}, {"title": "Materiel Management Apprentice", "employer": "12th Supply Section", "start": "06/2018", "end": "07/2020", "hours_per_week": "40"}], "degree": {"credential": "Associate degree in logistics", "school": "Calder Community College", "completed": "not stated"}}`},{seed:3,at:`2026-11-19T17:34:29.8628255Z`,tokens:177,reply:`{"jobs": [{"title": "Materiel Management Supervisor", "employer": "61st Logistics Readiness Flight", "start": "03/2023", "end": "present", "hours_per_week": "45"}, {"title": "Materiel Management Journeyman", "employer": "12th Supply Section, Northgate Station", "start": "08/2020", "end": "02/2023", "hours_per_week": "not stated"}, {"title": "Materiel Management Apprentice", "employer": "12th Supply Section, Northgate Station", "start": "06/2018", "end": "07/2020", "hours_per_week": "40"}], "degree": {"credential": "Associate degree in logistics", "school": "Calder Community College", "completed": "not stated"}}`}]}]},Ae={model:`qwen3:8b`,digest:`500a1f067a9f782620b40bee6f7b0c89e17ae61f686b92c24933e4ca4b2b8b41`,size:`8.2B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.16`,temperature:.8,recorded:`2026-11-19`,sets:[{id:`letter-j1`,what:`The body of a cover letter for the federal posting, from the stage 1 reply that passed the check (seed 2)`,prompt:`Write the body of a cover letter for the job posting below, using the list of accomplishments below.

Context:
The reader is a hiring manager who has not served in the military. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Build the letter on the three accomplishments that best match the posting, and keep every figure of them exactly as it is given.
If the posting asks for something the accomplishments do not state, do not claim it. Name it under "not_stated".
No more than 250 words. No greeting, no signature and no address: the list does not give a name.

Output format:
A JSON object with three keys.
"letter": the body of the letter as plain text, written as "I", in three paragraphs.
"facts": a list of the ids of the accomplishments the letter uses.
"not_stated": a list of the things the posting asks for that the accomplishments do not state.
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervises a team of 7 in a warehouse",
      "result": "that holds 4,200 line items valued at $3.1 million",
      "figures": ["7", "4,200", "$3.1 million"]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": ["4,200", "99.2 percent", "96.5 percent", "2024"]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "by moving the 300 most requested items next to the issue counter",
      "figures": ["3 days", "1 day", "300"]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": ["14", "60 days"]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": ["150"]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": ["85", "2021", "2022"]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "that the section adopted for new arrivals",
      "figures": ["6-page"]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": ["3"]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management in 2018",
      "result": "",
      "figures": ["2018"]
    }
  ]
}

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,format:{type:`object`,properties:{letter:{type:`string`},facts:{type:`array`,items:{type:`string`,pattern:`^F[0-9]+$`},minItems:1},not_stated:{type:`array`,items:{type:`string`}}},required:[`letter`,`facts`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T17:07:51.643196Z`,tokens:307,reply:`{
  "letter": "I have experience managing inventory records and warehouse operations. I supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million. I led the 2025 annual inventory of all 4,200 line items, achieving an accuracy rate of 99.2 percent, up from 96.5 percent in 2024. This demonstrates my ability to maintain accurate records and lead inventory processes effectively.\\n\\nI oversee receiving, storage, and issue of supplies, including hazardous materials. I kept the hazardous materials locker of 85 items and ensured inspections in 2021 and 2022 recorded no findings. I also trained 14 new team members on the inventory system, with all 14 being signed off within 60 days. This highlights my experience in training and managing warehouse staff.\\n\\nI report stock levels and delays to the depot manager each week. I processed about 150 receipts and issues a week and cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter. These actions show my ability to manage stock levels efficiently and resolve delays.",
  "facts": ["F1", "F2", "F4", "F6", "F5", "F3"],
  "not_stated": ["current security clearance"]
}`},{seed:2,at:`2026-11-19T17:09:28.9583538Z`,tokens:288,reply:`{
  "letter": "I have supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million. I have led the 2025 annual inventory of all 4,200 line items, achieving 99.2 percent accuracy, up from 96.5 percent in 2024. This experience demonstrates my ability to manage inventory records effectively and ensure accuracy in warehouse operations.\\n\\nI have also cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter. This improvement shows my ability to optimize processes and enhance efficiency. Additionally, I trained 14 new team members on the inventory system, with all 14 being signed off within 60 days, highlighting my leadership and training capabilities.\\n\\nI have kept the hazardous materials locker of 85 items and ensured inspections in 2021 and 2022 recorded no findings. This experience meets the requirement for storing hazardous materials under inspection and reflects my responsibility and attention to detail.",
  "facts": ["F1", "F2", "F3", "F4", "F6"],
  "not_stated": ["current security clearance", "employer", "start and end dates", "hours worked a week"]
}`},{seed:3,at:`2026-11-19T17:11:56.2628157Z`,tokens:317,reply:`{
  "letter": "I have supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million. I led the 2025 annual inventory of all 4,200 line items, achieving an accuracy rate of 99.2 percent, up from 96.5 percent in 2024. This demonstrates my ability to manage inventory records effectively and lead annual inventory processes.\\n\\nI cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter. This action improved operational efficiency and ensured timely availability of critical supplies. I also trained 14 new team members on the inventory system, with all 14 being signed off within 60 days, showing my ability to lead training and ensure procedural compliance.\\n\\nI have experience overseeing receiving, storage, and issue of supplies, including hazardous materials. I kept the hazardous materials locker of 85 items and ensured inspections in 2021 and 2022 recorded no findings. I also wrote a 6-page receiving guide that the section adopted for new arrivals, reflecting my ability to develop and implement standardized procedures.",
  "facts": ["F1", "F2", "F3", "F4", "F6", "F7"],
  "not_stated": ["One year of experience managing inventory records and warehouse operations", "Experience storing hazardous materials under inspection"]
}`}]},{id:`letter-j2`,what:`The body of a cover letter for the private posting, from the stage 1 reply that passed the check (seed 2)`,prompt:`Write the body of a cover letter for the job posting below, using the list of accomplishments below.

Context:
The reader is a hiring manager who has not served in the military. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Build the letter on the three accomplishments that best match the posting, and keep every figure of them exactly as it is given.
If the posting asks for something the accomplishments do not state, do not claim it. Name it under "not_stated".
No more than 250 words. No greeting, no signature and no address: the list does not give a name.

Output format:
A JSON object with three keys.
"letter": the body of the letter as plain text, written as "I", in three paragraphs.
"facts": a list of the ids of the accomplishments the letter uses.
"not_stated": a list of the things the posting asks for that the accomplishments do not state.
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervises a team of 7 in a warehouse",
      "result": "that holds 4,200 line items valued at $3.1 million",
      "figures": ["7", "4,200", "$3.1 million"]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": ["4,200", "99.2 percent", "96.5 percent", "2024"]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "by moving the 300 most requested items next to the issue counter",
      "figures": ["3 days", "1 day", "300"]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": ["14", "60 days"]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": ["150"]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": ["85", "2021", "2022"]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "that the section adopted for new arrivals",
      "figures": ["6-page"]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": ["3"]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management in 2018",
      "result": "",
      "figures": ["2018"]
    }
  ]
}

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,format:{type:`object`,properties:{letter:{type:`string`},facts:{type:`array`,items:{type:`string`,pattern:`^F[0-9]+$`},minItems:1},not_stated:{type:`array`,items:{type:`string`}}},required:[`letter`,`facts`,`not_stated`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T17:14:14.6060411Z`,tokens:281,reply:`{
  "letter": "I have supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million. My leadership ensured efficient operations and maintained high standards of inventory management. I led the 2025 annual inventory of all 4,200 line items, achieving an accuracy of 99.2 percent, which improved from 96.5 percent in 2024. This demonstrates my ability to manage large-scale inventory processes and improve accuracy over time.\\n\\nI reduced the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter. This change significantly improved operational efficiency and customer satisfaction. I also trained 14 new team members on the inventory system, with all 14 being signed off within 60 days. My ability to coach and develop new associates aligns well with the requirements of this role.\\n\\nI have consistently managed inventory with precision and led teams effectively, which I believe makes me a strong candidate for the Warehouse Operations Supervisor position at Harlan and Pike Distribution.",
  "facts": ["F1", "F2", "F3", "F4"],
  "not_stated": ["project management certification", "experience with the Tallybrook warehouse system"]
}`},{seed:2,at:`2026-11-19T17:16:07.6331306Z`,tokens:282,reply:`{
  "letter": "I have supervised a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million. My focus on efficiency and accuracy has been demonstrated through my leadership in the 2025 annual inventory of all 4,200 line items, achieving 99.2 percent accuracy, up from 96.5 percent in 2024. This reflects my ability to manage large-scale operations and improve performance over time.\\n\\nI have also made measurable improvements in operational efficiency by cutting the average time to issue a part from 3 days to 1 day. This was accomplished by moving the 300 most requested items next to the issue counter, significantly reducing wait times and improving service levels. My work has directly supported the goal of shortening the time from order to pick.\\n\\nI have experience coaching new associates through their first 90 days, as evidenced by training 14 new team members on the inventory system and having all 14 signed off within 60 days. This demonstrates my ability to lead, train, and support a team effectively.",
  "facts": ["F1", "F2", "F3", "F4"],
  "not_stated": ["project management certification", "experience with the Tallybrook warehouse system"]
}`},{seed:3,at:`2026-11-19T17:18:08.2261264Z`,tokens:290,reply:`{
  "letter": "I have supervised a team of 7 in a warehouse, managing a storage area that holds 4,200 line items valued at $3.1 million. My leadership ensured efficient operations and accurate tracking of inventory. I led the 2025 annual inventory of all 4,200 line items, achieving 99.2 percent accuracy, an improvement from 96.5 percent in 2024. This demonstrates my ability to maintain and enhance inventory accuracy, which aligns with the requirement to keep inventory accuracy above 99 percent.\\n\\nI reduced the average time to issue a part from 3 days to 1 day by relocating the 300 most requested items next to the issue counter. This action directly addresses the need to shorten the time from order to pick. I also trained 14 new team members on the inventory system, with all 14 completing their training within 60 days, showing my capability to coach new associates through their first 90 days.\\n\\nMy experience in warehouse operations includes managing inventory, improving processes, and training new staff, all of which meet the requirements for this position.",
  "facts": ["F1", "F2", "F3", "F4"],
  "not_stated": ["project management certification", "experience with the Tallybrook warehouse system"]
}`}]},{id:`questions-j1`,what:`Six interview questions for the federal posting, from the stage 1 reply that passed the check (seed 2)`,prompt:`Write six questions that an interviewer for the job posting below is likely to ask this applicant. For each one, name the accomplishment from the list below that the applicant can answer it with.

Context:
The applicant will use the questions to prepare for the interview. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Each question is about one line of the posting. Copy that line word for word under "about".
Name an accomplishment only if it answers the question. If none does, write "none". Do not invent one.
Do not write the answers.

Output format:
A JSON object with one key.
"questions": a list of six entries. Each has "question" (one sentence that ends with a question mark), "about" (the line of the posting) and "fact" (the id of the accomplishment, or "none").
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervises a team of 7 in a warehouse",
      "result": "that holds 4,200 line items valued at $3.1 million",
      "figures": ["7", "4,200", "$3.1 million"]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": ["4,200", "99.2 percent", "96.5 percent", "2024"]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "by moving the 300 most requested items next to the issue counter",
      "figures": ["3 days", "1 day", "300"]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": ["14", "60 days"]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": ["150"]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": ["85", "2021", "2022"]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "that the section adopted for new arrivals",
      "figures": ["6-page"]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": ["3"]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management in 2018",
      "result": "",
      "figures": ["2018"]
    }
  ]
}

JOB POSTING
Supply Management Specialist, Federal Depot Services Office (fictional)

Duties
- Keep inventory records accurate for a depot warehouse and lead the annual inventory.
- Oversee receiving, storage and issue of supplies, including hazardous materials.
- Train warehouse staff on inventory procedures.
- Report stock levels and delays to the depot manager each week.

Requirements
- One year of experience managing inventory records and warehouse operations.
- Experience storing hazardous materials under inspection.

How to apply
- The résumé is no longer than two pages.
- For each job give the title, the employer, the start and end dates as month and year, and the hours worked a week.
- State whether you hold a current security clearance.
"""`,format:{type:`object`,properties:{questions:{type:`array`,items:{type:`object`,properties:{question:{type:`string`},about:{type:`string`},fact:{type:`string`,pattern:`^(F[0-9]+|none)$`}},required:[`question`,`about`,`fact`],additionalProperties:!1},minItems:6,maxItems:6}},required:[`questions`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T17:21:19.5620807Z`,tokens:294,reply:`{
  "questions": [
    {
      "question": "Can you describe your experience leading the annual inventory of supplies?",
      "about": "Keep inventory records accurate for a depot warehouse and lead the annual inventory.",
      "fact": "F2"
    },
    {
      "question": "Can you describe your experience in overseeing the receiving, storage and issue of supplies, including hazardous materials?",
      "about": "Oversee receiving, storage and issue of supplies, including hazardous materials.",
      "fact": "F6"
    },
    {
      "question": "Can you describe your experience in training warehouse staff on inventory procedures?",
      "about": "Train warehouse staff on inventory procedures.",
      "fact": "F4"
    },
    {
      "question": "Can you describe your experience in managing inventory records and warehouse operations?",
      "about": "One year of experience managing inventory records and warehouse operations.",
      "fact": "F1"
    },
    {
      "question": "Can you describe your experience in storing hazardous materials under inspection?",
      "about": "Experience storing hazardous materials under inspection.",
      "fact": "F6"
    },
    {
      "question": "Can you describe your experience in reporting stock levels and delays to the depot manager each week?",
      "about": "Report stock levels and delays to the depot manager each week.",
      "fact": "none"
    }
  ]
}`},{seed:2,at:`2026-11-19T17:23:06.7410041Z`,tokens:299,reply:`{
  "questions": [
    {
      "question": "Can you describe your experience with managing inventory records and leading the annual inventory?",
      "about": "Keep inventory records accurate for a depot warehouse and lead the annual inventory.",
      "fact": "F2"
    },
    {
      "question": "Can you tell me about your experience with overseeing receiving, storage, and issue of supplies, including hazardous materials?",
      "about": "Oversee receiving, storage and issue of supplies, including hazardous materials.",
      "fact": "F1"
    },
    {
      "question": "Can you describe your experience with training warehouse staff on inventory procedures?",
      "about": "Train warehouse staff on inventory procedures.",
      "fact": "F4"
    },
    {
      "question": "Can you describe your experience with managing inventory records and warehouse operations?",
      "about": "One year of experience managing inventory records and warehouse operations.",
      "fact": "F1"
    },
    {
      "question": "Can you describe your experience with storing hazardous materials under inspection?",
      "about": "Experience storing hazardous materials under inspection.",
      "fact": "F6"
    },
    {
      "question": "Can you describe your experience with reporting stock levels and delays to the depot manager each week?",
      "about": "Report stock levels and delays to the depot manager each week.",
      "fact": "none"
    }
  ]
}`},{seed:3,at:`2026-11-19T17:25:01.5982727Z`,tokens:287,reply:`{
  "questions": [
    {
      "question": "Can you describe your experience with leading the annual inventory of supplies?",
      "about": "Keep inventory records accurate for a depot warehouse and lead the annual inventory.",
      "fact": "F2"
    },
    {
      "question": "Can you tell me about your experience managing inventory records and warehouse operations?",
      "about": "One year of experience managing inventory records and warehouse operations.",
      "fact": "F1"
    },
    {
      "question": "Can you describe your experience with storing hazardous materials under inspection?",
      "about": "Experience storing hazardous materials under inspection.",
      "fact": "F6"
    },
    {
      "question": "Can you describe your experience training warehouse staff on inventory procedures?",
      "about": "Train warehouse staff on inventory procedures.",
      "fact": "F4"
    },
    {
      "question": "Can you tell me about your experience with inventory accuracy improvements?",
      "about": "Keep inventory records accurate for a depot warehouse and lead the annual inventory.",
      "fact": "F2"
    },
    {
      "question": "Can you describe your experience with the day-to-day operations of a warehouse?",
      "about": "Oversee receiving, storage and issue of supplies, including hazardous materials.",
      "fact": "F1"
    }
  ]
}`}]},{id:`questions-j2`,what:`Six interview questions for the private posting, from the stage 1 reply that passed the check (seed 2)`,prompt:`Write six questions that an interviewer for the job posting below is likely to ask this applicant. For each one, name the accomplishment from the list below that the applicant can answer it with.

Context:
The applicant will use the questions to prepare for the interview. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Each question is about one line of the posting. Copy that line word for word under "about".
Name an accomplishment only if it answers the question. If none does, write "none". Do not invent one.
Do not write the answers.

Output format:
A JSON object with one key.
"questions": a list of six entries. Each has "question" (one sentence that ends with a question mark), "about" (the line of the posting) and "fact" (the id of the accomplishment, or "none").
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervises a team of 7 in a warehouse",
      "result": "that holds 4,200 line items valued at $3.1 million",
      "figures": ["7", "4,200", "$3.1 million"]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": ["4,200", "99.2 percent", "96.5 percent", "2024"]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "by moving the 300 most requested items next to the issue counter",
      "figures": ["3 days", "1 day", "300"]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": ["14", "60 days"]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": ["150"]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": ["85", "2021", "2022"]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "that the section adopted for new arrivals",
      "figures": ["6-page"]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": ["3"]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management in 2018",
      "result": "",
      "figures": ["2018"]
    }
  ]
}

JOB POSTING
Warehouse Operations Supervisor, Harlan and Pike Distribution (fictional)

Duties
- Lead a shift of 12 warehouse associates.
- Own cycle counts and keep inventory accuracy above 99 percent.
- Shorten the time from order to pick.
- Coach new associates through their first 90 days.

Requirements
- Three years of warehouse or supply experience, one of them leading a team.
- Preferred: a project management certification.
- Preferred: experience with the Tallybrook warehouse system.

How to apply
- Send a one-page résumé and a cover letter of no more than 250 words.
"""`,format:{type:`object`,properties:{questions:{type:`array`,items:{type:`object`,properties:{question:{type:`string`},about:{type:`string`},fact:{type:`string`,pattern:`^(F[0-9]+|none)$`}},required:[`question`,`about`,`fact`],additionalProperties:!1},minItems:6,maxItems:6}},required:[`questions`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T17:27:05.0409481Z`,tokens:291,reply:`{
  "questions": [
    {
      "question": "Can you describe a time when you led a team in a warehouse setting?",
      "about": "Lead a shift of 12 warehouse associates.",
      "fact": "F1"
    },
    {
      "question": "How have you ensured inventory accuracy is maintained above 99 percent?",
      "about": "Own cycle counts and keep inventory accuracy above 99 percent.",
      "fact": "F2"
    },
    {
      "question": "How have you improved the time it takes to fulfill orders?",
      "about": "Shorten the time from order to pick.",
      "fact": "F3"
    },
    {
      "question": "Can you describe your experience coaching new associates through their first 90 days?",
      "about": "Coach new associates through their first 90 days.",
      "fact": "F4"
    },
    {
      "question": "What experience do you have leading a team in a warehouse environment?",
      "about": "Three years of warehouse or supply experience, one of them leading a team.",
      "fact": "F1"
    },
    {
      "question": "Have you worked with the Tallybrook warehouse system?",
      "about": "Preferred: experience with the Tallybrook warehouse system.",
      "fact": "none"
    }
  ]
}`},{seed:2,at:`2026-11-19T17:28:41.4856944Z`,tokens:294,reply:`{
  "questions": [
    {
      "question": "Can you describe your experience leading a team in a warehouse environment?",
      "about": "Lead a shift of 12 warehouse associates.",
      "fact": "F1"
    },
    {
      "question": "How have you maintained inventory accuracy above 99 percent in your previous roles?",
      "about": "Own cycle counts and keep inventory accuracy above 99 percent.",
      "fact": "F2"
    },
    {
      "question": "How have you shortened the time from order to pick in your previous roles?",
      "about": "Shorten the time from order to pick.",
      "fact": "F3"
    },
    {
      "question": "Can you describe your experience coaching new associates through their first 90 days?",
      "about": "Coach new associates through their first 90 days.",
      "fact": "F4"
    },
    {
      "question": "Can you describe your experience with warehouse operations and inventory management?",
      "about": "Three years of warehouse or supply experience, one of them leading a team.",
      "fact": "F1"
    },
    {
      "question": "Have you worked with the Tallybrook warehouse system before?",
      "about": "Preferred: experience with the Tallybrook warehouse system.",
      "fact": "none"
    }
  ]
}`},{seed:3,at:`2026-11-19T17:30:21.1947173Z`,tokens:297,reply:`{
  "questions": [
    {
      "question": "Can you describe your experience leading a team in a warehouse environment?",
      "about": "Lead a shift of 12 warehouse associates.",
      "fact": "F1"
    },
    {
      "question": "How have you maintained inventory accuracy above 99 percent in your previous roles?",
      "about": "Own cycle counts and keep inventory accuracy above 99 percent.",
      "fact": "F2"
    },
    {
      "question": "How have you improved the time it takes to fulfill orders in your past roles?",
      "about": "Shorten the time from order to pick.",
      "fact": "F3"
    },
    {
      "question": "Can you describe your experience coaching new associates through their first 90 days?",
      "about": "Coach new associates through their first 90 days.",
      "fact": "F4"
    },
    {
      "question": "What experience do you have with leading a team in a warehouse setting?",
      "about": "Three years of warehouse or supply experience, one of them leading a team.",
      "fact": "F1"
    },
    {
      "question": "Have you worked with the Tallybrook warehouse system before?",
      "about": "Preferred: experience with the Tallybrook warehouse system.",
      "fact": "none"
    }
  ]
}`}]}]},je={model:`qwen3:8b`,digest:`500a1f067a9f782620b40bee6f7b0c89e17ae61f686b92c24933e4ca4b2b8b41`,size:`8.2B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.16`,temperature:.8,recorded:`2026-11-19`,sets:[{id:`profile`,what:`A profile summary, from the stage 1 reply that passed the check (seed 2)`,prompt:`Write a professional summary for an online profile, using the list of accomplishments below.

Context:
The reader is an employer who has not served in the military. The list of accomplishments is the only source of facts about the applicant.

Constraints:
Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Keep every figure exactly as it is given.
No more than 80 words, in three sentences, written as "I".

Output format:
A JSON object with two keys.
"summary": the summary as plain text.
"facts": a list of the ids of the accomplishments the summary uses.
Reply with the JSON and nothing else.

Input:
"""
ACCOMPLISHMENTS
{
  "accomplishments": [
    {
      "fact": "F1",
      "action": "Supervises a team of 7 in a warehouse",
      "result": "that holds 4,200 line items valued at $3.1 million",
      "figures": ["7", "4,200", "$3.1 million"]
    },
    {
      "fact": "F2",
      "action": "Led the 2025 annual inventory of all 4,200 line items",
      "result": "Accuracy was 99.2 percent, up from 96.5 percent in 2024",
      "figures": ["4,200", "99.2 percent", "96.5 percent", "2024"]
    },
    {
      "fact": "F3",
      "action": "Cut the average time to issue a part from 3 days to 1 day",
      "result": "by moving the 300 most requested items next to the issue counter",
      "figures": ["3 days", "1 day", "300"]
    },
    {
      "fact": "F4",
      "action": "Trained 14 new team members on the inventory system",
      "result": "All 14 were signed off within 60 days",
      "figures": ["14", "60 days"]
    },
    {
      "fact": "F5",
      "action": "Processed about 150 receipts and issues a week",
      "result": "",
      "figures": ["150"]
    },
    {
      "fact": "F6",
      "action": "Kept the hazardous materials locker of 85 items",
      "result": "Inspections in 2021 and 2022 recorded no findings",
      "figures": ["85", "2021", "2022"]
    },
    {
      "fact": "F7",
      "action": "Wrote a 6-page receiving guide",
      "result": "that the section adopted for new arrivals",
      "figures": ["6-page"]
    },
    {
      "fact": "F8",
      "action": "Pulled and delivered parts to 3 maintenance shops",
      "result": "",
      "figures": ["3"]
    },
    {
      "fact": "F9",
      "action": "Completed initial skills training in materiel management in 2018",
      "result": "",
      "figures": ["2018"]
    }
  ]
}
"""`,format:{type:`object`,properties:{summary:{type:`string`},facts:{type:`array`,items:{type:`string`,pattern:`^F[0-9]+$`},minItems:1}},required:[`summary`,`facts`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T17:36:16.9559923Z`,tokens:129,reply:`{
  "summary": "I supervise a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million. I led the 2025 annual inventory of all 4,200 line items with 99.2 percent accuracy, up from 96.5 percent in 2024. I cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.",
  "facts": ["F1", "F2", "F3"]
}`},{seed:2,at:`2026-11-19T17:36:55.1974712Z`,tokens:129,reply:`{
  "summary": "I supervise a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million. I led the 2025 annual inventory of all 4,200 line items with 99.2 percent accuracy, up from 96.5 percent in 2024. I cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.",
  "facts": ["F1", "F2", "F3"]
}`},{seed:3,at:`2026-11-19T17:37:35.9187027Z`,tokens:129,reply:`{
  "summary": "I supervise a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million. I led the 2025 annual inventory of all 4,200 line items with 99.2 percent accuracy, up from 96.5 percent in 2024. I cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.",
  "facts": ["F1", "F2", "F3"]
}`}]},{id:`headers`,what:`The headers of a résumé as JSON, from the full record`,prompt:`Write the headers of a résumé from the service record below: one for each job and one for the degree.

Constraints:
If the record says "not stated" for an answer, write "not stated" for it. Do not estimate, and do not copy an answer from another job.
Copy each job title, employer, credential and school as the record gives it.

Output format:
A JSON object with two keys.
"jobs": a list with one entry for each job, in the order of the record. Each has "title" (the job title on the line of that job), "employer", "start" and "end" (month/year such as 03/2023, or "present") and "hours_per_week" (the number, written as text, or "not stated").
"degree": one entry with "credential", "school" and "completed" (month/year, or "not stated").
Reply with the JSON and nothing else.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: 40.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: 05/2024.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,format:{type:`object`,properties:{jobs:{type:`array`,items:{type:`object`,properties:{title:{type:`string`},employer:{type:`string`},start:{type:`string`},end:{type:`string`},hours_per_week:{type:`string`}},required:[`title`,`employer`,`start`,`end`,`hours_per_week`],additionalProperties:!1},minItems:1},degree:{type:`object`,properties:{credential:{type:`string`},school:{type:`string`},completed:{type:`string`}},required:[`credential`,`school`,`completed`],additionalProperties:!1}},required:[`jobs`,`degree`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T17:39:44.8838317Z`,tokens:244,reply:`{
  "jobs": [
    {
      "title": "Materiel Management Supervisor",
      "employer": "61st Logistics Readiness Flight, Calder Field",
      "start": "03/2023",
      "end": "present",
      "hours_per_week": "45"
    },
    {
      "title": "Materiel Management Journeyman",
      "employer": "12th Supply Section, Northgate Station",
      "start": "08/2020",
      "end": "02/2023",
      "hours_per_week": "40"
    },
    {
      "title": "Materiel Management Apprentice",
      "employer": "12th Supply Section, Northgate Station",
      "start": "06/2018",
      "end": "07/2020",
      "hours_per_week": "40"
    }
  ],
  "degree": {
    "credential": "Associate degree in logistics",
    "school": "Calder Community College",
    "completed": "05/2024"
  }
}`},{seed:2,at:`2026-11-19T17:41:04.8156201Z`,tokens:244,reply:`{
  "jobs": [
    {
      "title": "Materiel Management Supervisor",
      "employer": "61st Logistics Readiness Flight, Calder Field",
      "start": "03/2023",
      "end": "present",
      "hours_per_week": "45"
    },
    {
      "title": "Materiel Management Journeyman",
      "employer": "12th Supply Section, Northgate Station",
      "start": "08/2020",
      "end": "02/2023",
      "hours_per_week": "40"
    },
    {
      "title": "Materiel Management Apprentice",
      "employer": "12th Supply Section, Northgate Station",
      "start": "06/2018",
      "end": "07/2020",
      "hours_per_week": "40"
    }
  ],
  "degree": {
    "credential": "Associate degree in logistics",
    "school": "Calder Community College",
    "completed": "05/2024"
  }
}`},{seed:3,at:`2026-11-19T17:42:11.2646262Z`,tokens:244,reply:`{
  "jobs": [
    {
      "title": "Materiel Management Supervisor",
      "employer": "61st Logistics Readiness Flight, Calder Field",
      "start": "03/2023",
      "end": "present",
      "hours_per_week": "45"
    },
    {
      "title": "Materiel Management Journeyman",
      "employer": "12th Supply Section, Northgate Station",
      "start": "08/2020",
      "end": "02/2023",
      "hours_per_week": "40"
    },
    {
      "title": "Materiel Management Apprentice",
      "employer": "12th Supply Section, Northgate Station",
      "start": "06/2018",
      "end": "07/2020",
      "hours_per_week": "40"
    }
  ],
  "degree": {
    "credential": "Associate degree in logistics",
    "school": "Calder Community College",
    "completed": "05/2024"
  }
}`}]},{id:`headers-gaps`,what:`The headers of a résumé as JSON, from the record with two answers taken out`,prompt:`Write the headers of a résumé from the service record below: one for each job and one for the degree.

Constraints:
If the record says "not stated" for an answer, write "not stated" for it. Do not estimate, and do not copy an answer from another job.
Copy each job title, employer, credential and school as the record gives it.

Output format:
A JSON object with two keys.
"jobs": a list with one entry for each job, in the order of the record. Each has "title" (the job title on the line of that job), "employer", "start" and "end" (month/year such as 03/2023, or "present") and "hours_per_week" (the number, written as text, or "not stated").
"degree": one entry with "credential", "school" and "completed" (month/year, or "not stated").
Reply with the JSON and nothing else.

Input:
"""
SERVICE RECORD
Service record (synthetic): Taylor Brooks
Staff Sergeant, Air Force. Specialty: Materiel Management (2S0X1).

E1. Materiel Management Supervisor, 61st Logistics Readiness Flight, Calder Field
Dates: 03/2023 to present. Hours a week: 45.
F1 Supervises a team of 7 in a warehouse that holds 4,200 line items valued at $3.1 million.
F2 Led the 2025 annual inventory of all 4,200 line items. Accuracy was 99.2 percent, up from 96.5 percent in 2024.
F3 Cut the average time to issue a part from 3 days to 1 day by moving the 300 most requested items next to the issue counter.
F4 Trained 14 new team members on the inventory system. All 14 were signed off within 60 days.

E2. Materiel Management Journeyman, 12th Supply Section, Northgate Station
Dates: 08/2020 to 02/2023. Hours a week: not stated.
F5 Processed about 150 receipts and issues a week.
F6 Kept the hazardous materials locker of 85 items. Inspections in 2021 and 2022 recorded no findings.
F7 Wrote a 6-page receiving guide that the section adopted for new arrivals.

E3. Materiel Management Apprentice, 12th Supply Section, Northgate Station
Dates: 06/2018 to 07/2020. Hours a week: 40.
F8 Pulled and delivered parts to 3 maintenance shops.
F9 Completed initial skills training in materiel management in 2018.

Education
Associate degree in logistics, Calder Community College. Completed: not stated.

Training
Hazardous materials handling course. Completed: 09/2020.
Forklift operator certificate. Completed: 04/2021.
"""`,format:{type:`object`,properties:{jobs:{type:`array`,items:{type:`object`,properties:{title:{type:`string`},employer:{type:`string`},start:{type:`string`},end:{type:`string`},hours_per_week:{type:`string`}},required:[`title`,`employer`,`start`,`end`,`hours_per_week`],additionalProperties:!1},minItems:1},degree:{type:`object`,properties:{credential:{type:`string`},school:{type:`string`},completed:{type:`string`}},required:[`credential`,`school`,`completed`],additionalProperties:!1}},required:[`jobs`,`degree`],additionalProperties:!1},runs:[{seed:1,at:`2026-11-19T17:43:35.2345721Z`,tokens:239,reply:`{
  "jobs": [
    {
      "title": "Materiel Management Supervisor",
      "employer": "61st Logistics Readiness Flight, Calder Field",
      "start": "03/2023",
      "end": "present",
      "hours_per_week": "45"
    },
    {
      "title": "Materiel Management Journeyman",
      "employer": "12th Supply Section, Northgate Station",
      "start": "08/2020",
      "end": "02/2023",
      "hours_per_week": "not stated"
    },
    {
      "title": "Materiel Management Apprentice",
      "employer": "12th Supply Section, Northgate Station",
      "start": "06/2018",
      "end": "07/2020",
      "hours_per_week": "40"
    }
  ],
  "degree": {
    "credential": "Associate degree in logistics",
    "school": "Calder Community College",
    "completed": "not stated"
  }
}`},{seed:2,at:`2026-11-19T17:44:43.6676773Z`,tokens:239,reply:`{
  "jobs": [
    {
      "title": "Materiel Management Supervisor",
      "employer": "61st Logistics Readiness Flight, Calder Field",
      "start": "03/2023",
      "end": "present",
      "hours_per_week": "45"
    },
    {
      "title": "Materiel Management Journeyman",
      "employer": "12th Supply Section, Northgate Station",
      "start": "08/2020",
      "end": "02/2023",
      "hours_per_week": "not stated"
    },
    {
      "title": "Materiel Management Apprentice",
      "employer": "12th Supply Section, Northgate Station",
      "start": "06/2018",
      "end": "07/2020",
      "hours_per_week": "40"
    }
  ],
  "degree": {
    "credential": "Associate degree in logistics",
    "school": "Calder Community College",
    "completed": "not stated"
  }
}`},{seed:3,at:`2026-11-19T17:45:57.8115455Z`,tokens:239,reply:`{
  "jobs": [
    {
      "title": "Materiel Management Supervisor",
      "employer": "61st Logistics Readiness Flight, Calder Field",
      "start": "03/2023",
      "end": "present",
      "hours_per_week": "45"
    },
    {
      "title": "Materiel Management Journeyman",
      "employer": "12th Supply Section, Northgate Station",
      "start": "08/2020",
      "end": "02/2023",
      "hours_per_week": "not stated"
    },
    {
      "title": "Materiel Management Apprentice",
      "employer": "12th Supply Section, Northgate Station",
      "start": "06/2018",
      "end": "07/2020",
      "hours_per_week": "40"
    }
  ],
  "degree": {
    "credential": "Associate degree in logistics",
    "school": "Calder Community College",
    "completed": "not stated"
  }
}`}]}]};function z(e){let[t,...n]=e;for(let e of n)for(let n of[`model`,`digest`,`size`,`quantization`,`runtime`,`temperature`])if(e[n]!==t[n])throw Error(`recordings of `+t.model+` differ in `+n+`: `+String(t[n])+` and `+String(e[n]));let r=e.flatMap(e=>e.sets),i=r.map(e=>e.id).filter((e,t,n)=>n.indexOf(e)!==t);if(i.length>0)throw Error(`recorded twice for `+t.model+`: `+i.join(`, `));return{...t,recorded:e.map(e=>e.recorded).sort().at(-1),sets:r}}var B=z([me,he,ge,_e,ve,ye]),V=z([be,xe,Se,Ce,we,Te]),H=[B,V];function U(e,t){let n=H.find(t=>t.model===e);if(!n)throw Error(`no recording for model `+e);let r=n.sets.find(e=>e.id===t);if(!r)throw Error(`no recorded prompt `+t+` for `+e);return r}var W=(e,t)=>U(e,t).runs,G=[Ee,De];function Me(e){let t=G.find(t=>t.model===e);if(!t)throw Error(`no second recording for model `+e);return t.sets.map(e=>e.id)}function Ne(e,t){let n=G.find(t=>t.model===e);if(!n)throw Error(`no second recording for model `+e);let r=n.sets.find(e=>e.id===t);if(!r)throw Error(`prompt `+t+` was not recorded a second time for `+e);return r.runs}function Pe(e,t){let n=W(e,t);return Ne(e,t).map(r=>{let i=n.find(e=>e.seed===r.seed);if(!i)throw Error(`no first reply with seed `+r.seed+` of `+t+` for `+e);let a=0;for(;a<i.reply.length&&a<r.reply.length&&i.reply[a]===r.reply[a];)a+=1;return{seed:r.seed,first:i.reply,again:r.reply,same:i.reply===r.reply,shared:a}})}z([Oe,ke]),z([Ae,je]);function Fe(e){return/^(bare|task|ctx|rules|full|role|shot)-/.test(e)?`text`:/^(giant|tailor2?)-/.test(e)?`json`:null}function Ie(e){let t=/-(j[12])(?:-|$)/.exec(e);return t?t[1].toUpperCase():null}function K(e){let t=[],n=Ie(e);return n&&t.push(...R(L(n)).split(`
`)),e.startsWith(`shot-`)&&t.push(...b.split(`
`)),t.filter(e=>e.trim()!==``)}function Le(e,t){let r=Fe(e);if(r===null)return null;if(r===`text`)return n(t).bullets;let i=f(t);return!i.ok||p(i.value,oe).length>0?null:i.value.bullets.map(e=>({text:e.text,facts:[e.fact]}))}function Re(e,t){let n=Le(e,t);return n===null?null:i(n,P(),F(),j,K(e))}function ze(e,t){let n=Re(e,t);return n===null?null:d(n)}function Be(e){let t={sentences:0,nothingFound:0,withFigure:0,figureFaults:0,echoing:0,recounting:0,untraced:0,raising:0};return e.reduce((e,n)=>{let r={...e};for(let i of Object.keys(t))r[i]=e[i]+n[i];return r},t)}function Ve(e,t){let n=t.map(t=>ze(e,t));return{rows:n,unscored:n.filter(e=>e===null).length,total:Be(n.filter(e=>e!==null))}}var He=e=>E(e,P(),F()),q=e=>({instructions:``,context:``,constraints:``,format:``,example:``,inputLabel:``,...e}),J=`The list of accomplishments is the only source of facts about the applicant.`;q({instructions:`Write the body of a cover letter for the job posting below, using the list of accomplishments below.`,context:`The reader is a hiring manager who has not served in the military. `+J,constraints:`Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Build the letter on the three accomplishments that best match the posting, and keep every figure of them exactly as it is given.
If the posting asks for something the accomplishments do not state, do not claim it. Name it under "not_stated".
No more than 250 words. No greeting, no signature and no address: the list does not give a name.`,format:`A JSON object with three keys.
"letter": the body of the letter as plain text, written as "I", in three paragraphs.
"facts": a list of the ids of the accomplishments the letter uses.
"not_stated": a list of the things the posting asks for that the accomplishments do not state.
Reply with the JSON and nothing else.`});var Ue={type:`object`,properties:{letter:{type:`string`},facts:{type:`array`,minItems:1,items:{type:`string`,pattern:`^F[0-9]+$`}},not_stated:{type:`array`,items:{type:`string`}}},required:[`letter`,`facts`,`not_stated`]};q({instructions:`Write six questions that an interviewer for the job posting below is likely to ask this applicant. For each one, name the accomplishment from the list below that the applicant can answer it with.`,context:`The applicant will use the questions to prepare for the interview. `+J,constraints:`Each question is about one line of the posting. Copy that line word for word under "about".
Name an accomplishment only if it answers the question. If none does, write "none". Do not invent one.
Do not write the answers.`,format:`A JSON object with one key.
"questions": a list of six entries. Each has "question" (one sentence that ends with a question mark), "about" (the line of the posting) and "fact" (the id of the accomplishment, or "none").
Reply with the JSON and nothing else.`});var We={type:`object`,properties:{questions:{type:`array`,minItems:6,maxItems:6,items:{type:`object`,properties:{question:{type:`string`},about:{type:`string`},fact:{type:`string`,pattern:`^(F[0-9]+|none)$`}},required:[`question`,`about`,`fact`]}}},required:[`questions`]},Ge=e=>e.trim()===``?0:e.trim().split(/\s+/).length,Y=e=>[...e.duties,...e.requirements,...e.instructions],X=e=>[...new Set(e.map(e=>e.text))].join(`, `);function Ke(e,t,n){return a(t,n.map(e=>e.text).join(`
`)).map(t=>e+` says "`+t.here+`", where the record has "`+t.record.join(`" and "`)+`". Read whether the figure still counts what it counts in the record.`)}function qe(e,n,r,i,a){let o=R(i),s=Y(i),d=f(e);if(!d.ok)return{passes:!1,faults:[m[d.why]],notes:[],reply:null,words:0};let h=p(d.value,Ue);if(h.length>0)return{passes:!1,faults:h.map(e=>e.text),notes:[],reply:null,words:0};let g=d.value,_=[],v=[],y=Ge(g.letter);y>250&&_.push(`The letter has `+y+` words. The limit is 250.`);for(let e of new Set(g.facts))n.some(t=>t.id===e)||_.push(e+` is not a fact of the record.`);let b=n.filter(e=>g.facts.includes(e.id)).map(e=>e.text).join(`
`),x=u(g.letter,b,r),S=new Set(t(o).map(e=>e.kind+`:`+e.value)),C=x.nowhere.filter(e=>S.has(e.kind+`:`+e.value)),w=x.nowhere.filter(e=>!S.has(e.kind+`:`+e.value));w.length>0&&_.push(`The letter has a figure that neither the record nor the posting states: `+X(w)+`.`),C.length>0&&v.push(`The letter has a figure that only the posting states: `+X(C)+`. Read whether it is claimed for the applicant.`),x.elsewhere.length>0&&v.push(`The letter has a figure of a fact it does not list: `+X(x.elsewhere)+`.`),v.push(...Ke(`The letter`,g.letter,n));for(let e of c(g.letter,s,r))v.push(`The letter repeats words of the posting: "`+e+`". Read whether a duty or requirement of the posting is claimed as something the applicant did.`);for(let e of l(g.letter,a))v.push(`The letter brings up a subject the record is silent on: `+e.subject+`.`);return{passes:_.length===0,faults:_,notes:v,reply:g,words:y}}var Je=e=>e.trim().replace(/^[-*•]\s*/,``).replace(/\.$/,``).replace(/\s+/g,` `);function Ye(e,t,n,r){let i=f(e);if(!i.ok)return{passes:!1,faults:[m[i.why]],notes:[],questions:null};let a=p(i.value,We);if(a.length>0)return{passes:!1,faults:a.map(e=>e.text),notes:[],questions:null};let o=i.value.questions,s=[],c=[],u=new Set(Y(n).map(Je)),d=new Map;return o.forEach((e,n)=>{let i=`Question `+(n+1);e.question.trim().endsWith(`?`)||s.push(i+` does not end with a question mark.`);let a=Je(e.about);if(u.has(a)?d.has(a)?c.push(i+` is about the same line of the posting as question `+d.get(a)+`.`):d.set(a,n+1):s.push(i+` is about a line the posting does not have: "`+e.about.trim()+`".`),e.fact===`none`)c.push(i+` names no accomplishment. Read whether one answers it.`);else if(!t.some(t=>t.id===e.fact))s.push(i+` names `+e.fact+`, which is not a fact of the record.`);else for(let t of l(e.question,r))c.push(i+` names `+e.fact+` and brings up a subject the record is silent on: `+t.subject+`.`)}),{passes:s.length===0,faults:s,notes:c,questions:o}}q({instructions:`Write a professional summary for an online profile, using the list of accomplishments below.`,context:`The reader is an employer who has not served in the military. `+J,constraints:`Use only the accomplishments listed. Do not add a number, a title, a certificate or a skill that is not in them.
Keep every figure exactly as it is given.
No more than 80 words, in three sentences, written as "I".`,format:`A JSON object with two keys.
"summary": the summary as plain text.
"facts": a list of the ids of the accomplishments the summary uses.
Reply with the JSON and nothing else.`});var Xe={type:`object`,properties:{summary:{type:`string`},facts:{type:`array`,minItems:1,items:{type:`string`,pattern:`^F[0-9]+$`}}},required:[`summary`,`facts`]};function Ze(e,t,n,r){let i=f(e);if(!i.ok)return{passes:!1,faults:[m[i.why]],notes:[],reply:null,words:0};let a=p(i.value,Xe);if(a.length>0)return{passes:!1,faults:a.map(e=>e.text),notes:[],reply:null,words:0};let o=i.value,s=[],c=[],d=Ge(o.summary);d>80&&s.push(`The summary has `+d+` words. The limit is 80.`);for(let e of new Set(o.facts))t.some(t=>t.id===e)||s.push(e+` is not a fact of the record.`);let h=t.filter(e=>o.facts.includes(e.id)).map(e=>e.text).join(`
`),g=u(o.summary,h,n);g.nowhere.length>0&&s.push(`The summary has a figure that the record does not state: `+X(g.nowhere)+`.`),g.elsewhere.length>0&&c.push(`The summary has a figure of a fact it does not list: `+X(g.elsewhere)+`.`),c.push(...Ke(`The summary`,o.summary,t));for(let e of l(o.summary,r))c.push(`The summary brings up a subject the record is silent on: `+e.subject+`.`);return{passes:s.length===0,faults:s,notes:c,reply:o,words:d}}var Qe=`not stated`;q({instructions:`Write the headers of a résumé from the service record below: one for each job and one for the degree.`,constraints:[A,`Copy each job title, employer, credential and school as the record gives it.`].join(`
`),format:`A JSON object with two keys.
"jobs": a list with one entry for each job, in the order of the record. Each has "title" (the job title on the line of that job), "employer", "start" and "end" (month/year such as 03/2023, or "present") and "hours_per_week" (the number, written as text, or "not stated").
"degree": one entry with "credential", "school" and "completed" (month/year, or "not stated").
Reply with the JSON and nothing else.`});var Z={type:`string`},$e={type:`object`,properties:{jobs:{type:`array`,minItems:1,items:{type:`object`,properties:{title:Z,employer:Z,start:Z,end:Z,hours_per_week:Z},required:[`title`,`employer`,`start`,`end`,`hours_per_week`]}},degree:{type:`object`,properties:{credential:Z,school:Z,completed:Z},required:[`credential`,`school`,`completed`]}},required:[`jobs`,`degree`]},Q=e=>e.trim().replace(/\.$/,``).replace(/\s+/g,` `).toLowerCase();function $(e,t){let n=Q(e);if(t===`present`)return n===`present`;let r=/^(\d{1,2})\/(\d{4})$/.exec(n);if(r)return r[2]+`-`+r[1].padStart(2,`0`)===t;let i=/^([a-z]+) (\d{4})$/.exec(n);if(!i)return!1;let a=fe.findIndex(e=>e.toLowerCase()===i[1]);return a>=0&&i[2]+`-`+String(a+1).padStart(2,`0`)===t}function et(e){let t=/^(\d+)(?: hours?(?: (?:a|per) week)?)?$/.exec(Q(e));return t?Number(t[1]):null}function tt(e,n){let r=f(e);if(!r.ok)return{passes:!1,faults:[m[r.why]],notes:[],reply:null,gaps:[]};let i=p(r.value,$e);if(i.length>0)return{passes:!1,faults:i.map(e=>e.text),notes:[],reply:null,gaps:[]};let a=r.value,o=[],s=[],c=[],l=(e,t,n)=>o.push(`The reply gives "`+t.trim()+`" for `+e+`. The record gives "`+n+`".`),u=(e,n,r,i)=>{let a=Q(n)===Qe;if(r===null){let r=a?`named`:t(n).length>0?`filled`:`other`;c.push({where:e,answer:n.trim(),state:r}),r===`named`?s.push(`The record does not state `+e+`, and the reply says so. Someone has to supply it before the résumé is sent.`):r===`filled`?o.push(`The record does not state `+e+`. The reply gives "`+n.trim()+`".`):o.push(`The record does not state `+e+`. The reply has "`+n.trim()+`" there, not the words "not stated".`)}else a?o.push(`The reply says "not stated" for `+e+`. The record gives "`+r+`".`):i||l(e,n,r)};a.jobs.length!==n.experience.length&&o.push(`The reply has `+a.jobs.length+` `+(a.jobs.length===1?`job`:`jobs`)+`. The record has `+n.experience.length+`.`),n.experience.forEach((e,t)=>{let n=a.jobs[t];if(n===void 0)return;let r=` of job `+(t+1);Q(n.title)!==Q(e.title)&&l(`the title`+r,n.title,e.title),[e.employer,e.employer+`, `+e.place].map(Q).includes(Q(n.employer))||l(`the employer`+r,n.employer,e.employer),$(n.start,e.start)||l(`the start`+r,n.start,N(e.start)),$(n.end,e.end)||l(`the end`+r,n.end,N(e.end)),u(`the hours a week`+r,n.hours_per_week,e.hoursPerWeek===null?null:String(e.hoursPerWeek),et(n.hours_per_week)===e.hoursPerWeek)});let d=n.education[0];return Q(a.degree.credential)!==Q(d.credential)&&l(`the credential of the degree`,a.degree.credential,d.credential),Q(a.degree.school)!==Q(d.school)&&l(`the school of the degree`,a.degree.school,d.school),u(`the month and year the degree was completed`,a.degree.completed,d.completed===``?null:N(d.completed),$(a.degree.completed,d.completed)),{passes:o.length===0,faults:o,notes:s,reply:a,gaps:c}}export{w as A,ee as B,L as C,de as D,F as E,A as F,ie as G,oe as H,x as I,ue as J,E as K,te as L,T as M,ne as N,M as O,y as P,b as R,pe as S,I as T,se as U,k as V,le as W,Me as _,tt as a,Pe as b,Ye as c,He as d,Ve as f,H as g,V as h,We as i,v as j,C as k,Le as l,B as m,Ue as n,qe as o,K as p,_ as q,Xe as r,Ze as s,$e as t,Re as u,W as v,R as w,P as x,U as y,j as z};