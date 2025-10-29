import ExperienceCanvas from '@/components/canvas/ExperienceCanvas';

export default function HomePage() {
  return (
    <main className="home">
      <div className="content">
        <div className="tag">
          <span>✦</span> BINIX Portfolio
        </div>
        <h1>
          Creative Developer
          <br />
          Building Interactive Web Experiences
        </h1>
        <p>
          Exploring the intersection of design, code, and 3D graphics to create
          engaging digital experiences.
        </p>
      </div>
      <ExperienceCanvas />
    </main>
  );
}
