import { useParams } from "react-router-dom";
import Card from "../components/Card";
import useGlobalContext from "../contexts/useGlobalContext";

export default function ProjectPage() {
  const { id } = useParams();
  const projects = useGlobalContext();
  const project = projects.find((project) => project.id.toString() === id);

  return (
    <div className="container my-5">
      {!projects || projects.length === 0 ? (
        <p>Loading projects...</p>
      ) : project ? (
        <Card project={project} isDetail={true} />
      ) : (
        <p>Project not found.</p>
      )}
    </div>
  );
}
