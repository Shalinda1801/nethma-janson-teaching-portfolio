import type { Media } from './content'
import { publicEvidence, releasedReviewEvidence } from './publicEvidence'
import { videoDurations } from './videoDurations'

function evidence(folder: string, files: [filename: string, title: string][]): Media[] {
  return files.map<Media & {localPath: string}>(([filename, title]) => {
    const extension = filename.split('.').at(-1)
    const kind = extension === 'mp4' ? 'video' : extension === 'pdf' ? 'pdf' : extension === 'pptx' ? 'slides' : 'image'
    const publicPath = `/media/evidence/${folder}/${filename}`
    const reviewPath = `/media/review/${folder}/${filename}`
    const localPath = publicEvidence.has(publicPath) ? publicPath : reviewPath
    const stem = localPath.slice(0, localPath.lastIndexOf('.'))
    return {
      id: releasedReviewEvidence.has(publicPath) ? reviewPath : localPath,
      title,
      kind,
      caption: mediaCaptions[filename],
      localPath,
      duration: kind === 'video' ? videoDurations[filename] : undefined,
      status: 'approved',
      provider: 'local',
      thumbnail: kind === 'image' ? (extension === 'jpg' ? localPath : `${stem}-thumb.webp`) : kind === 'slides' ? undefined : `${stem}.webp`,
    }
  })
}

const mediaCaptions: Record<string,string> = {
  'img-6876.mp4': 'A hand moves the indicator on a model marked with a vertical scale.',
  'img-6878.mp4': 'The demonstration uses equal pieces to show how fractions make up a whole.',
  'img-6883.mp4': 'Weights are placed on a hanging model to show how the two sides respond.',
  'video-2026-11-26-21-10-51.mp4': 'A university classroom recording showing instruction using the whiteboard.',
  'video-2026-11-26-21-12-33.mp4': 'A recorded university classroom presentation with explanations at the board.',
  'video-2026-11-26-21-23-51.mp4': 'University presentation and cohort activities, with a coloured wheel used during the session.',
  'img-6389.mp4': 'The teacher addresses the class from the front of the room during school teaching practice.',
  'camscanner-2026-11-26-21-53.pdf': 'Weekly Mathematics marks recorded as part of the past-paper programme. Pupil names and class identifiers have been masked.',
  'geometry-textbook-research-proposal.pdf': 'Written proposal comparing Sri Lankan Grade 10 and Indian Class 9 triangle-geometry tasks using DBUG.',
  'geometry-textbook-proposal-slides.pptx': 'Separate proposal presentation outlining a TIMSS-based comparison of Grade 10 and Class 10 geometry tasks.',
  'my-growth-smart-goals.pdf': 'My internship report aligns two core classroom priorities with three semester-long professional goals.',
  'img-6852.webp': 'Certificate excerpt. Registration number, certificate number and signature are excluded.',
  'img-6853.webp': 'Certificate excerpt. Registration number, certificate number and signature are excluded.',
  'img-6854.webp': 'Certificate excerpt. Registration number, certificate number and signature are excluded.',
  'img-6855.webp': 'Certificate excerpt. Registration number, certificate number and signature are excluded.',
}

