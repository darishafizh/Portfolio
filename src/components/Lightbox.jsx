'use client';
import { useState, useRef, useCallback, useEffect } from 'react';
const MIN_SCALE = 0.5;
const MAX_SCALE = 5;
const ZOOM_STEP = 0.3;
export default function Lightbox({ src, alt, caption, isOpen, onClose }) {
    const [scale, setScale] = useState(1);
    const [translateX, setTranslateX] = useState(0);
    const [translateY, setTranslateY] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const didDragRef = useRef(false);
    const dragStartRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
    const imgRef = useRef(null);
    const resetZoom = useCallback(() => {
        setScale(1);
        setTranslateX(0);
        setTranslateY(0);
    }, []);
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            resetZoom();
        }
        else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isOpen, resetZoom]);
    useEffect(() => {
        const handleKeydown = (e) => {
            if (!isOpen)
                return;
            if (e.key === 'Escape')
                onClose();
            if (e.key === '+' || e.key === '=')
                setScale(s => Math.min(MAX_SCALE, s + ZOOM_STEP));
            if (e.key === '-')
                setScale(s => Math.max(MIN_SCALE, s - ZOOM_STEP));
            if (e.key === '0')
                resetZoom();
        };
        document.addEventListener('keydown', handleKeydown);
        return () => document.removeEventListener('keydown', handleKeydown);
    }, [isOpen, onClose, resetZoom]);
    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!isDragging)
                return;
            const dx = e.clientX - dragStartRef.current.x;
            const dy = e.clientY - dragStartRef.current.y;
            if (Math.abs(dx) > 3 || Math.abs(dy) > 3)
                didDragRef.current = true;
            setTranslateX(dragStartRef.current.tx + dx);
            setTranslateY(dragStartRef.current.ty + dy);
        };
        const handleMouseUp = () => {
            setIsDragging(false);
        };
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging]);
    const handleWheel = (e) => {
        e.preventDefault();
        const delta = e.deltaY > 0 ? -ZOOM_STEP : ZOOM_STEP;
        setScale(s => Math.min(MAX_SCALE, Math.max(MIN_SCALE, s + delta)));
    };
    const handleImageClick = () => {
        if (didDragRef.current) {
            didDragRef.current = false;
            return;
        }
        if (scale > 1) {
            resetZoom();
        }
        else {
            setScale(2.5);
        }
    };
    const handleMouseDown = (e) => {
        if (scale <= 1)
            return;
        e.preventDefault();
        setIsDragging(true);
        didDragRef.current = false;
        dragStartRef.current = {
            x: e.clientX,
            y: e.clientY,
            tx: translateX,
            ty: translateY,
        };
    };
    if (!isOpen)
        return null;
    const cursor = scale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'zoom-in';
    return (<div className="lightbox active" onClick={(e) => { if (e.target === e.currentTarget)
        onClose(); }} onWheel={handleWheel}>
      <button className="lightbox__close" aria-label="Close preview" onClick={onClose}>✕</button>
      <div className="lightbox__zoom-controls">
        <button className="lightbox__zoom-btn" aria-label="Zoom in" onClick={(e) => { e.stopPropagation(); setScale(s => Math.min(MAX_SCALE, s + ZOOM_STEP)); }}>+</button>
        <span className="lightbox__zoom-level">{Math.round(scale * 100)}%</span>
        <button className="lightbox__zoom-btn" aria-label="Zoom out" onClick={(e) => { e.stopPropagation(); setScale(s => Math.max(MIN_SCALE, s - ZOOM_STEP)); }}>−</button>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={imgRef} className="lightbox__image" src={src} alt={alt} draggable={false} style={{
            transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`,
            cursor,
        }} onClick={handleImageClick} onMouseDown={handleMouseDown}/>
      {caption && <p className="lightbox__caption">{caption}</p>}
    </div>);
}
