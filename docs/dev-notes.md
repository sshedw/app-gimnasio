# 🗒️ Dev-Notes – Fitness App

## 1️⃣ Backend – Express + MongoDB

### 🔹 Autenticación / Usuario
- [ ] Configurar MongoDB y conexión (`db.js`)  
- [ ] Crear modelo `User` (name, email, password, height, weight, createdAt)  
- [ ] Crear servicio `UserService` (POO) para:
  - Registrar usuario
  - Login (generar JWT)
  - Validar token
  - Actualizar perfil
- [ ] Crear controlador `UserController` / `AuthController` para:
  - Registro
  - Login
  - Validación token
  - Actualización perfil
- [ ] Crear middleware `authMiddleware` para proteger rutas privadas  
- [ ] Implementar **JWT seguro** con cookies `httpOnly`  
- [ ] Validar inputs con `express-validator` o similar  
- [ ] Pruebas unitarias de endpoints de usuario (Jest/Mocha)

### 🔹 Rutinas semanales
- [ ] Crear modelo `Routine` (userId, nombre, días con ejercicios)  
- [ ] Crear servicio `RoutineService`:
  - Crear nueva rutina
  - Actualizar rutina
  - Obtener rutina por usuario
  - Eliminar rutina
- [ ] Crear controlador `RoutineController` para endpoints REST  
- [ ] Rutas: `/api/routines` (GET, POST, PUT, DELETE)  
- [ ] Validaciones de negocio:
  - No duplicar rutina de la misma semana  
  - Validar estructura de días y ejercicios  

### 🔹 Ejercicios diarios
- [ ] Crear modelo `Exercise` (nombre, tipo, series, reps, peso, fecha)  
- [ ] Crear `ExerciseService`:
  - Registrar ejercicio
  - Obtener ejercicios por día
  - Editar ejercicio
  - Eliminar ejercicio
- [ ] Controlador y rutas `/api/exercises` (GET, POST, PUT, DELETE)  

### 🔹 Comidas / Dieta
- [ ] Crear modelo `Meal` (nombre, calorías, macros, fecha, userId)  
- [ ] Servicio `MealService`:
  - Registrar comida
  - Obtener comidas por día
  - Editar comida
  - Eliminar comida
- [ ] Controlador y rutas `/api/meals`  

### 🔹 Peso / Altura / Historial
- [ ] Crear modelo `WeightLog` (userId, peso, altura, fecha)  
- [ ] Servicio `WeightService`:
  - Registrar peso y altura
  - Obtener historial completo
- [ ] Controlador y rutas `/api/weight`  

### 🔹 Dashboard / Estadísticas (opcional)
- [ ] Servicio para cálculo de progresos semanales (calorías, peso, ejercicios completados)  
- [ ] Endpoint `/api/dashboard/summary`  

---

## 2️⃣ Frontend – Angular 20

### 🔹 Estructura general
- `/components` → UI reutilizable (botones, tarjetas, inputs)  
- `/pages` → Páginas completas (Login, Registro, Perfil, Rutinas, Comidas, Dashboard)  
- `/services` → Servicios Angular para comunicación con backend (POO)  
- `/models` → Interfaces TypeScript (User, Routine, Exercise, Meal, WeightLog)  
- `/guards` → AuthGuard para rutas privadas  

### 🔹 Páginas principales
- [ ] **Login / Registro** → autenticar con JWT  
- [ ] **Perfil** → ver y actualizar datos (altura, peso, foto)  
- [ ] **Rutinas** → crear semana, agregar ejercicios, listar por día  
- [ ] **Ejercicios diarios** → registrar, editar, eliminar  
- [ ] **Comidas / Dieta** → agregar, listar, editar, eliminar  
- [ ] **Peso / Altura** → registrar, ver historial  
- [ ] **Dashboard** → resumen semanal, progreso, gráficas (opcional)

### 🔹 Servicios Angular (POO)
- `AuthService` → login, logout, validar token  
- `UserService` → obtener y actualizar perfil  
- `RoutineService` → crear/actualizar/obtener rutinas  
- `ExerciseService` → CRUD ejercicios  
- `MealService` → CRUD comidas  
- `WeightService` → CRUD peso/altura  

### 🔹 Otras tareas de frontend
- [ ] Manejo de JWT desde cookies  
- [ ] Guardas de rutas (`AuthGuard`)  
- [ ] Validación de formularios con `ReactiveForms`  
- [ ] Responsividad con TailwindCSS o CSS Grid/Flex  
- [ ] Pruebas unitarias y de integración (opcional, con Jasmine/Karma)

---

## 3️⃣ Documentación y control del proyecto

- [ ] `README.md` raíz → instalación, descripción general, endpoints  
- [ ] `docs/ARCHITECTURE.md` → explicar estructura frontend + backend  
- [ ] `docs/API_REFERENCE.md` → endpoints backend  
- [ ] `docs/DATABASE_SCHEMA.md` → esquemas de MongoDB  
- [ ] `docs/FRONTEND_GUIDE.md` → estructura Angular y flujo de datos  
- [ ] `docs/WIREFRAMES.md` → bocetos de páginas e interfaces  
- [ ] `dev-notes.txt` → ideas, TODO, bugs, mejoras  

---

## 4️⃣ Extras (opcional pero recomendable)
- [ ] Manejo de imágenes (perfil, comidas) con `multer`  
- [ ] Refresh token JWT  
- [ ] Logs de actividad (`morgan` o Winston)  
- [ ] Tests automatizados backend (`Jest`)  
- [ ] Tests automatizados frontend (`Jasmine/Karma`)  

