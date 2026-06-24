import React from 'react';
import { Bookmark } from 'lucide-react';

function Cards(props) {
  console.log(props.company);
  return (
    <div className="cards">
      <div className="top">
        <img
          src={props.logo}
          alt={props.company}
        />
        <button>
          Save <Bookmark size={20} />
        </button>
      </div>

      <div className="centre">
        <h3>
          {props.company}<span>{props.post}</span>
        </h3>
        <h2>{props.job}</h2>

        <div className="tag">
          {props.tags.map((tag, index) => (
            <h4 key={index}>{tag}</h4>
          ))}
        </div>
      </div>

      <div className="bottom">
        <div>
          <h3>${props.sal}/hr</h3>
          <p>{props.loc}</p>
        </div>
        <button>Apply</button>
      </div>
    </div>
  );
}

export default Cards;