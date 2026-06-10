'use client';

import React, { useState } from 'react';
import { useMockData, Order, PaymentReport } from '../context/MockDataContext';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  FileText, 
  Search, 
  Eye, 
  AlertCircle,
  FileCheck,
  Send,
  HelpCircle
} from 'lucide-react';

export const ContabilidadDashboard: React.FC = () => {
  const { 
    orders, 
    verifyPaymentReport, 
    generateInvoice 
  } = useMockData();

  const [activeTab, setActiveTab] = useState<'cola' | 'historial'>('cola');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<PaymentReport | null>(null);
  
  // Verification dialog states
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [verifyAction, setVerifyAction] = useState<'aprobar' | 'rechazar' | null>(null);
  const [verifyComments, setVerifyComments] = useState('');
  
  // Invoice generation states
  const [docType, setDocType] = useState<'factura' | 'nota'>('factura');
  const [docNumber, setDocNumber] = useState('');
  const [docNotes, setDocNotes] = useState('');

  // Search state
  const [searchQuery, setSearchQuery] = useState('');

  // Filter orders needing verification
  const verificationQueue = orders.filter(o => 
    o.status === 'verificacion_pendiente' || 
    (o.payments && o.payments.some(p => p.status === 'pendiente'))
  );

  // Filter approved orders needing invoices
  const pendingInvoices = orders.filter(o => o.status === 'aprobado' && !o.invoice);

  const handleOpenVerify = (order: Order, payment: PaymentReport, action: 'aprobar' | 'rechazar') => {
    setSelectedOrder(order);
    setSelectedPayment(payment);
    setVerifyAction(action);
    setVerifyComments('');
    
    // Auto-generate realistic document number based on type
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setDocNumber(action === 'aprobar' 
      ? (order.payments.some(p => p.method === 'Cash (USD)' || p.method === 'Depositos') 
          ? `NE-2026-${randomNum}` 
          : `F-2026-${randomNum}`) 
      : ''
    );
    setDocType(order.payments.some(p => p.method === 'Cash (USD)' || p.method === 'Depositos') ? 'nota' : 'factura');
    
    setShowVerifyModal(true);
  };

  const handleExecuteVerify = () => {
    if (!selectedOrder || !selectedPayment || !verifyAction) return;

    verifyPaymentReport(selectedOrder.id, selectedPayment.id, verifyAction, verifyComments);

    // If approving, also generate invoice/delivery note automatically
    if (verifyAction === 'aprobar') {
      const generatedNum = docNumber || `DOC-${Math.floor(1000 + Math.random() * 9000)}`;
      generateInvoice(selectedOrder.id, docType, generatedNum, docNotes || 'Verificado y aprobado por Contabilidad');
    }

    setShowVerifyModal(false);
    setSelectedOrder(null);
    setSelectedPayment(null);
    setVerifyAction(null);
  };

  // Filtered transaction history
  const filteredOrders = orders.filter(o => {
    const query = searchQuery.toLowerCase();
    return (
      o.id.toLowerCase().includes(query) ||
      o.clientName.toLowerCase().includes(query) ||
      o.clientDocument.toLowerCase().includes(query) ||
      o.advisor.toLowerCase().includes(query)
    );
  });

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Módulo de Contabilidad</h1>
          <p>Verificación de depósitos/pagos, emisión de facturas y notas de entrega.</p>
        </div>
        
        {/* Navigation tabs */}
        <div className="contabilidad-tabs-container" style={{ 
          display: 'flex', 
          backgroundColor: '#e2e8f0', 
          padding: '0.25rem', 
          borderRadius: '8px',
          border: '1px solid var(--border)'
        }}>
          <button 
            onClick={() => setActiveTab('cola')}
            className={`btn ${activeTab === 'cola' ? 'active' : ''}`}
            style={{ 
              padding: '0.5rem 1rem', 
              fontSize: '0.8rem',
              backgroundColor: activeTab === 'cola' ? 'var(--surface)' : 'transparent',
              color: activeTab === 'cola' ? 'var(--primary)' : 'var(--text-muted)',
              borderRadius: '6px',
              border: 'none',
              boxShadow: activeTab === 'cola' ? 'var(--shadow-sm)' : 'none'
            }}
          >
            Cola de Verificación ({verificationQueue.length})
          </button>
          <button 
            onClick={() => setActiveTab('historial')}
            className={`btn ${activeTab === 'historial' ? 'active' : ''}`}
            style={{ 
              padding: '0.5rem 1rem', 
              fontSize: '0.8rem',
              backgroundColor: activeTab === 'historial' ? 'var(--surface)' : 'transparent',
              color: activeTab === 'historial' ? 'var(--primary)' : 'var(--text-muted)',
              borderRadius: '6px',
              border: 'none',
              boxShadow: activeTab === 'historial' ? 'var(--shadow-sm)' : 'none'
            }}
          >
            Historial de Transacciones
          </button>
        </div>
      </div>

      {activeTab === 'cola' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
          {/* Main queue */}
          <div>
            <div className="card" style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Pagos Pendientes de Acreditación</h3>
              {verificationQueue.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
                  <CheckCircle size={48} style={{ color: 'var(--success)', marginBottom: '1rem' }} />
                  <p style={{ fontWeight: 600 }}>¡Todo al día!</p>
                  <p style={{ fontSize: '0.85rem' }}>No hay reportes de pago pendientes de verificación por el momento.</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {verificationQueue.map(order => {
                    // Find pending payments
                    const pendingPayments = order.payments.filter(p => p.status === 'pendiente');
                    return (
                      <div 
                        key={order.id} 
                        style={{ 
                          border: '1px solid var(--border)', 
                          borderRadius: '8px', 
                          padding: '1.25rem',
                          backgroundColor: selectedOrder?.id === order.id ? 'var(--primary-light)' : 'var(--surface)'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                          <div>
                            <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '0.95rem' }}>{order.id}</span>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '0.75rem' }}>{order.date}</span>
                            <div style={{ fontWeight: 600, fontSize: '0.85rem', marginTop: '0.25rem' }}>
                              Cliente: {order.clientName} ({order.clientDocument})
                            </div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                              Asesor: {order.advisor} | Tipo: <span style={{ textTransform: 'capitalize' }}>{order.type}</span>
                            </div>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Total Orden</div>
                            <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--primary)' }}>
                              ${order.totalAPagar.toLocaleString('es-VE', { minimumFractionDigits: 2 })}
                            </div>
                          </div>
                        </div>

                        {/* List of payments inside this order */}
                        <div style={{ backgroundColor: 'var(--background)', padding: '0.75rem', borderRadius: '6px' }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem' }}>
                            Comprobantes Adjuntos:
                          </span>
                          
                          {order.payments.map(payment => (
                            <div 
                              key={payment.id} 
                              style={{ 
                                display: 'flex', 
                                justifyContent: 'space-between', 
                                alignItems: 'center',
                                padding: '0.5rem 0',
                                borderBottom: '1px solid var(--border)',
                                fontSize: '0.85rem'
                              }}
                            >
                              <div>
                                <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{payment.method}</span>
                                <span style={{ color: 'var(--text-muted)', margin: '0 0.5rem' }}>|</span>
                                <span>Ref: {payment.reference}</span>
                              </div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{ fontWeight: 700, color: 'var(--primary)' }}>
                                  ${payment.amount.toLocaleString('es-VE', { minimumFractionDigits: 2 })}
                                </span>
                                
                                {payment.status === 'pendiente' ? (
                                  <div style={{ display: 'flex', gap: '0.25rem' }}>
                                    <button 
                                      onClick={() => handleOpenVerify(order, payment, 'aprobar')}
                                      className="btn btn-primary"
                                      style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', borderRadius: '4px' }}
                                    >
                                      Aprobar
                                    </button>
                                    <button 
                                      onClick={() => handleOpenVerify(order, payment, 'rechazar')}
                                      className="btn btn-outline"
                                      style={{ 
                                        padding: '0.25rem 0.5rem', 
                                        fontSize: '0.75rem', 
                                        borderRadius: '4px',
                                        color: 'var(--danger)',
                                        borderColor: 'var(--danger)'
                                      }}
                                    >
                                      Rechazar
                                    </button>
                                  </div>
                                ) : (
                                  <span style={{ 
                                    fontSize: '0.75rem', 
                                    fontWeight: 600,
                                    color: payment.status === 'aprobado' ? 'var(--success)' : 'var(--danger)'
                                  }}>
                                    {payment.status === 'aprobado' ? 'Aprobado ✅' : 'Rechazado ❌'}
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Quick Stats sidebar */}
          <div>
            <div className="card" style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1.25rem' }}>Acciones Pendientes</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <Clock size={20} style={{ color: 'var(--warning)' }} />
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>Cola de verificación</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{verificationQueue.length} depósitos por conciliar en cuentas</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <FileText size={20} style={{ color: 'var(--primary)' }} />
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>Pendientes por Facturar</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{pendingInvoices.length} órdenes aprobadas sin número fiscal</div>
                  </div>
                </div>
              </div>

              {pendingInvoices.length > 0 && (
                <div style={{ marginTop: '1.5rem', borderTop: '1px solid var(--border)', paddingTop: '1.25rem' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, display: 'block', marginBottom: '0.75rem', color: 'var(--text-muted)' }}>
                    Faltas de Facturación Recientes:
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {pendingInvoices.map(order => (
                      <div 
                        key={order.id} 
                        style={{ 
                          display: 'flex', 
                          justifyContent: 'space-between', 
                          fontSize: '0.8rem',
                          padding: '0.5rem',
                          backgroundColor: 'var(--background)',
                          borderRadius: '4px' 
                        }}
                      >
                        <span style={{ fontWeight: 600 }}>{order.id} - {order.clientName}</span>
                        <button 
                          onClick={() => {
                            setSelectedOrder(order);
                            setSelectedPayment(order.payments[0] || null);
                            setVerifyAction('aprobar');
                            setVerifyComments('Cierre de facturación');
                            setDocNumber(`F-2026-${Math.floor(1000 + Math.random() * 9000)}`);
                            setShowVerifyModal(true);
                          }}
                          style={{ 
                            background: 'none', 
                            border: 'none', 
                            color: 'var(--secondary)', 
                            fontWeight: 600,
                            cursor: 'pointer' 
                          }}
                        >
                          Emitir
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'historial' && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem' }}>Historial Completo de Transacciones</h3>
            
            {/* Search Bar */}
            <div style={{ position: 'relative', width: '300px' }}>
              <input 
                type="text" 
                placeholder="Buscar por cliente, asesor, ID..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '2.25rem' }}
              />
              <Search 
                size={16} 
                style={{ 
                  position: 'absolute', 
                  left: '0.75rem', 
                  top: '50%', 
                  transform: 'translateY(-50%)', 
                  color: 'var(--text-muted)' 
                }} 
              />
            </div>
          </div>

          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Fecha</th>
                  <th>Cliente</th>
                  <th>Asesor</th>
                  <th>Pagos Reportados</th>
                  <th>Estado</th>
                  <th>Documento Fiscal</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map(order => {
                  const paymentsSum = order.payments.reduce((acc, curr) => acc + curr.amount, 0);
                  const approvedSum = order.payments.filter(p => p.status === 'aprobado').reduce((acc, curr) => acc + curr.amount, 0);
                  return (
                    <tr key={order.id}>
                      <td style={{ fontWeight: 600 }}>{order.id}</td>
                      <td>{order.date}</td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{order.clientName}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{order.clientDocument}</div>
                      </td>
                      <td>{order.advisor}</td>
                      <td>
                        <div style={{ fontWeight: 600 }}>
                          ${approvedSum.toLocaleString('es-VE')} / ${order.totalAPagar.toLocaleString('es-VE')}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {order.payments.length} reporte(s) ({order.payments.filter(p => p.status === 'aprobado').length} aprobado)
                        </div>
                      </td>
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
                      <td>
                        {order.invoice ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--primary)', fontWeight: 500 }}>
                            <FileCheck size={16} style={{ color: 'var(--success)' }} />
                            <span>
                              {order.invoice.type === 'factura' ? 'Factura' : 'Nota'} {order.invoice.number}
                            </span>
                          </div>
                        ) : (
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                            No emitido
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Verify / Approve modal */}
      {showVerifyModal && selectedOrder && selectedPayment && (
        <div style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          right: 0, 
          bottom: 0, 
          backgroundColor: 'rgba(15, 34, 64, 0.4)', 
          backdropFilter: 'blur(2px)',
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div className="card" style={{ width: '500px', boxShadow: 'var(--shadow-lg)' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {verifyAction === 'aprobar' ? <CheckCircle style={{ color: 'var(--success)' }} /> : <XCircle style={{ color: 'var(--danger)' }} />}
              Conciliar y Verificar Pago ({selectedOrder.id})
            </h3>

            <div style={{ marginBottom: '1.25rem', fontSize: '0.875rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Método de Pago:</span>
                <span style={{ fontWeight: 600 }}>{selectedPayment.method}</span>
                
                <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Referencia:</span>
                <span style={{ fontWeight: 600 }}>{selectedPayment.reference}</span>
                
                <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Monto a Conciliar:</span>
                <span style={{ fontWeight: 700, color: 'var(--primary)' }}>${selectedPayment.amount.toLocaleString('es-VE', { minimumFractionDigits: 2 })}</span>
                
                <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Asesor:</span>
                <span>{selectedOrder.advisor}</span>
              </div>
            </div>

            {verifyAction === 'aprobar' ? (
              <div style={{ border: '1px solid var(--border)', padding: '1rem', borderRadius: '8px', backgroundColor: 'var(--background)', marginBottom: '1.25rem' }}>
                <h4 style={{ fontSize: '0.85rem', marginBottom: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Generación Documento Fiscal</h4>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '0.75rem' }}>
                  <div>
                    <label className="form-label">Tipo Documento</label>
                    <select 
                      value={docType}
                      onChange={(e) => setDocType(e.target.value as 'factura' | 'nota')}
                      className="form-select"
                    >
                      <option value="factura">Factura Fiscal</option>
                      <option value="nota">Nota de Entrega</option>
                    </select>
                  </div>
                  <div>
                    <label className="form-label">Número Documento</label>
                    <input 
                      type="text" 
                      value={docNumber} 
                      onChange={(e) => setDocNumber(e.target.value)} 
                      placeholder="Ej. F-2026-0091" 
                      className="form-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label">Observaciones Contables</label>
                  <textarea 
                    value={docNotes} 
                    onChange={(e) => setDocNotes(e.target.value)}
                    placeholder="Comentarios adicionales en el documento..." 
                    className="form-textarea"
                    rows={2}
                  />
                </div>
              </div>
            ) : (
              <div style={{ marginBottom: '1.25rem' }}>
                <label className="form-label">Motivo del Rechazo (Se notificará al Asesor)</label>
                <textarea 
                  value={verifyComments} 
                  onChange={(e) => setVerifyComments(e.target.value)}
                  placeholder="Ej. Fondos no recibidos, referencia inválida..." 
                  className="form-textarea"
                  rows={3}
                  required
                />
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button 
                onClick={() => setShowVerifyModal(false)}
                className="btn btn-outline"
              >
                Cancelar
              </button>
              <button 
                onClick={handleExecuteVerify}
                className={`btn ${verifyAction === 'aprobar' ? 'btn-primary' : 'btn-secondary'}`}
                disabled={verifyAction === 'rechazar' && !verifyComments.trim()}
                style={{ backgroundColor: verifyAction === 'aprobar' ? 'var(--primary)' : 'var(--danger)' }}
              >
                Confirmar {verifyAction === 'aprobar' ? 'Aprobación' : 'Rechazo'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
