import React, { useEffect, useState } from 'react';
import Footer from './component/Footer';

interface Expense {
  id: number;
  title: string;
  amount: number;
  category: string;
}

// interface SubmitEvent<T = Event>

function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');

  const API_URL = 'http://localhost:8000';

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
    try {
      const response = await fetch(`${API_URL}/expenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          amount: parseFloat(amount),
          category,
        }),
      });
    if (!response.ok) throw new Error('Erreur création');
    const newExpense = await response.json();
    setExpenses(prev => [...prev, newExpense]);
    setTitle('');
    setAmount('');
    setCategory('');
  }catch (err) {
    setError(err instanceof Error ? err.message : `Erreur`);
  }
};

// Supprimer une dépense
const deleteExpenses = async (id: number) => {
  try {
    const response = await fetch(`${API_URL}/expenses/${id}`,{
      method: 'DELETE',
    });

    if (!response.ok) throw new Error(`suppression des erreurs`);

    setExpenses(prev => prev.filter(e => e.id !== id));

  } catch (err) {
    setError(err instanceof Error ? err.message : 'Erreur');
  }
};  
  const total = expenses.reduce(
  (sum, expense) => sum + expense.amount,
  0
);

  if (loading) return <div>Chargement... </div>;
  if (error) return <div>Erreur : {error}</div>;

  // 
  
  
  return (
    
  <>
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>💰 Budget App</h1>
      
      <h2>Listes des dépenses</h2>
      <h2>Total : {total.toFixed(2)} €</h2>
      <ul>
  {expenses.map(expense => (
    <li key={expense.id}>
      <strong>{expense.title}</strong> :
      {expense.amount}€ ({expense.category})

      <button onClick={() => deleteExpenses(expense.id)}>
        Supprimer
      </button>
    </li>
  ))}
</ul>
      <form onSubmit={addExpense}>
  <input
    type="text"
    placeholder="Nom de la dépense"
    value={title}
    onChange={e => setTitle(e.target.value)}
    required
  />

  <input
    type="number"
    placeholder="Montant (€)"
    value={amount}
    onChange={e => setAmount(e.target.value)}
    min="0.01"
    step="0.01"
    required
  />

  <input
    type="text"
    placeholder="Catégorie"
    value={category}
    onChange={e => setCategory(e.target.value)}
    required
  />

  <button type="submit">Ajouter une dépense</button>
</form>
    </div>
    <Footer/>
    </>
  );
}

export default App;