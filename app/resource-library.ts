export type ResourceLink = { title: string; detail: string; url: string };
export type SubjectResources = { materials: ResourceLink[]; questions: ResourceLink[]; cases: ResourceLink[] };

const syllabus = "https://glckozhikode.ac.in/3-year-ll-b/";
const semesterPaper = "https://scholar.uoc.ac.in/bitstreams/d8039016-8488-4bd1-bdb3-7e1411d679c8/download";
const libraryRecord = "https://scholar.uoc.ac.in/items/75df1104-61bf-4d2a-b1dc-cac6c17d00cb";

export const resourceLibrary: Record<string, SubjectResources> = {
  CP01: {
    materials: [
      { title: "Calicut University LL.B. syllabus", detail: "Course structure, units and examination scheme", url: syllabus },
      { title: "Indian Contract Act, 1872", detail: "Official India Code text and section index", url: "https://www.indiacode.nic.in/handle/123456789/2187" },
      { title: "Specific Relief Act, 1963", detail: "Official legislation text", url: "https://www.indiacode.nic.in/" }
    ],
    questions: [
      { title: "Semester 1 question-paper compilation (2020–2022)", detail: "CHMK Library, University of Calicut · PDF", url: semesterPaper },
      { title: "University library record", detail: "Verify programme, semester and paper code before use", url: libraryRecord }
    ],
    cases: [
      { title: "Offer and acceptance", detail: "Search judgments: Lalman Shukla, Carlill and related authorities", url: "https://indiankanoon.org/search/?formInput=contract%20offer%20acceptance%20Lalman%20Shukla%20Carlill" },
      { title: "Minor’s agreement", detail: "Search judgments: Mohori Bibee v Dharmodas Ghose", url: "https://indiankanoon.org/search/?formInput=Mohori%20Bibee%20Dharmodas%20Ghose" },
      { title: "Damages for breach", detail: "Search judgments: Hadley v Baxendale and Indian applications", url: "https://indiankanoon.org/search/?formInput=Hadley%20v%20Baxendale%20damages%20contract" }
    ]
  },
  CP02: {
    materials: [
      { title: "Calicut University LL.B. syllabus", detail: "Torts, Motor Vehicles and Consumer Protection coverage", url: syllabus },
      { title: "Motor Vehicles Act, 1988", detail: "Official India Code legislation portal", url: "https://www.indiacode.nic.in/" },
      { title: "Consumer Protection Act, 2019", detail: "Official India Code legislation portal", url: "https://www.indiacode.nic.in/" }
    ],
    questions: [
      { title: "Semester 1 question-paper compilation (2020–2022)", detail: "CHMK Library, University of Calicut · PDF", url: semesterPaper },
      { title: "University library record", detail: "Check the CP02 paper code and applicable syllabus", url: libraryRecord }
    ],
    cases: [
      { title: "Negligence and duty of care", detail: "Donoghue v Stevenson; neighbour principle", url: "https://indiankanoon.org/search/?formInput=Donoghue%20v%20Stevenson%20negligence" },
      { title: "Strict and absolute liability", detail: "Rylands v Fletcher; M.C. Mehta v Union of India", url: "https://indiankanoon.org/search/?formInput=M.C.%20Mehta%20Oleum%20Gas%20Leak%20absolute%20liability" },
      { title: "Vicarious liability", detail: "Employer and State liability authorities", url: "https://indiankanoon.org/search/?formInput=vicarious%20liability%20course%20of%20employment%20Supreme%20Court%20India" }
    ]
  },
  CP03: {
    materials: [
      { title: "Calicut University LL.B. syllabus", detail: "Constitutional Law I course structure", url: syllabus },
      { title: "Constitution of India", detail: "Legislative Department, Government of India", url: "https://legislative.gov.in/constitution-of-india/" },
      { title: "India Code", detail: "Central legislation and constitutional statutes", url: "https://www.indiacode.nic.in/" }
    ],
    questions: [
      { title: "Semester 1 question-paper compilation (2020–2022)", detail: "CHMK Library, University of Calicut · PDF", url: semesterPaper },
      { title: "University library record", detail: "Check the CP03 paper code and applicable syllabus", url: libraryRecord }
    ],
    cases: [
      { title: "Constitutional supremacy and basic structure", detail: "Kesavananda Bharati v State of Kerala", url: "https://indiankanoon.org/search/?formInput=Kesavananda%20Bharati%20State%20of%20Kerala" },
      { title: "Article 12 and State", detail: "Rajasthan Electricity Board; Sukhdev Singh; R.D. Shetty", url: "https://indiankanoon.org/search/?formInput=Article%2012%20Rajasthan%20Electricity%20Board%20Sukhdev%20RD%20Shetty" },
      { title: "Equality and arbitrariness", detail: "E.P. Royappa; Maneka Gandhi", url: "https://indiankanoon.org/search/?formInput=E%20P%20Royappa%20Maneka%20Gandhi%20Article%2014" }
    ]
  },
  CP04: {
    materials: [
      { title: "Calicut University LL.B. syllabus", detail: "Family Law I course structure", url: syllabus },
      { title: "Hindu Marriage Act, 1955", detail: "Official India Code legislation portal", url: "https://www.indiacode.nic.in/" },
      { title: "Special Marriage Act, 1954", detail: "Official India Code legislation portal", url: "https://www.indiacode.nic.in/" }
    ],
    questions: [
      { title: "Semester 1 question-paper compilation (2020–2022)", detail: "CHMK Library, University of Calicut · PDF", url: semesterPaper },
      { title: "University library record", detail: "Check the CP04 paper code and applicable syllabus", url: libraryRecord }
    ],
    cases: [
      { title: "Hindu marriage and matrimonial remedies", detail: "Search Supreme Court and High Court decisions", url: "https://indiankanoon.org/search/?formInput=Hindu%20Marriage%20Act%20valid%20marriage%20Supreme%20Court" },
      { title: "Muslim personal law and divorce", detail: "Shamim Ara; Shayara Bano and related decisions", url: "https://indiankanoon.org/search/?formInput=Shamim%20Ara%20Shayara%20Bano%20divorce" },
      { title: "Maintenance and welfare", detail: "Maintenance decisions under personal laws and secular law", url: "https://indiankanoon.org/search/?formInput=maintenance%20wife%20children%20parents%20Supreme%20Court%20India" }
    ]
  },
  CP05: {
    materials: [
      { title: "Calicut University LL.B. syllabus", detail: "Law of Crimes I course structure", url: syllabus },
      { title: "Bharatiya Nyaya Sanhita, 2023", detail: "Current criminal code · official India Code portal", url: "https://www.indiacode.nic.in/" },
      { title: "Indian Penal Code, 1860", detail: "Historical statutory text for older judgments and syllabus references", url: "https://www.indiacode.nic.in/" }
    ],
    questions: [
      { title: "Semester 1 question-paper compilation (2020–2022)", detail: "CHMK Library, University of Calicut · PDF", url: semesterPaper },
      { title: "University library record", detail: "Check the CP05 paper code and applicable statutory scheme", url: libraryRecord }
    ],
    cases: [
      { title: "Mens rea and criminal liability", detail: "Foundational principles and Supreme Court decisions", url: "https://indiankanoon.org/search/?formInput=mens%20rea%20criminal%20liability%20Supreme%20Court%20India" },
      { title: "General exceptions and burden of proof", detail: "Decisions interpreting criminal-law defences", url: "https://indiankanoon.org/search/?formInput=general%20exceptions%20criminal%20law%20burden%20of%20proof%20India" },
      { title: "Common intention and abetment", detail: "Authorities on joint liability and abetment", url: "https://indiankanoon.org/search/?formInput=common%20intention%20abetment%20Supreme%20Court%20India" }
    ]
  },
  OP01: {
    materials: [
      { title: "Calicut University LL.B. syllabus", detail: "Legal Language and Legal Writing course structure", url: syllabus },
      { title: "Legal drafting and writing", detail: "Use the syllabus and class assignment instructions as the primary guide", url: syllabus },
      { title: "India Code", detail: "Read statutes in their original structure and wording", url: "https://www.indiacode.nic.in/" }
    ],
    questions: [
      { title: "Semester 1 question-paper compilation (2020–2022)", detail: "CHMK Library, University of Calicut · PDF", url: semesterPaper },
      { title: "University library record", detail: "OP01 is listed as Legal Language and Legal Writing", url: libraryRecord }
    ],
    cases: [
      { title: "Legal maxims in Indian judgments", detail: "Search judgments using the maxim and its legal context", url: "https://indiankanoon.org/search/?formInput=legal%20maxims%20Indian%20judgments" },
      { title: "Interpretation of statutes", detail: "Literal, golden and mischief rules in judgments", url: "https://indiankanoon.org/search/?formInput=literal%20rule%20golden%20rule%20mischief%20rule%20interpretation" },
      { title: "Procedural and legal drafting", detail: "Search court decisions discussing pleadings and drafting", url: "https://indiankanoon.org/search/?formInput=pleadings%20drafting%20civil%20procedure%20India" }
    ]
  }
};
