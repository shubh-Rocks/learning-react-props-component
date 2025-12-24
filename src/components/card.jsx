import React from "react";
import { Bookmark } from "lucide-react";
const card = (props) => {
  return (
    <div className="card">
      <div className="top">
        <img src={props.brandlogo} alt="logo" />
        <button>
          <span>save</span> <Bookmark size={22} strokeWidth={1.75} />
        </button>
      </div>

      <div className="center">
        <div>
          <h1>
            {props.company} <span>{props.datePosted}</span>
          </h1>
        </div>

        <h3>{props.post}</h3>

        <div className="tag">
          <h4>{props.tag1}</h4>
          <h4>{props.tag2}</h4>
        </div>
      </div>

      <div className="bottom">
        <h5>
          <span>${props.pay}/hr</span>
          <br></br>
          <span>{props.location}</span>
        </h5>

        <div>
          <button>Apply now</button>
        </div>
      </div>
    </div>
  );
};

export default card;
