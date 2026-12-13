#!/usr/bin/env python3
"""
build_css.py - Sinh global.css thay thế Tailwind CDN.

Dùng:  python3 build_css.py index.html script.js -o global.css
Quét mọi token trong các file truyền vào, token nào là utility Tailwind
được hỗ trợ thì sinh CSS tương ứng. Chạy lại mỗi khi thêm class mới.
"""
import re, sys, argparse

# ---------- bảng màu (Tailwind v3) ----------
PAL = {
 'slate': 'f8fafc f1f5f9 e2e8f0 cbd5e1 94a3b8 64748b 475569 334155 1e293b 0f172a 020617',
 'gray': 'f9fafb f3f4f6 e5e7eb d1d5db 9ca3af 6b7280 4b5563 374151 1f2937 111827 030712',
 'red': 'fef2f2 fee2e2 fecaca fca5a5 f87171 ef4444 dc2626 b91c1c 991b1b 7f1d1d',
 'orange': 'fff7ed ffedd5 fed7aa fdba74 fb923c f97316 ea580c c2410c 9a3412 7c2d12',
 'amber': 'fffbeb fef3c7 fde68a fcd34d fbbf24 f59e0b d97706 b45309 92400e 78350f',
 'yellow': 'fefce8 fef9c3 fef08a fde047 facc15 eab308 ca8a04 a16207 854d0e 713f12',
 'green': 'f0fdf4 dcfce7 bbf7d0 86efac 4ade80 22c55e 16a34a 15803d 166534 14532d',
 'emerald': 'ecfdf5 d1fae5 a7f3d0 6ee7b7 34d399 10b981 059669 047857 065f46 064e3b',
 'teal': 'f0fdfa ccfbf1 99f6e4 5eead4 2dd4bf 14b8a6 0d9488 0f766e 115e59 134e4a',
 'sky': 'f0f9ff e0f2fe bae6fd 7dd3fc 38bdf8 0ea5e9 0284c7 0369a1 075985 0c4a6e',
 'blue': 'eff6ff dbeafe bfdbfe 93c5fd 60a5fa 3b82f6 2563eb 1d4ed8 1e40af 1e3a8a 172554',
 'indigo': 'eef2ff e0e7ff c7d2fe a5b4fc 818cf8 6366f1 4f46e5 4338ca 3730a3 312e81 1e1b4b',
 'purple': 'faf5ff f3e8ff e9d5ff d8b4fe c084fc a855f7 9333ea 7e22ce 6b21a8 581c87',
 'rose': 'fff1f2 ffe4e6 fecdd3 fda4af fb7185 f43f5e e11d48 be123c 9f1239 881337',
}
SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]
COLORS = {}
for name, row in PAL.items():
    for s, h in zip(SHADES, row.split()):
        COLORS[f'{name}-{s}'] = h
COLORS['white'] = 'ffffff'
COLORS['black'] = '000000'


def rgb(h):
    return int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)


def color_val(name, alpha=None):
    """Trả về chuỗi màu CSS hoặc None."""
    if name == 'transparent':
        return 'transparent'
    if name == 'current':
        return 'currentColor'
    h = COLORS.get(name)
    if not h:
        return None
    if alpha is None:
        return '#' + h
    a = int(alpha) / 100
    r, g, b = rgb(h)
    return f'rgb({r} {g} {b} / {a:g})'


def color_rgb_triplet(name):
    h = COLORS.get(name)
    return '%d %d %d' % rgb(h) if h else None


# ---------- scale ----------
def rem(v):
    return '0' if v == 0 else f'{v:g}rem'


SP = {}
for k in '0 0.5 1 1.5 2 2.5 3 3.5 4 5 6 7 8 9 10 11 12 14 16 20 24 28 32 36 40 44 48 52 56 60 64 72 80 96'.split():
    SP[k] = rem(float(k) * 0.25)
SP['px'] = '1px'

