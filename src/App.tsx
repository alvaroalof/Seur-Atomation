/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Clipboard, 
  CheckCircle2, 
  AlertCircle, 
  Code2, 
  Settings, 
  Play, 
  Mail, 
  Database,
  Split,
  FileJson,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Logic Helpers ---

const generateTraceId = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const dateStr = `${year}${month}${day}`;
  const random4 = Math.floor(1000 + Math.random() * 9000);
  return `INC-${dateStr}-${random4}`;
};

const JSON_CASES = {
  OK: {
    numero_pedido: "SEUR7721",
    tipo_incidencia: "Retraso",
    email_contacto: "user@example.com",
    descripcion: "Paquete no llega"
  },
  MISSING_DATA: {
    numero_pedido: "SEUR8800",
    email_contacto: "client@test.com"
    // tipo_incidencia faltante
  },
  AMBIGUOUS: {
    numero_pedido: "",
    tipo_incidencia: ["Daño"],
    email_contacto: "check@dev.com"
    // String vacío
  }
};

// --- Components ---

const Card = ({ children, title, icon: Icon, className = "", footer }: any) => (
  <div className={`bg-white border border-seur-border rounded-lg shadow-sm flex flex-col h-full ${className}`}>
    <div className="px-5 py-3 border-b border-seur-border">
      <h2 className="text-seur-blue text-xs font-bold uppercase tracking-wider flex items-center gap-2">
        {Icon && <Icon className="w-4 h-4 opacity-70" />}
        {title}
      </h2>
    </div>
    <div className="p-5 flex-grow">
      {children}
    </div>
    {footer && (
      <div className="px-5 py-3 bg-slate-50 border-t border-seur-border rounded-b-lg">
        {footer}
      </div>
    )}
  </div>
);

const CodeBlock = ({ code }: { code: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group">
      <button 
        onClick={handleCopy}
        className="absolute top-2 right-2 p-1 text-white/50 hover:text-white transition-colors z-10"
        title="Copiar"
      >
        {copied ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clipboard className="w-3.5 h-3.5" />}
      </button>
      <pre className="bg-[#272822] text-[#f8f8f2] p-4 font-mono text-[11px] leading-relaxed rounded overflow-x-auto whitespace-pre-wrap">
        <code>{code}</code>
      </pre>
    </div>
  );
};

