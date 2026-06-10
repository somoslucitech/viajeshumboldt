'use client';

import React, { useState } from 'react';
import { useMockData, Order, PaymentMethod, Lodging, Transfer, OtherService } from '../context/MockDataContext';
import { 
  PlusCircle, 
  List, 
  Award, 
  DollarSign, 
  Info, 
  Plus, 
  Trash2, 
  FileText, 
  Upload, 
  ArrowRight,
  TrendingUp,
  Eye,
  X
} from 'lucide-react';

interface AgenteDashboardProps {
  agentName: string;
}

export const AgenteDashboard: React.FC<AgenteDashboardProps> = ({ agentName }) => {
  const { orders, addOrder, addPaymentReport } = useMockData();
  
  const [activeTab, setActiveTab] = useState<'lista' | 'nuevo' | 'comisiones'>('lista');
  const [orderType, setOrderType] = useState<'boleto' | 'paquete'>('boleto');

  // Filter orders for this agent
  const myOrders = orders.filter(o => o.advisor === agentName);

  // --- Report Payment Modal State ---
  const [selectedOrderForPayment, setSelectedOrderForPayment] = useState<Order | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Zelle');
  const [paymentAmount, setPaymentAmount] = useState<number>(0);
  const [paymentRef, setPaymentRef] = useState<string>('');
  const [showPaymentModal, setShowPaymentModal] = useState<boolean>(false);

  // --- Detail View Modal State ---
  const [selectedOrderForDetail, setSelectedOrderForDetail] = useState<Order | null>(null);

  // --- Order Form State ---
  const [clientName, setClientName] = useState('');
  const [clientDocument, setClientDocument] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientAddress, setClientAddress] = useState('CARACAS');
  const [paxCount, setPaxCount] = useState<number>(1);
  const [observations, setObservations] = useState('');
  const [system, setSystem] = useState('KIU');

  // --- Boleto Specific Fields ---
  const [netBoletoInternacional, setNetBoletoInternacional] = useState<number>(0);
  const [feeBoletoInternacional, setFeeBoletoInternacional] = useState<number>(0);
  const [netBoletoNacional, setNetBoletoNacional] = useState<number>(0);
  const [feeAsesorBoletoNacional, setFeeAsesorBoletoNacional] = useState<number>(0);
  const [feeAgenciaBoletoNacional, setFeeAgenciaBoletoNacional] = useState<number>(0);
  const [netSeguro, setNetSeguro] = useState<number>(0);
  const [feeSeguroAsesor, setFeeSeguroAsesor] = useState<number>(0);
  const [feeSeguroAgencia, setFeeSeguroAgencia] = useState<number>(0);
  const [netProtocolo, setNetProtocolo] = useState<number>(0);
  const [feeProtocoloAsesor, setFeeProtocoloAsesor] = useState<number>(0);
  const [feeProtocoloAgencia, setFeeProtocoloAgencia] = useState<number>(0);
  const [netVip, setNetVip] = useState<number>(0);
  const [feeVipAsesor, setFeeVipAsesor] = useState<number>(0);
  const [feeVipAgencia, setFeeVipAgencia] = useState<number>(0);

  // --- Paquete Specific Fields ---
  const [tourName, setTourName] = useState('');
  const [dateIn, setDateIn] = useState('');
  const [dateOut, setDateOut] = useState('');
  const [lodgings, setLodgings] = useState<Lodging[]>([{ cost: 0, provider: '', localizer: '' }]);
  const [transfers, setTransfers] = useState<Transfer[]>([{ cost: 0, provider: '', localizer: '' }]);
  const [others, setOthers] = useState<OtherService[]>([]);
  const [netBoleto, setNetBoleto] = useState<number>(0);
  const [feeBoletoAsesor, setFeeBoletoAsesor] = useState<number>(0);
  const [feeBoletoAgencia, setFeeBoletoAgencia] = useState<number>(0);
  const [pvpTotalPaquete, setPvpTotalPaquete] = useState<number>(0);

  // --- Calculations for Boleto ---
  const boletoNetTotal = netBoletoInternacional + netBoletoNacional + netSeguro + netProtocolo + netVip;
  const boletoPvpTotal = boletoNetTotal + feeBoletoInternacional + feeAsesorBoletoNacional + feeAgenciaBoletoNacional + feeSeguroAsesor + feeSeguroAgencia + feeProtocoloAsesor + feeProtocoloAgencia + feeVipAsesor + feeVipAgencia;

  // --- Calculations for Paquete ---
  const lodgingsNet = lodgings.reduce((acc, curr) => acc + (curr.cost || 0), 0);
  const transfersNet = transfers.reduce((acc, curr) => acc + (curr.cost || 0), 0);
  const othersNet = others.reduce((acc, curr) => acc + (curr.cost || 0), 0);
  const packageNetTotal = lodgingsNet + transfersNet + othersNet + netBoleto;
  
  const packageGainGlobal = Math.max(0, pvpTotalPaquete - packageNetTotal);
  const packageGainAsesor = packageGainGlobal * 0.20 + feeBoletoAsesor;
  const packageGainAgencia = packageGainGlobal * 0.80 + feeBoletoAgencia;

  const handleAddLodging = () => {
    if (lodgings.length < 3) {
      setLodgings([...lodgings, { cost: 0, provider: '', localizer: '' }]);
    }
  };

  const handleRemoveLodging = (index: number) => {
    setLodgings(lodgings.filter((_, i) => i !== index));
  };

  const handleLodgingChange = (index: number, field: keyof Lodging, value: any) => {
    const updated = [...lodgings];
    updated[index] = { ...updated[index], [field]: value };
    setLodgings(updated);
  };

  const handleAddTransfer = () => {
    if (transfers.length < 2) {
      setTransfers([...transfers, { cost: 0, provider: '', localizer: '' }]);
    }
  };

  const handleRemoveTransfer = (index: number) => {
    setTransfers(transfers.filter((_, i) => i !== index));
  };

  const handleTransferChange = (index: number, field: keyof Transfer, value: any) => {
    const updated = [...transfers];
    updated[index] = { ...updated[index], [field]: value };
    setTransfers(updated);
  };

  const handleAddOther = () => {
    setOthers([...others, { description: '', cost: 0 }]);
  };

  const handleRemoveOther = (index: number) => {
    setOthers(others.filter((_, i) => i !== index));
  };

  const handleOtherChange = (index: number, field: keyof OtherService, value: any) => {
    const updated = [...others];
    updated[index] = { ...updated[index], [field]: value };
    setOthers(updated);
  };

  // Auto-calculate VIP Lounge Advisor Fee based on Pax Count
  React.useEffect(() => {
    if (netVip > 0) {
      // Standard recommended VIP commission is $3 per passenger
      setFeeVipAsesor(paxCount * 3);
      setFeeVipAgencia(Math.max(0, netVip - (paxCount * 3)));
    } else {
      setFeeVipAsesor(0);
      setFeeVipAgencia(0);
    }
  }, [netVip, paxCount]);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();

    const orderData: any = {
      type: orderType,
      clientName,
      clientDocument,
      clientPhone,
      clientEmail,
      clientAddress,
      paxCount,
      observations,
      advisor: agentName,
      system,
    };

    if (orderType === 'boleto') {
      orderData.netBoletoInternacional = netBoletoInternacional;
      orderData.feeBoletoInternacional = feeBoletoInternacional;
      orderData.netBoletoNacional = netBoletoNacional;
      orderData.feeAsesorBoletoNacional = feeAsesorBoletoNacional;
      orderData.feeAgenciaBoletoNacional = feeAgenciaBoletoNacional;
      orderData.netSeguro = netSeguro;
      orderData.feeSeguroAsesor = feeSeguroAsesor;
      orderData.feeSeguroAgencia = feeSeguroAgencia;
      orderData.netProtocolo = netProtocolo;
      orderData.feeProtocoloAsesor = feeProtocoloAsesor;
      orderData.feeProtocoloAgencia = feeProtocoloAgencia;
      orderData.netVip = netVip;
      orderData.feeVipAsesor = feeVipAsesor;
      orderData.feeVipAgencia = feeVipAgencia;
    } else {
      orderData.tourName = tourName;
      orderData.dateIn = dateIn;
      orderData.dateOut = dateOut;
      orderData.lodgings = lodgings;
      orderData.transfers = transfers;
      orderData.others = others;
      orderData.netBoleto = netBoleto;
      orderData.feeBoletoAsesor = feeBoletoAsesor;
      orderData.feeBoletoAgencia = feeBoletoAgencia;
      orderData.pvpTotalPaquete = pvpTotalPaquete;
    }

    addOrder(orderData);
    
    // Reset form states
    setClientName('');
    setClientDocument('');
    setClientPhone('');
    setClientEmail('');
    setObservations('');
    setPaxCount(1);
    
    // Redirect to list
    setActiveTab('lista');
  };

  const handleOpenReportPayment = (order: Order) => {
    setSelectedOrderForPayment(order);
    setPaymentAmount(order.totalAPagar);
    setPaymentRef('');
    setPaymentMethod('Zelle');
    setShowPaymentModal(true);
  };

  const handleExecuteReportPayment = () => {
    if (!selectedOrderForPayment) return;
    addPaymentReport(selectedOrderForPayment.id, paymentMethod, paymentAmount, paymentRef);
    setShowPaymentModal(false);
    setSelectedOrderForPayment(null);
  };

  // --- Commission Stats ---
  const approvedOrders = myOrders.filter(o => o.status === 'aprobado');
  const commissionsSum = approvedOrders.reduce((acc, curr) => {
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

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Asesor: {agentName}</h1>
          <p>Maneja tus cotizaciones, reporta pagos recibidos y visualiza tus comisiones.</p>
        </div>

        {/* Action Tabs */}
        <div className="agent-tabs-container" style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            onClick={() => setActiveTab('lista')}
            className={`btn ${activeTab === 'lista' ? 'btn-primary' : 'btn-outline'}`}
          >
            <List size={16} /> Mis Pedidos ({myOrders.length})
          </button>
          <button 
            onClick={() => setActiveTab('nuevo')}
            className={`btn ${activeTab === 'nuevo' ? 'btn-primary' : 'btn-outline'}`}
          >
            <PlusCircle size={16} /> Crear Orden
          </button>
          <button 
            onClick={() => setActiveTab('comisiones')}
            className={`btn ${activeTab === 'comisiones' ? 'btn-primary' : 'btn-outline'}`}
          >
            <Award size={16} /> Mis Comisiones (${commissionsSum.toLocaleString('es-VE')})
          </button>
        </div>
      </div>

      {activeTab === 'lista' && (
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Estado de mis Solicitudes</h3>
          {myOrders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
              <p>Aún no tienes órdenes registradas.</p>
              <button 
                onClick={() => setActiveTab('nuevo')}
                className="btn btn-primary"
                style={{ marginTop: '1rem' }}
              >
                Registrar mi Primer Pedido
              </button>
            </div>
          ) : (
            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Código</th>
                    <th>Fecha</th>
                    <th>Cliente</th>
                    <th>Tipo</th>
                    <th>Monto Final</th>
                    <th>Comisión Asesor</th>
                    <th>Estado</th>
                    <th>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {myOrders.map(order => {
                    const myComm = order.type === 'boleto'
                      ? ((order.feeBoletoInternacional || 0) * 0.5) + (order.feeAsesorBoletoNacional || 0) + (order.feeSeguroAsesor || 0) + (order.feeProtocoloAsesor || 0) + (order.feeVipAsesor || 0)
                      : (order.gainAsesor || 0);

                    return (
                      <tr key={order.id}>
                        <td style={{ fontWeight: 600 }}>{order.id}</td>
                        <td>{order.date}</td>
                        <td>
                          <div style={{ fontWeight: 600 }}>{order.clientName}</div>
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
                        <td style={{ fontWeight: 600 }}>${order.totalAPagar.toLocaleString('es-VE')}</td>
                        <td style={{ fontWeight: 600, color: 'var(--secondary)' }}>
                          ${myComm.toLocaleString('es-VE', { minimumFractionDigits: 2 })}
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
                          {order.status === 'rechazado' && order.payments.some(p => p.comments) && (
                            <div style={{ fontSize: '0.7rem', color: 'var(--danger)', marginTop: '0.25rem', maxWidth: '180px' }}>
                              Obs: {order.payments.find(p => p.comments)?.comments}
                            </div>
                          )}
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            <button 
                              onClick={() => setSelectedOrderForDetail(order)}
                              className="btn btn-ghost"
                              style={{ padding: '0.35rem 0.5rem', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                              title="Ver Detalle"
                              type="button"
                            >
                              <Eye size={14} /> Detalle
                            </button>
                            
                            {(order.status === 'pendiente_pago' || order.status === 'rechazado') && (
                              <button 
                                onClick={() => handleOpenReportPayment(order)}
                                className="btn btn-outline"
                                style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                                type="button"
                              >
                                <Upload size={14} /> Reportar Pago
                              </button>
                            )}
                            {order.status === 'aprobado' && order.invoice && (
                              <span style={{ fontSize: '0.75rem', color: 'var(--success)', fontWeight: 500 }}>
                                Cerrado ({order.invoice.number})
                              </span>
                            )}
                            {order.status === 'verificacion_pendiente' && (
                              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Esperando aprobación</span>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'nuevo' && (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          {/* Main Form */}
          <div className="card">
            <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
              <button 
                onClick={() => setOrderType('boleto')}
                className="btn"
                style={{ 
                  flex: 1, 
                  backgroundColor: orderType === 'boleto' ? 'var(--primary)' : 'transparent',
                  color: orderType === 'boleto' ? 'var(--text-light)' : 'var(--text-muted)',
                  border: orderType === 'boleto' ? 'none' : '1px solid var(--border)'
                }}
              >
                ✈️ Flujo de Boleto Aéreo
              </button>
              <button 
                onClick={() => setOrderType('paquete')}
                className="btn"
                style={{ 
                  flex: 1, 
                  backgroundColor: orderType === 'paquete' ? 'var(--primary)' : 'transparent',
                  color: orderType === 'paquete' ? 'var(--text-light)' : 'var(--text-muted)',
                  border: orderType === 'paquete' ? 'none' : '1px solid var(--border)'
                }}
              >
                📦 Flujo de Paquetes / Integrales
              </button>
            </div>

            <form onSubmit={handleSubmitOrder}>
              {/* Client information (Common) */}
              <h4 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--primary)' }}>1. Datos de Facturación y Cliente</h4>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Nombre / Razón Social *</label>
                  <input type="text" value={clientName} onChange={(e) => setClientName(e.target.value)} required placeholder="Ej. Juan Pérez o Inversiones Denarius" className="form-input" />
                </div>
                <div className="form-group">
                  <label className="form-label">Cédula / Pasaporte / RIF *</label>
                  <input type="text" value={clientDocument} onChange={(e) => setClientDocument(e.target.value)} required placeholder="Ej. V-12345678 o J-31284792-0" className="form-input" />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Teléfono *</label>
                  <input type="text" value={clientPhone} onChange={(e) => setClientPhone(e.target.value)} required placeholder="Ej. +58 414-1234567" className="form-input" />
                </div>
                <div className="form-group">
                  <label className="form-label">Correo Electrónico *</label>
                  <input type="email" value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} required placeholder="cliente@correo.com" className="form-input" />
                </div>
                <div className="form-group">
                  <label className="form-label">Cantidad PAX *</label>
                  <input type="number" min={1} value={paxCount} onChange={(e) => setPaxCount(Number(e.target.value))} required className="form-input" />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Dirección Fiscal</label>
                  <input type="text" value={clientAddress} onChange={(e) => setClientAddress(e.target.value)} className="form-input" />
                </div>
                <div className="form-group">
                  <label className="form-label">Sistema GDS Utilizado</label>
                  <select value={system} onChange={(e) => setSystem(e.target.value)} className="form-select">
                    <option value="KIU">KIU</option>
                    <option value="Amadeus">Amadeus</option>
                    <option value="Sabre">Sabre</option>
                    <option value="Manual">Manual (Hotelbeds/Otro)</option>
                  </select>
                </div>
              </div>

              {/* Form fields based on selection */}
              {orderType === 'boleto' ? (
                <>
                  <h4 style={{ fontSize: '1rem', marginTop: '1.5rem', marginBottom: '1rem', color: 'var(--primary)', borderTop: '1px solid var(--border)', paddingTop: '1.25rem' }}>
                    2. Desglose de Tarifas Aéreas y Servicios Adicionales ($)
                  </h4>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1rem' }}>
                    {/* International Flights */}
                    <div style={{ border: '1px solid var(--border)', padding: '1rem', borderRadius: '8px' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.85rem', display: 'block', marginBottom: '0.75rem', color: 'var(--primary)' }}>Vuelos Internacionales</span>
                      <div className="form-group">
                        <label className="form-label">Boleto Neto Internacional</label>
                        <input type="number" step="any" value={netBoletoInternacional || ''} onChange={(e) => setNetBoletoInternacional(Number(e.target.value))} className="form-input" placeholder="0.00" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Fee Boleto Internacional</label>
                        <input type="number" step="any" value={feeBoletoInternacional || ''} onChange={(e) => setFeeBoletoInternacional(Number(e.target.value))} className="form-input" placeholder="0.00" />
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>* Se divide 50/50 entre Agencia y Asesor</span>
                      </div>
                    </div>

                    {/* National Flights */}
                    <div style={{ border: '1px solid var(--border)', padding: '1rem', borderRadius: '8px' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.85rem', display: 'block', marginBottom: '0.75rem', color: 'var(--primary)' }}>Vuelos Nacionales</span>
                      <div className="form-group">
                        <label className="form-label">Boleto Neto Nacional</label>
                        <input type="number" step="any" value={netBoletoNacional || ''} onChange={(e) => setNetBoletoNacional(Number(e.target.value))} className="form-input" placeholder="0.00" />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                        <div className="form-group">
                          <label className="form-label">Fee Asesor</label>
                          <input type="number" step="any" value={feeAsesorBoletoNacional || ''} onChange={(e) => setFeeAsesorBoletoNacional(Number(e.target.value))} className="form-input" placeholder="0.00" />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Fee Agencia</label>
                          <input type="number" step="any" value={feeAgenciaBoletoNacional || ''} onChange={(e) => setFeeAgenciaBoletoNacional(Number(e.target.value))} className="form-input" placeholder="0.00" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                    {/* Seguro */}
                    <div style={{ border: '1px solid var(--border)', padding: '1rem', borderRadius: '8px' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.8rem', display: 'block', marginBottom: '0.5rem', color: 'var(--primary)' }}>Seguro de Viaje</span>
                      <div className="form-group" style={{ marginBottom: '0.5rem' }}>
                        <label className="form-label">Costo Seguro Neto</label>
                        <input type="number" step="any" value={netSeguro || ''} onChange={(e) => setNetSeguro(Number(e.target.value))} className="form-input" placeholder="0.00" />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.25rem' }}>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                          <label className="form-label">Com. Asesor</label>
                          <input type="number" step="any" value={feeSeguroAsesor || ''} onChange={(e) => setFeeSeguroAsesor(Number(e.target.value))} className="form-input" placeholder="0" />
                        </div>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                          <label className="form-label">Com. Agencia</label>
                          <input type="number" step="any" value={feeSeguroAgencia || ''} onChange={(e) => setFeeSeguroAgencia(Number(e.target.value))} className="form-input" placeholder="0" />
                        </div>
                      </div>
                    </div>

                    {/* Protocolo */}
                    <div style={{ border: '1px solid var(--border)', padding: '1rem', borderRadius: '8px' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.8rem', display: 'block', marginBottom: '0.5rem', color: 'var(--primary)' }}>Protocolo Aeropuerto</span>
                      <div className="form-group" style={{ marginBottom: '0.5rem' }}>
                        <label className="form-label">Costo Neto</label>
                        <input type="number" step="any" value={netProtocolo || ''} onChange={(e) => setNetProtocolo(Number(e.target.value))} className="form-input" placeholder="0.00" />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.25rem' }}>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                          <label className="form-label">Com. Asesor</label>
                          <input type="number" step="any" value={feeProtocoloAsesor || ''} onChange={(e) => setFeeProtocoloAsesor(Number(e.target.value))} className="form-input" placeholder="0" />
                        </div>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                          <label className="form-label">Com. Agencia</label>
                          <input type="number" step="any" value={feeProtocoloAgencia || ''} onChange={(e) => setFeeProtocoloAgencia(Number(e.target.value))} className="form-input" placeholder="0" />
                        </div>
                      </div>
                    </div>

                    {/* Salon VIP */}
                    <div style={{ border: '1px solid var(--border)', padding: '1rem', borderRadius: '8px' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.8rem', display: 'block', marginBottom: '0.5rem', color: 'var(--primary)' }}>Salón VIP Caracas</span>
                      <div className="form-group" style={{ marginBottom: '0.5rem' }}>
                        <label className="form-label">Costo Neto ($25/PAX)</label>
                        <input type="number" step="any" value={netVip || ''} onChange={(e) => setNetVip(Number(e.target.value))} className="form-input" placeholder="0.00" />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.25rem' }}>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                          <label className="form-label">Com. Asesor</label>
                          <input type="number" readOnly value={feeVipAsesor} className="form-input" style={{ backgroundColor: '#f1f5f9' }} />
                        </div>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                          <label className="form-label">Com. Agencia</label>
                          <input type="number" readOnly value={feeVipAgencia} className="form-input" style={{ backgroundColor: '#f1f5f9' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <h4 style={{ fontSize: '1rem', marginTop: '1.5rem', marginBottom: '1rem', color: 'var(--primary)', borderTop: '1px solid var(--border)', paddingTop: '1.25rem' }}>
                    2. Desglose del Paquete Turístico
                  </h4>

                  <div className="form-group">
                    <label className="form-label">Nombre del Tour / Destino *</label>
                    <input type="text" value={tourName} onChange={(e) => setTourName(e.target.value)} required placeholder="Ej. Tour Europa Mundo o Fin de Semana Los Roques" className="form-input" />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label">Fecha de IN (Check-in)</label>
                      <input type="date" value={dateIn} onChange={(e) => setDateIn(e.target.value)} className="form-input" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Fecha de OUT (Check-out)</label>
                      <input type="date" value={dateOut} onChange={(e) => setDateOut(e.target.value)} className="form-input" />
                    </div>
                  </div>

                  {/* Lodgings section */}
                  <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--primary)' }}>Hospedajes (Máximo 3)</span>
                      {lodgings.length < 3 && (
                        <button type="button" onClick={handleAddLodging} className="btn btn-ghost" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>
                          <Plus size={14} /> Añadir Hospedaje
                        </button>
                      )}
                    </div>
                    {lodgings.map((lodging, index) => (
                      <div key={index} style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.2fr 1fr 0.4fr', gap: '0.5rem', marginBottom: '0.5rem', alignItems: 'end' }}>
                        <div>
                          <label className="form-label" style={{ fontSize: '0.7rem' }}>Proveedor (Ej. HOTELBEDS)</label>
                          <input type="text" value={lodging.provider} onChange={(e) => handleLodgingChange(index, 'provider', e.target.value)} className="form-input" />
                        </div>
                        <div>
                          <label className="form-label" style={{ fontSize: '0.7rem' }}>Localizador</label>
                          <input type="text" value={lodging.localizer} onChange={(e) => handleLodgingChange(index, 'localizer', e.target.value)} className="form-input" />
                        </div>
                        <div>
                          <label className="form-label" style={{ fontSize: '0.7rem' }}>Costo Neto ($)</label>
                          <input type="number" step="any" value={lodging.cost || ''} onChange={(e) => handleLodgingChange(index, 'cost', Number(e.target.value))} className="form-input" placeholder="0.00" />
                        </div>
                        <div>
                          {lodgings.length > 1 && (
                            <button type="button" onClick={() => handleRemoveLodging(index)} className="btn btn-outline" style={{ padding: '0.625rem', borderColor: 'var(--danger)', color: 'var(--danger)' }}>
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Transfers section */}
                  <div style={{ marginBottom: '1.5rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--primary)' }}>Traslados (Máximo 2)</span>
                      {transfers.length < 2 && (
                        <button type="button" onClick={handleAddTransfer} className="btn btn-ghost" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>
                          <Plus size={14} /> Añadir Traslado
                        </button>
                      )}
                    </div>
                    {transfers.map((trans, index) => (
                      <div key={index} style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.2fr 1fr 0.4fr', gap: '0.5rem', marginBottom: '0.5rem', alignItems: 'end' }}>
                        <div>
                          <label className="form-label" style={{ fontSize: '0.7rem' }}>Proveedor</label>
                          <input type="text" value={trans.provider} onChange={(e) => handleTransferChange(index, 'provider', e.target.value)} className="form-input" />
                        </div>
                        <div>
                          <label className="form-label" style={{ fontSize: '0.7rem' }}>Localizador</label>
                          <input type="text" value={trans.localizer} onChange={(e) => handleTransferChange(index, 'localizer', e.target.value)} className="form-input" />
                        </div>
                        <div>
                          <label className="form-label" style={{ fontSize: '0.7rem' }}>Costo Neto ($)</label>
                          <input type="number" step="any" value={trans.cost || ''} onChange={(e) => handleTransferChange(index, 'cost', Number(e.target.value))} className="form-input" placeholder="0.00" />
                        </div>
                        <div>
                          {transfers.length > 1 && (
                            <button type="button" onClick={() => handleRemoveTransfer(index)} className="btn btn-outline" style={{ padding: '0.625rem', borderColor: 'var(--danger)', color: 'var(--danger)' }}>
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Flight inside package */}
                  <div style={{ border: '1px solid var(--border)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.85rem', display: 'block', marginBottom: '0.75rem', color: 'var(--primary)' }}>Vuelos Incluidos en el Paquete</span>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Neto Boleto</label>
                        <input type="number" value={netBoleto || ''} onChange={(e) => setNetBoleto(Number(e.target.value))} className="form-input" placeholder="0.00" />
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Fee Asesor</label>
                        <input type="number" value={feeBoletoAsesor || ''} onChange={(e) => setFeeBoletoAsesor(Number(e.target.value))} className="form-input" placeholder="0.00" />
                      </div>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Fee Agencia</label>
                        <input type="number" value={feeBoletoAgencia || ''} onChange={(e) => setFeeBoletoAgencia(Number(e.target.value))} className="form-input" placeholder="0.00" />
                      </div>
                    </div>
                  </div>

                  {/* PVP Total Paquete */}
                  <div style={{ backgroundColor: 'var(--secondary-light)', border: '1px solid var(--secondary)', padding: '1.25rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-main)' }}>Ajuste de PVP Final al Cliente</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Juega con el PVP para simular comisiones</span>
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" style={{ color: 'var(--text-main)', fontWeight: 600 }}>PVP / Total Paquete ($) *</label>
                      <input type="number" step="any" value={pvpTotalPaquete || ''} onChange={(e) => setPvpTotalPaquete(Number(e.target.value))} required className="form-input" placeholder="0.00" style={{ fontSize: '1.1rem', fontWeight: 'bold', borderColor: 'var(--secondary)' }} />
                    </div>
                  </div>
                </>
              )}

              <div className="form-group">
                <label className="form-label">Observaciones del Pedido</label>
                <textarea value={observations} onChange={(e) => setObservations(e.target.value)} className="form-textarea" placeholder="Ej. El pasajero requiere comida kosher, requiere silla de ruedas, etc." rows={3} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button type="button" onClick={() => setActiveTab('lista')} className="btn btn-outline">Cancelar</button>
                <button type="submit" className="btn btn-primary">Registrar Orden de Facturación</button>
              </div>
            </form>
          </div>

          {/* Real-time financial review sidebar */}
          <div>
            <div className="card" style={{ position: 'sticky', top: '1rem', border: '1px solid var(--border)' }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1.25rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>Resumen Financiero</h3>
              
              {orderType === 'boleto' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Costo Neto Aéreo:</span>
                    <span style={{ fontWeight: 600 }}>${(netBoletoInternacional + netBoletoNacional).toLocaleString('es-VE')}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Servicios Adicionales:</span>
                    <span style={{ fontWeight: 600 }}>${(netSeguro + netProtocolo + netVip).toLocaleString('es-VE')}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border)', paddingTop: '0.5rem' }}>
                    <span>Total Costo Neto:</span>
                    <span style={{ fontWeight: 600 }}>${boletoNetTotal.toLocaleString('es-VE')}</span>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', color: 'var(--success)', fontWeight: 600 }}>
                    <span>Fee Asesor Aéreo:</span>
                    <span>${(feeBoletoInternacional * 0.5 + feeAsesorBoletoNacional).toLocaleString('es-VE')}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success)', fontWeight: 600 }}>
                    <span>Fee Asesor Adicionales:</span>
                    <span>${(feeSeguroAsesor + feeProtocoloAsesor + feeVipAsesor).toLocaleString('es-VE')}</span>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '2px solid var(--border)', paddingTop: '0.75rem', fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)' }}>
                    <span>TOTAL A PAGAR:</span>
                    <span>${boletoPvpTotal.toLocaleString('es-VE', { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Total Hospedajes Neto:</span>
                    <span style={{ fontWeight: 600 }}>${lodgingsNet.toLocaleString('es-VE')}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Total Traslados Neto:</span>
                    <span style={{ fontWeight: 600 }}>${transfersNet.toLocaleString('es-VE')}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Vuelos Incluidos Neto:</span>
                    <span style={{ fontWeight: 600 }}>${netBoleto.toLocaleString('es-VE')}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Otros Servicios Neto:</span>
                    <span style={{ fontWeight: 600 }}>${othersNet.toLocaleString('es-VE')}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border)', paddingTop: '0.5rem', fontWeight: 600 }}>
                    <span>COSTO NETO TOTAL:</span>
                    <span>${packageNetTotal.toLocaleString('es-VE')}</span>
                  </div>

                  <div style={{ border: '1px dashed var(--border)', padding: '0.75rem', borderRadius: '6px', backgroundColor: 'var(--background)', marginTop: '0.5rem' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: 600, textTransform: 'uppercase' }}>Cálculo de Ganancia (PVP - Costo)</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span>Ganancia Global:</span>
                      <span style={{ fontWeight: 700 }}>${packageGainGlobal.toLocaleString('es-VE')}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--secondary)', fontWeight: 600, fontSize: '0.8rem' }}>
                      <span>Comisión Asesor (20%):</span>
                      <span>${(packageGainGlobal * 0.20 + feeBoletoAsesor).toLocaleString('es-VE')}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--primary)', fontWeight: 600, fontSize: '0.8rem' }}>
                      <span>Comisión Agencia (80%):</span>
                      <span>${(packageGainGlobal * 0.80 + feeBoletoAgencia).toLocaleString('es-VE')}</span>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '2px solid var(--border)', paddingTop: '0.75rem', fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)' }}>
                    <span>TOTAL A PAGAR:</span>
                    <span>${pvpTotalPaquete.toLocaleString('es-VE', { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'comisiones' && (
        <div>
          {/* Summary Box */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr 1fr', 
            gap: '1.5rem', 
            marginBottom: '2rem' 
          }}>
            <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', backgroundColor: 'var(--primary)', color: 'var(--text-light)' }}>
              <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: '0.75rem', borderRadius: '10px' }}>
                <TrendingUp size={24} style={{ color: 'var(--secondary)' }} />
              </div>
              <div>
                <span style={{ fontSize: '0.7rem', display: 'block', textTransform: 'uppercase', opacity: 0.8 }}>Comisiones Acumuladas</span>
                <span style={{ fontSize: '1.5rem', fontWeight: 700 }}>${commissionsSum.toLocaleString('es-VE', { minimumFractionDigits: 2 })}</span>
              </div>
            </div>

            <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ backgroundColor: 'var(--success-light)', color: 'var(--success)', padding: '0.75rem', borderRadius: '10px' }}>
                <FileText size={24} />
              </div>
              <div>
                <span style={{ fontSize: '0.7rem', display: 'block', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Ventas Aprobadas</span>
                <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>
                  ${approvedOrders.reduce((acc, curr) => acc + curr.totalAPagar, 0).toLocaleString('es-VE')}
                </span>
              </div>
            </div>

            <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ backgroundColor: 'var(--warning-light)', color: 'var(--warning)', padding: '0.75rem', borderRadius: '10px' }}>
                <Info size={24} />
              </div>
              <div>
                <span style={{ fontSize: '0.7rem', display: 'block', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Órdenes Cerradas</span>
                <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>{approvedOrders.length}</span>
              </div>
            </div>
          </div>

          {/* Commissions detail table */}
          <div className="card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1.25rem' }}>Detalle de Comisiones por Orden</h3>
            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Orden</th>
                    <th>Fecha Aprobación</th>
                    <th>Cliente</th>
                    <th>Tipo</th>
                    <th>Monto Venta</th>
                    <th>Tu Comisión</th>
                    <th>Estatus</th>
                  </tr>
                </thead>
                <tbody>
                  {approvedOrders.map(order => {
                    const myComm = order.type === 'boleto'
                      ? ((order.feeBoletoInternacional || 0) * 0.5) + (order.feeAsesorBoletoNacional || 0) + (order.feeSeguroAsesor || 0) + (order.feeProtocoloAsesor || 0) + (order.feeVipAsesor || 0)
                      : (order.gainAsesor || 0);

                    return (
                      <tr key={order.id}>
                        <td style={{ fontWeight: 600 }}>{order.id}</td>
                        <td>{order.invoice?.date || order.date}</td>
                        <td>{order.clientName}</td>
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
                        <td style={{ fontWeight: 600 }}>${order.totalAPagar.toLocaleString('es-VE')}</td>
                        <td style={{ fontWeight: 700, color: 'var(--success)' }}>
                          ${myComm.toLocaleString('es-VE', { minimumFractionDigits: 2 })}
                        </td>
                        <td>
                          <span className="badge badge-approved">Pagado</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Report Payment Modal */}
      {showPaymentModal && selectedOrderForPayment && (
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
          <div className="card" style={{ width: '450px', boxShadow: 'var(--shadow-lg)' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
              Reportar Pago - Pedido {selectedOrderForPayment.id}
            </h3>

            <div className="form-group">
              <label className="form-label">Método de Pago Utilizado *</label>
              <select 
                value={paymentMethod} 
                onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                className="form-select"
              >
                <option value="Zelle">Zelle (USD)</option>
                <option value="Cash (USD)">Efectivo (USD)</option>
                <option value="Banesco Panamá">Transferencia Banesco Panamá (USD)</option>
                <option value="Pago Móvil / Bolívares">Pago Móvil o Transferencia (VES)</option>
                <option value="Depositos">Depósito en Cuenta Custodia (USD)</option>
                <option value="TDC Internacional">TDC Internacional</option>
                <option value="Transferencia USA">Transferencia Directa USA / ACH (USD)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Monto Reportado (USD) *</label>
              <input 
                type="number" 
                step="any"
                value={paymentAmount} 
                onChange={(e) => setPaymentAmount(Number(e.target.value))}
                required 
                className="form-input" 
              />
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Monto sugerido (total a pagar): ${selectedOrderForPayment.totalAPagar.toLocaleString('es-VE')}</span>
            </div>

            <div className="form-group">
              <label className="form-label">Número de Referencia / Comprobante *</label>
              <input 
                type="text" 
                value={paymentRef} 
                onChange={(e) => setPaymentRef(e.target.value)} 
                required 
                placeholder="Ej. REF-983172 o EFECTIVO" 
                className="form-input" 
              />
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', padding: '0.75rem', backgroundColor: 'var(--background)', borderRadius: '6px', marginBottom: '1.25rem' }}>
              <Info size={16} style={{ color: 'var(--secondary)', flexShrink: 0, marginTop: '2px' }} />
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                Al reportar el pago, el pedido pasará automáticamente al estado de <strong>Verificación Pendiente</strong>. El departamento de Contabilidad revisará los fondos y liberará los localizadores.
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button 
                onClick={() => setShowPaymentModal(false)}
                className="btn btn-outline"
              >
                Cancelar
              </button>
              <button 
                onClick={handleExecuteReportPayment}
                className="btn btn-primary"
                disabled={!paymentRef || paymentAmount <= 0}
              >
                Enviar Reporte
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {selectedOrderForDetail && (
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
          <div className="card" style={{ width: '650px', maxHeight: '90vh', overflowY: 'auto', boxShadow: 'var(--shadow-lg)', padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
              <h3 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
                <FileText style={{ color: 'var(--primary)' }} /> Detalle del Pedido: {selectedOrderForDetail.id}
              </h3>
              <button 
                onClick={() => setSelectedOrderForDetail(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                type="button"
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '0.875rem' }}>
              {/* Header Status Badge */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Fecha Venta: </span>
                  <span style={{ fontWeight: 600 }}>{selectedOrderForDetail.date}</span>
                </div>
                <span className={`badge badge-${
                  selectedOrderForDetail.status === 'pendiente_pago' ? 'pending' :
                  selectedOrderForDetail.status === 'verificacion_pendiente' ? 'verification' :
                  selectedOrderForDetail.status === 'aprobado' ? 'approved' : 'rejected'
                }`}>
                  {selectedOrderForDetail.status === 'pendiente_pago' ? 'Pendiente Pago' :
                   selectedOrderForDetail.status === 'verificacion_pendiente' ? 'Por Verificar' :
                   selectedOrderForDetail.status === 'aprobado' ? 'Aprobado' : 'Rechazado'}
                </span>
              </div>

              {/* Client Info */}
              <div style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '1rem', backgroundColor: 'var(--background)' }}>
                <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.75rem', fontWeight: 700 }}>1. Información del Cliente</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                  <div><span style={{ color: 'var(--text-muted)' }}>Nombre:</span> <strong style={{ color: 'var(--primary)' }}>{selectedOrderForDetail.clientName}</strong></div>
                  <div><span style={{ color: 'var(--text-muted)' }}>Identificación:</span> <strong>{selectedOrderForDetail.clientDocument}</strong></div>
                  <div><span style={{ color: 'var(--text-muted)' }}>Teléfono:</span> <span>{selectedOrderForDetail.clientPhone}</span></div>
                  <div><span style={{ color: 'var(--text-muted)' }}>Correo:</span> <span>{selectedOrderForDetail.clientEmail}</span></div>
                  <div><span style={{ color: 'var(--text-muted)' }}>Dirección:</span> <span>{selectedOrderForDetail.clientAddress}</span></div>
                  <div><span style={{ color: 'var(--text-muted)' }}>PAX / Pasajeros:</span> <strong>{selectedOrderForDetail.paxCount}</strong></div>
                  {selectedOrderForDetail.system && (
                    <div><span style={{ color: 'var(--text-muted)' }}>Sistema GDS:</span> <strong>{selectedOrderForDetail.system}</strong></div>
                  )}
                  {selectedOrderForDetail.advisor && (
                    <div><span style={{ color: 'var(--text-muted)' }}>Asesor:</span> <strong>{selectedOrderForDetail.advisor}</strong></div>
                  )}
                </div>
              </div>

              {/* Order Services Breakdown */}
              <div style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '1rem' }}>
                <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.75rem', fontWeight: 700 }}>2. Desglose del Pedido</h4>
                
                {selectedOrderForDetail.type === 'boleto' ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {selectedOrderForDetail.netBoletoInternacional ? (
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Boleto Internacional (Neto + Fee):</span>
                        <span style={{ fontWeight: 600 }}>${selectedOrderForDetail.netBoletoInternacional.toLocaleString('es-VE')} + ${selectedOrderForDetail.feeBoletoInternacional?.toLocaleString('es-VE')}</span>
                      </div>
                    ) : null}
                    {selectedOrderForDetail.netBoletoNacional ? (
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Boleto Nacional (Neto + Fee Asesor/Agencia):</span>
                        <span style={{ fontWeight: 600 }}>${selectedOrderForDetail.netBoletoNacional.toLocaleString('es-VE')} + ${((selectedOrderForDetail.feeAsesorBoletoNacional || 0) + (selectedOrderForDetail.feeAgenciaBoletoNacional || 0)).toLocaleString('es-VE')}</span>
                      </div>
                    ) : null}
                    {selectedOrderForDetail.netSeguro ? (
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Seguro de Viaje (Neto + Fee):</span>
                        <span style={{ fontWeight: 600 }}>${selectedOrderForDetail.netSeguro.toLocaleString('es-VE')} + ${((selectedOrderForDetail.feeSeguroAsesor || 0) + (selectedOrderForDetail.feeSeguroAgencia || 0)).toLocaleString('es-VE')}</span>
                      </div>
                    ) : null}
                    {selectedOrderForDetail.netProtocolo ? (
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Protocolo Aeropuerto (Neto + Fee):</span>
                        <span style={{ fontWeight: 600 }}>${selectedOrderForDetail.netProtocolo.toLocaleString('es-VE')} + ${((selectedOrderForDetail.feeProtocoloAsesor || 0) + (selectedOrderForDetail.feeProtocoloAgencia || 0)).toLocaleString('es-VE')}</span>
                      </div>
                    ) : null}
                    {selectedOrderForDetail.netVip ? (
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Salón VIP Caracas (Neto + Fee):</span>
                        <span style={{ fontWeight: 600 }}>${selectedOrderForDetail.netVip.toLocaleString('es-VE')} + ${((selectedOrderForDetail.feeVipAsesor || 0) + (selectedOrderForDetail.feeVipAgencia || 0)).toLocaleString('es-VE')}</span>
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <div><span style={{ color: 'var(--text-muted)' }}>Tour / Paquete:</span> <strong>{selectedOrderForDetail.tourName}</strong></div>
                    {selectedOrderForDetail.dateIn && (
                      <div><span style={{ color: 'var(--text-muted)' }}>Período:</span> <span>Del {selectedOrderForDetail.dateIn} al {selectedOrderForDetail.dateOut}</span></div>
                    )}
                    
                    {selectedOrderForDetail.lodgings && selectedOrderForDetail.lodgings.length > 0 && (
                      <div style={{ backgroundColor: 'var(--background)', padding: '0.5rem', borderRadius: '6px' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>Hospedajes:</span>
                        {selectedOrderForDetail.lodgings.map((l, i) => (
                          <div key={i} style={{ fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', padding: '0.25rem 0' }}>
                            <span>{l.provider} (Localizador: {l.localizer || 'N/A'})</span>
                            <span>${l.cost.toLocaleString('es-VE')}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {selectedOrderForDetail.transfers && selectedOrderForDetail.transfers.length > 0 && (
                      <div style={{ backgroundColor: 'var(--background)', padding: '0.5rem', borderRadius: '6px' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>Traslados:</span>
                        {selectedOrderForDetail.transfers.map((t, i) => (
                          <div key={i} style={{ fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', padding: '0.25rem 0' }}>
                            <span>{t.provider} (Localizador: {t.localizer || 'N/A'})</span>
                            <span>${t.cost.toLocaleString('es-VE')}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {selectedOrderForDetail.netBoleto ? (
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Vuelos incluidos (Neto + Fees):</span>
                        <span style={{ fontWeight: 600 }}>${selectedOrderForDetail.netBoleto.toLocaleString('es-VE')} + ${((selectedOrderForDetail.feeBoletoAsesor || 0) + (selectedOrderForDetail.feeBoletoAgencia || 0)).toLocaleString('es-VE')}</span>
                      </div>
                    ) : null}
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '2px solid var(--border)', paddingTop: '0.75rem', marginTop: '0.75rem', fontSize: '1rem', fontWeight: 700, color: 'var(--primary)' }}>
                  <span>PVP Total Cobrado:</span>
                  <span>${selectedOrderForDetail.totalAPagar.toLocaleString('es-VE', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>

              {/* Payments Report Status */}
              <div style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '1rem' }}>
                <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.75rem', fontWeight: 700 }}>3. Reportes de Pago</h4>
                {selectedOrderForDetail.payments.length === 0 ? (
                  <p style={{ fontStyle: 'italic', color: 'var(--text-muted)', margin: 0 }}>Ningún pago reportado aún para este pedido.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {selectedOrderForDetail.payments.map(p => (
                      <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem', backgroundColor: 'var(--background)', borderRadius: '6px' }}>
                        <div>
                          <strong style={{ display: 'block' }}>{p.method}</strong>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Ref: {p.reference} | {p.date}</span>
                          {p.comments && (
                            <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--danger)', marginTop: '0.25rem' }}>Obs: {p.comments}</span>
                          )}
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <span style={{ fontWeight: 700, display: 'block' }}>${p.amount.toLocaleString('es-VE')}</span>
                          <span style={{ 
                            fontSize: '0.7rem', 
                            fontWeight: 600,
                            color: p.status === 'aprobado' ? 'var(--success)' : p.status === 'rechazado' ? 'var(--danger)' : 'var(--warning)'
                          }}>
                            {p.status === 'aprobado' ? 'Aprobado ✅' : p.status === 'rechazado' ? 'Rechazado ❌' : 'Pendiente ⏳'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Fiscal Invoice details */}
              {selectedOrderForDetail.invoice && (
                <div style={{ border: '1px solid var(--success)', borderRadius: '8px', padding: '1rem', backgroundColor: 'var(--success-light)', color: '#047857' }}>
                  <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.5rem', fontWeight: 700, color: '#047857' }}>📄 Documento Fiscal Emitido</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                    <div>Tipo: <strong>{selectedOrderForDetail.invoice.type === 'factura' ? 'Factura Fiscal' : 'Nota de Entrega'}</strong></div>
                    <div>Número: <strong>{selectedOrderForDetail.invoice.number}</strong></div>
                    <div>Fecha Emisión: <span>{selectedOrderForDetail.invoice.date}</span></div>
                    {selectedOrderForDetail.invoice.notes && (
                      <div style={{ gridColumn: 'span 2' }}>Notas: <span>{selectedOrderForDetail.invoice.notes}</span></div>
                    )}
                  </div>
                </div>
              )}

              {/* General observations */}
              {selectedOrderForDetail.observations && (
                <div>
                  <span style={{ color: 'var(--text-muted)', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>Observaciones del Vendedor:</span>
                  <p style={{ fontStyle: 'italic', fontSize: '0.85rem', padding: '0.5rem 0.75rem', backgroundColor: 'var(--background)', borderRadius: '6px', margin: 0 }}>
                    "{selectedOrderForDetail.observations}"
                  </p>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
              <button 
                onClick={() => setSelectedOrderForDetail(null)}
                className="btn btn-primary"
                type="button"
              >
                Cerrar Detalle
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