FRAC = {'1/2': '50%', '1/3': '33.333333%', '2/3': '66.666667%', '1/4': '25%', '3/4': '75%',
        '1/5': '20%', '2/5': '40%', '3/5': '60%', '4/5': '80%'}

MAXW = {'xs': 20, 'sm': 24, 'md': 28, 'lg': 32, 'xl': 36, '2xl': 42, '3xl': 48,
        '4xl': 56, '5xl': 64, '6xl': 72, '7xl': 80}

FS = {'xs': ('0.75rem', '1rem'), 'sm': ('0.875rem', '1.25rem'), 'base': ('1rem', '1.5rem'),
      'lg': ('1.125rem', '1.75rem'), 'xl': ('1.25rem', '1.75rem'), '2xl': ('1.5rem', '2rem'),
      '3xl': ('1.875rem', '2.25rem'), '4xl': ('2.25rem', '2.5rem'), '5xl': ('3rem', '1')}

FW = {'thin': 100, 'extralight': 200, 'light': 300, 'normal': 400, 'medium': 500,
      'semibold': 600, 'bold': 700, 'extrabold': 800, 'black': 900}

TRACK = {'tighter': '-0.05em', 'tight': '-0.025em', 'normal': '0em', 'wide': '0.025em',
         'wider': '0.05em', 'widest': '0.1em'}
LEAD = {'none': '1', 'tight': '1.25', 'snug': '1.375', 'normal': '1.5', 'relaxed': '1.625', 'loose': '2'}

RADIUS = {'none': '0px', 'sm': '0.125rem', '': '0.25rem', 'md': '0.375rem', 'lg': '0.5rem',
          'xl': '0.75rem', '2xl': '1rem', '3xl': '1.5rem', 'full': '9999px'}

SHADOW = {
    'sm': ('0 1px 2px 0 rgb(0 0 0 / 0.05)', '0 1px 2px 0 var(--tw-shadow-color)'),
    '': ('0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
         '0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color)'),
    'md': ('0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
           '0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color)'),
    'lg': ('0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
           '0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color)'),
    'xl': ('0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
           '0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color)'),
    '2xl': ('0 25px 50px -12px rgb(0 0 0 / 0.25)', '0 25px 50px -12px var(--tw-shadow-color)'),
    'none': ('0 0 #0000', '0 0 #0000'),
}
BOX = 'box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)'

DISPLAY = ['block', 'inline-block', 'inline', 'flex', 'inline-flex', 'table', 'grid', 'hidden']
DISPLAY_CSS = {'hidden': 'none'}

BREAKPOINTS = {'sm': 640, 'md': 768, 'lg': 1024, 'xl': 1280, '2xl': 1536}
STATES = ['', 'hover', 'focus', 'active', 'disabled']

CHILD = ' > :not([hidden]) ~ :not([hidden])'


def spacing(v):
    if v in SP:
        return SP[v]
    m = re.fullmatch(r'\[([\d.]+(?:px|rem|em|%|vh|vw))\]', v)
    return m.group(1) if m else None


def size_val(v):
    if v == 'full': return '100%'
    if v == 'screen': return None  # xử lý riêng theo trục
    if v == 'auto': return 'auto'
    if v in FRAC: return FRAC[v]
    if v == 'fit': return 'fit-content'
    if v == 'min': return 'min-content'
    if v == 'max': return 'max-content'
    return spacing(v)


