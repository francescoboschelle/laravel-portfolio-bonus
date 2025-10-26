export default function Card(props) {
  const isDetail = props.isDetail || false;
  const { id, name, client, date, summary, type } = props.project || {};

  const cardContent = (
    <div className={`card mb-4 ${isDetail ? "border-primary" : ""}`}>
      <div className="card-body">
        <h5 className="card-title">{name || "No title"}</h5>
        <h6 className="card-subtitle mb-2 text-muted">
          For {client || "Unknown"} |{" "}
          {date ? new Date(date).toLocaleDateString() : "No date"} |{" "}
          {type?.name || "No types"}
        </h6>
        {isDetail ? (
          <p className="card-text">{summary || "No content"}</p>
        ) : (
          <p className="card-text">
            {(summary || "No content").slice(0, 100)}...
          </p>
        )}
      </div>
    </div>
  );

  return !isDetail ? (
    <a
      href={`/projects/${id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      {cardContent}
    </a>
  ) : (
    cardContent
  );
}
