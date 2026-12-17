
import "./NotebookPage.css";

export default function NotebookPage({ children }) {
  return (
    <main className="notebook-page">
      <div className="notebook-binding" aria-hidden="true">
        <div className="binding-holes">
          {Array.from({ length: 18 }).map((_, index) => (
            <span className="binding-hole" key={index} />
          ))}
        </div>
      </div>

      <div className="notebook-content">{children}</div>
    </main>
  );
}

