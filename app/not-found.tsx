import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import { ProjectModalTrigger } from "@/components/ProjectModalTrigger";

export default function NotFound() {
  return (
    <section className="band">
      <div className="container prose">
        <span className="section-label">404 · Page not found</span>
        <h1>This page could not be found.</h1>
        <p className="lede">
          The route may have moved or does not exist. Return home or jump to one of the main
          sections below.
        </p>
        <div className="btn-row" style={{ marginBottom: 32 }}>
          <Link className="btn" href="/">
            Return home
          </Link>
          <Link className="btn btn-secondary" href="/solutions">
            All solutions
          </Link>
        </div>
        <div className="ruled-list">
          <Link className="ruled-row" href="/industries" style={{ gridTemplateColumns: "1fr auto" }}>
            <span style={{ fontWeight: 600 }}>Industries</span>
            <ArrowRightIcon size={15} />
          </Link>
          <Link className="ruled-row" href="/tools" style={{ gridTemplateColumns: "1fr auto" }}>
            <span style={{ fontWeight: 600 }}>Planning tools</span>
            <ArrowRightIcon size={15} />
          </Link>
          <ProjectModalTrigger className="ruled-row ruled-row-btn">
            <span style={{ fontWeight: 600 }}>Discuss a project</span>
            <ArrowRightIcon size={15} />
          </ProjectModalTrigger>
        </div>
      </div>
    </section>
  );
}
