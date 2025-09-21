import React from "react";

export default function PixaInfo({ term, items, loading }) {
  if (loading) {
    return (
      <div className="text-center mt-3">
        <div style={{ width: "5rem", height: "5rem" }} className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-3">
      <h4 className="mb-3">תוצאות עבור: <strong>{term}</strong> ({items.length})</h4>

      <div className="row row-cols-2 row-cols-md-4 g-3">
        {items.map((hit) => (
          <div className="col" key={hit.id}>
            <div className="card h-100 shadow-sm">
              <img
                src={hit.webformatURL || hit.previewURL}
                alt={hit.tags}
                className="card-img-top"
                style={{ aspectRatio: "4/3", objectFit: "cover" }}
              />
              <div className="card-body p-2">
                <div className="small text-muted">{hit.tags}</div>
                <a
                  href={hit.largeImageURL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm btn-outline-primary mt-2"
                >
                  פתיחה בגודל מלא
                </a>
              </div>
            </div>
          </div>
        ))}

        {items.length === 0 && (
          <div className="text-muted">אין תוצאות להצגה.</div>
        )}
      </div>

      <div className="mt-3">
        <small className="text-muted">
          התמונות מסופקות ע״י{" "}
          <a href="https://pixabay.com/service/about/api/" target="_blank" rel="noreferrer">
            Pixabay API
          </a>
        </small>
      </div>
    </div>
  );
}
