"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap, { useGSAP, ScrollTrigger } from "@/libs/gsap";

export default function AboutWaterImage({ src }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Keep track of ripples
  const maxRipples = 8;
  const ripplesRef = useRef(
    Array.from({ length: maxRipples }, () => ({
      x: 0,
      y: 0,
      age: 0,
      force: 0,
    }))
  );
  const rippleIndexRef = useRef(0);
  const lastMousePosRef = useRef({ x: 0, y: 0 });
  const isFirstMoveRef = useRef(true);

  // Scroll Parallax using GSAP ScrollTrigger
  useGSAP(() => {
    if (!canvasRef.current || !containerRef.current) return;
    
    gsap.fromTo(
      canvasRef.current,
      { yPercent: -12 },
      {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  }, { scope: containerRef });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Get WebGL context
    const gl =
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    if (!gl) {
      console.warn("WebGL not supported by this browser. Using fallback.");
      setHasError(true);
      return;
    }

    // Vertex Shader Source
    const vsSource = `
      attribute vec2 a_position;
      varying vec2 v_uv;
      void main() {
        v_uv = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    // Fragment Shader Source (Ripples + Blur)
    const fsSource = `
      precision mediump float;
      varying vec2 v_uv;
      uniform sampler2D u_image;
      uniform float u_canvasRatio;
      uniform float u_imageRatio;
      uniform float u_time;

      #define MAX_RIPPLES 8
      uniform vec4 u_ripples[MAX_RIPPLES];

      void main() {
        vec2 uv = v_uv;
        
        // Gentle ambient water movement
        vec2 ambient = vec2(
          sin(uv.y * 8.0 + u_time * 0.4) * 0.0008,
          cos(uv.x * 8.0 + u_time * 0.4) * 0.0008
        );
        uv += ambient;

        vec2 displacement = vec2(0.0);
        
        for (int i = 0; i < MAX_RIPPLES; i++) {
          vec4 ripple = u_ripples[i];
          float age = ripple.z;
          if (age > 0.0) {
            vec2 diff = uv - ripple.xy;
            diff.x *= u_canvasRatio;
            
            float dist = length(diff);
            float progress = 1.0 - age;
            
            // Wave propagation properties
            float waveRadius = progress * 0.45;
            float waveWidth = 0.07;
            
            if (dist < waveRadius + waveWidth && dist > waveRadius - waveWidth) {
              float distFromWave = dist - waveRadius;
              float wave = sin(distFromWave * 45.0) * (1.0 - abs(distFromWave) / waveWidth);
              // Exponential decay fade
              float intensity = wave * pow(age, 1.5) * ripple.w * 0.035;
              displacement += normalize(diff) * intensity;
            }
          }
        }
        
        displacement.x /= u_canvasRatio;
        
        vec2 displacedUv = uv - displacement;
        
        // Cover aspect ratio logic
        vec2 finalUv = displacedUv;
        if (u_canvasRatio > u_imageRatio) {
          finalUv.y = (displacedUv.y - 0.5) * (u_imageRatio / u_canvasRatio) + 0.5;
        } else {
          finalUv.x = (displacedUv.x - 0.5) * (u_canvasRatio / u_imageRatio) + 0.5;
        }
        
        // Clamp to prevent edge bleeding
        finalUv = clamp(finalUv, 0.001, 0.999);
        
        // 9-tap Gaussian-like shader blur to make image blurry
        vec4 blurColor = vec4(0.0);
        float totalWeight = 0.0;
        
        for (float x = -2.0; x <= 2.0; x += 1.0) {
          for (float y = -2.0; y <= 2.0; y += 1.0) {
            vec2 offset = vec2(x, y) * 0.0022; // Blur radius/spread
            float weight = 1.0 / (1.0 + length(offset) * 80.0);
            blurColor += texture2D(u_image, finalUv + offset) * weight;
            totalWeight += weight;
          }
        }
        
        gl_FragColor = blurColor / totalWeight;
      }
    `;

    // Helper functions for compilation/linkage
    function loadShader(gl, type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("Shader compile error:", gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vs = loadShader(gl, gl.VERTEX_SHADER, vsSource);
    const fs = loadShader(gl, gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) {
      setHasError(true);
      return;
    }

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("WebGL program link error:", gl.getProgramInfoLog(program));
      setHasError(true);
      return;
    }

    gl.useProgram(program);

    // Quad geometry
    const vertices = new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
      -1,  1,
       1, -1,
       1,  1,
    ]);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const positionLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(positionLoc);
    gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

    // Uniform locations
    const canvasRatioLoc = gl.getUniformLocation(program, "u_canvasRatio");
    const imageRatioLoc = gl.getUniformLocation(program, "u_imageRatio");
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const ripplesLoc = gl.getUniformLocation(program, "u_ripples");

    // Load texture
    let texture = null;
    let imageRatio = 1.0;

    const img = new Image();
    img.src = src;
    img.onload = () => {
      texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);

      // WebGL texture parameters
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

      // Upload pixels with standard Y-flip
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);

      imageRatio = img.naturalWidth / img.naturalHeight;
      gl.uniform1f(imageRatioLoc, imageRatio);

      setIsInitialized(true);
      triggerResize();
    };

    img.onerror = () => {
      console.error("Failed to load image texture:", src);
      setHasError(true);
    };

    // Resize handling
    const triggerResize = () => {
      if (!canvas || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height * 1.3; // matches the 130% height for parallax
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(canvasRatioLoc, canvas.width / canvas.height);
    };

    window.addEventListener("resize", triggerResize);

    // Render loop
    let animationFrameId;
    const startTime = Date.now();

    const render = () => {
      if (gl && texture) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        // Update u_time
        const elapsed = (Date.now() - startTime) / 1000.0;
        gl.uniform1f(timeLoc, elapsed);

        // Decay ripples age & format to flat float list
        const ripples = ripplesRef.current;
        const flatRipples = new Float32Array(maxRipples * 4);

        for (let i = 0; i < maxRipples; i++) {
          if (ripples[i].age > 0) {
            ripples[i].age -= 0.018; // Decay rate
            if (ripples[i].age < 0) ripples[i].age = 0;
          }
          flatRipples[i * 4 + 0] = ripples[i].x;
          flatRipples[i * 4 + 1] = ripples[i].y;
          flatRipples[i * 4 + 2] = ripples[i].age;
          flatRipples[i * 4 + 3] = ripples[i].force;
        }

        gl.uniform4fv(ripplesLoc, flatRipples);

        // Draw Quad
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", triggerResize);
      if (gl) {
        gl.deleteBuffer(buffer);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
        gl.deleteProgram(program);
        if (texture) gl.deleteTexture(texture);
      }
    };
  }, [src]);

  // Local mouse move handler
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Normalized coordinates relative to the component card bounds
    const x = (e.clientX - rect.left) / rect.width;
    const y = 1.0 - (e.clientY - rect.top) / rect.height;

    if (isFirstMoveRef.current) {
      lastMousePosRef.current = { x, y };
      isFirstMoveRef.current = false;
      return;
    }

    const dx = x - lastMousePosRef.current.x;
    const dy = y - lastMousePosRef.current.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist > 0.008) {
      const ripples = ripplesRef.current;
      const index = rippleIndexRef.current;

      ripples[index] = {
        x,
        y,
        age: 1.0,
        force: Math.min(dist * 8.0, 1.0),
      };

      rippleIndexRef.current = (index + 1) % maxRipples;
      lastMousePosRef.current = { x, y };
    }
  };

  const handleMouseEnter = () => {
    isFirstMoveRef.current = true;
  };

  if (hasError) {
    return (
      <div
        ref={containerRef}
        style={{
          position: "relative",
          width: "100%",
          height: "440px",
          overflow: "hidden",
          borderRadius: "4px",
          border: "1px solid var(--color-border)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-15%",
            left: 0,
            width: "100%",
            height: "130%",
            backgroundImage: `url(${src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(4px)",
          }}
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      style={{
        position: "relative",
        width: "100%",
        height: "440px",
        overflow: "hidden",
        borderRadius: "4px",
        border: "1px solid var(--color-border)",
        backgroundColor: "var(--color-bg-2)",
      }}
    >
      {/* Dynamic blurred cover fallback */}
      <div
        style={{
          position: "absolute",
          top: "-15%",
          left: 0,
          width: "100%",
          height: "130%",
          backgroundImage: `url(${src})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: isInitialized ? 0 : 1,
          transition: "opacity 0.6s ease-in-out",
          filter: "blur(6px)",
          zIndex: 1,
        }}
      />
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          top: "-15%",
          left: 0,
          width: "100%",
          height: "130%",
          display: "block",
          opacity: isInitialized ? 1 : 0,
          transition: "opacity 0.6s ease-in-out",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
