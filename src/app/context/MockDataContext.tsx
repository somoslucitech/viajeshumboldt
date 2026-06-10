'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

// Types for the system
export type OrderStatus = 'pendiente_pago' | 'verificacion_pendiente' | 'aprobado' | 'rechazado';
export type PaymentMethod = 'Zelle' | 'Cash (USD)' | 'Banesco Panamá' | 'Pago Móvil / Bolívares' | 'Depositos' | 'TDC Internacional' | 'Transferencia USA';

export interface Lodging {
  cost: number;
  provider: string;
  localizer: string;
}

export interface Transfer {
  cost: number;
  provider: string;
  localizer: string;
}

export interface OtherService {
  description: string;
  cost: number;
}

export interface PaymentReport {
  id: string;
  method: PaymentMethod;
  amount: number;
  reference: string;
  date: string;
  status: 'pendiente' | 'aprobado' | 'rechazado';
  comments?: string;
}

export interface InvoiceDetails {
  type: 'factura' | 'nota';
  number: string;
  date: string;
  notes?: string;
}

export interface Order {
  id: string;
  type: 'boleto' | 'paquete';
  date: string;
  clientName: string;
  clientDocument: string;
  clientPhone: string;
  clientEmail: string;
  clientAddress: string;
  paxCount: number;
  observations: string;
  status: OrderStatus;
  advisor: string; // E.g., 'KATHERINE HERNANDEZ' or 'RUTH GUTIERREZ'
  advisorVH?: string; // E.g. RUTH GUTIERREZ if katherine is main, or vice versa
  system: string; // KIU, Amadeus, Sabre, Manual
  payments: PaymentReport[];
  invoice?: InvoiceDetails;

  // Boleto fields
  netBoletoInternacional?: number;
  feeBoletoInternacional?: number;
  netBoletoNacional?: number;
  feeAsesorBoletoNacional?: number;
  feeAgenciaBoletoNacional?: number;
  netSeguro?: number;
  feeSeguroAsesor?: number;
  feeSeguroAgencia?: number;
  netProtocolo?: number;
  feeProtocoloAsesor?: number;
  feeProtocoloAgencia?: number;
  netVip?: number;
  feeVipAsesor?: number;
  feeVipAgencia?: number;
  
  // Paquete fields
  tourName?: string;
  dateIn?: string;
  dateOut?: string;
  lodgings?: Lodging[];
  transfers?: Transfer[];
  others?: OtherService[];
  netBoleto?: number;
  feeBoletoAsesor?: number;
  feeBoletoAgencia?: number;
  pvpTotalPaquete?: number; // PVP manually set by Agent
  gainGlobal?: number;
  gainAgencia?: number;
  gainAsesor?: number;

  totalNeto: number;
  totalAPagar: number;
}

interface MockDataContextType {
  orders: Order[];
  activeRole: string;
  setActiveRole: (role: string) => void;
  addOrder: (order: Omit<Order, 'id' | 'date' | 'status' | 'payments' | 'totalNeto' | 'totalAPagar'>) => Order;
  addPaymentReport: (orderId: string, method: PaymentMethod, amount: number, reference: string) => void;
  verifyPaymentReport: (orderId: string, paymentId: string, action: 'aprobar' | 'rechazar', comment?: string) => void;
  generateInvoice: (orderId: string, type: 'factura' | 'nota', number: string, notes?: string) => void;
  resetMockData: () => void;
}

const MockDataContext = createContext<MockDataContextType | undefined>(undefined);

