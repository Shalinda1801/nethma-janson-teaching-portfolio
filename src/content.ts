import { lecturerFilePrefix, resourceMedia } from './resourceMedia'

export const profile = {
  name: 'Nethma Janson',
  role: 'Mathematics Teacher',
  identity: 'Mathematics & Physical Sciences Educator',
  degree: 'B.Ed (Hons) in Physical Sciences',
  studentId: 'Hs23789920',
  email: '',
  socialLinks: [] as {label: string; url: string}[],
  canonicalOrigin: '',
  linkedIn: '',
  showSwot: true,
}

export type Media = {
  id?: string
  localPath?: string
  thumbnail?: string
  alt?: string
  caption?: string
  page?: string
  artefact?: string
  attribution?: string
  captions?: {url:string; language:string; label:string}
  transcript?: string
  duration?: string
  provider?: 'youtube' | 'drive' | 'local' | 'external'
  availability?: 'pending' | 'available'
  title: string
  kind: 'image' | 'pdf' | 'video' | 'link' | 'slides'
  url?: string
  status: 'pending' | 'approved'
  requiresConsent?: boolean
  consentConfirmed?: boolean
}

export function available(media: Media) {
  const source = media.localPath || media.url
  return Boolean(source && (/^(\/media\/(?!\/)|https:\/\/)/.test(source) || source.startsWith(lecturerFilePrefix)) && media.availability !== 'pending' && media.status === 'approved' && (!media.requiresConsent || media.consentConfirmed))
}

export const media: Record<string, Media[]> = resourceMedia
export const draft = (text: string) => ({ text, status: 'draft' as const })

export const artefacts = ([
  ['clil-lesson-plans', 'CLIL Lesson Plans', 'Mathematics', 'Lesson Planning', 'Sequenced instruction, mathematical vocabulary and bilingual scaffolds.', 'Lesson plans|Teaching slides|Vocabulary cards|Proof frames|Bilingual materials', 'Lesson Plans'],
  ['geometry-textbook-analysis', 'Classroom Inquiry & Geometry Textbook Task Analysis', 'Mathematics', 'Research', 'Two proposal-stage accounts of how geometry textbook tasks in Sri Lanka and India could be compared.', 'Research proposal|Proposal presentation', 'Research'],
  ['classroom-progression', 'Teaching Practice in the Real Classroom', 'Mathematics', 'Teaching Practice', 'A record of progression from university micro-teaching to school practice and permanent teaching.', 'Micro-teaching photographs|School teaching photographs|Observation reports|Before-and-after lesson materials', 'Classroom Photos & Recordings'],
  ['visual-teaching-aids', 'Extra Activities & Low-Cost Visual Teaching Aids', 'Mathematics', 'Teaching Practice', 'Hands-on models and visual activities that make abstract ideas easier to explore.', 'Geometry models|Puzzles|Worksheets|Activity photographs', 'Visual Teaching Aids & Activities'],
  ['inclusive-sen-collaboration', 'Inclusive Teaching & SEN Collaboration', 'Mathematics', 'Inclusive Education', 'Differentiated instructions and visual materials developed with assistant teacher support.', 'Visual task cards|Differentiated worksheets|Approved collaboration records|Reflective notes', 'Inclusive Mathematics Resources'],
  ['classroom-teaching-videos', 'Micro Teaching in the University', 'Mathematics', 'Teaching Videos', 'Recordings intended to illustrate questioning, CLIL explanations and guided practice.', 'Board work|CLIL explanation|Guided practice|Micro-teaching recording', 'University Micro-Teaching Recordings'],
  ['academic-excellence', 'Academic Excellence & Professional Appointment', 'Education', 'Professional Development', 'Academic recognition and evidence of progression into a permanent teaching role.', 'Dean’s List certificate|Academic recognition documents|Redacted appointment confirmation', 'Academic Awards & Certificates'],
  ['past-paper-program', 'Weekly Past-Paper Program & Assessment', 'Mathematics', 'Assessment', 'A weekly assessment routine combining diagnostic marking and individual feedback.', 'Anonymized marked scripts|Assessment records|Mark sheets|Progress evidence', 'Weekly Assessment Records'],
] satisfies [string,string,string,string,string,string,string][]).map(([slug,title,subject,category,description,evidence,evidenceHeading]) => ({slug,title,subject,category,description,evidence:evidence.split('|'),evidenceHeading}))

