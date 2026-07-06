# PT-Formulario - Plataforma de Gestión de Ofertas

PT-Formulario es una solución completa (Frontend y Backend) orientada a la creación y gestión ágil de ofertas y promociones. Permite a los usuarios generar tickets de descuento dinámicos (tanto en porcentaje como en monto fijo), adjuntar multimedia nativamente desde el dispositivo y establecer fechas de vigencia, asegurando una experiencia de usuario fluida y altamente robusta.

## 🚀 Arquitectura del Proyecto

El proyecto está diseñado y construido bajo los más altos estándares de ingeniería de software, priorizando la escalabilidad, la mantenibilidad y el apego estricto a los principios **SOLID**.

### Frontend (React Native / Expo) - Patrón MVVM
La aplicación móvil utiliza el patrón de diseño **MVVM (Model-View-ViewModel)**.
- **Model:** Define las entidades de negocio y contratos de datos puros.
- **View:** Componentes de React estrictamente visuales ("Dumb Components") enfocados únicamente en renderizar UI, delegando cualquier cálculo a su respectivo ViewModel.
- **ViewModel:** Concentra y aísla toda la lógica de presentación, formateos y validaciones de negocio en tiempo real (por ejemplo, el cálculo matemático dinámico de precios y descuentos). 
- **Beneficios:** Esto asegura que la interfaz gráfica no esté acoplada a las reglas de negocio. Además, aplica el **Principio de Inversión de Dependencias (DIP)** al inyectar repositorios abstractos al ViewModel, haciéndolo 100% testeable sin depender de implementaciones concretas como librerías HTTP.

### Backend (NestJS) - Clean Architecture
El servidor expone una API RESTful reestructurada bajo los principios de **Clean Architecture**:
- **Domain Layer:** Contiene las entidades puras del negocio y los puertos (interfaces de repositorios). Esta capa es agnóstica y no tiene ninguna dependencia hacia frameworks externos.
- **Application Layer (Use Cases):** Orquesta los flujos y casos de uso del sistema (ej. `CreateOfferUseCase`). Interacciona exclusivamente con las abstracciones definidas en el dominio.
- **Infrastructure Layer:** Alberga todos los detalles técnicos y acoplamientos del framework: controladores HTTP de NestJS, configuración de Multer para la manipulación de archivos (`multipart/form-data`) y las implementaciones concretas de repositorios.
- **Beneficios:** Al separar radicalmente la lógica central de los detalles tecnológicos, el backend es completamente resistente a cambios externos (como cambiar de base de datos o de framework) y permite la implementación de pruebas unitarias sobre los casos de uso sin levantar un servidor real.

---

## 🛠️ Stack Tecnológico

- **Frontend:** React Native, Expo, Expo Router, React Hook Form, Zod, React Native Safe Area Context, Expo Image Picker.
- **Backend:** Node.js, NestJS, Multer.
- **Lenguaje Transversal:** TypeScript (Tipado estricto de extremo a extremo).

---

## 📖 Instrucciones de Instalación y Ejecución

El repositorio se compone de dos entornos aislados. Sigue estas instrucciones para poner a correr la aplicación.

### 1. Iniciar el Backend (NestJS)

El backend debe estar corriendo para que la app pueda enviar y procesar los formularios.

1. Abre una terminal y navega al directorio del servidor:
   ```bash
   cd backend
   ```
2. Instala las dependencias del proyecto:
   ```bash
   npm install
   ```
3. Levanta el servidor en modo desarrollo:
   ```bash
   npm run start:dev
   ```
> El servidor estará disponible y escuchando en `http://localhost:3000`.

### 2. Iniciar la Aplicación Móvil (Expo)

1. En una nueva terminal, ubícate en la raíz del proyecto (donde se encuentra el `package.json` principal del frontend):
   ```bash
   # Si estás dentro de backend/, regresa un nivel
   cd .. 
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Levanta el empaquetador de Expo, preferiblemente limpiando la caché para asegurar que se tomen los plugins nativos:
   ```bash
   npx expo start --clear
   ```
4. **Para visualizar la app:**
   - Presiona la tecla `i` en la consola para abrir el simulador de **iOS**.
   - Presiona la tecla `a` en la consola para abrir el emulador de **Android**.

> **Nota sobre Networking:** El proyecto está configurado para detectar la plataforma automáticamente. Si usas iOS apuntará a `http://localhost:3000`, y si usas el emulador de Android apuntará a `http://10.0.2.2:3000` (el puente nativo de Android Studio hacia tu máquina local).
