'use client';

import React from 'react';
import { useMockData } from '../context/MockDataContext';
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  Percent, 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  ArrowRight,
  Shield,
  Settings
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { orders } = useMockData();

  // Metrics calculations
  const approvedOrders = orders.filter(o => o.status === 'aprobado');
  const totalSales = approvedOrders.reduce((acc, curr) => acc + curr.totalAPagar, 0);
  
  const pendingOrders = orders.filter(o => o.status === 'pendiente_pago' || o.status === 'verificacion_pendiente');
  const pendingReceivables = pendingOrders.reduce((acc, curr) => {
    // Total order value minus any approved payment amount
    const approvedPaymentsSum = curr.payments
      .filter(p => p.status === 'aprobado')
      .reduce((pAcc, pCurr) => pAcc + pCurr.amount, 0);
    return acc + (curr.totalAPagar - approvedPaymentsSum);
  }, 0);

  const totalCommissions = approvedOrders.reduce((acc, curr) => {
    if (curr.type === 'boleto') {
      const feeAsesorNac = curr.feeAsesorBoletoNacional || 0;
      const feeSeguroAsesor = curr.feeSeguroAsesor || 0;
      const feeProtocoloAsesor = curr.feeProtocoloAsesor || 0;
      const feeVipAsesor = curr.feeVipAsesor || 0;
      const feeBoletoInternacional = curr.feeBoletoInternacional || 0;
      // 50% split for international fee if no specific advisor is mapped or standard fee
      const agentFee = feeBoletoInternacional * 0.5 + feeAsesorNac + feeSeguroAsesor + feeProtocoloAsesor + feeVipAsesor;
      return acc + agentFee;
    } else {
      return acc + (curr.gainAsesor || 0);
    }
  }, 0);

  const conversionRate = orders.length > 0 
    ? Math.round((approvedOrders.length / orders.length) * 100) 
    : 0;

  // Performance by Agent
  const agents = ['KATHERINE HERNANDEZ', 'RUTH GUTIERREZ'];
  const agentPerformance = agents.map(agentName => {
    const agentOrders = orders.filter(o => o.advisor === agentName);
    const agentApproved = agentOrders.filter(o => o.status === 'aprobado');
    const sales = agentApproved.reduce((acc, curr) => acc + curr.totalAPagar, 0);
    const commissions = agentApproved.reduce((acc, curr) => {
      if (curr.type === 'boleto') {
        const feeAsesorNac = curr.feeAsesorBoletoNacional || 0;
        const feeSeguroAsesor = curr.feeSeguroAsesor || 0;
        const feeProtocoloAsesor = curr.feeProtocoloAsesor || 0;
        const feeVipAsesor = curr.feeVipAsesor || 0;
        const feeBoletoInternacional = curr.feeBoletoInternacional || 0;
        return acc + (feeBoletoInternacional * 0.5) + feeAsesorNac + feeSeguroAsesor + feeProtocoloAsesor + feeVipAsesor;
      } else {
        return acc + (curr.gainAsesor || 0);
      }
    }, 0);

    return {
      name: agentName,
      totalOrders: agentOrders.length,
      approvedOrders: agentApproved.length,
      sales,
      commissions
    };
  });

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Dashboard Ejecutivo</h1>
          <p>Métricas consolidadas y rendimiento comercial en tiempo real.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-outline">
            <Settings size={16} /> Configuración
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
        gap: '1.5rem', 
        marginBottom: '2.5rem' 
      }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ 
            backgroundColor: 'rgba(15, 34, 64, 0.08)', 
            color: 'var(--primary)', 
            padding: '0.75rem', 
            borderRadius: '10px' 
          }}>
            <TrendingUp size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Ventas Aprobadas</span>
            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>${totalSales.toLocaleString('es-VE', { minimumFractionDigits: 2 })}</span>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ 
            backgroundColor: 'var(--warning-light)', 
            color: '#b45309', 
            padding: '0.75rem', 
            borderRadius: '10px' 
          }}>
            <DollarSign size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Por Cobrar / Pendiente</span>
            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-main)' }}>${pendingReceivables.toLocaleString('es-VE', { minimumFractionDigits: 2 })}</span>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ 
            backgroundColor: 'var(--secondary-light)', 
            color: 'var(--secondary)', 
            padding: '0.75rem', 
            borderRadius: '10px' 
          }}>
            <Users size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Comisiones Asesores</span>
            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>${totalCommissions.toLocaleString('es-VE', { minimumFractionDigits: 2 })}</span>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ 
            backgroundColor: 'var(--success-light)', 
            color: '#047857', 
            padding: '0.75rem', 
            borderRadius: '10px' 
          }}>
            <Percent size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>Tasa de Conversión</span>
            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>{conversionRate}%</span>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2.5rem' }}>
        {/* Agent Performance Card */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem' }}>Desempeño de Asesores</h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Cifras en USD</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {agentPerformance.map(agent => (
              <div key={agent.name} style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', alignItems: 'center' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{agent.name}</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {agent.approvedOrders} / {agent.totalOrders} pedidos aprobados
                  </span>
                </div>
                
                {/* Visual bar */}
                <div style={{ 
                  height: '8px', 
                  backgroundColor: 'var(--border)', 
                  borderRadius: '4px', 
                  overflow: 'hidden',
                  marginBottom: '1rem'
                }}>
                  <div style={{ 
                    height: '100%', 
                    backgroundColor: 'var(--primary)', 
                    width: `${agent.totalOrders > 0 ? (agent.approvedOrders / agent.totalOrders) * 100 : 0}%`,
                    borderRadius: '4px'
                  }} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div style={{ backgroundColor: 'var(--background)', padding: '0.75rem', borderRadius: '8px' }}>
                    <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block' }}>Ventas</span>
                    <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--primary)' }}>${agent.sales.toLocaleString('es-VE')}</span>
                  </div>
                  <div style={{ backgroundColor: 'var(--background)', padding: '0.75rem', borderRadius: '8px' }}>
                    <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block' }}>Comisiones</span>
                    <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--secondary)' }}>${agent.commissions.toLocaleString('es-VE')}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Global Settings Summary */}
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>Parámetros y Reglas del Sistema</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', backgroundColor: 'var(--background)', borderRadius: '8px' }}>
              <div>
                <span style={{ fontWeight: 600, fontSize: '0.85rem', display: 'block' }}>Reparto de Ganancia de Paquetes</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Ganancia Global (PVP - Costo)</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--primary)', display: 'block' }}>80% Agencia / 20% Asesor</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', backgroundColor: 'var(--background)', borderRadius: '8px' }}>
              <div>
                <span style={{ fontWeight: 600, fontSize: '0.85rem', display: 'block' }}>Comisión Salón VIP</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Servicio exclusivo en aeropuerto Caracas</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--primary)', display: 'block' }}>$3 por PAX para Asesor</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', backgroundColor: 'var(--background)', borderRadius: '8px' }}>
              <div>
                <span style={{ fontWeight: 600, fontSize: '0.85rem', display: 'block' }}>Comisión por Seguro de Viaje</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Porcentaje del costo neto</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--primary)', display: 'block' }}>50% Agencia / 50% Asesor</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', backgroundColor: 'var(--background)', borderRadius: '8px' }}>
              <div>
                <span style={{ fontWeight: 600, fontSize: '0.85rem', display: 'block' }}>Sistemas de Reserva Integrados</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Validación automática de PNR</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--primary)', display: 'block' }}>KIU, Amadeus, Sabre</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem', padding: '0.75rem', backgroundColor: 'var(--primary-light)', borderRadius: '8px', border: '1px dashed var(--primary)' }}>
            <Shield size={20} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '2px' }} />
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
              Como <strong>Administrador</strong>, tienes privilegios de nivel superior. Los cambios en los parámetros recalcularán de inmediato todas las órdenes aún no cerradas en el sistema.
            </span>
          </div>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="card">
        <h3 style={{ fontSize: '1.1rem', marginBottom: '1.25rem' }}>Últimas Órdenes Creadas</h3>
        <div className="table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Fecha</th>
                <th>Cliente</th>
                <th>Tipo</th>
                <th>Asesor</th>
                <th>Total a Pagar</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 5).map(order => (
                <tr key={order.id}>
                  <td style={{ fontWeight: 600 }}>{order.id}</td>
                  <td>{order.date}</td>
                  <td>
                    <div style={{ fontWeight: 500 }}>{order.clientName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{order.clientDocument}</div>
                  </td>
                  <td>
                    <span style={{ 
                      padding: '0.25rem 0.5rem', 
                      fontSize: '0.75rem', 
                      borderRadius: '4px',
                      fontWeight: 500,
                      backgroundColor: order.type === 'paquete' ? 'var(--secondary-light)' : 'var(--primary-light)',
                      color: order.type === 'paquete' ? 'var(--secondary)' : 'var(--primary)'
                    }}>
                      {order.type === 'paquete' ? '📦 Paquete' : '✈️ Boleto'}
                    </span>
                  </td>
                  <td>{order.advisor}</td>
                  <td style={{ fontWeight: 600 }}>${order.totalAPagar.toLocaleString('es-VE', { minimumFractionDigits: 2 })}</td>
                  <td>
                    <span className={`badge badge-${
                      order.status === 'pendiente_pago' ? 'pending' :
                      order.status === 'verificacion_pendiente' ? 'verification' :
                      order.status === 'aprobado' ? 'approved' : 'rejected'
                    }`}>
                      {
                        order.status === 'pendiente_pago' ? 'Pendiente Pago' :
                        order.status === 'verificacion_pendiente' ? 'Por Verificar' :
                        order.status === 'aprobado' ? 'Aprobado' : 'Rechazado'
                      }
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
