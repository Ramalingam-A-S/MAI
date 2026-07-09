'use client';

import React, { useEffect, useState } from 'react';
import Card from '../ui/Card';
import { Pill, Droplet, AlertTriangle, CheckCircle, RefreshCw, Truck } from 'lucide-react';

interface InventoryItem {
    _id: string;
    category: 'medicine' | 'blood' | 'equipment';
    name: string;
    quantity: number;
    unit: string;
    threshold: number;
}

export default function ResourcePanel() {
    const [activeTab, setActiveTab] = useState<'medicine' | 'blood'>('medicine');
    const [inventory, setInventory] = useState<InventoryItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [requestingId, setRequestingId] = useState<string | null>(null);

    // Edit State
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editValue, setEditValue] = useState<string>('');

    useEffect(() => {
        fetchInventory();
    }, []);

    const fetchInventory = async () => {
        try {
            const res = await fetch('/api/inventory');
            const data = await res.json();
            setInventory(data);
        } catch (error) {
            console.error('Failed to fetch inventory', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleRequest = async (id: string, name: string) => {
        setRequestingId(id);
        try {
            const res = await fetch('/api/inventory', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: 'request', itemId: id, amount: 50 })
            });
            const data = await res.json();
            if (data.success) {
                alert(`Request Sent: ${data.message}`);
            }
        } catch (error) {
            alert('Failed to send request');
        } finally {
            setRequestingId(null);
        }
    };

    const startEditing = (item: InventoryItem) => {
        setEditingId(item._id);
        setEditValue(item.quantity.toString());
    };

    const cancelEditing = () => {
        setEditingId(null);
        setEditValue('');
    };

    const saveEditing = async (id: string) => {
        const newQuantity = parseInt(editValue);
        if (isNaN(newQuantity) || newQuantity < 0) {
            alert('Please enter a valid quantity');
            return;
        }

        try {
            const res = await fetch('/api/inventory', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: 'update', itemId: id, amount: newQuantity })
            });
            const data = await res.json();
            if (data.success) {
                // Update local state
                setInventory(prev => prev.map(item =>
                    item._id === id ? { ...item, quantity: newQuantity } : item
                ));
                setEditingId(null);
            } else {
                alert('Failed to update stock');
            }
        } catch (error) {
            alert('Failed to update stock');
        }
    };

    const filteredItems = inventory.filter(item => item.category === activeTab);

    const getStatus = (item: InventoryItem) => {
        if (item.quantity <= item.threshold / 2) return 'critical';
        if (item.quantity <= item.threshold) return 'low';
        return 'normal';
    };

    if (isLoading) {
        return (
            <Card elevated>
                <div className="h-[300px] flex items-center justify-center text-gray-400">
                    Loading Resources...
                </div>
            </Card>
        );
    }

    return (
        <Card elevated>
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                    {activeTab === 'medicine' ? <Pill className="text-blue-400" /> : <Droplet className="text-red-500" />}
                    Resource Monitor
                </h3>
                <div className="flex bg-gray-800 rounded-lg p-1">
                    <button
                        onClick={() => setActiveTab('medicine')}
                        className={`tab-pill px-4 py-2 text-sm rounded-full font-medium ${activeTab === 'medicine' ? 'active-medicine' : ''}`}
                    >
                        Medicines
                    </button>
                    <button
                        onClick={() => setActiveTab('blood')}
                        className={`tab-pill px-4 py-2 text-sm rounded-full font-medium ${activeTab === 'blood' ? 'active-blood' : ''}`}
                    >
                        Blood Bank
                    </button>
                </div>
            </div>

            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {filteredItems.map(item => {
                    const status = getStatus(item);
                    const isEditing = editingId === item._id;

                    return (
                        <div key={item._id} className="flex justify-between items-center p-3 mb-2 rounded-lg border border-gray-700 transition-all hover:bg-white/5" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-subtle)' }}>
                            <div className="flex-1">
                                <div className="font-medium text-gray-200">{item.name}</div>
                                <div className="text-xs text-gray-400 flex items-center gap-2 mt-1">
                                    {isEditing ? (
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="number"
                                                value={editValue}
                                                onChange={(e) => setEditValue(e.target.value)}
                                                className="w-20 px-2 py-1 bg-gray-700 border border-gray-600 rounded text-white text-xs focus:outline-none focus:border-blue-500"
                                                autoFocus
                                            />
                                            <span className="text-gray-500">{item.unit}</span>
                                        </div>
                                    ) : (
                                        <>
                                            <span className="font-mono text-gray-300">{item.quantity}</span> {item.unit} available
                                            {status !== 'normal' && (
                                                <span className={`text-[10px] px-1.5 py-0.5 rounded uppercase font-bold ${status === 'critical' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                                                    {status === 'critical' ? 'Critical' : 'Low Stock'}
                                                </span>
                                            )}
                                        </>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-center gap-2 ml-4">
                                {isEditing ? (
                                    <>
                                        <button
                                            onClick={() => saveEditing(item._id)}
                                            className="btn-glass-icon save p-1.5"
                                            title="Save"
                                        >
                                            <CheckCircle size={16} />
                                        </button>
                                        <button
                                            onClick={cancelEditing}
                                            className="btn-glass-icon cancel p-1.5"
                                            title="Cancel"
                                        >
                                            <AlertTriangle size={16} className="rotate-180" />
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button
                                            onClick={() => startEditing(item)}
                                            className="btn-glass-icon edit p-1.5"
                                            title="Update Stock"
                                        >
                                            {/* Edit Icon */}
                                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
                                        </button>

                                        {status !== 'normal' ? (
                                            <button
                                                onClick={() => handleRequest(item._id, item.name)}
                                                disabled={requestingId === item._id}
                                                className="btn-neon-primary px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2"
                                            >
                                                {requestingId === item._id ? <RefreshCw size={12} className="animate-spin" /> : <Truck size={12} />}
                                                Request
                                            </button>
                                        ) : (
                                            <div className="text-green-500 p-1.5">
                                                <CheckCircle size={18} />
                                            </div>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    );
                })}

                {filteredItems.length === 0 && (
                    <div className="text-center text-gray-500 py-8">No items found.</div>
                )}
            </div>
        </Card>
    );
}
