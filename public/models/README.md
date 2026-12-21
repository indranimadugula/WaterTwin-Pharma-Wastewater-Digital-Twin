# 3D GLB Model Asset Directory

This directory contains the 3D model asset for the Pharmaceutical Wastewater Treatment Digital Twin.

### Active 3D Asset:
- **File**: `frontend/public/models/pharma_wastewater.glb`
- **Format**: glTF 2.0 Binary (`.glb`)
- **Loader**: React Three Fiber & `@react-three/drei` (`useGLTF('/models/pharma_wastewater.glb')`)
- **Appearance**: Rendered with clean industrial metallic grey appearance (`#94a3b8`, metalness: 0.65, roughness: 0.35) and multi-point industrial lighting in `DigitalTwinViewer.jsx`.
- **Viewport Features**:
  - Automatic centering with Drei `<Center>`.
  - Dynamic bounding box scaling to comfortably fit the viewport.
  - Automatic vertex normal computation for 3D depth and specular reflections.
  - OrbitControls (rotate, zoom, pan, and turntable auto-rotation).
  - Reset View button to restore the default camera perspective.
  - Suspense loading spinner and error boundary fallback protection.
