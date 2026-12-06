import { BrandCrucibleDiagram } from './BrandCrucibleDiagram';
import { BuyOrWaitDiagram } from './BuyOrWaitDiagram';
import { DeepTraceDiagram } from './DeepTraceDiagram';
import { SkillMatchDiagram } from './SkillMatchDiagram';

export interface ProjectDiagramProps {
  readonly index: string;
}

export function ProjectDiagram({ index }: ProjectDiagramProps) {
  switch (index) {
    case '01':
      return <BrandCrucibleDiagram />;
    case '02':
      return <BuyOrWaitDiagram />;
    case '03':
      return <DeepTraceDiagram />;
    case '04':
      return <SkillMatchDiagram />;
    default:
      return null;
  }
}
