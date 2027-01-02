import React, { useEffect, useRef, useState } from 'react';
import Footer from './component/Footer';
import { initUI, countUp } from './cursor';

interface Expense {
  id: number;
  title: string;
  amount: number;
  category: string;
}

const ICONS: Record<string, string> = {
  food: '🍔',
  transport: '🚗',
  loisirs: '🎬',
  factures: '🧾',
  autres: '📦',
};

function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const totalRef = useRef<HTMLElement>(null);

  const API_URL = 'http://localhost:8000';
  const total = expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);

  // Souris clignotante + spotlight
  useEffect(() => initUI(), []);

  // Animation du total
  useEffect(() => {
    if (!totalRef.current) return;
    return countUp(totalRef.current, total);
  }, [total, loading]);

  useEffect(() => {
    fetch(`${API_URL}/expenses`)
      .then(response => {
        if (!response.ok) throw new Error('Erreur_API');
        return response.json();
      })
      .then(data => {
        setExpenses(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Ajouter une dépense
  const addExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const response = await fetch(`${API_URL}/expenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, amount: parseFloat(amount), category }),
      });
      if (!response.ok) throw new Error('Erreur création');
      const newExpense = await response.json();
      setExpenses(prev => [...prev, newExpense]);
      setTitle('');
      setAmount('');
      setCategory('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur');
    }
  };

  // Supprimer une dépense
  const deleteExpenses = async (id: number) => {
    setError('');
    try {
      const response = await fetch(`${API_URL}/expense/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Erreur suppression');
      setExpenses(prev => prev.filter(e => e.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur');
    }
  };

  if (loading) return <div className="main">Chargement...</div>;

  return (
    <>
      <main className="main">
        <h1 className="page__title">💰 Budget App</h1>

        <section className="grid">
          <article className="card card--spotlight total">
            <span className="total__label">Total des dépenses</span>
            <strong ref={totalRef} className="amount total__amount" />
          </article>

          {expenses.map(expense => {
            const key = expense.category.trim().toLowerCase();
            const cat = Object.keys(ICONS).includes(key) ? key : 'autres';
            return (
              <article key={expense.id} className="card card--spotlight expense" tabIndex={0}>
                <span className="expense__icon" aria-hidden="true">{ICONS[cat]}</span>
                <span className="expense__category">{expense.title}</span>
                <strong className="amount expense__amount">
                  {Number(expense.amount).toFixed(2)} €
                </strong>
                <span className={`expense__date badge badge--${cat}`}>{expense.category}</span>
                <div className="expense__actions">
                  <button className="btn btn--secondary" onClick={() => deleteExpenses(expense.id)}>
                    Supprimer
                  </button>
                </div>
              </article>
            );
          })}
        </section>

        <form className="card form form--inline" onSubmit={addExpense}>
          <input
            className="input"
            type="text"
            placeholder="Nom de la dépense"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
          />
          <input
            className="input"
            type="number"
            placeholder="Montant (€)"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            min="0.01"
            step="0.01"
            required
          />
          <input
            className="input"
            type="text"
            list="categories"
            placeholder="Catégorie"
            value={category}
            onChange={e => setCategory(e.target.value)}
            required
          />
          <datalist id="categories">
            {Object.keys(ICONS).map(c => <option key={c} value={c} />)}
          </datalist>
          <button className="btn btn--primary" type="submit">Ajouter une dépense</button>
        </form>
      </main>

      {error && (
        <div className="toasts" role="alert">
          <div className="toast toast--error">Erreur : {error}</div>
        </div>
      )}
      <Footer />
    </>
  );
}

export default App;