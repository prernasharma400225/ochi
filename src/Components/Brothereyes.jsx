import React from "react";

const App = () => {
  const summaryStyle = {
    listStyle: "none", 
  };

  return (
    <details>
      <summary style={summaryStyle}>
        Details
        <span style={{ display: "none" }}>&#x25BC;</span> {/* Optional marker removal */}
      </summary>
      <p>Something small enough to escape casual notice.</p>
    </details>
  );
};

export default App;
