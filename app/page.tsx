"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import * as THREE from "three";

export default function IntroPage() {
  const mountRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const [progress, setProgress] = useState(0);
  const [showWelcome, setShowWelcome] = useState(false);

  /* ===================== PROGRESS SYSTEM ===================== */
 useEffect(() => {
  if (progress < 100) {
    const timer = setTimeout(() => {
      setProgress((p) => p + 1);
    }, 65); // ~6.5 seconds total
    return () => clearTimeout(timer);
  } else {
    setTimeout(() => setShowWelcome(true), 800); // small pause after 100%
    setTimeout(() => router.push("/home"), 3500); // cinematic transition
  }
}, [progress, router]);


  /* ===================== THREE.JS ===================== */
  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    mountRef.current.appendChild(renderer.domElement);

    /* === HOLOGRAM TRIANGLE === */
    const geometry = new THREE.ConeGeometry(1.4, 2.6, 3);
    const material = new THREE.MeshBasicMaterial({
      color: 0x7c3aed,
      wireframe: true,
      transparent: true,
      opacity: 0.9,
    });

    const triangle = new THREE.Mesh(geometry, material);
    scene.add(triangle);

    /* === ROTATING HUD RING === */
    const ringGeometry = new THREE.RingGeometry(2.2, 2.3, 64);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    scene.add(ring);

    /* === NEBULA PARTICLES === */
    const starGeometry = new THREE.BufferGeometry();
    const starCount = 1600;
    const positions = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 40;
    }

    starGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const starMaterial = new THREE.PointsMaterial({
      color: 0x8b5cf6,
      size: 0.05,
    });

    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    /* === MOUSE INTERACTION === */
    const mouse = { x: 0, y: 0 };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", onMouseMove);

    /* === ANIMATION LOOP === */
    const animate = () => {
      requestAnimationFrame(animate);

      triangle.rotation.y += 0.01;
      triangle.rotation.x += 0.006;

      ring.rotation.z -= 0.008;
      stars.rotation.y += 0.0005;

      // Mouse parallax
      triangle.rotation.y += mouse.x * 0.03;
      triangle.rotation.x += mouse.y * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    /* === RESIZE === */
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", onMouseMove);
      mountRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="boot-root">
      {/* THREE.JS CANVAS */}
      <div ref={mountRef} className="three-container"></div>

      {/* UI OVERLAY */}
      <div className="boot-ui">
        {!showWelcome ? (
          <div className="hud">
            {/* CIRCULAR PROGRESS */}
            <svg className="progress-ring" width="200" height="200">
              <circle
                className="bg"
                cx="100"
                cy="100"
                r="90"
                strokeWidth="4"
              />
              <circle
                className="progress"
                cx="100"
                cy="100"
                r="90"
                strokeWidth="4"
                style={{
                  strokeDasharray: 2 * Math.PI * 90,
                  strokeDashoffset:
                    2 * Math.PI * 90 -
                    (progress / 100) * 2 * Math.PI * 90,
                }}
              />
            </svg>

            <div className="progress-text">{progress}%</div>
          </div>
        ) : (
          <div className="welcome-screen">
            <h1 className="glow glitch">WELCOME</h1>
            <p className="subtitle">to my digital universe</p>
          </div>
        )}
      </div>

      {/* STYLES */}
      <style>{`
        .boot-root {
          height: 100vh;
          background: radial-gradient(circle at top, #020617, #000000);
          overflow: hidden;
          position: relative;
        }

        .three-container {
          position: absolute;
          inset: 0;
          z-index: 1;
        }

        .boot-ui {
          position: relative;
          z-index: 10;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          font-family: "Courier New", monospace;
          color: #38bdf8;
          text-align: center;
        }

        /* ===== HUD ===== */
        .hud {
          position: relative;
        }

        .progress-ring {
          transform: rotate(-90deg);
        }

        .bg {
          fill: transparent;
          stroke: rgba(148, 163, 184, 0.2);
        }

        .progress {
          fill: transparent;
          stroke: #38bdf8;
          stroke-linecap: round;
          transition: stroke-dashoffset 0.05s linear;
          filter: drop-shadow(0 0 10px rgba(56,189,248,0.8));
        }

        .progress-text {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          color: #a855f7;
        }

        /* ===== WELCOME ===== */
        .welcome-screen {
          animation: fadeIn 1.5s ease forwards;
        }

        .glow {
          font-size: 4rem;
          background: linear-gradient(90deg, #38bdf8, #a855f7);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-shadow: 0 0 40px rgba(168,85,247,0.8);
        }

        .subtitle {
          margin-top: 12px;
          color: #94a3b8;
          letter-spacing: 0.25em;
        }

        /* ===== GLITCH ===== */
        .glitch {
          position: relative;
          animation: glitch 2s infinite;
        }

        @keyframes glitch {
          0% { transform: none; }
          20% { transform: skew(-0.5deg, -0.9deg); }
          40% { transform: skew(0.8deg, 0.2deg); }
          60% { transform: skew(-1deg, 0.4deg); }
          80% { transform: skew(0.2deg, -0.8deg); }
          100% { transform: none; }
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
