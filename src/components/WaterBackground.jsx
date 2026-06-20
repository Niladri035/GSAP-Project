"use client";

import React, { useEffect, useRef, useState } from "react";

export default function WaterBackground({ src, position = "absolute", zIndex = 0 }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Keep track of ripples
  const maxRipples = 12;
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

    // Fragment Shader Source
    const fsSource = `
      precision mediump float;
      varying vec2 v_uv;
      uniform sampler2D u_image;
      uniform float u_canvasRatio;
      uniform float u_imageRatio;
      uniform float u_time;

      #define MAX_RIPPLES 12
      uniform vec4 u_ripples[MAX_RIPPLES];

      void main() {
        vec2 uv = v_uv;
        
        // Ambient continuous water movement
        vec2 ambient = vec2(
          sin(uv.y * 6.0 + u_time * 0.5) * 0.0012,
          cos(uv.x * 6.0 + u_time * 0.5) * 0.0012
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
            float waveRadius = progress * 0.4;
            float waveWidth = 0.06;
            
            if (dist < waveRadius + waveWidth && dist > waveRadius - waveWidth) {
              float distFromWave = dist - waveRadius;
              float wave = sin(distFromWave * 60.0) * (1.0 - abs(distFromWave) / waveWidth);
              // Smooth exponential falloff
              float intensity = wave * pow(age, 1.5) * ripple.w * 0.03;
              displacement += normalize(diff) * intensity;
            }
          }
        }
        
        displacement.x /= u_canvasRatio;
        
        vec2 displacedUv = uv - displacement;
        
        // Custom background-size: cover logic for WebGL
        vec2 finalUv = displacedUv;
        if (u_canvasRatio > u_imageRatio) {
          finalUv.y = (displacedUv.y - 0.5) * (u_imageRatio / u_canvasRatio) + 0.5;
        } else {
          finalUv.x = (displacedUv.x - 0.5) * (u_canvasRatio / u_imageRatio) + 0.5;
        }
        
        // Clamp bounds to prevent edge wrapping
        finalUv = clamp(finalUv, 0.001, 0.999);
        
        gl_FragColor = texture2D(u_image, finalUv);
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

    // Quad geometry (fill canvas)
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

      // WebGL parameters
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
      console.error("Failed to load background image:", src);
      setHasError(true);
    };

    // Resize handling
    const triggerResize = () => {
      if (!canvas || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      gl.viewport(0, 0, rect.width, rect.height);
      gl.uniform1f(canvasRatioLoc, rect.width / rect.height);
    };

    window.addEventListener("resize", triggerResize);

    // Mouse Move handling
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      
      const x = (e.clientX - rect.left) / rect.width;
      // WebGL bottom is 0, top is 1
      const y = 1.0 - (e.clientY - rect.top) / rect.height;

      if (isFirstMoveRef.current) {
        lastMousePosRef.current = { x, y };
        isFirstMoveRef.current = false;
        return;
      }

      const dx = x - lastMousePosRef.current.x;
      const dy = y - lastMousePosRef.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Minimum move distance to spawn a new ripple to prevent crowding
      if (dist > 0.005) {
        const ripples = ripplesRef.current;
        const index = rippleIndexRef.current;

        ripples[index] = {
          x,
          y,
          age: 1.0, // full age
          force: Math.min(dist * 6.0, 1.0), // force matches mouse speed
        };

        rippleIndexRef.current = (index + 1) % maxRipples;
        lastMousePosRef.current = { x, y };
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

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
            ripples[i].age -= 0.016; // Decay age over roughly 1 second
            if (ripples[i].age < 0) ripples[i].age = 0;
          }
          flatRipples[i * 4 + 0] = ripples[i].x;
          flatRipples[i * 4 + 1] = ripples[i].y;
          flatRipples[i * 4 + 2] = ripples[i].age;
          flatRipples[i * 4 + 3] = ripples[i].force;
        }

        gl.uniform4fv(ripplesLoc, flatRipples);

        // Draw Full-screen Quad
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", triggerResize);
      window.removeEventListener("mousemove", handleMouseMove);
      if (gl) {
        gl.deleteBuffer(buffer);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
        gl.deleteProgram(program);
        if (texture) gl.deleteTexture(texture);
      }
    };
  }, [src]);

  if (hasError) {
    return (
      <div
        ref={containerRef}
        style={{
          position,
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex,
          backgroundImage: `url(${src})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          pointerEvents: "none",
        }}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      style={{
        position,
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex,
        overflow: "hidden",
        backgroundColor: "var(--color-bg)",
        pointerEvents: "none",
      }}
    >
      {/* Fallback image that loads first behind the WebGL canvas to avoid flashes */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage: `url(${src})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: isInitialized ? 0 : 1,
          transition: "opacity 0.6s ease-in-out",
          zIndex: 1,
        }}
      />
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          display: "block",
          opacity: isInitialized ? 1 : 0,
          transition: "opacity 0.6s ease-in-out",
          zIndex: 2,
        }}
      />
    </div>
  );
}
