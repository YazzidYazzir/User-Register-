import React from "react";

function ChildForm({
  childrenCount,
  childNames,
  handleChildName,
}) {
  return (
    <>
      {[...Array(Number(childrenCount))].map((_, index) => (
        <div key={index}>
          <label>Child {index + 1} Name</label>

          <input
            type="text"
            placeholder={`Enter Child ${index + 1} Name`}
            value={childNames[index] || ""}
            onChange={(e) =>
              handleChildName(index, e.target.value)
            }
          />
        </div>
      ))}
    </>
  );
}

export default ChildForm;