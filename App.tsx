
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Dashboard } from './components/Dashboard';
import { Materials } from './components/Materials';
import { Movements } from './components/Movements';
import { Users } from './components/Users';
import { Suppliers } from './components/Suppliers';
import { Chat } from './components/Chat';
import { Reports } from './components/Reports';
import { PurchaseOrders } from './components/PurchaseOrders';
import { Invoices } from './components/Invoices';
import { Map } from './components/Map';
import { Forecasting } from './components/Forecasting';
import { LoginModal } from './components/LoginModal';
import { Modal } from './components/common/Modal';
import { Logo } from './components/common/Logo';
import { View, Material, Movement, User, Supplier, Alert, Role, MovementType, POStatus, PurchaseOrder, Location } from './types';
import { detectAnomalies } from './services/geminiService';


// --- MASSIVE MOCK DATA ---
const createMockData = () => {
    // Users list cleared as requested to allow creation of new profiles with passwords
    const users: User[] = [];

    const suppliers: Supplier[] = [
        { id: 'sup_1', name: 'Papelaria Central VIX', contactPerson: 'Sr. Roberto', email: 'contato@papelcentral.com', phone: '27-2222-3333', address: 'Av. Beira Mar, 123, Vitória, ES', rating: { price: 4, delivery: 5, quality: 4 }, location: { latitude: -20.3155, longitude: -40.3128 } },
        { id: 'sup_2', name: 'Distribuidora Escolar Linhares', contactPerson: 'Mariana', email: 'vendas@escolar.com', phone: '27-3333-4444', address: 'Rua do Cacau, 456, Linhares, ES', rating: { price: 5, delivery: 3, quality: 3 }, location: { latitude: -19.3918, longitude: -40.0724 } },
        { id: 'sup_3', name: 'Arte & Cor Colatina', contactPerson: 'Fábio', email: 'fabio@artcor.com', phone: '27-4444-5555', address: 'Ponte Florentino Avidos, 789, Colatina, ES', rating: { price: 3, delivery: 4, quality: 5 }, location: { latitude: -19.5393, longitude: -40.6322 } },
        { id: 'sup_4', name: 'Office Supply Cachoeiro', contactPerson: 'Sandra', email: 'sandra@officesupply.com', phone: '28-5555-6666', address: 'Praça Jerônimo Monteiro, 101, Cachoeiro de Itapemirim, ES', rating: { price: 4, delivery: 4, quality: 4 }, location: { latitude: -20.8492, longitude: -41.1139 } },
    ];

    const materials: Material[] = [
        // Papéis
        { id: 'mat_1', name: 'Resma de Papel A4 75g', description: 'Pacote com 500 folhas', quantity: 150, minQuantity: 50, price: 25.50, sellingPrice: 32.90, createdAt: new Date().toISOString(), currentLocation: 'A1' },
        { id: 'mat_2', name: 'Bloco de Papel Canson A3', description: 'Bloco com 20 folhas, 180g/m²', quantity: 75, minQuantity: 20, price: 35.00, sellingPrice: 49.90, createdAt: new Date().toISOString(), currentLocation: 'A2' },
        { id: 'mat_3', name: 'Papel Cartão Colorido', description: 'Pacote com 50 folhas de cores sortidas', quantity: 200, minQuantity: 100, price: 18.90, sellingPrice: 25.00, createdAt: new Date().toISOString(), currentLocation: 'A3' },
        // Escrita
        { id: 'mat_4', name: 'Caneta Esferográfica Azul', description: 'Caixa com 50 unidades', quantity: 48, minQuantity: 50, price: 30.00, sellingPrice: 45.00, createdAt: new Date().toISOString(), currentLocation: 'B1' },
        { id: 'mat_5', name: 'Lápis Preto HB nº2', description: 'Caixa com 144 unidades', quantity: 300, minQuantity: 100, price: 72.00, sellingPrice: 99.90, createdAt: new Date().toISOString(), currentLocation: 'B2' },
        { id: 'mat_6', name: 'Marca-Texto Amarelo', description: 'Caixa com 12 unidades', quantity: 90, minQuantity: 30, price: 24.00, sellingPrice: 34.90, createdAt: new Date().toISOString(), currentLocation: 'B3' },
        { id: 'mat_7', name: 'Caneta Gel Ponta Fina', description: 'Kit com 12 cores', quantity: 60, minQuantity: 25, price: 45.00, sellingPrice: 69.90, createdAt: new Date().toISOString(), currentLocation: 'B4' },
        // Organização
        { id: 'mat_8', name: 'Caderno Universitário 10 Matérias', description: 'Capa dura, 200 folhas', quantity: 120, minQuantity: 40, price: 22.50, sellingPrice: 39.90, createdAt: new Date().toISOString(), currentLocation: 'C1' },
        { id: 'mat_9', name: 'Agenda 2024', description: 'Agenda diária executiva', quantity: 25, minQuantity: 10, price: 35.90, sellingPrice: 59.90, createdAt: new Date().toISOString(), currentLocation: 'C2' },
        { id: 'mat_10', name: 'Pasta com Elástico', description: 'Pacote com 10 unidades', quantity: 180, minQuantity: 50, price: 38.00, sellingPrice: 55.00, createdAt: new Date().toISOString(), currentLocation: 'C3' },
        { id: 'mat_11', name: 'Clips de Papel 2/0', description: 'Caixa com 500g', quantity: 100, minQuantity: 30, price: 15.00, sellingPrice: 22.50, createdAt: new Date().toISOString(), currentLocation: 'D1' },
        { id: 'mat_12', name: 'Grampeador de Mesa', description: 'Para até 25 folhas', quantity: 40, minQuantity: 15, price: 28.00, sellingPrice: 45.00, createdAt: new Date().toISOString(), currentLocation: 'D2' },
        // Arte
        { id: 'mat_13', name: 'Tinta Guache 12 Cores', description: 'Caixa com 12 potes de 15ml', quantity: 85, minQuantity: 30, price: 19.90, sellingPrice: 29.90, createdAt: new Date().toISOString(), currentLocation: 'E1' },
        { id: 'mat_14', name: 'Lápis de Cor 24 Cores', description: 'Caixa com 24 lápis aquareláveis', quantity: 95, minQuantity: 40, price: 42.50, sellingPrice: 65.00, createdAt: new Date().toISOString(), currentLocation: 'E2' },
        { id: 'mat_15', name: 'Pincel Chato nº 8', description: 'Cerdas sintéticas', quantity: 150, minQuantity: 50, price: 8.50, sellingPrice: 14.90, createdAt: new Date().toISOString(), currentLocation: 'E3' },
        { id: 'mat_16', name: 'Tela de Pintura 30x40cm', description: 'Painel de algodão', quantity: 60, minQuantity: 20, price: 18.00, sellingPrice: 28.00, createdAt: new Date().toISOString(), currentLocation: 'E4' },
        // Acessórios
        { id: 'mat_17', name: 'Borracha Branca', description: 'Caixa com 20 unidades', quantity: 250, minQuantity: 100, price: 22.00, sellingPrice: 30.00, createdAt: new Date().toISOString(), currentLocation: 'F1' },
        { id: 'mat_18', name: 'Apontador com Depósito', description: 'Caixa com 12 unidades', quantity: 130, minQuantity: 50, price: 36.00, sellingPrice: 49.90, createdAt: new Date().toISOString(), currentLocation: 'F2' },
        { id: 'mat_19', name: 'Cola Bastão 20g', description: 'Caixa com 12 unidades', quantity: 110, minQuantity: 40, price: 48.00, sellingPrice: 69.90, createdAt: new Date().toISOString(), currentLocation: 'F3' },
        { id: 'mat_20', name: 'Tesoura Escolar sem Ponta', description: 'Caixa com 12 unidades', quantity: 70, minQuantity: 30, price: 39.90, sellingPrice: 54.90, createdAt: new Date().toISOString(), currentLocation: 'F4' }
    ];

    const movements: Movement[] = [];
    const today = new Date();
    const sampleLocations: Location[] = [
        { latitude: -23.5505, longitude: -46.6333 }, // São Paulo
        { latitude: -22.9068, longitude: -43.1729 }, // Rio de Janeiro
        { latitude: -15.8267, longitude: -47.9218 }, // Brasília
        { latitude: -12.9777, longitude: -38.5016 }, // Salvador
        { latitude: -3.7327, longitude: -38.5267 },  // Fortaleza
        { latitude: -30.0346, longitude: -51.2177 }  // Porto Alegre
    ];

    let invoicesAdded = 0;
    for (let i = 0; i < 300; i++) {
        const materialIndex = Math.floor(Math.random() * materials.length);
        const material = materials[materialIndex];
        const supplier = suppliers[Math.floor(Math.random() * suppliers.length)];
        const user = users.length > 0 ? users[Math.floor(Math.random() * users.length)] : { id: 'legacy', name: 'Usuário Antigo' } as any;
        const type = Math.random() > 0.4 ? MovementType.Out : MovementType.In;
        const quantity = Math.floor(Math.random() * (type === MovementType.Out ? 20 : 50)) + 1;
        const timestamp = new Date(today.getTime() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString();
        
        const movement: Movement = {
            id: `mov_${i + 1}`,
            materialId: material.id,
            userId: user.id,
            type,
            quantity,
            timestamp,
        };
        
        // Add location to ~30% of movements
        if (Math.random() < 0.3) {
            movement.location = sampleLocations[Math.floor(Math.random() * sampleLocations.length)];
        }


        if (type === MovementType.In) {
            movement.supplierId = supplier.id;
            // Add invoice for roughly 30 entries
            if (invoicesAdded < 30 && Math.random() > 0.5) {
                const invoiceNum = Math.floor(10000 + Math.random() * 90000);
                const totalValue = (material.price * quantity).toFixed(2);
                movement.invoiceNumber = `${invoiceNum}`;
                movement.invoicePhoto = `https://placehold.co/600x800/fafafa/333?text=NOTA+FISCAL%5Cn%5CnNF-e:+${invoiceNum}%5CnFornecedor:+${encodeURIComponent(supplier.name)}%5CnMaterial:+${encodeURIComponent(material.name)}%5CnQtd:+${quantity}%5CnValor+Total:+R$${totalValue.replace('.',',')}`;
                invoicesAdded++;
            }
        }
        
        movements.push(movement);
    }

    // Add a stale item
    const agenda = materials.find(m => m.id === 'mat_9');
    if(agenda) {
        agenda.createdAt = new Date(today.getTime() - 45 * 24 * 60 * 60 * 1000).toISOString();
    }


    const purchaseOrders: PurchaseOrder[] = [
        { id: 'po_1', supplierId: 'sup_2', items: [{ materialId: 'mat_1', quantity: 100, unitPrice: 24.00 }], status: POStatus.Received, createdAt: new Date(today.getTime() - 60 * 86400000).toISOString(), totalValue: 2400 },
        { id: 'po_2', supplierId: 'sup_1', items: [{ materialId: 'mat_5', quantity: 200, unitPrice: 0.48 }], status: POStatus.Received, createdAt: new Date(today.getTime() - 45 * 86400000).toISOString(), totalValue: 96 },
        { id: 'po_3', supplierId: 'sup_3', items: [{ materialId: 'mat_13', quantity: 50, unitPrice: 18.50 }], status: POStatus.Ordered, createdAt: new Date(today.getTime() - 10 * 86400000).toISOString(), totalValue: 925 },
        { id: 'po_4', supplierId: 'sup_4', items: [{ materialId: 'mat_12', quantity: 30, unitPrice: 27.00 }], status: POStatus.Pending, createdAt: new Date(today.getTime() - 2 * 86400000).toISOString(), totalValue: 810 },
    ];


    return { users, suppliers, materials, movements, purchaseOrders };
};


const pageTitles: Record<View, string> = {
    'centro-de-operacoes': 'Centro de Operações',
    materials: 'Materiais',
    movements: 'Movimentações',
    map: 'Mapa de Operações',
    suppliers: 'Fornecedores',
    users: 'Usuários',
    forecasting: 'Previsão de Demanda',
    chat: 'Chat com IA',
    reports: 'Relatórios',
    purchaseOrders: 'Pedidos de Compra',
    invoices: 'Notas Fiscais',
};

// Sidebar Component
const Sidebar: React.FC<{
    view: View;
    setView: (view: View) => void;
    currentUser: User;
    onLogout: () => void;
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}> = ({ view, setView, currentUser, onLogout, isOpen, setIsOpen }) => {
    
    const handleNavigation = (newView: View) => {
        setView(newView);
        setIsOpen(false);
    }

    const navItems: { id: View, name: string, icon: React.ReactNode }[] = [
        { id: 'centro-de-operacoes', name: 'Centro de Operações', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" /></svg> },
        { id: 'materials', name: 'Materiais', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a1 1 0 011-1h14a1 1 0 110 2H3a1 1 0 01-1-1z" /></svg> },
        { id: 'movements', name: 'Movimentações', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" /></svg> },
        { id: 'map', name: 'Mapa de Operações', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.527 1.907 6.011 6.011 0 01-1.631 3.033 2.498 2.498 0 01-1.423.919c-.37.052-.734.086-1.1.1a4 4 0 01-2.828 0 11.942 11.942 0 01-1.1-.1 2.498 2.498 0 01-1.423-.919A6.011 6.011 0 014.332 8.027z" clipRule="evenodd" /></svg> },
        { id: 'reports', name: 'Relatórios', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2H6zm1 2a1 1 0 000 2h6a1 1 0 100-2H7zm0 3a1 1 0 000 2h6a1 1 0 100-2H7zm0 3a1 1 0 100 2h4a1 1 0 100-2H7z" clipRule="evenodd" /></svg> },
        { id: 'invoices', name: 'Notas Fiscais', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5 2a1 1 0 00-1 1v1.172l-1.555.832A1 1 0 002 6v10a2 2 0 002 2h12a2 2 0 002-2V6a1 1 0 00-.445-1.828L16 4.172V3a1 1 0 00-1-1H5zM4 6.828L5 6.328V16H4V6.828zm2 9.172V6.328l1-.5V16H6zm2 0V5.328l1-.5V16H8zm2 0V5.328l1-.5V16h-1zm2 0V5.828l1-.5V16h-1zm2 0V6.328L15 6.828V16h-1z" clipRule="evenodd" /></svg> },
        { id: 'forecasting', name: 'Previsão de Demanda', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" /><path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" /></svg> },
        { id: 'chat', name: 'Chat com IA', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zM7 8H5v2h2V8zm2 0h2v2H9V8zm6 0h-2v2h2V8z" clipRule="evenodd" /></svg> },
        { id: 'suppliers', name: 'Fornecedores', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" /><path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v5a1 1 0 001 1h2a1 1 0 001-1V8a1 1 0 00-1-1h-2z" /></svg> },
        { id: 'users', name: 'Usuários', icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg> },
    ];
    return (
        <>
        {/* Overlay for mobile */}
        <div onClick={() => setIsOpen(false)} className={`fixed inset-0 bg-black bg-opacity-50 z-30 transition-opacity md:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}></div>
        
         <aside className={`w-64 bg-base-100 dark:bg-gray-800 text-base-content flex flex-col flex-shrink-0 fixed md:relative h-full z-40 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 shadow-lg md:shadow-none`}>
            <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <Logo className="h-8 w-8 text-primary" />
                    <h2 className="text-2xl font-bold text-primary">PapelArte</h2>
                </div>
                <button onClick={() => setIsOpen(false)} className="md:hidden text-gray-500 dark:text-gray-400 hover:text-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
            </div>
            <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
                {navItems.map(item => (
                    <button key={item.id} onClick={() => handleNavigation(item.id)} className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium flex items-center space-x-3 transition-colors ${view === item.id ? 'bg-primary/10 text-primary dark:bg-primary/20' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
                        {item.icon}
                        <span>{item.name}</span>
                    </button>
                ))}
            </nav>
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm font-semibold">{currentUser.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{currentUser.role}</p>
                <button onClick={onLogout} className="w-full text-left mt-4 text-sm text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-white transition-colors">
                   Sair
                </button>
            </div>
        </aside>
        </>
    );
};

const AlertIcon: React.FC<{type: Alert['type']}> = ({type}) => {
    const iconMap = {
        low: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
        stale: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
        overstock: 'M5 11l7-7 7 7M5 19l7-7 7 7',
        'high-consumption': 'M13 10V3L4 14h7v7l9-11h-7z',
        anomaly: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
    };
    const colorMap = {
        low: 'text-error',
        stale: 'text-warning',
        overstock: 'text-info',
        'high-consumption': 'text-purple-500',
        anomaly: 'text-blue-500'
    };
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${colorMap[type]}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={iconMap[type]} /></svg>
    )
}

const ThemeSwitcher: React.FC<{ theme: string; setTheme: (theme: 'light' | 'dark') => void }> = ({ theme, setTheme }) => {
    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };
    return (
        <button onClick={toggleTheme} className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors" aria-label="Toggle theme">
            {theme === 'light' ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" /></svg>
            ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.706-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 14.464A1 1 0 106.465 13.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm-.707-9.192a1 1 0 011.414 0l.707.707a1 1 0 11-1.414 1.414l-.707-.707a1 1 0 010-1.414zM4 11a1 1 0 100-2H3a1 1 0 100 2h1z" clipRule="evenodd" /></svg>
            )}
        </button>
    );
};


const App: React.FC = () => {
    const initialData = useMemo(() => createMockData(), []);
    
    // Helper para carregar estado do localStorage
    const loadState = <T,>(key: string, fallback: T): T => {
        try {
            const stored = localStorage.getItem(key);
            if (stored) {
                return JSON.parse(stored);
            }
        } catch (e) {
            console.error(`Falha ao carregar ${key} do localStorage`, e);
        }
        return fallback;
    };
    
    const [view, setView] = useState<View>('centro-de-operacoes');
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
    const [theme, setTheme] = useState<'light' | 'dark'>(() => loadState('papelarte_theme', 'light'));


    // Gerenciamento de estado com persistência explícita
    const [materials, setMaterials] = useState<Material[]>(() => loadState('papelarte_materials', initialData.materials));
    const [movements, setMovements] = useState<Movement[]>(() => loadState('papelarte_movements', initialData.movements));
    // Updated user key to 'papelarte_users_v2' to reset legacy users
    const [users, setUsers] = useState<User[]>(() => loadState('papelarte_users_v2', initialData.users));
    const [suppliers, setSuppliers] = useState<Supplier[]>(() => loadState('papelarte_suppliers', initialData.suppliers));
    const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(() => loadState('papelarte_purchaseOrders', initialData.purchaseOrders));
    const [anomalies, setAnomalies] = useState<Alert[]>([]);

    // Efeitos para salvar o estado no localStorage
    useEffect(() => { localStorage.setItem('papelarte_materials', JSON.stringify(materials)); }, [materials]);
    useEffect(() => { localStorage.setItem('papelarte_movements', JSON.stringify(movements)); }, [movements]);
    useEffect(() => { localStorage.setItem('papelarte_users_v2', JSON.stringify(users)); }, [users]); // Key updated
    useEffect(() => { localStorage.setItem('papelarte_suppliers', JSON.stringify(suppliers)); }, [suppliers]);
    useEffect(() => { localStorage.setItem('papelarte_purchaseOrders', JSON.stringify(purchaseOrders)); }, [purchaseOrders]);
    useEffect(() => { 
        localStorage.setItem('papelarte_theme', theme);
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);
    
    // Effect to run AI anomaly detection on load
    useEffect(() => {
        const fetchAnomalies = async () => {
            try {
                const detectedAnomalies = await detectAnomalies(movements, materials);
                setAnomalies(detectedAnomalies);
            } catch (error) {
                console.error("Failed to fetch anomalies:", error);
            }
        };
        if (currentUser) {
           fetchAnomalies();
        }
    }, [currentUser, movements, materials]);


    // Derived state for alerts
    const alerts = useMemo<Alert[]>(() => {
        const activeAlerts: Alert[] = [];
        
        // Low stock
        materials.forEach(m => {
            if (m.quantity < m.minQuantity) {
                activeAlerts.push({ type: 'low', materialName: m.name, message: `Estoque baixo: ${m.quantity} de ${m.minQuantity}.` });
            }
        });

        // Stale stock
        const staleThreshold = new Date();
        staleThreshold.setDate(staleThreshold.getDate() - 30);
        materials.forEach(m => {
            const lastMovement = movements
                .filter(mov => mov.materialId === m.id)
                .sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())[0];
            const lastActivityDate = lastMovement ? new Date(lastMovement.timestamp) : new Date(m.createdAt);
            if(lastActivityDate < staleThreshold) {
                activeAlerts.push({ type: 'stale', materialName: m.name, message: `Sem movimentação há mais de 30 dias.` });
            }
        });
        
        // High consumption
         const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        materials.forEach(m => {
            const recentConsumption = movements
                .filter(mov => mov.materialId === m.id && mov.type === MovementType.Out && new Date(mov.timestamp) > sevenDaysAgo)
                .reduce((sum, mov) => sum + mov.quantity, 0);
            if (recentConsumption > 10) { // Threshold for high consumption
                 activeAlerts.push({ type: 'high-consumption', materialName: m.name, message: `Alto consumo: ${recentConsumption} unidades nos últimos 7 dias.` });
            }
        });

        return activeAlerts;
    }, [materials, movements]);

    const allAlerts = useMemo(() => [...alerts, ...anomalies], [alerts, anomalies]);
    
    // Effect to show alerts modal on login
    useEffect(() => {
        if (currentUser) {
            const hasSeenAlerts = sessionStorage.getItem(`seenAlerts-${currentUser.id}`);
            if (allAlerts.length > 0 && !hasSeenAlerts) {
                setIsAlertModalOpen(true);
                sessionStorage.setItem(`seenAlerts-${currentUser.id}`, 'true');
            }
        }
    }, [currentUser, allAlerts]);


    // Data mutation functions
    const addMaterial = (material: Omit<Material, 'id' | 'createdAt'>) => {
        const newMaterial: Material = {
            ...material,
            id: `mat_${Date.now()}`,
            createdAt: new Date().toISOString()
        };
        setMaterials(prev => [...prev, newMaterial]);
    };

    const updateMaterial = (updatedMaterial: Material) => {
        setMaterials(prev => prev.map(m => m.id === updatedMaterial.id ? updatedMaterial : m));
    };

    const deleteMaterial = (id: string) => {
        setMaterials(prev => prev.filter(m => m.id !== id));
    };
    
    const addMovement = (movement: Omit<Movement, 'id' | 'timestamp'>) => {
        const newMovement: Movement = {
            ...movement,
            id: `mov_${Date.now()}`,
            timestamp: new Date().toISOString(),
        };
        setMovements(prev => [newMovement, ...prev]);

        // Update material quantity
        setMaterials(prev => prev.map(m => {
            if (m.id === movement.materialId) {
                const newQuantity = movement.type === MovementType.In
                    ? m.quantity + movement.quantity
                    : m.quantity - movement.quantity;
                return { ...m, quantity: Math.max(0, newQuantity), currentLocation: movement.type === 'Entrada' ? movement.storeLocation : m.currentLocation };
            }
            return m;
        }));
    };

    const addUser = (user: Omit<User, 'id'>): User => {
        const newUser = { ...user, id: `user_${Date.now()}` };
        setUsers(prev => [...prev, newUser]);
        return newUser;
    };
    const updateUser = (updatedUser: User) => {
        setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
    };
    const deleteUser = (id: string) => {
        const userToDelete = users.find(u => u.id === id);
        
        if (!userToDelete) return;

        if (userToDelete.role === Role.Admin) {
            const adminCount = users.filter(u => u.role === Role.Admin).length;
            if (adminCount <= 1) {
                alert("Operação não permitida: Não é possível excluir o último administrador do sistema.");
                return;
            }
        }
        
        setUsers(prev => prev.filter(u => u.id !== id));
    };
    
    const addSupplier = (supplier: Omit<Supplier, 'id'>) => {
        setSuppliers(prev => [...prev, { ...supplier, id: `sup_${Date.now()}` }]);
    };
    const updateSupplier = (updatedSupplier: Supplier) => {
        setSuppliers(prev => prev.map(s => s.id === updatedSupplier.id ? updatedSupplier : s));
    };
    const deleteSupplier = (id: string) => {
        setSuppliers(prev => prev.filter(s => s.id !== id));
    };

    const addPurchaseOrder = (po: Omit<PurchaseOrder, 'id' | 'createdAt' | 'totalValue'>) => {
         const totalValue = po.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
         const newPO: PurchaseOrder = {
             ...po,
             id: `po_${Date.now()}`,
             createdAt: new Date().toISOString(),
             totalValue,
         };
         setPurchaseOrders(prev => [newPO, ...prev]);
    };
    const updatePurchaseOrder = (updatedPO: PurchaseOrder) => {
        setPurchaseOrders(prev => prev.map(p => p.id === updatedPO.id ? updatedPO : p));
    };
    const receivePurchaseOrder = (poId: string) => {
        const po = purchaseOrders.find(p => p.id === poId);
        if (!po || (po.status !== POStatus.Ordered && po.status !== POStatus.Approved) || !currentUser) return;

        // Create movements for each item
        po.items.forEach(item => {
            const material = materials.find(m => m.id === item.materialId);
            addMovement({
                materialId: item.materialId,
                userId: currentUser.id,
                type: MovementType.In,
                quantity: item.quantity,
                supplierId: po.supplierId,
                purchaseOrderId: po.id,
                storeLocation: material?.currentLocation, // Keep last location or ask new one
            });
        });

        // Update PO status
        updatePurchaseOrder({ ...po, status: POStatus.Received });
    };

    const renderView = () => {
        if (!currentUser) return null;
        switch (view) {
            case 'centro-de-operacoes': return <Dashboard materials={materials} movements={movements} alerts={allAlerts} setView={setView} users={users} suppliers={suppliers} currentUser={currentUser} updateMaterial={updateMaterial} />;
            case 'materials': return <Materials materials={materials} addMaterial={addMaterial} updateMaterial={updateMaterial} deleteMaterial={deleteMaterial} />;
            case 'movements': return <Movements movements={movements} materials={materials} users={users} suppliers={suppliers} currentUser={currentUser} addMovement={addMovement} />;
            case 'map': return <Map movements={movements} materials={materials} suppliers={suppliers} />;
            case 'suppliers': return <Suppliers suppliers={suppliers} addSupplier={addSupplier} updateSupplier={updateSupplier} deleteSupplier={deleteSupplier} />;
            case 'users': return <Users users={users} addUser={addUser} updateUser={updateUser} deleteUser={deleteUser} currentUser={currentUser} />;
            case 'forecasting': return <Forecasting materials={materials} movements={movements} suppliers={suppliers} setView={setView} />;
            case 'chat': return <Chat materials={materials} movements={movements} users={users} suppliers={suppliers} />;
            case 'reports': return <Reports materials={materials} movements={movements} users={users} />;
            case 'purchaseOrders': return <PurchaseOrders purchaseOrders={purchaseOrders} suppliers={suppliers} materials={materials} addPurchaseOrder={addPurchaseOrder} updatePurchaseOrder={updatePurchaseOrder} receivePurchaseOrder={receivePurchaseOrder} />;
            case 'invoices': return <Invoices movements={movements} suppliers={suppliers} />;
            default: return <h1>Página não encontrada</h1>;
        }
    };
    
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 500);
        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return <div className="h-screen w-screen flex items-center justify-center bg-base-100 dark:bg-gray-900"><div className="text-xl text-primary font-semibold">Carregando PapelArte...</div></div>
    }

    if (!currentUser) {
        return <LoginModal isOpen={true} users={users} onLogin={setCurrentUser} onRegister={addUser} />;
    }

    return (
        <div className="h-screen bg-neutral dark:bg-gray-900 text-base-content dark:text-gray-200 font-sans flex">
            <Sidebar 
                view={view} 
                setView={setView} 
                currentUser={currentUser} 
                onLogout={() => setCurrentUser(null)}
                isOpen={isSidebarOpen}
                setIsOpen={setIsSidebarOpen}
            />
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="bg-base-100 dark:bg-gray-800/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 z-20 flex justify-between items-center p-4 flex-shrink-0">
                    <div className="flex items-center">
                        <button onClick={() => setIsSidebarOpen(true)} aria-label="Abrir menu" className="md:hidden text-gray-600 hover:text-primary mr-4">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                        </button>
                         <h1 className="text-xl font-bold text-gray-800 dark:text-white hidden md:block">{pageTitles[view]}</h1>
                    </div>
                    <div className="flex items-center ml-auto">
                        <ThemeSwitcher theme={theme} setTheme={setTheme} />
                    </div>
                </header>
                <main className={`flex-1 ${view === 'chat' || view === 'map' ? 'overflow-hidden' : 'overflow-y-auto'}`}>
                    {renderView()}
                </main>
            </div>
             <Modal
                isOpen={isAlertModalOpen}
                onClose={() => setIsAlertModalOpen(false)}
                title="Alertas Importantes do Sistema"
              >
                <div className="space-y-3 max-h-[60vh] overflow-y-auto">
                   {allAlerts.map((alert, index) => (
                      <div key={index} className="flex items-start p-3 bg-neutral dark:bg-gray-700/50 rounded-md">
                        <div className="pt-0.5">
                            <AlertIcon type={alert.type} />
                        </div>
                        <div className="ml-2">
                          <p className="font-semibold text-sm text-gray-800 dark:text-gray-200">{alert.materialName}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">{alert.message}</p>
                        </div>
                      </div>
                    ))}
                </div>
                <div className="flex justify-end mt-6">
                    <button onClick={() => setIsAlertModalOpen(false)} className="btn-gradient text-white px-4 py-2 rounded-lg">
                        Entendido
                    </button>
                </div>
            </Modal>
        </div>
    );
}

export default App;