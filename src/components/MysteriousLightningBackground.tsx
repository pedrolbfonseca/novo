import React, { useEffect, useRef, useCallback } from 'react';

interface Lightning {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  segments: Array<{ x: number; y: number }>;
  opacity: number;
  fadeDirection: number;
  duration: number;
  age: number;
  thickness: number;
  color: string;
}

const MysteriousLightningBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lightnings = useRef<Lightning[]>([]);
  const animationRef = useRef<number>();
  const lastSpawn = useRef<number>(0);

  // Cores de raios dourados misteriosos baseadas na paleta da página
  const lightningColors = [
    'rgba(239, 192, 48, 0.4)',  // primary
    'rgba(255, 215, 0, 0.35)',   // gold
    'rgba(255, 193, 7, 0.3)',    // amber
    'rgba(251, 191, 36, 0.38)',  // yellow-400
    'rgba(245, 158, 11, 0.32)',  // yellow-600
    'rgba(239, 192, 48, 0.45)',  // primary mais intenso
  ];

  const createLightningSegments = useCallback((startX: number, startY: number, endX: number, endY: number): Array<{ x: number; y: number }> => {
    const segments = [{ x: startX, y: startY }];
    const distance = Math.sqrt((endX - startX) ** 2 + (endY - startY) ** 2);
    const numSegments = Math.floor(distance / 30) + 2; // segmentos mais espaçados para efeito misterioso
    
    for (let i = 1; i < numSegments; i++) {
      const progress = i / numSegments;
      const baseX = startX + (endX - startX) * progress;
      const baseY = startY + (endY - startY) * progress;
      
      // Adicionar variação aleatória para efeito de raio natural
      const variance = 40 * (1 - Math.abs(progress - 0.5) * 2); // menos variação nas pontas
      const offsetX = (Math.random() - 0.5) * variance;
      const offsetY = (Math.random() - 0.5) * variance;
      
      segments.push({
        x: baseX + offsetX,
        y: baseY + offsetY
      });
    }
    
    segments.push({ x: endX, y: endY });
    return segments;
  }, []);

  const createLightning = useCallback((width: number, height: number): Lightning => {
    // Posições aleatórias mas priorizando bordas da tela para efeito misterioso
    const side = Math.floor(Math.random() * 4);
    let startX, startY, targetX, targetY;
    
    switch (side) {
      case 0: // top
        startX = Math.random() * width;
        startY = -50;
        targetX = Math.random() * width;
        targetY = Math.random() * height * 0.6;
        break;
      case 1: // right
        startX = width + 50;
        startY = Math.random() * height;
        targetX = Math.random() * width * 0.6;
        targetY = Math.random() * height;
        break;
      case 2: // bottom
        startX = Math.random() * width;
        startY = height + 50;
        targetX = Math.random() * width;
        targetY = Math.random() * height * 0.4 + height * 0.4;
        break;
      default: // left
        startX = -50;
        startY = Math.random() * height;
        targetX = Math.random() * width * 0.4;
        targetY = Math.random() * height;
    }

    return {
      x: startX,
      y: startY,
      targetX,
      targetY,
      segments: createLightningSegments(startX, startY, targetX, targetY),
      opacity: 0,
      fadeDirection: 1,
      duration: 2000 + Math.random() * 3000, // 2-5 segundos
      age: 0,
      thickness: Math.random() * 3 + 1, // 1-4px
      color: lightningColors[Math.floor(Math.random() * lightningColors.length)]
    };
  }, [createLightningSegments, lightningColors]);

  const drawLightning = useCallback((ctx: CanvasRenderingContext2D, lightning: Lightning) => {
    if (lightning.segments.length < 2) return;

    ctx.save();
    
    // Configurar estilo do raio
    ctx.strokeStyle = lightning.color.replace(/[\d\.]+\)$/g, `${lightning.opacity})`);
    ctx.lineWidth = lightning.thickness;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    // Efeito de brilho
    ctx.shadowColor = lightning.color.replace(/[\d\.]+\)$/g, `${lightning.opacity * 0.8})`);
    ctx.shadowBlur = 15;
    
    // Desenhar o raio principal
    ctx.beginPath();
    ctx.moveTo(lightning.segments[0].x, lightning.segments[0].y);
    
    for (let i = 1; i < lightning.segments.length; i++) {
      ctx.lineTo(lightning.segments[i].x, lightning.segments[i].y);
    }
    
    ctx.stroke();
    
    // Adicionar brilho interno mais intenso
    ctx.shadowBlur = 8;
    ctx.lineWidth = lightning.thickness * 0.5;
    ctx.strokeStyle = lightning.color.replace(/rgba\(([\d,\s]+),/, 'rgba(255, 255, 255,').replace(/[\d\.]+\)$/g, `${lightning.opacity * 0.6})`);
    ctx.stroke();
    
    ctx.restore();
  }, []);

  const updateLightning = useCallback((lightning: Lightning, deltaTime: number): boolean => {
    lightning.age += deltaTime;
    const progress = lightning.age / lightning.duration;
    
    if (progress > 1) return false; // remover raio
    
    // Animação de fade in/out mais complexa
    if (progress < 0.1) {
      // Fade in rápido
      lightning.opacity = progress * 10;
    } else if (progress > 0.8) {
      // Fade out gradual
      lightning.opacity = (1 - progress) * 5;
    } else {
      // Meio do ciclo com variação sutil
      lightning.opacity = 0.8 + Math.sin(lightning.age * 0.01) * 0.2;
    }
    
    return true;
  }, []);

  const animate = useCallback((currentTime: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const { width, height } = canvas;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Spawnar novos raios ocasionalmente (menos frequente para mistério)
    if (currentTime - lastSpawn.current > 3000 + Math.random() * 4000) { // 3-7 segundos
      if (lightnings.current.length < 3) { // máximo 3 raios simultâneos
        lightnings.current.push(createLightning(width, height));
        lastSpawn.current = currentTime;
      }
    }
    
    // Atualizar e desenhar raios
    lightnings.current = lightnings.current.filter(lightning => {
      const alive = updateLightning(lightning, 16.67); // assumindo 60fps
      if (alive) {
        drawLightning(ctx, lightning);
      }
      return alive;
    });
    
    animationRef.current = requestAnimationFrame(animate);
  }, [createLightning, updateLightning, drawLightning]);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const { innerWidth, innerHeight } = window;
    const dpr = window.devicePixelRatio || 1;
    
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    canvas.style.width = `${innerWidth}px`;
    canvas.style.height = `${innerHeight}px`;
    
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
    }
  }, []);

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
      className="fixed inset-0 w-full h-full pointer-events-none z-[1]"
      style={{
        mixBlendMode: 'screen',
        opacity: 0.6,
      }}
    />
  );
};

export default MysteriousLightningBackground;