// Initial mock data based on the extracted Excels
const INITIAL_ORDERS: Order[] = [
  {
    id: "VH-2026-001",
    type: "paquete",
    date: "2026-04-04",
    clientName: "DENARIUS",
    clientDocument: "J-31284792-0",
    clientPhone: "+58 412-1234567",
    clientEmail: "administracion@denarius.com",
    clientAddress: "CARACAS",
    paxCount: 2,
    observations: "Paquete IAD completo para cliente Corporativo. Requiere nota de entrega.",
    status: "aprobado",
    advisor: "RUTH GUTIERREZ",
    system: "Manual",
    payments: [
      {
        id: "PAY-001",
        method: "Banesco Panamá",
        amount: 972.57,
        reference: "BP-982173",
        date: "2026-04-04",
        status: "aprobado",
        comments: "Pago verificado en cuenta de Panamá."
      }
    ],
    lodgings: [
      { cost: 972.57, provider: "HOTEL BEDS", localizer: "H-IAD-8827" }
    ],
    transfers: [],
    others: [],
    netBoleto: 0,
    feeBoletoAsesor: 0,
    feeBoletoAgencia: 0,
    pvpTotalPaquete: 1200.00,
    gainGlobal: 227.43,
    gainAgencia: 181.94,
    gainAsesor: 45.49,
    totalNeto: 972.57,
    totalAPagar: 1200.00,
    invoice: {
      type: "nota",
      number: "NE-2026-0082",
      date: "2026-04-05",
      notes: "Nota de entrega generada para cobro internacional."
    }
  },
  {
    id: "VH-2026-002",
    type: "paquete",
    date: "2026-05-19",
    clientName: "ROJAS LONGA/RICHARD OMAR",
    clientDocument: "V-18534088",
    clientPhone: "+58 416-7265725",
    clientEmail: "rojarichard@gmail.com",
    clientAddress: "CARACAS",
    paxCount: 3,
    observations: "EL PASAJERO PAGÓ LA INCIAL DEL 60% ($7,020). QUEDAN PENDIENTE POR PAGAR: $4,680.",
    status: "verificacion_pendiente",
    advisor: "KATHERINE HERNANDEZ",
    system: "Amadeus",
    payments: [
      {
        id: "PAY-002",
        method: "Transferencia USA",
        amount: 7020.00,
        reference: "BOFA-TR-9982",
        date: "2026-05-19",
        status: "pendiente"
      }
    ],
    lodgings: [
      { cost: 5988.66, provider: "EUROPA MUNDO", localizer: "ST237093" },
      { cost: 314.36, provider: "HOTELBDS", localizer: "197-14303708" }
    ],
    transfers: [],
    others: [],
    netBoleto: 2800.00,
    feeBoletoAsesor: 200.00,
    feeBoletoAgencia: 300.00,
    pvpTotalPaquete: 11700.00,
    gainGlobal: 2596.98,
    gainAgencia: 2077.58,
    gainAsesor: 519.40,
    totalNeto: 9103.02,
    totalAPagar: 11700.00
  },
  {
    id: "VH-2026-003",
    type: "boleto",
    date: "2026-05-25",
    clientName: "VELASQUEZ BRICENO/CLAUDIA",
    clientDocument: "V-145735405",
    clientPhone: "+58 414-2754562",
    clientEmail: "claudia.velasquez@gmail.com",
    clientAddress: "CARACAS",
    paxCount: 1,
    observations: "Boleto internacional CCS - MIA directo con fee estándar.",
    status: "aprobado",
    advisor: "RUTH GUTIERREZ",
    system: "KIU",
    payments: [
      {
        id: "PAY-003",
        method: "Transferencia USA",
        amount: 420.00,
        reference: "BOFA-Z-9811",
        date: "2026-05-25",
        status: "aprobado",
        comments: "Verificado correcto."
      }
    ],
    netBoletoInternacional: 360.10,
    feeBoletoInternacional: 59.90,
    netBoletoNacional: 0,
    feeAsesorBoletoNacional: 0,
    feeAgenciaBoletoNacional: 0,
    netSeguro: 0,
    feeSeguroAsesor: 0,
    feeSeguroAgencia: 0,
    netProtocolo: 0,
    feeProtocoloAsesor: 0,
    feeProtocoloAgencia: 0,
    netVip: 0,
    feeVipAsesor: 0,
    feeVipAgencia: 0,
    totalNeto: 360.10,
    totalAPagar: 420.00,
    invoice: {
      type: "factura",
      number: "F-2026-1049",
      date: "2026-05-26"
    }
  },
  {
    id: "VH-2026-004",
    type: "boleto",
    date: "2026-06-02",
    clientName: "RAMIREZ PEREZ/LUIS ALBERTO",
    clientDocument: "V-16982441",
    clientPhone: "+58 412-9876543",
    clientEmail: "lramirez@gmail.com",
    clientAddress: "MARACAY",
    paxCount: 2,
    observations: "Boleto nacional + Salón VIP para dos pasajeros.",
    status: "pendiente_pago",
    advisor: "KATHERINE HERNANDEZ",
    system: "KIU",
    payments: [],
    netBoletoInternacional: 0,
    feeBoletoInternacional: 0,
    netBoletoNacional: 240.00,
    feeAsesorBoletoNacional: 20.00,
    feeAgenciaBoletoNacional: 30.00,
    netSeguro: 50.00,
    feeSeguroAsesor: 10.00,
    feeSeguroAgencia: 10.00,
    netProtocolo: 0,
    feeProtocoloAsesor: 0,
    feeProtocoloAgencia: 0,
    netVip: 50.00,
    feeVipAsesor: 6.00,
    feeVipAgencia: 44.00,
    totalNeto: 340.00,
    totalAPagar: 460.00
  }
];

