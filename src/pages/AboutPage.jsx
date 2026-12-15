import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <>
      <section className="page-intro">
        <div>
          <h1>About FIXED Society</h1>
          <p>
            Bridging classroom theory with practical software engineering and teamwork at Borg El Arab Technological University.
          </p>
        </div>
        <Link to="/members" className="btn btn-white">Meet the Team</Link>
      </section>

      <section className="grid-2" style={{ marginBottom: "22px" }}>
        <article className="card">
          <span className="badge">Our Mission</span>
          <h3>Practical Skills for Every IT Student</h3>
          <p>
            We empower students in the Information Technology Department through peer-led coding labs,
            real-world web projects, and collaborative competitions that prepare them for industry careers.
          </p>
        </article>
        <article className="card">
          <span className="badge badge-teal">Our Vision</span>
          <h3>A Thriving Campus Innovation Hub</h3>
          <p>
            To make BATU a recognized center for student-built software solutions, open-source contributions,
            and technological leadership across Egypt.
          </p>
        </article>
      </section>

      <section className="panel" style={{ marginBottom: "22px" }}>
        <div className="panel-header">
          <div>
            <h2>Technical Tracks</h2>
            <p>Four focused learning paths guided by club mentors</p>
          </div>
        </div>
        <div className="grid-4">
          <article className="card">
            <span className="badge">Track 01</span>
            <h3>Web Development</h3>
            <p>HTML5, CSS3, responsive layouts, React, and Firebase cloud apps.</p>
          </article>
          <article className="card">
            <span className="badge badge-teal">Track 02</span>
            <h3>AI &amp; Data Science</h3>
            <p>Python programming, data visualization, and machine learning basics.</p>
          </article>
          <article className="card">
            <span className="badge">Track 03</span>
            <h3>Cybersecurity</h3>
            <p>Web application security fundamentals, network defense, and CTFs.</p>
          </article>
          <article className="card">
            <span className="badge badge-teal">Track 04</span>
            <h3>UI/UX &amp; Product</h3>
            <p>Wireframing, accessibility, user testing, and clean interface design.</p>
          </article>
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <h2>Semester Club Workflow</h2>
            <p>How members learn, ship projects, and compete every term</p>
          </div>
          <Link to="/register" className="btn btn-primary btn-sm">Join an Event</Link>
        </div>
        <div className="grid-3">
          <div className="card">
            <span className="badge">Step 01</span>
            <h3>Weekly Lab Workshops</h3>
            <p>Hands-on coding sessions in IT Labs covering real front-end and cloud tools.</p>
          </div>
          <div className="card">
            <span className="badge badge-teal">Step 02</span>
            <h3>Open Code Reviews</h3>
            <p>Peer feedback on HTML, CSS, JavaScript, React, and team project structure.</p>
          </div>
          <div className="card">
            <span className="badge">Step 03</span>
            <h3>Campus Hackathons</h3>
            <p>Team-based sprints to build practical software solutions for BATU.</p>
          </div>
        </div>
      </section>
    </>
  );
}