export const goals = [
  { title: 'CLIL & Gagné-Aligned Lesson Architecture', initial: 'Apply university micro-teaching skills to structured 40-minute lessons at i-GATE College, using Gagné’s Nine Events and CLIL scaffolding.', review: 'Week 5 · Visual hooks captured attention in Grade 9–10 lessons. Learners needed more support explaining geometric proofs in English.', revision: 'Add a three-minute Key Terms & Proof Frames segment to teaching slides and worksheets.', evidence: 'Lesson plans, vocabulary cards, proof frames and observation records.', artefactSlug: 'clil-lesson-plans' },
  { title: 'Weekly Paper & Feedback Program for Third-Term Mastery', initial: 'Build a formative assessment routine to strengthen confidence and prepare learners for O/L examinations.', review: 'Week 7 · Review past papers, diagnostic marking, individualized comments and targeted activities.', revision: 'Combine individual feedback with peer-review clinics and small-group remediation for recurring errors.', evidence: 'Anonymized scripts, diagnostic feedback, activities and weekly progress records.', artefactSlug: 'past-paper-program' },
  { title: 'Inclusive Support for Special Educational Needs', initial: 'Observe individual learning needs and collaborate with assistant teachers to support meaningful Mathematics participation.', review: 'Week 8 · Review pacing, visual support and the accessibility of multi-step instructions.', revision: 'Prepare step-by-step visual task cards and brief assistant teachers before lessons.', evidence: 'Differentiated materials, visual task cards and anonymized task-completion evidence.', artefactSlug: 'inclusive-sen-collaboration' },
]

export const rubric = [
  ['Learning goals and monitoring of progress', '4', 2, 5],
  ['Range, relevance and quality of evidence', '5', 4, 4],
  ['Reflection and critical thinking', '3', 4, 5],
  ['Self-assessment', '1', 2, 5],
  ['Collaboration and peer evaluation', '6', 2, 5],
  ['Creativity and originality', '2', 3, 4],
  ['Organisation, navigation and digital presentation', '2', 2, 5],
  ['Written communication and academic integrity', 'All', 1, 5],
] as const

export function weightedMark(score: number, weight: number) {
  return score * weight
}
export function weightedTotal(rows: ReadonlyArray<{score: number; weight: number}>) {
  return rows.reduce((sum, row) => sum + weightedMark(row.score, row.weight), 0)
}

export const navigation = [
  {title:'Home', path:'/'},
  {title:'Learning Goals', path:'/learning-goals'},
  {title:'Teaching Artefacts', path:'/teaching-artefacts'},
  {title:'Feedback & Peer Review', path:'/feedback'},
  {title:'Self-Assessment', path:'/self-assessment'},
  {title:'SWOT Analysis', path:'/swot-analysis'},
  {title:'Professional Identity', path:'/professional-identity'},
]

export const footerLinks = [
  ['Academic Integrity','/professional-identity#academic-integrity'],
  ['Curriculum and teaching tools','/professional-identity#curriculum-tools'],
  ['Acknowledgements','/#acknowledgements'],
]
export const rubricDescriptors = [
  ['Specific, meaningful goals; progress reviewed regularly with evidence; goals revised thoughtfully', 'Clear goals; progress reviewed with some evidence', 'Goals stated; progress reviewed once or in general terms', 'Vague goals; little review of progress', 'Goals missing or not linked to the rest of the portfolio'],
  ['Well-chosen artefacts covering planning, teaching, assessment and subject expertise; high quality; clearly shows growth over time', 'Good range of relevant, good-quality artefacts; growth visible', 'Required number of artefacts; mostly relevant; quality uneven', 'Narrow range or several weak or irrelevant artefacts', 'Few artefacts; poor quality or unrelated to teaching'],
  ['Deep, honest reflections; links practice to theory and pupil learning; identifies strengths, weaknesses and concrete next steps', 'Thoughtful reflections with some links to theory; next steps stated', 'Reflections mainly describe what was done; some evaluation', 'Brief, general reflections; little evaluation', 'Reflections missing or copied/generic'],
  ['Accurate, well-justified self-scores with evidence; insightful view of own development', 'Realistic self-scores with reasons', 'Self-assessment completed with limited justification', 'Self-scores unrealistic or not justified', 'Self-assessment missing or not genuine'],
  ['Constructive, specific feedback given to peers; feedback received is acted on and changes shown', 'Useful feedback given and received; some changes made', 'Peer feedback given and received; little evidence of use', 'Minimal or superficial peer feedback', 'No evidence of peer evaluation'],
  ['Original, personal design that strengthens the message; imaginative use of media; own voice throughout', 'Creative choices that support the content; clear personal touch', 'Some creative elements; mostly standard presentation', 'Little originality; relies on template defaults', 'No evidence of creative effort'],
  ['Logical structure; easy navigation; all links and media work; consistent, readable design', 'Well organised; minor navigation or design issues', 'Content can be found; some broken links or inconsistency', 'Hard to navigate; several broken links', 'Disorganised; link or key media do not open'],
  ['Clear, accurate language; all sources acknowledged; pupil consent respected', 'Minor language errors; sources acknowledged', 'Some errors; acknowledgement mostly present', 'Frequent errors; acknowledgement inconsistent', 'Poor language; unacknowledged material (refer for action)'],
]

