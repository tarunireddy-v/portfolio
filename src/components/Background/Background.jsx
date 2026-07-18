import { useEffect, useRef } from 'react';
import './Background.css';

function BackgroundCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let W;
    let H;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollProgress = 0;
    let nodes = [];
    let animationId;

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * DPR;
      canvas.height = H * DPR;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      mouse.x = W * 0.5;
      mouse.y = H * 0.35;
      mouse.tx = W * 0.5;
      mouse.ty = H * 0.35;
    }

    function initNodes() {
      nodes = [];
      const count = Math.min(60, Math.max(20, Math.round((W * H) / 85000)));
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.12,
          vy: (Math.random() - 0.5) * 0.12,
        });
      }
    }

    function getScrollProgress() {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? window.scrollY / max : 0;
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);

      const shift = scrollProgress * 60;
      const g = ctx.createLinearGradient(0, -shift, 0, H - shift + H * 2);
      g.addColorStop(0, '#070a12');
      g.addColorStop(0.35, '#0a0f1c');
      g.addColorStop(0.65, '#0d1424');
      g.addColorStop(1, '#0a0f1c');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      mouse.x += (mouse.tx - mouse.x) * (reduceMotion ? 1 : 0.045);
      mouse.y += (mouse.ty - mouse.y) * (reduceMotion ? 1 : 0.045);
      const glowX = mouse.x;
      const glowY = mouse.y - scrollProgress * 40;
      const glowR = Math.max(W, H) * 0.55;
      const rg = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, glowR);
      rg.addColorStop(0, 'rgba(140,175,225,0.10)');
      rg.addColorStop(0.4, 'rgba(90,120,170,0.05)');
      rg.addColorStop(1, 'rgba(90,120,170,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, W, H);

      const wg = ctx.createRadialGradient(
        W * 0.82,
        H * 0.08,
        0,
        W * 0.82,
        H * 0.08,
        W * 0.5,
      );
      wg.addColorStop(0, 'rgba(242,226,196,0.05)');
      wg.addColorStop(1, 'rgba(242,226,196,0)');
      ctx.fillStyle = wg;
      ctx.fillRect(0, 0, W, H);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!reduceMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > W) n.vx *= -1;
          if (n.y < 0 || n.y > H) n.vy *= -1;
        }
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 160) {
            const op = (1 - dist / 160) * 0.06;
            ctx.strokeStyle = `rgba(160,190,230,${op})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = 'rgba(180,205,240,0.18)';
        ctx.beginPath();
        ctx.arc(nodes[i].x, nodes[i].y, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = requestAnimationFrame(draw);
    }

    const handleResize = () => {
      resize();
      initNodes();
    };

    const handleMouseMove = (e) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
    };

    const handleTouchMove = (e) => {
      if (e.touches[0]) {
        mouse.tx = e.touches[0].clientX;
        mouse.ty = e.touches[0].clientY;
      }
    };

    const handleScroll = () => {
      scrollProgress = getScrollProgress();
    };

    resize();
    initNodes();
    draw();

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return <canvas ref={canvasRef} className="bg-canvas" aria-hidden="true" />;
}

export default function Background() {
  return (
    <>
      <BackgroundCanvas />
      <div className="grain" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
    </>
  );
}
