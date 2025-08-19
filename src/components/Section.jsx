import Card from "./Card";
import { Link } from "react-router-dom";

export default function Section({ title, items, link }) {
  return (
    <section className="my-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>{title}</h2>
        <Link to={link} className="btn btn-primary">View More</Link>
      </div>
      <div className="row">
        {items.map(item => (
          <div key={item.id} className="col-md-4 mb-3">
            <Card item={item} />
          </div>
        ))}
      </div>
    </section>
  );
}