export const rubricEvidence = [
  ['Confirm the three goal reviews, revisions and classroom evidence.', '/learning-goals'],
  ['Add lesson plans, anonymized scripts, approved classroom media and achievement documents.', '/teaching-artefacts'],
  ['Complete each four-part reflection and substantiate any claims about pupil learning.', '/teaching-artefacts'],
  ['Calibrate draft scores against the completed evidence and confirm the justifications.', '/self-assessment'],
  ['Verify the feedback given to two peers, feedback received and the resulting changes.', '/feedback#peer-evaluation'],
  ['Add authentic teaching media to explain how classroom practice developed.', '/teaching-artefacts#classroom-teaching-videos'],
  ['Verify the public cover, evidence links and working direct page URLs before submission.', '/#about-me'],
  ['Complete citations, redaction and permission records for each published artefact.', '/professional-identity#academic-integrity'],
]

export type ArtefactDetails = {
  grade?: string
  topic?: string
  syllabus?: string
  date?: string
  reflections?: [string, string, string, string]
  goalIndexes?: number[]
  theories?: string[]
  references?: string[]
}

export const artefactDetails: Record<string,ArtefactDetails> = {
  'clil-lesson-plans': {goalIndexes:[0],theories:['Gagné’s Nine Events','CLIL']},
  'classroom-progression': {goalIndexes:[0],theories:['Reflective practice']},
  'past-paper-program': {goalIndexes:[1],theories:['Formative assessment']},
  'visual-teaching-aids': {goalIndexes:[0,2],theories:['Constructivist learning','Visual scaffolding']},
  'inclusive-sen-collaboration': {goalIndexes:[2],theories:['Differentiated instruction','Inclusive education']},
}

export const finalGoalReflections: Record<number, {outcome:string; reflection:string}> = {}


export const academicDetails = {
  specialization: 'Physical Sciences (Mathematics & Science Education)',
  secondarySchool: 'Swarnapali Balika National College, Anuradhapura',
  degreeStart: '2023',
  advancedLevelYear: '2020',
  refereeName: 'Dr. Iresha Gayani Ratnayake (PhD)',
  refereeTitle: 'Assistant Professor, School of Education, Faculty of Humanities & Sciences, SLIIT',
}

export const guideGoalOutcomes = [
  'The lesson plans document the instructional sequence. A comparison of pupil explanations would establish how much the proof frames helped.',
  'My internship reflection records stronger Mathematics marks and identifies targeted reviews of recurring errors as an adjustment to the weekly routine.',
  'The visual cards show how I made notation more accessible. A task-completion record would show which steps learners could complete independently.',
]

