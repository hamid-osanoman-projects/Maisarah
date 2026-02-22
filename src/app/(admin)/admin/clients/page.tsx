'use client';

import { useState, useEffect } from 'react';
import { Users, Search, Filter, MoreVertical, CheckCircle2, Clock, AlertCircle, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { PDFDownloadLink, pdf } from '@react-pdf/renderer';
import { FinancialReportPdf } from '@/components/documents/FinancialReportPdf';
import { initiateThawaniCheckout } from '@/lib/actions/payment';
import { inviteClientAction } from '@/app/actions/onboarding';
import { getLeadsAction, updateLeadStatusAction } from '@/app/actions/leads';

export default function ClientManagement() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedClient, setSelectedClient] = useState<any>(null);
    const [isOnboarding, setIsOnboarding] = useState(false);
    const [loading, setLoading] = useState(true);
    const [clients, setClients] = useState<any[]>([]);
    const [leads, setLeads] = useState<any[]>([]);
    const [activeTab, setActiveTab] = useState<'clients' | 'leads'>('clients');

    // Onboarding Form State
    const [newClient, setNewClient] = useState({
        email: '',
        fullName: '',
        companyName: '',
        serviceType: 'External Audit',
        phone: ''
    });

    const handleOnboard = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const result = await inviteClientAction({
                email: newClient.email,
                fullName: newClient.fullName,
                companyName: newClient.companyName,
                phone: newClient.phone,
                serviceType: newClient.serviceType,
            });

            if (!result.success) throw new Error(result.error);

            alert(`Success! Invitation sent to: ${newClient.email}. \n\nThe client will receive an email to set their own password and access the portal.`);

            setIsOnboarding(false);
            setNewClient({ email: '', fullName: '', companyName: '', serviceType: 'External Audit', phone: '' });
            fetchClients();
        } catch (err: any) {
            alert('Onboarding failed: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    // Fetch clients from Supabase
    const fetchClients = async () => {
        setLoading(true);
        try {
            // 1. Fetch Projects with Profiles and Documents (These have direct FKs)
            const { data: projectData, error: projError } = await supabase
                .from('projects')
                .select(`
                    *,
                    profiles!client_id(full_name, company_name, phone_number, role),
                    documents(*)
                `);

            if (projError) throw projError;

            // 2. Fetch all Invoices separately
            const { data: invoiceData, error: invFetchError } = await supabase
                .from('invoices')
                .select('*');

            if (invFetchError) throw invFetchError;

            if (projectData) {
                const formattedClients = projectData.map((project: any) => {
                    // Match invoices to this client in memory
                    const clientInvoices = invoiceData?.filter(inv => inv.client_id === project.client_id) || [];

                    const totalPaid = clientInvoices
                        .filter((inv: any) => inv.status === 'Paid')
                        .reduce((sum: number, inv: any) => sum + (inv.amount || 0), 0);

                    const hasUnpaid = clientInvoices.some((inv: any) => inv.status === 'Unpaid');

                    return {
                        id: project.id,
                        client_id: project.client_id,
                        name: project.profiles?.company_name || 'Individual Client',
                        contact: project.profiles?.full_name || 'Ahmed Al-Farsi',
                        email: project.profiles?.email || 'N/A',
                        status: project.status,
                        progress: project.progress,
                        type: project.type,
                        amount: project.amount || 0,
                        docCount: project.documents?.length || 0,
                        documents: project.documents || [],
                        invoices: clientInvoices,
                        paidAmount: totalPaid,
                        isPaid: !hasUnpaid && totalPaid > 0,
                        hasPendingInvoice: hasUnpaid
                    };
                });
                setClients(formattedClients);
            }
        } catch (err: any) {
            console.error("Fetch Error:", err);
            alert("Database Error: " + err.message);
        } finally {
            setLoading(false);
        }
    };

    const fetchLeads = async () => {
        setLoading(true);
        const result = await getLeadsAction();
        if (result.success) {
            setLeads(result.data || []);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchClients();
        fetchLeads();
    }, []);

    const saveStatusUpdate = async () => {
        if (!selectedClient) return;

        setLoading(true);

        try {
            // 1. Update Project Status in Database
            const { error: projectError } = await supabase
                .from('projects')
                .update({
                    status: selectedClient.status,
                    progress: selectedClient.progress,
                    last_update: new Date().toISOString()
                })
                .eq('id', selectedClient.id);

            if (projectError) throw projectError;

            // 2. Generate PDF Certificate in background
            const blob = await pdf(
                <FinancialReportPdf
                    clientName={selectedClient.name}
                    projectName={selectedClient.type}
                    reportType="Status Update Certificate"
                    date={new Date().toLocaleDateString()}
                    summary={`This automated certificate confirms the project status update to ${selectedClient.progress}%.`}
                />
            ).toBlob();

            const fileName = `status_${selectedClient.id}_${Date.now()}.pdf`;

            // 3. Upload to Supabase Storage
            const { data: uploadData, error: uploadError } = await supabase.storage
                .from('documents')
                .upload(fileName, blob);

            if (uploadError) throw uploadError;

            // 4. Record Document in Database
            const { data: publicURL } = supabase.storage.from('documents').getPublicUrl(fileName);

            const { error: docError } = await supabase
                .from('documents')
                .insert({
                    project_id: selectedClient.id,
                    client_id: selectedClient.client_id, // Ensure this field exists in your state
                    file_name: `Status Update - ${selectedClient.progress}%`,
                    file_url: publicURL.publicUrl,
                    file_size: `${(blob.size / 1024).toFixed(1)} KB`,
                    category: 'Report'
                });

            if (docError) throw docError;

            alert('Progress saved and Certificate uploaded to Client Portal!');
            setSelectedClient(null);
            fetchClients();
        } catch (err: any) {
            alert('Error in automation: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    const updateClientStatusState = (field: string, value: any) => {
        setSelectedClient({ ...selectedClient, [field]: value });
    };

    const generatePaymentLink = async (currentAmount: number, client: any) => {
        let amount = currentAmount;
        if (!amount || amount === 0) {
            const input = prompt("Enter the Professional Fee amount (OMR):", "450.000");
            if (!input) return;
            amount = parseFloat(input);
        }

        setLoading(true);
        try {
            // 1. Create Invoice record FIRST to get its ID
            const { data: invoice, error: invError } = await supabase
                .from('invoices')
                .insert({
                    client_id: client.client_id,
                    amount: amount,
                    description: `${client.type} Service Fee`,
                    status: 'Unpaid'
                })
                .select()
                .single();

            if (invError) throw invError;

            // 2. Create Session via Secure Server Action
            const session = await initiateThawaniCheckout({
                clientName: client.name,
                clientEmail: client.contact,
                amount: amount,
                orderId: invoice.id,
                projectName: client.type
            });

            if (session.success) {
                // 3. Update Invoice with the actual link
                await supabase
                    .from('invoices')
                    .update({ payment_link: session.url })
                    .eq('id', invoice.id);

                alert(`Thawani Payment Link Generated!\n\nThe invoice has been added to the Client Portal.\n\nRef: ${invoice.id.substring(0, 8)}`);
                setSelectedClient(null); // Close modal
            }
        } catch (err: any) {
            alert('Payment Integration Error: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleApproveLead = async (lead: any) => {
        if (!confirm(`Are you sure you want to approve ${lead.full_name} from ${lead.company_name}? This will create their portal account and send credentials.`)) return;

        setLoading(true);
        try {
            // 1. Send Invitation (Auth + Profile + Project)
            const result = await inviteClientAction({
                email: lead.email,
                fullName: lead.full_name,
                companyName: lead.company_name, // Fixed param name if needed, checking onboarding.ts
                phone: lead.phone,
                serviceType: lead.service_type || 'External Audit'
            });

            if (!result.success) throw new Error(result.error);

            // 2. Update Lead Status
            await updateLeadStatusAction(lead.id, 'approved');

            alert('Client approved and onboarded successfully!');
            fetchLeads();
            fetchClients();
        } catch (err: any) {
            alert('Approval failed: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleRejectLead = async (leadId: string) => {
        if (!confirm('Are you sure you want to reject this application?')) return;
        setLoading(true);
        try {
            await updateLeadStatusAction(leadId, 'rejected');
            fetchLeads();
        } catch (err: any) {
            alert('Operation failed');
        } finally {
            setLoading(false);
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'Completed': return <CheckCircle2 size={16} className="text-green-500" />;
            case 'In Progress': return <Clock size={16} className="text-amber-500" />;
            default: return <AlertCircle size={16} className="text-red-500" />;
        }
    };

    return (
        <div className="p-10 bg-gray-50 min-h-screen relative">
            {/* Onboarding Modal */}
            {isOnboarding && (
                <div className="fixed inset-0 bg-primary/20 backdrop-blur-sm z-[100] flex items-center justify-center p-8">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white max-w-2xl w-full rounded-[40px] shadow-2xl border border-gray-100 overflow-hidden"
                    >
                        <div className="bg-primary p-8 text-white flex justify-between items-center">
                            <div>
                                <h2 className="text-2xl font-bold font-amiri">Onboard New Client</h2>
                                <p className="text-xs opacity-60 uppercase tracking-widest mt-1">Create Access Credentials</p>
                            </div>
                            <button onClick={() => setIsOnboarding(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                                <AlertCircle className="rotate-45" />
                            </button>
                        </div>

                        <form onSubmit={handleOnboard} className="p-8 space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Full Name</label>
                                    <input
                                        required
                                        className="w-full bg-gray-50 border-gray-100 rounded-2xl p-4 font-bold outline-none focus:ring-2 focus:ring-primary/20"
                                        placeholder="Salim Al-Said"
                                        value={newClient.fullName}
                                        onChange={e => setNewClient({ ...newClient, fullName: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Company Name</label>
                                    <input
                                        required
                                        className="w-full bg-gray-50 border-gray-100 rounded-2xl p-4 font-bold outline-none focus:ring-2 focus:ring-primary/20"
                                        placeholder="Al-Said Enterprise"
                                        value={newClient.companyName}
                                        onChange={e => setNewClient({ ...newClient, companyName: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Email (Login ID)</label>
                                <input
                                    type="email"
                                    required
                                    className="w-full bg-gray-50 border-gray-100 rounded-2xl p-4 font-bold outline-none focus:ring-2 focus:ring-primary/20"
                                    placeholder="salim@company.om"
                                    value={newClient.email}
                                    onChange={e => setNewClient({ ...newClient, email: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Phone Number</label>
                                    <input
                                        className="w-full bg-gray-50 border-gray-100 rounded-2xl p-4 font-bold outline-none focus:ring-2 focus:ring-primary/20"
                                        placeholder="+968"
                                        value={newClient.phone}
                                        onChange={e => setNewClient({ ...newClient, phone: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Initial Service</label>
                                    <select
                                        className="w-full bg-gray-50 border-gray-100 rounded-2xl p-4 font-bold outline-none focus:ring-2 focus:ring-primary/20"
                                        value={newClient.serviceType}
                                        onChange={e => setNewClient({ ...newClient, serviceType: e.target.value })}
                                    >
                                        <option>External Audit</option>
                                        <option>VAT Consultancy</option>
                                        <option>E-Invoicing</option>
                                        <option>Risk Advisory</option>
                                    </select>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-gray-50">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-primary text-white font-bold py-5 rounded-2xl hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 disabled:opacity-50"
                                >
                                    {loading ? 'Processing Onboarding...' : 'Create Account & Email Credentials'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}

            {/* Update Modal */}
            {selectedClient && (
                <div className="fixed inset-0 bg-primary/20 backdrop-blur-sm z-[100] flex items-center justify-center p-8">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white max-w-xl w-full rounded-[40px] shadow-2xl border border-gray-100 overflow-hidden"
                    >
                        <div className="bg-primary p-8 text-white flex justify-between items-center">
                            <div>
                                <h2 className="text-2xl font-bold font-amiri">Manage Case: {selectedClient.name}</h2>
                                <p className="text-xs opacity-60 uppercase tracking-widest mt-1">Ref ID: {selectedClient.id}</p>
                            </div>
                            <button onClick={() => setSelectedClient(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                                <AlertCircle className="rotate-45" />
                            </button>
                        </div>

                        <div className="p-8 space-y-8 max-h-[70vh] overflow-y-auto">
                            {/* Combined Info Grid */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-gray-50 p-4 rounded-2xl">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Contact Email</p>
                                    <p className="font-bold text-gray-900 truncate">{selectedClient.email}</p>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-2xl">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Service</p>
                                    <p className="font-bold text-primary">{selectedClient.type}</p>
                                </div>
                            </div>

                            {/* Progress Control */}
                            <div>
                                <div className="flex justify-between items-end mb-4">
                                    <label className="text-sm font-black text-gray-400 uppercase tracking-widest">Work Progress</label>
                                    <span className="text-2xl font-bold text-primary">{selectedClient.progress}%</span>
                                </div>
                                <input
                                    type="range"
                                    min="0" max="100"
                                    value={selectedClient.progress}
                                    onChange={(e) => updateClientStatusState('progress', parseInt(e.target.value))}
                                    className="w-full h-2 bg-gray-100 rounded-full appearance-none accent-primary cursor-pointer"
                                />
                            </div>

                            {/* Document History */}
                            <div>
                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-4 flex justify-between">
                                    Client Attachments
                                    <span className="text-primary">{selectedClient.documents?.length || 0} Total</span>
                                </label>
                                <div className="space-y-2">
                                    {selectedClient.documents?.length > 0 ? selectedClient.documents.map((doc: any, i: number) => (
                                        <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-primary shadow-sm">
                                                    <Search size={16} />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-gray-900">{doc.file_name}</p>
                                                    <p className="text-[10px] text-gray-400 font-bold uppercase">{new Date(doc.created_at).toLocaleDateString()} • {doc.file_size}</p>
                                                </div>
                                            </div>
                                            <a href={doc.file_url} target="_blank" className="p-2 hover:bg-white rounded-lg text-gray-400 hover:text-primary transition-all">
                                                <CreditCard size={16} />
                                            </a>
                                        </div>
                                    )) : (
                                        <p className="text-center py-6 text-gray-300 text-xs italic border-2 border-dashed border-gray-50 rounded-2xl">No documents uploaded yet.</p>
                                    )}
                                </div>
                            </div>

                            {/* Financial History */}
                            <div>
                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-4 flex justify-between">
                                    Invoicing & Settlement
                                    <span className="text-primary">Paid: {selectedClient.paidAmount.toFixed(3)} OMR</span>
                                </label>
                                <div className="space-y-2">
                                    {selectedClient.invoices?.length > 0 ? selectedClient.invoices.map((inv: any, i: number) => (
                                        <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                                            <div>
                                                <p className="text-sm font-bold text-gray-900">{inv.description}</p>
                                                <p className="text-[10px] font-black text-gray-500 uppercase">{inv.amount.toFixed(3)} OMR</p>
                                            </div>
                                            <div className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${inv.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                                {inv.status}
                                            </div>
                                        </div>
                                    )) : (
                                        <p className="text-center py-6 text-gray-300 text-xs italic border-2 border-dashed border-gray-50 rounded-2xl">No invoices generated.</p>
                                    )}
                                </div>
                            </div>

                            {/* Status Select */}
                            <div>
                                <label className="text-sm font-black text-gray-400 uppercase tracking-widest block mb-4">Internal Status</label>
                                <select
                                    value={selectedClient.status}
                                    onChange={(e) => updateClientStatusState('status', e.target.value)}
                                    className="w-full bg-gray-50 border-gray-100 rounded-2xl p-4 font-bold text-gray-700 outline-none focus:ring-2 focus:ring-primary/20"
                                >
                                    <option>Awaiting Documents</option>
                                    <option>In Progress</option>
                                    <option>Review Phase</option>
                                    <option>Completed</option>
                                    <option>Archived</option>
                                </select>
                            </div>

                            {/* Action Buttons */}
                            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-50">
                                <button
                                    onClick={() => generatePaymentLink(selectedClient.amount, selectedClient)}
                                    className="bg-primary/5 text-primary font-bold py-4 rounded-2xl hover:bg-primary/10 transition-all flex items-center justify-center gap-2 border border-primary/10"
                                >
                                    <CreditCard size={18} />
                                    Thawani Link
                                </button>
                                <PDFDownloadLink
                                    document={
                                        <FinancialReportPdf
                                            clientName={selectedClient.name}
                                            projectName={selectedClient.type}
                                            reportType="Interim Status Certificate"
                                            date={new Date().toLocaleDateString()}
                                            summary={`This certificate confirms that the ${selectedClient.type} for ${selectedClient.name} is currently ${selectedClient.progress}% complete as of today. Our team is actively working on the final review phase.`}
                                        />
                                    }
                                    fileName={`Maisarah_Status_${selectedClient.name.replace(/\s+/g, '_')}.pdf`}
                                    className="bg-gray-900 text-white font-bold py-4 rounded-2xl hover:bg-black transition-all shadow-xl flex items-center justify-center gap-2"
                                >
                                    {/* @ts-ignore */}
                                    {({ loading }) => (loading ? 'Preparing...' : 'Generate Certificate')}
                                </PDFDownloadLink>
                            </div>

                            <button
                                onClick={saveStatusUpdate}
                                className="w-full mt-4 bg-primary text-white font-bold py-4 rounded-2xl hover:bg-primary/90 transition-all shadow-xl shadow-primary/20"
                            >
                                Save Progress Changes
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}

            <div className="flex justify-between items-end mb-10">
                <div>
                    <h1 className="text-4xl font-bold font-amiri text-primary mb-2">Client Portfolio</h1>
                    <p className="text-gray-500">Manage your verified clients and track service delivery.</p>
                </div>
                <button
                    onClick={() => setIsOnboarding(true)}
                    className="bg-primary text-white font-bold px-6 py-3 rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                >
                    Onboard New Client
                </button>
            </div>

            <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row gap-8 items-center justify-between bg-gray-50/10">
                    <div className="flex gap-4">
                        <button
                            onClick={() => setActiveTab('clients')}
                            className={`px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'clients' ? 'bg-primary text-white shadow-lg' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}`}
                        >
                            Verified Portfolio
                        </button>
                        <button
                            onClick={() => setActiveTab('leads')}
                            className={`px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all relative ${activeTab === 'leads' ? 'bg-primary text-white shadow-lg' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}`}
                        >
                            Incoming Requests
                            {leads.filter(l => l.status === 'pending').length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] border-2 border-white">
                                    {leads.filter(l => l.status === 'pending').length}
                                </span>
                            )}
                        </button>
                    </div>
                    <div className="flex flex-col md:flex-row gap-4 items-center">
                        <div className="relative w-full md:w-80">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 pl-11 outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <Search className="absolute left-4 top-3.5 text-gray-300" size={18} />
                        </div>
                    </div>
                </div>

                {activeTab === 'clients' ? (

                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50">
                                <th className="p-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Company Name</th>
                                <th className="p-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Service Type</th>
                                <th className="p-6 text-xs font-bold text-gray-400 uppercase tracking-widest text-center">Docs</th>
                                <th className="p-6 text-xs font-bold text-gray-400 uppercase tracking-widest text-center">Payment</th>
                                <th className="p-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Status / Progress</th>
                                <th className="p-6 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {clients.map((client) => (
                                <tr key={client.id} className="hover:bg-gray-50/80 transition-colors cursor-pointer" onClick={() => setSelectedClient(client)}>
                                    <td className="p-6">
                                        <p className="font-bold text-gray-900">{client.name}</p>
                                        <div className="flex flex-col mt-1">
                                            <span className="text-xs text-primary font-bold">{client.contact}</span>
                                            <span className="text-[10px] text-gray-400 font-medium">{client.email}</span>
                                        </div>
                                    </td>
                                    <td className="p-6 text-sm font-bold text-primary italic">
                                        {client.type}
                                    </td>
                                    <td className="p-6 text-center">
                                        <div className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-black inline-block">
                                            {client.docCount || 0} Files
                                        </div>
                                    </td>
                                    <td className="p-6 text-center">
                                        {client.hasPendingInvoice ? (
                                            <div className="bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-xs font-black border border-amber-100 italic">
                                                Pending
                                            </div>
                                        ) : client.paidAmount > 0 ? (
                                            <div className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-black border border-green-100">
                                                Paid {client.paidAmount.toFixed(3)} OMR
                                            </div>
                                        ) : (
                                            <span className="text-gray-300 text-xs">—</span>
                                        )}
                                    </td>
                                    <td className="p-6">
                                        <div className="flex items-center gap-2 mb-2">
                                            {getStatusIcon(client.status)}
                                            <span className="text-sm font-bold text-gray-700">{client.status}</span>
                                            <span className="text-xs text-gray-400 ml-auto font-black">{client.progress}%</span>
                                        </div>
                                        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full transition-all duration-1000 ${client.progress === 100 ? 'bg-green-500' : 'bg-amber-500'}`}
                                                style={{ width: `${client.progress}%` }}
                                            />
                                        </div>
                                    </td>
                                    <td className="p-6 text-right">
                                        <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors text-gray-400">
                                            <MoreVertical size={20} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50">
                                <th className="p-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Applicant</th>
                                <th className="p-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Requested Service</th>
                                <th className="p-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Phone</th>
                                <th className="p-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Applied On</th>
                                <th className="p-6 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Review</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {leads.filter(l => l.status === 'pending').map((lead) => (
                                <tr key={lead.id} className="hover:bg-gray-50/80 transition-colors">
                                    <td className="p-6">
                                        <p className="font-bold text-gray-900">{lead.company_name}</p>
                                        <p className="text-xs text-gray-400 mt-1 font-bold">{lead.full_name} • {lead.email}</p>
                                    </td>
                                    <td className="p-6">
                                        <span className="bg-primary/5 text-primary text-[10px] font-black uppercase px-3 py-1 rounded-full">
                                            {lead.service_type}
                                        </span>
                                    </td>
                                    <td className="p-6 text-sm font-bold text-gray-600">
                                        {lead.phone}
                                    </td>
                                    <td className="p-6 text-sm text-gray-400">
                                        {new Date(lead.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="p-6 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() => handleRejectLead(lead.id)}
                                                className="px-4 py-2 border border-gray-100 rounded-lg text-[10px] font-black uppercase text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all"
                                            >
                                                Reject
                                            </button>
                                            <button
                                                onClick={() => handleApproveLead(lead)}
                                                className="px-4 py-2 bg-primary text-white rounded-lg text-[10px] font-black uppercase shadow-lg shadow-primary/20 hover:scale-105 transition-all"
                                            >
                                                Approve & Onboard
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {leads.filter(l => l.status === 'pending').length === 0 && (
                                <tr>
                                    <td colSpan={5} className="p-12 text-center text-gray-300 italic">No pending registration requests.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
