import React from "react";

function VotingEligibility() {
  // User age
  const age = 20;

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Voting Eligibility Checker</h1>

      <h2>
        {age >= 18
          ? "You are eligible to vote"
          : "You are not eligible to vote"}
      </h2>
    </div>
  );
}

export default VotingEligibility;