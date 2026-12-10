import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const source = fs.readFileSync(new URL('../js/exam.js', import.meta.url), 'utf8');
const context = {
  osState: { examActions: [], extraHeavyApps: [], budgetTotal: 0, budgetSpent: 0, examStartTime: new Date() },
  rt: (_key, fallback) => fallback,
  rtf: (_key, _vars, fallback) => fallback,
  appCatalog: {},
  scenarioConfigs: {},
  document: { getElementById: () => null },
  console,
  Date,
  Math,
  JSON,
  setInterval,
  clearInterval,
  setTimeout,
  clearTimeout
};
vm.createContext(context);
vm.runInContext(source, context);

const baseStart = {
  health: '60%', ram: 1536, ramUsed: 500, cpu: 35, temp: 50, frag: 10,
  free: 20, boot: 40, cool: 90, pf: 0, net: true, malware: false,
  heavyStartup: false, conflict: false, junk: 20, diskType: 'HDD',
  swapping: false, throttle: false
};
const baseEnd = { ...baseStart, health: '70%' };

// 1. Page Faults no debe evaluarse ni regalar puntos en escenarios sin presión de memoria.
context.osState.examActions = [];
let result = context.evaluateExamCriteria(baseStart, baseEnd);
assert.equal(result.criteria.some(c => c.name === 'Page Faults controlados'), false);

// 2. Un ipconfig antes de reparar la red cuenta como diagnóstico previo.
context.osState.examActions = [
  { type: 'cmd_exec', cmd: 'ipconfig', via: 'cmd' },
  { type: 'network_fix', via: 'cmd' }
];
result = context.evaluateExamCriteria({ ...baseStart, net: false }, { ...baseEnd, net: true });
const before = result.criteria.find(c => c.name === 'Diagnóstico antes de intervenir');
assert.ok(before && before.ok, 'ipconfig previo a network_fix debe contar como diagnóstico');

// 3. Un snapshot tomado antes de reparar no acredita verificación posterior.
context.osState.examActions = [
  { type: 'snapshot' },
  { type: 'network_fix' }
];
result = context.evaluateExamCriteria({ ...baseStart, net: false }, { ...baseEnd, net: true });
const verifyBefore = result.criteria.find(c => c.name === 'Verificación posterior a la reparación');
assert.ok(verifyBefore && !verifyBefore.ok);

// 4. Un snapshot posterior a la reparación sí acredita verificación.
context.osState.examActions = [
  { type: 'network_fix' },
  { type: 'snapshot' }
];
result = context.evaluateExamCriteria({ ...baseStart, net: false }, { ...baseEnd, net: true });
const verifyAfter = result.criteria.find(c => c.name === 'Verificación posterior a la reparación');
assert.ok(verifyAfter && verifyAfter.ok);

// 5. En el escenario de conflicto, deshabilitar la aplicación conflictiva
// debe resolver el objetivo aunque el tiempo de arranque no cambie.
context.osState.examActions = [{ type: 'msconfig_toggle', id: 'startup-conflict', enabled: false }];
result = context.evaluateExamCriteria(
  { ...baseStart, conflict: true, boot: 45 },
  { ...baseEnd, conflict: false, boot: 45 }
);
const conflictCriterion = result.criteria.find(c => c.name === 'Inicio optimizado / conflicto resuelto');
assert.ok(conflictCriterion && conflictCriterion.ok);

// 6. La migración opcional a SSD no cambia el máximo de puntos ni penaliza quedarse en HDD.
context.osState.examActions = [];
const diskStart = { ...baseStart, frag: 60, diskType: 'HDD' };
const diskEndHdd = { ...baseEnd, frag: 8, diskType: 'HDD' };
const diskEndSsd = { ...baseEnd, frag: 5, diskType: 'SSD' };
const hddResult = context.evaluateExamCriteria(diskStart, diskEndHdd);
const ssdResult = context.evaluateExamCriteria(diskStart, diskEndSsd);
assert.equal(hddResult.maxPoints, ssdResult.maxPoints);
assert.equal(hddResult.criteria.find(c => c.name === 'Migración a SSD (opcional)').optional, true);

// 7. El escenario 2 debe iniciar con swap inducido para representar Thrashing.
const stateSource = fs.readFileSync(new URL('../js/state.js', import.meta.url), 'utf8') + '\nglobalThis.__scenarioConfigs = scenarioConfigs;';
const stateContext = { console, Math, Date, JSON };
vm.createContext(stateContext);
vm.runInContext(stateSource, stateContext);
assert.equal(stateContext.__scenarioConfigs[2].injectedSwapMB, 450);
const simulationSource = fs.readFileSync(new URL('../js/simulation.js', import.meta.url), 'utf8');
assert.match(simulationSource, /osState\.injectedSwapMB = config\.injectedSwapMB \|\| 0/);

console.log('Exam logic: 7 OK / 0 fallidos');
