# Sistema de Diseño

Sistema de diseño propio con doble tema (light/dark), separación por bordes, estética developer-first y una paleta de marca conservadora.

---

## 1. Paleta de color

> **Personalizar por proyecto:** reemplazar los valores HSL de esta seccion con la paleta del proyecto. Se usa el sistema de tokens semanticos de Tailwind v4, definidos en `apps/frontend/src/globals.css`.

### Tema claro

| Token CSS | HSL | Uso |
|---|---|---|
| `--background` | `hsl({{H}} {{S}}% {{L}}%)` | Fondo principal de pagina |
| `--foreground` | `hsl({{H}} {{S}}% {{L}}%)` | Texto principal |
| `--card` | `hsl({{H}} {{S}}% {{L}}%)` | Tarjetas, paneles |
| `--card-foreground` | `hsl({{H}} {{S}}% {{L}}%)` | Texto en tarjetas |
| `--primary` | `hsl({{H}} {{S}}% {{L}}%)` | Acento de marca: CTAs, links activos |
| `--primary-foreground` | `hsl({{H}} {{S}}% {{L}}%)` | Texto sobre acento |
| `--secondary` | `hsl({{H}} {{S}}% {{L}}%)` | Fondo secundario |
| `--secondary-foreground` | `hsl({{H}} {{S}}% {{L}}%)` | Texto sobre secundario |
| `--muted` | `hsl({{H}} {{S}}% {{L}}%)` | Fondo atenuado |
| `--muted-foreground` | `hsl({{H}} {{S}}% {{L}}%)` | Texto secundario, descripciones |
| `--accent` | `hsl({{H}} {{S}}% {{L}}%)` | Fondo de acento (hover) |
| `--accent-foreground` | `hsl({{H}} {{S}}% {{L}}%)` | Texto sobre acento |
| `--border` | `hsl({{H}} {{S}}% {{L}}%)` | Lineas divisorias, bordes |
| `--input` | `hsl({{H}} {{S}}% {{L}}%)` | Bordes de inputs |
| `--ring` | `hsl({{H}} {{S}}% {{L}}%)` | Anillos de focus, glow |
| `--destructive` | `hsl({{H}} {{S}}% {{L}}%)` | Estados de error/destruccion |

### Tema oscuro

| Token CSS | HSL | Uso |
|---|---|---|
| `--background` | `hsl({{H}} {{S}}% {{L}}%)` | Fondo principal (casi negro con temperatura de marca) |
| `--foreground` | `hsl({{H}} {{S}}% {{L}}%)` | Texto principal |
| `--card` | `hsl({{H}} {{S}}% {{L}}%)` | Tarjetas, superficie elevada |
| `--card-foreground` | `hsl({{H}} {{S}}% {{L}}%)` | Texto en tarjetas |
| `--primary` | `hsl({{H}} {{S}}% {{L}}%)` | Acento de marca: CTAs, glow del hero |
| `--primary-foreground` | `hsl({{H}} {{S}}% {{L}}%)` | Texto sobre acento |
| `--secondary` | `hsl({{H}} {{S}}% {{L}}%)` | Fondo secundario |
| `--muted-foreground` | `hsl({{H}} {{S}}% {{L}}%)` | Metadatos, labels secundarias |
| `--border` | `hsl({{H}} {{S}}% {{L}}%)` | Lineas divisorias, bordes de tarjetas |
| `--sidebar` | `hsl({{H}} {{S}}% {{L}}%)` | Fondo del sidebar |
| `--sidebar-foreground` | `hsl({{H}} {{S}}% {{L}}%)` | Texto del sidebar |

**Filosofia de color:** el acento de marca (`--primary`) se usa con moderacion — como un punto focal puntual (headline, boton primario, bordes activos), nunca como relleno de grandes superficies. El fondo oscuro se mantiene casi negro para que el acento brille por contraste. La separacion entre superficies se logra con bordes (`--border`), no con sombras.

---

## 2. Tipografia

> **Personalizar por proyecto:** definir la familia tipografica (1 o 2 fuentes maximo) y los pesos permitidos. La jerarquia se construye con tamano y tracking, no con negritas.

| Rol | Fuente | Tamano | Peso | Line-height | Donde se usa |
|---|---|---|---|---|---|
| Hero display | `{{FAMILIA}}` | 56-72px | `{{PESO}}` | 1.0 | Titular principal del hero |
| Section heading | `{{FAMILIA}}` | 28-36px | `{{PESO}}` | 1.2 | Encabezados de seccion (`<h2>`) |
| Subheading | `{{FAMILIA}}` | 20-24px | `{{PESO}}` | 1.3 | Titulos de tarjetas, subtitulos |
| Body default | `{{FAMILIA}}` | 16px | `{{PESO}}` | 1.5 | Texto de parrafo estandar |
| Body medium | `{{FAMILIA}}` | 14px | `{{PESO}}` | 1.4 | Texto secundario, descripciones |
| Label medium | `{{FAMILIA}}` | 14px | `{{PESO_MEDIUM}}` | 1.4 | Links de navegacion, texto de botones |
| Label small | `{{FAMILIA}}` | 12px | `{{PESO}}` | 1.3 | Badges, metadatos, captions |

**Reglas de peso:**
- El peso **regular** domina el 90% del contenido.
- El peso **medium** se reserva exclusivamente para elementos interactivos (botones, links del menu).
- El peso **semibold** se permite unicamente en titulos de pagina (`<h2>`) y en el logotipo, para dar scanabilidad sin la pesadez del bold.
- **No se usa bold** en ningun punto.