export const draftArtefactReflections: Record<string, readonly [string, string, string, string]> = {
  'clil-lesson-plans': [
    'Grade 9–10 geometry and algebra lesson plans that sequence instruction around Gagné’s Nine Events and use English–Sinhala vocabulary support.',
    'The plans document how university micro-teaching was adapted for 40-minute lessons at i-GATE College.',
    'The Week 5 review describes strong attention to visual openings and a need for explicit vocabulary when explaining geometric proofs in English.',
    'Compare a short oral explanation with an independent written proof to see which terms and reasoning steps need further support.',
  ],
  'classroom-progression': [
    'Classroom photographs and a record of progression from SLIIT micro-teaching into teaching practice and the permanent O/L Mathematics role.',
    'Presenting the university and school materials together makes changes in lesson design and classroom delivery easier to trace.',
    'The school feedback describes clear board organization and vocabulary support. It identifies transition pacing and stretch tasks as areas to develop.',
    'Compare one original and revised lesson with the observer notes, focusing on a transition and an extension task.',
  ],
  'past-paper-program': [
    'A weekly Mathematics mark register from the third-term past-paper programme for Grades 9–11.',
    'The programme connects routine exam preparation with diagnostic marking and targeted work between papers.',
    'The Week 7 review describes adding peer review and small-group activities for recurring errors. Comparable scripts are needed to show how those errors changed.',
    'Track one recurring error across comparable questions and use the results to plan the next remediation activity.',
  ],
  'visual-teaching-aids': [
    'Worksheets, geometric models, games and photographs of hands-on mathematics activities and low-cost teaching aids.',
    'The materials illustrate how a physical model or puzzle can give learners a concrete starting point for discussing an abstract idea.',
    'Manipulating a model can make a learner’s reasoning visible. A worked example or short explanation can provide evidence of their understanding.',
    'Add an explanation prompt after each task and plan how learners will transition back to individual work.',
  ],
  'inclusive-sen-collaboration': [
    'Large-print symbols, colour-coded cards and worked set-notation examples used as visual scaffolds.',
    'These materials document ways to help learners begin multi-step mathematics tasks and participate meaningfully.',
    'The Week 8 review describes a need for visual instructions and adjusted pacing. The planned revisions used advance briefings, step-by-step cards and encouragement checkpoints.',
    'Record which steps learners begin independently on an anonymized checklist and review where instructions need further adaptation.',
  ],
  'classroom-teaching-videos': [
    'Two short clips showing university whiteboard instruction and a classroom board-work presentation.',
    'The clips show how instructional materials and the board are used during university micro-teaching.',
    'A time-stamped clip can make visible how terms were introduced, how questioning elicited reasoning and how feedback addressed a learner’s explanation.',
    'Review the instructions and wait time, add captions, and explain a specific teaching decision shown in each approved clip.',
  ],
  'academic-excellence': [
    'SLIIT Dean’s List recognition, cumulative GPA of 3.76 and the permanent G.C.E. O/L Mathematics appointment described in the guide.',
    'These records document academic achievement and the transition from school teaching practice to a permanent classroom role.',
    'The observations behind the appointment offer a way to connect professional progression with specific teaching decisions once the records are available.',
    'Pair the redacted appointment confirmation with observation notes and a revised lesson that shows a specific response to feedback.',
  ],
  'geometry-textbook-analysis': [
    'The written dissertation proposal uses DBUG to compare Sri Lankan Grade 10 and Indian Class 9 triangle geometry. The slide deck presents a TIMSS-based Grade 10 and Class 10 comparison.',
    'The collection connects research on geometry tasks with classroom decisions about the reasoning learners are invited to use.',
    'The analysis framework determines which features of each problem get coded. The two versions focus on different grades and frameworks, so the final scope and coding plan need to be settled before analysis.',
    'Include a worked comparison of matched tasks and explain the criteria used to interpret each task.',
  ],
}

export const draftRubricJustifications = [
  'Three starting goals, reviews in Weeks 5, 7 and 8, and specific revisions to lesson design, weekly feedback and inclusive support.',
  'Eight collections spanning planning, teaching practice, assessment, visual aids, inclusion, recordings, credentials and inquiry. Practical Physical Sciences evidence is an area for expansion.',
  'Four-part reflections connect instructional choices with theory and concrete next steps. Pupil-learning claims require their corresponding evidence.',
  'The draft applies the official eight criteria and weights. Scores require a final review against approved evidence.',
  'Feedback given on Newton’s Laws and quadratic graphs, and feedback received on worked examples and document navigation.',
  'Classroom materials, recordings and reflections are planned around the teaching journey. Pupil-progress visualization requires authentic anonymized results.',
  'The portfolio has an organized navigation structure and a direct link to each artefact. Signed-out public access requires a deployment check.',
  'The portfolio identifies teaching frameworks and provides for attribution, redaction and consent. Completed citations and permission records are required.',
]
