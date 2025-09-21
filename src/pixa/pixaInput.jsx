import React, { useRef } from "react";

export default function PixaInput({ doApi }) {
  const inputRef = useRef();

  const search = () => doApi?.(inputRef.current.value);

  return (
    <div className="bg-warning p-2">
      <div className="col-md-6 d-flex">
        <input
          ref={inputRef}
          placeholder="search for images..."
          type="text"
          className="form-control"
          onKeyDown={(e) => {
            if (e.key === "Enter") search();
          }}
        />
        <button onClick={search} className="btn btn-info ms-2">Search</button>
      </div>
    </div>
  );
}
