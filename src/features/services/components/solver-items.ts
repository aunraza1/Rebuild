import { problemPhotos } from '@/config/photos';
import type { Service } from '@/features/services/services';

export type SolverItem = {
  title: string;
  description: string;
  answerTitle: string;
  answer: string;
  photo?: { src: string; alt: string };
};

/** Problems and solutions are listed in matching order in the service data. */
export function solverItems(service: Service): SolverItem[] {
  return service.problems.map((problem, index) => ({
    title: problem.title,
    description: problem.description,
    answerTitle: service.solutions[index]?.title ?? '',
    answer: service.solutions[index]?.description ?? '',
    photo: problemPhotos[problem.title],
  }));
}
