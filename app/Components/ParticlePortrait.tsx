"use client";

import { useEffect, useRef } from "react";
import { getImageProps, type StaticImageData } from "next/image";
import * as THREE from "three";
import portrait from "../../public/my-animated-pic.png";

// How many dots per screen pixel, across and down.
// 1 = a dot every pixel (sharp). Lower = fewer, chunkier dots
// (0.5 = a dot every 2 pixels). Higher than 1 adds work
// without looking any sharper.
// The number of dots follows the box size: ~50k on a phone, ~165k on desktop.
const DOTS_PER_PIXEL = 1;

/**
 * Picks the smallest resized copy of the picture (made by Next.js's image
 * optimizer) that still has at least `neededWidth` pixels across.
 * A phone with a 280px box downloads a ~640px-wide file instead of the
 * full-size original.
 */
function pickSourceUrl(image: StaticImageData, neededWidth: number) {
  // A fixed pixel `sizes` (not "100vw") makes Next.js list every size it
  // can make, including the small ones (256px, 384px), not just 640px+.
  const { props } = getImageProps({
    src: image,
    alt: "",
    sizes: `${Math.ceil(neededWidth)}px`,
  });
  const options = (props.srcSet ?? "")
    .split(", ")
    .map((entry) => {
      const [url, width] = entry.trim().split(" ");
      return { url, width: parseInt(width, 10) };
    })
    .filter((option) => option.url && option.width >= neededWidth)
    .sort((a, b) => a.width - b.width);
  return options[0]?.url ?? image.src;
}

type Props = {
  /** Picture to build the dots from (transparent background). */
  src?: StaticImageData;
  /** Text for screen readers. */
  alt?: string;
  /** Shape of the box, width / height. */
  aspectRatio?: number;
};

/**
 * Rebuilds a picture out of glowing dots (Three.js). Moving the mouse,
 * or a finger, over it pushes the dots away; they spring back into place.
 */