const allEvidence: Record<string, Media[]> = {
  heroPortrait: evidence('my-profile', [['img-4172.webp', 'Nethma Janson’s professional headshot']]),
  portrait: evidence('my-profile', [['img-9641.webp', 'Nethma Janson in a pink saree']]),
  'learning-goals': [
    ...evidence('goals', [['my-growth-smart-goals.pdf', 'My Growth & SMART Goals']]),
    ...evidence('photos', [['img-6395.webp', 'Working through some real life objects']]),
  ],
  'self-assessment': evidence('goals/assessment', [
    ['camscanner-2026-11-26-21-53.pdf', 'Weekly assessment records (pupil names removed)'],
  ]),
  'end-of-internship': evidence('goals/end-of-internship', [
    ['marked-paper.jpg', 'Marked Mathematics paper'],
    ['marks-sheet-1.jpg', 'End-of-internship marks sheet 1'],
    ['marks-sheet-2.jpg', 'End-of-internship marks sheet 2'],
    ['marks-sheet-3.jpg', 'End-of-internship marks sheet 3'],
    ['marks-sheet-4.jpg', 'End-of-internship marks sheet 4'],
  ]),
  'clil-lesson-plans': evidence('lesson-plans', [
    ['lesson-plan.pdf', 'Sets and well-defined collections'],
    ['lesson-plan-2.pdf', 'Probability with dice'],
    ['camscanner-2026-11-26-21-21.pdf', 'Circumference of a circle'],
    ['camscanner-2026-11-26-21-23.pdf', 'Perimeter of a semicircle'],
    ['camscanner-2026-11-26-21-26.pdf', 'Trigonometric ratios'],
    ['camscanner-2026-11-26-21-28.pdf', 'Trigonometric ratios of special angles'],
  ]),
  'classroom-progression': [
    ...evidence('photos', [
      ['img-5997-students-blurred.jpg', 'Group work during school teaching practice'],
      ['img-6327-students-blurred.jpg', 'Group Activity'],
      ['img-6382-students-blurred.jpg', 'Whole-class instruction'],
      ['img-6666-students-blurred.jpg', 'Independent work at classroom tables'],
    ]),
    ...evidence('photos', [['img-6389.mp4', 'Whole-class instruction during school teaching practice']]),
  ],
  'paper-models': evidence('photos', [
    ['img-6310-students-blurred.jpg', 'Different Equation Solving'],
    ['img-6311.webp', 'Identify Different Figures'],
    ['img-6312-students-blurred.jpg', 'Building Paper Boats in Small Groups'],
    ['img-6318.webp', 'Identify Different Angles'],
    ['img-6319.webp', 'Comparing Folds for the Paper Boats'],
    ['img-6321.webp', 'Marking a Fold on a Paper Boat'],
    ['img-6322.webp', 'Labelling a Boat for the Equations Activity'],
    ['img-6325-students-blurred.jpg', 'Discussing the Paper Boats as a Group'],
    ['img-6326.mp4', 'Folding Paper Boats in Small Groups'],
    ['img-6327-students-blurred.jpg', 'Assembling Paper Boats Together'],
    ['img-6329.webp', 'A Completed Paper Boat'],
    ['img-6330.webp', 'Showing a Completed Paper Boat'],
    ['img-6331.webp', 'Preparing the Paper Boats for the Float Test'],
    ['img-6340.webp', 'Paper Boats During the Float Test'],
    ['img-6341.webp', 'Observing the Paper Boats Outdoors'],
    ['img-6338.mp4', 'Testing the Boats from the Equations Activity'],
    ['img-6344.mp4', 'Watching the Paper Boats Float'],
  ]),
  'classroom-activities': evidence('photos', [
    ['img-6395.webp', 'Testing Probability'],
    ['img-6397.webp', 'Exploring Possible Outcomes with a Die'],
    ['img-6398.mp4', 'Testing Probability with a Die'],
    ['img-6400.webp', 'Discussing Die Roll Outcomes as a Group'],
    ['img-6662.mp4', 'Testing Probability for Different Colours'],
    ['img-6663-students-blurred.jpg', 'Using Coloured Counters'],
    ['img-6667-students-blurred.jpg', 'Working with grid paper'],
    ['img-6668.webp', 'Comparing grid-paper work'],
  ]),
  'mentor-feedback': evidence('photos', [['img-6866.webp', 'Supervisor feedback on the Grade 10 probability lesson']]),
  'mentor-master-teacher-feedback': evidence('feedback', [
    ['camscanner-2026-11-28-22-16.pdf', 'Mentor Master Teacher Feedback · 22.16'],
    ['camscanner-2026-11-28-22-19.pdf', 'Mentor Master Teacher Feedback · 22.19'],
  ]).map(entry => ({ ...entry, thumbnail: undefined })),
  'peer-evaluation': evidence('photos', [['peer.jpg', 'Peer evaluation evidence']]),
  'visual-teaching-aids': evidence('photos', [
    ['img-6867.webp', 'Container and scale diagram'],
    ['img-6868.webp', 'Handmade teaching clock'],
    ['img-6869.webp', 'Geometric solids made from paper'],
    ['img-6875.webp', 'Handmade water-level model'],
    ['img-6876.mp4', 'Water-level model demonstration'],
    ['img-6877.webp', 'Fraction model'],
    ['img-6878.mp4', 'Fraction Demonstration'],
    ['img-6880.webp', 'Handmade balance model'],
    ['img-6883.mp4', 'Balance model demonstration'],
  ]),
  'inclusive-sen-collaboration': evidence('photos', [
    ['img-6870.webp', 'Mathematic Operations Card'],
    ['img-6871.webp', 'Mathematic Operations & Number Card to Create the Equations'],
    ['img-6872.webp', 'Set notation display cards'],
    ['img-6873.webp', 'Worked visual example of a set'],
    ['img-6874.webp', 'Set notation cards and examples'],
  ]),
  'classroom-teaching-videos': evidence('recordings', [
    ['video-2026-11-26-21-10-51.mp4', 'University whiteboard instruction'],
    ['video-2026-11-26-21-12-33.mp4', 'Classroom Board Work Presentation'],
  ]),
  'academic-excellence': [
    ...evidence('university-life', [
      ['img-5501.webp', 'Receiving academic recognition at SLIIT'],
      ['img-2367.webp', 'Academic awards ceremony and certificates'],
      ['img-6852.webp', 'Dean’s List certificate · Year 2, Semester 1'],
      ['img-6853.webp', 'Dean’s List certificate · Year 2, Semester 2'],
      ['img-6854.webp', 'Dean’s List certificate · Year 3, Semester 1'],
      ['img-6855.webp', 'Dean’s List certificate · Year 3, Semester 2'],
    ]),
    ...evidence('research', [['doc261126-26112026163256.pdf', 'Qualitative research workshop certificate']]),
  ],
  'geometry-textbook-analysis': evidence('research', [
    ['geometry-textbook-research-proposal.pdf', 'Triangle geometry task analysis · written proposal'],
    ['geometry-textbook-proposal-slides.pptx', 'Geometry textbook tasks · proposal presentation'],
  ]),
  'university-life': evidence('university-life', [
    ['44c4f149-daaa-411c-8a2d-49148e3729ba.webp', 'SLIIT School of Education group outing'],
    ['img-5154.webp', 'University event at SLIIT'],
  ]),
  'university-extracurricular': evidence('university-life', [
    ['video-2026-11-26-21-23-51.mp4', 'University Teaching Presentation and Cohort Activities – Exhibition Art'],
  ]),
  'school-events': evidence('internship', [
    ['img-4919.webp', 'School grounds during an outdoor event'],
    ['288ba9d3-cf99-46b6-be8c-eb91ad8ae8aa.webp', 'School stage performance'],
    ['2adfd8f7-8ef3-47e4-a099-4b1c8f161367.webp', 'Dancers during the school performance'],
    ['img-5225.mp4', 'Behind the curtain at a school event'],
  ]),
  'school-community': [
    ...evidence('internship', [
      ['photo-2026-10-05-21-51-34.webp', 'Teacher appreciation cards'],
      ['photo-2026-10-06-15-25-48.webp', 'Colleagues at a school celebration'],
      ['photo-2026-10-07-08-47-03.webp', 'A small plant gift'],
      ['photo-2026-10-07-08-47-03-1.webp', 'A handmade Teachers’ Day card on a wrapped gift'],
      ['photo-2026-10-07-08-47-03-2.webp', 'Teacher appreciation mug'],
      ['photo-2026-10-07-08-47-05.webp', 'Teacher appreciation gifts on display'],
      ['photo-2026-10-11-11-05-17-students-blurred.jpg', 'Group portrait at a school celebration'],
      ['photo-2026-10-11-11-05-17-1.webp', 'A moment with a colleague at a school event'],
    ]),
    ...evidence('photos', [
      ['ca98a633-6baf-46ca-8574-2f458afe44ba.webp', 'Teachers’ Day group portrait'],
      ['img-5346.webp', 'A group portrait during teaching practice'],
      ['img-5554.webp', 'Teachers’ Day stage'],
      ['img-5620.webp', 'Group portrait at the school celebration'],
    ]),
  ],
  cv: evidence('profile', [['nethma-janson-cv.pdf', 'Nethma Janson CV']]),
}

const reviewPrefix = '/media/review/'
export const lecturerFilePrefix = '/api/lecturer?file='

export function buildResourceMedia(files: Record<string, string | null> = {}): Record<string, Media[]> {
  return Object.fromEntries(Object.entries(allEvidence).map(([group, items]) => [
    group,
    items.flatMap(item => {
      if (!item.localPath?.startsWith(reviewPrefix) || import.meta.env.DEV) return [item]
      const path = item.localPath.slice(reviewPrefix.length)
      if (!Object.hasOwn(files, path)) return []
      const thumbnail = files[path]
      return [{
        ...item,
        localPath: lecturerFilePrefix + path,
        thumbnail: typeof thumbnail === 'string' ? lecturerFilePrefix + thumbnail : undefined,
      }]
    }),
  ]))
}

export const resourceMedia = buildResourceMedia()
