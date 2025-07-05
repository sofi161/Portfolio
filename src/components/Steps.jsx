import "./Contact.css";

const Steps = ({ number, title, desc, stepTag }) => (
  <div className="card hovering">
    <div className="card-header">
      <div className="card-number">{number}</div>
      <h3 className="card-title">{title}</h3>
    </div>
    <p className="card-desc">{desc}</p>
  </div>
);
export default Steps;
