import { useState, useEffect } from 'react';
import { CreditCard, Receipt, FileText, CheckCircle, AlertCircle, Printer, Loader } from 'lucide-react';
import api from '../../api/axios';
import useAuthStore from '../../store/authStore';
import PaymentReceipt from '../../components/finance/PaymentReceipt';
import { formatDateDDMMYYYY } from '../../utils/helpers';

export default function MyPaymentsPage() {
  const { user } = useAuthStore();
  const [summary, setSummary] = useState({ totalDue: 0, totalPaid: 0, dueInvoices: 0 });
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedInvoices, setSelectedInvoices] = useState([]);
  
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);
  const [receiptData, setReceiptData] = useState({ invoice: null, payment: null });
  
  const [paymentForm, setPaymentForm] = useState({
    method: 'bkash',
    transactionReference: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [summaryRes, invoicesRes] = await Promise.all([
        api.get('/finance/my-student-summary').catch(err => {
          console.error('Error fetching summary:', err);
          return { data: { success: false, data: { totalDue: 0, totalPaid: 0, dueInvoices: 0 } } };
        }),
        api.get('/finance/invoices').catch(err => {
          console.error('Error fetching invoices:', err);
          return { data: { success: false, data: { invoices: [] } } };
        })
      ]);
      
      if (summaryRes?.data?.success && summaryRes?.data?.data) {
        setSummary(summaryRes.data.data);
      }
      if (invoicesRes?.data?.success && invoicesRes?.data?.data) {
        setInvoices(invoicesRes.data.data.invoices || []);
      }
    } catch (error) {
      console.error('Error fetching student finance data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectInvoice = (invoiceId) => {
    setSelectedInvoices(prev => 
      prev.includes(invoiceId) ? prev.filter(id => id !== invoiceId) : [...prev, invoiceId]
    );
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedInvoices(invoices.filter(i => i.balance > 0).map(i => i._id));
    } else {
      setSelectedInvoices([]);
    }
  };

  const getTotalSelectedDue = () => {
    return invoices
      .filter(inv => selectedInvoices.includes(inv._id))
      .reduce((sum, inv) => sum + inv.balance, 0);
  };

  const handleSubmitPayment = async (e) => {
    e.preventDefault();
    if (selectedInvoices.length === 0) return alert('কোনো ইনভয়েস নির্বাচন করা হয়নি');
    if (['bkash', 'rocket', 'nagad'].includes(paymentForm.method) && !paymentForm.transactionReference) {
      return alert('ট্রানজেকশন আইডি আবশ্যক');
    }

    try {
      setSubmitting(true);
      const res = await api.post('/finance/payments/bulk', {
        invoiceIds: selectedInvoices,
        totalAmount: getTotalSelectedDue(),
        method: paymentForm.method,
        transactionReference: paymentForm.transactionReference
      });
      if (res.data.success) {
        alert(res.data.message);
        setIsPaymentModalOpen(false);
        setPaymentForm({ method: 'bkash', transactionReference: '' });
        setSelectedInvoices([]);
        fetchData();
      }
    } catch (error) {
      alert(error.response?.data?.message || 'পেমেন্ট সাবমিট করতে ব্যর্থ হয়েছে');
    } finally {
      setSubmitting(false);
    }
  };

  const viewReceipt = (invoice, payment) => {
    setReceiptData({ invoice, payment });
    setIsReceiptModalOpen(true);
  };

  if (loading) {
    return (
      <div className="flex-center h-64">
        <Loader className="animate-spin text-primary" size={32} />
      </div>
    );
  }

  const unpaidInvoices = invoices.filter(inv => inv.balance > 0);
  const paidInvoices = invoices.filter(inv => inv.paidTotal > 0);

  const allPayments = invoices.flatMap(inv => {
    if (inv.payments && inv.payments.length > 0) {
      return inv.payments.map(p => ({ ...p, invoice: inv }));
    }
    if (inv.paidTotal > 0) {
      return [{
        _id: `inv-paid-${inv._id}`,
        amount: inv.paidTotal,
        method: inv.discountType || 'ক্যাশ / পেইড',
        transactionReference: inv.invoiceNumber,
        createdAt: inv.issueDate || inv.createdAt,
        status: 'success',
        invoice: inv
      }];
    }
    return [];
  });

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-8 fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
          <CreditCard className="text-primary" size={28} />
          আমার পেমেন্ট
        </h1>
        <p className="text-slate-500 mt-1">পেমেন্ট স্ট্যাটাস এবং নতুন পেমেন্ট করুন</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6 border-t-4 border-rose-500">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">মোট বকেয়া</p>
              <h3 className="text-3xl font-bold text-slate-800">৳ {summary.totalDue?.toLocaleString()}</h3>
            </div>
            <div className="p-3 bg-rose-50 text-rose-600 rounded-full">
              <AlertCircle size={24} />
            </div>
          </div>
          <p className="text-sm text-slate-500 mt-4">{summary.dueInvoices} টি ইনভয়েস বকেয়া রয়েছে</p>
        </div>

        <div className="card p-6 border-t-4 border-emerald-500">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">মোট পরিশোধিত</p>
              <h3 className="text-3xl font-bold text-slate-800">৳ {summary.totalPaid?.toLocaleString()}</h3>
            </div>
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-full">
              <CheckCircle size={24} />
            </div>
          </div>
          <p className="text-sm text-slate-500 mt-4">সকল পরিশোধিত পেমেন্ট</p>
        </div>
        
        <div className="card p-6 bg-gradient-to-br from-primary/90 to-primary text-white border-0">
          <div className="flex flex-col h-full justify-between">
            <div>
              <p className="text-primary-50 text-sm mb-1">পরবর্তী পেমেন্টের তারিখ</p>
              <h3 className="text-2xl font-bold">
                {summary.upcomingDueDate ? new Date(summary.upcomingDueDate).toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' }) : 'কোনো বকেয়া নেই'}
              </h3>
            </div>
            {summary.totalDue > 0 && (
              <button 
                onClick={() => setIsPaymentModalOpen(true)}
                className="mt-4 bg-white text-primary font-semibold py-2 px-4 rounded-lg hover:bg-slate-50 transition-colors w-full"
              >
                এখনই পে করুন
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Unpaid Invoices */}
      {unpaidInvoices.length > 0 && (
        <div className="card" style={{ overflow: 'hidden' }}>
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-slate-800">বকেয়া ইনভয়েস সমূহ</h2>
            {selectedInvoices.length > 0 && (
              <button 
                onClick={() => setIsPaymentModalOpen(true)}
                className="btn btn-primary"
              >
                নির্বাচিত {selectedInvoices.length}টি পে করুন (৳ {getTotalSelectedDue()})
              </button>
            )}
          </div>
          
          <div className="mobile-cards mypayments-mobile-cards">
            {unpaidInvoices.map(inv => (
              <div key={inv._id} className="mobile-card-item" style={selectedInvoices.includes(inv._id) ? { border: '1.5px solid var(--primary-500)' } : undefined}>
                <div className="mobile-card-top">
                  <input
                    type="checkbox"
                    checked={selectedInvoices.includes(inv._id)}
                    onChange={() => handleSelectInvoice(inv._id)}
                    style={{ width: '18px', height: '18px', marginTop: '4px', cursor: 'pointer', flexShrink: 0 }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '6px' }}>
                      <h4 className="mobile-card-name">{inv.title}</h4>
                      <span style={{ fontSize: '0.7rem', fontWeight: 700, padding: '2px 8px', borderRadius: '999px', background: 'rgba(239,68,68,0.12)', color: '#b91c1c', flexShrink: 0 }}>বকেয়া</span>
                    </div>
                    <div className="mobile-card-sub">{inv.invoiceNumber} • {inv.student?.user?.firstName || user?.firstName} {inv.student?.user?.lastName || user?.lastName}</div>
                  </div>
                </div>
                <div className="mobile-info-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                  <div><span className="lbl">শেষ তারিখ</span><span className="val">{formatDateDDMMYYYY(inv.dueDate)}</span></div>
                  <div><span className="lbl">মোট বিল</span><span className="val">৳ {inv.payableTotal}</span></div>
                  <div><span className="lbl">বকেয়া</span><span className="val" style={{ color: '#e11d48' }}>৳ {inv.balance}</span></div>
                </div>
              </div>
            ))}
          </div>
          <div className="desktop-table-view table-responsive" style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch', width: '100%' }}>
            <table className="table" style={{ minWidth: '650px', width: '100%' }}>
              <thead>
                <tr>
                  <th style={{ width: '40px' }}>
                    <input 
                      type="checkbox" 
                      className="rounded border-slate-300 text-primary focus:ring-primary"
                      checked={selectedInvoices.length === unpaidInvoices.length && unpaidInvoices.length > 0}
                      onChange={handleSelectAll}
                    />
                  </th>
                  <th style={{ whiteSpace: 'nowrap' }}>বিবরণ</th>
                  <th style={{ whiteSpace: 'nowrap' }}>ছাত্রের নাম</th>
                  <th style={{ whiteSpace: 'nowrap' }}>শেষ তারিখ</th>
                  <th style={{ whiteSpace: 'nowrap' }}>মোট বিল</th>
                  <th style={{ whiteSpace: 'nowrap' }}>বকেয়া</th>
                  <th style={{ whiteSpace: 'nowrap' }}>স্ট্যাটাস</th>
                </tr>
              </thead>
              <tbody>
                {unpaidInvoices.map(inv => (
                  <tr key={inv._id}>
                    <td>
                      <input 
                        type="checkbox" 
                        className="rounded border-slate-300 text-primary focus:ring-primary"
                        checked={selectedInvoices.includes(inv._id)}
                        onChange={() => handleSelectInvoice(inv._id)}
                      />
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <div className="font-medium text-slate-800">{inv.title}</div>
                      <div className="text-xs text-slate-500">{inv.invoiceNumber}</div>
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>{inv.student?.user?.firstName || user?.firstName} {inv.student?.user?.lastName || user?.lastName}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>{formatDateDDMMYYYY(inv.dueDate)}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>৳ {inv.payableTotal}</td>
                    <td style={{ whiteSpace: 'nowrap' }} className="font-semibold text-rose-600">৳ {inv.balance}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <span className="px-2 py-1 bg-rose-50 text-rose-600 text-xs rounded-full font-medium border border-rose-100">
                        বকেয়া
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Payment History / Receipts */}
      <div className="card">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-lg font-semibold text-slate-800">পেমেন্ট হিস্ট্রি ও রশিদ</h2>
        </div>
        
        <div className="mobile-cards mypayments-history-cards">
          {allPayments.length > 0 ? allPayments.map(payment => {
            const inv = payment.invoice || {};
            const badge = payment.status === 'success'
              ? { label: 'পরিশোধিত', bg: 'rgba(16,185,129,0.14)', color: '#047857' }
              : payment.status === 'pending'
              ? { label: 'অপেক্ষাধীন', bg: 'rgba(245,158,11,0.16)', color: '#b45309' }
              : { label: 'বাতিল', bg: 'rgba(239,68,68,0.12)', color: '#b91c1c' };
            return (
              <div key={payment._id} className="mobile-card-item">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '6px' }}>
                  <div style={{ minWidth: 0 }}>
                    <h4 className="mobile-card-name">{inv.title || 'পেমেন্ট'}</h4>
                    <div className="mobile-card-sub">ইনভয়েস: {inv.invoiceNumber || '—'}</div>
                  </div>
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, padding: '2px 8px', borderRadius: '999px', background: badge.bg, color: badge.color, flexShrink: 0 }}>{badge.label}</span>
                </div>
                <div className="mobile-info-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                  <div><span className="lbl">তারিখ</span><span className="val">{formatDateDDMMYYYY(payment.createdAt || payment.paymentDate)}</span></div>
                  <div><span className="lbl">ট্রানজেকশন</span><span className="val" style={{ textTransform: 'uppercase' }}>{payment.method || 'CASH'}</span></div>
                  <div><span className="lbl">জমা দেওয়া হয়েছে</span><span className="val" style={{ color: '#059669' }}>৳ {payment.amount}</span></div>
                </div>
                {payment.transactionReference && (
                  <div className="mobile-card-sub" style={{ marginTop: 0 }}>TxnID: {payment.transactionReference}</div>
                )}
                {payment.status === 'success' && (
                  <div className="mobile-card-actions">
                    <button className="btn btn-secondary btn-sm" onClick={() => viewReceipt(inv, payment)}>
                      <Receipt size={14} /> রশিদ দেখুন
                    </button>
                  </div>
                )}
              </div>
            );
          }) : (
            <div style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>কোনো পেমেন্ট রেকর্ড পাওয়া যায়নি</div>
          )}
        </div>
        <div className="desktop-table-view table-responsive" style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch', width: '100%' }}>
          <table className="table" style={{ minWidth: '650px', width: '100%' }}>
            <thead>
              <tr>
                <th style={{ whiteSpace: 'nowrap' }}>বিবরণ</th>
                <th style={{ whiteSpace: 'nowrap' }}>তারিখ</th>
                <th style={{ whiteSpace: 'nowrap' }}>ট্রানজেকশন</th>
                <th style={{ whiteSpace: 'nowrap' }}>জমা দেওয়া হয়েছে</th>
                <th style={{ whiteSpace: 'nowrap' }}>স্ট্যাটাস</th>
                <th className="text-right" style={{ whiteSpace: 'nowrap' }}>রশিদ</th>
              </tr>
            </thead>
            <tbody>
              {allPayments.map(payment => {
                const inv = payment.invoice || {};
                return (
                  <tr key={payment._id}>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <div className="font-medium text-slate-800">{inv.title || 'পেমেন্ট'}</div>
                      <div className="text-xs text-slate-500">ইনভয়েস: {inv.invoiceNumber || '—'}</div>
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>{formatDateDDMMYYYY(payment.createdAt || payment.paymentDate)}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <span className="text-sm font-medium uppercase">{payment.method || 'CASH'}</span>
                      {payment.transactionReference && (
                        <span className="block text-xs text-slate-500">{payment.transactionReference}</span>
                      )}
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }} className="font-semibold text-emerald-600">৳ {payment.amount}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      {payment.status === 'success' ? (
                        <span className="px-2 py-1 bg-emerald-50 text-emerald-600 text-xs rounded-full font-medium border border-emerald-100">
                          পরিশোধিত
                        </span>
                      ) : payment.status === 'pending' ? (
                        <span className="px-2 py-1 bg-amber-50 text-amber-600 text-xs rounded-full font-medium border border-amber-100">
                          অপেক্ষাধীন
                        </span>
                      ) : (
                        <span className="px-2 py-1 bg-rose-50 text-rose-600 text-xs rounded-full font-medium border border-rose-100">
                          বাতিল
                        </span>
                      )}
                    </td>
                    <td className="text-right" style={{ whiteSpace: 'nowrap' }}>
                      {payment.status === 'success' && (
                        <button 
                          onClick={() => viewReceipt(inv, payment)}
                          className="p-2 text-primary hover:bg-primary-50 rounded-lg transition-colors"
                          title="রশিদ দেখুন"
                        >
                          <Receipt size={18} />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
              {allPayments.length === 0 && (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-slate-500">
                    কোনো পেমেন্ট রেকর্ড পাওয়া যায়নি
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bulk Payment Modal */}
      {isPaymentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold text-slate-800">পেমেন্ট করুন</h2>
              <p className="text-sm text-slate-500 mt-1">নির্বাচিত {selectedInvoices.length}টি ইনভয়েসের জন্য</p>
            </div>
            
            <form onSubmit={handleSubmitPayment} className="p-6 space-y-5">
              <div className="bg-slate-50 p-4 rounded-lg flex justify-between items-center mb-6 border border-slate-100">
                <span className="text-slate-600 font-medium">মোট প্রদেয়:</span>
                <span className="text-2xl font-bold text-primary">৳ {getTotalSelectedDue().toLocaleString()}</span>
              </div>
              
              <div className="form-group">
                <label className="form-label">পেমেন্ট পদ্ধতি</label>
                <select 
                  className="form-control"
                  value={paymentForm.method}
                  onChange={(e) => setPaymentForm({...paymentForm, method: e.target.value})}
                  required
                >
                  <option value="bkash">bKash</option>
                  <option value="nagad">Nagad</option>
                  <option value="rocket">Rocket</option>
                </select>
              </div>
              
              <div className="form-group">
                <label className="form-label">ট্রানজেকশন আইডি (TxnID)</label>
                <input 
                  type="text"
                  className="form-control"
                  placeholder="যেমন: 8N7A6D5E"
                  value={paymentForm.transactionReference}
                  onChange={(e) => setPaymentForm({...paymentForm, transactionReference: e.target.value})}
                  required
                />
                <p className="text-xs text-slate-500 mt-1">
                  দয়া করে সঠিক ট্রানজেকশন আইডি প্রদান করুন। অ্যাডমিন যাচাই করার পর আপনার পেমেন্ট নিশ্চিত হবে।
                </p>
              </div>
              
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button 
                  type="button" 
                  onClick={() => setIsPaymentModalOpen(false)}
                  className="btn btn-outline"
                >
                  বাতিল
                </button>
                <button 
                  type="submit" 
                  disabled={submitting}
                  className="btn btn-primary min-w-[120px]"
                >
                  {submitting ? 'সাবমিট হচ্ছে...' : 'সাবমিট করুন'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Receipt Modal */}
      {isReceiptModalOpen && receiptData.invoice && receiptData.payment && (
        <PaymentReceipt 
          invoice={receiptData.invoice}
          payment={receiptData.payment}
          onClose={() => setIsReceiptModalOpen(false)}
        />
      )}
    </div>
  );
}
