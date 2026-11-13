import { Link } from "react-router-dom";
import { Reveal } from "../hooks/reveal.jsx";
import { author, published, readTime, tint } from "../blog.js";

export default function BlogCard({ a, i = 0 }) {
  return (
    <Reveal as={Link} to={`/blog/${a.slug}`} kind="plain" delay={(i % 3) * 110} className="bl-card">
      <div className="clip" style={{ backgroundColor: tint(a) }}>
        <i style={{ backgroundImage: a.cover_image ? `url(${a.cover_image})` : "none" }} />
      </div>
      <div className="rise bl-card__txt">
        <small><b>{author(a)}</b> · {published(a)}</small>
        <h3>{a.title}</h3>
        <p>{a.excerpt}</p>
        <span>{readTime(a)} · ♥ {a.likes_count} · {a.comments_count} commentaire{a.comments_count > 1 ? "s" : ""}</span>
      </div>
    </Reveal>
  );
}