# ---------- resolver: trả về (cat, sub, suffix, decl) ----------
def resolve(b):
    """b là class gốc (đã bỏ variant, không có dấu '-' đầu)."""
    # display
    if b in DISPLAY:
        return ('display', DISPLAY.index(b), '', f'display:{DISPLAY_CSS.get(b, b)}')
    if b in ('fixed', 'absolute', 'relative', 'sticky', 'static'):
        return ('position', 0, '', f'position:{b}')
    if b == 'inset-0': return ('inset', 0, '', 'inset:0px')
    m = re.fullmatch(r'(top|right|bottom|left)-(.+)', b)
    if m and spacing(m.group(2)) is not None:
        return ('inset', 1, '', f'{m.group(1)}:{spacing(m.group(2))}')
    m = re.fullmatch(r'z-(\d+|auto)', b)
    if m: return ('z', 0, '', f'z-index:{m.group(1)}')

    # flex / grid
    flex = {
        'flex-row': 'flex-direction:row', 'flex-col': 'flex-direction:column',
        'flex-wrap': 'flex-wrap:wrap', 'flex-nowrap': 'flex-wrap:nowrap',
        'flex-1': 'flex:1 1 0%', 'flex-auto': 'flex:1 1 auto', 'flex-none': 'flex:none',
        'shrink-0': 'flex-shrink:0', 'shrink': 'flex-shrink:1', 'grow': 'flex-grow:1', 'grow-0': 'flex-grow:0',
        'items-start': 'align-items:flex-start', 'items-center': 'align-items:center',
        'items-end': 'align-items:flex-end', 'items-stretch': 'align-items:stretch',
        'items-baseline': 'align-items:baseline',
        'justify-start': 'justify-content:flex-start', 'justify-center': 'justify-content:center',
        'justify-end': 'justify-content:flex-end', 'justify-between': 'justify-content:space-between',
        'justify-around': 'justify-content:space-around',
        'self-start': 'align-self:flex-start', 'self-center': 'align-self:center', 'self-end': 'align-self:flex-end',
    }
    if b in flex: return ('flex', 0, '', flex[b])
    m = re.fullmatch(r'grid-cols-(\d+)', b)
    if m: return ('grid', 0, '', f'grid-template-columns:repeat({m.group(1)},minmax(0,1fr))')
    m = re.fullmatch(r'col-span-(\d+)', b)
    if m: return ('grid', 1, '', f'grid-column:span {m.group(1)}/span {m.group(1)}')
    m = re.fullmatch(r'gap-(.+)', b)
    if m and spacing(m.group(1)) is not None: return ('gap', 0, '', f'gap:{spacing(m.group(1))}')
    m = re.fullmatch(r'gap-([xy])-(.+)', b)
    if m and spacing(m.group(2)) is not None:
        prop = 'column-gap' if m.group(1) == 'x' else 'row-gap'
        return ('gap', 1, '', f'{prop}:{spacing(m.group(2))}')
    m = re.fullmatch(r'space-([xy])-(.+)', b)
    if m and spacing(m.group(2)) is not None:
        prop = 'margin-left' if m.group(1) == 'x' else 'margin-top'
        return ('space', 0, CHILD, f'{prop}:{spacing(m.group(2))}')

    # padding / margin
    pm = {'p': ['padding'], 'px': ['padding-left', 'padding-right'], 'py': ['padding-top', 'padding-bottom'],
          'pt': ['padding-top'], 'pr': ['padding-right'], 'pb': ['padding-bottom'], 'pl': ['padding-left'],
          'm': ['margin'], 'mx': ['margin-left', 'margin-right'], 'my': ['margin-top', 'margin-bottom'],
          'mt': ['margin-top'], 'mr': ['margin-right'], 'mb': ['margin-bottom'], 'ml': ['margin-left']}
    m = re.fullmatch(r'(p|px|py|pt|pr|pb|pl|m|mx|my|mt|mr|mb|ml)-(.+)', b)
    if m:
        k, v = m.groups()
        val = 'auto' if (v == 'auto' and k[0] == 'm') else spacing(v)
        if val is not None:
            order = ['p', 'px', 'py', 'pt', 'pr', 'pb', 'pl', 'm', 'mx', 'my', 'mt', 'mr', 'mb', 'ml'].index(k)
            return ('spacing', order, '', ';'.join(f'{p}:{val}' for p in pm[k]))

    # sizing
    m = re.fullmatch(r'(w|h|min-w|min-h|max-w|max-h)-(.+)', b)
    if m:
        k, v = m.groups()
        prop = {'w': 'width', 'h': 'height', 'min-w': 'min-width', 'min-h': 'min-height',
                'max-w': 'max-width', 'max-h': 'max-height'}[k]
        order = ['w', 'min-w', 'max-w', 'h', 'min-h', 'max-h'].index(k)
        val = None
        if v == 'screen':
            val = '100vw' if k.endswith('w') else '100vh'
        elif k == 'max-w' and v in MAXW:
            val = rem(MAXW[v])
        elif k.startswith('max') and v == 'none':
            val = 'none'
        elif k.startswith('min') and v == '0':
            val = '0px'
        elif k.startswith('min') and v == 'full':
            val = '100%'
        else:
            val = size_val(v)
        if val is not None:
            return ('size', order, '', f'{prop}:{val}')

    # typography
    m = re.fullmatch(r'text-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl)', b)
    if m:
        fs, lh = FS[m.group(1)]
        return ('fontsize', 0, '', f'font-size:{fs};line-height:{lh}')
    m = re.fullmatch(r'text-\[([\d.]+(?:px|rem|em))\]', b)
    if m: return ('fontsize', 1, '', f'font-size:{m.group(1)}')
    m = re.fullmatch(r'font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)', b)
    if m: return ('fontweight', 0, '', f'font-weight:{FW[m.group(1)]}')
    m = re.fullmatch(r'tracking-(\w+)', b)
    if m and m.group(1) in TRACK: return ('tracking', 0, '', f'letter-spacing:{TRACK[m.group(1)]}')
    m = re.fullmatch(r'leading-(\w+)', b)
    if m and m.group(1) in LEAD: return ('leading', 0, '', f'line-height:{LEAD[m.group(1)]}')
    misc = {
        'text-left': 'text-align:left', 'text-center': 'text-align:center', 'text-right': 'text-align:right',
        'uppercase': 'text-transform:uppercase', 'lowercase': 'text-transform:lowercase',
        'capitalize': 'text-transform:capitalize', 'italic': 'font-style:italic',
        'underline': 'text-decoration-line:underline', 'line-through': 'text-decoration-line:line-through',
        'no-underline': 'text-decoration-line:none',
        'truncate': 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap',
        'whitespace-nowrap': 'white-space:nowrap', 'break-words': 'overflow-wrap:break-word',
        'font-sans': 'font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji"',
        'font-mono': 'font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace',
        'antialiased': '-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale',
        'overflow-hidden': 'overflow:hidden', 'overflow-auto': 'overflow:auto',
        'overflow-x-auto': 'overflow-x:auto', 'overflow-y-auto': 'overflow-y:auto',
        'overflow-x-hidden': 'overflow-x:hidden', 'overflow-y-hidden': 'overflow-y:hidden',
        'cursor-pointer': 'cursor:pointer', 'cursor-not-allowed': 'cursor:not-allowed',
        'pointer-events-none': 'pointer-events:none', 'select-none': 'user-select:none',
        'object-cover': 'object-fit:cover', 'object-contain': 'object-fit:contain',
        'focus:outline-none': None,
        'outline-none': 'outline:2px solid transparent;outline-offset:2px',
        'resize-none': 'resize:none', 'resize-y': 'resize:vertical',
        'backdrop-blur-sm': 'backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)',
        'backdrop-blur': 'backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)',
        'backdrop-blur-md': 'backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)',
        'animate-pulse': 'animation:tw-pulse 2s cubic-bezier(.4,0,.6,1) infinite',
        'animate-spin': 'animation:tw-spin 1s linear infinite',
    }
    if b in misc and misc[b]:
        return ('misc', sorted(misc).index(b), '', misc[b])

    # transition
    tr = 'transition-property:%s;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:150ms'
    if b == 'transition':
        return ('transition', 0, '', tr % 'color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter')
    if b == 'transition-all': return ('transition', 1, '', tr % 'all')
    if b == 'transition-colors': return ('transition', 2, '', tr % 'color,background-color,border-color,text-decoration-color,fill,stroke')
    if b == 'transition-opacity': return ('transition', 3, '', tr % 'opacity')
    if b == 'transition-transform': return ('transition', 4, '', tr % 'transform')
    m = re.fullmatch(r'duration-(\d+)', b)
    if m: return ('duration', 0, '', f'transition-duration:{m.group(1)}ms')
    m = re.fullmatch(r'opacity-(\d+)', b)
    if m: return ('opacity', 0, '', f'opacity:{int(m.group(1)) / 100:g}')

    # border width
    bw = {'border': 'border-width:1px', 'border-0': 'border-width:0px', 'border-2': 'border-width:2px',
          'border-4': 'border-width:4px',
          'border-t': 'border-top-width:1px', 'border-r': 'border-right-width:1px',
          'border-b': 'border-bottom-width:1px', 'border-l': 'border-left-width:1px',
          'border-t-2': 'border-top-width:2px', 'border-b-2': 'border-bottom-width:2px',
          'border-l-4': 'border-left-width:4px'}
    if b in bw: return ('borderw', list(bw).index(b), '', bw[b])
    if b in ('border-solid', 'border-dashed'):
        return ('borderw', 99, '', f'border-style:{b[7:]}')
    if b == 'divide-y': return ('divide', 0, CHILD, 'border-top-width:1px;border-bottom-width:0px')
    if b == 'divide-x': return ('divide', 1, CHILD, 'border-left-width:1px;border-right-width:0px')

    # radius
    m = re.fullmatch(r'rounded(?:-(none|sm|md|lg|xl|2xl|3xl|full))?', b)
    if m: return ('radius', 0, '', f'border-radius:{RADIUS[m.group(1) or ""]}')
    m = re.fullmatch(r'rounded-(t|b|l|r)(?:-(none|sm|md|lg|xl|2xl|3xl|full))?', b)
    if m:
        side, sz = m.group(1), RADIUS[m.group(2) or '']
        corners = {'t': ['top-left', 'top-right'], 'b': ['bottom-left', 'bottom-right'],
                   'l': ['top-left', 'bottom-left'], 'r': ['top-right', 'bottom-right']}[side]
        return ('radius', 1, '', ';'.join(f'border-{c}-radius:{sz}' for c in corners))

    # shadow size
    m = re.fullmatch(r'shadow(?:-(sm|md|lg|xl|2xl|none))?', b)
    if m:
        a, c = SHADOW[m.group(1) or '']
        return ('shadow', 0, '', f'--tw-shadow:{a};--tw-shadow-colored:{c};{BOX}')
    # ring width
    m = re.fullmatch(r'ring(?:-(\d))?', b)
    if m:
        w = m.group(1) if m.group(1) is not None else '3'
        return ('ring', 0, '', '--tw-ring-offset-shadow:0 0 0 0 #fff;'
                f'--tw-ring-shadow:0 0 0 {w}px var(--tw-ring-color);'
                'box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow,0 0 #0000)')

    # gradient direction
    m = re.fullmatch(r'bg-gradient-to-(t|tr|r|br|b|bl|l|tl)', b)
    if m:
        d = {'t': 'top', 'tr': 'top right', 'r': 'right', 'br': 'bottom right', 'b': 'bottom',
             'bl': 'bottom left', 'l': 'left', 'tl': 'top left'}[m.group(1)]
        return ('gradient', 0, '', f'background-image:linear-gradient(to {d},var(--tw-gradient-stops))')

    # ---- màu (xử lý cuối) ----
    m = re.fullmatch(r'(bg|text|border|from|via|to|divide|ring|shadow|placeholder|fill|stroke|accent)-([a-z]+(?:-\d+)?)(?:/(\d+))?', b)
    if m:
        kind, cname, alpha = m.groups()
        c = color_val(cname, alpha)
        if c is None:
            return None
        order = {'bg': 0, 'text': 1, 'border': 2, 'divide': 3, 'ring': 4, 'shadow': 5, 'placeholder': 6,
                 'fill': 7, 'stroke': 8, 'accent': 9, 'from': 10, 'via': 11, 'to': 12}[kind]
        if kind == 'bg': return ('color', order, '', f'background-color:{c}')
        if kind == 'text': return ('color', order, '', f'color:{c}')
        if kind == 'border': return ('color', order, '', f'border-color:{c}')
        if kind == 'divide': return ('color', order, CHILD, f'border-color:{c}')
        if kind == 'fill': return ('color', order, '', f'fill:{c}')
        if kind == 'stroke': return ('color', order, '', f'stroke:{c}')
        if kind == 'accent': return ('color', order, '', f'accent-color:{c}')
        if kind == 'placeholder': return ('color', order, '::placeholder', f'color:{c}')
        if kind == 'ring': return ('color', order, '', f'--tw-ring-color:{c}')
        if kind == 'shadow':
            return ('color', order, '', f'--tw-shadow-color:{c};--tw-shadow:var(--tw-shadow-colored)')
        # gradient stops
        tr = color_val(cname, '0') if cname not in ('transparent', 'current') else 'transparent'
        if kind == 'from':
            return ('color', order, '', f'--tw-gradient-from:{c};--tw-gradient-to:{tr};'
                    '--tw-gradient-stops:var(--tw-gradient-from),var(--tw-gradient-to)')
        if kind == 'via':
            return ('color', order, '', f'--tw-gradient-to:{tr};'
                    f'--tw-gradient-stops:var(--tw-gradient-from),{c},var(--tw-gradient-to)')
        if kind == 'to':
            return ('color', order, '', f'--tw-gradient-to:{c}')
    return None


