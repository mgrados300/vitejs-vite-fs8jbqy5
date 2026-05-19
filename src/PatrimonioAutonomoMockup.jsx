import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Bell,
  BookOpen,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  ClipboardCheck,
  Database,
  FileBarChart,
  FileCheck2,
  FileText,
  Gauge,
  LayoutDashboard,
  Link2,
  LockKeyhole,
  PieChart,
  RefreshCw,
  Search,
  ShieldCheck,
  Users,
  WalletCards,
  Download,
  Upload,
  Landmark,
  ReceiptText,
  TableProperties,
  GitCompareArrows,
  ListChecks,
  FileSpreadsheet,
  Calculator,
  FileSignature,
  ShieldAlert,
  TrendingUp,
  Scale,
  Banknote,
  Coins,
  BriefcaseBusiness,
  Clock3,
  Layers3,
  FileLock2,
  Ban,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart as RePieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const money = (value) =>
  new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
    maximumFractionDigits: 0,
  }).format(value);

const months = [
  {
    mes: 'Ene',
    aportes: 84200,
    abonos: 121000,
    siniestros: 12500,
    reservas: 268000,
    diferidos: 212000,
    provision: 705000,
  },
  {
    mes: 'Feb',
    aportes: 90300,
    abonos: 112000,
    siniestros: 18200,
    reservas: 284000,
    diferidos: 225000,
    provision: 725000,
  },
  {
    mes: 'Mar',
    aportes: 87350,
    abonos: 98000,
    siniestros: 9600,
    reservas: 302000,
    diferidos: 231000,
    provision: 751000,
  },
  {
    mes: 'Abr',
    aportes: 94800,
    abonos: 138000,
    siniestros: 22000,
    reservas: 318000,
    diferidos: 243000,
    provision: 790000,
  },
  {
    mes: 'May',
    aportes: 98200,
    abonos: 126500,
    siniestros: 13600,
    reservas: 331000,
    diferidos: 252000,
    provision: 824000,
  },
  {
    mes: 'Jun',
    aportes: 104500,
    abonos: 156700,
    siniestros: 17100,
    reservas: 348000,
    diferidos: 268000,
    provision: 860000,
  },
];

const pieData = [
  {
    name: 'Cuenta corriente',
    value: 365000,
    desc: 'Liquidez operativa inmediata',
  },
  {
    name: 'Cuenta de ahorros',
    value: 210000,
    desc: 'Reserva líquida disponible',
  },
  {
    name: 'Depósito a plazo',
    value: 440000,
    desc: 'Inversión permitida de bajo riesgo',
  },
];

const totalActivo = pieData.reduce((acc, item) => acc + item.value, 0);

const renderPieLabel = ({
  cx,
  cy,
  midAngle,
  outerRadius,
  percent,
  value,
  name,
}) => {
  const RADIAN = Math.PI / 180;
  const radius = outerRadius + 24;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="#0f172a"
      textAnchor={x > cx ? 'start' : 'end'}
      dominantBaseline="central"
      style={{ fontSize: '11px', fontWeight: 800 }}
    >
      {`${money(value)} · ${(percent * 100).toFixed(1)}%`}
    </text>
  );
};

const CustomEvolutionTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-lg">
      <p className="mb-2 text-sm font-bold text-slate-950">{label} 2026</p>
      <div className="space-y-1.5">
        {payload.map((entry, idx) => (
          <div
            key={idx}
            className="flex min-w-[230px] items-center justify-between gap-4 text-xs"
          >
            <span className="font-semibold text-slate-600">{entry.name}</span>
            <span className="font-bold text-slate-950">
              {money(entry.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const menu = [
  { key: 'dashboard', label: 'Panel Ejecutivo', icon: LayoutDashboard },
  { key: 'erp', label: 'Integración ERP', icon: Database },
  { key: 'operativo', label: 'Operación PA', icon: ShieldCheck },
  { key: 'contable', label: 'Contabilidad', icon: BookOpen },
  { key: 'reportes', label: 'Reportes SBS', icon: FileBarChart },
];

const kpis = [
  {
    title: 'Fondo disponible',
    value: money(1015000),
    delta: '+8.4% vs mes anterior',
    icon: WalletCards,
    tone: 'emerald',
  },
  {
    title: 'Abonos bancarios',
    value: money(156700),
    delta: '42 depósitos del periodo',
    icon: Landmark,
    tone: 'blue',
  },
  {
    title: 'Ingresos diferidos',
    value: money(268000),
    delta: 'Por devengar según vigencia',
    icon: Clock3,
    tone: 'amber',
  },
  {
    title: 'Suficiencia técnica',
    value: '118%',
    delta: 'Sobre fondo de solvencia',
    icon: Gauge,
    tone: 'violet',
  },
];

const alerts = [
  {
    title: 'Cierre contable de junio pendiente',
    desc: 'Faltan 2 conciliaciones bancarias por validar.',
    level: 'Alta',
  },
  {
    title: 'Depósito sin identificación de crédito',
    desc: 'Abono de S/ 2,450 requiere vincular socio, préstamo o aporte.',
    level: 'Alta',
  },
  {
    title: 'Devengamiento pendiente',
    desc: 'Falta ejecutar reconocimiento mensual de ingresos diferidos.',
    level: 'Media',
  },
  {
    title: 'Siniestro con expediente incompleto',
    desc: 'Caso PA-2026-041 requiere certificado actualizado.',
    level: 'Media',
  },
];

const ledgerRows = [
  {
    fecha: '30/06/2026',
    glosa: 'Cobro de aporte de riesgo junio',
    debe: '10101 Banco PA',
    haber: '23101 Ingresos diferidos',
    monto: 104500,
    estado: 'Cuadrado',
  },
  {
    fecha: '30/06/2026',
    glosa: 'Devengamiento mensual de aporte',
    debe: '23101 Ingresos diferidos',
    haber: '40101 Ingreso devengado',
    monto: 36200,
    estado: 'Cuadrado',
  },
  {
    fecha: '29/06/2026',
    glosa: 'Abono bancario identificado - lote AP-0626-044',
    debe: '10101 Banco PA',
    haber: '12101 Aportes por cobrar',
    monto: 15670,
    estado: 'Cuadrado',
  },
  {
    fecha: '28/06/2026',
    glosa: 'Incremento provisión fondo de solvencia',
    debe: '50401 Variación de provisión técnica',
    haber: '20302 Provisión fondo de solvencia',
    monto: 36000,
    estado: 'Cuadrado',
  },
  {
    fecha: '28/06/2026',
    glosa: 'Pago de siniestro aprobado PA-2026-039',
    debe: '50101 Siniestros directos',
    haber: '10101 Banco PA',
    monto: 8700,
    estado: 'Cuadrado',
  },
  {
    fecha: '27/06/2026',
    glosa: 'Intereses depósito a plazo',
    debe: '10201 Depósito a plazo',
    haber: '40201 Ingresos financieros',
    monto: 2150,
    estado: 'Cuadrado',
  },
];

const abonosRows = [
  {
    fecha: '30/06/2026',
    operacion: 'DEP-983401',
    origen: 'Transferencia socio',
    banco: 'BCP Cta. PA',
    socio: 'R. Salazar',
    prestamo: 'CR-450091',
    monto: 2450,
    estado: 'Por vincular',
  },
  {
    fecha: '29/06/2026',
    operacion: 'DEP-983122',
    origen: 'Lote cobranza ERP',
    banco: 'BCP Cta. PA',
    socio: 'Lote 0626-044',
    prestamo: '34 créditos',
    monto: 15670,
    estado: 'Contabilizado',
  },
  {
    fecha: '28/06/2026',
    operacion: 'DEP-982701',
    origen: 'Depósito ventanilla',
    banco: 'BBVA Ahorros PA',
    socio: 'M. Gutiérrez',
    prestamo: 'CR-448203',
    monto: 1380,
    estado: 'Conciliado',
  },
  {
    fecha: '27/06/2026',
    operacion: 'INT-0626',
    origen: 'Interés bancario',
    banco: 'Depósito a plazo',
    socio: '—',
    prestamo: '—',
    monto: 2150,
    estado: 'Contabilizado',
  },
];

const erpRows = [
  {
    fuente: 'Socios',
    registros: '18,420',
    ultimo: '18/05/2026 08:10',
    estado: 'OK',
  },
  {
    fuente: 'Créditos vigentes',
    registros: '12,860',
    ultimo: '18/05/2026 08:11',
    estado: 'OK',
  },
  {
    fuente: 'Cronogramas y vigencias',
    registros: '12,860',
    ultimo: '18/05/2026 08:12',
    estado: 'OK',
  },
  {
    fuente: 'Saldos insolutos',
    registros: '12,860',
    ultimo: '18/05/2026 08:13',
    estado: 'OK',
  },
  {
    fuente: 'Cobranzas / abonos',
    registros: '1,245',
    ultimo: '18/05/2026 08:15',
    estado: 'Con alertas',
  },
  {
    fuente: 'Histórico siniestral',
    registros: '6 años',
    ultimo: '18/05/2026 08:20',
    estado: 'OK',
  },
];

const certificatesRows = [
  {
    certificado: 'CERT-2026-08431',
    socio: 'R. Salazar',
    credito: 'CR-450091',
    saldo: 18500,
    vigencia: '36 meses',
    estado: 'Vigente',
  },
  {
    certificado: 'CERT-2026-08432',
    socio: 'M. Gutiérrez',
    credito: 'CR-448203',
    saldo: 9200,
    vigencia: '24 meses',
    estado: 'Vigente',
  },
  {
    certificado: 'CERT-2026-08433',
    socio: 'A. Huamán',
    credito: 'CR-451002',
    saldo: 31200,
    vigencia: '48 meses',
    estado: 'Revisar',
  },
];

const investmentsRows = [
  {
    fecha: '25/06/2026',
    instrumento: 'Depósito a plazo',
    entidad: 'BCP',
    monto: 250000,
    riesgo: 'Bajo',
    estado: 'Permitido',
  },
  {
    fecha: '20/06/2026',
    instrumento: 'Cuenta ahorro PA',
    entidad: 'BBVA',
    monto: 210000,
    riesgo: 'Bajo',
    estado: 'Permitido',
  },
  {
    fecha: '15/06/2026',
    instrumento: 'Fondo mutuo liquidez',
    entidad: 'Interbank',
    monto: 190000,
    riesgo: 'Bajo',
    estado: 'Permitido',
  },
  {
    fecha: '—',
    instrumento: 'Inmueble / préstamo COOPAC',
    entidad: '—',
    monto: 0,
    riesgo: 'No aplica',
    estado: 'Bloqueado',
  },
];

const operationalCards = [
  {
    title: 'Cartera cubierta',
    value: '12,860 créditos',
    desc: 'Saldo cubierto total: S/ 84.6 MM',
    icon: Users,
  },
  {
    title: 'Certificados vigentes',
    value: '12,430',
    desc: 'Cobertura trazable por socio y crédito',
    icon: FileSignature,
  },
  {
    title: 'Aportes generados',
    value: money(108900),
    desc: 'Aporte riesgo + aporte administrativo',
    icon: CircleDollarSign,
  },
  {
    title: 'Abonos / depósitos',
    value: money(156700),
    desc: 'Depósitos a cuenta PA con voucher y conciliación',
    icon: Landmark,
  },
  {
    title: 'Provisión solvencia',
    value: money(860000),
    desc: 'Pasivo técnico actualizado al cierre',
    icon: ShieldAlert,
  },
  {
    title: 'Siniestros activos',
    value: '9 casos',
    desc: '3 pagados, 2 aprobados, 4 en validación',
    icon: FileCheck2,
  },
];

const actuarialParams = [
  {
    parametro: 'Saldo asegurado promedio',
    valor: money(6580),
    uso: 'Base de exposición',
  },
  {
    parametro: 'Frecuencia esperada',
    valor: '0.38% anual',
    uso: 'Probabilidad de siniestro',
  },
  {
    parametro: 'Severidad esperada',
    valor: '100% saldo insoluto',
    uso: 'Monto indemnizable',
  },
  { parametro: 'Margen de seguridad', valor: '25%', uso: 'Desviación técnica' },
  {
    parametro: 'Gasto administrativo',
    valor: '20% del aporte',
    uso: 'Costo operativo PA',
  },
];

const deferredRows = [
  {
    periodo: 'Jun-2026',
    concepto: 'Aporte cobrado del mes',
    debe: 'Banco PA',
    haber: 'Ingresos diferidos',
    monto: 104500,
    estado: 'Registrado',
  },
  {
    periodo: 'Jun-2026',
    concepto: 'Ingreso devengado por riesgo expirado',
    debe: 'Ingresos diferidos',
    haber: 'Ingreso por aporte de riesgo',
    monto: 36200,
    estado: 'Devengado',
  },
  {
    periodo: 'Jun-2026',
    concepto: 'Saldo pendiente de devengar',
    debe: '—',
    haber: 'Ingresos diferidos',
    monto: 268000,
    estado: 'Pendiente',
  },
];

const provisionRows = [
  {
    periodo: 'Jun-2026',
    concepto: 'Fondo de solvencia requerido',
    monto: 860000,
    estado: 'Calculado',
  },
  {
    periodo: 'Jun-2026',
    concepto: 'Provisión registrada',
    monto: 860000,
    estado: 'Contabilizado',
  },
  {
    periodo: 'Jun-2026',
    concepto: 'Fondo disponible',
    monto: 1015000,
    estado: 'Suficiente',
  },
  {
    periodo: 'Jun-2026',
    concepto: 'Superávit técnico',
    monto: 155000,
    estado: 'OK',
  },
];

const reportes = [
  {
    nombre: 'Estado de Situacion Financiera del PA',
    archivo: '01_estado_situacion_financiera_pa.pdf',
  },
  {
    nombre: 'Estado de Resultados Tecnico-Financiero',
    archivo: '02_estado_resultados_tecnico_financiero.pdf',
  },
  {
    nombre: 'Flujo de Caja del Patrimonio Autonomo',
    archivo: '03_flujo_caja_patrimonio_autonomo.pdf',
  },
  {
    nombre: 'Reporte de Depositos / Abonos Realizados',
    archivo: '04_reporte_depositos_abonos_realizados.pdf',
  },
  {
    nombre: 'Conciliacion Bancaria del Patrimonio Autonomo',
    archivo: '05_conciliacion_bancaria_pa.pdf',
  },
  {
    nombre: 'Reporte de Fondo Minimo y Solvencia',
    archivo: '06_fondo_minimo_y_solvencia.pdf',
  },
  {
    nombre: 'Movimiento de Provisiones Tecnicas',
    archivo: '07_movimiento_provisiones_tecnicas.pdf',
  },
  {
    nombre: 'Reporte de Ingresos Diferidos y Devengados',
    archivo: '08_ingresos_diferidos_devengados.pdf',
  },
  {
    nombre: 'Reporte de Certificados de Cobertura',
    archivo: '09_certificados_cobertura.pdf',
  },
  {
    nombre: 'Reporte de Inversiones Permitidas',
    archivo: '10_inversiones_permitidas.pdf',
  },
  {
    nombre: 'Anexo de Aportes, Siniestros y Reservas',
    archivo: '11_anexo_aportes_siniestros_reservas.pdf',
  },
  {
    nombre: 'Mapeo SBS Rubros 87 y 88',
    archivo: '12_mapeo_sbs_rubros_87_88.pdf',
  },
];

function ToneBadge({ children, tone = 'slate' }) {
  const map = {
    emerald: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    blue: 'bg-blue-50 text-blue-700 ring-blue-200',
    amber: 'bg-amber-50 text-amber-700 ring-amber-200',
    violet: 'bg-violet-50 text-violet-700 ring-violet-200',
    rose: 'bg-rose-50 text-rose-700 ring-rose-200',
    slate: 'bg-slate-50 text-slate-700 ring-slate-200',
  };
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${map[tone]}`}
    >
      {children}
    </span>
  );
}

function MetricCard({ item }) {
  const Icon = item.icon;
  return (
    <Card className="rounded-2xl border-slate-200 bg-white/90 shadow-sm">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-slate-500">{item.title}</p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
              {item.value}
            </p>
            <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-emerald-700">
              <ArrowUpRight className="h-3.5 w-3.5" />
              {item.delta}
            </div>
          </div>
          <div className="rounded-2xl bg-slate-950 p-3 text-white shadow-sm">
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function SectionTitle({ icon: Icon, title, subtitle, action }) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div className="flex items-start gap-3">
        <div className="rounded-2xl bg-slate-950 p-3 text-white shadow-sm">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-950">
            {title}
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-500">{subtitle}</p>
        </div>
      </div>
      {action}
    </div>
  );
}

function SimpleTable({ columns, rows }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            {columns.map((c) => (
              <th
                key={c.key}
                className={`px-4 py-3 ${c.right ? 'text-right' : ''}`}
              >
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {rows.map((row, i) => (
            <tr key={i} className="align-top">
              {columns.map((c) => (
                <td
                  key={c.key}
                  className={`px-4 py-4 ${
                    c.right ? 'text-right font-bold' : 'text-slate-700'
                  }`}
                >
                  {c.money ? (
                    money(row[c.key])
                  ) : c.badge ? (
                    <ToneBadge
                      tone={
                        row[c.key] === 'OK' ||
                        row[c.key] === 'Permitido' ||
                        row[c.key] === 'Contabilizado' ||
                        row[c.key] === 'Conciliado' ||
                        row[c.key] === 'Cuadrado' ||
                        row[c.key] === 'Vigente' ||
                        row[c.key] === 'Suficiente' ||
                        row[c.key] === 'Devengado' ||
                        row[c.key] === 'Calculado'
                          ? 'emerald'
                          : row[c.key] === 'Por vincular' ||
                            row[c.key] === 'Con alertas' ||
                            row[c.key] === 'Revisar' ||
                            row[c.key] === 'Pendiente'
                          ? 'amber'
                          : row[c.key] === 'Bloqueado'
                          ? 'rose'
                          : 'blue'
                      }
                    >
                      {row[c.key]}
                    </ToneBadge>
                  ) : (
                    row[c.key]
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DashboardView() {
  return (
    <div className="space-y-6">
      <Card className="rounded-3xl border-slate-200 bg-slate-950 text-white shadow-sm">
        <CardContent className="p-5 md:p-6">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex items-start gap-4">
              <div className="rounded-2xl bg-emerald-400/15 p-3 text-emerald-300">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <ToneBadge tone="emerald">VERSIÓN 2 SBS</ToneBadge>
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Prototipo actualizado
                  </span>
                </div>
                <h2 className="mt-3 text-2xl font-bold tracking-tight">
                  Módulos agregados: Certificados, Motor Actuarial, Inversiones,
                  Diferidos y Provisión de Solvencia
                </h2>
                <p className="mt-2 max-w-4xl text-sm leading-6 text-slate-300">
                  Esta versión ya no trata el aporte como ingreso inmediato:
                  registra ingresos diferidos, devengamiento mensual y provisión
                  técnica del fondo de solvencia.
                </p>
              </div>
            </div>
            <div className="grid gap-2 sm:grid-cols-2 xl:w-[520px]">
              {[
                'Certificados de cobertura',
                'Motor técnico actuarial',
                'Ingresos diferidos',
                'Provisión fondo solvencia',
              ].map((x) => (
                <div
                  key={x}
                  className="rounded-2xl bg-white/8 px-4 py-3 text-sm font-semibold text-slate-100"
                >
                  <CheckCircle2 className="mr-2 inline h-4 w-4 text-emerald-300" />
                  {x}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-4"
      >
        {kpis.map((item) => (
          <MetricCard key={item.title} item={item} />
        ))}
      </motion.div>
      <div className="grid gap-6 xl:grid-cols-[1.45fr_0.85fr]">
        <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
          <CardContent className="p-5 md:p-6">
            <SectionTitle
              icon={BarChart3}
              title="Evolución técnica, financiera y contable"
              subtitle="Barras para flujos mensuales y líneas para saldos técnicos/contables: aportes, abonos, siniestros, reservas, ingresos diferidos y provisión de solvencia."
              action={
                <ToneBadge tone="emerald">Junio 2026 en pre-cierre</ToneBadge>
              }
            />

            <div className="mt-5 grid gap-4 md:grid-cols-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Aportes junio
                </p>
                <p className="mt-2 text-xl font-bold text-slate-950">
                  {money(104500)}
                </p>
                <p className="text-xs font-semibold text-emerald-700">
                  +6.4% vs mayo
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Abonos junio
                </p>
                <p className="mt-2 text-xl font-bold text-slate-950">
                  {money(156700)}
                </p>
                <p className="text-xs font-semibold text-emerald-700">
                  42 depósitos conciliables
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Provisión solvencia
                </p>
                <p className="mt-2 text-xl font-bold text-slate-950">
                  {money(860000)}
                </p>
                <p className="text-xs font-semibold text-amber-700">
                  Pasivo técnico vigente
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Ingresos diferidos
                </p>
                <p className="mt-2 text-xl font-bold text-slate-950">
                  {money(268000)}
                </p>
                <p className="text-xs font-semibold text-blue-700">
                  Pendiente de devengo
                </p>
              </div>
            </div>

            <div className="mt-6 h-[390px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={months}
                  margin={{ top: 10, right: 24, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="mes" tickLine={false} axisLine={false} />
                  <YAxis
                    yAxisId="left"
                    tickFormatter={(v) => `${v / 1000}k`}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    tickFormatter={(v) => `${v / 1000}k`}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip content={<CustomEvolutionTooltip />} />
                  <Legend verticalAlign="top" height={36} />

                  <Bar
                    yAxisId="left"
                    dataKey="aportes"
                    name="Aportes"
                    fill="#0f172a"
                    radius={[8, 8, 0, 0]}
                  />
                  <Bar
                    yAxisId="left"
                    dataKey="abonos"
                    name="Abonos"
                    fill="#475569"
                    radius={[8, 8, 0, 0]}
                  />
                  <Bar
                    yAxisId="left"
                    dataKey="siniestros"
                    name="Siniestros"
                    fill="#cbd5e1"
                    radius={[8, 8, 0, 0]}
                  />

                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="reservas"
                    name="Reservas"
                    stroke="#16a34a"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="diferidos"
                    name="Ingresos diferidos"
                    stroke="#d97706"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="provision"
                    name="Provisión solvencia"
                    stroke="#7c3aed"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 p-4">
                <p className="text-sm font-bold text-slate-950">
                  Lectura técnica
                </p>
                <p className="mt-2 text-xs leading-5 text-slate-500">
                  Los aportes y abonos crecen en junio, permitiendo sostener la
                  operatividad del fondo frente a siniestros del periodo.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-4">
                <p className="text-sm font-bold text-slate-950">
                  Lectura contable
                </p>
                <p className="mt-2 text-xs leading-5 text-slate-500">
                  Los ingresos diferidos permanecen visibles como saldo
                  pendiente de devengo y no se reconocen totalmente al cobro.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-4">
                <p className="text-sm font-bold text-slate-950">
                  Lectura regulatoria
                </p>
                <p className="mt-2 text-xs leading-5 text-slate-500">
                  La provisión de solvencia se mantiene cubierta por el fondo
                  disponible, reflejando suficiencia técnica positiva.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
          <CardContent className="p-5 md:p-6">
            <SectionTitle
              icon={PieChart}
              title="Composición del activo"
              subtitle="Recursos líquidos e inversiones permitidas del Patrimonio Autónomo. Incluye importes, porcentajes y total del activo."
              action={
                <ToneBadge tone="blue">
                  Total activo: {money(totalActivo)}
                </ToneBadge>
              }
            />

            <div className="mt-6 grid items-center gap-6 xl:grid-cols-[1.08fr_0.92fr]">
              <div className="relative h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RePieChart
                    margin={{ top: 30, right: 72, bottom: 30, left: 72 }}
                  >
                    <Tooltip formatter={(v) => money(v)} />
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={72}
                      outerRadius={108}
                      paddingAngle={4}
                      labelLine
                      label={renderPieLabel}
                    >
                      {pieData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={
                            index === 0
                              ? '#0f172a'
                              : index === 1
                              ? '#475569'
                              : '#94a3b8'
                          }
                        />
                      ))}
                    </Pie>
                  </RePieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Total activo
                  </span>
                  <span className="text-2xl font-bold text-slate-950">
                    {money(totalActivo)}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                {pieData.map((item) => {
                  const pct = ((item.value / totalActivo) * 100).toFixed(1);
                  return (
                    <div
                      key={item.name}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-bold text-slate-950">
                            {item.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {item.desc}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-slate-950">
                            {money(item.value)}
                          </p>
                          <p className="text-xs font-semibold text-slate-600">
                            {pct}%
                          </p>
                        </div>
                      </div>
                      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className="h-full rounded-full bg-slate-950"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}

                <div className="rounded-2xl bg-slate-950 p-4 text-white">
                  <p className="text-sm font-bold">Lectura ejecutiva</p>
                  <p className="mt-2 text-xs leading-5 text-slate-300">
                    El activo se concentra en instrumentos líquidos y
                    permitidos, priorizando disponibilidad, seguridad y rápida
                    realización.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.35fr]">
        <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
          <CardContent className="p-5 md:p-6">
            <SectionTitle
              icon={AlertTriangle}
              title="Alertas de control"
              subtitle="Riesgos operativos, contables, actuariales y documentales antes del cierre."
              action={<ToneBadge tone="amber">4 pendientes</ToneBadge>}
            />
            <div className="mt-5 space-y-3">
              {alerts.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-slate-950">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm text-slate-500">{item.desc}</p>
                    </div>
                    <ToneBadge tone={item.level === 'Alta' ? 'rose' : 'amber'}>
                      {item.level}
                    </ToneBadge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
          <CardContent className="p-5 md:p-6">
            <SectionTitle
              icon={Landmark}
              title="Últimos abonos a cuenta PA"
              subtitle="Depósitos que SBS, auditoría y contabilidad pueden rastrear desde voucher hasta asiento."
              action={<ToneBadge tone="blue">Tesorería PA</ToneBadge>}
            />
            <div className="mt-5">
              <SimpleTable
                columns={[
                  { key: 'fecha', label: 'Fecha' },
                  { key: 'operacion', label: 'Operación' },
                  { key: 'origen', label: 'Origen' },
                  { key: 'banco', label: 'Cuenta' },
                  { key: 'monto', label: 'Monto', money: true, right: true },
                  { key: 'estado', label: 'Estado', badge: true },
                ]}
                rows={abonosRows}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ERPView() {
  return (
    <div className="space-y-6">
      <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
        <CardContent className="p-6">
          <SectionTitle
            icon={Database}
            title="Integración ERP / APIs / Archivos"
            subtitle="Extracción de socios, créditos, saldos, cronogramas, edad del socio, siniestralidad histórica, cobranzas y abonos bancarios."
            action={
              <Button className="rounded-2xl bg-slate-950">
                <RefreshCw className="mr-2 h-4 w-4" />
                Ejecutar sincronización
              </Button>
            }
          />
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {[
              { title: 'Fuentes conectadas', value: '6', icon: Link2 },
              {
                title: 'Registros importados',
                value: '45,385',
                icon: Download,
              },
              { title: 'Errores de calidad', value: '12', icon: AlertTriangle },
              {
                title: 'Última sincronización',
                value: '08:20',
                icon: CalendarDays,
              },
            ].map((x) => (
              <MetricCard
                key={x.title}
                item={{ ...x, delta: 'Periodo Junio 2026', tone: 'blue' }}
              />
            ))}
          </div>
        </CardContent>
      </Card>
      <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
        <CardContent className="p-6">
          <SectionTitle
            icon={TableProperties}
            title="Matriz de extracción obligatoria"
            subtitle="Plantillas y fuentes mínimas: padrón de socios, créditos, saldos insolutos, cronogramas, depósitos e histórico siniestral."
            action={<ToneBadge tone="emerald">Lectura segura</ToneBadge>}
          />
          <div className="mt-5">
            <SimpleTable
              columns={[
                { key: 'fuente', label: 'Fuente' },
                { key: 'registros', label: 'Registros' },
                { key: 'ultimo', label: 'Última carga' },
                { key: 'estado', label: 'Estado', badge: true },
              ]}
              rows={erpRows}
            />
          </div>
        </CardContent>
      </Card>
      <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
        <CardContent className="p-6">
          <SectionTitle
            icon={ListChecks}
            title="Validaciones automáticas"
            subtitle="Antes de impactar la operación PA, el sistema verifica consistencia de datos para evitar errores técnicos y contables."
          />
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              'Crédito sin socio asociado',
              'Saldo insoluto negativo',
              'Aporte duplicado',
              'Depósito sin operación bancaria',
              'Socio fallecido con crédito activo',
              'Cobertura fuera de vigencia',
              'Edad faltante para cálculo de riesgo',
              'Cronograma sin vigencia para devengamiento',
              'Siniestro histórico sin monto cubierto',
            ].map((x) => (
              <div key={x} className="rounded-2xl border border-slate-200 p-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  <p className="text-sm font-bold">{x}</p>
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Regla parametrizable por periodo, cuenta, fuente y
                  Tenant/COOPAC.
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function OperativoView() {
  return (
    <div className="space-y-6">
      <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
        <CardContent className="p-6">
          <SectionTitle
            icon={ShieldCheck}
            title="Operación del Patrimonio Autónomo"
            subtitle="Gestión diaria de cartera cubierta, certificados, aportes, abonos, siniestros, inversiones permitidas y gastos del fondo."
            action={
              <Button className="rounded-2xl bg-slate-950">
                <Upload className="mr-2 h-4 w-4" />
                Registrar abono
              </Button>
            }
          />
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {operationalCards.map((x) => (
              <MetricCard
                key={x.title}
                item={{ ...x, delta: x.desc, tone: 'blue' }}
              />
            ))}
          </div>
        </CardContent>
      </Card>
      <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
        <CardContent className="p-6">
          <SectionTitle
            icon={FileSignature}
            title="Certificados de cobertura"
            subtitle="Emisión, vigencia, monto cubierto, exclusiones y trazabilidad del socio prestatario."
            action={
              <Button variant="outline" className="rounded-2xl">
                <FileText className="mr-2 h-4 w-4" />
                Emitir certificado
              </Button>
            }
          />
          <div className="mt-5">
            <SimpleTable
              columns={[
                { key: 'certificado', label: 'Certificado' },
                { key: 'socio', label: 'Socio' },
                { key: 'credito', label: 'Crédito' },
                {
                  key: 'saldo',
                  label: 'Saldo cubierto',
                  money: true,
                  right: true,
                },
                { key: 'vigencia', label: 'Vigencia' },
                { key: 'estado', label: 'Estado', badge: true },
              ]}
              rows={certificatesRows}
            />
          </div>
        </CardContent>
      </Card>
      <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
        <CardContent className="p-6">
          <SectionTitle
            icon={Landmark}
            title="Tesorería PA: Abonos, depósitos y conciliación"
            subtitle="Sección principal donde se registran los depósitos realizados a las cuentas del Patrimonio Autónomo. Auditoría revisa la trazabilidad; Tesorería registra y concilia."
            action={
              <div className="flex gap-2">
                <Button variant="outline" className="rounded-2xl">
                  <FileSpreadsheet className="mr-2 h-4 w-4" />
                  Importar extracto
                </Button>
                <Button className="rounded-2xl bg-slate-950">
                  <ReceiptText className="mr-2 h-4 w-4" />
                  Nuevo abono
                </Button>
              </div>
            }
          />
          <div className="mt-5">
            <SimpleTable
              columns={[
                { key: 'fecha', label: 'Fecha' },
                { key: 'operacion', label: 'N° operación' },
                { key: 'origen', label: 'Origen' },
                { key: 'banco', label: 'Cuenta PA' },
                { key: 'socio', label: 'Socio/Lote' },
                { key: 'prestamo', label: 'Crédito' },
                { key: 'monto', label: 'Monto', money: true, right: true },
                { key: 'estado', label: 'Estado', badge: true },
              ]}
              rows={abonosRows}
            />
          </div>
        </CardContent>
      </Card>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
          <CardContent className="p-6">
            <SectionTitle
              icon={BriefcaseBusiness}
              title="Inversiones permitidas"
              subtitle="Solo instrumentos líquidos, de rápida realización y bajo riesgo. El sistema bloquea inmuebles o préstamos a la cooperativa."
              action={<ToneBadge tone="emerald">Reglas preventivas</ToneBadge>}
            />
            <div className="mt-5">
              <SimpleTable
                columns={[
                  { key: 'fecha', label: 'Fecha' },
                  { key: 'instrumento', label: 'Instrumento' },
                  { key: 'entidad', label: 'Entidad' },
                  { key: 'monto', label: 'Monto', money: true, right: true },
                  { key: 'riesgo', label: 'Riesgo' },
                  { key: 'estado', label: 'Estado', badge: true },
                ]}
                rows={investmentsRows}
              />
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
          <CardContent className="p-6">
            <SectionTitle
              icon={Calculator}
              title="Motor técnico actuarial"
              subtitle="Cálculo de aporte total: pérdida esperada + margen de seguridad + gastos administrativos."
            />
            <div className="mt-5">
              <SimpleTable
                columns={[
                  { key: 'parametro', label: 'Parámetro' },
                  { key: 'valor', label: 'Valor' },
                  { key: 'uso', label: 'Uso técnico' },
                ]}
                rows={actuarialParams}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ContableView() {
  return (
    <div className="space-y-6">
      <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
        <CardContent className="p-6">
          <SectionTitle
            icon={BookOpen}
            title="Contabilidad separada del Patrimonio Autónomo"
            subtitle="Motor de partida doble: plan interno, reglas automáticas, ingresos diferidos, provisiones técnicas, mapeo SBS 87/88, diario, mayor y cierre mensual."
            action={<ToneBadge tone="blue">Debe = Haber</ToneBadge>}
          />
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {[
              {
                title: 'Asientos del mes',
                value: '212',
                icon: ReceiptText,
                delta: '100% cuadrados',
              },
              {
                title: 'Ingresos diferidos',
                value: money(268000),
                icon: Clock3,
                delta: 'Pasivo por devengar',
              },
              {
                title: 'Provisión solvencia',
                value: money(860000),
                icon: ShieldAlert,
                delta: 'Pasivo técnico',
              },
              {
                title: 'Mapeo SBS',
                value: '87 / 88',
                icon: GitCompareArrows,
                delta: 'Activo/Gasto vs Pasivo/Ingreso',
              },
            ].map((x) => (
              <MetricCard key={x.title} item={{ ...x, tone: 'violet' }} />
            ))}
          </div>
        </CardContent>
      </Card>
      <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
        <CardContent className="p-6">
          <SectionTitle
            icon={ReceiptText}
            title="Libro diario generado automáticamente"
            subtitle="Los abonos, aportes, devengamientos, siniestros, intereses, inversiones y provisiones se convierten en asientos trazables."
          />
          <div className="mt-5">
            <SimpleTable
              columns={[
                { key: 'fecha', label: 'Fecha' },
                { key: 'glosa', label: 'Glosa' },
                { key: 'debe', label: 'Debe' },
                { key: 'haber', label: 'Haber' },
                { key: 'monto', label: 'Monto', money: true, right: true },
                { key: 'estado', label: 'Estado', badge: true },
              ]}
              rows={ledgerRows}
            />
          </div>
        </CardContent>
      </Card>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
          <CardContent className="p-6">
            <SectionTitle
              icon={Clock3}
              title="Ingresos diferidos y devengamiento"
              subtitle="El aporte cobrado no se reconoce todo como ingreso inmediato; se devenga según vigencia y expiración del riesgo."
            />
            <div className="mt-5">
              <SimpleTable
                columns={[
                  { key: 'periodo', label: 'Periodo' },
                  { key: 'concepto', label: 'Concepto' },
                  { key: 'debe', label: 'Debe' },
                  { key: 'haber', label: 'Haber' },
                  { key: 'monto', label: 'Monto', money: true, right: true },
                  { key: 'estado', label: 'Estado', badge: true },
                ]}
                rows={deferredRows}
              />
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
          <CardContent className="p-6">
            <SectionTitle
              icon={ShieldAlert}
              title="Provisión fondo de solvencia"
              subtitle="Cálculo técnico tratado como pasivo/provisión, actualizado en cada cierre según siniestros y exposición vigente."
            />
            <div className="mt-5">
              <SimpleTable
                columns={[
                  { key: 'periodo', label: 'Periodo' },
                  { key: 'concepto', label: 'Concepto' },
                  { key: 'monto', label: 'Monto', money: true, right: true },
                  { key: 'estado', label: 'Estado', badge: true },
                ]}
                rows={provisionRows}
              />
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
          <CardContent className="p-6">
            <SectionTitle
              icon={GitCompareArrows}
              title="Mapeo contable SBS"
              subtitle="Cuentas internas claras, presentadas bajo rubros regulatorios 87 y 88."
            />
            <div className="mt-5 space-y-3">
              {[
                ['10101 Banco PA', '8701 Activos del PA'],
                ['50101 Siniestros directos', '8703 Gastos del PA'],
                ['20302 Provisión fondo de solvencia', '8801 Pasivos del PA'],
                ['23101 Ingresos diferidos', '8801 Pasivos del PA'],
                ['40101 Ingreso devengado', '8803 Ingresos del PA'],
              ].map(([a, b]) => (
                <div
                  key={a}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 p-4"
                >
                  <span className="text-sm font-bold">{a}</span>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                  <span className="text-sm font-semibold text-slate-600">
                    {b}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
          <CardContent className="p-6">
            <SectionTitle
              icon={LockKeyhole}
              title="Cierre mensual"
              subtitle="Validaciones previas para bloquear el periodo y emitir saldos oficiales."
            />
            <div className="mt-5 space-y-3">
              {[
                'Abonos conciliados',
                'Asientos cuadrados',
                'Devengamiento ejecutado',
                'Provisión solvencia actualizada',
                'Siniestros aprobados contabilizados',
                'EEFF generados',
              ].map((x, i) => (
                <div
                  key={x}
                  className="flex items-center justify-between rounded-2xl bg-slate-50 p-4"
                >
                  <span className="text-sm font-bold">{x}</span>
                  <ToneBadge tone={i < 4 ? 'emerald' : 'amber'}>
                    {i < 4 ? 'Validado' : 'Pendiente'}
                  </ToneBadge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ReportesView() {
  return (
    <div className="space-y-6">
      <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
        <CardContent className="p-6">
          <SectionTitle
            icon={FileBarChart}
            title="Reportes SBS, auditoría y gerencia"
            subtitle="Estados financieros, anexos, depósitos, conciliación bancaria, solvencia, ingresos diferidos, provisiones, certificados e inversiones."
            action={
              <Button className="rounded-2xl bg-slate-950">
                <FileText className="mr-2 h-4 w-4" />
                Generar paquete mensual
              </Button>
            }
          />
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {[
              {
                title: 'Reportes disponibles',
                value: '12',
                icon: FileText,
                delta: 'PDF / Excel',
              },
              {
                title: 'Depósitos reportados',
                value: '42',
                icon: Landmark,
                delta: 'Junio 2026',
              },
              {
                title: 'Diferidos reportados',
                value: money(268000),
                icon: Clock3,
                delta: 'Saldo por devengar',
              },
              {
                title: 'Solvencia',
                value: '118%',
                icon: Gauge,
                delta: 'Sobre exigencia',
              },
            ].map((x) => (
              <MetricCard key={x.title} item={{ ...x, tone: 'emerald' }} />
            ))}
          </div>
        </CardContent>
      </Card>
      <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
        <CardContent className="p-6">
          <SectionTitle
            icon={FileText}
            title="Centro de reportes"
            subtitle="El reporte de depósitos, diferidos, provisiones e inversiones debe salir aquí para SBS, no solo como consulta de auditoría."
          />
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {reportes.map((rep) => (
              <div
                key={rep.archivo}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 p-4 transition hover:bg-slate-50"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-slate-100 p-2.5 text-slate-600 group-hover:bg-slate-950 group-hover:text-white">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-950">
                      {rep.nombre}
                    </p>
                    <p className="text-xs text-slate-500">
                      Periodo: Junio 2026 · {rep.archivo}
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-2xl border-slate-200 bg-white"
                >
                  <Download className="mr-2 h-4 w-4" />
                  PDF
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
          <CardContent className="p-6">
            <SectionTitle
              icon={Landmark}
              title="Reporte de depósitos realizados"
              subtitle="Vista que SBS/auditoría puede revisar: depósitos por cuenta, fecha, voucher, origen, vinculación y asiento."
            />
            <div className="mt-5">
              <SimpleTable
                columns={[
                  { key: 'fecha', label: 'Fecha' },
                  { key: 'operacion', label: 'Operación' },
                  { key: 'banco', label: 'Cuenta' },
                  { key: 'monto', label: 'Monto', money: true, right: true },
                  { key: 'estado', label: 'Estado', badge: true },
                ]}
                rows={abonosRows}
              />
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
          <CardContent className="p-6">
            <SectionTitle
              icon={Gauge}
              title="Suficiencia del fondo"
              subtitle="Comparativo entre fondo disponible, fondo mínimo y fondo de solvencia."
            />
            <div className="mt-5 space-y-4">
              {[
                ['Fondo disponible', 1015000, 'emerald'],
                ['Fondo mínimo', 150000, 'blue'],
                ['Fondo de solvencia', 860000, 'amber'],
                ['Superávit técnico', 155000, 'emerald'],
              ].map(([a, b, t]) => (
                <div
                  key={a}
                  className="flex items-center justify-between rounded-2xl bg-slate-50 p-4"
                >
                  <span className="text-sm font-bold">{a}</span>
                  <ToneBadge tone={t}>{money(b)}</ToneBadge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function FlowCard() {
  return (
    <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
      <CardContent className="p-5 md:p-6">
        <SectionTitle
          icon={Database}
          title="Flujo funcional de la plataforma"
          subtitle="Estructura actualizada para explicar el alcance ante gerencia, contabilidad, actuario, auditoría y sistemas."
        />
        <div className="mt-6 grid gap-4 md:grid-cols-6">
          {[
            [
              Database,
              '1. ERP / Data',
              'Socios, créditos, saldos, edad, cronogramas e histórico.',
            ],
            [
              Calculator,
              '2. Motor técnico',
              'Aporte, frecuencia, severidad y margen de seguridad.',
            ],
            [
              ShieldCheck,
              '3. Operación PA',
              'Certificados, aportes, depósitos, siniestros e inversiones.',
            ],
            [
              BookOpen,
              '4. Contabilidad',
              'Diferidos, provisiones, debe/haber y 87/88.',
            ],
            [
              FileBarChart,
              '5. EEFF / SBS',
              'Balance, resultados, flujo, depósitos y solvencia.',
            ],
            [
              ClipboardCheck,
              '6. Auditoría',
              'Bitácora, documentos, conciliación y cierre mensual.',
            ],
          ].map(([Icon, title, desc], idx) => (
            <div
              key={title}
              className="relative rounded-3xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm">
                <Icon className="h-5 w-5 text-slate-700" />
              </div>
              <p className="text-sm font-bold text-slate-950">{title}</p>
              <p className="mt-2 text-xs leading-5 text-slate-500">{desc}</p>
              {idx < 5 && (
                <ArrowDownRight className="absolute right-4 top-4 h-4 w-4 text-slate-300 md:rotate-[-45deg]" />
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function PatrimonioAutonomoMockup() {
  const [active, setActive] = useState('dashboard');
  const current = useMemo(() => menu.find((m) => m.key === active), [active]);
  const renderView = () => {
    if (active === 'erp') return <ERPView />;
    if (active === 'operativo') return <OperativoView />;
    if (active === 'contable') return <ContableView />;
    if (active === 'reportes') return <ReportesView />;
    return <DashboardView />;
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-950">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 shrink-0 border-r border-slate-200 bg-white/95 p-5 lg:block">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-sm">
              <Building2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-bold leading-tight">
                PA Seguro Crédito
              </p>
              <p className="text-xs text-slate-500">COOPAC La Portuaria</p>
            </div>
          </div>
          <div className="mt-7 rounded-2xl bg-slate-950 p-4 text-white shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <BadgeCheck className="h-4 w-4" /> Patrimonio Autónomo activo
            </div>
            <p className="mt-2 text-sm text-slate-300">
              Gestión separada, técnica, contable y auditable bajo modelo SBS.
            </p>
          </div>
          <nav className="mt-7 space-y-1.5">
            {menu.map((item) => {
              const Icon = item.icon;
              const selected = active === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => setActive(item.key)}
                  className={`flex w-full items-center justify-between rounded-2xl px-3.5 py-3 text-left text-sm font-semibold transition ${
                    selected
                      ? 'bg-slate-950 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4.5 w-4.5" />
                    {item.label}
                  </span>
                  {selected && <ChevronRight className="h-4 w-4" />}
                </button>
              );
            })}
          </nav>
          <div className="mt-7 rounded-2xl border border-slate-200 p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
              Próximo cierre
            </p>
            <div className="mt-3 flex items-center gap-3">
              <CalendarDays className="h-5 w-5 text-slate-500" />
              <div>
                <p className="text-sm font-bold">30 Junio 2026</p>
                <p className="text-xs text-slate-500">Cierre mensual PA</p>
              </div>
            </div>
          </div>
        </aside>
        <main className="flex-1 overflow-hidden">
          <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 px-4 py-4 backdrop-blur md:px-8">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <span>Sistema Integral</span>
                  <ChevronRight className="h-4 w-4" />
                  <span className="font-semibold text-slate-950">
                    {current?.label}
                  </span>
                </div>
                <h1 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">
                  Gestión del Patrimonio Autónomo de Seguro de Crédito
                </h1>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative min-w-[280px]">
                  <Search className="absolute left-3 top-2.5 h-4.5 w-4.5 text-slate-400" />
                  <Input
                    className="rounded-2xl border-slate-200 bg-slate-50 pl-10"
                    placeholder="Buscar socio, crédito, certificado, depósito, siniestro..."
                  />
                </div>
                <Button className="rounded-2xl bg-slate-950 px-4 shadow-sm">
                  <RefreshCw className="mr-2 h-4 w-4" /> Sincronizar ERP
                </Button>
                <Button
                  variant="outline"
                  className="rounded-2xl border-slate-200 bg-white"
                >
                  <Bell className="mr-2 h-4 w-4" /> Alertas
                </Button>
              </div>
            </div>
          </header>
          <div className="space-y-6 p-4 md:p-8">
            {renderView()}
            <FlowCard />
          </div>
        </main>
      </div>
    </div>
  );
}
