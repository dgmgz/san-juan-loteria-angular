# Arquitectura

## Visión general

SAN JUAN es una SPA Angular dividida en dos áreas que comparten infraestructura:

- **Gestión de lotería:** campaña, vendedores, series, asignaciones, ventas, devoluciones, portal e historial.
- **Tutorial Angular:** índice, lecciones, ejemplos de código y demostraciones interactivas.

La aplicación se ejecuta como frontend estático. No existe backend ni conexión externa.

## Diagrama conceptual

```text
┌─────────────────────────────────────────────────────────────┐
│                         AppComponent                        │
│              Navegación + aviso académico + outlet          │
└──────────────────────────────┬──────────────────────────────┘
                               │
             ┌─────────────────┴─────────────────┐
             │                                   │
┌────────────▼────────────┐          ┌───────────▼────────────┐
│ Features de gestión      │          │ Features de tutorial   │
│ dashboard/sellers/sales  │          │ index/lesson/demos     │
└────────────┬────────────┘          └───────────┬────────────┘
             │                                   │
             │                    ┌──────────────▼─────────────┐
             │                    │ TutorialService            │
             │                    │ lessons.json + progreso    │
             │                    └────────────────────────────┘
             │
┌────────────▼────────────┐
│ LotteryStoreService      │
│ Signals + computed       │
│ HttpClient + LocalStorage│
└────────────┬────────────┘
             │
┌────────────▼────────────┐
│ lottery-engine.ts        │
│ reglas puras             │
│ generación/operaciones   │
│ métricas/validación      │
└────────────┬────────────┘
             │
┌────────────▼────────────┐
│ Estado serializable      │
│ campaign/sellers/series  │
│ tickets/assignments/ops  │
└─────────────────────────┘
```

## Decisiones adoptadas

### 1. Separación entre motor puro y store Angular

`lottery-engine.ts` no depende de Angular. Implementa reglas de negocio y devuelve `OperationResult`. Esto facilita:

- Pruebas unitarias sin navegador.
- Comprensión de invariantes.
- Reutilización potencial en otro frontend.
- Separación entre validación de dominio y renderizado.

`LotteryStoreService` adapta ese motor al framework: Signals, computed, carga JSON, persistencia y feedback.

### 2. Estado derivado en lugar de contadores persistidos

No se guardan campos como `totalSold` o `totalAmount`. Se calculan desde `tickets` y `campaign`. Así se evita inconsistencia entre operaciones e indicadores.

### 3. Entidades serializables

Los modelos usan interfaces y datos simples. Esto permite persistir el estado completo como JSON en LocalStorage y restaurarlo después de recargar.

### 4. Componentes presentacionales compartidos

Los componentes bajo `shared/components` no acceden al store. Reciben inputs y emiten outputs. Las pantallas deciden qué operación invocar.

### 5. Tutorial como contenido cargado desde JSON

Las lecciones residen en `src/assets/data/tutorial/lessons.json`. El componente de lección se centra en navegación y renderizado, mientras el contenido puede revisarse sin modificar la lógica.

### 6. Lazy loading por pantalla

Las rutas usan `loadComponent`. Es una técnica adecuada para separar pantallas y reducir carga inicial sin introducir módulos complejos.

### 7. Bootstrap más sistema visual propio

Bootstrap aporta grid, utilidades, tablas y formularios. `styles.css` define paleta, navegación, tarjetas, foco y componentes específicos para evitar una apariencia genérica.

## Modelo de estado

```text
LotteryState
├── campaign: Campaign
├── sellers: Seller[]
├── series: LotterySeries[]
├── tickets: LotteryTicket[]
├── assignments: Assignment[]
└── operations: Operation[]
```

## Flujo de una venta simulada

1. La persona usuaria pulsa **Vender** en `TicketCardComponent`.
2. La tarjeta emite `action = 'sell'`.
3. La pantalla llama a `LotteryStoreService.sellTicket`.
4. El store invoca `sellTicket` del motor puro.
5. El motor valida estado `available` y existencia de vendedor.
6. Se crea una copia del estado, se marca `sold` y se añade operación.
7. El store valida consistencia y actualiza `stateSignal`.
8. `metrics` computed se recalcula.
9. Todas las pantallas que leen las Signals se actualizan.
10. Un effect serializa el estado en LocalStorage.

## Persistencia

Clave principal:

```text
san-juan-lottery-state-v1
```

Al iniciar, el store intenta leerla y valida la estructura. Si es inválida, carga las semillas JSON y genera el estado inicial.

Clave del progreso educativo:

```text
san-juan-tutorial-progress-v1
```

## Alternativas descartadas

| Alternativa | Motivo de descarte |
|---|---|
| Backend propio | Innecesario para la actividad y contrario al alcance frontend estático |
| Base de datos externa | Añade credenciales, despliegue y complejidad sin objetivo educativo claro |
| NgModule tradicional | Los standalone components son más directos en Angular moderno |
| Estado en cada componente | Duplicaría lógica e impediría sincronización entre pantallas |
| Librería de gráficos pesada | Los indicadores simples no justifican dependencias adicionales |
| Autenticación simulada compleja | Podría confundirse con seguridad real; el portal se identifica como demostración |

## Riesgos y límites

- El estado de LocalStorage no es compartido entre navegadores ni usuarios.
- No existe concurrencia ni control de sesiones.
- El build y las pruebas no se han verificado por la limitación de dependencias documentada.
- La configuración final de GitHub Pages puede requerir ajustar base href o routing.
