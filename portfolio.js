(() => {
  /* ── Menú móvil ──────────────────────────────────────────────── */
  const menuButton = document.querySelector('.nav-toggle');
  const siteNav = document.getElementById('site-nav');

  if (menuButton && siteNav) {
    const mobileLayout = window.matchMedia('(max-width: 48rem)');
    const masthead = menuButton.closest('.masthead');

    function setMenuOpen(open) {
      menuButton.setAttribute('aria-expanded', String(open));
    }

    masthead.classList.add('has-menu-toggle');
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!open);
    });

    siteNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMenuOpen(false);
    });

    masthead.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileLayout.matches && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuButton.focus();
      }
    });

    mobileLayout.addEventListener('change', () => setMenuOpen(false));
  }

  /* ── Catálogo de los 11 proyectos para el modal ──────────────── */
  const PROJECTS = {
    'control-pagos': {
      category: 'Automatización y BI',
      toneClass: 'tone-automatizacion',
      context: 'Caso real anonimizado',
      title: 'Control de pagos automatizado',
      subtitle: 'Cruce automático entre registros de pago y reportes de respaldo en Power BI.',
      problem: 'Antes de aprobar pagos, verificaba a mano beneficiario, fecha, comprobante, moneda e importe entre varios archivos.',
      solution: 'Armé un tablero en Power BI con Power Query y DAX que unifica las fuentes, aplica las mismas reglas y agrupa diferencias o posibles duplicados.',
      flow: [
        { title: 'Preparar registros', detail: 'Importar pagos y respaldos en una estructura común.' },
        { title: 'Aplicar reglas de cruce', detail: 'Comparar beneficiario, fecha, comprobante, moneda e importe.' },
        { title: 'Revisar excepciones', detail: 'Investigar desvíos o duplicados antes de aprobar.' }
      ],
      note: '<strong>Dato del caso:</strong> redujo en ~60% el tiempo de revisión visual previa al pago; el criterio de aprobación sigue en manos del revisor.',
      stack: ['Power BI', 'Power Query', 'DAX', 'Excel'],
      detailUrl: 'pages/Proyecto1.html'
    },
    'agente-conciliacion': {
      category: 'IA y Agentes',
      toneClass: 'tone-ia',
      context: 'Caso real anonimizado',
      title: 'Agente de conciliación de facturas',
      subtitle: 'Agente conversacional que coordina reportes y cruces automáticos.',
      problem: 'Conciliar facturas requería preparar reportes de distintas fuentes y seguir excepciones entre archivos dispersos.',
      solution: 'Diseñé un agente en Copilot Studio que dispara flujos en Power Automate y Office Scripts para comparar campos y registrar resultados en SharePoint y Power BI.',
      flow: [
        { title: 'Pedir la tarea por chat', detail: 'Elegir preparación de reporte o control de conciliación.' },
        { title: 'Correr el flujo', detail: 'Power Automate y Office Scripts preparan datos y comparan.' },
        { title: 'Registrar el resultado', detail: 'Guardar coincidencias y desvíos en SharePoint y Power BI.' },
        { title: 'Decisión humana', detail: 'El responsable revisa las excepciones y aprueba el pago.' }
      ],
      note: '<strong>Flujo unificado:</strong> aplica siempre las mismas reglas entre corridas y concentra los desvíos en un solo lugar.',
      stack: ['Copilot Studio', 'Power Automate', 'Office Scripts', 'SharePoint', 'Power BI'],
      detailUrl: 'pages/agente-conciliacion-facturas-detalle.html'
    },
    'validacion-vba': {
      category: 'Automatización y BI',
      toneClass: 'tone-automatizacion',
      context: 'Caso real anonimizado',
      title: 'Validación contable con VBA',
      subtitle: 'Macros en Excel que limpian reportes y aplican controles contables repetibles.',
      problem: 'Cada cierre exigía preparar y cruzar a mano varios reportes contables desde cero.',
      solution: 'Programé macros en VBA para estandarizar las planillas de entrada y correr las mismas reglas de validación en segundos.',
      flow: [
        { title: 'Cargar y limpiar reportes', detail: 'Ordenar columnas y formatos de origen.' },
        { title: 'Ejecutar macros', detail: 'Aplicar reglas de validación contable de forma uniforme.' },
        { title: 'Revisar diferencias', detail: 'Listar únicamente los casos observados para analizar.' }
      ],
      note: '<strong>Resultado:</strong> evita pasos manuales repetitivos y mantiene el mismo criterio en cada cierre.',
      stack: ['Excel', 'VBA'],
      detailUrl: 'pages/Proyecto3.html'
    },
    'kpis-operaciones': {
      category: 'Automatización y BI',
      toneClass: 'tone-data',
      context: 'Tablero BI',
      title: 'KPIs de operaciones',
      subtitle: 'Tablero en Power BI para seguir indicadores de recepción de facturas.',
      problem: 'Los equipos necesitaban una vista única para consultar métricas de ingreso y filtrar por etapa del proceso.',
      solution: 'Construí un modelo en Power BI con datos de Excel, Power Query y medidas DAX con filtros dinámicos y alertas visuales.',
      flow: [
        { title: 'Elegir alcance', detail: 'Filtrar registros por período o tramo del proceso.' },
        { title: 'Leer indicadores', detail: 'Consultar los KPIs principales en una sola pantalla.' },
        { title: 'Explorar desvíos', detail: 'Usar alertas visuales para ir directo a los casos a revisar.' }
      ],
      note: '<strong>Resultado:</strong> agrupa métricas operativas sin necesidad de manipular planillas manualmente.',
      stack: ['Power BI', 'Power Query', 'DAX', 'Excel'],
      detailUrl: 'pages/Proyecto2.html'
    },
    'tablero-facturas': {
      category: 'Automatización y BI',
      toneClass: 'tone-data',
      context: 'Caso real anonimizado',
      title: 'Tablero de control de facturas',
      subtitle: 'Control cruzado en Power BI para validar facturas de proveedores entre dos fuentes.',
      problem: 'Las facturas cargadas en dos sistemas debían revisarse antes del pago para evitar faltantes o diferencias de monto.',
      solution: 'Modelé ambas fuentes en Power BI con medidas DAX que comparan proveedor, comprobante, moneda e importe.',
      flow: [
        { title: 'Vincular dos fuentes', detail: 'Cruzar registros equivalentes entre sistemas.' },
        { title: 'Validar campos clave', detail: 'Comprobar proveedor, número, moneda e importe.' },
        { title: 'Ver estado', detail: 'Separar coincidencias de desvíos y enlazar al registro válido.' }
      ],
      note: '<strong>Resultado:</strong> agiliza la verificación previa al pago y da acceso directo al comprobante correcto.',
      stack: ['Power BI', 'DAX', 'Modelado de datos'],
      detailUrl: 'pages/Proyecto5.html'
    },
    'auditor-ia': {
      category: 'IA y Agentes',
      toneClass: 'tone-ia',
      context: 'Demo interactiva',
      title: 'Auditor de facturas con IA',
      subtitle: 'Extrae datos desde texto libre de facturas y valida reglas contables en pantalla.',
      problem: 'Controlar formatos fiscales, sumas y duplicados cuando una factura viene en texto libre lleva tiempo extra.',
      solution: 'App en React que extrae campos con el proveedor de IA elegido y ejecuta controles en JavaScript sobre CUIT, subtotales y duplicados.',
      flow: [
        { title: 'Pegar texto de factura', detail: 'Usar un ejemplo sintético en la interfaz en español.' },
        { title: 'Extraer y validar', detail: 'La IA estructura campos y JavaScript verifica totales y formato.' },
        { title: 'Revisar alertas', detail: 'Inspeccionar cada regla validada junto al texto original.' }
      ],
      note: '<strong>Enfoque:</strong> combina extracción con IA y reglas determinísticas en código.',
      stack: ['React', 'JavaScript', 'APIs de IA Generativa'],
      detailUrl: 'pages/auditor-facturas-detalle.html',
      demoUrl: 'pages/auditor-facturas.html',
      demoLabel: 'Probar demo',
      demoNote: 'Funciona en español con tu propia clave API (Claude, Gemini o Groq). Usá ejemplos sintéticos o públicos.'
    },
    'explorador-ia': {
      category: 'IA y Agentes',
      toneClass: 'tone-ia',
      context: 'Demo interactiva',
      title: 'Explorador de datos con IA',
      subtitle: 'Consultas en español sobre archivos CSV o Excel con gráficos automáticos.',
      problem: 'Responder una duda puntual sobre una planilla suele exigir fórmulas, tablas dinámicas o scripts.',
      solution: 'App en React que lee CSV o Excel en el navegador, envía la consulta en español a la IA elegida y renderiza gráficos con Chart.js.',
      flow: [
        { title: 'Cargar archivo', detail: 'Subir un CSV o Excel de ejemplo con Papa Parse y SheetJS.' },
        { title: 'Preguntar en español', detail: 'Escribir consultas en lenguaje natural sobre los datos.' },
        { title: 'Leer o graficar', detail: 'Ver la respuesta y el gráfico de barras, líneas o torta.' }
      ],
      note: '<strong>Enfoque:</strong> primera exploración visual y conversacional directo en el navegador.',
      stack: ['React', 'Chart.js', 'Papa Parse', 'SheetJS', 'APIs de IA'],
      detailUrl: 'pages/explorador-datos-detalle.html',
      demoUrl: 'pages/explorador-datos.html',
      demoLabel: 'Probar demo',
      demoNote: 'Funciona en español con tu propia clave API. Recomendado usar archivos sintéticos o públicos.'
    },
    'generador-reportes': {
      category: 'IA y Agentes',
      toneClass: 'tone-ia',
      context: 'Demo interactiva',
      title: 'Generador de reportes ejecutivos',
      subtitle: 'Transforma notas y cifras sueltas en un borrador ejecutivo estructurado.',
      problem: 'Pasar apuntes dispersos y números crudos a un informe claro para gerencia consume tiempo de redacción.',
      solution: 'App en React donde elegís tipo de informe, tono y audiencia; la IA ordena el texto en hallazgos, riesgos y próximos pasos.',
      flow: [
        { title: 'Pegar notas o cifras', detail: 'Ingresar apuntes preliminares o tablas de ejemplo.' },
        { title: 'Definir enfoque', detail: 'Elegir tipo de reporte, tono y audiencia.' },
        { title: 'Copiar borrador', detail: 'Revisar el resumen estructurado en texto plano y editar.' }
      ],
      note: '<strong>Enfoque:</strong> acelera el primer borrador manteniendo siempre la edición humana.',
      stack: ['React', 'JavaScript', 'APIs de IA Generativa'],
      detailUrl: 'pages/generador-reportes-detalle.html',
      demoUrl: 'pages/generador-reportes.html',
      demoLabel: 'Probar demo',
      demoNote: 'Funciona en español con tu propia clave API. No envíes información confidencial.'
    },
    'analisis-ventas': {
      category: 'Automatización y BI',
      toneClass: 'tone-data',
      context: 'Proyecto con datos ficticios',
      title: 'Análisis de ventas con Python',
      subtitle: 'Exploración de ventas por producto, mes y región con pandas y Seaborn.',
      problem: 'Las exportaciones crudas dificultan ver rápido qué productos lideran, cómo cambian por temporada y qué regiones rinden mejor.',
      solution: 'Procesamiento de CSV con pandas y gráficos comparativos en Matplotlib y Seaborn para detectar patrones.',
      flow: [
        { title: 'Limpiar datos CSV', detail: 'Ordenar registros por producto, fecha y región.' },
        { title: 'Agrupar métricas', detail: 'Calcular totales, promedios y variaciones mensuales.' },
        { title: 'Visualizar hallazgos', detail: 'Generar gráficos de tendencia y comparación regional.' }
      ],
      note: '<strong>Resultado:</strong> flujo reproducible en Python para pasar de datos crudos a conclusiones visuales.',
      stack: ['Python', 'pandas', 'Matplotlib', 'Seaborn'],
      detailUrl: 'pages/Proyecto4.html'
    },
    'api-traduccion': {
      category: 'Apps y Demos',
      toneClass: 'tone-apps',
      context: 'Aplicación local',
      title: 'API de traducción',
      subtitle: 'Interfaz web ligera en Flask para traducir textos entre idiomas en Python.',
      problem: 'Explorar cómo ofrecer traducción automática desde un formulario web simple sin infraestructura pesada.',
      solution: 'App en Flask que recibe texto e idiomas, delega la traducción a googletrans y muestra el resultado en pantalla.',
      flow: [
        { title: 'Ingresar texto', detail: 'Escribir el contenido y elegir idioma de origen y destino.' },
        { title: 'Procesar en Flask', detail: 'El servidor Python envía la solicitud a la librería.' },
        { title: 'Mostrar resultado', detail: 'Devolver el texto traducido en la interfaz web.' }
      ],
      note: '<strong>Resultado:</strong> app local funcional como práctica de backend ligero e integración de APIs.',
      stack: ['Python', 'Flask', 'googletrans', 'HTML', 'CSS'],
      detailUrl: 'pages/Proyecto6.html',
      repoUrl: 'https://github.com/Esteban2507',
      repoLabel: 'Ver en GitHub'
    },
    'spendly': {
      category: 'Apps y Demos',
      toneClass: 'tone-apps',
      context: 'PWA instalable',
      title: 'Spendly',
      subtitle: 'App de finanzas personales sin servidor: presupuestos, OCR de tickets y gastos fijos.',
      problem: 'Controlar gastos suele obligar a usar planillas rígidas o subir datos financieros privados a servidores externos.',
      solution: 'PWA en JavaScript puro (ES modules, sin build step) con presupuestos, lectura OCR de tickets (PDF.js y Tesseract.js), detección de recurrentes y guardado en IndexedDB.',
      flow: [
        { title: 'Escanear o cargar gasto', detail: 'Subir PDF/imagen con OCR o registrar manualmente.' },
        { title: 'Extraer campos clave', detail: 'Heurísticas detectan fecha, monto y comercio.' },
        { title: 'Guardar en el dispositivo', detail: 'Almacenar en IndexedDB y exportar a CSV o JSON.' }
      ],
      note: '<strong>Detalles técnicos:</strong> instalable en móvil o PC sin backend, con 12 pruebas unitarias y protección CSV contra inyección de fórmulas.',
      stack: ['JavaScript (ES modules)', 'PWA', 'IndexedDB', 'PDF.js', 'Tesseract.js'],
      detailUrl: 'pages/spendly-detalle.html',
      repoUrl: 'https://github.com/Esteban2507/spendly',
      repoLabel: 'Ver en GitHub'
    }
  };

  /* ── Filtros rápidos por categoría ───────────────────────────── */
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const statusEl = document.getElementById('projects-status');
  const totalCount = projectCards.length;

  function applyFilter(filterKey) {
    let visibleCount = 0;

    projectCards.forEach((card) => {
      const categories = (card.dataset.categories || '').split(/\s+/).filter(Boolean);
      const matches = filterKey === 'all' || categories.includes(filterKey);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    filterButtons.forEach((btn) => {
      const isSelected = btn.dataset.filter === filterKey;
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    if (statusEl) {
      statusEl.textContent = filterKey === 'all'
        ? `${visibleCount} proyectos`
        : `${visibleCount} de ${totalCount} proyectos`;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.filter || 'all');
    });
  });

  /* ── Modal de detalle y flujo del proyecto ───────────────────── */
  const modal = document.getElementById('project-modal');
  if (!modal) return;

  const modalTag = document.getElementById('modal-tag');
  const modalContext = document.getElementById('modal-context');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalProblem = document.getElementById('modal-problem');
  const modalSolution = document.getElementById('modal-solution');
  const modalFlow = document.getElementById('modal-flow');
  const modalNote = document.getElementById('modal-note');
  const modalStack = document.getElementById('modal-stack');
  const modalDemoNote = document.getElementById('modal-demo-note');
  const modalPrimaryAction = document.getElementById('modal-primary-action');
  const modalDetailLink = document.getElementById('modal-detail-link');
  const modalCloseButtons = modal.querySelectorAll('[data-close-modal]');

  let lastTrigger = null;

  function openProjectModal(projectId, triggerEl) {
    const project = PROJECTS[projectId];
    if (!project) return;

    lastTrigger = triggerEl || document.activeElement;

    modalTag.textContent = project.category;
    modalTag.className = `project-tag ${project.toneClass}`;
    modalContext.textContent = project.context;
    modalTitle.textContent = project.title;
    modalSubtitle.textContent = project.subtitle;
    modalProblem.textContent = project.problem;
    modalSolution.textContent = project.solution;

    const flowFragment = document.createDocumentFragment();
    project.flow.forEach((step) => {
      const li = document.createElement('li');
      const wrap = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = step.title;
      const span = document.createElement('span');
      span.textContent = step.detail;
      wrap.append(strong, span);
      li.append(wrap);
      flowFragment.append(li);
    });
    modalFlow.replaceChildren(flowFragment);

    if (project.note) {
      modalNote.innerHTML = project.note;
      modalNote.hidden = false;
    } else {
      modalNote.hidden = true;
    }

    const stackFragment = document.createDocumentFragment();
    project.stack.forEach((tech) => {
      const li = document.createElement('li');
      li.textContent = tech;
      stackFragment.append(li);
    });
    modalStack.replaceChildren(stackFragment);

    if (project.demoNote) {
      modalDemoNote.textContent = project.demoNote;
      modalDemoNote.hidden = false;
    } else {
      modalDemoNote.hidden = true;
    }

    if (project.demoUrl) {
      modalPrimaryAction.href = project.demoUrl;
      modalPrimaryAction.textContent = `${project.demoLabel} →`;
      modalPrimaryAction.removeAttribute('target');
      modalPrimaryAction.removeAttribute('rel');
      modalPrimaryAction.hidden = false;
    } else if (project.repoUrl) {
      modalPrimaryAction.href = project.repoUrl;
      modalPrimaryAction.textContent = `${project.repoLabel} ↗`;
      modalPrimaryAction.setAttribute('target', '_blank');
      modalPrimaryAction.setAttribute('rel', 'noopener noreferrer');
      modalPrimaryAction.hidden = false;
    } else {
      modalPrimaryAction.hidden = true;
    }

    modalDetailLink.href = project.detailUrl;
    modal.showModal();
  }

  function closeProjectModal() {
    if (modal.open) modal.close();
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-project]');
    if (!trigger) return;
    openProjectModal(trigger.dataset.project, trigger);
  });

  modalCloseButtons.forEach((btn) => {
    btn.addEventListener('click', closeProjectModal);
  });

  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeProjectModal();
  });

  modal.addEventListener('close', () => {
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  });
})();
