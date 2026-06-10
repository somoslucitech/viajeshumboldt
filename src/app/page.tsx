'use client';

import React, { useState } from 'react';
import { useMockData } from './context/MockDataContext';
import { AdminDashboard } from './components/AdminDashboard';
import { ContabilidadDashboard } from './components/ContabilidadDashboard';
import { AgenteDashboard } from './components/AgenteDashboard';
import { 
  Compass, 
  ShieldAlert, 
  Users, 
  BookOpen, 
  RefreshCw, 
  Database,
  ArrowRight,
  ExternalLink
} from 'lucide-react';

export default function Home() {
  const { activeRole, setActiveRole, resetMockData } = useMockData();
  
  // Custom states for agent simulation inside mockup
  const [selectedAgent, setSelectedAgent] = useState<'KATHERINE HERNANDEZ' | 'RUTH GUTIERREZ'>('KATHERINE HERNANDEZ');

  // Handle role changes
  const handleRoleChange = (role: string) => {
    setActiveRole(role);
    if (role === 'agente_katherine') {
      setSelectedAgent('KATHERINE HERNANDEZ');
    } else if (role === 'agente_ruth') {
      setSelectedAgent('RUTH GUTIERREZ');
    }
  };

  return (
    <div className="app-container">
      {/* Simulation Helper Banner */}
      <div style={{ 
        backgroundColor: '#0f2240', 
        color: '#ffffff', 
        padding: '0.75rem 1.5rem', 
        fontSize: '0.85rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '2px solid var(--secondary)',
        gap: '1rem',
        flexWrap: 'wrap'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div className="mobile-only" style={{ marginRight: '0.5rem' }}>
            <img src="/logo_p3_17.png" alt="Viajes Humboldt" style={{ maxHeight: '26px', backgroundColor: '#fff', padding: '3px 8px', borderRadius: '4px', display: 'block' }} />
          </div>
          <span className="desktop-only" style={{ 
            backgroundColor: 'var(--secondary)', 
            color: '#000', 
            fontWeight: 700, 
            padding: '0.15rem 0.4rem', 
            borderRadius: '4px',
            fontSize: '0.7rem' 
          }}>MOCKUP INTERACTIVO</span>
          <span className="desktop-only">Prueba el flujo completo: crea órdenes como <strong>Agente</strong>, aprueba en <strong>Contabilidad</strong> y visualiza KPIs en <strong>Admin</strong>.</span>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button 
            onClick={resetMockData} 
            className="btn btn-outline" 
            style={{ 
              padding: '0.25rem 0.6rem', 
              fontSize: '0.75rem', 
              color: '#fff', 
              borderColor: 'rgba(255,255,255,0.3)',
              backgroundColor: 'rgba(255,255,255,0.05)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem'
            }}
            title="Reiniciar Datos Mock"
          >
            <RefreshCw size={12} /> <span className="desktop-only">Reiniciar Datos Mock</span>
          </button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <span className="desktop-only" style={{ color: 'rgba(255,255,255,0.6)' }}>Simulando Rol:</span>
            <select 
              value={activeRole === 'agente' ? `agente_${selectedAgent === 'KATHERINE HERNANDEZ' ? 'katherine' : 'ruth'}` : activeRole}
              onChange={(e) => {
                const val = e.target.value;
                if (val.startsWith('agente_')) {
                  handleRoleChange(val);
                } else {
                  handleRoleChange(val);
                }
              }}
              style={{
                backgroundColor: 'var(--secondary)',
                border: 'none',
                borderRadius: '4px',
                padding: '0.25rem 0.5rem',
                fontSize: '0.8rem',
                fontWeight: 600,
                color: '#0f2240',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="admin">🧑‍💼 Administrador</option>
              <option value="contabilidad">💰 Contabilidad</option>
              <option value="agente_katherine">✈️ Agente (Katherine)</option>
              <option value="agente_ruth">✈️ Agente (Ruth)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="app-main">
        {/* Sidebar */}
        <aside className="sidebar">
          {/* Logo container */}
          <div style={{ padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'center' }}>
            <div style={{ backgroundColor: '#ffffff', padding: '0.625rem 1rem', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <img src="/logo_p3_17.png" alt="Viajes Humboldt Logo" style={{ maxHeight: '42px', width: 'auto', objectFit: 'contain' }} />
            </div>
          </div>

          {/* Navigation Links based on active role */}
          <nav style={{ flex: 1, padding: '1.5rem 0.75rem' }}>
            <span style={{ 
              fontSize: '0.65rem', 
              fontWeight: 700, 
              color: 'rgba(255,255,255,0.4)', 
              textTransform: 'uppercase', 
              paddingLeft: '0.75rem',
              letterSpacing: '0.08em',
              display: 'block',
              marginBottom: '0.75rem'
            }}>
              Navegación Interna
            </span>
            
            <ul style={{ listStyle: 'none' }}>
              {activeRole === 'admin' && (
                <>
                  <li>
                    <a href="#" style={{ display: 'block', padding: '0.75rem', borderRadius: '6px', backgroundColor: 'rgba(255,255,255,0.05)', color: '#fff', fontWeight: 600 }}>
                      Panel Principal
                    </a>
                  </li>
                  <li><a href="#" style={{ display: 'block', padding: '0.75rem', borderRadius: '6px', color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', marginTop: '0.25rem' }}>Métricas de Asesores</a></li>
                  <li><a href="#" style={{ display: 'block', padding: '0.75rem', borderRadius: '6px', color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', marginTop: '0.25rem' }}>Gestión de Usuarios</a></li>
                  <li><a href="#" style={{ display: 'block', padding: '0.75rem', borderRadius: '6px', color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', marginTop: '0.25rem' }}>Parámetros Sistema</a></li>
                </>
              )}

              {activeRole === 'contabilidad' && (
                <>
                  <li>
                    <a href="#" style={{ display: 'block', padding: '0.75rem', borderRadius: '6px', backgroundColor: 'rgba(255,255,255,0.05)', color: '#fff', fontWeight: 600 }}>
                      Cola de Validación
                    </a>
                  </li>
                  <li><a href="#" style={{ display: 'block', padding: '0.75rem', borderRadius: '6px', color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', marginTop: '0.25rem' }}>Historial Fiscal</a></li>
                  <li><a href="#" style={{ display: 'block', padding: '0.75rem', borderRadius: '6px', color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', marginTop: '0.25rem' }}>Efectividad de Cobros</a></li>
                </>
              )}

              {activeRole.startsWith('agente_') && (
                <>
                  <li>
                    <a href="#" style={{ display: 'block', padding: '0.75rem', borderRadius: '6px', backgroundColor: 'rgba(255,255,255,0.05)', color: '#fff', fontWeight: 600 }}>
                      Mis Pedidos
                    </a>
                  </li>
                  <li><a href="#" style={{ display: 'block', padding: '0.75rem', borderRadius: '6px', color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', marginTop: '0.25rem' }}>Crear Nueva Orden</a></li>
                  <li><a href="#" style={{ display: 'block', padding: '0.75rem', borderRadius: '6px', color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', marginTop: '0.25rem' }}>Mis Comisiones</a></li>
                </>
              )}
            </ul>
          </nav>

          {/* User Profile Badge at bottom */}
          <div style={{ 
            padding: '1.25rem', 
            borderTop: '1px solid rgba(255,255,255,0.08)',
            backgroundColor: 'rgba(0,0,0,0.15)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem'
          }}>
            <div style={{ 
              width: '36px', 
              height: '36px', 
              borderRadius: '50%', 
              backgroundColor: 'var(--secondary)', 
              color: '#0f2240',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.95rem'
            }}>
              {activeRole === 'admin' ? 'AD' : activeRole === 'contabilidad' ? 'CO' : selectedAgent[0]}
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#fff' }}>
                {activeRole === 'admin' ? 'Administrador' : activeRole === 'contabilidad' ? 'Contabilidad VH' : selectedAgent.split(' ')[0]}
              </span>
              <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--secondary)' }}>
                {activeRole === 'admin' ? 'Rol Ejecutivo' : activeRole === 'contabilidad' ? 'Rol Finanzas' : 'Asesor Asociado'}
              </span>
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <main className="content-area">
          {activeRole === 'admin' && <AdminDashboard />}
          {activeRole === 'contabilidad' && <ContabilidadDashboard />}
          {activeRole.startsWith('agente_') && <AgenteDashboard agentName={selectedAgent} />}
        </main>
      </div>
    </div>
  );
}
