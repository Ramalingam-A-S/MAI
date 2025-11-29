'use client';

import React, { useState, useEffect } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { AlertTriangle, Package, Upload, RefreshCw, ShoppingCart } from 'lucide-react';

interface StockItem {
    sku: string;
    name: string;
    quantity: number;
    unit: string;
    min_threshold: number;
    critical_threshold: number;
    preferred_supplier?: { name: string, contact: string };
}

interface AlertItem {
    _id: string;
    level: 'warning' | 'critical';
    message: string;
    sku: string;
    createdAt: string;
}

export default function InventoryPage() {
    const [stocks, setStocks] = useState<StockItem[]>([]);
    const [alerts, setAlerts] = useState<AlertItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [hospitalId] = useState('MED-CENTRAL-001'); // Hardcoded for demo

    const fetchData = async () => {
        setLoading(true);
        try {
            const [stockRes, alertRes] = await Promise.all([
                fetch(`/api/stocks/${hospitalId}`),
                fetch(`/api/alerts/${hospitalId}`)
            ]);
            if (stockRes.ok) setStocks(await stockRes.json());
            if (alertRes.ok) setAlerts(await alertRes.json());
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [hospitalId]);

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = async (event) => {
            try {
                const json = JSON.parse(event.target?.result as string);
                if (json.items && Array.isArray(json.items)) {
                    for (const item of json.items) {
                        await fetch('/api/stocks/upsert', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ ...item, hospital_id: hospitalId })
                        });
                    }
                    alert('Bulk upload complete!');
                    fetchData();
                }
            } catch (err) {
                alert('Invalid JSON file');
            }
        };
        reader.readAsText(file);
    };

    const getStatusColor = (item: StockItem) => {
        if (item.quantity <= item.critical_threshold) return 'bg-red-500/20 text-red-400 border-red-500/50';
        if (item.quantity <= item.min_threshold) return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
        return 'bg-green-500/20 text-green-400 border-green-500/50';
    };

    return (
        <div className="p-6 space-y-6 max-w-7xl mx-auto">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold flex items-center gap-2">
                    <Package className="text-blue-400" /> Hospital Inventory
                </h1>
                <div className="flex gap-3">
                    <Button variant="secondary" onClick={fetchData} disabled={loading}>
                        <RefreshCw size={16} className={loading ? 'animate-spin' : ''} /> Refresh
                    </Button>
                    <label className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded flex items-center gap-2 transition-colors">
                        <Upload size={16} /> Bulk Upload JSON
                        <input type="file" className="hidden" accept=".json" onChange={handleFileUpload} />
                    </label>
                </div>
            </div>

            {/* Alerts Panel */}
            {alerts.length > 0 && (
                <Card className="border-l-4 border-l-red-500">
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2 text-red-400">
                        <AlertTriangle /> Active Alerts ({alerts.length})
                    </h3>
                    <div className="space-y-2">
                        {alerts.map(alert => (
                            <div key={alert._id} className="flex justify-between items-center bg-red-900/20 p-3 rounded border border-red-900/50">
                                <div>
                                    <span className={`text-xs uppercase font-bold px-2 py-1 rounded mr-2 ${alert.level === 'critical' ? 'bg-red-600 text-white' : 'bg-yellow-600 text-black'}`}>
                                        {alert.level}
                                    </span>
                                    <span className="text-gray-200">{alert.message}</span>
                                </div>
                                <Button size="sm" variant="secondary">Mark Handled</Button>
                            </div>
                        ))}
                    </div>
                </Card>
            )}

            {/* Inventory List */}
            <Card>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="text-gray-400 border-b border-gray-700">
                                <th className="p-3">SKU</th>
                                <th className="p-3">Item Name</th>
                                <th className="p-3">Quantity</th>
                                <th className="p-3">Status</th>
                                <th className="p-3">Supplier</th>
                                <th className="p-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stocks.map(item => (
                                <tr key={item.sku} className="border-b border-gray-800 hover:bg-gray-800/30">
                                    <td className="p-3 font-mono text-sm text-gray-500">{item.sku}</td>
                                    <td className="p-3 font-medium">{item.name}</td>
                                    <td className="p-3">
                                        <span className="text-xl font-bold">{item.quantity}</span>
                                        <span className="text-xs text-gray-500 ml-1">{item.unit}</span>
                                    </td>
                                    <td className="p-3">
                                        <span className={`px-2 py-1 rounded text-xs border ${getStatusColor(item)}`}>
                                            {item.quantity <= item.critical_threshold ? 'CRITICAL' : item.quantity <= item.min_threshold ? 'LOW' : 'OK'}
                                        </span>
                                    </td>
                                    <td className="p-3 text-sm text-gray-400">
                                        {item.preferred_supplier?.name || '-'}
                                    </td>
                                    <td className="p-3">
                                        <Button size="sm" variant="secondary" className="flex items-center gap-1">
                                            <ShoppingCart size={14} /> Order
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                            {stocks.length === 0 && !loading && (
                                <tr>
                                    <td colSpan={6} className="p-8 text-center text-gray-500">
                                        No inventory items found. Upload a JSON file to seed data.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}
