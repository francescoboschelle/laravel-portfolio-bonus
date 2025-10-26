import useGlobalContext from "../contexts/useGlobalContext";
import Card from "../components/Card";

export default function HomePage() {
  const projects = useGlobalContext();

  return (
    <div className="container my-5">
      <h2 className="mb-4">Home Page</h2>
      {!projects || projects.length === 0 ? (
        <p>Loading projects...</p>
      ) : (
        projects.map((project) => <Card key={project.id} project={project} />)
      )}
    </div>
  );
}
