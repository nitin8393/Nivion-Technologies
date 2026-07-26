import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import * as THREE from "three";

const FloatingPlanet = () => {
  const mountRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    if (!mountRef.current) return;

    // --- THREE.JS SCENE SETUP ---
    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    const scene = new THREE.Scene();

    // Responsive Camera (z-axis matches perfect viewing scale)
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    // --- GLSL SHADER DEFINITIONS FOR FUTURISTIC EARTH (PRATHIVI) ---
    const vertexShader = `
      varying vec3 vNormal;
      varying vec3 vPosition;
      varying vec2 vUv;
      varying vec3 vViewPosition;

      void main() {
        vNormal = normalize(normalMatrix * normal);
        vPosition = position;
        vUv = uv;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPosition = -normalize(mvPosition.xyz);
        gl_Position = projectionMatrix * mvPosition;
      }
    `;

    const fragmentShader = `
      uniform float uTime;
      uniform vec3 uColorOcean;
      uniform vec3 uColorLand;
      uniform vec3 uColorSand;
      uniform vec3 uColorGlow;
      varying vec3 vNormal;
      varying vec3 vPosition;
      varying vec2 vUv;
      varying vec3 vViewPosition;

      // Classic 3D Noise for continental cyber grids
      float hash(vec3 p) {
        p = fract(p * 0.3183099 + vec3(0.1, 0.1, 0.1));
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }

      float noise(vec3 x) {
        vec3 i = floor(x);
        vec3 f = fract(x);
        f = f*f*(3.0-2.0*f);
        return mix(mix(mix(hash(i+vec3(0,0,0)), hash(i+vec3(1,0,0)), f.x),
                       mix(hash(i+vec3(0,1,0)), hash(i+vec3(1,1,0)), f.x), f.y),
                   mix(mix(hash(i+vec3(0,0,1)), hash(i+vec3(1,0,1)), f.x),
                       mix(hash(i+vec3(0,1,1)), hash(i+vec3(1,1,1)), f.x), f.y), f.z);
      }

      void main() {
        // Fresnel edge highlighted glow
        float fresnel = pow(1.0 - max(0.0, dot(vNormal, vViewPosition)), 2.0);

        // Procedural Earth landmasses (simplex noise)
        float n = noise(vPosition * 1.5 + vec3(uTime * 0.015, uTime * 0.02, uTime * 0.008));
        
        vec3 baseColor;
        if (n > 0.48) {
          baseColor = uColorLand;
        } else if (n > 0.45) {
          // Shore transition beach sand
          float t = (n - 0.45) / 0.03;
          baseColor = mix(uColorSand, uColorLand, t);
        } else {
          baseColor = uColorOcean;
        }

        // Add cyber grid lines overlaying the Earth for a futuristic digital Earth look
        vec2 gridUv = fract(vUv * 24.0);
        float gridLine = smoothstep(0.04, 0.0, abs(gridUv.x - 0.5)) + smoothstep(0.04, 0.0, abs(gridUv.y - 0.5));
        gridLine = clamp(gridLine, 0.0, 1.0) * 0.35; // Subtle holographic overlay

        baseColor = mix(baseColor, vec3(0.0, 0.9, 0.9), gridLine);

        // Procedural rotating clouds
        float cloudNoise = noise(vPosition * 2.0 - vec3(uTime * 0.03, -uTime * 0.02, uTime * 0.01));
        float clouds = smoothstep(0.52, 0.65, cloudNoise);
        vec3 cloudColor = vec3(0.98, 0.98, 1.0);

        vec3 finalColor = mix(baseColor, cloudColor, clouds * 0.75);

        // Add Fresnel glowing atmosphere rim
        finalColor += uColorGlow * fresnel * 0.9;

        gl_FragColor = vec4(finalColor, 0.95);
      }
    `;

    // Planet Core Sphere Geometry and ShaderMaterial
    const planetGeometry = new THREE.SphereGeometry(1.8, 64, 64);
    const planetMaterial = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uColorOcean: { value: new THREE.Color('#0055ff') }, // Vibrant Electric Blue Ocean
        uColorLand: { value: new THREE.Color('#2ecc71') },  // Styled Lush Green Continent
        uColorSand: { value: new THREE.Color('#f1c40f') },  // Beach Yellow Sand
        uColorGlow: { value: new THREE.Color('#00a2ff') },  // Atmospheric Electric Blue Glow
      },
    });

    const planetMesh = new THREE.Mesh(planetGeometry, planetMaterial);

    // --- 3. ATMOSPHERE FRESNEL GLOW SPHERE ---
    const atmosphereVertexShader = `
      varying vec3 vNormal;
      varying vec3 vViewPosition;

      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPosition = -normalize(mvPosition.xyz);
        gl_Position = projectionMatrix * mvPosition;
      }
    `;

    const atmosphereFragmentShader = `
      uniform vec3 uColorGlow;
      varying vec3 vNormal;
      varying vec3 vViewPosition;

      void main() {
        float fresnel = pow(1.0 - max(0.0, dot(vNormal, vViewPosition)), 4.0);
        vec3 finalGlow = uColorGlow * fresnel * 2.2;
        gl_FragColor = vec4(finalGlow, fresnel * 0.8);
      }
    `;

    const atmosphereGeometry = new THREE.SphereGeometry(1.88, 64, 64);
    const atmosphereMaterial = new THREE.ShaderMaterial({
      vertexShader: atmosphereVertexShader,
      fragmentShader: atmosphereFragmentShader,
      uniforms: {
        uColorGlow: { value: new THREE.Color('#00a2ff') },
      },
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
    });

    const atmosphereMesh = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);

    // --- 4. TACTICAL HOLOGRAPHIC ORBITAL RINGS ---
    const ringGeometry = new THREE.RingGeometry(2.4, 2.7, 64, 8);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0x00dddd,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide,
    });
    const ringMesh = new THREE.Mesh(ringGeometry, ringMaterial);
    ringMesh.rotation.x = Math.PI / 2.3;
    ringMesh.rotation.y = Math.PI / 8;

    // Secondary pink accent orbit ring
    const ringGeometry2 = new THREE.RingGeometry(2.55, 2.58, 64, 1);
    const ringMaterial2 = new THREE.MeshBasicMaterial({
      color: 0xff0099,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
    });
    const ringMesh2 = new THREE.Mesh(ringGeometry2, ringMaterial2);
    ringMesh2.rotation.x = Math.PI / 2.1;
    ringMesh2.rotation.y = -Math.PI / 6;

    // --- 5. SMALL DATA ORBITING SATELLITES ---
    const satelliteGroup = new THREE.Group();

    const sat1Geometry = new THREE.BoxGeometry(0.12, 0.12, 0.12);
    const sat1Material = new THREE.MeshBasicMaterial({ color: 0x79ff5b, wireframe: true });
    const sat1 = new THREE.Mesh(sat1Geometry, sat1Material);
    satelliteGroup.add(sat1);

    const sat2Geometry = new THREE.OctahedronGeometry(0.1, 0);
    const sat2Material = new THREE.MeshBasicMaterial({ color: 0x00dddd });
    const sat2 = new THREE.Mesh(sat2Geometry, sat2Material);
    satelliteGroup.add(sat2);

    // Grouping all planet assets together
    const planetGroup = new THREE.Group();
    planetGroup.add(planetMesh);
    planetGroup.add(atmosphereMesh);
    planetGroup.add(ringMesh);
    planetGroup.add(ringMesh2);
    planetGroup.add(satelliteGroup);
    scene.add(planetGroup);

    // Initial scale to prevent jumpy entrance
    planetGroup.scale.set(0.1, 0.1, 0.1);

    // --- MOTION AND TRACKING LOGIC ---
    let currentX = 2.3;
    let currentY = 0.0;
    let currentScale = 1.0;
    let targetX = 2.3;
    let targetY = 0.0;
    let targetScale = 1.0;

    const handleScrollAndRoute = () => {
      const path = window.location.pathname;
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = maxScroll > 0 ? scrollY / maxScroll : 0;
      const width = window.innerWidth;

      // Responsive spacing multiplier to prevent the planet from going off-screen on smaller devices
      const multiplier = width < 600 ? 1.0 : (width < 1024 ? 1.6 : 2.3);

      if (path === "/contact") {
        // Starts on the right and glides left opposite the contact form on scroll
        targetX = multiplier - (scrollPercent * multiplier * 2.0);
        targetY = width < 600 ? -0.8 : -0.2;
        targetScale = width < 600 ? 0.85 : 1.35;
      } else if (path === "/about") {
        // Starts on the left and glides right on scroll
        targetX = -multiplier + (scrollPercent * multiplier * 2.0);
        targetY = width < 600 ? -0.8 : 0.0;
        targetScale = width < 600 ? 0.9 : 1.3;
      } else if (path === "/services") {
        // Starts on the right and glides left on scroll
        targetX = (width < 600 ? 1.1 : 2.5) * (1.0 - scrollPercent * 2.0);
        targetY = width < 600 ? -1.0 : -0.2;
        targetScale = width < 600 ? 0.75 : 1.15;
      } else if (path === "/portfolio") {
        // Starts on the left and glides right on scroll
        targetX = -(width < 600 ? 1.1 : 2.3) * (1.0 - scrollPercent * 2.0);
        targetY = width < 600 ? -0.9 : -0.1;
        targetScale = width < 600 ? 0.75 : 1.1;
      } else {
        // HOME PAGE & GENERAL ROUTING (Oscillating left and right smoothly back and forth on scroll!)
        targetScale = width < 600 ? 0.95 : 1.35;
        const wave = Math.cos(scrollPercent * Math.PI * 5.0); // Alternates left/right 5 times over sections
        
        // Glide between left and right based on page scroll
        targetX = wave * multiplier;
        
        // Add subtle vertical drifting based on scroll
        targetY = (width < 600 ? -0.6 : 0.0) + Math.sin(scrollPercent * Math.PI) * 0.2;
      }

      // Add a tiny real-time parallax sway offset based on scroll Y
      const scrollFloatX = Math.sin(scrollY * 0.002) * (width < 600 ? 0.15 : 0.3);
      targetX += scrollFloatX;
    };

    // --- ANIMATION RENDER LOOP ---
    const clock = new THREE.Clock();
    let reqId;

    const animate = () => {
      reqId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Update shader uTime uniform
      planetMaterial.uniforms.uTime.value = elapsedTime;

      // Recalculate scroll percent and targets dynamically on every single frame!
      handleScrollAndRoute();

      // Rotate planet core clockwise slowly
      planetMesh.rotation.y = -elapsedTime * 0.08;
      planetMesh.rotation.x = -elapsedTime * 0.02;
      
      // Rotate atmosphere clockwise
      atmosphereMesh.rotation.y = -elapsedTime * 0.08;

      // Rotate orbital rings
      ringMesh.rotation.z = -elapsedTime * 0.05;
      ringMesh2.rotation.z = elapsedTime * 0.07;

      // Animate Satellites
      sat1.position.x = Math.cos(elapsedTime * 0.6) * 2.8;
      sat1.position.z = Math.sin(elapsedTime * 0.6) * 2.8;
      sat1.position.y = Math.sin(elapsedTime * 0.3) * 0.8;
      sat1.rotation.y = elapsedTime * 2;

      sat2.position.x = Math.cos(-elapsedTime * 0.8 + 2.0) * 3.1;
      sat2.position.z = Math.sin(-elapsedTime * 0.8 + 2.0) * 3.1;
      sat2.position.y = Math.cos(elapsedTime * 0.4) * 0.6;
      sat2.rotation.x = elapsedTime * 1.5;

      // LERP (Linear Interpolation) for fluid weightless motion transitions
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      currentScale += (targetScale - currentScale) * 0.06;

      planetGroup.position.x = currentX;
      planetGroup.position.y = currentY;
      planetGroup.scale.setScalar(currentScale);

      renderer.render(scene, camera);
    };

    animate();

    // --- WINDOW RESIZING ---
    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // --- CLEANUP ---
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(reqId);
      
      if (renderer && renderer.domElement && mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
      
      planetGeometry.dispose();
      planetMaterial.dispose();
      atmosphereGeometry.dispose();
      atmosphereMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      ringGeometry2.dispose();
      ringMaterial2.dispose();
      sat1Geometry.dispose();
      sat1Material.dispose();
      sat2Geometry.dispose();
      sat2Material.dispose();
      renderer.dispose();
    };
  }, [location.pathname]); // Re-calculate target positions when navigating routes!

  return (
    <div 
      ref={mountRef} 
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 1, // Render behind active content but on top of background layers
        opacity: 0.9
      }}
    />
  );
};

export default FloatingPlanet;
