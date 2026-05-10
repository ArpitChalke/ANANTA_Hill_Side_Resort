import { useCallback, useEffect, useState } from 'react';
import { apiRequest, logout, mediaUrl } from '../api.js';
import ReservationsDashboard from './ReservationsDashboard.jsx';

const DISH_CATEGORIES = [
  'signature',
  'chef-special',
  'appetizer',
  'main',
  'dessert',
  'beverage',
];

export default function Dashboard() {
  const [mainTab, setMainTab] = useState('menu');
  const [tab, setTab] = useState('dishes');
  const [dishes, setDishes] = useState([]);
  const [plans, setPlans] = useState([]);
  const [msg, setMsg] = useState('');

  const [dishForm, setDishForm] = useState({
    id: '',
    name: '',
    description: '',
    price: '',
    category: 'main',
    image: null,
  });

  const [planForm, setPlanForm] = useState({
    id: '',
    name: '',
    description: '',
    price: '',
    highlights: '',
    image: null,
  });

  const loadAll = useCallback(async () => {
    const [d, p] = await Promise.all([
      apiRequest('/api/menu/dishes'),
      apiRequest('/api/menu/plans'),
    ]);
    setDishes(d);
    setPlans(p);
  }, []);

  useEffect(() => {
    loadAll().catch(() => setMsg('Could not load data.'));
  }, [loadAll]);

  const saveDish = async (e) => {
    e.preventDefault();
    setMsg('');
    const fd = new FormData();
    fd.append('name', dishForm.name);
    fd.append('description', dishForm.description);
    fd.append('price', dishForm.price);
    fd.append('category', dishForm.category);
    if (dishForm.image) fd.append('image', dishForm.image);

    try {
      if (dishForm.id) {
        await apiRequest(`/api/menu/dishes/${dishForm.id}`, { method: 'PUT', body: fd });
        setMsg('Dish updated.');
      } else {
        await apiRequest('/api/menu/dishes', { method: 'POST', body: fd });
        setMsg('Dish created.');
      }
      setDishForm({
        id: '',
        name: '',
        description: '',
        price: '',
        category: 'main',
        image: null,
      });
      await loadAll();
    } catch (err) {
      setMsg(err.message);
    }
  };

  const savePlan = async (e) => {
    e.preventDefault();
    setMsg('');
    const fd = new FormData();
    fd.append('name', planForm.name);
    fd.append('description', planForm.description);
    fd.append('price', planForm.price);
    fd.append('highlights', planForm.highlights);
    if (planForm.image) fd.append('image', planForm.image);

    try {
      if (planForm.id) {
        await apiRequest(`/api/menu/plans/${planForm.id}`, { method: 'PUT', body: fd });
        setMsg('Plan updated.');
      } else {
        await apiRequest('/api/menu/plans', { method: 'POST', body: fd });
        setMsg('Plan created.');
      }
      setPlanForm({
        id: '',
        name: '',
        description: '',
        price: '',
        highlights: '',
        image: null,
      });
      await loadAll();
    } catch (err) {
      setMsg(err.message);
    }
  };

  const editDish = (d) => {
    setDishForm({
      id: d.id,
      name: d.name,
      description: d.description || '',
      price: String(d.price),
      category: d.category,
      image: null,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const editPlan = (p) => {
    setPlanForm({
      id: p.id,
      name: p.name,
      description: p.description || '',
      price: String(p.price),
      highlights: (p.highlights || []).join(', '),
      image: null,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteDish = async (id) => {
    if (!confirm('Remove this dish?')) return;
    await apiRequest(`/api/menu/dishes/${id}`, { method: 'DELETE' });
    await loadAll();
  };

  const deletePlan = async (id) => {
    if (!confirm('Remove this plan?')) return;
    await apiRequest(`/api/menu/plans/${id}`, { method: 'DELETE' });
    await loadAll();
  };

  return (
    <div className="dashboard">
      <header className="dashHeader">
        <div>
          <h1>{mainTab === 'menu' ? 'Menu management' : 'Reservations'}</h1>
          <p className="muted">
            {mainTab === 'menu'
              ? 'Dishes and restaurant plans · prices in INR'
              : 'Guest booking requests · export to Excel'}
          </p>
        </div>
        <button
          type="button"
          className="ghost"
          onClick={() => {
            logout();
            window.location.reload();
          }}
        >
          Log out
        </button>
      </header>

      <div className="tabs">
        <button
          type="button"
          className={mainTab === 'menu' ? 'tab active' : 'tab'}
          onClick={() => setMainTab('menu')}
        >
          Menu
        </button>
        <button
          type="button"
          className={mainTab === 'reservations' ? 'tab active' : 'tab'}
          onClick={() => setMainTab('reservations')}
        >
          Reservations
        </button>
      </div>

      {mainTab === 'menu' ? (
        <div className="tabs subTabs">
          <button
            type="button"
            className={tab === 'dishes' ? 'tab active' : 'tab'}
            onClick={() => setTab('dishes')}
          >
            Dishes
          </button>
          <button
            type="button"
            className={tab === 'plans' ? 'tab active' : 'tab'}
            onClick={() => setTab('plans')}
          >
            Restaurant plans
          </button>
        </div>
      ) : null}

      {msg ? <p className="banner">{msg}</p> : null}

      {mainTab === 'reservations' ? (
        <ReservationsDashboard setMsg={setMsg} />
      ) : null}

      {mainTab === 'menu' && tab === 'dishes' ? (
        <>
          <form className="formGrid" onSubmit={saveDish}>
            <h2>{dishForm.id ? 'Edit dish' : 'Add dish'}</h2>
            <label>
              Name
              <input
                value={dishForm.name}
                onChange={(e) => setDishForm({ ...dishForm, name: e.target.value })}
                required
              />
            </label>
            <label>
              Description
              <textarea
                rows={3}
                value={dishForm.description}
                onChange={(e) =>
                  setDishForm({ ...dishForm, description: e.target.value })
                }
              />
            </label>
            <label>
              Price (INR)
              <input
                type="number"
                min="0"
                step="1"
                value={dishForm.price}
                onChange={(e) => setDishForm({ ...dishForm, price: e.target.value })}
                required
              />
            </label>
            <label>
              Category
              <select
                value={dishForm.category}
                onChange={(e) =>
                  setDishForm({ ...dishForm, category: e.target.value })
                }
              >
                {DISH_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Image (optional on edit)
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setDishForm({ ...dishForm, image: e.target.files?.[0] || null })
                }
              />
            </label>
            <div className="formActions">
              <button type="submit">{dishForm.id ? 'Save changes' : 'Create dish'}</button>
              {dishForm.id ? (
                <button
                  type="button"
                  className="ghost"
                  onClick={() =>
                    setDishForm({
                      id: '',
                      name: '',
                      description: '',
                      price: '',
                      category: 'main',
                      image: null,
                    })
                  }
                >
                  Cancel edit
                </button>
              ) : null}
            </div>
          </form>

          <table className="table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Price</th>
                <th>Category</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {dishes.map((d) => (
                <tr key={d.id}>
                  <td>
                    {d.image ? (
                      <img
                        className="thumb"
                        src={mediaUrl(d.image)}
                        alt=""
                      />
                    ) : (
                      '—'
                    )}
                  </td>
                  <td>{d.name}</td>
                  <td>₹{d.price}</td>
                  <td>{d.category}</td>
                  <td className="actions">
                    <button type="button" onClick={() => editDish(d)}>
                      Edit
                    </button>
                    <button type="button" onClick={() => deleteDish(d.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : mainTab === 'menu' && tab === 'plans' ? (
        <>
          <form className="formGrid" onSubmit={savePlan}>
            <h2>{planForm.id ? 'Edit plan' : 'Add restaurant plan'}</h2>
            <label>
              Name
              <input
                value={planForm.name}
                onChange={(e) => setPlanForm({ ...planForm, name: e.target.value })}
                required
              />
            </label>
            <label>
              Description
              <textarea
                rows={3}
                value={planForm.description}
                onChange={(e) =>
                  setPlanForm({ ...planForm, description: e.target.value })
                }
              />
            </label>
            <label>
              Price (INR)
              <input
                type="number"
                min="0"
                step="1"
                value={planForm.price}
                onChange={(e) => setPlanForm({ ...planForm, price: e.target.value })}
                required
              />
            </label>
            <label>
              Highlights (comma-separated)
              <input
                value={planForm.highlights}
                onChange={(e) =>
                  setPlanForm({ ...planForm, highlights: e.target.value })
                }
                placeholder="Course one, Live kitchen, Dessert trio"
              />
            </label>
            <label>
              Image
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setPlanForm({ ...planForm, image: e.target.files?.[0] || null })
                }
              />
            </label>
            <div className="formActions">
              <button type="submit">{planForm.id ? 'Save changes' : 'Create plan'}</button>
              {planForm.id ? (
                <button
                  type="button"
                  className="ghost"
                  onClick={() =>
                    setPlanForm({
                      id: '',
                      name: '',
                      description: '',
                      price: '',
                      highlights: '',
                      image: null,
                    })
                  }
                >
                  Cancel edit
                </button>
              ) : null}
            </div>
          </form>

          <table className="table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Price</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {plans.map((p) => (
                <tr key={p.id}>
                  <td>
                    {p.image ? (
                      <img className="thumb" src={mediaUrl(p.image)} alt="" />
                    ) : (
                      '—'
                    )}
                  </td>
                  <td>{p.name}</td>
                  <td>₹{p.price}</td>
                  <td className="actions">
                    <button type="button" onClick={() => editPlan(p)}>
                      Edit
                    </button>
                    <button type="button" onClick={() => deletePlan(p.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : null}
    </div>
  );
}
