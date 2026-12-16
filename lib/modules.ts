export type Module = { cols: string[]; rows: string[][]; add?: string; by?: string; edit?: string };
const m = (cols: string, rows: string[], add = "", by = "", edit = ""): Module => ({ cols: cols.split("|"), rows: rows.map((r) => r.split("|")), add, by, edit });
const A = "Administrator", T = "Teacher", TA = "Teacher Administrator";
export const modules: Record<string, Module> = {
  "My Profile": m("Field|Detail", ["Name|Daniel Adeyemi", "Student ID|PT/2027/0042", "Class|SS2", "Session|2026/2027"]),
  "My Subjects": m("Subject|Teacher", ["Mathematics|Mrs. Williams", "English|Mr. Cole", "Physics|Mr. Eze"]),
  "Online Tests": m("Test|Subject|Date|Minutes", ["Algebra quiz|Mathematics|12 Jan 2027|20"], "Create test", T, T),
  Assignments: m("Title|Class|Due date|Status", ["Quadratic equations|SS2|15 Jan 2027|Open", "Fractions|Primary 5|8 Dec 2026|Overdue"], "Create assignment", T, T),
  "Grade Submissions": m("Student|Assignment|Answer|Score|Feedback", ["Daniel Adeyemi|Quadratic equations|x = 2, x = 3|Ungraded|None", "Ada Okafor|Vectors|Resultant 5 N|Ungraded|None"], "", "", T),
  "Teacher Feedback": m("Student|Teacher|Comment", ["Daniel Adeyemi|Mrs. Williams|Strong progress in algebra", "Esther Adeyemi|Mr. Cole|Reads with confidence"], "Add feedback", T),
  Timetable: m("Day|8:00|10:00|12:00", ["Monday|Mathematics|English|Physics", "Tuesday|Biology|Mathematics|Civics"], "Add day", A, A),
  "Learning Materials": m("Title|Subject|File or link", ["Algebra notes|Mathematics|algebra.pdf"], "Add resource", T, T),
  Messages: m("From|To|Message", ["Mrs. Williams|Mr. Adeyemi|Daniel did well this week", "Mr. Adeyemi|Mrs. Williams|Thank you"], "New message", "Student Teacher Parent"),
  Announcements: m("Date|Announcement", ["14 Dec 2026|Second term resumes 11 January 2027", "10 Dec 2026|Mock examinations begin 18 January 2027"], "Publish announcement", TA, TA),
  Calendar: m("Date|Event", ["11 Jan 2027|Second term resumes", "22 Jan 2027|Inter-house sports"], "Add event", A, A),
  Notifications: m("Type|Detail|Status", ["Late arrival|Daniel, 11 Dec at 8:11|Unread", "New result|Physics score posted|Unread", "Overdue assignment|Esther, Fractions|Unread", "Absence|Esther, 4 Dec|Read", "Upcoming exam|Mathematics, 18 Jan|Read", "Teacher message|From Mrs. Williams|Read"], "", "", "Parent"),
  "My Classes": m("Class|Subject|Students|Average", ["SS1|Mathematics|34|72%", "SS2|Mathematics|32|78%", "SS3|Further Mathematics|30|75%"]),
  "My Students": m("Name|Class|Average", ["Daniel Adeyemi|SS2|78%", "Ada Okafor|SS1|81%"]),
  Settings: m("Setting|Value", ["Email notifications|On", "School name|Prime Torch"], "", "", "Student Teacher Parent Administrator"),
  "Teacher Management": m("Staff ID|Name|Subjects|Classes", ["PT/STAFF/015|Grace Williams|Mathematics|SS1, SS2, SS3"], "Create teacher", A, A),
  "Parent Management": m("Name|Email|Linked student IDs", ["Mr. Adeyemi|parent@example.com|PT/2027/0042, PT/2027/0043"], "Create parent", A, A),
  "Class Management": m("Class|Class teacher|Capacity", ["SS2|Mrs. Williams|35", "Primary 5|Mr. Cole|30"], "Add class", A, A),
  "Subject Management": m("Subject|Teacher|Classes", ["Mathematics|Grace Williams|SS1 to SS3"], "Add subject", A, A),
  "Academic Sessions": m("Session|Term|Status", ["2026/2027|First|Active"], "Add session or term", A, A),
  "Examination Management": m("Examination|Class|Date|Status", ["Mathematics mock|SS2|18 Jan 2027|Scheduled"], "Schedule examination", A, A),
  "Results Management": m("Class|Subject|Status", ["SS2|Mathematics|Pending approval", "SS1|English|Pending approval"], "Submit result sheet", TA, A),
  "Attendance Records": m("Student|Date|Morning|Afternoon", ["Daniel Adeyemi|14 Dec|Present 7:42|Present", "Daniel Adeyemi|11 Dec|Late 8:11|Present", "Esther Adeyemi|14 Dec|Present 7:45|Present", "Esther Adeyemi|4 Dec|Absent|Absent"], "", "", TA),
  "User Permissions": m("Role|Can view|Can edit", ["Teacher|Assigned classes|Scores, materials", "Parent|Linked children|Messages"], "Add role", A, A),
};
