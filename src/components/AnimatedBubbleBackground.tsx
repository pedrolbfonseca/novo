import React, { useEffect, useRef, useCallback } from 'react';

interface Bubble {
  x: number;
  y: number;
  radius: number;
  velocity: { x: number; y: number };
  scale: number;
  scaleDirection: number;
  opacity: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  layer: number;
}

const AnimatedBubbleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bubbles = useRef<Bubble[]>([]);
  const animationRef = useRef<number>();
  const lastTime = useRef<number>(0);

  // Cores degradê douradas baseadas na landing page - mais variadas e sutis
  const goldColors = [
    'rgba(239, 192, 48, 0.08)', // --primary muito sutil
    'rgba(255, 215, 0, 0.12)',   // gold clássico
    'rgba(255, 193, 7, 0.10)',   // amber
    'rgba(251, 191, 36, 0.14)',  // yellow-400
    'rgba(245, 158, 11, 0.09)',  // yellow-600
    'rgba(217, 119, 6, 0.07)',   // yellow-700
    'rgba(239, 192, 48, 0.15)',  // primary mais visível
    'rgba(255, 235, 59, 0.11)',  // light gold
    'rgba(255, 193, 7, 0.16)',   // amber intenso
    'rgba(251, 191, 36, 0.13)',  // warm gold
  ];

  const createBubble = useCallback((width: number, height: number): Bubble => {
    const layer = Math.floor(Math.random() * 3) + 1;
    const baseRadius = layer === 1 ? 60 : layer === 2 ? 100 : 140;
    
    return {
      x: Math.random() * (width + 400) - 200, // spawn fora da tela
      y: Math.random() * (height + 400) - 200,
      radius: Math.random() * 80 + baseRadius,
      velocity: {
        x: (Math.random() - 0.5) * (4 - layer) * 0.3, // camadas mais profundas mais lentas
        y: (Math.random() - 0.5) * (4 - layer) * 0.3,
      },
      scale: Math.random() * 0.4 + 0.6, // 0.6-1.0
      scaleDirection: Math.random() > 0.5 ? 1 : -1,
      opacity: Math.random() * 0.15 + 0.05, // mais sutil
      color: goldColors[Math.floor(Math.random() * goldColors.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 0.3,
      layer
    };
  }, [goldColors]);

  const initBubbles = useCallback((width: number, height: number) => {
    bubbles.current = [];
    // Densidade otimizada baseada no tamanho da tela
    const density = Math.min(width * height / 35000, 25);
    const bubbleCount = Math.max(12, Math.floor(density));
    
    for (let i = 0; i < bubbleCount; i++) {
      bubbles.current.push(createBubble(width, height));
    }
  }, [createBubble]);

  const drawBubble = useCallback((ctx: CanvasRenderingContext2D, bubble: Bubble) => {
    ctx.save();
    
    // Aplicar transformações
    ctx.translate(bubble.x, bubble.y);
    ctx.rotate((bubble.rotation * Math.PI) / 180);
    ctx.scale(bubble.scale, bubble.scale);
    
    // Gradiente radial mais complexo baseado na camada
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, bubble.radius);
    const layerOpacity = bubble.layer === 1 ? 1.2 : bubble.layer === 2 ? 1.0 : 0.8;
    
    gradient.addColorStop(0, bubble.color.replace(/[\d\.]+\)$/g, `${bubble.opacity * layerOpacity})`));
    gradient.addColorStop(0.3, bubble.color.replace(/[\d\.]+\)$/g, `${bubble.opacity * layerOpacity * 0.7})`));
    gradient.addColorStop(0.6, bubble.color.replace(/[\d\.]+\)$/g, `${bubble.opacity * layerOpacity * 0.4})`));
    gradient.addColorStop(1, bubble.color.replace(/[\d\.]+\)$/g, '0)'));
    
    // Círculo principal
    ctx.beginPath();
    ctx.arc(0, 0, bubble.radius, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
    
    // Efeito de brilho interno - apenas para camadas frontais
    if (bubble.layer <= 2) {
      const innerGradient = ctx.createRadialGradient(
        -bubble.radius * 0.4, -bubble.radius * 0.4, 0,
        0, 0, bubble.radius * 0.6
      );
      innerGradient.addColorStop(0, `rgba(255, 255, 255, ${bubble.opacity * 0.4})`);
      innerGradient.addColorStop(0.5, `rgba(255, 255, 255, ${bubble.opacity * 0.2})`);
      innerGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      
      ctx.beginPath();
      ctx.arc(0, 0, bubble.radius * 0.6, 0, Math.PI * 2);
      ctx.fillStyle = innerGradient;
      ctx.fill();
    }
    
    ctx.restore();
  }, []);

  const updateBubble = useCallback((bubble: Bubble, width: number, height: number, deltaTime: number) => {
    // Movimento baseado no deltaTime para consistência
    const timeFactor = deltaTime / 16.67; // normalize para 60fps
    
    bubble.x += bubble.velocity.x * timeFactor;
    bubble.y += bubble.velocity.y * timeFactor;
    
    // Animação de escala mais suave
    bubble.scale += bubble.scaleDirection * 0.002 * timeFactor;
    if (bubble.scale > 1.3 || bubble.scale < 0.5) {
      bubble.scaleDirection *= -1;
    }
    
    // Rotação suave
    bubble.rotation += bubble.rotationSpeed * timeFactor;
    
    // Variação sutil de opacidade
    bubble.opacity += (Math.random() - 0.5) * 0.0008 * timeFactor;
    bubble.opacity = Math.max(0.02, Math.min(0.2, bubble.opacity));
    
    // Teleporte suave quando sai da tela
    const margin = bubble.radius * 2;
    if (bubble.x < -margin) bubble.x = width + margin;
    if (bubble.x > width + margin) bubble.x = -margin;
    if (bubble.y < -margin) bubble.y = height + margin;
    if (bubble.y > height + margin) bubble.y = -margin;
  }, []);

  const animate = useCallback((currentTime: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const deltaTime = currentTime - lastTime.current;
    lastTime.current = currentTime;
    
    const { width, height } = canvas;
    
    // Clear com fade muito sutil para trail effect
    ctx.fillStyle = 'rgba(0, 0, 0, 0.008)';
    ctx.fillRect(0, 0, width, height);
    
    // Separar por camadas para efeito de profundidade
    const bubblesByLayer = [
      bubbles.current.filter(b => b.layer === 3), // fundo
      bubbles.current.filter(b => b.layer === 2), // meio
      bubbles.current.filter(b => b.layer === 1), // frente
    ];
    
    // Desenhar de trás para frente
    bubblesByLayer.forEach(layerBubbles => {
      layerBubbles.forEach(bubble => {
        updateBubble(bubble, width, height, deltaTime);
        drawBubble(ctx, bubble);
      });
    });
    
    animationRef.current = requestAnimationFrame(animate);
  }, [updateBubble, drawBubble]);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const { innerWidth, innerHeight } = window;
    const dpr = window.devicePixelRatio || 1;
    
    // Configure canvas for high DPI displays
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    canvas.style.width = `${innerWidth}px`;
    canvas.style.height = `${innerHeight}px`;
    
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
    }
    
    initBubbles(innerWidth, innerHeight);
  }, [initBubbles]);

  useEffect(() => {
    resizeCanvas();
    
    let resizeTimeout: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(resizeCanvas, 150);
    };
    
    window.addEventListener('resize', handleResize);
    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimeout);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [resizeCanvas, animate]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{
        background: 'transparent',
        mixBlendMode: 'normal',
      }}
    />
  );
};

export default AnimatedBubbleBackground;