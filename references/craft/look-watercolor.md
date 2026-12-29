# Watercolour-paper look (newest; working code in example/gaay-new-look)
- engine/public/paper.png (embossed paper noise, 720x1280) laid over everything: mixBlendMode overlay, opacity 0.7.
- Body: CSS filter saturate(1.32) brightness(1.08) contrast(1.05).
- Background layers (depth < 0.9): SVG blur, stdDeviation 1.7 (filter id "soft").
- Warm radial haze from above (screen blend); 22 small glowing motes drifting up; light bottom vignette.
- Camera never freezes: slow float of 7 px / 5 px with scale at least 1.035 (end of Camera.jsx).
- After the render: sh scripts/bloom.sh render.mp4 final.mp4
- Wash opacity in Fx.jsx 0.25; no glow on a lying character.
Copy paper.png, Short.jsx, index.jsx and the float in Camera.jsx into each new episode's engine.
