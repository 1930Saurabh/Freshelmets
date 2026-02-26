import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const productSpecs = [
  { label: 'Safety Rating', value: 'ECE 22.06 + DOT' },
  { label: 'Weight', value: '1.38 kg ultra-light shell' },
  { label: 'Ventilation', value: '6 intake + 4 exhaust channels' },
  { label: 'Smart Features', value: 'App telemetry + crash alerting' }
];

const learningModules = [
  {
    title: 'Fit & comfort guide',
    detail:
      'Teach buyers how to size, lock, and optimize their helmet fit with interactive walkthrough content.'
  },
  {
    title: 'Safety science',
    detail:
      'Show engineering layers, impact dissipation, and test standards in plain language with educational visuals.'
  },
  {
    title: 'Care and maintenance',
    detail:
      'Build trust through short lessons on visor cleaning, liner replacement, and long-term care.'
  }
];

const engagementFeatures = [
  'Live launch events with embedded product demos',
  'Gamified product education quizzes',
  'Personalized feature suggestions based on rider profile',
  'Automated follow-up sequences for enquiry conversions'
];

function Hero3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0.15, 4.2);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.1);
    keyLight.position.set(4, 3, 3);
    scene.add(keyLight);
    scene.add(new THREE.AmbientLight(0x7dd3fc, 0.45));

    const helmetGroup = new THREE.Group();
    scene.add(helmetGroup);

    const shell = new THREE.Mesh(
      new THREE.SphereGeometry(1.25, 64, 64, 0, Math.PI * 2, 0.15, Math.PI * 0.85),
      new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.6, roughness: 0.23 })
    );
    helmetGroup.add(shell);

    const visor = new THREE.Mesh(
      new THREE.TorusGeometry(0.8, 0.22, 28, 80, Math.PI),
      new THREE.MeshPhysicalMaterial({
        color: 0x67e8f9,
        roughness: 0.05,
        transmission: 0.8,
        thickness: 0.4,
        transparent: true,
        opacity: 0.45
      })
    );
    visor.position.set(0, -0.34, 0.44);
    visor.rotation.set(-0.31, 0, 0);
    helmetGroup.add(visor);

    const ventMaterial = new THREE.MeshStandardMaterial({ color: 0xf97316, metalness: 0.5, roughness: 0.25 });
    const leftVent = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.55, 26), ventMaterial);
    leftVent.position.set(-0.58, 0.2, 0.2);
    leftVent.rotation.z = -Math.PI / 4;

    const rightVent = leftVent.clone();
    rightVent.position.x = 0.58;
    rightVent.rotation.z = Math.PI / 4;

    helmetGroup.add(leftVent, rightVent);

    let frame;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = performance.now() * 0.001;
      helmetGroup.rotation.y = t * 0.35;
      helmetGroup.rotation.x = Math.sin(t * 0.8) * 0.08;
      helmetGroup.position.y = Math.sin(t * 1.1) * 0.08;
      renderer.render(scene, camera);
    };

    animate();

    const onResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };

    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(frame);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="canvas-wrap" role="img" aria-label="3D animated helmet showcase" />;
}

function App() {
  const [enquiryStatus, setEnquiryStatus] = useState('');

  const onSubmit = (event) => {
    event.preventDefault();
    setEnquiryStatus('Thanks! Our product specialist will contact you within one business day.');
    event.currentTarget.reset();
  };

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">3D Product Showcase Platform</p>
          <h1>Engage riders with immersive product education & conversion-focused enquiries.</h1>
          <p className="hero-copy">
            Freshelmets combines interactive 3D storytelling, educational micro-content, and smart lead capture to
            convert curiosity into qualified demand.
          </p>
          <div className="cta-row">
            <a href="#enquiry" className="primary-btn">
              Get a Demo
            </a>
            <a href="#education" className="secondary-btn">
              Explore Modules
            </a>
          </div>
        </div>
        <Hero3D />
      </header>

      <section className="card-grid specs" aria-label="Product highlights">
        {productSpecs.map((spec) => (
          <article key={spec.label} className="card">
            <h3>{spec.label}</h3>
            <p>{spec.value}</p>
          </article>
        ))}
      </section>

      <section id="education" className="section-block">
        <h2>Education content that drives buyer confidence</h2>
        <div className="card-grid">
          {learningModules.map((module) => (
            <article key={module.title} className="card">
              <h3>{module.title}</h3>
              <p>{module.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block engagement">
        <h2>Customer engagement experiences built for action</h2>
        <ul>
          {engagementFeatures.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </section>

      <section id="enquiry" className="section-block enquiry">
        <h2>Capture more enquiries</h2>
        <p>Share your goals and we will design a tailored product showcase flow for your audience.</p>
        <form onSubmit={onSubmit}>
          <label>
            Name
            <input type="text" name="name" required />
          </label>
          <label>
            Work email
            <input type="email" name="email" required />
          </label>
          <label>
            What are you launching?
            <textarea name="needs" rows="4" placeholder="Tell us about your product campaign" required />
          </label>
          <button type="submit">Submit enquiry</button>
        </form>
        {enquiryStatus ? <p className="success-msg">{enquiryStatus}</p> : null}
      </section>
    </div>
  );
}

export default App;