export const MockDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeRole, setActiveRole] = useState<string>('admin');

  // Load initial orders
  useEffect(() => {
    const saved = localStorage.getItem('humboldt_orders');
    if (saved) {
      try {
        setOrders(JSON.parse(saved));
      } catch (e) {
        setOrders(INITIAL_ORDERS);
      }
    } else {
      setOrders(INITIAL_ORDERS);
    }
  }, []);

  // Sync to localStorage
  const saveOrders = (updatedOrders: Order[]) => {
    setOrders(updatedOrders);
    localStorage.setItem('humboldt_orders', JSON.stringify(updatedOrders));
  };

  const addOrder = (orderData: Omit<Order, 'id' | 'date' | 'status' | 'payments' | 'totalNeto' | 'totalAPagar'>) => {
    const today = new Date().toISOString().split('T')[0];
    const newId = `VH-2026-0${orders.length + 1}`;

    // Calculations based on type
    let totalNeto = 0;
    let totalAPagar = 0;
    let computedFields: Partial<Order> = {};

    if (orderData.type === 'boleto') {
      const netInt = orderData.netBoletoInternacional || 0;
      const feeInt = orderData.feeBoletoInternacional || 0;
      const netNac = orderData.netBoletoNacional || 0;
      const feeAsesorNac = orderData.feeAsesorBoletoNacional || 0;
      const feeAgenciaNac = orderData.feeAgenciaBoletoNacional || 0;
      const netSeg = orderData.netSeguro || 0;
      const feeSegAsesor = orderData.feeSeguroAsesor || 0;
      const feeSegAgencia = orderData.feeSeguroAgencia || 0;
      const netProt = orderData.netProtocolo || 0;
      const feeProtAsesor = orderData.feeProtocoloAsesor || 0;
      const feeProtAgencia = orderData.feeProtocoloAgencia || 0;
      const netVip = orderData.netVip || 0;
      const feeVipAsesor = orderData.feeVipAsesor || 0;
      const feeVipAgencia = orderData.feeVipAgencia || 0;

      totalNeto = netInt + netNac + netSeg + netProt + netVip;
      totalAPagar = totalNeto + feeInt + feeAsesorNac + feeAgenciaNac + feeSegAsesor + feeSegAgencia + feeProtAsesor + feeProtAgencia + feeVipAsesor + feeVipAgencia;
    } else {
      // Paquete
      const lodgingsNet = (orderData.lodgings || []).reduce((acc, curr) => acc + (curr.cost || 0), 0);
      const transfersNet = (orderData.transfers || []).reduce((acc, curr) => acc + (curr.cost || 0), 0);
      const othersNet = (orderData.others || []).reduce((acc, curr) => acc + (curr.cost || 0), 0);
      const boletoNet = orderData.netBoleto || 0;
      const feeBoletoAsesor = orderData.feeBoletoAsesor || 0;
      const feeBoletoAgencia = orderData.feeBoletoAgencia || 0;

      totalNeto = lodgingsNet + transfersNet + othersNet + boletoNet;
      
      const pvp = orderData.pvpTotalPaquete || totalNeto;
      totalAPagar = pvp;

      // Real commissions: (PVP - totalNeto)
      const gainGlobal = Math.max(0, pvp - totalNeto);
      const gainAsesor = gainGlobal * 0.20 + feeBoletoAsesor; // 20% + flight advisor fees
      const gainAgencia = gainGlobal * 0.80 + feeBoletoAgencia; // 80% + flight agency fees

      computedFields = {
        gainGlobal,
        gainAsesor,
        gainAgencia
      };
    }

    const newOrder: Order = {
      ...orderData,
      ...computedFields,
      id: newId,
      date: today,
      status: 'pendiente_pago',
      payments: [],
      totalNeto,
      totalAPagar
    };

    const updated = [newOrder, ...orders];
    saveOrders(updated);
    return newOrder;
  };

  const addPaymentReport = (orderId: string, method: PaymentMethod, amount: number, reference: string) => {
    const today = new Date().toISOString().split('T')[0];
    const updated = orders.map(order => {
      if (order.id === orderId) {
        const newPayment: PaymentReport = {
          id: `PAY-${Date.now()}`,
          method,
          amount,
          reference,
          date: today,
          status: 'pendiente'
        };
        
        // When a payment report is uploaded, status goes to 'verificacion_pendiente'
        return {
          ...order,
          status: 'verificacion_pendiente' as OrderStatus,
          payments: [...order.payments, newPayment]
        };
      }
      return order;
    });
    saveOrders(updated);
  };

  const verifyPaymentReport = (orderId: string, paymentId: string, action: 'aprobar' | 'rechazar', comment?: string) => {
    const updated = orders.map(order => {
      if (order.id === orderId) {
        // Update the specific payment status
        const updatedPayments = order.payments.map(p => {
          if (p.id === paymentId) {
            return {
              ...p,
              status: (action === 'aprobar' ? 'aprobado' : 'rechazado') as 'aprobado' | 'rechazado',
              comments: comment
            };
          }
          return p;
        });

        // Determine general order status based on payment approvals
        const hasRejected = updatedPayments.some(p => p.status === 'rechazado');
        const allApproved = updatedPayments.length > 0 && updatedPayments.every(p => p.status === 'aprobado');
        
        // Sum approved payments
        const totalApproved = updatedPayments
          .filter(p => p.status === 'aprobado')
          .reduce((acc, curr) => acc + curr.amount, 0);

        let newStatus: OrderStatus = order.status;
        if (hasRejected) {
          newStatus = 'rechazado';
        } else if (allApproved && totalApproved >= order.totalAPagar) {
          newStatus = 'aprobado';
        } else {
          newStatus = 'verificacion_pendiente';
        }

        return {
          ...order,
          status: newStatus,
          payments: updatedPayments
        };
      }
      return order;
    });
    saveOrders(updated);
  };

  const generateInvoice = (orderId: string, type: 'factura' | 'nota', number: string, notes?: string) => {
    const today = new Date().toISOString().split('T')[0];
    const updated = orders.map(order => {
      if (order.id === orderId) {
        return {
          ...order,
          invoice: {
            type,
            number,
            date: today,
            notes
          }
        };
      }
      return order;
    });
    saveOrders(updated);
  };

  const resetMockData = () => {
    saveOrders(INITIAL_ORDERS);
  };

  return (
    <MockDataContext.Provider value={{
      orders,
      activeRole,
      setActiveRole,
      addOrder,
      addPaymentReport,
      verifyPaymentReport,
      generateInvoice,
      resetMockData
    }}>
      {children}
    </MockDataContext.Provider>
  );
};

export const useMockData = () => {
  const context = useContext(MockDataContext);
  if (!context) {
    throw new Error('useMockData must be used within a MockDataProvider');
  }
  return context;
};
