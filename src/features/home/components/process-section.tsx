import { StoryScenes } from '@/components/shared/story-scenes';

const STEPS = [
  {
    title: 'Tell us about your property',
    description: 'Location, the help you need and your timeline.',
  },
  { title: 'Agree a clear plan', description: 'Scope, visit where needed and a written quote.' },
  {
    title: 'One team delivers',
    description: 'Work coordinated through a single point of contact.',
  },
  { title: 'Stay informed', description: 'Photographs and updates until the job is done.' },
];

/** How an enquiry runs, on the home page. */
export function ProcessSection() {
  return (
    <StoryScenes
      titleId="process-title"
      title={
        <>
          Simple from <span className="accent">the first message.</span>
        </>
      }
      steps={STEPS}
    />
  );
}