CAT_ORDER = ['display', 'position', 'inset', 'z', 'flex', 'grid', 'gap', 'space', 'spacing', 'size',
             'fontsize', 'fontweight', 'tracking', 'leading', 'misc', 'transition', 'duration', 'opacity',
             'borderw', 'divide', 'radius', 'gradient', 'color', 'shadow', 'ring']


def parse_token(tok):
    """Tách variants. Trả về (variants, base) hoặc None."""
    parts = tok.split(':')
    if len(parts) > 3:
        return None
    return parts[:-1], parts[-1]


def build_rule(tok):
    p = parse_token(tok)
    if not p:
        return None
    variants, base = p
    bp, state = None, ''
    for v in variants:
        if v in BREAKPOINTS and bp is None:
            bp = v
        elif v in STATES and v and not state:
            state = v
        else:
            return None
    r = resolve(base)
    if not r:
        return None
    cat, sub, suffix, decl = r
    pseudo = f':{state}' if state else ''
    # suffix có thể là '::placeholder' hoặc combinator con
    if suffix.startswith('::'):
        sel = f'.{esc(tok)}{pseudo}{suffix}'
    else:
        sel = f'.{esc(tok)}{pseudo}{suffix}'
    rule = f'{sel}{{{decl}}}'
    if bp:
        rule = f'@media (min-width:{BREAKPOINTS[bp]}px){{{rule}}}'
    bp_rank = 0 if not bp else 1 + list(BREAKPOINTS).index(bp)
    state_rank = STATES.index(state)
    key = (bp_rank, state_rank, CAT_ORDER.index(cat), sub, tok)
    return key, rule


