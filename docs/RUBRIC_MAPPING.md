# ED4023 completion and rubric mapping

The assessment uses a completion checklist before applying the weighted quality rubric. The draft portfolio requires approved evidence before it can substantiate completion.

| Completion requirement | Portfolio location | Pending work |
| --- | --- | --- |
| Cover with name, ID, specialisation and public link | Home, About Me | Add confirmed student ID and verify public access |
| Teaching beliefs and background | About Me, Teaching Philosophy | Review first-person copy |
| Learning goals and progress reviews | Learning Goals | Confirm reviews and add outcome evidence |
| Eight artefacts including teaching practice | Teaching Artefacts | Supply and approve eight collections |
| Reflection for every artefact | Artefact details | Complete the four reflection prompts |
| Lecturer or mentor feedback and response | Feedback | Add confirmed records and evidence of change |
| Peer feedback given to two peers and received | Peer Evaluation | Confirm examples and add evidence |
| Completed self-assessment | Self-Assessment | Finalize scores and evidence justifications |
| Conclusion and early-career plan | Assessment & PDP | Approve reflection and roadmap |
| Sources and pupil permissions | Academic Integrity, References | Complete citations, permission and redaction review |

The eight criteria use the weights 2, 4, 4, 2, 2, 3, 2 and 1. The sum of the weights is 20, so a score of 5 on every criterion gives 100 marks. See Self-Assessment for the official descriptors and draft score breakdown.

## Implementation locations

| Requirement | Component in src/App.tsx | Data location |
| --- | --- | --- |
| Cover, degree and student ID | Home, About | profile in src/content.ts |
| Teaching beliefs | Philosophy | Philosophy page and source review notes |
| Three goals and review stages | LearningGoals | goals and finalGoalReflections in src/content.ts |
| Artefacts, attached reflections and files | Artefacts, ArtefactDetail, MediaList | artefacts, artefactDetails and media in src/content.ts |
| Mentor and peer feedback | Feedback | mentor and peerGroups, with media in src/content.ts |
| Scores, descriptors and justifications | Assessment | rubric, rubricDescriptors and rubricEvidence in src/content.ts |
| Reflection and roadmap | Information, Development | Reflection copy and roadmap |
| Citations and consent | Information, MediaList | referenceSubjects and the media approval and consent fields |