const FilterRule = ({ title, logic, items }: any) => (
  <div className="bg-[#F8F9FA] border-l-4 border-seur-blue p-3 mb-3 text-xs">
    <strong className="text-seur-blue block mb-1">{title}</strong>
    <p className="opacity-70 mb-2">Condición: {logic}</p>
    <ul className="space-y-1">
      {items.map((item: string, i: number) => (
        <li key={i} className="flex gap-2">
          <span>{i + 1}.</span> <code>{item}</code>
        </li>
      ))}
    </ul>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('trace');
  const [currentTraceId, setCurrentTraceId] = useState(generateTraceId());

  const refreshTraceId = () => setCurrentTraceId(generateTraceId());

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-seur-bg text-[#1A1A1B] font-sans">
      {/* Header */}
      <header className="bg-seur-blue text-white px-8 py-4 flex justify-between items-center border-b-[4px] border-seur-red shadow-md z-20">
        <div className="flex items-center gap-4">
          <div className="font-black text-2xl tracking-tighter">
            SEUR <span className="font-light opacity-80">Automation</span>
          </div>
          <div className="h-4 w-px bg-white/30 hidden md:block" />
          <nav className="hidden md:flex gap-6 text-xs uppercase tracking-widest font-bold">
            <button 
              onClick={() => setActiveTab('trace')}
              className={`hover:text-seur-red transition-colors ${activeTab === 'trace' ? 'text-white' : 'opacity-60'}`}
            >
              Trace ID
            </button>
            <button 
              onClick={() => setActiveTab('filters')}
              className={`hover:text-seur-red transition-colors ${activeTab === 'filters' ? 'text-white' : 'opacity-60'}`}
            >
              Escenario
            </button>
            <button 
              onClick={() => setActiveTab('json')}
              className={`hover:text-seur-red transition-colors ${activeTab === 'json' ? 'text-white' : 'opacity-60'}`}
            >
              Casos Test
            </button>
          </nav>
        </div>
        <div className="px-3 py-1 bg-white/20 rounded text-[10px] uppercase font-bold tracking-widest">
          Backend Blueprint v1.0
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow grid grid-cols-1 lg:grid-cols-[300px_1fr_350px] gap-6 p-6 overflow-hidden">
        
        {/* Col 1: Visual Logic (Left) */}
        <div className="hidden lg:flex flex-col gap-6">
          <Card title="Escenario Make.com" icon={Split} className="h-full">
            <div className="flex flex-col items-center gap-6 py-4">
              <div className="w-14 h-14 rounded-full border-2 border-seur-blue bg-blue-50 flex items-center justify-center text-[10px] font-bold text-center leading-tight shadow-sm relative after:content-[''] after:absolute after:h-4 after:w-px after:bg-seur-border after:-bottom-4">Webhook</div>
              <div className="w-14 h-14 rounded-full border-2 border-seur-border bg-white flex items-center justify-center text-[10px] font-bold text-center leading-tight shadow-sm relative after:content-[''] after:absolute after:h-4 after:w-px after:bg-seur-border after:-bottom-4">Trace ID</div>
              <div className="w-14 h-14 rounded-md border-2 border-amber-200 bg-amber-50 flex items-center justify-center text-[10px] font-bold text-center leading-tight shadow-sm">Router</div>
              
              <div className="flex gap-10 mt-2">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-12 h-12 rounded-full border-2 border-green-500 bg-green-50 flex items-center justify-center text-[10px] font-bold shadow-sm">GSheets</div>
                  <span className="text-[9px] uppercase font-bold text-green-700">Ruta OK</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-12 h-12 rounded-full border-2 border-seur-red bg-red-50 flex items-center justify-center text-[10px] font-bold shadow-sm">Email</div>
                  <span className="text-[9px] uppercase font-bold text-seur-red">Fallo</span>
                </div>
              </div>
            </div>
            <p className="text-[11px] text-seur-text-muted leading-relaxed mt-6">
              El router bifurca el flujo según la validación de campos recibidos. Si el webhook falla en campos críticos, redirecciona a la ruta de error.
            </p>
          </Card>
        </div>

        {/* Col 2: Active Workspace (Center) */}
        <div className="flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar">
          <AnimatePresence mode="wait">
            {activeTab === 'trace' && (
              <motion.div 
                key="trace"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-6"
              >
                <Card title="A) Generación de Trace ID" icon={Code2}>
                  <p className="text-sm mb-4">Usar el módulo <strong>Set Variable</strong> de Make con la siguiente expresión nativa:</p>
                  <CodeBlock code={`INC-{{formatDate(now; "YYYYMMDD")}}-{{floor(random * 9000) + 1000}}`} />
                  
                  <div className="mt-6 flex items-center justify-between p-4 bg-blue-50 border border-blue-100 rounded-lg">
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold text-seur-blue opacity-50 tracking-wider">Simulador Trace ID</span>
                      <div className="font-mono text-xl font-bold tracking-tight text-seur-blue">{currentTraceId}</div>
                    </div>
                    <button 
                      onClick={refreshTraceId}
                      className="w-10 h-10 bg-seur-blue text-white rounded-full flex items-center justify-center hover:bg-[#003d82] transition-colors shadow-md active:scale-95"
                    >
                      <Play className="w-4 h-4" />
                    </button>
                  </div>
                </Card>

                <Card title="Snippet JavaScript" icon={Settings} footer={
                  <div className="flex items-center gap-2 text-xs text-seur-blue/70 italic">
                    <Info className="w-4 h-4" />
                    Recomendado para uso en ambientes de staging.
                  </div>
                }>
                  <CodeBlock code={`const generateTraceId = () => {
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return \`INC-\${dateStr}-\${rand}\`;
};`} />
                </Card>
              </motion.div>
            )}

            {activeTab === 'filters' && (
              <motion.div 
                key="filters"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-6"
              >
                <Card title="B) Configuración de Filtros" icon={Split}>
                  <div className="space-y-4">
                    <FilterRule 
                      title="Ruta: Registro Exitoso (OK)" 
                      logic="AND (Toda la información es válida)" 
                      items={["numero_pedido Existe", "tipo_incidencia Existe", "email_contacto Existe"]} 
                    />
                    <FilterRule 
                      title="Ruta: Faltan Datos" 
                      logic="OR (Falla algún campo obligatorio)" 
                      items={["numero_pedido NO Existe", "tipo_incidencia NO Existe", "email_contacto NO Existe"]} 
                    />
                  </div>
                  <div className="mt-4 p-4 border border-seur-border rounded-lg bg-white">
                    <h5 className="text-[10px] font-bold uppercase mb-2 text-seur-text-muted">Detalle Técnico:</h5>
                    <p className="text-[11px] leading-relaxed">
                      Configura estos filtros en la línea de conexión que une el <strong>Router</strong> con los módulos finales. Usa los operadores básicos <code>Exists</code> / <code>Does not exist</code> de la interfaz de Make.
                    </p>
                  </div>
                </Card>
              </motion.div>
            )}

            {activeTab === 'json' && (
              <motion.div 
                key="json"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-4"
              >
                <Card title="Prueba 1: Datos Completos" icon={FileJson} className="border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold rounded uppercase">Status: OK</span>
                  </div>
                  <CodeBlock code={JSON.stringify(JSON_CASES.OK, null, 2)} />
                </Card>
                <Card title="Prueba 2: Error de Estructura" icon={FileJson} className="border-red-200">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 bg-red-100 text-red-700 text-[10px] font-bold rounded uppercase">Status: Error</span>
                  </div>
                  <CodeBlock code={JSON.stringify(JSON_CASES.MISSING_DATA, null, 2)} />
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Col 3: Reference/Summary (Right) */}
        <div className="hidden xl:flex flex-col gap-6">
          <Card title="Casos de Prueba (JSON)" icon={FileJson}>
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="bg-[#E6F4EA] text-[#1E8E3E] text-[10px] font-bold px-2 py-1 rounded">CASO 1: ÉXITO</span>
                <p className="text-[10px] text-seur-text-muted">Sigue la ruta GSheets y envía el email al responsable.</p>
              </div>
              <div className="border-t border-seur-border pt-4 space-y-2">
                <span className="bg-[#FCE8E6] text-[#D93025] text-[10px] font-bold px-2 py-1 rounded">CASO 2: FALLIDO</span>
                <p className="text-[10px] text-seur-text-muted">Falsa el flujo principal y dispara acción de corrección (Logs).</p>
              </div>
              <div className="border-t border-seur-border pt-4 space-y-2">
                <span className="bg-[#FEF7E0] text-[#F29900] text-[10px] font-bold px-2 py-1 rounded">CASO 3: AMBIGUO</span>
                <p className="text-[10px] text-seur-text-muted">String vacío en pedido. Requiere validación de longitud {">"} 0.</p>
                <CodeBlock code={JSON.stringify(JSON_CASES.AMBIGUOUS, null, 2)} />
              </div>
            </div>
          </Card>

          <Card title="Acciones Finales" icon={Database}>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <div className="w-8 h-8 rounded bg-blue-50 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-seur-blue" />
                </div>
                <div className="space-y-0.5">
                  <div className="text-[11px] font-bold">Email Responsable</div>
                  <div className="text-[10px] opacity-60">Se envía a email_contacto.</div>
                </div>
              </li>
              <li className="flex gap-3">
                <div className="w-8 h-8 rounded bg-blue-50 flex items-center justify-center shrink-0">
                  <Database className="w-4 h-4 text-seur-blue" />
                </div>
                <div className="space-y-0.5">
                  <div className="text-[11px] font-bold">Log GSheets</div>
                  <div className="text-[10px] opacity-60">Registro histórico de incidencias.</div>
                </div>
              </li>
            </ul>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-seur-border px-8 py-3 flex justify-between items-center text-[10px] text-seur-text-muted font-bold uppercase tracking-wider">
        <div>Propiedad de SEUR Logística - Departamento de Automatización</div>
        <div className="flex gap-6">
          <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-green-500" /> Sistema Live</span>
          <span className="opacity-50 tracking-normal font-medium">Uso interno confidencial</span>
        </div>
      </footer>
    </div>
  );
}
