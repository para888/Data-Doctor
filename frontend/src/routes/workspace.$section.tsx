import { createFileRoute, notFound } from '@tanstack/react-router';
import { Workspace, workspaceSections } from '../components/workspace';
export const Route = createFileRoute('/workspace/$section')({
  beforeLoad: ({params}) => { if (!workspaceSections.includes(params.section)) throw notFound(); },
  component: WorkspacePage,
});
function WorkspacePage(){const {section}=Route.useParams();return <Workspace key={section} section={section}/>;}