def esc(c):
    return re.sub(r'([^a-zA-Z0-9_-])', r'\\\1', c)


# ---------- safelist cho class sinh động trong JS ----------
def safelist():
    out = set()
    for c in PAL:
        for s in (50, 100, 200, 300, 400, 500, 600, 700, 800, 900):
            out.add(f'bg-{c}-{s}')
            out.add(f'text-{c}-{s}')
            out.add(f'border-{c}-{s}')
        for s in (100, 200, 600, 700, 800):
            out.add(f'hover:bg-{c}-{s}')
        for s in (600, 700, 800):
            out.add(f'hover:text-{c}-{s}')
    out.update(['text-white', 'bg-white', 'hover:text-white', 'bg-transparent', 'border-transparent',
                'shadow', 'shadow-sm', 'shadow-md', 'shadow-lg', 'font-mono', 'line-through', 'italic',
                'hidden', 'block', 'flex', 'inline-block', 'opacity-50', 'cursor-not-allowed',
                'animate-pulse', 'truncate', 'w-1/2', 'w-1/3', 'w-2/3', 'w-1/4', 'w-3/4', 'w-full'])
    return out


PREFLIGHT = """/* ===== Preflight (reset) ===== */
*,::before,::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}
::before,::after{--tw-content:''}
html{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";-webkit-tap-highlight-color:transparent}
body{margin:0;line-height:inherit}
hr{height:0;color:inherit;border-top-width:1px}
abbr:where([title]){text-decoration:underline dotted}
h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}
a{color:inherit;text-decoration:inherit}
b,strong{font-weight:bolder}
code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;font-size:1em}
small{font-size:80%}
sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}
sub{bottom:-.25em}sup{top:-.5em}
table{text-indent:0;border-color:inherit;border-collapse:collapse}
button,input,optgroup,select,textarea{font-family:inherit;font-size:100%;font-weight:inherit;line-height:inherit;color:inherit;margin:0;padding:0}
button,select{text-transform:none}
button,[type='button'],[type='reset'],[type='submit']{-webkit-appearance:button;background-color:transparent;background-image:none}
:-moz-focusring{outline:auto}
:-moz-ui-invalid{box-shadow:none}
progress{vertical-align:baseline}
::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}
[type='search']{-webkit-appearance:textfield;outline-offset:-2px}
::-webkit-search-decoration{-webkit-appearance:none}
::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}
summary{display:list-item}
blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}
fieldset{margin:0;padding:0}
legend{padding:0}
ol,ul,menu{list-style:none;margin:0;padding:0}
textarea{resize:vertical}
input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}
button,[role="button"]{cursor:pointer}
:disabled{cursor:default}
img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}
img,video{max-width:100%;height:auto}
[hidden]{display:none}
/* focus ring mặc định cho ring-* */
*,::before,::after{--tw-ring-color:rgb(59 130 246 / 0.5);--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000}
@keyframes tw-spin{to{transform:rotate(360deg)}}
@keyframes tw-pulse{50%{opacity:.5}}
"""


def collect_tokens(paths):
    toks = set()
    for p in paths:
        with open(p, encoding='utf-8') as f:
            text = f.read()
        for t in re.split(r'[\s"\'`<>=;,(){}]+', text):
            t = t.strip()
            if t and not t.startswith(('-', '/', '.', '$')) and len(t) < 80:
                toks.add(t)
    return toks


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('files', nargs='+')
    ap.add_argument('-o', '--out', default='global.css')
    ap.add_argument('--no-safelist', action='store_true')
    a = ap.parse_args()

    toks = collect_tokens(a.files)
    if not a.no_safelist:
        toks |= safelist()

    rules = {}
    for t in toks:
        r = build_rule(t)
        if r:
            rules[r[0]] = r[1]

    with open(a.out, 'w', encoding='utf-8') as f:
        f.write('/* global.css - thay thế Tailwind CDN. Sinh bởi build_css.py, có thể chỉnh tay hoặc chạy lại. */\n')
        f.write(PREFLIGHT)
        f.write('\n/* ===== Utilities ===== */\n')
        for k in sorted(rules):
            f.write(rules[k] + '\n')
    print(f'{len(rules)} utility -> {a.out}')


if __name__ == '__main__':
    main()
