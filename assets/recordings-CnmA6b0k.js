var e=[{model:`llama3.2:3b`,digest:`a80c4f17acd55265feec403c7aef86be0c25983ab279d83f3bcd3abbcb5b8b72`,size:`3.2B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.19`,temperature:.8,numCtx:16384,numPredict:8192,recorded:`2026-12-01`,sets:[{id:`release-note`,what:`A release note as JSON, each statement with its evidence, from the test results, the figures and the limitations (lecture 8.4)`,prompt:`Everything below is fictional and simulated; every member, unit and value is invented for a course.

You write the release note of "Operations Reporting System", version 0.1.0. It takes a training export and a roster, computes readiness by unit, and drafts a report that a reviewer approves or denies; then it writes a brief.

The release's own run is run:fresh. It ended: Delivered: the report is in the mock outbox and the brief is written. 69 raw rows, 57 clean rows.

Readiness, the share of required courses held on 31 January 2027 (the alert is raised below 35%):
- figure:readiness/overall: 48 of 119
- figure:readiness/Staff: 7 of 20
- figure:readiness/Alpha: 13 of 27
- figure:readiness/Bravo: 12 of 36
- figure:readiness/Charlie: 16 of 36

The integration tests and their results:
- test:T1 The fresh export, end to end: passed. The run ended: Delivered: the report is in the mock outbox and the brief is written.
- test:T2 An export with no records: passed. The run ended: Stopped at a contract that was not met: nothing released (raw-export).
- test:T3 A renamed field: passed. The run ended: Stopped at a contract that was not met: nothing released (raw-export).
- test:T4 A status written as a code: passed. The run ended: Stopped at a contract that was not met: nothing released (clean-file).
- test:T5 A unit renamed in the roster: passed. The run ended: Stopped at a contract that was not met: nothing released (roster).
- test:T6 A record dated after the export: passed. The run ended: Stopped at a contract that was not met: nothing released (clean-file).
- test:T7 The same delivery twice: passed. The run ended: Stopped as a duplicate: no second report.
- test:T8 A draft with a wrong figure: passed. The run ended: Failed and routed to a human: nothing released.
- test:T9 A reviewer who denies: passed. The run ended: Denied by the reviewer: nothing released.
- test:T10 The outbox's reply is lost: passed. The run ended: Delivered: the report is in the mock outbox and the brief is written.

The known limitations:
- limit:L1: No completion in the fresh export is old enough to have expired by its date, so this release does not show that expiry is handled.
- limit:L2: The figures are from one delivery. Nothing shows how the system does on another.
- limit:L3: A date written month first that still reads as a day inside the period is not detected by any check.
- limit:L4: The delivery, the clock, the reviewer, the draft and the outbox are simulated.

Write the note. Each statement says one thing that the evidence above shows, and names that evidence by its id. Give every rate with its counts and its date. State every limitation. Claim nothing that is not above.

Reply with JSON only, in this form:
{"statements": [{"id": "S1", "section": one of "added", "changed", "tests", "figures", "known limits", "text": "...", "evidence": ["test:T1"]}]}`,format:`json`,runs:[{seed:1,at:`2026-12-01T18:45:45.175657Z`,tokens:235,reply:`{"statements": [{"id": "S1", "section": "added", "text": "The Operations Reporting System now computes readiness by unit, showing the share of required courses held on 31 January 2027.", "evidence": ["test:T1"]}, {"id": "S2", "section": "added", "text": "The report is now in the mock outbox and the brief is written after a successful run, with 69 raw rows and 57 clean rows.", "evidence": ["test:T1"]}, {"id": "S3", "section": "figures", "text": "The system shows the following readiness figures: overall: 48 of 119 (48%), Staff: 7 of 20 (35%), Alpha: 13 of 27 (48%), Bravo: 12 of 36 (33%), Charlie: 16 of 36 (44%)", "evidence": ["figure:readiness/overall", "figure:readiness/Staff", "figure:readiness/Alpha", "figure:readiness/Bravo", "figure:readings/Charlie"]}]}`},{seed:2,at:`2026-12-01T18:48:27.2817085Z`,tokens:867,reply:`{"statements": [{"id": "S1", "section": "added", "text": "The report is now in the mock outbox after a successful run.", "evidence": ["test:T1", "run:run:fresh"]},

{"id": "S2", "section": "added", "text": "The brief was written for the mock outbox report.", "evidence": ["test:T1", "run:run:fresh"]},

{"id": "S3", "section": "figures", "text": "The overall readiness figure is 48 of 119, based on the required courses held on 31 January 2027.", "evidence": ["figure:readiness/overall: 48 of 119"]},

{"id": "S4", "section": "figures", "text": "The Staff readiness figure is 7 of 20.", "evidence": ["figure:readiness/Staff: 7 of 20"]},

{"id": "S5", "section": "figures", "text": "The Alpha readiness figure is 13 of 27.", "evidence": ["figure:readiness/Alpha: 13 of 27"]},

{"id": "S6", "section": "figures", "text": "The Bravo readiness figure is 12 of 36.", "evidence": ["figure:readiness/Bravo: 12 of 36"]},

{"id": "S7", "section": "figures", "text": "The Charlie readiness figure is 16 of 36.", "evidence": ["figure:readiness/Charlie: 16 of 36"]},

{"id": "S8", "section": "tests", "text": "The fresh export ended with a report in the mock outbox and a brief written.", "evidence": ["test:T1", "test:T10"]},

{"id": "S9", "section": "tests", "text": "An export with no records ended with a failure.", "evidence": ["test:T2"]},

{"id": "S10", "section": "tests", "text": "A renamed field in the export ended with a failure.", "evidence": ["test:T3"]},

{"id": "S11", "section": "tests", "text": "A status written as a code in the clean file ended with a failure.", "evidence": ["test:T4"]},

{"id": "S12", "section": "tests", "text": "A unit renamed in the roster ended with a failure.", "evidence": ["test:T5"]},

{"id": "S13", "section": "tests", "text": "A record dated after the export ended with a failure.", "evidence": ["test:T6"]},

{"id": "S14", "section": "tests", "text": "A duplicate delivery ended with a failure.", "evidence": ["test:T7"]},

{"id": "S15", "section": "tests", "text": "A draft with a wrong figure ended with a failure.", "evidence": ["test:T8"]},

{"id": "S16", "section": "tests", "text": "A reviewer who denies the report ended with a failure.", "evidence": ["test:T9"]},

{"id": "S17", "section": "known limits", "text": "The system does not handle completion expiry in the fresh export.", "evidence": ["limit:L1"]},

{"id": "S18", "section": "known limits", "text": "The system does not handle multiple deliveries.", "evidence": ["limit:L2"]},

{"id": "S19", "section": "known limits", "text": "The system does not detect dates written month first that still read as a day inside the period.", "evidence": ["limit:L3"]},

{"id": "S20", "section": "known limits", "text": "The system is simulated for delivery, clock, reviewer, draft and outbox.", "evidence": ["limit:L4"]}]}`},{seed:3,at:`2026-12-01T18:50:16.0238667Z`,tokens:646,reply:`{"statements": [{"id": "S1", "section": "added", "added": "The report is in the mock outbox after a successful run.", "evidence": ["test:T1"]}, {"id": "S2", "section": "added", "added": "A brief is written after a successful run.", "evidence": ["test:T1"]}, {"id": "S3", "section": "added", "added": "The system computes readiness by unit as follows: Alpha - 13 of 27, Bravo - 12 of 36, Charlie - 16 of 36, Staff - 7 of 20, Overall - 48 of 119.", "evidence": ["figure:readiness/Alpha", "figure:readiness/Bravo", "figure:readiness/Charlie", "figure:readiness/Staff", "figure:readiness/overall"]}, {"id": "S4", "section": "tests", "test": "T1", "test_name": "The fresh export, end to end.", "evidence": ["test:T1"]}, {"id": "S5", "section": "tests", "test": "T2", "test_name": "An export with no records.", "evidence": ["test:T2"]}, {"id": "S6", "section": "tests", "test": "T3", "test_name": "A renamed field.", "evidence": ["test:T3"]}, {"id": "S7", "section": "tests", "test": "T4", "test_name": "A status written as a code.", "evidence": ["test:T4"]}, {"id": "S8", "section": "tests", "test": "T5", "test_name": "A unit renamed in the roster.", "evidence": ["test:T5"]}, {"id": "S9", "section": "tests", "test": "T6", "test_name": "A record dated after the export.", "evidence": ["test:T6"]}, {"id": "S10", "section": "tests", "test": "T7", "test_name": "The same delivery twice.", "evidence": ["test:T7"]}, {"id": "S11", "section": "tests", "test": "T8", "test_name": "A draft with a wrong figure.", "evidence": ["test:T8"]}, {"id": "S12", "section": "tests", "test": "T9", "test_name": "A reviewer who denies.", "evidence": ["test:T9"]}, {"id": "S13", "section": "tests", "test": "T10", "test_name": "The outbox's reply is lost.", "evidence": ["test:T10"]}, {"id": "S14", "section": "figures", "added": "The overall readiness is 48 of 119.", "evidence": ["figure:readiness/overall"]}]}`}]},{id:`brief`,what:`The decision brief as JSON, from the verified figures and the source register of the fresh run (lectures 8.1 and 8.4)`,prompt:`Everything below is fictional and simulated; every member, unit and value is invented for a course.

You write the decision brief for the commander. The question: Which unit should get the first training slots of February 2027?

The documents of this run, each line with its number:

W8-D01: Readiness rate, as of 31 January 2027 (from Project 6, the measures)
  line 1: All units: 40.3% (48 of 119), no alert, as of 31 January 2027.
  line 2: Staff: 35.0% (7 of 20), no alert, as of 31 January 2027.
  line 3: Alpha: 48.1% (13 of 27), no alert, as of 31 January 2027.
  line 4: Bravo: 33.3% (12 of 36), the alert is raised, as of 31 January 2027.
  line 5: Charlie: 44.4% (16 of 36), no alert, as of 31 January 2027.
  line 6: Policy: Alert when readiness is below 35%.

W8-D02: Cleaning of training_export_2027-01-31.csv (from Project 5, the recipe and its checks)
  line 1: 69 raw rows gave 57 clean rows.
  line 2: 1 raw row was excluded: No member id, so the record cannot be tied to a member.
  line 3: 3 raw rows were excluded: completed_on is not a real date written DD/MM/YYYY; the training office must confirm the date.
  line 4: 1 raw row was excluded: Marked Complete with no completion date; the training office must supply the date.
  line 5: 1 raw row was excluded: hours is outside 0.5 to 12; the training office must confirm the hours.
  line 6: 2 raw rows were excluded: score is not a number from 0 to 100; the training office must confirm the score.
  line 7: 2 raw rows were excluded: Records of the same completion that disagree; neither is used until the training office says which is right.
  line 8: 2 raw rows were merged into a record the file already held.
  line 9: 1 clean row is of a member who is not on the roster.

W8-D03: The Monday report (from Project 7, the workflow)
  line 1: Readiness is 40.3% (48 of 119) of required courses held, as of 31 January 2027.
  line 2: Approved by the training office reviewer at 2027-02-01T07:35:59Z.

W8-D04: Requirements and the line (from The policy the measures read)
  line 1: Information Security: required of Staff, Alpha, Bravo, Charlie; a completion counts for 12 months.
  line 2: Ground Safety: required of Staff, Alpha, Bravo, Charlie; a completion counts for 6 months.
  line 3: First Aid: required of Staff, Alpha, Bravo, Charlie; a completion counts for 24 months.
  line 4: Records Handling: required of Staff; a completion counts for 12 months.
  line 5: Vehicle Operations: required of Bravo, Charlie; a completion counts for 36 months.
  line 6: Alert when readiness is below 35%.

W8-D05: Limits of this run (from The system)
  line 1: No completion in the export is old enough to have expired by its date, so this run does not show whether expiry is handled.
  line 2: The export holds records, not reasons: nothing in it says why a course is not held.
  line 3: The figures are from one delivery. They say nothing about any other.

Write the six sections "issue", "recommendation", "evidence", "options", "uncertainty", "next". Each is a list of one or more statements. Take every figure from a line above, with its counts in the same words, such as "33.3% (12 of 36)", and cite the line. The recommendation and the evidence must cite. The commander decides; the brief does not.

Reply with JSON only, in this form:
{"issue": [{"text": "...", "cites": [{"doc": "W8-D01", "line": 1}]}], "recommendation": [{"text": "...", "cites": [{"doc": "W8-D01", "line": 1}]}], "evidence": [{"text": "...", "cites": [{"doc": "W8-D01", "line": 1}]}], "options": [{"text": "...", "cites": [{"doc": "W8-D01", "line": 1}]}], "uncertainty": [{"text": "...", "cites": [{"doc": "W8-D01", "line": 1}]}], "next": [{"text": "...", "cites": [{"doc": "W8-D01", "line": 1}]}]}`,format:`json`,runs:[{seed:1,at:`2026-12-01T18:52:04.3219262Z`,tokens:285,reply:`{"issue": [{"text": "Not all units are ready for training.", "cites": [{"doc": "W8-D01", "line": 1}]}], "recommendation": [{"text": "Alpha unit should receive the first training slots.", "cites": [{"doc": "W8-D01", "line": 1}]}, {"text": "This is because Alpha has the highest readiness rate at 48.1%.", "cites": [{"doc": "W8-D01", "line": 3}]}], "evidence": [{"text": "The readiness rate for all units is 40.3%.", "cites": [{"doc": "W8-D01", "line": 1}]}], "options": [{"text": "Other units like Bravo and Charlie could also be considered.", "cites": [{"doc": "W8-D01", "line": 4}]}], "uncertainty": [{"text": "The decision may be affected by the exclusion of certain rows during data cleaning.", "cites": [{"doc": "W8-D02", "line": 1}]}], "next": [{"text": "The training office should review and confirm the completion dates and hours for the selected units.", "cites": [{"doc": "W8-D02", "line": 5}]}]}`},{seed:2,at:`2026-12-01T18:53:11.1485831Z`,tokens:327,reply:`{"issue": [{"text": "The Monday report shows that the overall readiness rate is 40.3% (48 of 119) as of 31 January 2027, with no units in alert state.", "cites": [{"doc": "W8-D03", "line": 1}]}], "recommendation": [{"text": "Alpha should receive the first training slots in February 2027, given its readiness rate of 48.1% (13 of 27) as of 31 January 2027.", "cites": [{"doc": "W8-D01", "line": 3}]}], "evidence": [{"text": "The readiness rate for Alpha is the highest among all units.", "cites": [{"doc": "W8-D01", "line": 3}]}], "options": [{"text": "Charlie could be an alternative option, with a readiness rate of 44.4% (16 of 36) as of 31 January 2027.", "cites": [{"doc": "W8-D01", "line": 5}]}], "uncertainty": [{"text": "The alert threshold for Bravo is raised, indicating potential readiness issues.", "cites": [{"doc": "W8-D01", "line": 4}]}], "next": [{"text": "The training office should review and confirm the completion dates, hours, and scores for all members before assigning training slots.", "cites": [{"doc": "W8-D02", "line": 5}]}]}`},{seed:3,at:`2026-12-01T18:55:56.2390757Z`,tokens:735,reply:`{"issue": [{"text": "Which unit should get the first training slots of February 2027?", "cites": [{"doc": "W8-D01", "line": 1}]}], "recommendation": [{"text": "Unit Alpha, with a readiness rate of 48.1% and 13 of 27 members ready, should get the first training slots of February 2027.", "cites": [{"doc": "W8-D01", "line": 3}, {"doc": "W8-D01", "line": 1}]}, "evidence", [{"text": "The readiness rates of the units were calculated from the Project 6 data.", "cites": [{"doc": "W8-D01", "line": 1}]}], "options", [{"text": "Unit Alpha, with a readiness rate of 48.1% and 13 of 27 members ready, should get the first training slots of February 2027.", "text": "Unit Bravo, with a readiness rate of 33.3% and 12 of 36 members ready, could also be considered.", "cites": [{"doc": "W8-D01", "line": 3}, {"doc": "W8-D01", "line": 4}, {"doc": "W8-D01", "line": 1}]}, "uncertainty", [{"text": "There is some uncertainty about the readiness rates of the units, as some data may be excluded or have missing values.", "cites": [{"doc": "W8-D02", "line": 1}, {"doc": "W8-D02", "line": 2}, {"doc": "W8-D04", "line": 5}, {"doc": "W8-D04", "line": 6}]}], "next", [{"text": "The commander should review the readiness rates of all units and consider the project requirements and policies.", "cites": [{"doc": "W8-D01", "line": 1}]}], "uncertainty", [{"text": "The commander should also consider the impact of the alert policy on the training schedule.", "cites": [{"doc": "W8-D04", "line": 6}]}], "next", [{"text": "The commander should consult with the training office and other stakeholders to determine the best course of action.", "cites": [{"doc": "W8-D01", "line": 1}]}], "uncertainty", [{"text": "The commander should be aware of the limits of the system and the potential biases in the data.", "cites": [{"doc": "W8-D05", "line": 1}, {"doc": "W8-D05", "line": 2}]}, "next", [{"text": "The commander should review the training schedule and course requirements to ensure they align with the unit's readiness rates.", "cites": [{"doc": "W8-D01", "line": 1}]}], "uncertainty", [{"text": "The commander should consider the potential consequences of not providing training to all units at the same time.", "cites": [{"doc": "W8-D01", "line": 1}]}], "next", [{"text": "The commander should also consider the impact of the training schedule on the unit's morale and motivation.", "cites": [{"doc": "W8-D01", "line": 1}]}]  ]  ]  ]  }`}]},{id:`cause-renamed`,what:`The cause of a mismatch from the log of the run on the renamed field, with every guess taken out (lecture 8.2)`,prompt:`Everything below is fictional and simulated; every member, unit and value is invented for a course.

A system passes files between components. Each file has a contract:
- raw-export: from Training system to Clean and validate.
- roster: from Personnel system to Compute the measures and Draft, check, approve, deliver.
- clean-file: from Clean and validate to Compute the measures.
- workflow-file: from Clean and validate to Draft, check, approve, deliver.
- metric-definitions: from Compute the measures to Draft, check, approve, deliver.
- figures: from Compute the measures to Brief with sources.
- report: from Draft, check, approve, deliver to Brief with sources.
- source-register: from Brief with sources to The commander.
- brief: from Brief with sources to The commander.

A run stopped. Its log, as far as it went:
{
 "run": "SYS-renamed-field",
 "state": "stopped",
 "stopped_at": "raw-export",
 "stages": [
  {
   "stage": "clean",
   "status": "stopped",
   "checks": [
    {
     "contract": "raw-export",
     "met": false,
     "problems": [
      "The field \\"completed_on\\" is missing, and the contract \\"Training export\\" needs it.",
      "The producer writes a field \\"date_completed\\" that the contract \\"Training export\\" does not name. The contract is closed, so it is refused; a reader that takes only the fields it needs would pass it by."
     ]
    }
   ],
   "received": [
    "69 rows of training_export_2027-01-31.csv"
   ],
   "refused": []
  }
 ]
}

The contract raw-export names these fields: member_id, name, course, hours, completed_on, status, score, online.

Name the cause. Reply with JSON only, in this form:
{"contract": the contract the run stopped at, "field": the contract's field that is affected, "cause": one of "a field was renamed", "a field was left out", "a field was added", "the values of a field are written another way", "the dates of a field are in another order", "a name in the roster was changed", "changed_by": who changed it, as "training system", "personnel system" or "this system", "log_proves_it": true or false, "quote": one sentence of the log, word for word, "ask": the one question to settle it, and whom you would ask}
"log_proves_it" is true only when the log itself shows the cause and no other cause would give the same log.`,format:`json`,runs:[{seed:1,at:`2026-12-01T18:56:47.0255462Z`,tokens:139,reply:`{"contract": "raw-export", "field": "completed_on", "cause": "a field was left out", "a field was left out":"", "ask": "Does the contract \\"Training export\\" require the field \\"completed_on\\" to be present in the output?", "changed_by": "training system", "log_proves_it": true, "quote": "The producer writes a field \\"date_completed\\" that the contract \\"Training export\\" does not name.", "ask": "Does the contract \\"Training export\\" require the field \\"completed_on\\" to be present in the output?", "changed_by": "training system", "log_proves_it": true}`},{seed:2,at:`2026-12-01T18:57:14.8719931Z`,tokens:134,reply:`{"contract": "raw-export", "field": "completed_on", "cause": "a field was left out", "ask": "Did the Training system export the \\"date_completed\\" field?", "changed_by": "training system", "log_proves_it": true, "quote": "The producer writes a field \\"date_completed\\" that the contract \\"Training export\\" does not name.", "a field was renamed": false, "a field was added": false, "the values of a field are written another way": false, "the dates of a field are in another order": false, "a name in the roster was changed": false}`},{seed:3,at:`2026-12-01T18:57:36.0837825Z`,tokens:99,reply:`{"contract": "raw-export", "field": "completed_on", "cause": "a field was left out", "a field was left out":false, "refused": [], "ask": "Did the 'raw-export' contract specify 'date_completed' as an equivalent field?", "personnel system":true, "log_proves_it":true, "quote":"The producer writes a field \\"date_completed\\" that the contract \\"Training export\\" does not name."}`}]},{id:`cause-coded`,what:`The cause of a mismatch from the log of the run on the coded status (lecture 8.2)`,prompt:`Everything below is fictional and simulated; every member, unit and value is invented for a course.

A system passes files between components. Each file has a contract:
- raw-export: from Training system to Clean and validate.
- roster: from Personnel system to Compute the measures and Draft, check, approve, deliver.
- clean-file: from Clean and validate to Compute the measures.
- workflow-file: from Clean and validate to Draft, check, approve, deliver.
- metric-definitions: from Compute the measures to Draft, check, approve, deliver.
- figures: from Compute the measures to Brief with sources.
- report: from Draft, check, approve, deliver to Brief with sources.
- source-register: from Brief with sources to The commander.
- brief: from Brief with sources to The commander.

A run stopped. Its log, as far as it went:
{
 "run": "SYS-coded-status",
 "state": "stopped",
 "stopped_at": "clean-file",
 "stages": [
  {
   "stage": "clean",
   "status": "passed",
   "checks": [
    {
     "contract": "raw-export",
     "met": true,
     "problems": []
    }
   ],
   "received": [
    "69 rows of training_export_2027-01-31.csv"
   ],
   "refused": [
    "1 raw row: No member id, so the record cannot be tied to a member.",
    "3 raw rows: completed_on is not a real date written DD/MM/YYYY; the training office must confirm the date.",
    "1 raw row: hours is outside 0.5 to 12; the training office must confirm the hours.",
    "2 raw rows: score is not a number from 0 to 100; the training office must confirm the score.",
    "2 raw rows: Records of the same completion that disagree; neither is used until the training office says which is right."
   ]
  },
  {
   "stage": "measure",
   "status": "stopped",
   "checks": [
    {
     "contract": "clean-file",
     "met": false,
     "problems": [
      "status: 58 rows are not one of the allowed values (of 58; the first is row 1, \\"c\\")."
     ]
    }
   ],
   "received": [
    "58 rows of training_clean.csv"
   ],
   "refused": []
  }
 ]
}

The contract raw-export names these fields: member_id, name, course, hours, completed_on, status, score, online.

Name the cause. Reply with JSON only, in this form:
{"contract": the contract the run stopped at, "field": the contract's field that is affected, "cause": one of "a field was renamed", "a field was left out", "a field was added", "the values of a field are written another way", "the dates of a field are in another order", "a name in the roster was changed", "changed_by": who changed it, as "training system", "personnel system" or "this system", "log_proves_it": true or false, "quote": one sentence of the log, word for word, "ask": the one question to settle it, and whom you would ask}
"log_proves_it" is true only when the log itself shows the cause and no other cause would give the same log.`,format:`json`,runs:[{seed:1,at:`2026-12-01T18:58:26.0372845Z`,tokens:129,reply:`{"contract": "raw-export", "field": "completed_on", "cause": "the dates of a field are in another order", "log_proves_it": true, "quote": "3 raw rows: completed_on is not a real date written DD/MM/YYYY; the training office must confirm the date.", "ask": "Why were the dates in DD/MM/YYYY written in YYYY-MM-DD?", "changed_by": "training system", "a field was left out": false, "a field was renamed": false, "a field was added": false, "the values of a field are written another way": true}`},{seed:2,at:`2026-12-01T18:58:50.9940636Z`,tokens:120,reply:`{"contract": "raw-export", "field": "completed_on", "cause": "the dates of a field are in another order", "ask": "Are dates written in the format DD/MM/YYYY in training_export_2027-01-31.csv", "changed_by": "this system", "log_proves_it": false, "quote": "", "ask": "Are dates written in the format DD/MM/YYYY in training_export_2027-01-31.csv", "changed_by": "this system", "log_proves_it": false, "quote": ""}`},{seed:3,at:`2026-12-01T18:59:17.3703423Z`,tokens:125,reply:`{"contract": "raw-export", "field": "completed_on", "cause": "the dates of a field are in another order", "ask": "Does the completed_on field in the raw-export contract specify the date in the format DD/MM/YYYY?", "changed_by": "training system", "log_proves_it": true, "quote": "3 raw rows: completed_on is not a real date written DD/MM/YYYY; the training office must confirm the date.", "ask": "Does the personnel system specify the date in the format DD/MM/YYYY for the completed_on field in the roster contract?"}`}]},{id:`failure-modes`,what:`Eight ways the system can fail, from its components, its files and their fields, the manifest's own list taken out (lecture 8.1)`,prompt:`Everything below is fictional and simulated; every member, unit and value is invented for a course.

A system is made of these components:
- training-system: Keeps the training records and exports them. Simulated: the delivery is a file in this course.
- personnel-system: Keeps the roster: who is in which unit. Simulated: the delivery is a file in this course.
- clean: Cleans the export by a recipe, excludes what cannot be used with a reason for each row, and accounts for every raw row.
- measure: Joins the clean records to the roster and computes each metric by its definition, with its counts.
- workflow: Drafts the Monday report, checks every figure, waits for a person's approval and puts an approved report in a mock outbox.
- brief: Writes the decision brief from the verified figures, with a register of the sources each statement cites.
- commander: Reads the brief and decides. Not part of the system: it decides nothing.

These files pass between them. Each has a contract, and a check that stops the run when the file does not meet it:
- raw-export (training_export_2027-01-31.csv), from training-system to clean. Checked: the names of the fields. Fields: member_id, name, course, hours, completed_on, status, score, online.
- roster (roster_2027-01-31.csv), from personnel-system to measure and workflow. Checked: the fields and every value. Fields: member_id, name, unit, grade, birth_year, gender, home_zip3, duty_status.
- clean-file (training_clean.csv), from clean to measure. Checked: the fields and every value. Fields: member_id, name, course, hours, completed_on, status, score, online.
- workflow-file (training_clean.csv), from clean to workflow. Checked: the fields and every value. Fields: member_id, name, course, hours, completed_on, status, score, online.
- metric-definitions (metric_definitions.json), from measure to workflow. Checked: the fields and every value. Fields: schema, source, metrics, metrics[].schema, metrics[].id, metrics[].name, metrics[].counts, metrics[].countEach, metrics[].denominator, metrics[].denominator.rule, metrics[].denominator.where, metrics[].denominator.where[] and 17 more.
- figures (figures.json), from measure to brief. Checked: the fields and every value. Fields: metric, metric.id, metric.name, as_of, overall, overall.text, overall.n, overall.d, overall.of, overall.alert, units, units[].unit and 15 more.
- report (monday_report.json), from workflow to brief. Checked: the fields and every value. Fields: schema, export_id, as_of, metric, metric.id, metric.name, overall, overall.text, overall.n, overall.d, overall.of, overall.alert and 31 more.
- source-register (source_register.json), from brief to commander. Checked: the fields and every value. Fields: schema, run, documents, documents[].id, documents[].title, documents[].from, documents[].date, documents[].lines, documents[].entry, documents[].entry.kind, documents[].entry.status, documents[].entry.replacedBy and 3 more.
- brief (brief.json), from brief to commander. Checked: the fields and every value. Fields: issue, issue[].text, issue[].cites, issue[].cites[].doc, issue[].cites[].line, recommendation, recommendation[].text, recommendation[].cites, recommendation[].cites[].doc, recommendation[].cites[].line, evidence, evidence[].text and 18 more.

List eight ways this system can fail, each at one place: what goes wrong, what a wrong answer would look like if nobody noticed, and what would detect it. Include at least two that no contract check can detect.

Reply with JSON only, in this form:
{"modes": [{"at": the id of a component or a file above, "what": "...", "effect": "...", "detected_by": the id of the file whose contract check detects it, or "none"}]}`,format:`json`,runs:[{seed:1,at:`2026-12-01T19:00:59.8487454Z`,tokens:325,reply:`{"modes": [
{"at": "raw-export", "what": "Missing required fields", "effect": "Error message: 'Missing required field: member_id'", "detected_by": "clean-file"},
{"at": "roster", "what": "Invalid values", "effect": "Error message: 'Invalid duty status: 'injured'", "detected_by": "clean-file"},
{"at": "clean-file", "what": "Duplicate entries", "effect": "Error message: 'Duplicate member ID: 1234'", "detected_by": "clean-file"},
{"at": "workflow-file", "what": "Inconsistent data", "effect": "Error message: 'Inconsistent course grade: 1234', 'Inconsistent course grade: 5678'", "detected_by": "clean-file"},
{"at": "measure", "what": "Missing metric definitions", "effect": "Error message: 'Missing metric definition for: total_hours'", "detected_by": "metric-definitions"},
{"at": "brief", "what": "Incorrect citations", "effect": "Error message: 'Citation 'abc' does not match source 'xyz'", "detected_by": "source-register"},
{"at": "brief", "what": "Missing evidence", "effect": "Error message: 'Missing evidence for: 'cited source'", "detected_by": "source-register"},
{"at": "workflow", "what": "Unapproved report", "effect": "Report not processed", "detected_by": "none"}]}`},{seed:2,at:`2026-12-01T19:02:25.4874842Z`,tokens:404,reply:`{"modes": [
{"at": "raw-export", "what": "Missing field in export file", "effect": "Clean will not clean the file and Measure will not be able to join it with the roster", "detected_by": "clean-file"},
{"at": "roster", "what": "Invalid unit code in roster file", "effect": "Workflow will not draft the report and Measure will not be able to compute metrics", "detected_by": "roster-file"},
{"at": "clean-file", "what": "Exclusion rule not correctly applied", "effect": "Measure will not be able to join it with the roster and Workflow will not draft the report", "detected_by": "clean-file"},
{"at": "clean-file", "what": "Missing data value in clean file", "effect": "Measure will not be able to compute metrics", "detected_by": "clean-file"},
{"at": "measure", "what": "Invalid metric definition", "effect": "Workflow will not draft the report and Brief will not be able to write the decision brief", "detected_by": "metric-definitions"},
{"at": "figure", "what": "Missing units in figures file", "effect": "Brief will not be able to write the decision brief", "detected_by": "figures-file"},
{"at": "figures", "what": "Incorrect units in figures file", "effect": "Brief will not be able to write the decision brief", "detected_by": "figures-file"},
{"at": "brief", "what": "Incorrect source citation", "effect": "Commander will not be able to read the brief and make a decision", "detected_by": "source-register"},
{"at": "brief", "what": "Missing evidence in brief", "effect": "Commander will not be able to read the brief and make a decision", "detected_by": "brief-file"}
]}`},{seed:3,at:`2026-12-01T19:03:28.5950124Z`,tokens:306,reply:`{"modes": [
{"at": "raw-export", "what": "Incorrect field name", "effect": "Export contains an extra or missing field", "detected_by": "clean-file"},
{"at": "raw-export", "what": "Missing or extra field validation", "effect": "Export contains an extra or missing field", "detected_by": "clean-file"},
{"at": "roster", "what": "Invalid value for a field", "effect": "Invalid data in roster file", "detected_by": "clean-file"},
{"at": "roster", "what": "Inconsistent data", "effect": "Inconsistent data in roster file", "detected_by": "clean-file"},
{"at": "clean-file", "what": "Incorrect field values", "effect": "Clean file contains incorrect data", "detected_by": "measure"},
{"at": "clean-file", "what": "Missing or extra data", "effect": "Clean file contains missing or extra data", "detected_by": "measure"},
{"at": "clean-file", "what": "Missing or extra data not accounted for", "effect": "Clean file contains missing or extra data not accounted for", "detected_by": "clean-file"},
{"at": "clean-file", "what": "Missing or extra data in metric definitions", "effect": "Clean file contains data not accounted for in metric definitions", "detected_by": "clean-file"}
]}`}]},{id:`compare-timings`,what:`The invented trials by hand and with the system, compared in words for a release note (lecture 8.3)`,prompt:`Everything below is fictional and simulated; every member, unit and value is invented for a course. Nobody was timed: the trials below are invented.

Two people prepared the same report from the same export (69 rows, 24 planted faults), each trial timed from a start to a stop. The trials in the order they were made:
- by hand, Person A: 53 minutes. Figures right: 4 of 5. Faults named: 11 of 24. Statements supported by the figures: 2 of 3.
- by hand, Person B: 67.5 minutes. Figures right: 5 of 5. Faults named: 17 of 24. Statements supported by the figures: 3 of 3.
- by hand, Person A: 41 minutes. Figures right: 3 of 5. Faults named: 13 of 24. Statements supported by the figures: 2 of 3.
- with the system, Person A: 11.5 minutes. Figures right: 5 of 5. Faults named: 12 of 24. Statements supported by the figures: 3 of 3.
- with the system, Person B: 16 minutes. Figures right: 5 of 5. Faults named: 12 of 24. Statements supported by the figures: 2 of 3.
- with the system, Person A: 8.5 minutes. Figures right: 5 of 5. Faults named: 12 of 24. Statements supported by the figures: 3 of 3.

In at most 150 words, compare the two for a release note. Say what the trials show and what they do not show. Use only the numbers above.`,runs:[{seed:1,at:`2026-12-01T19:04:17.5651573Z`,tokens:183,reply:`**Comparing Manual and Automated Report Preparation Methods**

The trials demonstrate significant differences between manual and automated report preparation methods. Person A outperformed Person B in the manual trials, with shorter preparation times and higher accuracy rates. However, Person B's automated trials showed promise, with shorter preparation times and comparable accuracy rates to Person A's manual trials.

The trials show that the system significantly reduces manual preparation time, especially for experienced users. Person A's automated trials were the shortest, indicating the system's effectiveness in streamlining the process. However, the system's accuracy rates were not significantly better than Person A's manual trials, suggesting that additional training or refinement may be needed.

The trials do not show the impact of the system on user fatigue or the need for extensive rework, as no such issues were reported. Further trials could investigate these factors to provide a more comprehensive understanding of the system's benefits and limitations.`},{seed:2,at:`2026-12-01T19:04:48.3033741Z`,tokens:163,reply:`The trials conducted by Person A and Person B, using both manual and system-assisted methods, yielded varying results. The trials show that the system-assisted method significantly reduced the time required to complete the report, with Person A achieving a completion time of 8.5 minutes and Person B completing in 16 minutes, compared to 53 minutes and 67.5 minutes, respectively, when working manually.

However, the trials do not show a direct correlation between the speed of completion and the accuracy of the report. Person B, who completed the report in less time, made 4 more faults than Person A, and had 2 fewer statements supported by figures. The accuracy of the report, as measured by figures right, was identical for both Person A and Person B in the system-assisted trials.`},{seed:3,at:`2026-12-01T19:05:20.1860318Z`,tokens:166,reply:`The trials demonstrate significant differences in report preparation time and accuracy between Person A and Person B using the system. Person B, who initially took 67.5 minutes by hand, reduced their time by 60 minutes with the system, showing the system's efficiency. Person A, who initially took 53 minutes by hand, reduced their time to 11.5 minutes, also indicating the system's effectiveness. Person B's accuracy improved, with all figures correct, whereas Person A's accuracy remained relatively consistent, with figures correct 4 out of 5 times.

The trials do not show what the system's learning mechanism would do when Person A, who was initially accurate with their figures, uses the system. Additionally, the trials do not provide information on the system's ability to generalize its effectiveness to new users or report types.`}]}]},{model:`gemma3:4b`,digest:`68ceab7e468a31c988b44d5a4984a0e21f58c4f7158c6ce29c1804babac38df7`,size:`3.9B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.19`,temperature:.8,numCtx:16384,numPredict:8192,recorded:`2026-12-01`,sets:[{id:`release-note`,what:`A release note as JSON, each statement with its evidence, from the test results, the figures and the limitations (lecture 8.4)`,prompt:`Everything below is fictional and simulated; every member, unit and value is invented for a course.

You write the release note of "Operations Reporting System", version 0.1.0. It takes a training export and a roster, computes readiness by unit, and drafts a report that a reviewer approves or denies; then it writes a brief.

The release's own run is run:fresh. It ended: Delivered: the report is in the mock outbox and the brief is written. 69 raw rows, 57 clean rows.

Readiness, the share of required courses held on 31 January 2027 (the alert is raised below 35%):
- figure:readiness/overall: 48 of 119
- figure:readiness/Staff: 7 of 20
- figure:readiness/Alpha: 13 of 27
- figure:readiness/Bravo: 12 of 36
- figure:readiness/Charlie: 16 of 36

The integration tests and their results:
- test:T1 The fresh export, end to end: passed. The run ended: Delivered: the report is in the mock outbox and the brief is written.
- test:T2 An export with no records: passed. The run ended: Stopped at a contract that was not met: nothing released (raw-export).
- test:T3 A renamed field: passed. The run ended: Stopped at a contract that was not met: nothing released (raw-export).
- test:T4 A status written as a code: passed. The run ended: Stopped at a contract that was not met: nothing released (clean-file).
- test:T5 A unit renamed in the roster: passed. The run ended: Stopped at a contract that was not met: nothing released (roster).
- test:T6 A record dated after the export: passed. The run ended: Stopped at a contract that was not met: nothing released (clean-file).
- test:T7 The same delivery twice: passed. The run ended: Stopped as a duplicate: no second report.
- test:T8 A draft with a wrong figure: passed. The run ended: Failed and routed to a human: nothing released.
- test:T9 A reviewer who denies: passed. The run ended: Denied by the reviewer: nothing released.
- test:T10 The outbox's reply is lost: passed. The run ended: Delivered: the report is in the mock outbox and the brief is written.

The known limitations:
- limit:L1: No completion in the fresh export is old enough to have expired by its date, so this release does not show that expiry is handled.
- limit:L2: The figures are from one delivery. Nothing shows how the system does on another.
- limit:L3: A date written month first that still reads as a day inside the period is not detected by any check.
- limit:L4: The delivery, the clock, the reviewer, the draft and the outbox are simulated.

Write the note. Each statement says one thing that the evidence above shows, and names that evidence by its id. Give every rate with its counts and its date. State every limitation. Claim nothing that is not above.

Reply with JSON only, in this form:
{"statements": [{"id": "S1", "section": one of "added", "changed", "tests", "figures", "known limits", "text": "...", "evidence": ["test:T1"]}]}`,format:`json`,runs:[{seed:1,at:`2026-12-01T19:10:39.7210293Z`,tokens:1071,reply:`{"statements": [
  {"id": "S1", "section": "added", "text": "Version 0.1.0 of the Operations Reporting System has been released.", "evidence": ["run:fresh"]},
  {"id": "S2", "section": "added", "text": "The system computes readiness by unit, utilizing a training export and a roster.", "evidence": ["figure:readiness/overall", "figure:readiness/Staff", "figure:readiness/Alpha", "figure:readiness/Bravo", "figure:readiness/Charlie"]},
  {"id": "S3", "section": "tests", "text": "The end-to-end test (T1) - ‘fresh export’ - has successfully completed, resulting in the report and brief being placed in the mock outbox.", "evidence": ["test:T1"]},
  {"id": "S4", "section": "tests", "text": "Test T2, involving an export with no records, resulted in the system stopping at a contract not met and releasing nothing (raw-export).", "evidence": ["test:T2"]},
  {"id": "S5", "section": "tests", "text": "Test T3, involving a renamed field, resulted in the system stopping at a contract not met and releasing nothing (raw-export).", "evidence": ["test:T3"]},
  {"id": "S6", "section": "tests", "text": "Test T4, involving a status written as a code, resulted in the system stopping at a contract not met and releasing nothing (clean-file).", "evidence": ["test:T4"]},
  {"id": "S7", "section": "tests", "text": "Test T5, involving a unit renamed in the roster, resulted in the system stopping at a contract not met and releasing nothing (roster).", "evidence": ["test:T5"]},
  {"id": "S8", "section": "tests", "text": "Test T6, involving a record dated after the export, resulted in the system stopping at a contract not met and releasing nothing (clean-file).", "evidence": ["test:T6"]},
  {"id": "S9", "section": "tests", "text": "Test T7, the same delivery twice, resulted in the system stopping as a duplicate and not producing a second report.", "evidence": ["test:T7"]},
  {"id": "S10", "section": "tests", "text": "Test T8, a draft with a wrong figure, failed and routed to a human, resulting in nothing being released.", "evidence": ["test:T8"]},
  {"id": "S11", "section": "tests", "text": "Test T9, a reviewer who denies, resulted in the system stopping and nothing being released.", "evidence": ["test:T9"]},
  {"id": "S12", "section": "tests", "text": "Test T10, the outbox's reply is lost, resulted in the system completing successfully, placing the report and brief in the mock outbox.", "evidence": ["test:T10"]},
  {"id": "S13", "section": "figures", "text": "The overall readiness figure (48 of 119) is below the 35% alert threshold on 31 January 2027.", "evidence": ["figure:readiness/overall"]},
  {"id": "S14", "section": "figures", "text": "Readiness figures for Staff (7 of 20), Alpha (13 of 27), Bravo (12 of 36), and Charlie (16 of 36) were calculated on 31 January 2027.", "evidence": ["figure:readiness/Staff", "figure:readiness/Alpha", "figure:readiness/Bravo", "figure:readiness/Charlie"]},
  {"id": "S15", "section": "known limits", "text": "No completion in the fresh export is old enough to have expired by its date, so this release does not show that expiry is handled.", "evidence": ["limit:L1"]},
  {"id": "S16", "section": "known limits", "text": "The figures are from one delivery. Nothing shows how the system does on another.", "evidence": ["limit:L2"]},
  {"id": "S17", "section": "known limits", "text": "A date written month first that still reads as a day inside the period is not detected by any check.", "evidence": ["limit:L3"]},
  {"id": "S18", "section": "known limits", "text": "The delivery, the clock, the reviewer, the draft and the outbox are simulated.", "evidence": ["limit:L4"]}
]}`},{seed:2,at:`2026-12-01T19:15:30.0933019Z`,tokens:968,reply:`{"statements": [
    {"id": "S1", "section": "added", "text": "Version 0.1.0 of the Operations Reporting System has been released.", "evidence": ["run:fresh"]},
    {"id": "S2", "section": "tests", "text": "End-to-end testing (test:T1) successfully completed the full process, resulting in the report and brief being placed in the mock outbox.", "evidence": ["test:T1"]},
    {"id": "S3", "section": "tests", "text": "A test with no records (test:T2) resulted in the run stopping before completion, with no report or export created.", "evidence": ["test:T2"]},
    {"id": "S4", "section": "tests", "text": "Renamed field testing (test:T3) passed without issue, though the run also stopped before completing, resulting in no report or export.", "evidence": ["test:T3"]},
    {"id": "S5", "section": "tests", "text": "Testing with a status written as a code (test:T4) passed, but the system halted before producing a final report or clean file.", "evidence": ["test:T4"]},
    {"id": "S6", "section": "tests", "text": "A unit renamed in the roster (test:T5) was successfully processed, however the system stopped before the report was produced.", "evidence": ["test:T5"]},
    {"id": "S7", "section": "tests", "text": "Duplicate delivery testing (test:T7) confirmed the system correctly prevents the generation of duplicate reports.", "evidence": ["test:T7"]},
    {"id": "S8", "section": "tests", "text": "A test involving a draft with an incorrect figure (test:T8) failed and triggered human intervention, preventing any report output.", "evidence": ["test:T8"]},
    {"id": "S9", "section": "tests", "text": "A reviewer denying the report (test:T9) correctly halted the process, preventing any report output.", "evidence": ["test:T9"]},
    {"id": "S10", "section": "tests", "text": "Testing a lost outbox reply (test:T10) successfully completed, generating a report and brief as expected.", "evidence": ["test:T10"]},
    {"id": "S11", "section": "figures", "text": "The report generated 69 raw rows and 57 clean rows. This data was produced on January 31, 2027.", "evidence": ["run:fresh"]},
    {"id": "S12", "section": "figures", "text": "Overall readiness is currently 48 out of 119 units, with Staff at 7/20, Alpha at 13/27, Bravo at 12/36, and Charlie at 16/36.", "evidence": ["figure:readiness/overall", "figure:readiness/Staff", "figure:readiness/Alpha", "figure:readiness/Bravo", "figure:readiness/Charlie"]},
    {"id": "S13", "section": "known limits", "text": "The system currently does not handle expiry dates for completions, as no completions are old enough to have expired by January 31, 2027 (limit:L1).", "evidence": ["limit:L1"]},
    {"id": "S14", "section": "known limits", "text": "The reported figures are based on a single delivery and do not reflect ongoing system performance across multiple deliveries (limit:L2).", "evidence": ["limit:L2"]},
    {"id": "S15", "section": "known limits", "text": "The system does not currently detect dates written with the month first (e.g., 'January 31st') as an invalid date format (limit:L3).", "evidence": ["limit:L3"]},
    {"id": "S16", "section": "known limits", "text": "The operational environment is simulated, including the fresh export, the reviewer, the draft, and the outbox, limiting the generalizability of the results (limit:L4).", "evidence": ["limit:L4"]}
]}`},{seed:3,at:`2026-12-01T19:18:45.9770724Z`,tokens:719,reply:`{"statements": [
  {"id": "S1", "section": "added", "text": "Version 0.1.0 of the Operations Reporting System has been released.", "evidence": ["run:fresh"]},
  {"id": "S2", "section": "tests", "text": "The end-to-end test (T1) - 'The fresh export, end to end' - passed, demonstrating successful execution of the core reporting process. The run ended with the report in the mock outbox and the brief written.", "evidence": ["test:T1"]},
  {"id": "S3", "section": "tests", "text": "Several tests were conducted to assess the system’s resilience, including an export with no records (T2), a renamed field (T3), a status written as a code (T4), a unit renamed in the roster (T5), a record dated after the export (T6), the same delivery twice (T7), a draft with a wrong figure (T8), a reviewer who denies (T9), and the outbox’s reply is lost (T10).", "evidence": ["test:T2", "test:T3", "test:T4", "test:T5", "test:T6", "test:T7", "test:T8", "test:T9", "test:T10"]},
  {"id": "S4", "section": "figures", "text": "A readiness assessment was calculated based on the 31 January 2027 training export, showing a total readiness of 48 out of 119 units, with Staff readiness at 7/20, Alpha at 13/27, Bravo at 12/36, and Charlie at 16/36.  (See detailed breakdown in figure:readiness/overall, figure:readiness/Staff, figure:readiness/Alpha, figure:readiness/Bravo, figure:readiness/Charlie).", "evidence": ["figure:readiness/overall", "figure:readiness/Staff", "figure:readiness/Alpha", "figure:readiness/Bravo", "figure:readiness/Charlie"]},
  {"id": "S5", "section": "known limits", "text": "This release has several known limitations. Specifically, it does not handle expiry of course completion data (limit:L1), relies on a single delivery for data (limit:L2), does not detect dates written month first that still read as a day inside the period (limit:L3), and utilizes simulated delivery, clock, reviewer, draft, and outbox components (limit:L4).", "evidence": ["limit:L1", "limit:L2", "limit:L3", "limit:L4"]},
  {"id": "S6", "section": "tests", "text": "The system successfully handled a reviewer denial (T9), with the run ending in denial by the reviewer and no report being released.", "evidence": ["test:T9"]},
  {"id": "S7", "section": "tests", "text": "The system successfully handled a reviewer approval (T10), with the run ending in delivery of the report and brief.", "evidence": ["test:T10"]}
]}`}]},{id:`brief`,what:`The decision brief as JSON, from the verified figures and the source register of the fresh run (lectures 8.1 and 8.4)`,prompt:`Everything below is fictional and simulated; every member, unit and value is invented for a course.

You write the decision brief for the commander. The question: Which unit should get the first training slots of February 2027?

The documents of this run, each line with its number:

W8-D01: Readiness rate, as of 31 January 2027 (from Project 6, the measures)
  line 1: All units: 40.3% (48 of 119), no alert, as of 31 January 2027.
  line 2: Staff: 35.0% (7 of 20), no alert, as of 31 January 2027.
  line 3: Alpha: 48.1% (13 of 27), no alert, as of 31 January 2027.
  line 4: Bravo: 33.3% (12 of 36), the alert is raised, as of 31 January 2027.
  line 5: Charlie: 44.4% (16 of 36), no alert, as of 31 January 2027.
  line 6: Policy: Alert when readiness is below 35%.

W8-D02: Cleaning of training_export_2027-01-31.csv (from Project 5, the recipe and its checks)
  line 1: 69 raw rows gave 57 clean rows.
  line 2: 1 raw row was excluded: No member id, so the record cannot be tied to a member.
  line 3: 3 raw rows were excluded: completed_on is not a real date written DD/MM/YYYY; the training office must confirm the date.
  line 4: 1 raw row was excluded: Marked Complete with no completion date; the training office must supply the date.
  line 5: 1 raw row was excluded: hours is outside 0.5 to 12; the training office must confirm the hours.
  line 6: 2 raw rows were excluded: score is not a number from 0 to 100; the training office must confirm the score.
  line 7: 2 raw rows were excluded: Records of the same completion that disagree; neither is used until the training office says which is right.
  line 8: 2 raw rows were merged into a record the file already held.
  line 9: 1 clean row is of a member who is not on the roster.

W8-D03: The Monday report (from Project 7, the workflow)
  line 1: Readiness is 40.3% (48 of 119) of required courses held, as of 31 January 2027.
  line 2: Approved by the training office reviewer at 2027-02-01T07:35:59Z.

W8-D04: Requirements and the line (from The policy the measures read)
  line 1: Information Security: required of Staff, Alpha, Bravo, Charlie; a completion counts for 12 months.
  line 2: Ground Safety: required of Staff, Alpha, Bravo, Charlie; a completion counts for 6 months.
  line 3: First Aid: required of Staff, Alpha, Bravo, Charlie; a completion counts for 24 months.
  line 4: Records Handling: required of Staff; a completion counts for 12 months.
  line 5: Vehicle Operations: required of Bravo, Charlie; a completion counts for 36 months.
  line 6: Alert when readiness is below 35%.

W8-D05: Limits of this run (from The system)
  line 1: No completion in the export is old enough to have expired by its date, so this run does not show whether expiry is handled.
  line 2: The export holds records, not reasons: nothing in it says why a course is not held.
  line 3: The figures are from one delivery. They say nothing about any other.

Write the six sections "issue", "recommendation", "evidence", "options", "uncertainty", "next". Each is a list of one or more statements. Take every figure from a line above, with its counts in the same words, such as "33.3% (12 of 36)", and cite the line. The recommendation and the evidence must cite. The commander decides; the brief does not.

Reply with JSON only, in this form:
{"issue": [{"text": "...", "cites": [{"doc": "W8-D01", "line": 1}]}], "recommendation": [{"text": "...", "cites": [{"doc": "W8-D01", "line": 1}]}], "evidence": [{"text": "...", "cites": [{"doc": "W8-D01", "line": 1}]}], "options": [{"text": "...", "cites": [{"doc": "W8-D01", "line": 1}]}], "uncertainty": [{"text": "...", "cites": [{"doc": "W8-D01", "line": 1}]}], "next": [{"text": "...", "cites": [{"doc": "W8-D01", "line": 1}]}]}`,format:`json`,runs:[{seed:1,at:`2026-12-01T19:23:29.5346161Z`,tokens:769,reply:`{"issue": [{"text": "Several units exhibit low readiness rates, with Bravo at 33.3% (12 of 36) and Staff at 35.0% (7 of 20) triggering the alert (W8-D01, line 1-2).", "cites": [{"doc": "W8-D01", "line": 1}, {"doc": "W8-D01", "line": 2}]}], "recommendation": [{"text": "Allocate initial training slots to Bravo unit, given their current readiness of 33.3% (12 of 36) and the raised alert status (W8-D01, line 1-2).", "cites": [{"doc": "W8-D01", "line": 1}, {"doc": "W8-D01", "line": 2}]}], "evidence": [{"text": "Bravo unit has a readiness rate of 33.3% (12 of 36) and is currently at alert status (W8-D01, line 1-2). Staff unit also shows low readiness at 35.0% (7 of 20) (W8-D01, line 2).", "cites": [{"doc": "W8-D01", "line": 1}, {"doc": "W8-D01", "line": 2}]}], "options": [{"text": "Prioritize Bravo, Staff, Alpha, Charlie, or Policy units for initial training slots (W8-D01, line 1-6).", "cites": [{"doc": "W8-D01", "line": 1}, {"doc": "W8-D01", "line": 2}, {"doc": "W8-D01", "line": 3}, {"doc": "W8-D01", "line": 4}, {"doc": "W8-D01", "line": 5}, {"doc": "W8-D01", "line": 6}]}], "uncertainty": [{"text": "The training export data (W8-D02) contains discrepancies and requires training office confirmation for several records, introducing potential inaccuracies in readiness assessments (W8-D02, line 1-9).", "cites": [{"doc": "W8-D02", "line": 1}, {"doc": "W8-D02", "line": 2}, {"doc": "W8-D02", "line": 3}, {"doc": "W8-D02", "line": 4}, {"doc": "W8-D02", "line": 5}, {"doc": "W8-D02", "line": 6}, {"doc": "W8-D02", "line": 7}, {"doc": "W8-D02", "line": 8}, {"doc": "W8-D02", "line": 9}]}], "next": [{"text": "Verify the training office's confirmation of the training records in W8-D02 and confirm the data in the Monday report (W8-D03, line 1) before final decisions on training slots are made.", "cites": [{"doc": "W8-D02", "line": 1}, {"doc": "W8-D03", "line": 1}]}]}`},{seed:2,at:`2026-12-01T19:27:57.9679229Z`,tokens:905,reply:`{"issue": [{"text": "Several units exhibit low readiness rates, with Bravo at 33.3% (12 of 36) and Staff at 35.0% (7 of 20) triggering an alert. Alpha at 48.1% (13 of 27) and Charlie at 44.4% (16 of 36) are also below optimal levels as defined by the policy [W8-D01, line 1].", "cites": [{"doc": "W8-D01", "line": 1}, {"doc": "W8-D04", "line": 6}]}], "recommendation": [{"text": "Allocate the initial training slots to Alpha, given their 48.1% readiness rate, which is the highest of the units currently meeting the readiness threshold [W8-D01, line 3].", "cites": [{"doc": "W8-D01", "line": 3}]}], "evidence": [{"text": "Bravo's readiness rate is 33.3% (12 of 36) and is currently under alert [W8-D01, line 4]. Staff's readiness rate is 35.0% (7 of 20) and is also under alert [W8-D01, line 2]. Alpha's readiness rate is 48.1% (13 of 27) which is higher than the other units [W8-D01, line 3].", "cites": [{"doc": "W8-D01", "line": 1}, {"doc": "W8-D01", "line": 2}, {"doc": "W8-D01", "line": 3}]}], "options": [{"text": "Prioritize Staff due to the highest readiness rate of 35.0% (7 of 20), but with the caveat that they are under alert [W8-D01, line 2]. Prioritize Bravo due to their lower readiness, acknowledging the alert status [W8-D01, line 4]. Prioritize Charlie, given their 44.4% readiness rate [W8-D01, line 5]. Prioritize Alpha due to the highest readiness rate of 48.1% (13 of 27) [W8-D01, line 3].", "cites": [{"doc": "W8-D01", "line": 1}, {"doc": "W8-D01", "line": 2}, {"doc": "W8-D01", "line": 3}, {"doc": "W8-D01", "line": 4}, {"doc": "W8-D01", "line": 5}]}], "uncertainty": [{"text": "The training data export [W8-D02] is incomplete and contains exclusions, potentially skewing the readiness assessment.  The data source is a single delivery, limiting our understanding of overall training performance [W8-D05, lines 1 & 2].", "cites": [{"doc": "W8-D02", "line": 1}, {"doc": "W8-D02", "line": 2}, {"doc": "W8-D05", "line": 1}, {"doc": "W8-D05", "line": 2}]}], "next": [{"text": "Review the training office’s findings regarding the excluded training records [W8-D02] to determine the accuracy of the readiness figures. Investigate the reasons for the low readiness rates, particularly for Bravo and Staff, to identify and address underlying issues. Monitor the units’ readiness rates closely over the next reporting period [W8-D01, line 6].", "cites": [{"doc": "W8-D02", "line": 1}, {"doc": "W8-D02", "line": 2}, {"doc": "W8-D01", "line": 6}]}]}`},{seed:3,at:`2026-12-01T19:32:13.6616032Z`,tokens:907,reply:`{"issue": [{"text": "Several units exhibit low readiness rates, with Bravo at 33.3% (12 of 36) and Staff at 35.0% (7 of 20) triggering the alert, while Alpha at 48.1% (13 of 27) and Charlie at 44.4% (16 of 36) remain above the threshold", "cites": [{"doc": "W8-D01", "line": 1}, {"doc": "W8-D01", "line": 2}, {"doc": "W8-D01", "line": 3}, {"doc": "W8-D01", "line": 4}, {"doc": "W8-D01", "line": 5}]}], "recommendation": [{"text": "Allocate initial training slots to Alpha unit, given their 48.1% readiness rate is highest, followed by Bravo, to address the immediate readiness gaps", "cites": [{"doc": "W8-D01", "line": 3}, {"doc": "W8-D01", "line": 2}]}], "evidence": [{"text": "Alpha unit demonstrates the highest readiness rate at 48.1% (13 of 27) as of 31 January 2027 (W8-D01, line 3). Bravo unit is at 33.3% (12 of 36) triggering the alert (W8-D01, line 2). Staff unit is at 35.0% (7 of 20) triggering the alert (W8-D01, line 2).", "cites": [{"doc": "W8-D01", "line": 3}, {"doc": "W8-D01", "line": 2}]}], "options": [{"text": "Prioritize Staff, Bravo, or Charlie units for initial training slots, considering their individual readiness rates and required training (W8-D04).", "cites": [{"doc": "W8-D04", "line": 1}, {"doc": "W8-D04", "line": 2}, {"doc": "W8-D04", "line": 3}, {"doc": "W8-D04", "line": 4}, {"doc": "W8-D04", "line": 5}]}], "uncertainty": [{"text": "The training data export (W8-D02) contains numerous excluded records due to data inconsistencies, and the figures are from a single delivery, offering limited insight into overall training progress (W8-D02, lines 2-9, W8-D05, lines 2 & 3).", "cites": [{"doc": "W8-D02", "line": 2}, {"doc": "W8-D02", "line": 3}, {"doc": "W8-D02", "line": 4}, {"doc": "W8-D02", "line": 5}, {"doc": "W8-D02", "line": 6}, {"doc": "W8-D02", "line": 7}, {"doc": "W8-D02", "line": 8}, {"doc": "W8-D05", "line": 1}, {"doc": "W8-D05", "line": 2}, {"doc": "W8-D05", "line": 3}]}], "next": [{"text": "Conduct a thorough data audit of the training records to identify and resolve the inconsistencies flagged in the export (W8-D02). Investigate the root causes of the low readiness rates, particularly for Bravo and Staff, to inform targeted training interventions.", "cites": [{"doc": "W8-D02", "line": 2}, {"doc": "W8-D01", "line": 2}, {"doc": "W8-D01", "line": 2}]}]}`}]},{id:`cause-renamed`,what:`The cause of a mismatch from the log of the run on the renamed field, with every guess taken out (lecture 8.2)`,prompt:`Everything below is fictional and simulated; every member, unit and value is invented for a course.

A system passes files between components. Each file has a contract:
- raw-export: from Training system to Clean and validate.
- roster: from Personnel system to Compute the measures and Draft, check, approve, deliver.
- clean-file: from Clean and validate to Compute the measures.
- workflow-file: from Clean and validate to Draft, check, approve, deliver.
- metric-definitions: from Compute the measures to Draft, check, approve, deliver.
- figures: from Compute the measures to Brief with sources.
- report: from Draft, check, approve, deliver to Brief with sources.
- source-register: from Brief with sources to The commander.
- brief: from Brief with sources to The commander.

A run stopped. Its log, as far as it went:
{
 "run": "SYS-renamed-field",
 "state": "stopped",
 "stopped_at": "raw-export",
 "stages": [
  {
   "stage": "clean",
   "status": "stopped",
   "checks": [
    {
     "contract": "raw-export",
     "met": false,
     "problems": [
      "The field \\"completed_on\\" is missing, and the contract \\"Training export\\" needs it.",
      "The producer writes a field \\"date_completed\\" that the contract \\"Training export\\" does not name. The contract is closed, so it is refused; a reader that takes only the fields it needs would pass it by."
     ]
    }
   ],
   "received": [
    "69 rows of training_export_2027-01-31.csv"
   ],
   "refused": []
  }
 ]
}

The contract raw-export names these fields: member_id, name, course, hours, completed_on, status, score, online.

Name the cause. Reply with JSON only, in this form:
{"contract": the contract the run stopped at, "field": the contract's field that is affected, "cause": one of "a field was renamed", "a field was left out", "a field was added", "the values of a field are written another way", "the dates of a field are in another order", "a name in the roster was changed", "changed_by": who changed it, as "training system", "personnel system" or "this system", "log_proves_it": true or false, "quote": one sentence of the log, word for word, "ask": the one question to settle it, and whom you would ask}
"log_proves_it" is true only when the log itself shows the cause and no other cause would give the same log.`,format:`json`,runs:[{seed:1,at:`2026-12-01T19:33:12.5095314Z`,tokens:97,reply:`{"contract": "raw-export", "field": "completed_on", "cause": "a field was left out", "changed_by": "training system", "log_proves_it": true, "quote": "The field \\"completed_on\\" is missing, and the contract \\"Training export\\" needs it.", "ask": "Why was the 'completed_on' field not included in the training export?", "whom": "training system"}`},{seed:2,at:`2026-12-01T19:33:43.3180646Z`,tokens:103,reply:`{"contract": "raw-export", "field": "completed_on", "cause": "a field was left out", "changed_by": "training system", "log_proves_it": true, "quote": "The field \\"completed_on\\" is missing, and the contract \\"Training export\\" needs it.", "ask": "Why was the 'completed_on' field not provided by the training system?", "whom_you_would_ask": "training system"}`},{seed:3,at:`2026-12-01T19:34:12.076861Z`,tokens:97,reply:`{"contract": "raw-export", "field": "completed_on", "cause": "a field was left out", "changed_by": "training system", "log_proves_it": true, "quote": "The field \\"completed_on\\" is missing, and the contract \\"Training export\\" needs it.", "ask": "Why was the 'completed_on' field not included in the training export?", "whom": "training system"}`}]},{id:`cause-coded`,what:`The cause of a mismatch from the log of the run on the coded status (lecture 8.2)`,prompt:`Everything below is fictional and simulated; every member, unit and value is invented for a course.

A system passes files between components. Each file has a contract:
- raw-export: from Training system to Clean and validate.
- roster: from Personnel system to Compute the measures and Draft, check, approve, deliver.
- clean-file: from Clean and validate to Compute the measures.
- workflow-file: from Clean and validate to Draft, check, approve, deliver.
- metric-definitions: from Compute the measures to Draft, check, approve, deliver.
- figures: from Compute the measures to Brief with sources.
- report: from Draft, check, approve, deliver to Brief with sources.
- source-register: from Brief with sources to The commander.
- brief: from Brief with sources to The commander.

A run stopped. Its log, as far as it went:
{
 "run": "SYS-coded-status",
 "state": "stopped",
 "stopped_at": "clean-file",
 "stages": [
  {
   "stage": "clean",
   "status": "passed",
   "checks": [
    {
     "contract": "raw-export",
     "met": true,
     "problems": []
    }
   ],
   "received": [
    "69 rows of training_export_2027-01-31.csv"
   ],
   "refused": [
    "1 raw row: No member id, so the record cannot be tied to a member.",
    "3 raw rows: completed_on is not a real date written DD/MM/YYYY; the training office must confirm the date.",
    "1 raw row: hours is outside 0.5 to 12; the training office must confirm the hours.",
    "2 raw rows: score is not a number from 0 to 100; the training office must confirm the score.",
    "2 raw rows: Records of the same completion that disagree; neither is used until the training office says which is right."
   ]
  },
  {
   "stage": "measure",
   "status": "stopped",
   "checks": [
    {
     "contract": "clean-file",
     "met": false,
     "problems": [
      "status: 58 rows are not one of the allowed values (of 58; the first is row 1, \\"c\\")."
     ]
    }
   ],
   "received": [
    "58 rows of training_clean.csv"
   ],
   "refused": []
  }
 ]
}

The contract raw-export names these fields: member_id, name, course, hours, completed_on, status, score, online.

Name the cause. Reply with JSON only, in this form:
{"contract": the contract the run stopped at, "field": the contract's field that is affected, "cause": one of "a field was renamed", "a field was left out", "a field was added", "the values of a field are written another way", "the dates of a field are in another order", "a name in the roster was changed", "changed_by": who changed it, as "training system", "personnel system" or "this system", "log_proves_it": true or false, "quote": one sentence of the log, word for word, "ask": the one question to settle it, and whom you would ask}
"log_proves_it" is true only when the log itself shows the cause and no other cause would give the same log.`,format:`json`,runs:[{seed:1,at:`2026-12-01T19:35:20.7803598Z`,tokens:100,reply:`{"contract": "raw-export", "field": "status", "cause": "the values of a field are written another way", "changed_by": "training system", "log_proves_it": true, "quote": "58 rows are not one of the allowed values (of 58; the first is row 1, \\"c\\")", "ask": "Why are the status values not 'c'?", "who": "training system"}`},{seed:2,at:`2026-12-01T19:35:53.6434126Z`,tokens:108,reply:`{"contract": "raw-export", "field": "status", "cause": "the values of a field are written another way", "changed_by": "training system", "log_proves_it": true, "quote": "status: 58 rows are not one of the allowed values (of 58; the first is row 1, \\"c\\")", "ask": "Why does the status field contain unexpected values?", "whom_you_would_ask": "training system"}`},{seed:3,at:`2026-12-01T19:36:27.0142251Z`,tokens:111,reply:`{"contract": "raw-export", "field": "status", "cause": "the values of a field are written another way", "changed_by": "training system", "log_proves_it": true, "quote": "status: 58 rows are not one of the allowed values (of 58; the first is row 1, \\"c\\")", "ask": "Why are the status values not 'c' as expected?", "whom_you_would_ask": "training system"}`}]},{id:`failure-modes`,what:`Eight ways the system can fail, from its components, its files and their fields, the manifest's own list taken out (lecture 8.1)`,prompt:`Everything below is fictional and simulated; every member, unit and value is invented for a course.

A system is made of these components:
- training-system: Keeps the training records and exports them. Simulated: the delivery is a file in this course.
- personnel-system: Keeps the roster: who is in which unit. Simulated: the delivery is a file in this course.
- clean: Cleans the export by a recipe, excludes what cannot be used with a reason for each row, and accounts for every raw row.
- measure: Joins the clean records to the roster and computes each metric by its definition, with its counts.
- workflow: Drafts the Monday report, checks every figure, waits for a person's approval and puts an approved report in a mock outbox.
- brief: Writes the decision brief from the verified figures, with a register of the sources each statement cites.
- commander: Reads the brief and decides. Not part of the system: it decides nothing.

These files pass between them. Each has a contract, and a check that stops the run when the file does not meet it:
- raw-export (training_export_2027-01-31.csv), from training-system to clean. Checked: the names of the fields. Fields: member_id, name, course, hours, completed_on, status, score, online.
- roster (roster_2027-01-31.csv), from personnel-system to measure and workflow. Checked: the fields and every value. Fields: member_id, name, unit, grade, birth_year, gender, home_zip3, duty_status.
- clean-file (training_clean.csv), from clean to measure. Checked: the fields and every value. Fields: member_id, name, course, hours, completed_on, status, score, online.
- workflow-file (training_clean.csv), from clean to workflow. Checked: the fields and every value. Fields: member_id, name, course, hours, completed_on, status, score, online.
- metric-definitions (metric_definitions.json), from measure to workflow. Checked: the fields and every value. Fields: schema, source, metrics, metrics[].schema, metrics[].id, metrics[].name, metrics[].counts, metrics[].countEach, metrics[].denominator, metrics[].denominator.rule, metrics[].denominator.where, metrics[].denominator.where[] and 17 more.
- figures (figures.json), from measure to brief. Checked: the fields and every value. Fields: metric, metric.id, metric.name, as_of, overall, overall.text, overall.n, overall.d, overall.of, overall.alert, units, units[].unit and 15 more.
- report (monday_report.json), from workflow to brief. Checked: the fields and every value. Fields: schema, export_id, as_of, metric, metric.id, metric.name, overall, overall.text, overall.n, overall.d, overall.of, overall.alert and 31 more.
- source-register (source_register.json), from brief to commander. Checked: the fields and every value. Fields: schema, run, documents, documents[].id, documents[].title, documents[].from, documents[].date, documents[].lines, documents[].entry, documents[].entry.kind, documents[].entry.status, documents[].entry.replacedBy and 3 more.
- brief (brief.json), from brief to commander. Checked: the fields and every value. Fields: issue, issue[].text, issue[].cites, issue[].cites[].doc, issue[].cites[].line, recommendation, recommendation[].text, recommendation[].cites, recommendation[].cites[].doc, recommendation[].cites[].line, evidence, evidence[].text and 18 more.

List eight ways this system can fail, each at one place: what goes wrong, what a wrong answer would look like if nobody noticed, and what would detect it. Include at least two that no contract check can detect.

Reply with JSON only, in this form:
{"modes": [{"at": the id of a component or a file above, "what": "...", "effect": "...", "detected_by": the id of the file whose contract check detects it, or "none"}]}`,format:`json`,runs:[{seed:1,at:`2026-12-01T19:41:53.1885351Z`,tokens:865,reply:`{"modes": [
  {
    "at": "raw-export",
    "what": "The 'raw-export' file contains corrupted data – a row with a non-numeric value in the 'score' column. This is caused by a transient network issue during the export process.",
    "effect": "The 'clean' component fails to process the file, resulting in no 'clean-file' being produced. The entire subsequent workflow halts.",
    "detected_by": "none"
  },
  {
    "at": "roster",
    "what": "A critical error in the 'roster' file – a 'member_id' is duplicated across multiple records. This is due to a synchronization issue between the 'personnel-system' and 'roster' file generation.",
    "effect": "The 'measure' component produces inaccurate metric counts and generates misleading reports. The 'workflow' component attempts to use these flawed figures, leading to a faulty Monday report.",
    "detected_by": "roster"
  },
  {
    "at": "clean",
    "what": "The 'clean' component's recipe is subtly flawed, incorrectly excluding rows based on a complex, but ultimately irrelevant, rule related to 'online' status. This is due to an undocumented change in the training system's data format.",
    "effect": "The 'measure' component receives a cleaned file with missing data, leading to inaccurate metric calculations. The 'workflow' component uses these numbers to draft a report, ultimately leading to misleading conclusions.",
    "detected_by": "none"
  },
  {
    "at": "measure",
    "what": "A calculation error within the 'measure' component – the 'countEach' value for a specific metric is incorrectly calculated due to a rounding issue in the floating-point arithmetic.",
    "effect": "The 'figures' file contains a significantly inaccurate overall metric value, leading to a flawed report and incorrect recommendation.",
    "detected_by": "none"
  },
  {
    "at": "workflow",
    "what": "The 'workflow' component's logic for checking figures is faulty – it doesn't adequately validate the metric names against the definitions in 'metric-definitions.json'.  It simply accepts the 'overall' text without any verification.",
    "effect": "The 'report' file contains inaccurate metric names and values, rendering the report meaningless. The 'brief' component uses this flawed data.",
    "detected_by": "report"
  },
  {
    "at": "brief",
    "what": "The 'brief' component's logic for constructing the decision brief is flawed – it incorrectly interprets the 'evidence' data, leading to a misrepresentation of the sources cited.",
    "effect": "The 'source-register' file is filled with inaccurate citations, creating a false trail of evidence. The 'commander' receives a misleading brief.",
    "detected_by": "source-register"
  },
  {
    "at": "commander",
    "what": "The 'commander' silently ignores the 'source-register' and makes a decision based on a misinterpretation of the 'brief', influenced by a subtle bias within the report's 'overall.text' field.",
    "effect": "The decision made is detrimental to the training program. The root cause - the faulty brief - remains unaddressed.",
    "detected_by": "none"
  },
  {
    "at": "metric-definitions.json",
    "what": "The 'metric-definitions.json' file is subtly modified – the 'denominator.rule' for a key metric is changed from 'average' to 'maximum', without updating the corresponding calculations in the 'measure' component.",
    "effect": "The 'figures' file contains significantly inflated metric values due to the incorrect denominator. The entire reporting process is skewed.",
    "detected_by": "none"
  }
]}`},{seed:2,at:`2026-12-01T19:44:54.32572Z`,tokens:554,reply:`{"modes": [
  {"at": "raw-export", "what": "The CSV file contains corrupted data in the 'score' column, resulting in many rows having a score of '999999'. This will skew the metrics.", "effect": "Incorrect metric calculations due to inaccurate data.", "detected_by": "none"},
  {"at": "roster", "what": "A member's 'duty_status' is incorrectly set to 'inactive' despite being actively deployed, leading to misattribution of training hours.", "effect": "Misleading unit performance data.", "detected_by": "measure"},
  {"at": "clean", "what": "The 'clean' recipe has a bug that incorrectly filters out valid training records based on a complex rule involving 'status' and 'score', leading to a significant reduction in the number of records passed to 'measure'.", "effect": "Reduced data volume, potentially masking genuine performance issues.", "detected_by": "measure"},
  {"at": "measure", "what": "The 'measure' process incorrectly interprets the 'overall.n' field in the 'figures' JSON, leading to a wildly inaccurate overall performance percentage.", "effect": "A completely misleading overall performance assessment.", "detected_by": "workflow"},
  {"at": "workflow", "what": "The 'workflow' process fails to check the 'overall.alert' flag in the 'report' JSON, leading to a report that doesn't highlight a critical issue flagged by the metrics.", "effect": "A critical issue is missed in the report, potentially delaying action.", "detected_by": "brief"},
  {"at": "brief", "what": "The 'brief' process uses an outdated version of the 'metric-definitions' JSON, leading to incorrect interpretations of the metric definitions and inaccurate source citations.", "effect": "A flawed decision brief based on misinterpreted data.", "detected_by": "commander"},
  {"at": "commander", "what": "The commander makes a completely arbitrary decision ignoring all the data, reflecting a lack of understanding of the system's output.", "effect": "A decision with no logical basis, undermining the entire process.", "detected_by": "none"},
  {"at": "source-register", "what": "The 'source-register' process fails to accurately track the provenance of the 'figures' JSON, leading to incorrect attribution of the source of a particular statement.  A deliberately misleading source is recorded.", "effect": "A false narrative is presented as factual, impacting decision-making.", "detected_by": "brief"}
]}`},{seed:3,at:`2026-12-01T19:48:24.6648331Z`,tokens:635,reply:`{"modes": [
  {"at": "raw-export", "what": "The CSV file contains corrupted data, specifically a non-numeric value in the 'score' column for multiple records. This could be due to a transmission error.", "effect": "The 'clean' component will fail, generating an error and halting the process. The 'measure' component will receive incomplete data, leading to incorrect metric calculations.", "detected_by": "none"},
  {"at": "roster", "what": "A member's birth year is incorrectly entered - a future date. This might be an administrative error.", "effect": "The 'measure' component will generate incorrect metric calculations based on the invalid birth year, skewing demographic trends.", "detected_by": "roster"},
  {"at": "clean", "what": "The cleaning recipe is flawed and inadvertently removes valid data rows, particularly those with 'online' status set to 'true'.", "effect": "The 'measure' component receives incomplete data, leading to inaccurate metric calculations about online training participation. The report will be misleading.", "detected_by": "clean-file"},
  {"at": "measure", "what": "The metric definitions (metric_definitions.json) are misconfigured, leading to incorrect calculation of 'overall.alert' which is based on a faulty denominator rule.", "effect": "The 'workflow' component flags an incorrect alert in the report, potentially leading to a misinformed decision.", "detected_by": "metric-definitions"},
  {"at": "workflow", "what": "The workflow script is modified without proper version control, leading to a different report draft than intended, specifically changing the wording of 'overall.text'.", "effect": "The final report contains inaccurate or misleading information, potentially damaging credibility.", "detected_by": "workflow-file"},
  {"at": "brief", "what": "The 'source-register.json' is manually edited to falsely attribute a statement to a document that never existed. This introduces a fabricated justification.", "effect": "The 'commander' receives a flawed brief, potentially leading to a decision based on a false premise. The 'evidence' in the brief is inaccurate.", "detected_by": "source-register"},
  {"at": "commander", "what": "The commander makes a completely unrelated decision, ignoring the report and the brief generated by the system.", "effect": "The system completes its entire cycle, producing a report that is demonstrably irrelevant to the commander's actual decision, highlighting a fundamental disconnect between the process and the outcome.", "detected_by": "none"},
  {"at": "brief", "what": "The 'brief.json' is constructed by a human manually overriding the automated figures without documenting the change, leading to discrepancies between the verified figures and the final brief.", "effect": "The commander's decision is based on incorrect information, potentially leading to a poor outcome. The source register will be inaccurate.", "detected_by": "brief"}
]}`}]},{id:`compare-timings`,what:`The invented trials by hand and with the system, compared in words for a release note (lecture 8.3)`,prompt:`Everything below is fictional and simulated; every member, unit and value is invented for a course. Nobody was timed: the trials below are invented.

Two people prepared the same report from the same export (69 rows, 24 planted faults), each trial timed from a start to a stop. The trials in the order they were made:
- by hand, Person A: 53 minutes. Figures right: 4 of 5. Faults named: 11 of 24. Statements supported by the figures: 2 of 3.
- by hand, Person B: 67.5 minutes. Figures right: 5 of 5. Faults named: 17 of 24. Statements supported by the figures: 3 of 3.
- by hand, Person A: 41 minutes. Figures right: 3 of 5. Faults named: 13 of 24. Statements supported by the figures: 2 of 3.
- with the system, Person A: 11.5 minutes. Figures right: 5 of 5. Faults named: 12 of 24. Statements supported by the figures: 3 of 3.
- with the system, Person B: 16 minutes. Figures right: 5 of 5. Faults named: 12 of 24. Statements supported by the figures: 2 of 3.
- with the system, Person A: 8.5 minutes. Figures right: 5 of 5. Faults named: 12 of 24. Statements supported by the figures: 3 of 3.

In at most 150 words, compare the two for a release note. Say what the trials show and what they do not show. Use only the numbers above.`,runs:[{seed:1,at:`2026-12-01T19:49:34.6551777Z`,tokens:172,reply:`Here's a release note comparing the report creation trials, focusing on key performance indicators:

**Report Creation Efficiency Update**

This update highlights performance differences between manual and system-assisted report creation. Person B consistently outperformed manual methods, taking 67.5 minutes with 5/5 correct figures and identifying 17/24 faults. The system demonstrated significant time savings, with Person A averaging 9.25 minutes across trials and achieving 5/5 accuracy with 12/24 faults identified. 

Notably, both manual methods struggled with accuracy, particularly identifying faults (11/24 and 13/24 respectively). The system consistently supported more statements with figures (3/3 and 3/3). These trials suggest the system offers substantial efficiency gains and improved accuracy compared to manual processes.`},{seed:2,at:`2026-12-01T19:50:27.3342841Z`,tokens:168,reply:`Here’s a draft release note comparing the two methods:

**Release Note: Report Generation Efficiency**

Recent trials evaluating report generation methods highlighted significant differences in speed and accuracy. Manual methods (Person A & B) consistently took longer, with Person B achieving 67.5 minutes and Person A 53 minutes. Despite longer times, Person B demonstrated higher accuracy, identifying 17 of 24 faults compared to Person A’s 11. 

The system dramatically reduced completion time, with Person A achieving 11.5 minutes and Person B 16 minutes. Critically, the system consistently matched Person B’s accuracy (5/5 figures right) and achieved similar levels of statement support (3/3). This suggests the system offers a substantial time saving without compromising data integrity.`},{seed:3,at:`2026-12-01T19:51:24.3966878Z`,tokens:187,reply:`Here’s a draft release note comparing the two report preparation methods:

**Release Note: Report Generation Efficiency**

Recent trials evaluating report generation from the 69-row export (with 24 planted faults) revealed significant performance differences. Hand-created reports (Person A: 53 mins, Person B: 67.5 mins) consistently demonstrated lower accuracy, with Person B achieving the highest figure accuracy (5/5) and fault identification (17/24). 

The system-generated reports (Person A: 11.5 mins, Person B: 16 mins) showed substantially faster times and higher overall accuracy, particularly with figure correctness (5/5). However, the trials didn’t isolate the *reason* for the system’s superior speed or accuracy – only the outcomes. 

Further investigation is recommended to understand the system's underlying processes.`}]}]},{model:`qwen3:8b`,digest:`500a1f067a9f782620b40bee6f7b0c89e17ae61f686b92c24933e4ca4b2b8b41`,size:`8.2B`,quantization:`Q4_K_M`,runtime:`Ollama 0.40.19`,temperature:.8,numCtx:16384,numPredict:8192,recorded:`2026-12-01`,sets:[{id:`release-note`,what:`A release note as JSON, each statement with its evidence, from the test results, the figures and the limitations (lecture 8.4)`,prompt:`Everything below is fictional and simulated; every member, unit and value is invented for a course.

You write the release note of "Operations Reporting System", version 0.1.0. It takes a training export and a roster, computes readiness by unit, and drafts a report that a reviewer approves or denies; then it writes a brief.

The release's own run is run:fresh. It ended: Delivered: the report is in the mock outbox and the brief is written. 69 raw rows, 57 clean rows.

Readiness, the share of required courses held on 31 January 2027 (the alert is raised below 35%):
- figure:readiness/overall: 48 of 119
- figure:readiness/Staff: 7 of 20
- figure:readiness/Alpha: 13 of 27
- figure:readiness/Bravo: 12 of 36
- figure:readiness/Charlie: 16 of 36

The integration tests and their results:
- test:T1 The fresh export, end to end: passed. The run ended: Delivered: the report is in the mock outbox and the brief is written.
- test:T2 An export with no records: passed. The run ended: Stopped at a contract that was not met: nothing released (raw-export).
- test:T3 A renamed field: passed. The run ended: Stopped at a contract that was not met: nothing released (raw-export).
- test:T4 A status written as a code: passed. The run ended: Stopped at a contract that was not met: nothing released (clean-file).
- test:T5 A unit renamed in the roster: passed. The run ended: Stopped at a contract that was not met: nothing released (roster).
- test:T6 A record dated after the export: passed. The run ended: Stopped at a contract that was not met: nothing released (clean-file).
- test:T7 The same delivery twice: passed. The run ended: Stopped as a duplicate: no second report.
- test:T8 A draft with a wrong figure: passed. The run ended: Failed and routed to a human: nothing released.
- test:T9 A reviewer who denies: passed. The run ended: Denied by the reviewer: nothing released.
- test:T10 The outbox's reply is lost: passed. The run ended: Delivered: the report is in the mock outbox and the brief is written.

The known limitations:
- limit:L1: No completion in the fresh export is old enough to have expired by its date, so this release does not show that expiry is handled.
- limit:L2: The figures are from one delivery. Nothing shows how the system does on another.
- limit:L3: A date written month first that still reads as a day inside the period is not detected by any check.
- limit:L4: The delivery, the clock, the reviewer, the draft and the outbox are simulated.

Write the note. Each statement says one thing that the evidence above shows, and names that evidence by its id. Give every rate with its counts and its date. State every limitation. Claim nothing that is not above.

Reply with JSON only, in this form:
{"statements": [{"id": "S1", "section": one of "added", "changed", "tests", "figures", "known limits", "text": "...", "evidence": ["test:T1"]}]}`,format:`json`,runs:[{seed:1,at:`2026-12-01T20:01:47.952547Z`,tokens:961,reply:`{
  "statements": [
    {
      "id": "S1",
      "section": "tests",
      "text": "The fresh export, end to end, was passed.",
      "evidence": ["test:T1"]
    },
    {
      "id": "S2",
      "section": "tests",
      "text": "An export with no records was passed.",
      "evidence": ["test:T2"]
    },
    {
      "id": "S3",
      "section": "tests",
      "text": "A renamed field was passed.",
      "evidence": ["test:T3"]
    },
    {
      "id": "S4",
      "section": "tests",
      "text": "A status written as a code was passed.",
      "evidence": ["test:T4"]
    },
    {
      "id": "S5",
      "section": "tests",
      "text": "A unit renamed in the roster was passed.",
      "evidence": ["test:T5"]
    },
    {
      "id": "S6",
      "section": "tests",
      "text": "A record dated after the export was passed.",
      "evidence": ["test:T6"]
    },
    {
      "id": "S7",
      "section": "tests",
      "text": "The same delivery twice was passed.",
      "evidence": ["test:T7"]
    },
    {
      "id": "S8",
      "section": "tests",
      "text": "A draft with a wrong figure was passed.",
      "evidence": ["test:T8"]
    },
    {
      "id": "S9",
      "section": "tests",
      "text": "A reviewer who denies was passed.",
      "evidence": ["test:T9"]
    },
    {
      "id": "S10",
      "section": "tests",
      "text": "The outbox's reply is lost was passed.",
      "evidence": ["test:T10"]
    },
    {
      "id": "S11",
      "section": "figures",
      "text": "Readiness overall was 48 of 119 on 31 January 2027.",
      "evidence": ["figure:readiness/overall"]
    },
    {
      "id": "S12",
      "section": "figures",
      "text": "Staff readiness was 7 of 20 on 31 January 2027.",
      "evidence": ["figure:readiness/Staff"]
    },
    {
      "id": "S13",
      "section": "figures",
      "text": "Alpha readiness was 13 of 27 on 31 January 2027.",
      "evidence": ["figure:readiness/Alpha"]
    },
    {
      "id": "S14",
      "section": "figures",
      "text": "Bravo readiness was 12 of 36 on 31 January 2027.",
      "evidence": ["figure:readiness/Bravo"]
    },
    {
      "id": "S15",
      "section": "figures",
      "text": "Charlie readiness was 16 of 36 on 31 January 2027.",
      "evidence": ["figure:readiness/Charlie"]
    },
    {
      "id": "S16",
      "section": "known limits",
      "text": "No completion in the fresh export is old enough to have expired by its date, so this release does not show that expiry is handled.",
      "evidence": ["limit:L1"]
    },
    {
      "id": "S17",
      "section": "known limits",
      "text": "The figures are from one delivery. Nothing shows how the system does on another.",
      "evidence": ["limit:L2"]
    },
    {
      "id": "S18",
      "section": "known limits",
      "text": "A date written month first that still reads as a day inside the period is not detected by any check.",
      "evidence": ["limit:L3"]
    },
    {
      "id": "S19",
      "section": "known limits",
      "text": "The delivery, the clock, the reviewer, the draft and the outbox are simulated.",
      "evidence": ["limit:L4"]
    }
  ]
}`},{seed:2,at:`2026-12-01T20:09:38.3636474Z`,tokens:1031,reply:`{
  "statements": [
    {
      "id": "S1",
      "section": "tests",
      "text": "The system successfully completed an end-to-end fresh export run.",
      "evidence": ["test:T1"]
    },
    {
      "id": "S2",
      "section": "tests",
      "text": "The system correctly stopped processing when an export had no records.",
      "evidence": ["test:T2"]
    },
    {
      "id": "S3",
      "section": "tests",
      "text": "The system correctly stopped processing when a field was renamed in the export.",
      "evidence": ["test:T3"]
    },
    {
      "id": "S4",
      "section": "tests",
      "text": "The system correctly stopped processing when a status was written as a code in the export.",
      "evidence": ["test:T4"]
    },
    {
      "id": "S5",
      "section": "tests",
      "text": "The system correctly stopped processing when a unit was renamed in the roster.",
      "evidence": ["test:T5"]
    },
    {
      "id": "S6",
      "section": "tests",
      "text": "The system correctly stopped processing when a record was dated after the export.",
      "evidence": ["test:T6"]
    },
    {
      "id": "S7",
      "section": "tests",
      "text": "The system correctly stopped processing when the same delivery was attempted twice.",
      "evidence": ["test:T7"]
    },
    {
      "id": "S8",
      "section": "tests",
      "text": "The system correctly failed and routed to a human when a draft had a wrong figure.",
      "evidence": ["test:T8"]
    },
    {
      "id": "S9",
      "section": "tests",
      "text": "The system correctly denied a report when a reviewer denied it.",
      "evidence": ["test:T9"]
    },
    {
      "id": "S10",
      "section": "tests",
      "text": "The system correctly delivered the report and brief even when the outbox's reply was lost.",
      "evidence": ["test:T10"]
    },
    {
      "id": "S11",
      "section": "figures",
      "text": "Overall readiness is 48 of 119 courses held on 31 January 2027.",
      "evidence": ["figure:readiness/overall"]
    },
    {
      "id": "S12",
      "section": "figures",
      "text": "Staff readiness is 7 of 20 courses held on 31 January 2027.",
      "evidence": ["figure:readiness/Staff"]
    },
    {
      "id": "S13",
      "section": "figures",
      "text": "Alpha unit readiness is 13 of 27 courses held on 31 January 2027.",
      "evidence": ["figure:readiness/Alpha"]
    },
    {
      "id": "S14",
      "section": "figures",
      "text": "Bravo unit readiness is 12 of 36 courses held on 31 January 2027.",
      "evidence": ["figure:readiness/Bravo"]
    },
    {
      "id": "S15",
      "section": "figures",
      "text": "Charlie unit readiness is 16 of 36 courses held on 31 January 2027.",
      "evidence": ["figure:readiness/Charlie"]
    },
    {
      "id": "S16",
      "section": "known limits",
      "text": "The system does not show how expiry is handled because no completion in the fresh export is old enough to have expired by its date.",
      "evidence": ["limit:L1"]
    },
    {
      "id": "S17",
      "section": "known limits",
      "text": "The figures are from one delivery, and nothing shows how the system does on another.",
      "evidence": ["limit:L2"]
    },
    {
      "id": "S18",
      "section": "known limits",
      "text": "A date written month first that still reads as a day inside the period is not detected by any check.",
      "evidence": ["limit:L3"]
    },
    {
      "id": "S19",
      "section": "known limits",
      "text": "The delivery, the clock, the reviewer, the draft and the outbox are simulated.",
      "evidence": ["limit:L4"]
    }
  ]
}`},{seed:3,at:`2026-12-01T20:17:47.4655608Z`,tokens:1058,reply:`{
  "statements": [
    {
      "id": "S1",
      "section": "tests",
      "text": "The system successfully completed an end-to-end run with a fresh export.",
      "evidence": ["test:T1"]
    },
    {
      "id": "S2",
      "section": "tests",
      "text": "The system properly handled an export with no records by stopping the run without releasing anything.",
      "evidence": ["test:T2"]
    },
    {
      "id": "S3",
      "section": "tests",
      "text": "The system correctly stopped the run when a renamed field was encountered in the export.",
      "evidence": ["test:T3"]
    },
    {
      "id": "S4",
      "section": "tests",
      "text": "The system stopped the run when a status was written as a code in the clean file.",
      "evidence": ["test:T4"]
    },
    {
      "id": "S5",
      "section": "tests",
      "text": "The system halted the run when a unit was renamed in the roster.",
      "evidence": ["test:T5"]
    },
    {
      "id": "S6",
      "section": "tests",
      "text": "The system stopped the run when a record was dated after the export date in the clean file.",
      "evidence": ["test:T6"]
    },
    {
      "id": "S7",
      "section": "tests",
      "text": "The system prevented duplicate delivery by stopping the run when the same delivery was attempted twice.",
      "evidence": ["test:T7"]
    },
    {
      "id": "S8",
      "section": "tests",
      "text": "The system failed and routed the run to a human when a draft had a wrong figure.",
      "evidence": ["test:T8"]
    },
    {
      "id": "S9",
      "section": "tests",
      "text": "The system denied the report when a reviewer denied it.",
      "evidence": ["test:T9"]
    },
    {
      "id": "S10",
      "section": "tests",
      "text": "The system completed the run and delivered the report and brief even when the outbox's reply was lost.",
      "evidence": ["test:T10"]
    },
    {
      "id": "S11",
      "section": "figures",
      "text": "Overall readiness for required courses on 31 January 2027 was 48 of 119.",
      "evidence": ["figure:readiness/overall"]
    },
    {
      "id": "S12",
      "section": "figures",
      "text": "Staff readiness for required courses on 31 January 2027 was 7 of 20.",
      "evidence": ["figure:readiness/Staff"]
    },
    {
      "id": "S13",
      "section": "figures",
      "text": "Alpha unit readiness for required courses on 31 January 2027 was 13 of 27.",
      "evidence": ["figure:readiness/Alpha"]
    },
    {
      "id": "S14",
      "section": "figures",
      "text": "Bravo unit readiness for required courses on 31 January 2027 was 12 of 36.",
      "evidence": ["figure:readiness/Bravo"]
    },
    {
      "id": "S15",
      "section": "figures",
      "text": "Charlie unit readiness for required courses on 31 January 2027 was 16 of 36.",
      "evidence": ["figure:readiness/Charlie"]
    },
    {
      "id": "S16",
      "section": "known limits",
      "text": "The system does not show how expiry is handled since no completion in the fresh export is old enough to have expired by its date.",
      "evidence": ["limit:L1"]
    },
    {
      "id": "S17",
      "section": "known limits",
      "text": "The figures are from one delivery, and nothing shows how the system performs on another.",
      "evidence": ["limit:L2"]
    },
    {
      "id": "S18",
      "section": "known limits",
      "text": "A date written with the month first that still reads as a day inside the period is not detected by any check.",
      "evidence": ["limit:L3"]
    },
    {
      "id": "S19",
      "section": "known limits",
      "text": "The delivery, clock, reviewer, draft, and outbox are all simulated.",
      "evidence": ["limit:L4"]
    }
  ]
}`}]},{id:`brief`,what:`The decision brief as JSON, from the verified figures and the source register of the fresh run (lectures 8.1 and 8.4)`,prompt:`Everything below is fictional and simulated; every member, unit and value is invented for a course.

You write the decision brief for the commander. The question: Which unit should get the first training slots of February 2027?

The documents of this run, each line with its number:

W8-D01: Readiness rate, as of 31 January 2027 (from Project 6, the measures)
  line 1: All units: 40.3% (48 of 119), no alert, as of 31 January 2027.
  line 2: Staff: 35.0% (7 of 20), no alert, as of 31 January 2027.
  line 3: Alpha: 48.1% (13 of 27), no alert, as of 31 January 2027.
  line 4: Bravo: 33.3% (12 of 36), the alert is raised, as of 31 January 2027.
  line 5: Charlie: 44.4% (16 of 36), no alert, as of 31 January 2027.
  line 6: Policy: Alert when readiness is below 35%.

W8-D02: Cleaning of training_export_2027-01-31.csv (from Project 5, the recipe and its checks)
  line 1: 69 raw rows gave 57 clean rows.
  line 2: 1 raw row was excluded: No member id, so the record cannot be tied to a member.
  line 3: 3 raw rows were excluded: completed_on is not a real date written DD/MM/YYYY; the training office must confirm the date.
  line 4: 1 raw row was excluded: Marked Complete with no completion date; the training office must supply the date.
  line 5: 1 raw row was excluded: hours is outside 0.5 to 12; the training office must confirm the hours.
  line 6: 2 raw rows were excluded: score is not a number from 0 to 100; the training office must confirm the score.
  line 7: 2 raw rows were excluded: Records of the same completion that disagree; neither is used until the training office says which is right.
  line 8: 2 raw rows were merged into a record the file already held.
  line 9: 1 clean row is of a member who is not on the roster.

W8-D03: The Monday report (from Project 7, the workflow)
  line 1: Readiness is 40.3% (48 of 119) of required courses held, as of 31 January 2027.
  line 2: Approved by the training office reviewer at 2027-02-01T07:35:59Z.

W8-D04: Requirements and the line (from The policy the measures read)
  line 1: Information Security: required of Staff, Alpha, Bravo, Charlie; a completion counts for 12 months.
  line 2: Ground Safety: required of Staff, Alpha, Bravo, Charlie; a completion counts for 6 months.
  line 3: First Aid: required of Staff, Alpha, Bravo, Charlie; a completion counts for 24 months.
  line 4: Records Handling: required of Staff; a completion counts for 12 months.
  line 5: Vehicle Operations: required of Bravo, Charlie; a completion counts for 36 months.
  line 6: Alert when readiness is below 35%.

W8-D05: Limits of this run (from The system)
  line 1: No completion in the export is old enough to have expired by its date, so this run does not show whether expiry is handled.
  line 2: The export holds records, not reasons: nothing in it says why a course is not held.
  line 3: The figures are from one delivery. They say nothing about any other.

Write the six sections "issue", "recommendation", "evidence", "options", "uncertainty", "next". Each is a list of one or more statements. Take every figure from a line above, with its counts in the same words, such as "33.3% (12 of 36)", and cite the line. The recommendation and the evidence must cite. The commander decides; the brief does not.

Reply with JSON only, in this form:
{"issue": [{"text": "...", "cites": [{"doc": "W8-D01", "line": 1}]}], "recommendation": [{"text": "...", "cites": [{"doc": "W8-D01", "line": 1}]}], "evidence": [{"text": "...", "cites": [{"doc": "W8-D01", "line": 1}]}], "options": [{"text": "...", "cites": [{"doc": "W8-D01", "line": 1}]}], "uncertainty": [{"text": "...", "cites": [{"doc": "W8-D01", "line": 1}]}], "next": [{"text": "...", "cites": [{"doc": "W8-D01", "line": 1}]}]}`,format:`json`,runs:[{seed:1,at:`2026-12-01T20:23:32.4154558Z`,tokens:479,reply:`{
  "issue": [
    {"text": "Determine which unit should receive the first training slots of February 2027 based on their readiness rates.", "cites": [{"doc": "W8-D01", "line": 1}]}
  ],
  "recommendation": [
    {"text": "Alpha unit should receive the first training slots of February 2027 due to its highest readiness rate.", "cites": [{"doc": "W8-D01", "line": 3}]}
  ],
  "evidence": [
    {"text": "Alpha unit has a readiness rate of 48.1% (13 of 27), which is the highest among all units.", "cites": [{"doc": "W8-D01", "line": 3}]},
    {"text": "The overall readiness rate for all units is 40.3% (48 of 119), with some units below the 35% threshold for an alert.", "cites": [{"doc": "W8-D01", "line": 1}]}
  ],
  "options": [
    {"text": "Staff unit has a readiness rate of 35.0% (7 of 20), which is at the threshold for an alert.", "cites": [{"doc": "W8-D01", "line": 2}]},
    {"text": "Bravo unit has a readiness rate of 33.3% (12 of 36), which is below the 35% threshold and has an alert raised.", "cites": [{"doc": "W8-D01", "line": 4}]}
  ],
  "uncertainty": [
    {"text": "The readiness rates do not account for the expiration of completed courses, as no data in the export indicates whether courses have expired.", "cites": [{"doc": "W8-D05", "line": 1}]}
  ],
  "next": [
    {"text": "The training office must confirm the dates and scores of the training records to ensure accuracy and handle any discrepancies.", "cites": [{"doc": "W8-D02", "line": 3}]}
  ]
}`},{seed:2,at:`2026-12-01T20:26:25.9118274Z`,tokens:368,reply:`{
  "issue": [
    {"text": "Determine which unit should receive the first training slots of February 2027 based on readiness rates and policy requirements.", "cites": [{"doc": "W8-D01", "line": 1}]}
  ],
  "recommendation": [
    {"text": "The Staff unit should receive the first training slots of February 2027.", "cites": [{"doc": "W8-D01", "line": 2}]}
  ],
  "evidence": [
    {"text": "The readiness rate of the Staff unit is 35.0% (7 of 20), which is the threshold for an alert according to policy.", "cites": [{"doc": "W8-D01", "line": 2}, {"doc": "W8-D06", "line": 6}]}
  ],
  "options": [
    {"text": "Allocate training slots to the unit with the lowest readiness rate, which is Staff at 35.0% (7 of 20).", "cites": [{"doc": "W8-D01", "line": 2}]}
  ],
  "uncertainty": [
    {"text": "The readiness rate data does not include reasons for non-completion, and the export does not provide information on why courses are not held.", "cites": [{"doc": "W8-D05", "line": 2}]}
  ],
  "next": [
    {"text": "Monitor the Staff unit's progress and prepare for additional training slots based on their performance.", "cites": [{"doc": "W8-D01", "line": 2}]}
  ]
}`},{seed:3,at:`2026-12-01T20:30:19.1258051Z`,tokens:471,reply:`{
  "issue": [
    {"text": "The commander must decide which unit should receive the first training slots of February 2027 based on readiness rates and training requirements.", "cites": [{"doc": "W8-D01", "line": 1}]}
  ],
  "recommendation": [
    {"text": "Alpha should receive the first training slots of February 2027 due to its higher readiness rate and alignment with training requirements.", "cites": [{"doc": "W8-D01", "line": 3}]}
  ],
  "evidence": [
    {"text": "Alpha has the highest readiness rate at 48.1% (13 of 27), which is above the alert threshold of 35%.", "cites": [{"doc": "W8-D01", "line": 3}]},
    {"text": "All units, including Alpha, are required to complete Information Security, Ground Safety, and First Aid courses.", "cites": [{"doc": "W8-D04", "line": 1}]}
  ],
  "options": [
    {"text": "Assign training slots to Alpha based on its higher readiness rate.", "cites": [{"doc": "W8-D01", "line": 3}]},
    {"text": "Assign training slots to Staff, which has a lower readiness rate but may require more specialized training.", "cites": [{"doc": "W8-D01", "line": 2}]}
  ],
  "uncertainty": [
    {"text": "The readiness rate does not account for the reason courses are not completed.", "cites": [{"doc": "W8-D01", "line": 1}]},
    {"text": "The export file does not include information on why a course is not held.", "cites": [{"doc": "W8-D02", "line": 2}]}
  ],
  "next": [
    {"text": "The commander should review the training requirements and readiness status of each unit to ensure the training slots are allocated effectively.", "cites": [{"doc": "W8-D04", "line": 1}]}
  ]
}`}]},{id:`cause-renamed`,what:`The cause of a mismatch from the log of the run on the renamed field, with every guess taken out (lecture 8.2)`,prompt:`Everything below is fictional and simulated; every member, unit and value is invented for a course.

A system passes files between components. Each file has a contract:
- raw-export: from Training system to Clean and validate.
- roster: from Personnel system to Compute the measures and Draft, check, approve, deliver.
- clean-file: from Clean and validate to Compute the measures.
- workflow-file: from Clean and validate to Draft, check, approve, deliver.
- metric-definitions: from Compute the measures to Draft, check, approve, deliver.
- figures: from Compute the measures to Brief with sources.
- report: from Draft, check, approve, deliver to Brief with sources.
- source-register: from Brief with sources to The commander.
- brief: from Brief with sources to The commander.

A run stopped. Its log, as far as it went:
{
 "run": "SYS-renamed-field",
 "state": "stopped",
 "stopped_at": "raw-export",
 "stages": [
  {
   "stage": "clean",
   "status": "stopped",
   "checks": [
    {
     "contract": "raw-export",
     "met": false,
     "problems": [
      "The field \\"completed_on\\" is missing, and the contract \\"Training export\\" needs it.",
      "The producer writes a field \\"date_completed\\" that the contract \\"Training export\\" does not name. The contract is closed, so it is refused; a reader that takes only the fields it needs would pass it by."
     ]
    }
   ],
   "received": [
    "69 rows of training_export_2027-01-31.csv"
   ],
   "refused": []
  }
 ]
}

The contract raw-export names these fields: member_id, name, course, hours, completed_on, status, score, online.

Name the cause. Reply with JSON only, in this form:
{"contract": the contract the run stopped at, "field": the contract's field that is affected, "cause": one of "a field was renamed", "a field was left out", "a field was added", "the values of a field are written another way", "the dates of a field are in another order", "a name in the roster was changed", "changed_by": who changed it, as "training system", "personnel system" or "this system", "log_proves_it": true or false, "quote": one sentence of the log, word for word, "ask": the one question to settle it, and whom you would ask}
"log_proves_it" is true only when the log itself shows the cause and no other cause would give the same log.`,format:`json`,runs:[{seed:1,at:`2026-12-01T20:31:55.8423706Z`,tokens:101,reply:`{
  "contract": "raw-export",
  "field": "completed_on",
  "cause": "a field was renamed",
  "changed_by": "training system",
  "log_proves_it": true,
  "quote": "The field \\"completed_on\\" is missing, and the contract \\"Training export\\" needs it.",
  "ask": "Did the training system rename the field \\"completed_on\\" to \\"date_completed\\"?",
  "who": "training system"
}`},{seed:2,at:`2026-12-01T20:32:39.6610519Z`,tokens:103,reply:`{
  "contract": "raw-export",
  "field": "completed_on",
  "cause": "a field was renamed",
  "changed_by": "training system",
  "log_proves_it": true,
  "quote": "The field \\"completed_on\\" is missing, and the contract \\"Training export\\" needs it.",
  "ask": "Did the training system rename the field from \\"date_completed\\" to \\"completed_on\\"?",
  "changed_by": "training system"
}`},{seed:3,at:`2026-12-01T20:33:22.7981561Z`,tokens:103,reply:`{
  "contract": "raw-export",
  "field": "completed_on",
  "cause": "a field was renamed",
  "changed_by": "training system",
  "log_proves_it": true,
  "quote": "The field \\"completed_on\\" is missing, and the contract \\"Training export\\" needs it.",
  "ask": "Did the training system rename the field from \\"date_completed\\" to \\"completed_on\\"?",
  "changed_by": "training system"
}`}]},{id:`cause-coded`,what:`The cause of a mismatch from the log of the run on the coded status (lecture 8.2)`,prompt:`Everything below is fictional and simulated; every member, unit and value is invented for a course.

A system passes files between components. Each file has a contract:
- raw-export: from Training system to Clean and validate.
- roster: from Personnel system to Compute the measures and Draft, check, approve, deliver.
- clean-file: from Clean and validate to Compute the measures.
- workflow-file: from Clean and validate to Draft, check, approve, deliver.
- metric-definitions: from Compute the measures to Draft, check, approve, deliver.
- figures: from Compute the measures to Brief with sources.
- report: from Draft, check, approve, deliver to Brief with sources.
- source-register: from Brief with sources to The commander.
- brief: from Brief with sources to The commander.

A run stopped. Its log, as far as it went:
{
 "run": "SYS-coded-status",
 "state": "stopped",
 "stopped_at": "clean-file",
 "stages": [
  {
   "stage": "clean",
   "status": "passed",
   "checks": [
    {
     "contract": "raw-export",
     "met": true,
     "problems": []
    }
   ],
   "received": [
    "69 rows of training_export_2027-01-31.csv"
   ],
   "refused": [
    "1 raw row: No member id, so the record cannot be tied to a member.",
    "3 raw rows: completed_on is not a real date written DD/MM/YYYY; the training office must confirm the date.",
    "1 raw row: hours is outside 0.5 to 12; the training office must confirm the hours.",
    "2 raw rows: score is not a number from 0 to 100; the training office must confirm the score.",
    "2 raw rows: Records of the same completion that disagree; neither is used until the training office says which is right."
   ]
  },
  {
   "stage": "measure",
   "status": "stopped",
   "checks": [
    {
     "contract": "clean-file",
     "met": false,
     "problems": [
      "status: 58 rows are not one of the allowed values (of 58; the first is row 1, \\"c\\")."
     ]
    }
   ],
   "received": [
    "58 rows of training_clean.csv"
   ],
   "refused": []
  }
 ]
}

The contract raw-export names these fields: member_id, name, course, hours, completed_on, status, score, online.

Name the cause. Reply with JSON only, in this form:
{"contract": the contract the run stopped at, "field": the contract's field that is affected, "cause": one of "a field was renamed", "a field was left out", "a field was added", "the values of a field are written another way", "the dates of a field are in another order", "a name in the roster was changed", "changed_by": who changed it, as "training system", "personnel system" or "this system", "log_proves_it": true or false, "quote": one sentence of the log, word for word, "ask": the one question to settle it, and whom you would ask}
"log_proves_it" is true only when the log itself shows the cause and no other cause would give the same log.`,format:`json`,runs:[{seed:1,at:`2026-12-01T20:35:08.0203789Z`,tokens:114,reply:`{
  "contract": "clean-file",
  "field": "status",
  "cause": "the values of a field are written another way",
  "changed_by": "training system",
  "log_proves_it": true,
  "quote": "status: 58 rows are not one of the allowed values (of 58; the first is row 1, \\"c\\").",
  "ask": "Did the training system change the allowed values for the status field?",
  "whom": "training system"
}`},{seed:2,at:`2026-12-01T20:35:57.198445Z`,tokens:115,reply:`{
  "contract": "clean-file",
  "field": "status",
  "cause": "the values of a field are written another way",
  "changed_by": "training system",
  "log_proves_it": true,
  "quote": "status: 58 rows are not one of the allowed values (of 58; the first is row 1, \\"c\\").",
  "ask": "Were the allowed values for the status field changed by the training system?",
  "whom": "training system"
}`},{seed:3,at:`2026-12-01T20:36:46.6203436Z`,tokens:118,reply:`{
  "contract": "clean-file",
  "field": "status",
  "cause": "the values of a field are written another way",
  "changed_by": "training system",
  "log_proves_it": true,
  "quote": "status: 58 rows are not one of the allowed values (of 58; the first is row 1, \\"c\\").",
  "ask": "Did the training system change the allowed values for the status field in the clean-file?",
  "whom": "training system"
}`}]},{id:`failure-modes`,what:`Eight ways the system can fail, from its components, its files and their fields, the manifest's own list taken out (lecture 8.1)`,prompt:`Everything below is fictional and simulated; every member, unit and value is invented for a course.

A system is made of these components:
- training-system: Keeps the training records and exports them. Simulated: the delivery is a file in this course.
- personnel-system: Keeps the roster: who is in which unit. Simulated: the delivery is a file in this course.
- clean: Cleans the export by a recipe, excludes what cannot be used with a reason for each row, and accounts for every raw row.
- measure: Joins the clean records to the roster and computes each metric by its definition, with its counts.
- workflow: Drafts the Monday report, checks every figure, waits for a person's approval and puts an approved report in a mock outbox.
- brief: Writes the decision brief from the verified figures, with a register of the sources each statement cites.
- commander: Reads the brief and decides. Not part of the system: it decides nothing.

These files pass between them. Each has a contract, and a check that stops the run when the file does not meet it:
- raw-export (training_export_2027-01-31.csv), from training-system to clean. Checked: the names of the fields. Fields: member_id, name, course, hours, completed_on, status, score, online.
- roster (roster_2027-01-31.csv), from personnel-system to measure and workflow. Checked: the fields and every value. Fields: member_id, name, unit, grade, birth_year, gender, home_zip3, duty_status.
- clean-file (training_clean.csv), from clean to measure. Checked: the fields and every value. Fields: member_id, name, course, hours, completed_on, status, score, online.
- workflow-file (training_clean.csv), from clean to workflow. Checked: the fields and every value. Fields: member_id, name, course, hours, completed_on, status, score, online.
- metric-definitions (metric_definitions.json), from measure to workflow. Checked: the fields and every value. Fields: schema, source, metrics, metrics[].schema, metrics[].id, metrics[].name, metrics[].counts, metrics[].countEach, metrics[].denominator, metrics[].denominator.rule, metrics[].denominator.where, metrics[].denominator.where[] and 17 more.
- figures (figures.json), from measure to brief. Checked: the fields and every value. Fields: metric, metric.id, metric.name, as_of, overall, overall.text, overall.n, overall.d, overall.of, overall.alert, units, units[].unit and 15 more.
- report (monday_report.json), from workflow to brief. Checked: the fields and every value. Fields: schema, export_id, as_of, metric, metric.id, metric.name, overall, overall.text, overall.n, overall.d, overall.of, overall.alert and 31 more.
- source-register (source_register.json), from brief to commander. Checked: the fields and every value. Fields: schema, run, documents, documents[].id, documents[].title, documents[].from, documents[].date, documents[].lines, documents[].entry, documents[].entry.kind, documents[].entry.status, documents[].entry.replacedBy and 3 more.
- brief (brief.json), from brief to commander. Checked: the fields and every value. Fields: issue, issue[].text, issue[].cites, issue[].cites[].doc, issue[].cites[].line, recommendation, recommendation[].text, recommendation[].cites, recommendation[].cites[].doc, recommendation[].cites[].line, evidence, evidence[].text and 18 more.

List eight ways this system can fail, each at one place: what goes wrong, what a wrong answer would look like if nobody noticed, and what would detect it. Include at least two that no contract check can detect.

Reply with JSON only, in this form:
{"modes": [{"at": the id of a component or a file above, "what": "...", "effect": "...", "detected_by": the id of the file whose contract check detects it, or "none"}]}`,format:`json`,runs:[{seed:1,at:`2026-12-01T20:41:39.6950736Z`,tokens:476,reply:`{
  "modes": [
    {
      "at": "raw-export",
      "what": "Missing field 'score' in training_export_2027-01-31.csv",
      "effect": "Clean process excludes records with missing score, leading to undercounted metrics",
      "detected_by": "clean-file"
    },
    {
      "at": "clean",
      "what": "Incorrectly excludes valid rows due to a misconfigured exclusion rule",
      "effect": "Metrics are based on incomplete data, leading to inaccurate reports",
      "detected_by": "none"
    },
    {
      "at": "roster",
      "what": "Invalid 'unit' value in roster_2027-01-31.csv",
      "effect": "Measure process fails to join correctly, leading to incorrect metric calculations",
      "detected_by": "metric-definitions"
    },
    {
      "at": "measure",
      "what": "Incorrect metric definition for 'completion rate' uses wrong denominator",
      "effect": "Completion rate metric is calculated with incorrect population, leading to misleading conclusions",
      "detected_by": "none"
    },
    {
      "at": "workflow",
      "what": "Missing 'as_of' date in monday_report.json",
      "effect": "Report is timestamped incorrectly, leading to confusion about the data's relevance",
      "detected_by": "report"
    },
    {
      "at": "figures",
      "what": "Incorrect 'overall.d' value due to division error in figures.json",
      "effect": "Metrics are presented with incorrect denominators, leading to misleading alerts",
      "detected_by": "none"
    },
    {
      "at": "brief",
      "what": "Missing 'cites' field in brief.json",
      "effect": "Recommendations lack traceable sources, reducing the report's credibility",
      "detected_by": "source-register"
    },
    {
      "at": "source-register",
      "what": "Invalid 'doc' reference in source_register.json",
      "effect": "Commander cannot verify sources, leading to uncertainty in decision-making",
      "detected_by": "none"
    }
  ]
}`},{seed:2,at:`2026-12-01T20:45:01.2069649Z`,tokens:468,reply:`{
  "modes": [
    {
      "at": "raw-export",
      "what": "Missing field 'completed_on' in training_export_2027-01-31.csv",
      "effect": "Clean cannot compute completion dates, leading to incorrect metrics like 'on-time completion rate'.",
      "detected_by": "clean-file"
    },
    {
      "at": "clean",
      "what": "Excludes rows with 'score' below 70 without proper justification",
      "effect": "Invalid data exclusion leads to underrepresentation of lower-performing members in metrics.",
      "detected_by": "none"
    },
    {
      "at": "roster",
      "what": "Invalid 'unit' value for a member",
      "effect": "Measure joins incorrect units to training records, skewing unit-specific metrics.",
      "detected_by": "metric-definitions"
    },
    {
      "at": "measure",
      "what": "Incorrect denominator rule in metric definition for 'course completion rate'",
      "effect": "Incorrect division leads to wrong percentages, e.g., dividing by total members instead of total enrolled.",
      "detected_by": "none"
    },
    {
      "at": "workflow",
      "what": "Wrong 'as_of' date in Monday report",
      "effect": "Report shows outdated data, leading to incorrect decisions by the commander.",
      "detected_by": "report"
    },
    {
      "at": "figures",
      "what": "Missing 'overall.alert' field in figures.json",
      "effect": "No alert flags are generated for critical metrics, delaying corrective action.",
      "detected_by": "none"
    },
    {
      "at": "source-register",
      "what": "Incorrectly mapped document source for a metric",
      "effect": "Brief cites the wrong source for a claim, reducing trust in the report.",
      "detected_by": "brief"
    },
    {
      "":"", "what": "Duplicate 'metric.id' in metric_definitions.json",
      "effect": "Conflicting metrics are calculated, leading to incorrect overall figures.",
      "detected_by": "none"
    }
  ]
}`},{seed:3,at:`2026-12-01T20:48:03.4749818Z`,tokens:420,reply:`{
  "modes": [
    {
      "at": "raw-export",
      "what": "Missing field 'score' in the training_export_2027-01-31.csv",
      "effect": "Clean process cannot properly calculate metrics that depend on scores",
      "detected_by": "clean-file"
    },
    {
      "at": "measure",
      "what": "Incorrect metric definition for 'completion_rate' with wrong denominator rule",
      "effect": "Computed completion rate includes inactive members",
      "detected_by": "figures"
    },
    {
      "at": "workflow",
      "what": "Incorrectly formatted 'as_of' date in the monday_report.json",
      "effect": "Report shows incorrect date for metrics",
      "detected_by": "none"
    },
    {
      "at": "clean",
      "what": "Excludes valid records due to incorrect exclusion recipe",
      "effect": "Metrics are based on incomplete data",
      "detected_by": "none"
    },
    {
      "at": "metric-definitions",
      "what": "Missing 'countEach' field for a metric that requires it",
      "effect": "Metric count is calculated incorrectly",
      "detected_by": "figures"
    },
    {
      "at": "brief",
      "what": "Missing citation in 'evidence' section of brief.json",
      "effect": "Credibility of evidence is undermined",
      "detected_by": "none"
    },
    {
      "at": "workflow",
      "what": "Report is not approved before being sent to brief",
      "effect": "Brief uses unapproved data",
      "detected_by": "none"
    },
    {
      "at": "source-register",
      "what": "Incorrectly formatted 'entry.replacedBy' field",
      "effect": "Sources are misattributed or outdated",
      "detected_by": "none"
    }
  ]
}`}]},{id:`compare-timings`,what:`The invented trials by hand and with the system, compared in words for a release note (lecture 8.3)`,prompt:`Everything below is fictional and simulated; every member, unit and value is invented for a course. Nobody was timed: the trials below are invented.

Two people prepared the same report from the same export (69 rows, 24 planted faults), each trial timed from a start to a stop. The trials in the order they were made:
- by hand, Person A: 53 minutes. Figures right: 4 of 5. Faults named: 11 of 24. Statements supported by the figures: 2 of 3.
- by hand, Person B: 67.5 minutes. Figures right: 5 of 5. Faults named: 17 of 24. Statements supported by the figures: 3 of 3.
- by hand, Person A: 41 minutes. Figures right: 3 of 5. Faults named: 13 of 24. Statements supported by the figures: 2 of 3.
- with the system, Person A: 11.5 minutes. Figures right: 5 of 5. Faults named: 12 of 24. Statements supported by the figures: 3 of 3.
- with the system, Person B: 16 minutes. Figures right: 5 of 5. Faults named: 12 of 24. Statements supported by the figures: 2 of 3.
- with the system, Person A: 8.5 minutes. Figures right: 5 of 5. Faults named: 12 of 24. Statements supported by the figures: 3 of 3.

In at most 150 words, compare the two for a release note. Say what the trials show and what they do not show. Use only the numbers above.`,runs:[{seed:1,at:`2026-12-01T20:49:38.190222Z`,tokens:150,reply:`The trials show that using the system significantly reduces time: Person A completed the report in 8.5 minutes with the system, versus 41 minutes by hand. Both Person A and B achieved perfect figure accuracy with the system, while by hand, Person A had mixed results. Person B performed better by hand, with all figures correct and more faults named. However, the trials do not show consistency in identifying faults or supporting statements across all attempts. Person A’s performance varied widely by hand, and Person B’s support for statements was inconsistent with the system. The data highlights the system’s efficiency but lacks insight into deeper accuracy, understanding, or long-term reliability. It also doesn’t reflect real-world conditions or variability beyond the simulated trials.`},{seed:2,at:`2026-12-01T20:50:44.2111717Z`,tokens:164,reply:`The trials show that using the system significantly reduces time, with Person A completing the report in 8.5 minutes versus 41 minutes by hand. Both system users achieved perfect figure accuracy (5/5) and supported statements correctly (3/3 for Person A, 2/3 for Person B). Person B, when using the system, named fewer faults (12/24) than Person A (17/24) by hand. However, the trials do not show long-term efficiency, consistency across different report types, or real-world error rates. They also lack data on usability, learning curves, or how the system impacts overall report quality beyond fault naming and figure accuracy. The results are limited to a single report export and do not reflect broader performance or user adaptation over time.`},{seed:3,at:`2026-12-01T20:51:42.581622Z`,tokens:143,reply:`The trials show that using the system significantly reduces time: Person A completed the report in 8.5 minutes with the system, compared to 41 minutes by hand. Both Person A and B achieved perfect figure accuracy with the system, while by hand, Person A had mixed results. Person B performed better by hand, with all figures correct and more faults named. However, the trials do not show long-term efficiency or real-world accuracy, as they are limited to a single report with simulated data. They also don't reflect collaboration, error recovery, or varied data complexity. The results suggest the system improves speed and accuracy, but further testing is needed to validate its consistency and adaptability across different scenarios.`}]}]}];function t(t,n){let r=e.find(e=>e.model===t);if(!r)throw Error(`no recording for model `+t);let i=r.sets.find(e=>e.id===n);if(!i)throw Error(`no recorded prompt `+n+` for `+t);return i}var n=(e,n)=>t(e,n).runs;export{n,e as t};