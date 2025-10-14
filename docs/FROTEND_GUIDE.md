# 🎨 Guía de Frontend (Angular 20)

## Estructura de carpetas
- `components/` → Componentes reutilizables (botones, tarjetas, formularios)
- `pages/` → Vistas completas (Home, Login, Perfil, Rutinas)
- `services/` → Comunicación con backend (AuthService, RoutineService)
- `models/` → Interfaces (User, Routine, Exercise)
- `guards/` → Protege rutas (AuthGuard)

## Ciclo de datos
1. Un componente pide información al servicio.
2. El servicio hace una petición HTTP al backend.
3. El componente muestra la respuesta en el template HTML.

## Buenas prácticas
- Usa `ngOnInit()` para inicializar datos.
- Mantén la lógica en los servicios, no en los componentes.
- Usa `interfaces` para tipar datos que vienen del backend.
- Aplica **POO** en servicios y clases compartidas.
