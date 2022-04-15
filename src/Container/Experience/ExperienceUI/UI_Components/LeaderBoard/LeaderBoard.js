import React from "react";
import "./LeaderBoard.css";
import CloseIcon from "@mui/icons-material/Close";
import { useSelector } from "react-redux";

const test = [
  { Rank: 1, Name: "Surender", Time: "1" },
  { Rank: 2, Name: "Hardik", Time: "2" },
];
export default function LeaderBoard({ onClose }) {
  const userDataReducer = useSelector((state) => state.UserReducer.userData);
  return (
    <div className="leaderBoard_root">
      <button
        className="leaderBoard_CloseBTN"
        onClick={() => {
          onClose();
        }}
      >
        <CloseIcon fontSize="small" style={{ color: "#333333" }} />
      </button>
      <header style={{ fontSize: "2rem" }}>LEADERBOARD</header>
      <div className="leaderBoard_Container">
        <div className="leaderboard_columns">
          <header>RANK</header>
          <div className="leaderboard_columns">
            {test.map((e) => (
              <text
                style={{
                  color:
                    userDataReducer.FirstName == e.Name ? "#EB5A02" : "#757575",
                  fontWeight:
                    userDataReducer.FirstName == e.Name ? "bold" : 400,
                }}
              >
                {e.Rank}
              </text>
            ))}
          </div>
        </div>
        <div className="leaderboard_columns">
          <header>NAME</header>
          <div className="leaderboard_columns">
            {test.map((e) => (
              <text
                style={{
                  color:
                    userDataReducer.FirstName == e.Name ? "#EB5A02" : "#757575",
                  fontWeight:
                    userDataReducer.FirstName == e.Name ? "bold" : 400,
                }}
              >
                {e.Name}
              </text>
            ))}
          </div>
        </div>
        <div className="leaderboard_columns">
          <header>TIME</header>
          <div className="leaderboard_columns">
            {test.map((e) => (
              <text
                style={{
                  color:
                    userDataReducer.FirstName == e.Name ? "#EB5A02" : "#757575",
                  fontWeight:
                    userDataReducer.FirstName == e.Name ? "bold" : 400,
                }}
              >
                {e.Time}
              </text>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