export default function ParticlePortrait({
  src = portrait,
  alt = "Portrait of Parham Abdolmohammadi",
  aspectRatio = 1091 / 1150,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;

    // ---------- Scene, camera, renderer ----------
    // The camera always shows a box 2 units tall; its width follows the
    // container's shape, so the dots are never stretched.
    const worldHeight = 2;
    let worldWidth = worldHeight * aspectRatio;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(
      -worldWidth / 2,
      worldWidth / 2,
      worldHeight / 2,
      -worldHeight / 2,
      0.1,
      10,
    );
    camera.position.z = 2;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      // The browser can't do WebGL: show the normal picture instead.
      const fallback = document.createElement("img");
      fallback.src = pickSourceUrl(src, container.clientWidth * 2);
      fallback.alt = "";
      fallback.style.cssText =
        "width:100%;height:100%;object-fit:cover;object-position:bottom";
      container.appendChild(fallback);
      return () => fallback.remove();
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    // The canvas always fills its box (never a fixed pixel width), so the
    // box, and the page around it, can shrink and grow freely.
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
    container.appendChild(renderer.domElement);

    // Dots are made for the box size at load time. If the box later changes
    // size (window resized, phone rotated), the picture scales with it and
    // the dots grow or shrink by the same amount.
    let builtWidth = 0;
    let baseDotSize = 1;
    let material: THREE.PointsMaterial | undefined;

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      worldWidth = worldHeight * (w / h);
      camera.left = -worldWidth / 2;
      camera.right = worldWidth / 2;
      camera.updateProjectionMatrix();
      // `false`: only the drawing size changes; the CSS size stays 100%.
      renderer.setSize(w, h, false);
      if (material && builtWidth)
        material.size = baseDotSize * (w / builtWidth);
      renderer.render(scene, camera);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    // People who turned on "reduce motion" get a still dot portrait.
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // ---------- Pointer (mouse or finger) ----------
    let pointerX = 0;
    let pointerY = 0;
    let pointerInside = false;
    let animationFrame = 0;
    let startLoop = () => {};

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * worldWidth;
      pointerY = (0.5 - (event.clientY - rect.top) / rect.height) * worldHeight;
      pointerInside = true;
      startLoop();
    };
    const onPointerLeave = () => {
      pointerInside = false;
    };
    if (!reduceMotion) {
      container.addEventListener("pointermove", onPointerMove);
      container.addEventListener("pointerdown", onPointerMove);
      container.addEventListener("pointerleave", onPointerLeave);
      container.addEventListener("pointerup", onPointerLeave);
      container.addEventListener("pointercancel", onPointerLeave);
    }

    // ---------- Build the dots from the picture ----------
    let geometry: THREE.BufferGeometry | undefined;

    // Download a copy sized for this box: small on phones, larger on desktop.
    const image = new Image();
    image.src = pickSourceUrl(src, container.clientWidth * DOTS_PER_PIXEL);
    image.onload = () => {
      // The component may have been removed while the picture was loading.
      if (disposed) return;

      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) return;

      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      context.drawImage(image, 0, 0);
      const { data, width, height } = context.getImageData(
        0,
        0,
        canvas.width,
        canvas.height,
      );

      const isVisible = (x: number, y: number) => {
        const i = (y * width + x) * 4;
        return (
          data[i + 3] >= 20 && Math.max(data[i], data[i + 1], data[i + 2]) > 8
        );
      };

      // Find the part of the picture that actually has something in it,
      // so the empty space above the head is trimmed away.
      let top = 0;
      outer: for (; top < height; top += 2) {
        for (let x = 0; x < width; x += 2) if (isVisible(x, top)) break outer;
      }
      const cropHeight = height - top;

      // ---- Shrink the trimmed picture to exactly one pixel per dot ----
      // The browser's high-quality resize averages the pixels each dot
      // covers, which looks much smoother than picking single pixels.
      const boxWidthPx = container.clientWidth;
      const boxHeightPx = container.clientHeight;
      if (!boxWidthPx || !boxHeightPx) return;
      const fit = Math.min(boxWidthPx / width, boxHeightPx / cropHeight);
      const cols = Math.round(width * fit * DOTS_PER_PIXEL);
      const rows = Math.round(cropHeight * fit * DOTS_PER_PIXEL);

      const small = document.createElement("canvas");
      small.width = cols;
      small.height = rows;
      const smallContext = small.getContext("2d", { willReadFrequently: true });
      if (!smallContext) return;
      smallContext.imageSmoothingEnabled = true;
      smallContext.imageSmoothingQuality = "high";
      smallContext.drawImage(
        image,
        0,
        top,
        width,
        cropHeight,
        0,
        0,
        cols,
        rows,
      );
      const pixels = smallContext.getImageData(0, 0, cols, rows).data;

      // Size of one dot in the scene, and where the picture sits:
      // centered left-right, resting on the bottom edge.
      const cell = Math.min(worldWidth / cols, worldHeight / rows);
      const offsetY = -worldHeight / 2 + (rows * cell) / 2;

      const positions: number[] = [];
      const colors: number[] = [];
      const color = new THREE.Color();

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          if (pixels[i + 3] < 40) continue; // transparent background

          positions.push(
            (x + 0.5 - cols / 2) * cell,
            (rows / 2 - y - 0.5) * cell + offsetY,
            0,
          );
          // The picture's colors are sRGB; Three.js works in linear colors.
          color.setRGB(
            pixels[i] / 255,
            pixels[i + 1] / 255,
            pixels[i + 2] / 255,
            THREE.SRGBColorSpace,
          );
          colors.push(color.r, color.g, color.b);
        }
      }

      const home = new Float32Array(positions);
      const current = new Float32Array(positions);
      const velocity = new Float32Array(positions.length);

      geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(current, 3));
      geometry.setAttribute(
        "color",
        new THREE.Float32BufferAttribute(colors, 3),
      );

      // Just a touch bigger than the gap between dots, so they meet
      // without blurring into each other.
      baseDotSize = (1 / DOTS_PER_PIXEL) * 1.15;
      builtWidth = boxWidthPx;
      material = new THREE.PointsMaterial({
        size: baseDotSize,
        sizeAttenuation: false,
        vertexColors: true,
        transparent: true,
        depthWrite: false,
      });

      const points = new THREE.Points(geometry, material);
      points.frustumCulled = false;
      scene.add(points);
      resize(); // first draw

      const positionAttribute = geometry.getAttribute(
        "position",
      ) as THREE.BufferAttribute;

      // ---------- Animation ----------
      const pushRadius = 0.22;
      const pushStrength = 1.2;
      const returnStrength = 5;
      let previousTime = 0;

      const animate = (time: number) => {
        const dt = previousTime
          ? Math.min((time - previousTime) / 1000, 0.03)
          : 0.016;
        previousTime = time;
        const damping = Math.pow(0.9, dt * 60);
        let fastest = 0;

        const pushRadiusSquared = pushRadius * pushRadius;

        for (let i = 0; i < current.length; i += 3) {
          let x = current[i];
          let y = current[i + 1];
          let vx = velocity[i];
          let vy = velocity[i + 1];
          const dx = x - pointerX;
          const dy = y - pointerY;
          const distanceSquared = dx * dx + dy * dy;
          const nearPointer =
            pointerInside && distanceSquared < pushRadiusSquared;

          // Most dots are resting at home and far from the pointer:
          // skip them, so lots of dots stay fast.
          if (
            !nearPointer &&
            vx === 0 &&
            vy === 0 &&
            x === home[i] &&
            y === home[i + 1]
          ) {
            continue;
          }

          // Push away from the pointer
          if (nearPointer) {
            const distance = Math.sqrt(distanceSquared);
            if (distance > 0.001) {
              const force = (1 - distance / pushRadius) * pushStrength;
              vx += (dx / distance) * force * dt;
              vy += (dy / distance) * force * dt;
            }
          }

          // Spring back home, and slow down
          vx = (vx + (home[i] - x) * returnStrength * dt) * damping;
          vy = (vy + (home[i + 1] - y) * returnStrength * dt) * damping;
          x += vx * dt;
          y += vy * dt;

          // Close enough: snap exactly home and stop, so the skip above
          // can kick in for this dot on the next frame.
          if (
            Math.abs(vx) < 1e-5 &&
            Math.abs(vy) < 1e-5 &&
            Math.abs(home[i] - x) < 1e-5 &&
            Math.abs(home[i + 1] - y) < 1e-5
          ) {
            x = home[i];
            y = home[i + 1];
            vx = 0;
            vy = 0;
          }

          current[i] = x;
          current[i + 1] = y;
          velocity[i] = vx;
          velocity[i + 1] = vy;
          fastest = Math.max(fastest, Math.abs(vx), Math.abs(vy));
        }

        positionAttribute.needsUpdate = true;
        renderer.render(scene, camera);

        // Once every dot is home and the pointer has left, stop the loop
        // so the page isn't doing work while nothing moves.
        if (!pointerInside && fastest < 0.0005) {
          // Put every dot exactly home (the difference is invisible), so
          // next time they all start out "resting" and get skipped.
          current.set(home);
          velocity.fill(0);
          positionAttribute.needsUpdate = true;
          renderer.render(scene, camera);
          animationFrame = 0;
          previousTime = 0;
          return;
        }
        animationFrame = requestAnimationFrame(animate);
      };

      startLoop = () => {
        if (!animationFrame) animationFrame = requestAnimationFrame(animate);
      };
    };

    // ---------- Clean up ----------
    return () => {
      disposed = true;
      image.onload = null;
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("pointerup", onPointerLeave);
      container.removeEventListener("pointercancel", onPointerLeave);
      geometry?.dispose();
      material?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [src, aspectRatio]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={alt}
      className="w-full min-w-0 touch-pan-y"
      style={{
        aspectRatio,
        // Fade the bottom edge into the page instead of a hard cut
        maskImage: "linear-gradient(to bottom, black 70%, transparent 100%)",
      }}
    />
  );
}