---

## 3. Layout y estructura

- **Espaciado entre secciones:** 90-128px (`py-28` a `py-32` en Tailwind), para un ritmo donde cada seccion se siente como una escena aislada.
- **Espaciado interno:** denso (16-24px, `p-4` a `p-6`) dentro de cada seccion, generando bloques de informacion concentrados.
- **Separacion por borde, no por sombra:** usar `border` para delimitar tarjetas y paneles en vez de `box-shadow`.
- **Grid tipo "bento"** para secciones de features: tarjetas de tamanos desiguales con bordes de acento sutil.
- **Breakpoint principal:** 600px (`sm:`), priorizando mobile-first.

---

## 4. Elemento de firma (signature)

El **glow del hero**: el titular principal se renderiza en `text-primary`, pero una palabra o frase clave se resalta con `text-primary` y un `text-shadow` sutil en dark mode, simulando el efecto de una terminal iluminada. Este mismo glow reaparece de forma contenida en el borde superior de las tarjetas activas y en el CTA principal.

---

## 5. Notas de uso rapido

- CTA primario → fondo `bg-primary`, texto `text-primary-foreground`, peso medium.
- CTA secundario (ghost/outline) → borde `border-border`, texto `text-muted-foreground`, hover a `text-primary`.
- Links de navegacion → `text-muted-foreground` en reposo, `text-foreground` + underline en hover.
- Tarjetas → `border border-border/30 bg-card` sin `shadow`.
- Inputs → `border border-input/50 bg-transparent`, focus con `ring-1 ring-ring`.

---

## 6. Sidebar

El sidebar es colapsable con dos estados en desktop: expandido (`w-60`) y colapsado (`w-16`, solo iconos). En mobile es un drawer/overlay que se despliega a ancho completo.

### Estructura de navegacion

Los items se organizan en grupos logicos separados por encabezados de seccion. El perfil queda al final con un divider (`border-t`) que lo separa visualmente del resto.

```
Panel                              (sin grupo, siempre primero)
──────────────────────────────────
{{GRUPO_1}}
  {{ITEM_1}}
  {{ITEM_2}}
  {{ITEM_3}}
──────────────────────────────────
{{GRUPO_2}}
  {{ITEM_4}}
  {{ITEM_5}}
  {{ITEM_6}}
──────────────────────────────────
Perfil                            (sin grupo, con divider superior)
```

### Comportamiento responsive

| Estado | Mobile (`<md`) | Desktop (`md:`) |
|---|---|---|
| Sidebar cerrado | Oculto (`-translate-x-full`) | Colapsado (`w-16`, solo iconos) |
| Sidebar abierto | Overlay (`translate-x-0`, `w-60`) con backdrop `bg-black/50` | Expandido (`w-60`, inline, empuja el contenido) |
| Toggle | Boton hamburguesa (`Menu`) en el header | Boton flotante en el borde derecho del sidebar |

### Tokens de sidebar

| Token | Uso |
|---|---|
| `--sidebar` (`bg-sidebar`) | Fondo del sidebar |
| `--sidebar-foreground` (`text-sidebar-foreground`) | Texto de items inactivos |
| `--sidebar-primary` (`bg-sidebar-primary`) | Fondo del item activo |
| `--sidebar-primary-foreground` (`text-sidebar-primary-foreground`) | Texto del item activo |
| `--sidebar-accent` (`bg-sidebar-accent`) | Fondo hover de items |
| `--sidebar-accent-foreground` (`text-sidebar-accent-foreground`) | Texto hover de items |

### Encabezados de grupo

- Tipografia: 11px, peso 600, uppercase, tracking-wider
- Color: `text-muted-foreground`
- Espaciado: `pt-4 pb-1 px-3`
- Solo visibles cuando el sidebar esta expandido

### Seccion inferior

Avatar circular con inicial del usuario + nombre (truncado). Boton de logout con icono `LogOut`. Todo centrado cuando el sidebar esta colapsado.

---

## 7. Tooltips

Componente propio (`src/components/ui/tooltip.tsx`) sin dependencias externas. Se usa para mostrar el label de cada item del sidebar cuando esta colapsado (solo iconos visibles).

### Comportamiento

| Atributo | Valor |
|---|---|
| Activacion | Hover + focus (accesible por teclado) |
| Delay de entrada | 200ms |
| Transicion | `opacity` + `translate-x` en 200ms (`transition-all duration-200`) |
| Posicion | Derecha del trigger (`left-full top-1/2 -translate-y-1/2 ml-2`) |
| Z-index | `z-50` |
| Interactividad | `pointer-events-none` (no bloquea clicks) |

### Estilo

- Fondo invertido: `bg-foreground text-background` (contraste maximo)
- Borde: `border border-border/50`
- Tipografia: 12px (`text-xs`), peso regular, sin salto de linea (`whitespace-nowrap`)
- Padding: `px-2.5 py-1.5`
- Radio: `rounded-md`
- Sombra sutil: `shadow-sm`

### Uso

```tsx
<Tooltip content="Panel">
  <Link to="/dashboard">
    <LayoutDashboard className="h-5 w-5" />
  </Link>
</Tooltip>
```

Envolver cualquier elemento interactivo cuyo significado no sea obvio sin texto. El tooltip siempre se renderiza pero solo aparece al hacer hover; en mobile el sidebar siempre esta expandido al abrirse, por lo que los tooltips no interfieren.
